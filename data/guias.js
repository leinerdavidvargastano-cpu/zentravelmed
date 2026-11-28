// Guía de cada destino: se muestra en su página (/destinos/cartagena, etc.).
//  sobre:  descripción del lugar (2 o 3 frases)
//  hacer:  qué puedes hacer allí (4 ideas cortas)
//  ideal:  para qué tipo de viajero es perfecto. Valores posibles:
//          parejas · familias · amigos · aventureros · cultura · relax · naturaleza · gastronomia · compras
//  porque: una frase que explica por qué es perfecto para ese público
//
// El "slug" es el de data/destinos.js. Para cambiar un texto, se edita aquí.

export const guias = {
  // ---------- COLOMBIA · Caribe ----------
  cartagena: {
    sobre: "Cartagena de Indias es la joya del Caribe colombiano: una ciudad amurallada llena de historia, casas coloniales con balcones de flores y plazas que se llenan de vida al caer la tarde. A pocos minutos en lancha están las islas de aguas turquesa, y su cocina mezcla sabores africanos, indígenas y españoles.",
    hacer: ["Caminar por la Ciudad Amurallada y Getsemaní al atardecer", "Visitar el Castillo San Felipe de Barajas", "Pasar un día de playa en Barú o las Islas del Rosario", "Cenar en un restaurante con terraza frente a la muralla"],
    ideal: ["parejas", "cultura", "gastronomia"],
    porque: "Su ambiente romántico, su historia y su vida nocturna la hacen perfecta para lunas de miel, aniversarios y viajeros que aman la cultura.",
  },
  "islas-del-rosario": {
    sobre: "Las Islas del Rosario y Barú forman un paraíso de arena blanca y mar cristalino a pocos minutos de Cartagena. Son parte de un parque nacional natural con arrecifes de coral, y tienen desde playas animadas hasta hoteles tranquilos donde solo se escucha el mar.",
    hacer: ["Bañarse en Playa Blanca de Barú", "Hacer snorkel entre corales y peces de colores", "Ver el plancton luminoso de noche", "Dormir en una cabaña frente al mar"],
    ideal: ["relax", "parejas", "familias"],
    porque: "Es el plan perfecto para desconectarse: ideal para parejas que buscan descanso y familias que quieren mar tranquilo.",
  },
  "san-andres": {
    sobre: "San Andrés es la isla colombiana del mar de los siete colores, en pleno Caribe. Su cultura raizal, su música, sus playas de arena blanca y su comercio libre de impuestos la convierten en uno de los destinos favoritos de los colombianos.",
    hacer: ["Visitar Johnny Cay y el Acuario", "Recorrer la isla en carrito de golf o mula", "Bucear o hacer snorkel en aguas transparentes", "Comprar en las tiendas libres de impuestos"],
    ideal: ["familias", "parejas", "compras"],
    porque: "Tiene planes para todas las edades, vuelos frecuentes y mucha oferta de hoteles: perfecta para familias, parejas y quienes aman las compras.",
  },
  providencia: {
    sobre: "Providencia es la hermana tranquila de San Andrés: una isla montañosa rodeada por la tercera barrera de coral más grande del mundo. Tiene pocos turistas, playas casi solitarias y una comunidad raizal muy acogedora.",
    hacer: ["Hacer snorkel en Cayo Cangrejo", "Cruzar el Puente de los Enamorados a Santa Catalina", "Descansar en las playas de Manzanillo y Suroeste", "Subir al Pico, el punto más alto de la isla"],
    ideal: ["relax", "parejas", "naturaleza"],
    porque: "Es para quienes buscan paz y naturaleza intacta, lejos de las multitudes: ideal para parejas y viajeros que quieren desconectarse de verdad.",
  },
  "santa-marta": {
    sobre: "Santa Marta es la ciudad más antigua de Colombia y la puerta de entrada a la Sierra Nevada y al Parque Tayrona. Combina playas, historia y montaña en un mismo viaje, con un clima cálido todo el año.",
    hacer: ["Visitar la Quinta de San Pedro Alejandrino", "Disfrutar las playas de El Rodadero y Taganga", "Hacer excursiones al Tayrona, Minca o Palomino", "Recorrer el centro histórico y su malecón"],
    ideal: ["familias", "aventureros", "naturaleza"],
    porque: "Es la base perfecta para combinar playa y aventura: sirve para familias, grupos de amigos y amantes de la naturaleza.",
  },
  "parque-tayrona": {
    sobre: "El Parque Nacional Natural Tayrona es uno de los lugares más impresionantes de Colombia: la selva llega hasta el mar y forma bahías de agua turquesa entre rocas gigantes. Es territorio sagrado de los pueblos indígenas de la Sierra Nevada.",
    hacer: ["Caminar por los senderos de la selva hasta Cabo San Juan", "Bañarse en las playas permitidas del parque", "Visitar el Pueblito Chairama", "Dormir en hamaca o cabaña dentro del parque"],
    ideal: ["aventureros", "naturaleza", "amigos"],
    porque: "Ideal para viajeros activos que disfrutan caminar y quieren ver la naturaleza en su estado más salvaje.",
  },
  minca: {
    sobre: "Minca es un pequeño pueblo en las montañas de la Sierra Nevada de Santa Marta, rodeado de selva, cascadas y fincas de café. Su clima fresco y su ambiente tranquilo lo hacen el escape perfecto del calor de la costa.",
    hacer: ["Bañarse en las cascadas de Pozo Azul y Marinka", "Visitar una finca de café y cacao", "Observar aves en uno de los mejores lugares del país", "Ver el atardecer desde los miradores"],
    ideal: ["naturaleza", "aventureros", "parejas"],
    porque: "Perfecto para quienes buscan naturaleza, aire puro y un viaje tranquilo con un toque de aventura.",
  },
  palomino: {
    sobre: "Palomino es un pueblo de playa en La Guajira, donde el río baja desde la Sierra Nevada y se encuentra con el mar Caribe. Tiene un ambiente relajado, hamacas frente al mar y vista a las montañas.",
    hacer: ["Bajar el río Palomino en neumático hasta el mar", "Descansar en sus playas salvajes", "Practicar yoga o surf", "Caminar por la selva cercana"],
    ideal: ["relax", "amigos", "naturaleza"],
    porque: "Es ideal para jóvenes, grupos de amigos y viajeros que quieren un plan sencillo, bohemio y en contacto con la naturaleza.",
  },
  "la-guajira": {
    sobre: "La Guajira es el extremo norte de Colombia: un desierto que se encuentra con el mar, dunas, salinas y el territorio del pueblo wayuu. Sus paisajes son únicos en el país y sus atardeceres, inolvidables.",
    hacer: ["Visitar el Cabo de la Vela y el Pilón de Azúcar", "Llegar a Punta Gallinas y las dunas de Taroa", "Conocer una ranchería wayuu", "Comprar mochilas tejidas a mano"],
    ideal: ["aventureros", "cultura", "amigos"],
    porque: "Es para viajeros aventureros que no temen a los caminos destapados y quieren paisajes y culturas diferentes.",
  },
  capurgana: {
    sobre: "Capurganá y Sapzurro son dos pueblos del Caribe chocoano, junto a la frontera con Panamá, donde no hay carros. Solo se llega en avioneta o lancha, y te reciben con selva, playas tranquilas y mar transparente.",
    hacer: ["Caminar de Sapzurro a La Miel, en Panamá", "Hacer snorkel y buceo en sus arrecifes", "Visitar las piscinas naturales y El Cielo", "Disfrutar del ritmo tranquilo de un pueblo sin carros"],
    ideal: ["aventureros", "naturaleza", "parejas"],
    porque: "Perfecto para viajeros que buscan un destino diferente y poco masivo, con selva y mar en el mismo lugar.",
  },
  covenas: {
    sobre: "Coveñas y Tolú están en el golfo de Morrosquillo, en Sucre. Son famosos por sus playas de mar tranquilo, sus precios accesibles y la cercanía a las Islas de San Bernardo.",
    hacer: ["Disfrutar playas de mar calmado", "Hacer el paseo en lancha a las Islas de San Bernardo", "Recorrer los manglares de La Caimanera", "Probar pescado fresco y cocteles de mariscos"],
    ideal: ["familias", "relax", "amigos"],
    porque: "Su mar sin olas y sus planes sencillos lo hacen perfecto para vacaciones en familia y con niños.",
  },
  "rincon-del-mar": {
    sobre: "Rincón del Mar es un pequeño pueblo de pescadores en Sucre, con mar calmado y aguas poco profundas. Es uno de los secretos mejor guardados del Caribe colombiano para descansar lejos de las multitudes.",
    hacer: ["Nadar en un mar tranquilo como una piscina", "Visitar las Islas de San Bernardo", "Comer pescado fresco del día", "Ver el atardecer desde la playa"],
    ideal: ["relax", "parejas", "familias"],
    porque: "Ideal para quienes quieren descansar de verdad, con un ambiente sencillo y tranquilo.",
  },
  mompox: {
    sobre: "Santa Cruz de Mompox es un pueblo colonial a orillas del río Magdalena, declarado Patrimonio de la Humanidad. Parece detenido en el tiempo, con iglesias, casas antiguas y una tradición de orfebrería en filigrana única en Colombia.",
    hacer: ["Recorrer el centro histórico y sus iglesias", "Ver a los artesanos de la filigrana momposina", "Pasear en lancha por el río y las ciénagas", "Vivir su Semana Santa o su festival de jazz"],
    ideal: ["cultura", "parejas", "relax"],
    porque: "Perfecto para amantes de la historia, la fotografía y los pueblos con alma.",
  },
  "ciudad-perdida": {
    sobre: "Ciudad Perdida, o Teyuna, es una antigua ciudad de los tayrona escondida en la selva de la Sierra Nevada de Santa Marta. Se llega solo a pie, en una caminata de varios días que cruza ríos y comunidades indígenas.",
    hacer: ["Hacer la caminata de 4 a 5 días con guías locales", "Subir los escalones de piedra hasta las terrazas", "Bañarse en ríos y pozos naturales", "Conocer comunidades indígenas de la Sierra"],
    ideal: ["aventureros", "naturaleza", "cultura"],
    porque: "Es un reto para viajeros con buen estado físico que buscan una aventura inolvidable.",
  },

  // ---------- COLOMBIA · Antioquia ----------
  medellin: {
    sobre: "Medellín, la ciudad de la eterna primavera, es famosa por su clima, su gente amable y su transformación. Tiene metro, metrocable, arte urbano, parques y una vida nocturna muy animada, rodeada de montañas.",
    hacer: ["Conocer la Comuna 13 y su arte urbano", "Subir en metrocable al Parque Arví", "Visitar la Plaza Botero y el Museo de Antioquia", "Probar la bandeja paisa"],
    ideal: ["cultura", "amigos", "gastronomia"],
    porque: "Ideal para quienes llegan a Colombia y quieren conocer una ciudad moderna, cultural y con mucha energía.",
  },
  guatape: {
    sobre: "Guatapé es el pueblo más colorido de Antioquia, junto a un embalse lleno de islas. Su famosa Piedra del Peñol ofrece una de las vistas más impresionantes del país, y sus fachadas con zócalos parecen una postal.",
    hacer: ["Subir los escalones de la Piedra del Peñol", "Caminar entre los zócalos de colores", "Pasear en lancha por el embalse", "Practicar deportes acuáticos o montar en kayak"],
    ideal: ["familias", "parejas", "amigos"],
    porque: "Perfecto para un paseo de uno o dos días desde Medellín, con planes para todas las edades.",
  },
  jardin: {
    sobre: "Jardín es uno de los pueblos más bonitos de Antioquia, en el suroeste cafetero. Su plaza con sillas de colores, su basílica y sus montañas verdes invitan a quedarse varios días.",
    hacer: ["Visitar la Cueva del Esplendor", "Tomar café en la plaza principal", "Cruzar las montañas en la garrucha", "Recorrer fincas cafeteras y cascadas"],
    ideal: ["parejas", "naturaleza", "relax"],
    porque: "Ideal para parejas y viajeros que buscan un pueblo tranquilo, con naturaleza y cultura cafetera.",
  },
  jerico: {
    sobre: "Jericó es un pueblo patrimonio del suroeste antioqueño, con casas de colores, iglesias y miradores sobre las montañas. Es la cuna de Santa Laura Montoya, la primera santa colombiana, y la tierra del carriel.",
    hacer: ["Visitar el Cristo Rey y sus miradores", "Conocer la casa museo de Santa Laura", "Ver cómo se hacen los carrieles", "Recorrer su jardín botánico"],
    ideal: ["cultura", "parejas", "relax"],
    porque: "Perfecto para viajeros tranquilos que disfrutan la historia, la religión y los paisajes de montaña.",
  },
  "santa-fe-de-antioquia": {
    sobre: "Santa Fe de Antioquia fue la primera capital de Antioquia y conserva calles empedradas, casas coloniales y portones antiguos. Su clima cálido la convierte en el escape favorito de fin de semana de los paisas.",
    hacer: ["Cruzar el Puente de Occidente", "Recorrer el centro colonial", "Disfrutar piscina y clima cálido", "Probar los dulces de tamarindo"],
    ideal: ["familias", "relax", "cultura"],
    porque: "Ideal para un fin de semana en familia cerca de Medellín, con historia y piscina.",
  },
  "rio-claro": {
    sobre: "La Reserva Natural Cañón del Río Claro es un paraíso entre paredes de mármol, en el oriente antioqueño. Sus aguas cristalinas, sus cuevas y su selva la hacen uno de los mejores lugares de Antioquia para la aventura.",
    hacer: ["Hacer rafting y tubing en el río", "Entrar a la Caverna de los Guácharos", "Nadar en pozos de agua cristalina", "Hacer canopy sobre el cañón"],
    ideal: ["aventureros", "naturaleza", "amigos"],
    porque: "Perfecto para grupos de amigos y familias activas que buscan adrenalina y naturaleza.",
  },

  // ---------- COLOMBIA · Eje Cafetero ----------
  salento: {
    sobre: "Salento es el pueblo más visitado del Eje Cafetero y la entrada al Valle de Cocora, hogar de la palma de cera, el árbol nacional de Colombia. Sus casas de colores, sus artesanías y su café lo hacen encantador.",
    hacer: ["Caminar por el Valle de Cocora entre palmas de cera", "Hacer un tour de café en una finca", "Recorrer la Calle Real y su mirador", "Jugar tejo, el deporte tradicional colombiano"],
    ideal: ["naturaleza", "parejas", "familias"],
    porque: "Ideal para amantes de la naturaleza y del café, y para familias que quieren conocer el paisaje cultural cafetero.",
  },
  filandia: {
    sobre: "Filandia es un pueblo del Quindío con calles de colores, balcones de madera y una tradición de cestería que sigue viva. Es más tranquilo que Salento y tiene uno de los miradores más bonitos de la región.",
    hacer: ["Subir al mirador Colina Iluminada", "Visitar los talleres de canastos", "Tomar café en sus cafeterías con encanto", "Recorrer fincas cafeteras cercanas"],
    ideal: ["parejas", "relax", "cultura"],
    porque: "Perfecto para parejas y viajeros que buscan un pueblo cafetero auténtico y tranquilo.",
  },
  pereira: {
    sobre: "Pereira, la capital de Risaralda, es una ciudad alegre y comercial en el corazón del Eje Cafetero. Es una excelente base para visitar termales, fincas de café y parques temáticos.",
    hacer: ["Relajarse en los termales de Santa Rosa de Cabal", "Visitar el Bioparque Ukumarí", "Ver la escultura del Bolívar Desnudo", "Hacer recorridos por fincas cafeteras"],
    ideal: ["familias", "relax", "compras"],
    porque: "Ideal para familias que quieren combinar ciudad, termales y paisaje cafetero en un mismo viaje.",
  },
  armenia: {
    sobre: "Armenia, capital del Quindío, está rodeada de los parques temáticos más famosos del Eje Cafetero. Es el punto de partida perfecto para unas vacaciones en familia entre montañas y café.",
    hacer: ["Pasar un día en el Parque del Café", "Visitar Panaca y sus animales", "Conocer el Museo del Oro Quimbaya", "Alojarse en una finca cafetera"],
    ideal: ["familias", "amigos", "naturaleza"],
    porque: "Perfecto para familias con niños: tiene parques, animales y fincas para todas las edades.",
  },
  manizales: {
    sobre: "Manizales, capital de Caldas, está construida sobre las montañas y tiene vista a los nevados. Es una ciudad universitaria, con buen café, termales y una famosa feria en enero.",
    hacer: ["Visitar el Parque Nacional Los Nevados", "Subir a la torre de la Catedral Basílica", "Relajarse en aguas termales", "Recorrer el Recinto del Pensamiento"],
    ideal: ["naturaleza", "parejas", "cultura"],
    porque: "Ideal para quienes disfrutan el clima frío, la montaña y los paisajes de altura.",
  },

  // ---------- COLOMBIA · Andes ----------
  bogota: {
    sobre: "Bogotá, la capital de Colombia, está a 2.600 metros de altura y concentra la mayor oferta cultural del país: museos, teatros, gastronomía y barrios con historia. Es una ciudad cosmopolita rodeada de cerros.",
    hacer: ["Recorrer La Candelaria y el Museo del Oro", "Subir a Monserrate", "Visitar el Museo Botero", "Probar el ajiaco santafereño"],
    ideal: ["cultura", "gastronomia", "compras"],
    porque: "Perfecta para amantes de los museos, la gastronomía y la vida de gran ciudad.",
  },
  zipaquira: {
    sobre: "Zipaquirá, cerca de Bogotá, es famosa por su Catedral de Sal, un templo construido dentro de una mina de sal. Su centro colonial y su tren turístico la convierten en un paseo clásico.",
    hacer: ["Visitar la Catedral de Sal", "Recorrer la plaza y el centro colonial", "Llegar en el Tren Turístico de la Sabana", "Probar la comida típica de la sabana"],
    ideal: ["familias", "cultura", "parejas"],
    porque: "Ideal para un paseo de un día desde Bogotá, interesante para todas las edades.",
  },
  "villa-de-leyva": {
    sobre: "Villa de Leyva es uno de los pueblos coloniales mejor conservados de Colombia, en Boyacá. Su enorme plaza empedrada, sus casas blancas y su paisaje semidesértico lo hacen único.",
    hacer: ["Caminar por la Plaza Mayor", "Ver el fósil del Museo El Fósil", "Visitar los Pozos Azules", "Conocer la Casa Terracota"],
    ideal: ["parejas", "cultura", "familias"],
    porque: "Perfecto para escapadas románticas y para quienes aman la historia y la arquitectura colonial.",
  },
  barichara: {
    sobre: "Barichara, en Santander, es considerado uno de los pueblos más lindos de Colombia. Sus casas de tapia pisada, sus calles de piedra y su tranquilidad lo convierten en un lugar para descansar y caminar.",
    hacer: ["Caminar el Camino Real hasta Guane", "Recorrer sus calles de piedra", "Ver el atardecer desde el mirador", "Probar la comida santandereana"],
    ideal: ["parejas", "relax", "cultura"],
    porque: "Ideal para parejas y viajeros tranquilos que buscan belleza, calma y buena comida.",
  },
  "san-gil": {
    sobre: "San Gil es la capital de los deportes de aventura en Colombia. Ríos, cañones y montañas la rodean, y desde allí se organizan rafting, parapente, espeleología y más.",
    hacer: ["Hacer rafting en los ríos Fonce y Suárez", "Volar en parapente", "Visitar el Parque El Gallineral", "Conocer la cascada de Juan Curí"],
    ideal: ["aventureros", "amigos", "naturaleza"],
    porque: "Perfecto para grupos de amigos y viajeros que buscan adrenalina.",
  },
  chicamocha: {
    sobre: "El Cañón del Chicamocha, en Santander, es uno de los cañones más impresionantes de Sudamérica. Su parque nacional tiene un teleférico, miradores y atracciones para toda la familia.",
    hacer: ["Cruzar el cañón en teleférico", "Visitar el Parque Nacional del Chicamocha", "Volar en parapente sobre el cañón", "Fotografiar sus miradores"],
    ideal: ["familias", "aventureros", "naturaleza"],
    porque: "Ideal para familias y aventureros que quieren vistas espectaculares.",
  },

  // ---------- COLOMBIA · Sur y Pacífico ----------
  cali: {
    sobre: "Cali es la capital mundial de la salsa: aquí la música y el baile están en todas partes. Es una ciudad alegre y calurosa, con buena comida y fácil acceso al Pacífico y a la naturaleza del Valle del Cauca.",
    hacer: ["Tomar clases de salsa y salir a bailar", "Recorrer el barrio San Antonio", "Probar el champús, la lulada y los aborrajados", "Subir al Cristo Rey"],
    ideal: ["amigos", "cultura", "gastronomia"],
    porque: "Perfecta para quienes aman bailar, la fiesta y la cultura popular.",
  },
  popayan: {
    sobre: "Popayán, la Ciudad Blanca, tiene uno de los centros históricos coloniales más bonitos de Colombia. Su Semana Santa es Patrimonio de la Humanidad y su gastronomía es reconocida por la UNESCO.",
    hacer: ["Recorrer el centro histórico blanco", "Vivir la Semana Santa", "Probar las empanadas de pipián", "Visitar el Morro de Tulcán"],
    ideal: ["cultura", "gastronomia", "parejas"],
    porque: "Ideal para amantes de la historia, la religión y la buena cocina.",
  },
  "san-agustin": {
    sobre: "San Agustín, en el Huila, guarda el mayor conjunto de esculturas prehispánicas de Sudamérica. Su parque arqueológico es Patrimonio de la Humanidad, rodeado de montañas y del río Magdalena.",
    hacer: ["Visitar el Parque Arqueológico", "Ver el Estrecho del Magdalena", "Hacer cabalgatas por los sitios arqueológicos", "Hacer rafting en el río Magdalena"],
    ideal: ["cultura", "aventureros", "naturaleza"],
    porque: "Perfecto para viajeros curiosos que aman la arqueología y los paisajes de montaña.",
  },
  tatacoa: {
    sobre: "El Desierto de la Tatacoa, en el Huila, es un bosque seco con formaciones de tierra roja y gris que parecen de otro planeta. Sus noches despejadas lo hacen uno de los mejores lugares del país para ver estrellas.",
    hacer: ["Caminar por El Cuzco y Los Hoyos", "Ver estrellas en el observatorio", "Bañarse en la piscina natural", "Dormir en el desierto"],
    ideal: ["aventureros", "naturaleza", "amigos"],
    porque: "Ideal para viajeros curiosos, fotógrafos y amantes del cielo nocturno.",
  },
  nuqui: {
    sobre: "Nuquí, en el Pacífico chocoano, es selva húmeda que llega hasta el mar. Cada año las ballenas jorobadas llegan a sus aguas, y sus termales y comunidades le dan un encanto único.",
    hacer: ["Ver ballenas jorobadas (julio a octubre)", "Bañarse en termales en la selva", "Caminar por playas salvajes", "Conocer la cultura del Pacífico"],
    ideal: ["naturaleza", "parejas", "aventureros"],
    porque: "Perfecto para amantes de la naturaleza que buscan un destino remoto y auténtico.",
  },
  "bahia-solano": {
    sobre: "Bahía Solano, en el Chocó, es un destino del Pacífico colombiano famoso por el avistamiento de ballenas, el buceo y la pesca deportiva. Su naturaleza es salvaje y casi intacta.",
    hacer: ["Ver ballenas jorobadas", "Bucear en un barco hundido", "Ver tortugas en El Valle", "Practicar pesca deportiva"],
    ideal: ["naturaleza", "aventureros", "parejas"],
    porque: "Ideal para buzos, pescadores y viajeros que quieren selva y mar sin multitudes.",
  },
  "cano-cristales": {
    sobre: "Caño Cristales, en la Serranía de La Macarena (Meta), es conocido como el río de los cinco colores. Entre junio y noviembre una planta acuática pinta su fondo de rojo, amarillo, verde y azul.",
    hacer: ["Ver el río de colores en temporada", "Hacer caminatas guiadas por la serranía", "Nadar en los pozos permitidos", "Conocer el pueblo de La Macarena"],
    ideal: ["naturaleza", "aventureros", "parejas"],
    porque: "Perfecto para amantes de la naturaleza y la fotografía que quieren ver algo único en el mundo.",
  },
  leticia: {
    sobre: "Leticia es la puerta de entrada al Amazonas colombiano, en la frontera con Brasil y Perú. Desde aquí se navega por el río más caudaloso del mundo y se conoce la selva y sus comunidades.",
    hacer: ["Visitar la Isla de los Micos", "Ver delfines rosados en el río Amazonas", "Cruzar a Brasil y Perú", "Caminar por la selva con guías locales"],
    ideal: ["naturaleza", "aventureros", "familias"],
    porque: "Ideal para quienes sueñan con conocer la selva amazónica y su biodiversidad.",
  },
  "puerto-narino": {
    sobre: "Puerto Nariño es un pueblo ecológico del Amazonas, sin carros y muy cuidado por sus habitantes. Está a orillas del río Amazonas y es la base para visitar los Lagos de Tarapoto.",
    hacer: ["Ver delfines en los Lagos de Tarapoto", "Subir al mirador Naipata", "Conocer comunidades tikuna", "Navegar por el río Amazonas"],
    ideal: ["naturaleza", "cultura", "relax"],
    porque: "Perfecto para viajeros conscientes que buscan naturaleza y turismo responsable.",
  },

  // ---------- INTERNACIONAL · Caribe ----------
  cancun: {
    sobre: "Cancún y la Riviera Maya, en México, combinan playas de agua turquesa, resorts todo incluido, cenotes y ruinas mayas. Es uno de los destinos de playa más completos del mundo.",
    hacer: ["Disfrutar las playas de la zona hotelera", "Visitar Chichén Itzá y Tulum", "Nadar en cenotes", "Ir a parques como Xcaret y Xel-Há"],
    ideal: ["parejas", "familias", "amigos"],
    porque: "Tiene planes para todos: lunas de miel, vacaciones en familia y viajes con amigos.",
  },
  "punta-cana": {
    sobre: "Punta Cana, en República Dominicana, es sinónimo de resorts todo incluido frente a playas de arena blanca y palmeras. Es perfecta para descansar sin preocuparse por nada.",
    hacer: ["Relajarse en las playas de Bávaro", "Ir a Isla Saona en catamarán", "Visitar el Hoyo Azul", "Hacer buceo o snorkel"],
    ideal: ["parejas", "familias", "relax"],
    porque: "Ideal para lunas de miel y vacaciones en familia con todo incluido.",
  },
  aruba: {
    sobre: "Aruba, la isla feliz, tiene playas de arena blanca, sol todo el año y fuera del cinturón de huracanes. Es segura, cercana a Colombia y perfecta para descansar.",
    hacer: ["Disfrutar Eagle Beach y Palm Beach", "Visitar el Parque Nacional Arikok", "Ver flamencos", "Hacer snorkel y deportes acuáticos"],
    ideal: ["parejas", "familias", "relax"],
    porque: "Perfecta para parejas y familias que quieren playa, seguridad y buen clima.",
  },
  curazao: {
    sobre: "Curazao combina la arquitectura colorida de Willemstad, Patrimonio de la Humanidad, con playas escondidas y algunos de los mejores sitios de buceo del Caribe.",
    hacer: ["Recorrer Willemstad y el puente Reina Emma", "Nadar con tortugas en Playa Piskadó", "Descubrir calas como Grote Knip", "Bucear o hacer snorkel"],
    ideal: ["parejas", "aventureros", "cultura"],
    porque: "Ideal para quienes quieren playa con cultura y aventura bajo el agua.",
  },
  "cruceros-caribe": {
    sobre: "Un crucero por el Caribe te permite conocer varias islas en un solo viaje, con hotel, comidas y entretenimiento a bordo. Somos expertos certificados en grupos de Royal Caribbean.",
    hacer: ["Visitar varios destinos en un solo viaje", "Disfrutar piscinas, shows y restaurantes a bordo", "Hacer excursiones en cada puerto", "Viajar en grupo con todo organizado"],
    ideal: ["familias", "parejas", "amigos"],
    porque: "Perfecto para familias, parejas y grupos que quieren muchos destinos sin preocuparse por la logística.",
  },
  panama: {
    sobre: "Panamá es una puerta entre océanos: mezcla una capital moderna, un casco antiguo colonial, el famoso Canal y las islas paradisíacas de San Blas.",
    hacer: ["Ver los barcos en las esclusas de Miraflores", "Recorrer el Casco Viejo", "Visitar las islas de San Blas", "Hacer compras en la ciudad"],
    ideal: ["compras", "parejas", "familias"],
    porque: "Ideal para un viaje corto desde Colombia que combine ciudad, compras y playa.",
  },

  // ---------- INTERNACIONAL · Norteamérica ----------
  "ciudad-de-mexico": {
    sobre: "Ciudad de México es una de las capitales más grandes y culturales del mundo, con pirámides antiguas, museos, barrios con encanto y una gastronomía reconocida por la UNESCO.",
    hacer: ["Subir a las pirámides de Teotihuacán", "Visitar la Casa Azul de Frida Kahlo", "Recorrer el Zócalo y el Centro Histórico", "Probar tacos y comida callejera"],
    ideal: ["cultura", "gastronomia", "amigos"],
    porque: "Perfecta para amantes de la historia, el arte y la buena comida.",
  },
  miami: {
    sobre: "Miami es playa, compras, arte y vida latina en Estados Unidos. También es uno de los principales puertos de salida de cruceros hacia el Caribe.",
    hacer: ["Disfrutar South Beach y Ocean Drive", "Visitar Wynwood Walls", "Hacer compras en outlets y centros comerciales", "Tomar un crucero por el Caribe"],
    ideal: ["compras", "amigos", "familias"],
    porque: "Ideal para quienes buscan compras, playa y ambiente latino en un mismo viaje.",
  },
  orlando: {
    sobre: "Orlando es la capital mundial de los parques temáticos: Walt Disney World, Universal Orlando y muchos más. Es el sueño de grandes y pequeños.",
    hacer: ["Visitar los parques de Walt Disney World", "Conocer Universal y el mundo de Harry Potter", "Ir al Kennedy Space Center", "Hacer compras en los outlets"],
    ideal: ["familias", "amigos", "compras"],
    porque: "Perfecto para familias con niños y para quienes aman las montañas rusas.",
  },
  "nueva-york": {
    sobre: "Nueva York es la ciudad que nunca duerme: rascacielos, Broadway, museos de talla mundial y barrios con personalidad propia. Siempre hay algo nuevo por descubrir.",
    hacer: ["Ver un musical en Broadway", "Caminar por Central Park", "Visitar la Estatua de la Libertad", "Subir a un mirador sobre Manhattan"],
    ideal: ["cultura", "compras", "parejas"],
    porque: "Ideal para amantes de las grandes ciudades, el arte, las compras y los espectáculos.",
  },

  // ---------- INTERNACIONAL · Suramérica ----------
  cusco: {
    sobre: "Cusco, la antigua capital del Imperio inca, es la puerta de entrada a Machu Picchu. Sus calles combinan muros incas con iglesias coloniales, rodeadas por los paisajes del Valle Sagrado.",
    hacer: ["Visitar Machu Picchu", "Recorrer el Valle Sagrado", "Subir a la Montaña de Siete Colores", "Probar la cocina peruana"],
    ideal: ["cultura", "aventureros", "parejas"],
    porque: "Perfecto para quienes sueñan con conocer una maravilla del mundo y la cultura andina.",
  },
  "buenos-aires": {
    sobre: "Buenos Aires es elegante y apasionada: arquitectura europea, tango en las calles, cafés históricos y la mejor carne a la parrilla. Es una de las capitales más vibrantes de Sudamérica.",
    hacer: ["Ver un show de tango", "Recorrer Caminito en La Boca", "Visitar el Teatro Colón y Recoleta", "Disfrutar un asado con vino malbec"],
    ideal: ["parejas", "gastronomia", "cultura"],
    porque: "Ideal para parejas y amantes de la cultura, el arte y la buena mesa.",
  },
  "rio-de-janeiro": {
    sobre: "Río de Janeiro mezcla playas famosas, montañas que caen al mar y una energía contagiosa. El Cristo Redentor y el Pan de Azúcar dominan uno de los paisajes urbanos más bellos del mundo.",
    hacer: ["Visitar el Cristo Redentor", "Subir al Pan de Azúcar", "Disfrutar Copacabana e Ipanema", "Vivir la samba y el carnaval"],
    ideal: ["amigos", "parejas", "relax"],
    porque: "Perfecto para quienes buscan playa, fiesta y paisajes espectaculares.",
  },

  // ---------- INTERNACIONAL · Europa y más ----------
  espana: {
    sobre: "España combina ciudades llenas de historia como Madrid y Barcelona, playas mediterráneas y una gastronomía famosa en el mundo. Además, se viaja en el mismo idioma.",
    hacer: ["Visitar el Museo del Prado y el Palacio Real", "Conocer la Sagrada Familia y el Park Güell", "Recorrer Andalucía: Sevilla y Granada", "Probar tapas y paella"],
    ideal: ["cultura", "parejas", "gastronomia"],
    porque: "Ideal para tu primer viaje a Europa: cultura, buena comida y sin barrera del idioma.",
  },
  francia: {
    sobre: "Francia es arte, romance y gastronomía. París es una de las ciudades más visitadas del mundo, y el país tiene castillos, viñedos y la elegante Costa Azul.",
    hacer: ["Subir a la Torre Eiffel", "Visitar el Museo del Louvre", "Pasear por el río Sena", "Recorrer la Costa Azul"],
    ideal: ["parejas", "cultura", "gastronomia"],
    porque: "Perfecta para lunas de miel y para amantes del arte y la buena mesa.",
  },
  alemania: {
    sobre: "Alemania sorprende con castillos de cuento, ciudades llenas de historia como Berlín y Múnich, paisajes del Rin y famosos mercados navideños.",
    hacer: ["Visitar el Castillo de Neuschwanstein", "Recorrer Berlín y el Muro", "Navegar por el río Rin", "Disfrutar los mercados de Navidad"],
    ideal: ["cultura", "familias", "gastronomia"],
    porque: "Ideal para amantes de la historia, los castillos y las tradiciones europeas.",
  },
  italia: {
    sobre: "Italia es historia viva: el Coliseo, el Vaticano, los canales de Venecia y el arte de Florencia. Y, por supuesto, la mejor pizza, pasta y gelato.",
    hacer: ["Visitar el Coliseo y el Vaticano", "Pasear en góndola por Venecia", "Ver el arte de Florencia", "Probar la cocina italiana original"],
    ideal: ["parejas", "cultura", "gastronomia"],
    porque: "Perfecta para parejas y amantes del arte, la historia y la comida.",
  },
  turquia: {
    sobre: "Turquía une Europa y Asia: Estambul tiene mezquitas, bazares y siglos de historia, y Capadocia ofrece paisajes de cuento con globos al amanecer.",
    hacer: ["Volar en globo en Capadocia", "Visitar Santa Sofía y la Mezquita Azul", "Comprar en el Gran Bazar", "Navegar por el Bósforo"],
    ideal: ["parejas", "cultura", "aventureros"],
    porque: "Ideal para viajeros que buscan algo exótico, con historia y paisajes únicos.",
  },
  dubai: {
    sobre: "Dubái es una ciudad del futuro en medio del desierto: el edificio más alto del mundo, centros comerciales gigantes, playas y safaris por las dunas.",
    hacer: ["Subir al Burj Khalifa", "Hacer un safari por el desierto", "Comprar en el Dubai Mall y los zocos", "Disfrutar sus playas y resorts"],
    ideal: ["compras", "parejas", "familias"],
    porque: "Perfecto para quienes buscan lujo, compras y experiencias fuera de lo común.",
  },
};
