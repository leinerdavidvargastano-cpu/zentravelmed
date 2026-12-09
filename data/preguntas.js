// Preguntas frecuentes de la agencia. Se muestran en la portada y en Contacto,
// y Google las lee como datos estructurados (FAQPage).
// Para cambiar una respuesta, se edita aquí. Ojo: solo poner lo que sea cierto.

export const preguntasAgencia = [
  {
    pregunta: "¿Dónde está ubicada Zen Travel Medellín?",
    respuesta:
      "Somos una agencia de viajes en Medellín, Antioquia. Atendemos por WhatsApp, teléfono y correo, así que también podemos ayudarte si vives en otra ciudad de Colombia.",
  },
  {
    pregunta: "¿Cómo cotizo un viaje?",
    respuesta:
      "Llena el formulario de la página Cotizar viaje o escríbenos por WhatsApp. Cuéntanos el destino, las fechas y cuántas personas viajan, y te enviamos una propuesta a tu medida. La cotización no tiene costo.",
  },
  {
    pregunta: "¿Qué incluyen los planes de viaje?",
    respuesta:
      "Depende del destino y de lo que necesites. Podemos armar tu plan con vuelos, hotel, desayuno, traslados, tours y city tour, además de la asesoría durante todo el viaje.",
  },
  {
    pregunta: "¿Me atiende una persona o un chatbot?",
    respuesta:
      "Siempre te atiende una persona. Dayana Ahumada, nuestra asesora de viajes, responde cada mensaje y te acompaña desde que planeas el viaje hasta que regresas.",
  },
  {
    pregunta: "¿Venden cruceros?",
    respuesta:
      "Sí. Somos expertos certificados en grupos de Royal Caribbean y te ayudamos a elegir el barco, la ruta y el camarote ideal para viajar en pareja, en familia o en grupo.",
  },
  {
    pregunta: "¿Organizan viajes a destinos que no están en la página?",
    respuesta:
      "Sí. Nuestra lista muestra los destinos más pedidos, pero armamos viajes a otros lugares de Colombia y del mundo. Escríbenos a dónde quieres ir y lo planeamos contigo.",
  },
  {
    pregunta: "¿Arman viajes para lunas de miel, familias y grupos?",
    respuesta:
      "Sí. Diseñamos lunas de miel, vacaciones en familia, viajes con amigos, grupos y escapadas de fin de semana, siempre según tu presupuesto y tus gustos.",
  },
  {
    pregunta: "¿Cómo encontrar tiquetes aéreos baratos desde Colombia para viajar al exterior?",
    respuesta:
      "Compra con anticipación, ojalá dos o tres meses antes; sé flexible con las fechas y evita la temporada alta en Colombia (diciembre, enero, Semana Santa y mitad de año). Muchas veces sale mejor un plan completo con vuelo y hotel que comprar todo por separado. Escríbenos con tus fechas y te comparamos opciones.",
  },
  {
    pregunta: "¿Es mejor reservar con una agencia o en una plataforma de internet?",
    respuesta:
      "En una plataforma reservas tú solo y, si algo sale mal, hablas con un sistema automático. Con nosotros te atiende una persona que te ayuda a elegir el hotel, revisa los requisitos de tu viaje y te acompaña si hay un cambio de vuelo o un imprevisto, antes y durante el viaje.",
  },
];

// Preguntas frecuentes de cada destino (por slug de data/destinos.js).
// Se muestran en la página del destino y Google las lee como FAQPage.
// Salen de lo que la gente pregunta en Google y a ChatGPT.
//
// OJO: los requisitos de viaje cambian. Revisarlos cada cierto tiempo en las
// páginas oficiales y actualizar la fecha de "requisitosRevisados".
//  - República Dominicana: https://eticket.migracion.gob.do
//  - México: Instituto Nacional de Migración (INM) y Cancillería de Colombia
//  - Salida de Colombia: Check-Mig de Migración Colombia
export const requisitosRevisados = "diciembre de 2026";

export const preguntasDestinos = {
  "punta-cana": [
    {
      pregunta: "¿Qué necesito para viajar a República Dominicana desde Colombia?",
      respuesta:
        "Los colombianos no necesitan visa para ir de turismo a República Dominicana (estadías de hasta 30 días). Necesitas pasaporte vigente (te recomendamos que tenga al menos 6 meses de vigencia), tiquete de ida y regreso, la reserva de tu hotel y el e-Ticket, el formulario electrónico gratuito de migración dominicana. Para salir de Colombia también debes hacer el Check-Mig de Migración Colombia. Te ayudamos con todo al cotizar.",
    },
    {
      pregunta: "¿Cómo se llena el e-Ticket para entrar a República Dominicana?",
      respuesta:
        "Se llena gratis en la página oficial eticket.migracion.gob.do, hasta dos meses antes del viaje. Al terminar te da un código QR que muestras al llegar y al salir del país. Una familia o grupo puede llenar un solo e-Ticket.",
    },
    {
      pregunta: "¿Piden vacunas para viajar a Punta Cana?",
      respuesta:
        "No hay vacunas obligatorias para los viajeros colombianos y República Dominicana no exige el certificado de fiebre amarilla. Aun así, es bueno llevar tu carné de vacunación al día.",
    },
    {
      pregunta: "¿Cuál es la mejor época para viajar a Punta Cana?",
      respuesta:
        "La temporada seca, de diciembre a abril, es la de mejor clima y la más pedida. De junio a noviembre es temporada de huracanes en el Caribe: hay buenos precios, pero puede llover más. Punta Cana tiene playa y calor todo el año.",
    },
    {
      pregunta: "¿Qué incluye un hotel todo incluido en Punta Cana?",
      respuesta:
        "Por lo general incluye el alojamiento, todas las comidas, bebidas con y sin alcohol, piscinas, playa y actividades del hotel. Algunos restaurantes especiales, el spa y las excursiones se pagan aparte. Cada hotel es distinto: en la cotización te detallamos qué incluye el tuyo.",
    },
    {
      pregunta: "¿Qué moneda se usa en Punta Cana?",
      respuesta:
        "La moneda es el peso dominicano, pero en los hoteles y zonas turísticas de Punta Cana se aceptan dólares y tarjetas. Lleva algo de efectivo en dólares para propinas y compras pequeñas.",
    },
    {
      pregunta: "¿Necesito seguro de viaje para República Dominicana?",
      respuesta:
        "No lo exigen para entrar, pero sí te lo recomendamos: la atención médica para turistas es costosa. Podemos incluir la asistencia de viaje en tu plan.",
    },
  ],
  cancun: [
    {
      pregunta: "¿Qué documentos necesito para viajar de Colombia a México?",
      respuesta:
        "Los colombianos no necesitan visa para ir de turismo a México (estadías de menos de 180 días). Necesitas pasaporte vigente con al menos 6 meses de validez, tiquete de regreso y la reserva de tu hotel. La Cancillería de Colombia indica hacer antes del viaje el pre-registro ante el Instituto Nacional de Migración (INM) de México, y para salir de Colombia debes hacer el Check-Mig. Te ayudamos con todo al cotizar.",
    },
    {
      pregunta: "¿Qué preguntan en migración al llegar a Cancún?",
      respuesta:
        "Migración de México puede preguntarte el motivo del viaje, dónde te vas a hospedar y cuándo regresas, y pedirte que muestres el tiquete de regreso, la reserva del hotel y que tienes dinero para tu estadía. Lleva estos documentos impresos o en el celular. Con un plan de agencia los tienes todos listos.",
    },
    {
      pregunta: "¿Los menores de edad necesitan permiso para viajar a México?",
      respuesta:
        "Si un menor de 18 años viaja sin uno o sin ambos padres, necesita un permiso de salida del país autenticado en notaría, como lo exige Migración Colombia, y México también puede pedir esa autorización al llegar. Si viaja con los dos padres, solo necesita su pasaporte y los mismos requisitos de un adulto.",
    },
    {
      pregunta: "¿Cuál es la mejor época para viajar a Cancún?",
      respuesta:
        "De diciembre a abril hay menos lluvia y el mar suele estar más bonito. De junio a noviembre es temporada de huracanes, y entre la primavera y el verano puede llegar sargazo (algas) a algunas playas. Te recomendamos la zona y el hotel según la fecha de tu viaje.",
    },
    {
      pregunta: "¿Qué moneda se usa en Cancún?",
      respuesta:
        "La moneda es el peso mexicano. En Cancún y la Riviera Maya muchos lugares aceptan dólares y tarjetas, pero pagar en pesos suele salir más barato.",
    },
    {
      pregunta: "¿Qué hacer en Cancún y la Riviera Maya?",
      respuesta:
        "Playas de agua turquesa en la zona hotelera, nadar en cenotes, conocer Chichén Itzá y Tulum, visitar Isla Mujeres y Playa del Carmen, y parques como Xcaret. Armamos tu plan con los tours que más te gusten.",
    },
  ],
};

