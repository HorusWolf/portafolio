/**
 * Corpus de demostración: políticas internas de una empresa ficticia.
 *
 * Es contenido de ejemplo, no asesoría legal ni documentos reales. Existe para
 * que la recuperación, las citas y la abstención se puedan medir con preguntas
 * cuya respuesta correcta se conoce de antemano.
 */

export type Section = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type Document = {
  id: string;
  title: string;
  version: string;
  updated: string;
  owner: string;
  sections: Section[];
};

export const documents: Document[] = [
  {
    id: "viaticos",
    title: "Política de viáticos y viajes",
    version: "2.1",
    updated: "2026-02-14",
    owner: "Finanzas",
    sections: [
      {
        id: "viaticos-1",
        title: "1. Alcance y aprobación",
        paragraphs: [
          "Esta política aplica a todo el personal que viaje por cuenta de la empresa, dentro o fuera del país. Todo viaje debe solicitarse con al menos cinco días hábiles de anticipación mediante el formulario de la intranet.",
          "El jefe inmediato aprueba los viajes nacionales. Los viajes internacionales y cualquier viaje cuyo costo total supere los 500 dólares requieren además la aprobación escrita de Finanzas. Sin aprobación previa no se reembolsan gastos.",
        ],
      },
      {
        id: "viaticos-2",
        title: "2. Montos de viáticos",
        paragraphs: [
          "El viático nacional es de 35 dólares por día y cubre alimentación y gastos menores. Para viajes internacionales se paga un per diem de 80 dólares por día en Centroamérica y de 120 dólares por día en el resto del mundo.",
          "El viático se paga por día completo de viaje. Los días parciales se pagan al 50 por ciento. El alojamiento y el transporte se reembolsan aparte, contra factura, con un límite de 110 dólares por noche en viajes nacionales.",
        ],
      },
      {
        id: "viaticos-3",
        title: "3. Comprobantes y plazos",
        paragraphs: [
          "Toda persona debe presentar los comprobantes originales o electrónicos dentro de los diez días hábiles siguientes al regreso. Los gastos sin factura no se reembolsan, salvo propinas y transporte público de montos menores a 10 dólares.",
          "Finanzas procesa los reembolsos en el siguiente ciclo de pago, que se cierra los viernes. Una solicitud incompleta se devuelve y reinicia el plazo de diez días.",
        ],
      },
      {
        id: "viaticos-4",
        title: "4. Gastos no permitidos",
        paragraphs: [
          "No se reembolsan bebidas alcohólicas, minibar, entretenimiento, multas de tránsito ni upgrades de clase. Tampoco se reembolsan gastos de acompañantes.",
          "El uso de vehículo propio se reconoce a razón de 0.35 dólares por kilómetro recorrido, con un máximo de 150 dólares por viaje y previa autorización del jefe inmediato.",
        ],
      },
    ],
  },
  {
    id: "compras",
    title: "Manual de compras y proveedores",
    version: "3.0",
    updated: "2026-01-20",
    owner: "Operaciones",
    sections: [
      {
        id: "compras-1",
        title: "1. Umbrales de compra",
        paragraphs: [
          "Las compras menores a 500 dólares se realizan con caja chica y requieren una sola cotización. Entre 500 y 5,000 dólares se exigen tres cotizaciones escritas de proveedores distintos.",
          "Las compras superiores a 5,000 dólares requieren una licitación privada y la aprobación de un comité integrado por Operaciones, Finanzas y la dirección general. Las compras superiores a 25,000 dólares se publican en el portal de proveedores durante diez días hábiles.",
        ],
      },
      {
        id: "compras-2",
        title: "2. Selección de proveedores",
        paragraphs: [
          "Todo proveedor nuevo debe registrarse con su documentación fiscal vigente antes de emitir la primera orden de compra. El registro lo valida Operaciones y se revisa cada doce meses.",
          "Los criterios de evaluación son precio, plazo de entrega, calidad y cumplimiento. La puntuación se documenta en el expediente de la compra y se conserva por cinco años.",
        ],
      },
      {
        id: "compras-3",
        title: "3. Conflictos de interés",
        paragraphs: [
          "Cualquier persona involucrada en una compra debe declarar por escrito si tiene un vínculo familiar, comercial o de cualquier otra índole con un proveedor participante. La declaración se entrega antes de abrir las cotizaciones.",
          "Quien tenga un conflicto se abstiene de votar en el comité y de firmar la orden de compra. Ocultar un conflicto se considera falta grave según el reglamento interno.",
        ],
      },
      {
        id: "compras-4",
        title: "4. Pagos y recepción",
        paragraphs: [
          "El pago estándar es a 30 días calendario desde la recepción conforme de la factura. Todo pago anticipado requiere autorización de Finanzas y no puede superar el 40 por ciento del monto total.",
          "Ninguna factura se paga sin la recepción firmada por quien solicitó la compra. Las diferencias entre lo recibido y lo facturado se resuelven con el proveedor antes de liberar el pago.",
        ],
      },
    ],
  },
  {
    id: "teletrabajo",
    title: "Reglamento de teletrabajo",
    version: "1.4",
    updated: "2026-03-02",
    owner: "Personas",
    sections: [
      {
        id: "teletrabajo-1",
        title: "1. Modalidad y días remotos",
        paragraphs: [
          "El teletrabajo es una modalidad voluntaria y reversible. Cada equipo define hasta tres días remotos por semana, siempre que la cobertura del área esté garantizada.",
          "Los días remotos se acuerdan con el jefe inmediato y quedan registrados en el calendario compartido. Cambiarlos requiere avisar con 48 horas de anticipación salvo emergencia.",
        ],
      },
      {
        id: "teletrabajo-2",
        title: "2. Horario y disponibilidad",
        paragraphs: [
          "El horario núcleo es de 9:00 a 15:00, hora de Managua, de lunes a viernes. Fuera de ese bloque cada persona organiza su jornada para completar 40 horas semanales.",
          "Durante el horario núcleo se espera respuesta en los canales oficiales en un máximo de 30 minutos. Las reuniones con clientes tienen prioridad sobre el trabajo individual.",
        ],
      },
      {
        id: "teletrabajo-3",
        title: "3. Equipo y conectividad",
        paragraphs: [
          "La empresa entrega computadora portátil, cargador y auriculares con micrófono. El equipo es de uso exclusivo laboral y debe devolverse al terminar la relación de trabajo.",
          "Se reconoce un subsidio mensual de 25 dólares por conectividad, pagado con la nómina y sujeto a comprobante de servicio de internet a nombre de la persona. No se reembolsan equipos comprados sin autorización previa de Personas.",
        ],
      },
      {
        id: "teletrabajo-4",
        title: "4. Seguridad y lugar de trabajo",
        paragraphs: [
          "El espacio de trabajo debe tener conexión eléctrica segura, superficie estable y condiciones de iluminación y ventilación adecuadas. Personas envía una lista de verificación que la persona firma al inicio de la modalidad.",
          "No se permite trabajar desde espacios públicos abiertos cuando se maneje información confidencial. La pantalla debe bloquearse al ausentarse y la red wifi debe usar contraseña.",
        ],
      },
    ],
  },
  {
    id: "vacaciones",
    title: "Política de vacaciones y licencias",
    version: "2.3",
    updated: "2026-02-28",
    owner: "Personas",
    sections: [
      {
        id: "vacaciones-1",
        title: "1. Vacaciones anuales",
        paragraphs: [
          "Cada persona con contrato indefinido acumula 15 días hábiles de vacaciones por año trabajado. El personal con menos de un año acumula de forma proporcional al tiempo laborado.",
          "La solicitud se presenta con al menos 15 días calendario de anticipación y requiere aprobación del jefe inmediato. Las vacaciones no son transferibles ni compensables en dinero, salvo al finalizar la relación laboral.",
        ],
      },
      {
        id: "vacaciones-2",
        title: "2. Acumulación y traslado",
        paragraphs: [
          "Se pueden trasladar al año siguiente hasta 5 días hábiles. El resto debe tomarse dentro del año calendario correspondiente.",
          "Los días trasladados vencen el 31 de marzo del año siguiente y no generan pago si no se usan. Personas envía un recordatorio en enero a quienes tengan saldo pendiente.",
        ],
      },
      {
        id: "vacaciones-3",
        title: "3. Licencias con goce de sueldo",
        paragraphs: [
          "Se reconocen tres días hábiles por fallecimiento de familiar directo, cinco días por matrimonio y dos días por mudanza. Estas licencias se solicitan a Personas con la documentación que corresponda.",
          "Las licencias de maternidad y paternidad se rigen por la legislación vigente y se tramitan con el área de Personas al menos 30 días antes de la fecha prevista, cuando sea posible.",
        ],
      },
      {
        id: "vacaciones-4",
        title: "4. Ausencias y cobertura",
        paragraphs: [
          "Toda ausencia no planificada debe comunicarse al jefe inmediato antes de las 9:00 del primer día. Las ausencias de más de dos días requieren justificación médica o documental.",
          "Quien se ausente debe dejar una persona responsable de sus tareas urgentes y actualizar el estado de sus proyectos en la herramienta interna antes de salir.",
        ],
      },
    ],
  },
  {
    id: "seguridad",
    title: "Protocolo de seguridad de la información",
    version: "1.8",
    updated: "2026-03-10",
    owner: "Tecnología",
    sections: [
      {
        id: "seguridad-1",
        title: "1. Cuentas y contraseñas",
        paragraphs: [
          "Las contraseñas deben tener al menos 14 caracteres y no pueden reutilizarse entre servicios. Se exige segundo factor de autenticación en el correo corporativo, el repositorio de código y el sistema financiero.",
          "Las cuentas de personas que dejan la empresa se desactivan el mismo día de la salida. Tecnología revisa trimestralmente la lista de accesos activos con cada jefe de área.",
        ],
      },
      {
        id: "seguridad-2",
        title: "2. Clasificación de la información",
        paragraphs: [
          "La información se clasifica en pública, interna y confidencial. Los datos de clientes, contratos y credenciales son confidenciales; los comunicados y el material de marca son públicos.",
          "La información confidencial solo se comparte mediante enlaces con acceso restringido y fecha de expiración. Enviarla por canales personales está prohibido.",
        ],
      },
      {
        id: "seguridad-3",
        title: "3. Incidentes",
        paragraphs: [
          "Cualquier sospecha de correo fraudulento, pérdida de equipo o acceso no autorizado debe reportarse a seguridad@acta.demo dentro de las 24 horas siguientes. No se sanciona el reporte de buena fe.",
          "Tecnología contiene el incidente, documenta la línea de tiempo y notifica a la dirección si hay datos personales afectados. El análisis posterior se comparte con todo el equipo en un plazo de diez días hábiles.",
        ],
      },
      {
        id: "seguridad-4",
        title: "4. Respaldos y dispositivos",
        paragraphs: [
          "Los sistemas críticos se respaldan a diario y las copias se conservan por 30 días. Cada trimestre se prueba una restauración completa y se registra el resultado.",
          "El uso de unidades USB personales requiere autorización de Tecnología. Los equipos deben tener cifrado de disco activo y actualizaciones automáticas habilitadas.",
        ],
      },
    ],
  },
];
