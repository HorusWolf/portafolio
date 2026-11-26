# Despliegue

Cuatro aplicaciones, cuatro proyectos de Vercel, una sola base de datos. Todo dentro de planes
gratuitos: Vercel Hobby, Neon Free y GitHub Actions.

## 0. Antes de empezar

| Recurso | Para qué | Plan |
| --- | --- | --- |
| GitHub | Repositorio y Actions | Pro (Student Pack) |
| Vercel | Hosting de las cuatro apps | Hobby |
| Neon | PostgreSQL de Cupo | Free |
| Namecheap | Dominio y subdominios | Dominio gratuito del Student Pack |

Requisitos locales: Node 22+, Git y `npx vercel`.

## 1. Repositorio

El repositorio contiene las cuatro carpetas y no usa workspaces: cada app instala sus propias
dependencias y tiene su propio build.

```bash
git init
git add .
git commit -m "Portfolio: cuatro proyectos"
git branch -M main
git remote add origin https://github.com/HorusWolf/portafolio.git
git push -u origin main
```

> Ajusta el nombre del repositorio y el usuario si difieren.

## 2. Base de datos (solo Cupo)

1. Crea un proyecto en [neon.tech](https://neon.tech). Región recomendada: `us-east-2` (cerca de
   Managua y de Vercel `iad1`).
2. En **Connection Details**, copia la cadena **Pooled connection** (la que incluye `-pooler`).
3. Añade `?sslmode=require` si no viene incluido.

Aplica el esquema y los datos de demostración una sola vez desde tu máquina:

```bash
cd cupo
npm install
$env:DATABASE_URL = "postgres://usuario:clave@ep-xxx-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require"
node db/setup.mjs
```

El script crea las tablas, el índice único que impide el doble booking y dos tenants de ejemplo.
Si vuelves a ejecutarlo, detecta que ya hay tenants y no duplica nada.

Genera el secreto de sesión:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> **Datos de demostración:** las contraseñas (`demo1234`) son públicas a propósito. No uses este
> proyecto para datos reales sin cambiarlas y sin rotar `AUTH_SECRET`.

## 3. Proyectos en Vercel

Crea cuatro proyectos desde el mismo repositorio. En cada uno cambia **Root Directory**; el
framework se detecta solo (Next.js) y no hace falta tocar el build command.

| Proyecto | Root Directory | Variables de entorno |
| --- | --- | --- |
| `portafolio` | `portfolio` | `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` (opcionales) |
| `cupo` | `cupo` | `DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_DEMO_SLUG` |
| `radar-nica` | `radar-nica` | Ninguna |
| `acta` | `acta` | Ninguna |

Cada push a `main` redespliega el proyecto cuya carpeta cambió. Vercel ignora los demás.

### Variables de Cupo

| Variable | Valor |
| --- | --- |
| `DATABASE_URL` | Cadena pooled de Neon con `?sslmode=require` |
| `AUTH_SECRET` | 32 bytes en hexadecimal, generados arriba |
| `NEXT_PUBLIC_DEMO_SLUG` | `barberia-el-centro` |

El cliente de Postgres ya usa `prepare: false`, necesario con el pooler de Neon.

### Variables del Portafolio (opcionales)

| Variable | Efecto si falta |
| --- | --- |
| `RESEND_API_KEY` | El formulario valida pero no envía correo |
| `CONTACT_TO` | Usa el correo del perfil |
| `CONTACT_FROM` | Usa el remitente de pruebas de Resend |

Para enviar correo real: crea una API key en Resend y verifica el dominio. Mientras no esté
verificado, `CONTACT_FROM` debe quedarse en `onboarding@resend.dev` y `CONTACT_TO` debe ser el
correo de tu cuenta de Resend.

## 4. Dominio y DNS en Namecheap

En Vercel, abre cada proyecto → **Settings → Domains → Add**, escribe el dominio y copia los
registros que Vercel muestre. Los valores habituales:

| Tipo | Host | Valor | Proyecto |
| --- | --- | --- | --- |
| A | `@` | `76.76.21.21` | Portafolio |
| CNAME | `www` | `cname.vercel-dns.com` | Portafolio |
| CNAME | `cupo` | `cname.vercel-dns.com` | Cupo |
| CNAME | `datos` | `cname.vercel-dns.com` | Radar Nica |
| CNAME | `ia` | `cname.vercel-dns.com` | Acta |

En Namecheap: **Domain List → Manage → Advanced DNS**. Borra los registros por defecto que
entren en conflicto (el `CNAME` de `www` y el parking de `@`) y agrega los de la tabla. El TTL
automático está bien.

La emisión del certificado tarda entre uno y diez minutos. Vercel reintenta solo; no hace falta
tocar nada.

> Si usas el dominio `.me` gratuito del Student Pack, actívalo primero en Namecheap y espera a que
> aparezca como activo antes de cambiar los nameservers o los registros.

## 5. Actualización mensual de Radar Nica

El workflow [`.github/workflows/radar-refresh.yml`](.github/workflows/radar-refresh.yml) corre el
primer día de cada mes:

1. Ejecuta `npm run data` (pipeline + snapshot).
2. Valida el dataset, corre las pruebas y el typecheck.
3. Abre un pull request **solo si el CSV cambió**.

Requisito en GitHub: **Settings → Actions → General → Workflow permissions** debe permitir
«Read and write permissions» y «Allow GitHub Actions to create and approve pull requests». Sin
eso, el paso final falla con un 403.

Puedes probarlo a mano con **Actions → Radar Nica data refresh → Run workflow**. Si no hubo
cambios en la fuente, no se abre ningún PR.

## 6. Verificación después del despliegue

```bash
# Portafolio: ambos idiomas y el PDF
curl -I https://francisco-mejia.dev/es
curl -I https://francisco-mejia.dev/en
curl -I https://francisco-mejia.dev/francisco-mejia-cv.pdf

# Radar: el CSV publicado y el manifiesto
curl -s https://datos.francisco-mejia.dev/data/indicadores.csv | wc -l   # 2001 + encabezado
curl -s https://datos.francisco-mejia.dev/data/manifest.json

# Acta: una respuesta con cita y una abstención
curl -s "https://ia.francisco-mejia.dev/?q=cuanto+es+el+viatico+nacional" | grep -o "35 dólares"
curl -s "https://ia.francisco-mejia.dev/?q=presupuesto+de+mercadeo" | grep -o "Sin evidencia suficiente"

# Cupo: la landing pública responde
curl -I https://cupo.francisco-mejia.dev/b/barberia-el-centro
```

En el navegador, la prueba que importa es la de Cupo: abre el mismo horario en dos pestañas y
confirma dos reservas. La segunda debe mostrar «Ese horario acaba de ocuparse. Elige otro.»

Con los dominios activos, completa `portfolio/src/content/site.ts` → `projectLinks` con las URLs
reales y cambia `status` a `"live"` en `portfolio/src/content/projects.ts` para Cupo, Radar Nica
y Acta. Vuelve a desplegar el portafolio. Mientras los enlaces estén vacíos, los casos de estudio
muestran «Demo en camino» en lugar de un enlace roto. Ese cambio es el único que depende de que
el DNS haya propagado.

## 7. Costos y límites

| Servicio | Límite gratuito | Qué pasa si se alcanza |
| --- | --- | --- |
| Vercel Hobby | 100 GB de transferencia/mes | El sitio sigue arriba; Vercel avisa |
| Neon Free | 0.5 GB de almacenamiento | Cupo deja de escribir hasta el siguiente ciclo |
| GitHub Actions | 2.000 minutos/mes (Pro) | El refresh mensual usa menos de 2 |
| Resend Free | 3.000 correos/mes | El formulario devuelve error y lo muestra |

Ninguno de los cuatro proyectos necesita un servicio de pago para funcionar.

## 8. Rollback

Vercel guarda cada despliegue. Ante un problema: **Project → Deployments → ⋯ → Promote to
Production** sobre el despliegue anterior. El rollback es instantáneo y no requiere Git.

Para Radar Nica, revertir el PR de datos es suficiente: el sitio se reconstruye con el CSV
anterior.
