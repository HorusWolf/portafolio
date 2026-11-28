import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "matricula",
    index: "01",
    title: "Sistema de Matrícula",
    subtitle: {
      es: "Sistema de matrícula académica y landing institucional para el Colegio Parroquial San Martín de Porres.",
      en: "Academic enrollment system and institutional landing page for Colegio Parroquial San Martín de Porres.",
    },
    year: "2025 — 2026",
    role: {
      es: "Product Owner y desarrollador full-stack",
      en: "Product Owner and full-stack developer",
    },
    status: "live",
    stack: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
      "Vercel",
      "Render",
      "Neon",
    ],
    featured: true,
    glyph: "grid",
    accent: "#C8FF4D",
    summary: {
      es: "Digitalicé el proceso de admisión de un colegio: solicitudes, documentos, cupos por sección y seguimiento, con infraestructura gratuita y un equipo de dos personas.",
      en: "Digitized a school's admissions process: applications, documents, section capacity and tracking, on free infrastructure with a two-person team.",
    },
    demo: "",
    repo: "",
    metrics: [
      { value: "28", label: { es: "historias de usuario entregadas", en: "user stories delivered" } },
      { value: "6", label: { es: "sprints Scrum", en: "Scrum sprints" } },
      { value: "2", label: { es: "desarrolladores", en: "developers" } },
      { value: "$0", label: { es: "costo mensual de infraestructura", en: "monthly infrastructure cost" } },
    ],
    study: {
      intro: {
        es: "Un colegio recibía solicitudes de matrícula en papel, las transcribía a hojas de cálculo y coordinaba cupos por WhatsApp. El resultado: datos duplicados, documentos extraviados y ninguna visibilidad del estado de cada solicitud.",
        en: "A school took enrollment applications on paper, retyped them into spreadsheets, and coordinated seats over WhatsApp. The result: duplicated records, lost documents, and no visibility into the status of each application.",
      },
      blocks: [
        { type: "h2", text: { es: "El problema", en: "The problem" } },
        {
          type: "p",
          text: {
            es: "La matrícula ocurría en una sola semana al año. La secretaría atendía familias en ventanilla, llenaba formularios físicos y luego transcribía todo. Cada sección tiene un cupo limitado, así que decidir quién entraba dependía de contar filas en un Excel. No había forma de que una familia supiera si su solicitud estaba completa.",
            en: "Enrollment happened during a single week each year. The front office served families at the counter, filled out paper forms, and retyped everything later. Each grade section has limited capacity, so deciding who got in depended on counting rows in Excel. There was no way for a family to know whether their application was complete.",
          },
        },
        { type: "h2", text: { es: "Mi rol", en: "My role" } },
        {
          type: "p",
          text: {
            es: "Fui Product Owner y desarrollador. Levanté el proceso con la dirección del colegio, traduje el flujo a 28 historias de usuario, prioricé el backlog en seis sprints y construí la mayor parte del frontend y del modelo de datos. El equipo lo completaban dos desarrolladores.",
            en: "I was Product Owner and developer. I mapped the process with the school's leadership, translated it into 28 user stories, prioritized the backlog across six sprints, and built most of the frontend and the data model. The team was completed by two developers.",
          },
        },
        { type: "h2", text: { es: "Decisiones de diseño", en: "Design decisions" } },
        {
          type: "ul",
          items: {
            es: [
              "Modelo centrado en la solicitud, no en el estudiante: una familia puede postular a varios hermanos y cada solicitud tiene su propio estado, documentos y decisión.",
              "Restricciones en PostgreSQL para los invariantes que no se negocian: cupo por sección, unicidad de cédula por año escolar y transiciones de estado válidas.",
              "Validación con Zod en el servidor y en el cliente, con el mismo esquema. Nunca confiar en el formulario.",
              "Autenticación con JWT en cookie httpOnly y autorización por rol: secretaría gestiona solicitudes, dirección aprueba, administración configura el año escolar.",
              "Registro de auditoría para cada cambio de estado, porque en un proceso de admisión la trazabilidad es parte del producto.",
              "Infraestructura gratuita desde el día uno: Vercel para el frontend, Render para la API, Neon para PostgreSQL y Supabase para archivos. Los cold starts se manejan con estados de carga explícitos y reintentos.",
            ],
            en: [
              "Application-centric model, not student-centric: a family can apply for several siblings, and each application has its own status, documents, and decision.",
              "PostgreSQL constraints for non-negotiable invariants: section capacity, unique national ID per school year, and valid state transitions.",
              "Zod validation on both server and client with the same schema. Never trust the form.",
              "JWT auth in an httpOnly cookie and role-based authorization: front office manages applications, the principal approves, administration configures the school year.",
              "Audit log for every status change, because in an admissions process traceability is part of the product.",
              "Free infrastructure from day one: Vercel for the frontend, Render for the API, Neon for PostgreSQL, and Supabase for files. Cold starts are handled with explicit loading states and retries.",
            ],
          },
        },
        {
          type: "diagram",
          nodes: [
            { label: { es: "Next.js 14", en: "Next.js 14" }, detail: { es: "Landing + portal de solicitudes", en: "Landing page + application portal" } },
            { label: { es: "API Express", en: "Express API" }, detail: { es: "Validación, reglas, JWT", en: "Validation, rules, JWT" } },
            { label: { es: "PostgreSQL", en: "PostgreSQL" }, detail: { es: "Neon · cupos y estados", en: "Neon · capacity and statuses" } },
            { label: { es: "Supabase", en: "Supabase" }, detail: { es: "Documentos de las familias", en: "Family documents" } },
          ],
          caption: {
            es: "Tres capas, un solo responsable: el equipo completo éramos dos personas.",
            en: "Three layers, one owner: the whole team was two people.",
          },
        },
        { type: "h2", text: { es: "El resultado", en: "The outcome" } },
        {
          type: "p",
          text: {
            es: "El colegio pasó de transcribir formularios a revisar solicitudes en un panel, con el cupo de cada sección calculado por la base de datos y las familias consultando el estado con su número de solicitud. Las 28 historias se entregaron en seis sprints y el sistema sigue en uso.",
            en: "The school moved from retyping forms to reviewing applications in a dashboard, with each section's capacity computed by the database and families checking their status with an application number. All 28 stories shipped across six sprints, and the system is still in use.",
          },
        },
        {
          type: "callout",
          title: { es: "Lo que haría distinto", en: "What I'd do differently" },
          text: {
            es: "Empezaría con migraciones SQL versionadas en lugar de las de Sequelize: cuando el esquema cambia tanto en las primeras semanas, el SQL explícito es más fácil de revisar. También habría invertido antes en pruebas de integración para los cambios de estado, que era la parte más delicada del flujo.",
            en: "I'd start with versioned SQL migrations instead of Sequelize's: when the schema changes that much in the first weeks, explicit SQL is easier to review. I'd also have invested earlier in integration tests for status transitions, which were the most delicate part of the flow.",
          },
        },
      ],
      learnings: {
        es: [
          "Un backlog bien cortado vale más que un equipo grande: seis sprints con alcance claro superaron cualquier estimación optimista.",
          "La trazabilidad no es burocracia; es lo que hace que un sistema de admisiones sea confiable.",
          "El tier gratuito impone latencia y límites reales. Diseñar para eso desde el inicio evita promesas incumplidas.",
        ],
        en: [
          "A well-sliced backlog beats a big team: six sprints with clear scope outperformed any optimistic estimate.",
          "Traceability isn't bureaucracy; it's what makes an admissions system trustworthy.",
          "The free tier imposes real latency and limits. Designing for that from the start avoids broken promises.",
        ],
      },
    },
  },
  {
    slug: "cupo",
    index: "02",
    title: "Cupo",
    subtitle: {
      es: "SaaS multi-tenant de reservas para negocios de servicios: agenda, personal, servicios y disponibilidad real.",
      en: "Multi-tenant booking SaaS for service businesses: calendar, staff, services and real availability.",
    },
    year: "2026",
    role: {
      es: "Diseño y desarrollo — proyecto propio",
      en: "Design and development — personal project",
    },
    status: "live",
    stack: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL",
      "SQL",
      "Tailwind CSS",
      "Vitest",
      "Docker",
      "GitHub Actions",
    ],
    featured: true,
    glyph: "calendar",
    accent: "#8AB4FF",
    summary: {
      es: "Un negocio por base de datos, no una base de datos por negocio. Reservas sin dobles agendas, disponibilidad calculada y permisos por recurso.",
      en: "One database for many businesses, not one database per business. Conflict-free bookings, computed availability, and per-resource permissions.",
    },
    demo: "",
    repo: "",
    metrics: [
      { value: "0", label: { es: "dobles reservas posibles por diseño", en: "double bookings possible by design" } },
      { value: "2", label: { es: "roles con permisos distintos", en: "roles with different permissions" } },
      { value: "3", label: { es: "capas de validación", en: "validation layers" } },
      { value: "1", label: { es: "fuente de verdad para la agenda", en: "source of truth for the calendar" } },
    ],
    study: {
      intro: {
        es: "Los negocios pequeños agendan por WhatsApp. Eso funciona hasta que dos clientes llegan a la misma hora, o hasta que el dueño no recuerda si el bloque de las 3 pm era una cita o un espacio para almorzar.",
        en: "Small businesses book appointments over WhatsApp. That works until two clients show up at the same time, or until the owner can't remember whether the 3 pm block was a booking or lunch.",
      },
      blocks: [
        { type: "h2", text: { es: "El problema real", en: "The real problem" } },
        {
          type: "p",
          text: {
            es: "No es un problema de interfaz bonita: es un problema de consistencia. La agenda es un recurso compartido y, sin una fuente de verdad transaccional, cada persona que agenda tiene una versión distinta de la realidad.",
            en: "It's not a pretty-interface problem: it's a consistency problem. The calendar is a shared resource, and without a transactional source of truth, every person booking holds a different version of reality.",
          },
        },
        { type: "h2", text: { es: "Multi-tenancy desde el esquema", en: "Multi-tenancy from the schema down" } },
        {
          type: "p",
          text: {
            es: "Cada tabla de negocio lleva tenant_id, y todas las consultas pasan por un helper que exige el tenant de la sesión. No hay una consulta “global” que pueda filtrar datos de otro negocio por accidente. Los identificadores públicos son slugs, nunca IDs incrementales.",
            en: "Every business table carries tenant_id, and every query goes through a helper that requires the session's tenant. There is no “global” query that can leak another business's data by accident. Public identifiers are slugs, never incrementing IDs.",
          },
        },
        { type: "h2", text: { es: "Cómo se evita una doble reserva", en: "How double booking is prevented" } },
        {
          type: "p",
          text: {
            es: "La validación en la interfaz no basta: dos peticiones simultáneas pueden pasar el chequeo al mismo tiempo. La garantía está en PostgreSQL — un índice único sobre (staff_id, starts_at) para citas activas, y una transacción que bloquea la fila del profesional antes de insertar. La aplicación traduce el error de conflicto a un mensaje entendible.",
            en: "UI validation isn't enough: two simultaneous requests can pass the check at the same time. The guarantee lives in PostgreSQL — a unique index on (staff_id, starts_at) for active appointments, plus a transaction that locks the staff row before inserting. The app translates the conflict error into a human message.",
          },
        },
        {
          type: "code",
          lang: "sql",
          caption: {
            es: "La regla de negocio más importante, escrita donde no se puede saltar.",
            en: "The most important business rule, written where it can't be bypassed.",
          },
          code: `CREATE UNIQUE INDEX one_active_booking_per_slot
  ON appointments (staff_id, starts_at)
  WHERE status IN ('pending', 'confirmed');

-- The booking transaction:
BEGIN;
SELECT id FROM staff WHERE id = $1 AND tenant_id = $2 FOR UPDATE;
INSERT INTO appointments (tenant_id, staff_id, service_id, starts_at, ends_at)
VALUES ($2, $1, $3, $4, $5);
COMMIT;`,
        },
        { type: "h2", text: { es: "Disponibilidad calculada, no almacenada", en: "Computed availability, not stored" } },
        {
          type: "p",
          text: {
            es: "No guardo slots vacíos. La disponibilidad se deriva de tres entradas: horario del negocio, excepciones (feriados, vacaciones) y citas existentes. Una función pura recibe esos datos y devuelve los huecos, lo que la hace trivial de probar y de razonar.",
            en: "I don't store empty slots. Availability derives from three inputs: business hours, exceptions (holidays, time off), and existing appointments. A pure function takes those and returns the gaps, which makes it trivial to test and reason about.",
          },
        },
        {
          type: "ul",
          items: {
            es: [
              "Sesiones firmadas con JWT en cookie httpOnly, SameSite=Lax y expiración corta; contraseñas con bcrypt y límite de intentos por IP.",
              "Autorización por recurso: tener sesión no significa poder editar el servicio de otro negocio ni la agenda de otro profesional.",
              "Server Actions con esquemas Zod compartidos; nada de endpoints que acepten JSON sin validar.",
              "Patrón outbox para notificaciones: la cita se guarda aunque el correo falle, y un worker reintenta. Nunca perder una reserva por un email.",
              "Pruebas del dominio con Vitest: generación de slots, zonas horarias, solapamientos, buffers entre citas y transiciones de estado.",
            ],
            en: [
              "Sessions signed with JWT in an httpOnly, SameSite=Lax cookie with short expiry; bcrypt passwords and per-IP attempt limits.",
              "Per-resource authorization: having a session doesn't mean you can edit another business's service or another professional's calendar.",
              "Server Actions with shared Zod schemas; no endpoint accepts unvalidated JSON.",
              "Outbox pattern for notifications: the appointment is saved even if email fails, and a worker retries. Never lose a booking to an email.",
              "Domain tests with Vitest: slot generation, time zones, overlaps, buffers between appointments, and state transitions.",
            ],
          },
        },
        {
          type: "diagram",
          nodes: [
            { label: { es: "Cliente", en: "Client" }, detail: { es: "Reserva pública · slug del negocio", en: "Public booking · business slug" } },
            { label: { es: "Server Actions", en: "Server Actions" }, detail: { es: "Zod + sesión + tenant", en: "Zod + session + tenant" } },
            { label: { es: "PostgreSQL", en: "PostgreSQL" }, detail: { es: "Transacción + índice único", en: "Transaction + unique index" } },
            { label: { es: "Outbox", en: "Outbox" }, detail: { es: "Correo y recordatorios", en: "Email and reminders" } },
          ],
          caption: {
            es: "La base de datos es la última línea de defensa, no el frontend.",
            en: "The database is the last line of defense, not the frontend.",
          },
        },
        {
          type: "callout",
          title: { es: "Estado actual", en: "Current status" },
          text: {
            es: "Está desplegado con Neon y Vercel: la demo pública incluye datos de ejemplo y credenciales abiertas (demo@cupo.app / demo1234), y el índice único de la base impide el doble booking. El código está en el repositorio.",
            en: "It's deployed on Neon and Vercel: the public demo ships sample data and open credentials (demo@cupo.app / demo1234), and the database's unique index prevents double booking. The code is in the repository.",
          },
        },
      ],
      learnings: {
        es: [
          "Las restricciones de base de datos son documentación ejecutable: explican el negocio mejor que un README.",
          "Multi-tenancy no es un filtro; es una decisión que atraviesa esquema, consultas, sesiones y pruebas.",
          "Escribir la función de disponibilidad como algo puro convirtió la parte más frágil en la más fácil de probar.",
        ],
        en: [
          "Database constraints are executable documentation: they explain the business better than a README.",
          "Multi-tenancy isn't a filter; it's a decision that cuts through schema, queries, sessions, and tests.",
          "Writing availability as a pure function turned the most fragile part into the easiest to test.",
        ],
      },
    },
  },
  {
    slug: "radar-nica",
    index: "03",
    title: "Radar Nica",
    subtitle: {
      es: "Explorador de indicadores de Nicaragua con datos abiertos del Banco Mundial, sin backend y sin costo.",
      en: "Explorer for Nicaragua's indicators using World Bank open data, with no backend and no cost.",
    },
    year: "2026",
    role: {
      es: "Pipeline de datos, visualización y frontend",
      en: "Data pipeline, visualization and frontend",
    },
    status: "live",
    stack: ["Next.js 16", "TypeScript", "Node.js", "SQL", "SVG", "Vitest", "GitHub Actions"],
    featured: true,
    glyph: "chart",
    accent: "#FFB86B",
    summary: {
      es: "Un pipeline reproducible convierte la API del Banco Mundial en un dataset versionado; el sitio lo explora con gráficas propias y comparaciones entre países.",
      en: "A reproducible pipeline turns the World Bank API into a versioned dataset; the site explores it with custom charts and country comparisons.",
    },
    demo: "",
    repo: "",
    metrics: [
      { value: "10", label: { es: "indicadores normalizados", en: "normalized indicators" } },
      { value: "25", label: { es: "años de serie histórica", en: "years of history" } },
      { value: "7", label: { es: "países comparables", en: "comparable countries" } },
      { value: "0", label: { es: "servidores o bases de datos", en: "servers or databases" } },
    ],
    study: {
      intro: {
        es: "Nicaragua tiene datos públicos dispersos y difíciles de comparar. Radar Nica toma una fuente confiable —la API del Banco Mundial— y la convierte en una herramienta que responde preguntas concretas en segundos.",
        en: "Nicaragua's public data is scattered and hard to compare. Radar Nica takes a reliable source — the World Bank API — and turns it into a tool that answers concrete questions in seconds.",
      },
      blocks: [
        { type: "h2", text: { es: "El problema", en: "The problem" } },
        {
          type: "p",
          text: {
            es: "Los datos están, pero consultarlos exige saber qué indicador pedir, construir una URL, interpretar un JSON con metadatos y volver a graficar. La mayoría de las personas que necesitan la respuesta no van a hacer ese trabajo.",
            en: "The data exists, but using it means knowing which indicator to request, building a URL, interpreting a JSON payload with metadata, and charting it yourself. Most people who need the answer won't do that work.",
          },
        },
        { type: "h2", text: { es: "Pipeline reproducible", en: "Reproducible pipeline" } },
        {
          type: "p",
          text: {
            es: "Un script de Node consulta la API, valida la forma de cada serie, normaliza tipos y escribe un CSV versionado en el repositorio. Si la fuente cambia, el diff muestra exactamente qué cambió. El sitio nunca llama a la API en tiempo de ejecución: lee el dataset, así que carga rápido, funciona sin red externa y es auditable.",
            en: "A Node script queries the API, validates each series' shape, normalizes types, and writes a versioned CSV into the repository. If the source changes, the diff shows exactly what changed. The site never calls the API at runtime: it reads the dataset, so it loads fast, works without an external network, and is auditable.",
          },
        },
        {
          type: "code",
          lang: "js",
          caption: {
            es: "El pipeline falla si el dato no tiene la forma esperada. Preferible a graficar basura.",
            en: "The pipeline fails if the data doesn't match the expected shape. Better than charting garbage.",
          },
          code: `const res = await fetch(\`\${BASE}/country/\${iso}/indicator/\${code}?format=json&per_page=200\`);
const [meta, rows] = await res.json();
if (!Array.isArray(rows) || meta.total === undefined) {
  throw new Error(\`Unexpected payload for \${code}/\${iso}\`);
}
const clean = rows
  .filter((r) => r.value !== null)
  .map((r) => ({ country: iso, indicator: code, year: Number(r.date), value: r.value }));`,
        },
        { type: "h2", text: { es: "Decisiones de visualización", en: "Visualization decisions" } },
        {
          type: "ul",
          items: {
            es: [
              "Gráficas SVG escritas a mano en vez de una librería: control total del trazo, del eje y del tooltip, y cero kilobytes de dependencia.",
              "Cada serie declara su unidad y su escala; comparar PIB con población sin normalizar es un error que la interfaz no permite cometer.",
              "El estado vive en la URL: indicador, rango de años y país comparado se pueden compartir como enlace.",
              "La fuente y la fecha de extracción aparecen siempre junto al dato. Sin procedencia, una gráfica es una opinión.",
              "Accesibilidad: tabla de datos equivalente, contraste suficiente y navegación por teclado en todos los controles.",
            ],
            en: [
              "Hand-written SVG charts instead of a library: full control over paths, axes and tooltips, and zero kilobytes of dependency.",
              "Every series declares its unit and scale; comparing GDP with population without normalizing is a mistake the interface doesn't allow.",
              "State lives in the URL: indicator, year range and comparison country can be shared as a link.",
              "Source and extraction date always appear next to the data. Without provenance, a chart is an opinion.",
              "Accessibility: an equivalent data table, sufficient contrast, and keyboard navigation across all controls.",
            ],
          },
        },
        {
          type: "diagram",
          nodes: [
            { label: { es: "World Bank API", en: "World Bank API" }, detail: { es: "Indicadores por país", en: "Indicators by country" } },
            { label: { es: "pipeline.mjs", en: "pipeline.mjs" }, detail: { es: "Validar · normalizar", en: "Validate · normalize" } },
            { label: { es: "CSV versionado", en: "Versioned CSV" }, detail: { es: "Diff auditable en Git", en: "Auditable diff in Git" } },
            { label: { es: "Next.js estático", en: "Static Next.js" }, detail: { es: "SVG + estado en URL", en: "SVG + URL state" } },
          ],
          caption: {
            es: "De una API lenta y verbosa a un archivo que se puede revisar en un pull request.",
            en: "From a slow, verbose API to a file you can review in a pull request.",
          },
        },
        {
          type: "callout",
          title: { es: "Por qué importa", en: "Why it matters" },
          text: {
            es: "El proyecto demuestra el trabajo que no se ve: definir el esquema, validar la fuente, versionar el dato y recién después dibujar. La gráfica es la parte fácil.",
            en: "The project shows the invisible work: defining the schema, validating the source, versioning the data, and only then drawing. The chart is the easy part.",
          },
        },
      ],
      learnings: {
        es: [
          "Un dataset pequeño y validado vale más que un dashboard enorme alimentado por una API que puede cambiar sin avisar.",
          "El estado en la URL es la forma más barata de hacer un producto compartible.",
          "Dibujar SVG a mano obliga a entender la escala, que es donde se esconden las gráficas que mienten.",
        ],
        en: [
          "A small, validated dataset beats a huge dashboard fed by an API that can change without notice.",
          "URL state is the cheapest way to make a product shareable.",
          "Hand-drawing SVG forces you to understand scale, which is where misleading charts hide.",
        ],
      },
    },
  },
  {
    slug: "acta",
    index: "04",
    title: "Acta",
    subtitle: {
      es: "Asistente de documentos con recuperación aumentada: respuestas con citas verificables y evaluación medida.",
      en: "Document assistant with retrieval augmentation: answers with verifiable citations and measured evaluation.",
    },
    year: "2026",
    role: {
      es: "Backend, recuperación y evaluación",
      en: "Backend, retrieval and evaluation",
    },
    status: "live",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "BM25", "RRF", "Vitest"],
    featured: true,
    glyph: "doc",
    accent: "#D9A7FF",
    summary: {
      es: "Búsqueda aumentada sin humo: recuperación híbrida, respuestas extractivas que citan el fragmento exacto y un arnés de evaluación que mide si realmente responde.",
      en: "Augmented search without the hype: hybrid retrieval, extractive answers that cite the exact passage, and an evaluation harness that measures whether it actually works.",
    },
    demo: "",
    repo: "",
    metrics: [
      { value: "100%", label: { es: "respuestas con cita al fragmento", en: "answers with a passage citation" } },
      { value: "2", label: { es: "modos de recuperación", en: "retrieval modes" } },
      { value: "1", label: { es: "comando para reproducir la evaluación", en: "command to reproduce the eval" } },
      { value: "0", label: { es: "claves necesarias para probar la demo", en: "keys needed to try the demo" } },
    ],
    study: {
      intro: {
        es: "Un asistente que responde sobre documentos sin recuperación solo puede improvisar. Acta separa el problema en dos: encontrar el pasaje correcto y responder únicamente con ese pasaje. No hay generación libre: la respuesta es la oración citada.",
        en: "An assistant that answers about documents without retrieval can only improvise. Acta splits the problem in two: find the right passage, then answer only from that passage. There is no free generation: the answer is the quoted sentence.",
      },
      blocks: [
        { type: "h2", text: { es: "El problema", en: "The problem" } },
        {
          type: "p",
          text: {
            es: "Los asistentes suelen responder con seguridad sobre reglamentos, contratos o políticas internas que no conocen. El fallo no es de redacción: es de recuperación. Si el contexto es incorrecto, la respuesta será incorrecta y convincente.",
            en: "Assistants often answer confidently about regulations, contracts, or internal policies they don't know. The failure isn't wording: it's retrieval. If the context is wrong, the answer will be wrong and convincing.",
          },
        },
        { type: "h2", text: { es: "Recuperación híbrida", en: "Hybrid retrieval" } },
        {
          type: "p",
          text: {
            es: "El pipeline parte los documentos por sección y por oración, conserva la referencia a la sección original y calcula dos señales: BM25 sobre términos normalizados y similitud vectorial sobre n-gramas de caracteres hasheados. Los rankings se fusionan con reciprocal rank fusion. Ambos modos corren sin clave de API. El léxico quedó como predeterminado porque, medido contra el mismo conjunto, el híbrido no mejora la recuperación y pierde una cita.",
            en: "The pipeline splits documents by section and sentence, keeps a reference to the original section, and computes two signals: BM25 over normalized terms and vector similarity over hashed character n-grams. Rankings are combined with reciprocal rank fusion. Both modes run without an API key. Lexical stayed the default because, measured on the same set, hybrid doesn't improve retrieval and loses one citation.",
          },
        },
        {
          type: "code",
          lang: "ts",
          caption: { es: "La compuerta de abstención siempre lee la señal léxica.", en: "The abstention gate always reads the lexical signal." },
          code: `const lexical = index.search(tokens, 12);
const vector = vectorIndex.search(embed(question), 12);
const fused = reciprocalRankFusion(lexical, vector);

const [gate] = lexical;
if (gate.score < MIN_SCORE || coverage(gate) < MIN_COVERAGE) {
  return abstain("No encontre evidencia suficiente en los documentos.");
}

return cite(fused.slice(0, 3));`,
        },
        { type: "h2", text: { es: "Evaluación antes que demo", en: "Evaluation before demo" } },
        {
          type: "ul",
          items: {
            es: [
              "Diecisiete preguntas escritas a mano: catorce con sección esperada y tres fuera del corpus.",
              "Hit@3 de la sección correcta, precisión de la primera cita y abstención correcta; el reporte se regenera en cada `npm test`.",
              "Umbral declarado en el código: score léxico ≥ 3 y cobertura ≥ 34%. Un “no sé” es una función, no un fallo.",
              "Los dos modos se evalúan con el mismo conjunto: el híbrido quedó en 93% de primera cita frente al 100% del léxico, y por eso no es el predeterminado.",
              "Pruebas unitarias de tokenización, chunking, ranking, vectores y contrato de citas.",
            ],
            en: [
              "Seventeen hand-written questions: fourteen with an expected section and three outside the corpus.",
              "Hit@3 of the expected section, first-citation accuracy and correct abstention; the report is regenerated on every `npm test`.",
              "Threshold declared in code: lexical score ≥ 3 and coverage ≥ 34%. “I don't know” is a feature, not a failure.",
              "Both modes run on the same set: hybrid landed at 93% first-citation accuracy against 100% for lexical, which is why it isn't the default.",
              "Unit tests for tokenization, chunking, ranking, vectors and the citation contract.",
            ],
          },
        },
        {
          type: "diagram",
          nodes: [
            { label: { es: "Documentos", en: "Documents" }, detail: { es: "Chunking con solapamiento", en: "Overlapping chunking" } },
            { label: { es: "Índice", en: "Index" }, detail: { es: "BM25 + n-gramas", en: "BM25 + n-grams" } },
            { label: { es: "Ranking", en: "Ranking" }, detail: { es: "Reciprocal rank fusion", en: "Reciprocal rank fusion" } },
            { label: { es: "Respuesta", en: "Answer" }, detail: { es: "Citas + abstención", en: "Citations + abstention" } },
          ],
          caption: {
            es: "La recuperación y la evaluación son el producto.",
            en: "Retrieval and evaluation are the product.",
          },
        },
      ],
      learnings: {
        es: [
          "El conjunto de evaluación es el artefacto más valioso: sin él, cada cambio de tokenización es una corazonada.",
          "La abstención mejora la confianza más que cualquier mejora de redacción.",
          "Un modo sin clave convierte un sistema de recuperación en algo que cualquiera puede probar en diez segundos.",
        ],
        en: [
          "The evaluation set is the most valuable artifact: without it, every tokenization change is a hunch.",
          "Abstention builds more trust than any wording improvement.",
          "A keyless mode turns a retrieval system into something anyone can try in ten seconds.",
        ],
      },
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
