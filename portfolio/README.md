# Portafolio

Sitio bilingüe de Francisco Mejía: ingeniero en computación en Managua, Nicaragua.

Cuatro casos de estudio, currículum imprimible, formulario de contacto y una estética editorial
oscura. Sin CMS, sin base de datos y sin JavaScript innecesario.

![Portafolio](docs/home.png)

## Demo

- Sitio: `francisco-mejia.dev`
- Currículum: `/es/cv` (imprimible) y `/francisco-mejia-cv.pdf`
- Casos de estudio: `/es/work/[slug]`

## Estructura

```
src/
  app/[locale]/            Rutas en español e inglés (es | en)
    page.tsx               Inicio: hero, trabajo, sobre mí, experiencia, contacto
    work/                  Lista y casos de estudio
    cv/                    Currículum imprimible
    api/contact/           Validación + rate limit en memoria
  components/              Header, footer, formulario, badges, diagramas
  content/
    projects.ts            Los cuatro casos de estudio, bilingües
    dictionary.ts          Todo el copy de interfaz
    site.ts                Perfil, enlaces, dominio
  lib/                     Metadatos, i18n, utilidades
public/
  francisco-mejia-cv.pdf   PDF generado desde el DOCX original
docs/                      Capturas usadas en este README
```

### Contenido, no plantillas

El sitio no tiene un CMS porque el contenido cambia poco y vive mejor en Git. `projects.ts` es
la fuente de verdad: cada proyecto declara slug, métricas, stack, estudio y aprendizajes en los
dos idiomas. Las rutas se generan con `generateStaticParams`, así que agregar un proyecto es
agregar un objeto y volver a compilar.

### Bilingüe de verdad

No hay traducción automática ni cadenas sueltas en los componentes: `src/content/dictionary.ts`
contiene los dos idiomas y `/es` y `/en` renderizan el mismo árbol. El selector de idioma
conserva la ruta actual.

## Ejecutar en local

```bash
npm install
npm run dev        # http://localhost:3000
```

Sin variables de entorno obligatorias. `RESEND_API_KEY` es opcional: sin ella, el formulario de
contacto valida y responde, pero no envía correo (ver `/api/contact`).

```bash
npm run build      # build de producción
npm run start
npm run typecheck
```

## Desplegar (Vercel, capa gratuita)

```bash
npx vercel --prod
```

Dominio sugerido: `francisco-mejia.dev` (gratis un año con la oferta de Name.com del Student Pack;
apunta los nameservers a Vercel y administra el DNS desde ahí).
El proyecto es completamente estático salvo `/api/contact`.

Variables opcionales:

| Variable | Uso |
| --- | --- |
| `RESEND_API_KEY` | Enviar el formulario a un correo real |
| `CONTACT_TO` | Destinatario del formulario (por defecto, el correo del perfil) |
| `CONTACT_FROM` | Remitente verificado en Resend |

## Decisiones

- **Tipografía y color como sistema.** Un solo acento lima/cian, una serif para los énfasis y
  Geist para el resto; las reglas viven en `globals.css` y no se repiten por componente.
- **Sin animaciones de scroll.** El contenido aparece completo; el movimiento se limita a
  transiciones de color y al marquee de la portada.
- **Métricas verificables.** Cada número de un caso de estudio se puede reproducir ejecutando el
  proyecto correspondiente. Si un dato no está medido, no aparece.
- **Enlaces honestos.** Los proyectos sin demo público muestran «Demo en camino» en lugar de un
  botón que lleva a un 404.

## Stack

Next.js 16 (App Router, render estático) · React 19 · TypeScript · Tailwind CSS 4 ·
Geist · Instrument Serif · Zod · Vercel Analytics

---

Construido por [Francisco Mejía](https://francisco-mejia.dev).
