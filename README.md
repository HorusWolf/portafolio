# Portafolio de Francisco Mejía

Cuatro proyectos desplegables, construidos con herramientas gratuitas y con la misma regla:
ningún número que no se pueda reproducir.

| Carpeta | Proyecto | Qué demuestra | Dominio |
| --- | --- | --- | --- |
| `portfolio/` | Portafolio bilingüe | Diseño editorial, contenido como datos, Next.js App Router | `francisco-mejia.dev` |
| `cupo/` | Cupo | Multi-tenant, reservas sin doble booking, PostgreSQL real | `cupo.francisco-mejia.dev` |
| `radar-nica/` | Radar Nica | ETL reproducible, datos abiertos, SVG a mano | `datos.francisco-mejia.dev` |
| `acta/` | Acta | Recuperación con citas, abstención medida, evaluación | `ia.francisco-mejia.dev` |

Cada carpeta es una aplicación Next.js independiente con su propio `package.json`, pruebas y
README. Este repositorio no usa workspaces: se despliega un proyecto de Vercel por carpeta.

## En vivo

| Proyecto | URL actual |
| --- | --- |
| Portafolio | https://portafolio-gamma-ten-49.vercel.app |
| Cupo | https://cupo-pi-opal.vercel.app |
| Radar Nica | https://radar-nica.vercel.app |
| Acta | https://acta-theta.vercel.app |

Las URLs de Vercel son provisionales: cuando `francisco-mejia.dev` esté registrado y apuntando a
Vercel, los enlaces pasan a `cupo.`, `datos.` e `ia.francisco-mejia.dev`.

## Verificación rápida

```bash
# Portafolio
cd portfolio && npm install && npm run build

# Cupo (necesita PostgreSQL; ver su README)
cd cupo && npm install && npm run db:reset && npm test && npm run build

# Radar Nica
cd radar-nica && npm install && npm test && npm run build

# Acta
cd acta && npm install && npm test && npm run build
```

| Proyecto | Pruebas | Qué cubren |
| --- | --- | --- |
| `portfolio` | `typecheck` + `build` | Tipos, rutas estáticas y metadatos |
| `cupo` | 14 | Disponibilidad, conflictos de reserva, validación |
| `radar-nica` | 19 | Escalas, ticks, cortes de serie, formato numérico |
| `acta` | 25 | Tokenización, chunking, BM25, vectores, abstención, evaluación |

## Despliegue

La guía completa —Vercel, Neon, dominio y DNS, subdominios y actualización programada— está
en [`DEPLOY.md`](DEPLOY.md). El recorrido de revisión, proyecto por proyecto, está en
[`REVIEW.md`](REVIEW.md).

Resumen:

1. Un repositorio de GitHub con las cuatro carpetas.
2. Cuatro proyectos de Vercel, cada uno con su *Root Directory*.
3. Una base Neon para Cupo; los otros tres no tienen estado.
4. Un dominio del Student Pack (Name.com, `.dev` gratis un año) con los nameservers de Vercel.

## Principios del repositorio

- **Datos honestos.** Las métricas de los casos de estudio salen de ejecutar el proyecto, no de
  una estimación. Cuando un resultado es incómodo —el modo híbrido de Acta pierde una cita— se
  publica igual.
- **Sin servicios de pago.** Vercel Hobby, Neon Free, GitHub Actions y datos del Banco Mundial.
  Nada requiere tarjeta.
- **Funciona sin claves.** Radar Nica no tiene backend; Acta responde sin API de modelos; Cupo
  corre con Postgres local. Las claves son opcionales, nunca un requisito para probar.
- **Enlaces reales.** Un proyecto sin demo público dice «Demo en camino» en lugar de apuntar a
  un dominio que no existe.

## Estructura

```
.
├─ portfolio/            Sitio principal (es/en)
├─ cupo/                 Sistema de reservas multi-tenant
├─ radar-nica/           Explorador de indicadores + ETL
├─ acta/                 Asistente de documentos con citas
├─ .github/workflows/    Actualización mensual del dataset de Radar Nica
├─ REVIEW.md             Guía para revisar los cuatro proyectos ya desplegados
├─ DEPLOY.md             Guía de despliegue paso a paso
└─ README.md
```

## Autor

Francisco Mejía — ingeniero en computación, Managua, Nicaragua.

- Correo: `josuemejiafs17@gmail.com`
- GitHub: [github.com/HorusWolf](https://github.com/HorusWolf)
- LinkedIn: [linkedin.com/in/francisco-mejia-sirias](https://www.linkedin.com/in/francisco-mejia-sirias)
