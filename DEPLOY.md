# Despliegue

Cuatro aplicaciones, cuatro proyectos de Vercel, una sola base de datos. Todo dentro de planes
gratuitos: Vercel Hobby, Neon Free y GitHub Actions.

## 0. Antes de empezar

| Recurso | Para qué | Plan |
| --- | --- | --- |
| GitHub | Repositorio y Actions | Pro (Student Pack) |
| Vercel | Hosting de las cuatro apps | Hobby |
| Neon | PostgreSQL de Cupo | Free |
| Name.com | Dominio y subdominios | Dominio gratuito del Student Pack |

Requisitos locales: Node 22+, Git y `npx vercel`.

### Estado del despliegue

Las cuatro apps ya están publicadas y verificadas. Mientras el dominio no esté registrado, estas son
las URLs de producción:

| Proyecto | URL |
| --- | --- |
| Portafolio | https://portafolio-gamma-ten-49.vercel.app |
| Cupo | https://cupo-pi-opal.vercel.app |
| Radar Nica | https://radar-nica.vercel.app |
| Acta | https://acta-theta.vercel.app |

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

## 4. Dominio y DNS

### Registrar el dominio (gratis con el Student Pack)

1. Entra a [education.github.com/pack](https://education.github.com/pack), busca **Name.com** y
   reclama la oferta.
2. Registra `francisco-mejia.dev` en Name.com aplicando el descuento de estudiante. La oferta cubre
   un año en una de las extensiones elegibles (`.dev` está incluida).
3. En Name.com: **My Domains → francisco-mejia.dev → Nameservers → Custom**. Reemplaza los
   nameservers por:

   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```

Con los nameservers apuntando a Vercel, la zona DNS queda administrada desde Vercel: el resto de
los registros se crean ahí y no hay que volver a Name.com.

> Alternativa: Namecheap regala un `.me` y .TECH un `.tech`. Si prefieres uno de esos, cambia el
> dominio en `portfolio/src/content/site.ts` y en los `metadataBase` de las otras tres apps antes
> de desplegar.

### Apuntar los subdominios

En Vercel, **Settings → Domains → Add** en cada proyecto:

| Proyecto | Dominio |
| --- | --- |
| Portafolio | `francisco-mejia.dev` y `www.francisco-mejia.dev` (redirige al apex) |
| Cupo | `cupo.francisco-mejia.dev` |
| Radar Nica | `datos.francisco-mejia.dev` |
| Acta | `ia.francisco-mejia.dev` |

Los CNAME de los subdominios se pueden crear desde el panel de Vercel (tab **DNS**) o con la API,
una vez que los nameservers hayan propagado:

```bash
npx vercel dns add francisco-mejia.dev cupo cname cname.vercel-dns.com
npx vercel dns add francisco-mejia.dev datos cname cname.vercel-dns.com
npx vercel dns add francisco-mejia.dev ia cname cname.vercel-dns.com
```

La emisión del certificado tarda entre uno y diez minutos. Vercel reintenta solo; no hace falta
tocar nada.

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

Con los dominios activos, cambia las URLs provisionales de `portfolio/src/content/site.ts` →
`projectLinks` por `https://cupo.francisco-mejia.dev`, `https://datos.francisco-mejia.dev` y
`https://ia.francisco-mejia.dev`, y vuelve a desplegar el portafolio. Mientras el dominio no exista,
esos enlaces apuntan a las URLs de Vercel y funcionan. Ese cambio es el único que depende de que el
DNS haya propagado.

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
