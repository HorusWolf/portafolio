# Cupo

Reservas para negocios de servicios, con PostgreSQL como única fuente de verdad.

Cupo agenda citas para varios negocios (barberías, estudios, consultorios) desde una sola
aplicación. Cada negocio ve únicamente sus datos, cada profesional tiene su propia agenda y
dos personas nunca pueden reservar el mismo horario, incluso si envían la petición al mismo
tiempo.

![Panel de agenda](docs/dashboard.png)

## Lo que resuelve

| Problema habitual | Decisión en Cupo |
| --- | --- |
| Doble reserva por dos pestañas abiertas | Índice único parcial `(staff_id, starts_at)` + transacción con bloqueo de fila |
| Un negocio ve los datos de otro | `tenant_id` en cada tabla de negocio y en cada consulta; nunca hay lecturas globales |
| El correo de confirmación falla y la cita se pierde | La cita y el mensaje se escriben en la misma transacción (patrón outbox) |
| Horarios que ignoran el descanso entre clientes | Disponibilidad calculada con duración + buffer, en la zona horaria del negocio |
| Cálculo de fechas frágil | Conversión de zona horaria propia, probada con Vitest |

## Demo

- Reserva pública: `/b/barberia-el-centro`
- Panel: `/login` → `demo@cupo.app` / `demo1234` (dueño), `staff@cupo.app` / `demo1234` (staff)

La demo se siembra con dos negocios, tres profesionales, cinco servicios y citas repartidas
entre hoy y los próximos días.

![Reserva pública](docs/booking.png)

## Arquitectura

```
src/
  app/
    page.tsx              Landing pública
    login/                Autenticación (server actions)
    app/                  Panel: agenda, citas, servicios, ajustes
    b/[slug]/             Reserva pública por negocio
  lib/
    db.ts                 Cliente postgres.js (singleton, sin prepared statements)
    auth.ts               Sesión JWT HS256 en cookie httpOnly, bcrypt
    slot.ts               Disponibilidad: función pura, sin base de datos
    booking.ts            Transacción de reserva + outbox
    queries.ts            Consultas con alcance de tenant
    validation.ts         Esquemas Zod compartidos
db/
  schema.sql              Esquema e invariantes
  setup.mjs               Migración + datos de demo
tests/
  slot.test.ts            14 pruebas sobre fechas, zonas horarias y colisiones
```

### Las tres decisiones que importan

**1. La disponibilidad es una función pura.**
`generateSlots()` recibe horario de apertura, cierre, duración del servicio, buffer, citas
existentes y la hora actual. Devuelve los huecos válidos. No consulta la base de datos ni lee
el reloj: eso permite probar los casos incómodos (cierres, cambios de horario de verano,
servicios que no caben, citas contiguas) sin infraestructura.

**2. La base de datos es la última línea de defensa.**
El servidor recalcula la disponibilidad antes de insertar, pero eso solo evita el caso
normal. La garantía real es el índice:

```sql
CREATE UNIQUE INDEX one_active_booking_per_slot
  ON appointments (staff_id, starts_at)
  WHERE status IN ('pending', 'confirmed');
```

Una cita cancelada libera el hueco porque el índice es parcial. Cualquier intento de duplicar
un horario activo falla con `23505`, y la aplicación lo traduce a un mensaje claro.

**3. El correo nunca bloquea la reserva.**
Dentro de la misma transacción se inserta la cita y una fila en `outbox`. Si el proveedor de
correo está caído, la cita ya existe; un worker puede reintentar el envío sin afectar al
cliente.

### Multi-tenant

Cada tabla de negocio (`users`, `staff`, `services`, `appointments`, `outbox`) lleva
`tenant_id` con `ON DELETE CASCADE`. Las consultas reciben el `tenantId` de la sesión y lo
incluyen en el `WHERE`; no existe un helper que lea sin él. Los identificadores públicos son
slugs (`barberia-el-centro`), nunca IDs secuenciales.

## Seguridad

- Contraseñas con bcrypt (10 rondas) y comparación contra un hash señuelo cuando el correo no
  existe, para no filtrar qué cuentas están registradas.
- Sesión firmada con HS256 (`jose`) en cookie `httpOnly`, `sameSite=lax`, `secure` en
  producción, con expiración de 7 días.
- Validación de toda entrada con Zod, incluida la zona horaria (se comprueba con `Intl`).
- Límite de intentos de login y de reservas por IP en memoria. **Límite honesto:** protege una
  sola instancia; en producción con varias réplicas hay que moverlo a Redis/Upstash.
- Roles `owner` y `staff`: el staff puede ver y confirmar citas, solo el dueño edita catálogo
  y configuración. La comprobación se hace en el servidor, no en la UI.
- Cabeceras `X-Frame-Options`, `X-Content-Type-Options` y `Referrer-Policy`.

## Pruebas

```bash
npm test        # 14 pruebas de disponibilidad (Vitest)
npm run typecheck
```

Las pruebas cubren: conversión de hora local a UTC, horario de verano en otras zonas, fecha
local del negocio, generación de huecos, buffer antes y después de una cita, filtro de horas
pasadas, fechas inválidas y servicios que no caben en el horario.

Verificación manual de la concurrencia: se abren dos pestañas con la misma disponibilidad
cargada, se confirma en la primera y se intenta en la segunda. El servidor devuelve
`Ese horario acaba de ocuparse. Elige otro.` y el índice único respalda el caso en que dos
transacciones lleguen exactamente a la vez.

## Ejecutar en local

Requisitos: Node 22+ y PostgreSQL 15+.

```bash
cp .env.example .env.local     # completa DATABASE_URL y AUTH_SECRET
npm install
npm run db:setup               # esquema + datos de demo
npm run dev
```

Genera `AUTH_SECRET` con:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

`npm run db:reset` borra las tablas y vuelve a sembrar.

## Despliegue (Vercel + Neon, capa gratuita)

1. Crea un proyecto en [Neon](https://neon.tech) y copia la cadena de conexión **pooled**.
2. En Vercel importa este directorio como proyecto.
3. Variables de entorno:

   | Variable | Valor |
   | --- | --- |
   | `DATABASE_URL` | Cadena de Neon (con `?sslmode=require`) |
   | `AUTH_SECRET` | 32 bytes aleatorios en hexadecimal |
   | `NEXT_PUBLIC_DEMO_SLUG` | `barberia-el-centro` |

4. Ejecuta el esquema una vez contra Neon:

   ```bash
   DATABASE_URL="postgres://..." node db/setup.mjs
   ```

   Crea las tablas y siembra la demo. Se puede repetir: el esquema usa `IF NOT EXISTS` y el
   seed se salta si ya hay negocios.

5. Despliega. El cliente usa `prepare: false`, necesario para el pooler de Neon.

Subdominio sugerido: `cupo.francisco-mejia.dev` (CNAME a `cname.vercel-dns.com`).

## Lo que no incluye

Decisiones conscientes para mantener el proyecto honesto y pequeño:

- Sin pagos. La reserva no cobra; el cobro queda fuera del alcance.
- Sin envío real de correo: el outbox está implementado y probado, pero no hay worker
  conectado a un proveedor. No se anuncia como «notificaciones automáticas».
- Sin reprogramación desde la reserva pública; el negocio cancela desde el panel.
- Sin i18n: la interfaz está en español.

## Stack

Next.js 16 (App Router, server actions) · React 19 · TypeScript · Tailwind CSS 4 ·
PostgreSQL 18 · postgres.js · jose · bcrypt · Zod · Vitest

---

Construido por [Francisco Mejía](https://francisco-mejia.dev).
