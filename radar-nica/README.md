# Radar Nica

Indicadores de Nicaragua, sin backend y sin base de datos.

Diez series del Banco Mundial, veinticinco años y ocho países. Un script de Node convierte la
API en un CSV versionado, y un sitio estático lo explora con gráficas SVG escritas a mano.

![Radar Nica](docs/home.png)

## Demo

- Sitio: `datos.francisco-mejia.dev`
- Dataset: [`public/data/indicadores.csv`](public/data/indicadores.csv)
- Procedencia: [`public/data/manifest.json`](public/data/manifest.json)

## El problema

Los datos están publicados, pero usarlos exige saber qué indicador pedir, construir una URL,
interpretar un JSON con metadatos y graficar el resultado. La mayoría de las personas que
necesitan la respuesta no va a hacer ese trabajo.

Radar Nica hace ese trabajo una vez, lo versiona y lo hace explorable.

## Arquitectura

```
etl/
  pipeline.mjs              API del Banco Mundial → CSV + manifest
  snapshot.mjs              CSV → JSON que consume el build
data/
  indicators.config.json    Los 10 indicadores y los 8 países
public/data/
  indicadores.csv           Dataset publicado (2.000 filas)
  manifest.json             Fuente, fecha, licencia, sha256
src/
  lib/series.ts             Escalas, ejes, rutas SVG, formato (funciones puras)
  lib/dataset.ts            Índice en memoria sobre el snapshot
  components/line-chart.tsx SVG generado en el servidor
  app/page.tsx              Explorador con estado en la URL
tests/
  series.test.ts            19 pruebas sobre las partes que se rompen en silencio
```

### Pipeline reproducible

```bash
npm run data      # consulta la API y reescribe el dataset
```

El script:

1. Lee la lista de indicadores y países desde `data/indicators.config.json`.
2. Consulta `api.worldbank.org` con reintentos y timeout.
3. **Valida la forma del payload**: `[meta, rows]`, `meta.total` numérico, cada fila con
   `date`, `countryiso3code` y `indicator.id`.
4. Descarta observaciones `null` y rechaza valores no finitos.
5. Falla si Nicaragua pierde cobertura en un indicador: prefiere no publicar antes que
   graficar una serie incompleta.
6. Ordena por indicador, país y año, y escribe el CSV con un hash en el manifiesto.

Como el CSV está en Git, un cambio en la fuente aparece como un diff legible. El sitio nunca
llama a la API en tiempo de ejecución.

```
$ node etl/pipeline.mjs
Radar Nica · 2000–2024 · 8 countries
  crecimiento-pib       200 rows  (NIC 25)
  pib-por-persona       200 rows  (NIC 25)
  …
2.000 observations · sha256 fe1c48067b1e…
```

### Gráficas

No hay librería de charts. El SVG se genera en el servidor con tres funciones puras:
`niceTicks()` elige pasos de eje redondos, `domainFor()` decide el dominio (las series
porcentuales se anclan en cero) y `lineSegments()` corta la ruta cuando falta un dato en lugar
de dibujar una línea recta sobre años sin observación.

Ventajas concretas: cero kilobytes de JavaScript de gráficas, control exacto de los ejes y una
tabla de datos equivalente para lectores de pantalla.

### Estado en la URL

| Parámetro | Ejemplo | Significado |
| --- | --- | --- |
| `i` | `i=inflacion` | Indicador |
| `p` | `p=CRI` | País de comparación |
| `r` | `r=10` | Ventana: 25 años o últimos 10 |

Todo se renderiza en el servidor a partir de esos parámetros: los enlaces son compartibles y
funcionan sin JavaScript. No hay estado de cliente que se desincronice.

## Pruebas

```bash
npm test        # 19 pruebas
npm run typecheck
```

Cubren: último valor observado (ignorando `null`), cambio entre extremos, CAGR solo para series
positivas, dominio anclado en cero para porcentajes, ticks redondos dentro del rango, corte de
rutas en datos faltantes y formato numérico español determinista.

## Ejecutar en local

```bash
npm install
npm run dev        # http://localhost:3000
```

`predev` y `prebuild` regeneran el snapshot desde el CSV y verifican su sha256. Si editas el
CSV a mano, el build falla hasta que ejecutes `npm run data`.

## Desplegar (Vercel, capa gratuita)

```bash
npx vercel --prod
```

Sin variables de entorno. El build lee un JSON incluido en el bundle; no hay base de datos ni
API que configurar.

Subdominio sugerido: `datos.francisco-mejia.dev` (CNAME a `cname.vercel-dns.com`).

### Actualización programada

Un workflow de GitHub Actions (`.github/workflows/radar-refresh.yml`) ejecuta el pipeline cada
mes y abre un pull request solo si el CSV cambió. Así una actualización de la fuente queda
revisada antes de publicarse, en vez de entrar en silencio.

## Decisiones y límites

- **Sin DuckDB, sin librería de charts, sin backend.** El dataset cabe en memoria; agregar
  infraestructura solo añadiría puntos de fallo.
- **Ocho países, no todos.** La comparación es regional y el dataset se mantiene legible.
- **Datos del Banco Mundial tal como están publicados.** Varias series son estimaciones
  modeladas (el desempleo, por ejemplo) y el último año puede ser preliminar. El sitio lo dice
  junto a la gráfica.
- **Formato numérico propio.** Coma decimal y punto de miles, sin depender de los datos ICU del
  entorno: la misma entrada produce la misma cadena en build y en el navegador.
- **Sin tooltips interactivos.** Cada punto expone su valor con `<title>` y la tabla muestra
  todos los datos; un tooltip con JavaScript no añadía información.

## Stack

Next.js 16 (App Router, render en servidor) · React 19 · TypeScript · Tailwind CSS 4 ·
World Bank Open Data (CC BY 4.0) · Vitest · GitHub Actions

---

Construido por [Francisco Mejía](https://francisco-mejia.dev).
