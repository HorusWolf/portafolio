# Revisión de los proyectos

Guía para revisar las cuatro aplicaciones ya desplegadas. No hace falta instalar nada: se revisan
en el navegador. Al final hay instrucciones para correrlas en local si quieres mirar el código.

Las URLs son provisionales de Vercel. Cuando `francisco-mejia.me` esté registrado, pasan a
`cupo.`, `datos.` e `ia.francisco-mejia.me`.

| Proyecto | URL |
| --- | --- |
| Portafolio | https://portafolio-gamma-ten-49.vercel.app |
| Cupo | https://cupo-pi-opal.vercel.app |
| Radar Nica | https://radar-nica.vercel.app |
| Acta | https://acta-theta.vercel.app |

## Cómo revisar en 10 minutos

1. Abre cada URL en escritorio y en móvil (o DevTools → modo dispositivo, 390 × 844).
2. Mira la consola (F12 → Console): no debe haber errores en rojo.
3. Recorre los enlaces del pie: GitHub, LinkedIn, correo, CV.
4. Anota tres cosas por proyecto: qué se ve mal, en qué página, y qué esperabas.
5. Mándamelas en un solo mensaje; yo agrupo y corrijo.

---

## Portafolio

**Qué es:** el sitio principal, bilingüe, con cuatro casos de estudio. El contenido vive en
`portfolio/src/content/` (proyectos, diccionario, perfil).

| Página | Qué revisar |
| --- | --- |
| `/es` y `/en` | Hero, marquee, lista de proyectos, sobre mí, experiencia, formulario |
| `/es/work` | Las cuatro tarjetas con su estado (En producción / Caso de estudio) |
| `/es/work/matricula` | Caso del colegio: dice «Demo privado · disponible a solicitud» |
| `/es/work/cupo` | Botones «Ver demo» y «Ver código» apuntan a los sitios reales |
| `/es/work/radar-nica` | Gráficos y cifras del caso |
| `/es/work/acta` | Caso reescrito: BM25 + n-gramas, sin prometer LLM |
| `/es/cv` | «Descargar PDF» y «Imprimir»; el PDF debe abrir |
| `/es/no-existe` | Página 404 bilingüe con enlace de vuelta |
| `/sitemap.xml` y `/robots.txt` | Que listen las rutas correctas |
| `/es/opengraph-image` | Imagen social generada |

**Pruebas concretas**

- Cambia de idioma con el selector: todo el texto debe traducirse, incluidas las etiquetas de estado.
- En móvil, abre el menú: debe incluir el enlace al CV.
- Envía el formulario vacío (debe marcar errores) y luego con datos. Sin claves de Resend valida
  pero **no envía correo**; el mensaje de la interfaz debe decirlo con honestidad.
- Reduce la ventana a 390 px: nada debe desbordar horizontalmente.

**Dónde está el código:** `portfolio/README.md` (con capturas), `portfolio/src/content/projects.ts`
(casos de estudio) y `portfolio/src/content/site.ts` (perfil y enlaces).

---

## Cupo

**Qué es:** sistema de reservas multi-tenant. Dos negocios de ejemplo: `barberia-el-centro` y
`studio-nica`.

**Credenciales (públicas a propósito):**

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Dueño de barbería | `demo@cupo.app` | `demo1234` |
| Empleado de barbería | `staff@cupo.app` | `demo1234` |
| Dueño de Studio Nica | `studio@cupo.app` | `demo1234` |

| Pantalla | Qué revisar |
| --- | --- |
| `/` | Landing: propuesta, precios, enlaces |
| `/login` | Errores de credenciales y de campos |
| `/app` | Agenda de hoy: citas, estados, navegación por días |
| `/app/bookings` | Confirmar y cancelar citas; los filtros |
| `/app/services` | Crear y editar servicios: precio, duración, descripción |
| `/app/settings` | Datos del negocio, slug público, horario |
| `/b/barberia-el-centro` | Asistente público de reserva (4 pasos) |
| `/b/studio-nica` | El segundo negocio, con otros servicios y horario |

**La prueba que importa: el doble booking**

1. Abre `/b/barberia-el-centro` en dos pestañas.
2. Elige el mismo servicio, el mismo día y la misma hora en ambas.
3. Confirma en la primera y luego en la segunda.
4. La segunda debe mostrar: «Ese horario acaba de ocuparse. Elige otro.»

El índice único de PostgreSQL es la defensa real, no el aviso del frontend: aunque las dos
peticiones lleguen a la vez, la base rechaza la segunda.

**Pruebas de permisos**

- Entra como `staff@cupo.app`: no debe poder tocar ajustes del negocio.
- Entra como `studio@cupo.app`: debe ver solo los datos de Studio Nica, nunca los de la barbería.

**Límites conocidos (están documentados en el README):** el límite de intentos vive en memoria y
no se comparte entre instancias; no hay pagos en línea; las notificaciones se guardan en una tabla
`outbox`, no se envían.

**Dónde está el código:** `cupo/README.md`, `cupo/db/schema.sql` (índice
`one_active_booking_per_slot`) y `cupo/src/lib/availability.ts`.

---

## Radar Nica

**Qué es:** explorador de 10 indicadores de Nicaragua comparados con 7 países, 2000–2024.

| Página | Qué revisar |
| --- | --- |
| `/` | Indicador por defecto, gráfico y cifras |
| `/` con otro indicador | Selector de indicador y de país de comparación |
| `?i=remesas&p=cri` | Enlace profundo: debe abrir ese indicador y comparación |
| `?i=internet&p=nic` | Serie desde 2000: el primer valor es 0,98 % |
| Tabla | Botón para ver los datos como tabla, con años y valores |
| `/data/indicadores.csv` | 2.001 observaciones + encabezado |
| `/data/manifest.json` | sha256 y fecha de corte |
| Metodología | Fuente, años, cómo se calculan los cortes de serie |

**Cifras para contrastar:** remesas de Nicaragua en 2024 = **26,6 % del PIB**; internet en 2000 =
**0,98 %**. Si el gráfico dice otra cosa, hay un error.

**Pruebas concretas**

- Cambia de indicador y de país: la URL debe actualizarse y el botón «atrás» debe funcionar.
- En móvil, el gráfico y la tabla deben seguir siendo legibles sin zoom horizontal.
- Descarga el CSV y ábrelo: comas decimales, puntos de miles, sin filas vacías.

**Límites conocidos:** son 10 indicadores y 8 países, no el catálogo completo del Banco Mundial.
El sitio no llama a la API en tiempo de ejecución: usa el CSV versionado. El corte actual es del
19 de noviembre de 2026 y se refresca con GitHub Actions el primer día de cada mes.

**Dónde está el código:** `radar-nica/README.md`, `radar-nica/etl/pipeline.mjs` y
`radar-nica/src/lib/series.ts`.

---

## Acta

**Qué es:** asistente que responde sobre cinco documentos y cita la frase exacta; si no hay
evidencia, se abstiene.

| Consulta | Resultado esperado |
| --- | --- |
| `/?q=cuanto es el viatico nacional` | Responde **35 dólares** con cita del documento |
| `/?q=presupuesto de mercadeo` | «Sin evidencia suficiente» (no está en el corpus) |
| `/?q=cuanto dura el periodo de prueba` | Respuesta con cita y enlace a la sección |
| `/?m=hybrid&q=...` | Modo híbrido: mismas citas, con la tabla comparativa |

**Qué revisar**

- La cita debe llevar a la sección y resaltar la frase exacta.
- El selector de modo (léxico / híbrido) debe explicar la diferencia sin marketing.
- La sección de evaluación: 17 casos, 14 con respuesta y 3 fuera del corpus; el híbrido acierta
  la sección el 100 % pero la primera cita el 93 %, frente al 100 % del léxico. Ese resultado
  incómodo está publicado a propósito.
- En móvil, la cita larga no debe romper el ancho.

**Límites conocidos:** cinco documentos y veinte secciones; la respuesta es extractiva (no redacta
con un modelo); solo español; el modo híbrido es experimental y por eso el predeterminado es el
léxico.

**Dónde está el código:** `acta/README.md`, `acta/src/lib/retrieval.ts` y `acta/eval/report.json`.

---

## Ver el código y correr en local

El repositorio: **https://github.com/HorusWolf/portafolio**

Cada carpeta tiene su README con capturas (`docs/`), decisiones técnicas y límites. Para correr
cualquiera:

```bash
cd portfolio   # o cupo, radar-nica, acta
npm install
npm run dev    # http://localhost:3000
```

Pruebas:

```bash
cd cupo && npm test        # 14
cd radar-nica && npm test  # 19
cd acta && npm test        # 25
```

Cupo en local necesita PostgreSQL; el procedimiento está en `cupo/README.md` y la guía completa de
despliegue en `DEPLOY.md`.

## Qué buscar (lista corta)

- Errores en la consola del navegador.
- Enlaces que no llevan a ningún lado o que abren el sitio equivocado.
- Tildes y mayúsculas: «Portafolio», «barbería», «días».
- Textos que prometan algo que el proyecto no hace.
- Contraste bajo o tipografía demasiado pequeña en móvil.
- Formularios que aceptan datos inválidos sin avisar.
- Cifras que no coincidan con las de este documento.
