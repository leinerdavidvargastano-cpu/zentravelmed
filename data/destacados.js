// Lo imperdible de cada destino: 3 cosas destacadas por lugar.
// Se muestran en la página de cada destino (/destinos/cartagena, etc.).
//
// Cada destacado tiene:
//  titulo: nombre corto del lugar o la experiencia
//  texto:  una o dos frases
//  icono:  historia · playa · comida · naturaleza · aventura · cultura · ciudad · compras · agua
//
// Para agregar o cambiar uno, se edita aquí (el "slug" es el de data/destinos.js).

export const destacados = {
  // ---------- COLOMBIA · Caribe ----------
  cartagena: [
    { icono: "historia", titulo: "Castillo San Felipe de Barajas", texto: "La fortaleza española más grande de América, con túneles secretos y una vista increíble de la ciudad." },
    { icono: "playa", titulo: "Playas e islas", texto: "Bocagrande en la ciudad y, a pocos minutos en lancha, las aguas turquesa de Barú y las Islas del Rosario." },
    { icono: "comida", titulo: "Gastronomía caribeña", texto: "Arroz con coco, pescado frito, posta cartagenera y las frutas y dulces de las palenqueras." },
  ],
  "islas-del-rosario": [
    { icono: "playa", titulo: "Playa Blanca en Barú", texto: "Arena blanca y mar transparente, perfecta para pasar el día o quedarse a dormir frente al mar." },
    { icono: "agua", titulo: "Snorkel entre corales", texto: "El Parque Nacional Corales del Rosario tiene arrecifes llenos de peces de colores." },
    { icono: "naturaleza", titulo: "Plancton luminoso", texto: "De noche, en una laguna de Barú, el agua brilla cuando te mueves: una experiencia mágica." },
  ],
  "san-andres": [
    { icono: "playa", titulo: "El mar de los siete colores", texto: "Johnny Cay y Spratt Bight, con aguas que cambian de azul a turquesa en un mismo vistazo." },
    { icono: "agua", titulo: "Acuario y Haynes Cay", texto: "Camina dentro del mar con el agua a la cintura, rodeado de peces y mantarrayas." },
    { icono: "aventura", titulo: "Vuelta a la isla", texto: "Recórrela en carrito de golf: el Hoyo Soplador, La Piscinita y la cultura raizal." },
  ],
  providencia: [
    { icono: "agua", titulo: "Cayo Cangrejo", texto: "Un islote con mirador y snorkel en aguas cristalinas del Parque Nacional McBean Lagoon." },
    { icono: "historia", titulo: "Puente de los Enamorados", texto: "Un puente flotante que te lleva a Santa Catalina y a la roca con forma de la cabeza de Morgan." },
    { icono: "playa", titulo: "Playas tranquilas", texto: "Manzanillo y Suroeste: arena dorada, palmeras y casi nada de gente." },
  ],
  "santa-marta": [
    { icono: "historia", titulo: "Quinta de San Pedro Alejandrino", texto: "La hacienda donde pasó sus últimos días Simón Bolívar, hoy museo y jardín botánico." },
    { icono: "playa", titulo: "El Rodadero y Taganga", texto: "Playas para todos los gustos y atardeceres frente al mar Caribe." },
    { icono: "naturaleza", titulo: "Sierra Nevada", texto: "La montaña costera más alta del mundo: de la playa a la nieve en pocos kilómetros." },
  ],
  "parque-tayrona": [
    { icono: "playa", titulo: "Cabo San Juan", texto: "La playa más famosa del parque, con su mirador sobre las rocas y dos bahías de agua turquesa." },
    { icono: "naturaleza", titulo: "Senderos en la selva", texto: "Caminatas entre árboles gigantes, monos, rocas enormes y playas vírgenes." },
    { icono: "historia", titulo: "Pueblito Chairama", texto: "Terrazas y caminos de piedra de la antigua cultura tayrona en medio del bosque." },
  ],
  minca: [
    { icono: "naturaleza", titulo: "Cascadas", texto: "Pozo Azul y Marinka: pozos de agua fresca para bañarse en medio de la montaña." },
    { icono: "comida", titulo: "Fincas de café y cacao", texto: "Recorre una finca cafetera tradicional y prueba el café de la Sierra Nevada." },
    { icono: "aventura", titulo: "Aves y miradores", texto: "Uno de los mejores lugares del país para ver aves, con atardeceres desde lo alto." },
  ],
  palomino: [
    { icono: "aventura", titulo: "Bajar el río en neumático", texto: "Flota por el río Palomino entre la selva hasta llegar al mar." },
    { icono: "playa", titulo: "Playas salvajes", texto: "Kilómetros de playa tranquila, hamacas y palmeras." },
    { icono: "naturaleza", titulo: "Vista a la Sierra Nevada", texto: "En días despejados se ven los picos nevados desde la playa." },
  ],
  "la-guajira": [
    { icono: "playa", titulo: "Cabo de la Vela", texto: "El Pilón de Azúcar, el Ojo de Agua y un mar azul que se junta con el desierto." },
    { icono: "naturaleza", titulo: "Punta Gallinas", texto: "El punto más al norte de Sudamérica, con las dunas de Taroa que caen directo al mar." },
    { icono: "cultura", titulo: "Cultura wayuu", texto: "Conoce sus rancherías, sus mochilas tejidas a mano y su forma de vivir en el desierto." },
  ],
  capurgana: [
    { icono: "aventura", titulo: "Caminar a otro país", texto: "Sendero de Sapzurro a La Miel, una playa de Panamá, cruzando la frontera a pie." },
    { icono: "naturaleza", titulo: "Selva y piscinas naturales", texto: "Caminos entre la selva del Darién hasta pozos y cascadas como El Cielo." },
    { icono: "agua", titulo: "Snorkel y buceo", texto: "Arrecifes y aguas claras en un pueblo sin carros, rodeado de mar." },
  ],
  covenas: [
    { icono: "playa", titulo: "Golfo de Morrosquillo", texto: "Playas de mar tranquilo, ideales para ir en familia." },
    { icono: "agua", titulo: "Islas de San Bernardo", texto: "Paseo en lancha a islas como Múcura y Santa Cruz del Islote, una de las islas más pobladas del mundo." },
    { icono: "naturaleza", titulo: "Manglares", texto: "Recorridos en lancha por la Ciénaga de La Caimanera entre túneles de manglar." },
  ],
  "rincon-del-mar": [
    { icono: "playa", titulo: "Mar como una piscina", texto: "Agua calmada y poco profunda, perfecta para relajarse." },
    { icono: "agua", titulo: "Islas de San Bernardo", texto: "Está muy cerca de este archipiélago de islas con arrecifes." },
    { icono: "cultura", titulo: "Pueblo de pescadores", texto: "Vida sencilla, pescado fresco del día y atardeceres sobre el mar." },
  ],
  mompox: [
    { icono: "historia", titulo: "Centro histórico", texto: "Patrimonio de la Humanidad: casas coloniales, iglesias y calles junto al río." },
    { icono: "cultura", titulo: "Filigrana momposina", texto: "Joyas de plata tejidas a mano con una técnica que pasa de generación en generación." },
    { icono: "naturaleza", titulo: "Río Magdalena y ciénagas", texto: "Paseos en lancha al atardecer para ver aves, iguanas y la vida del río." },
  ],
  "ciudad-perdida": [
    { icono: "historia", titulo: "Teyuna", texto: "La antigua ciudad tayrona en la selva, construida siglos antes que Machu Picchu." },
    { icono: "aventura", titulo: "Más de 1.200 escalones", texto: "Escaleras de piedra que llevan hasta sus terrazas, el premio después de la caminata." },
    { icono: "naturaleza", titulo: "Caminata de 4 a 5 días", texto: "Ríos, cascadas y comunidades indígenas en el corazón de la Sierra Nevada." },
  ],

  // ---------- COLOMBIA · Antioquia ----------
  medellin: [
    { icono: "cultura", titulo: "Comuna 13", texto: "Grafitis, hip hop y escaleras eléctricas al aire libre en un barrio que se transformó." },
    { icono: "naturaleza", titulo: "Metrocable y Parque Arví", texto: "Sube en cable sobre la ciudad hasta un bosque lleno de senderos." },
    { icono: "cultura", titulo: "Plaza Botero", texto: "Las esculturas gigantes de Fernando Botero en el centro de la ciudad." },
  ],
  guatape: [
    { icono: "aventura", titulo: "Piedra del Peñol", texto: "Sube sus más de 700 escalones y mira desde arriba el embalse lleno de islas." },
    { icono: "cultura", titulo: "Zócalos de colores", texto: "Fachadas pintadas con figuras en relieve que hacen del pueblo una postal." },
    { icono: "agua", titulo: "Paseo por el embalse", texto: "Recorre en lancha o barco las islas y penínsulas del embalse." },
  ],
  jardin: [
    { icono: "naturaleza", titulo: "Cueva del Esplendor", texto: "Una cascada que cae por un hueco dentro de una cueva, en medio de la montaña." },
    { icono: "cultura", titulo: "Plaza y basílica", texto: "Una de las plazas más bonitas de Antioquia, con sillas de colores y una basílica neogótica." },
    { icono: "aventura", titulo: "Garrucha y café", texto: "Cruza las montañas en el cable tradicional y visita fincas cafeteras." },
  ],
  jerico: [
    { icono: "naturaleza", titulo: "Cristo Rey y miradores", texto: "Vistas de las montañas del suroeste antioqueño desde lo alto del pueblo." },
    { icono: "cultura", titulo: "Carrieles", texto: "El pueblo del carriel, el bolso tradicional del arriero paisa, hecho a mano." },
    { icono: "historia", titulo: "Santa Laura Montoya", texto: "Cuna de la primera santa colombiana: su casa y su museo." },
  ],
  "santa-fe-de-antioquia": [
    { icono: "historia", titulo: "Puente de Occidente", texto: "Un puente colgante de finales del siglo XIX sobre el río Cauca, monumento nacional." },
    { icono: "historia", titulo: "Centro colonial", texto: "La antigua capital de Antioquia: calles empedradas, portones y balcones de madera." },
    { icono: "comida", titulo: "Dulces de tamarindo", texto: "Prueba la pulpa de tamarindo y disfruta su clima cálido todo el año." },
  ],
  "rio-claro": [
    { icono: "aventura", titulo: "Rafting y tubing", texto: "Baja el río entre paredes de mármol con guías expertos." },
    { icono: "naturaleza", titulo: "Caverna de los Guácharos", texto: "Entra a una cueva por la que pasa el río, hogar de las aves guácharo." },
    { icono: "agua", titulo: "Agua cristalina", texto: "Pozos de agua tan clara que se ve el fondo, ideales para nadar." },
  ],

  // ---------- COLOMBIA · Eje Cafetero ----------
  salento: [
    { icono: "naturaleza", titulo: "Valle de Cocora", texto: "Las palmas de cera, árbol nacional de Colombia, entre montañas cubiertas de niebla." },
    { icono: "cultura", titulo: "Calle Real", texto: "Casas de colores, artesanías y un mirador sobre el valle." },
    { icono: "comida", titulo: "Tour de café", texto: "Aprende cómo se cultiva y se prepara el café en una finca tradicional." },
  ],
  filandia: [
    { icono: "naturaleza", titulo: "Mirador Colina Iluminada", texto: "Una torre de madera con vista de 360° del paisaje cafetero." },
    { icono: "cultura", titulo: "Canastos y cestería", texto: "Tradición de tejer canastos a mano que se ve en los talleres del pueblo." },
    { icono: "ciudad", titulo: "Pueblo de colores", texto: "Calles con casas pintadas, balcones y cafés con mucho encanto." },
  ],
  pereira: [
    { icono: "naturaleza", titulo: "Termales de Santa Rosa", texto: "Aguas calientes con cascadas a pocos minutos de la ciudad." },
    { icono: "cultura", titulo: "Bolívar Desnudo", texto: "La famosa escultura de Rodrigo Arenas Betancourt en la Plaza de Bolívar." },
    { icono: "naturaleza", titulo: "Bioparque Ukumarí", texto: "Un gran parque para conocer animales de varios ecosistemas del mundo." },
  ],
  armenia: [
    { icono: "aventura", titulo: "Parque del Café", texto: "Atracciones mecánicas, shows y todo sobre la cultura cafetera." },
    { icono: "naturaleza", titulo: "Panaca", texto: "Un parque para convivir con animales del campo, ideal para ir con niños." },
    { icono: "historia", titulo: "Museo del Oro Quimbaya", texto: "Piezas de orfebrería de la cultura quimbaya, que vivió en esta región." },
  ],
  manizales: [
    { icono: "naturaleza", titulo: "Nevado del Ruiz", texto: "Excursión al parque Los Nevados para ver un volcán con nieve." },
    { icono: "historia", titulo: "Catedral Basílica", texto: "Una de las catedrales más altas de Colombia, con un mirador en su torre." },
    { icono: "agua", titulo: "Termales", texto: "Piscinas de agua caliente rodeadas de montañas y frío." },
  ],

  // ---------- COLOMBIA · Andes ----------
  bogota: [
    { icono: "historia", titulo: "La Candelaria y Museo del Oro", texto: "El barrio colonial y el museo con la mayor colección de orfebrería prehispánica del mundo." },
    { icono: "naturaleza", titulo: "Monserrate", texto: "Sube en teleférico o funicular a este cerro con vista de toda la ciudad." },
    { icono: "comida", titulo: "Ajiaco santafereño", texto: "La sopa típica de la capital, con pollo, papas y guascas." },
  ],
  zipaquira: [
    { icono: "historia", titulo: "Catedral de Sal", texto: "Un templo construido dentro de una mina de sal, a 180 metros bajo tierra." },
    { icono: "ciudad", titulo: "Centro colonial", texto: "Plaza, casas blancas y restaurantes con comida típica de la sabana." },
    { icono: "aventura", titulo: "Tren Turístico de la Sabana", texto: "Llega desde Bogotá en un tren de los de antes, con música y paisajes." },
  ],
  "villa-de-leyva": [
    { icono: "historia", titulo: "Plaza Mayor", texto: "Una de las plazas empedradas más grandes de Colombia, rodeada de casas blancas." },
    { icono: "historia", titulo: "Museo El Fósil", texto: "El fósil de un reptil marino gigante que vivió cuando esto era mar." },
    { icono: "naturaleza", titulo: "Pozos Azules", texto: "Lagos de color turquesa en medio de un paisaje semidesértico." },
  ],
  barichara: [
    { icono: "aventura", titulo: "Camino Real a Guane", texto: "Un sendero de piedra de varios kilómetros que une a Barichara con el pueblo de Guane." },
    { icono: "cultura", titulo: "El pueblo más lindo", texto: "Casas de tapia pisada, techos de teja y calles de piedra perfectamente conservadas." },
    { icono: "comida", titulo: "Cocina santandereana", texto: "Cabro, mute y, para los valientes, hormigas culonas." },
  ],
  "san-gil": [
    { icono: "aventura", titulo: "Rafting", texto: "La capital de la aventura en Colombia, con rápidos en los ríos Fonce y Suárez." },
    { icono: "aventura", titulo: "Parapente", texto: "Vuela sobre cañones y montañas de Santander." },
    { icono: "naturaleza", titulo: "Parque El Gallineral", texto: "Árboles cubiertos de 'barbas de viejo' a orillas del río." },
  ],
  chicamocha: [
    { icono: "aventura", titulo: "Teleférico", texto: "Cruza el cañón en uno de los teleféricos más largos de Sudamérica." },
    { icono: "cultura", titulo: "Parque Nacional del Chicamocha", texto: "Miradores, el monumento a la santandereanidad y atracciones para la familia." },
    { icono: "naturaleza", titulo: "Paisaje del cañón", texto: "Montañas inmensas y el río al fondo: una de las vistas más impresionantes del país." },
  ],

  // ---------- COLOMBIA · Sur y Pacífico ----------
  cali: [
    { icono: "cultura", titulo: "Capital de la salsa", texto: "Clases, viejotecas y shows de salsa caleña, la más rápida del mundo." },
    { icono: "historia", titulo: "Barrio San Antonio", texto: "Casas coloniales, cafés y una vista de la ciudad al atardecer." },
    { icono: "comida", titulo: "Sabores del Valle", texto: "Champús, lulada, aborrajados y pandebono." },
  ],
  popayan: [
    { icono: "historia", titulo: "La Ciudad Blanca", texto: "Un centro histórico con fachadas blancas, iglesias y puentes antiguos." },
    { icono: "cultura", titulo: "Semana Santa", texto: "Sus procesiones son Patrimonio de la Humanidad." },
    { icono: "comida", titulo: "Ciudad de la gastronomía", texto: "Reconocida por la UNESCO: prueba las empanadas de pipián." },
  ],
  "san-agustin": [
    { icono: "historia", titulo: "Parque Arqueológico", texto: "Cientos de estatuas de piedra de una cultura antigua, Patrimonio de la Humanidad." },
    { icono: "naturaleza", titulo: "Estrecho del Magdalena", texto: "El río más grande de Colombia pasa por un canal de roca de poco más de dos metros." },
    { icono: "aventura", titulo: "Cabalgatas", texto: "Recorre a caballo los sitios arqueológicos entre montañas." },
  ],
  tatacoa: [
    { icono: "naturaleza", titulo: "Desierto rojo y gris", texto: "Laberintos de tierra roja en El Cuzco y formaciones grises en Los Hoyos." },
    { icono: "aventura", titulo: "Noche de estrellas", texto: "Su cielo despejado es perfecto para ver estrellas en el observatorio." },
    { icono: "agua", titulo: "Piscina en el desierto", texto: "Date un baño refrescante en medio del paisaje árido." },
  ],
  nuqui: [
    { icono: "agua", titulo: "Ballenas jorobadas", texto: "Entre julio y octubre llegan a tener sus crías frente a la costa." },
    { icono: "naturaleza", titulo: "Termales en la selva", texto: "Pozos de agua caliente rodeados de selva húmeda." },
    { icono: "cultura", titulo: "Cultura del Pacífico", texto: "Música de marimba, pescado fresco y comunidades que viven entre la selva y el mar." },
  ],
  "bahia-solano": [
    { icono: "agua", titulo: "Avistamiento de ballenas", texto: "Las ballenas jorobadas visitan sus aguas cada año de julio a octubre." },
    { icono: "agua", titulo: "Buceo en un barco hundido", texto: "Un antiguo buque de la Armada convertido en arrecife lleno de vida." },
    { icono: "naturaleza", titulo: "Tortugas marinas", texto: "En las playas de El Valle llegan las tortugas a poner sus huevos." },
  ],
  "cano-cristales": [
    { icono: "naturaleza", titulo: "El río de los cinco colores", texto: "Entre junio y noviembre una planta acuática pinta el río de rojo, amarillo, verde y azul." },
    { icono: "aventura", titulo: "Serranía de La Macarena", texto: "Caminatas guiadas por cascadas, pozos y rocas antiquísimas." },
    { icono: "agua", titulo: "Pozos para nadar", texto: "Zonas permitidas para bañarse en sus aguas cristalinas." },
  ],
  leticia: [
    { icono: "naturaleza", titulo: "Isla de los Micos", texto: "Miles de monos pequeños que se acercan a saludarte." },
    { icono: "agua", titulo: "Delfines rosados", texto: "Navega por el río Amazonas y sus lagos para verlos de cerca." },
    { icono: "cultura", titulo: "Triple frontera", texto: "Pasa en minutos entre Colombia, Brasil y Perú." },
  ],
  "puerto-narino": [
    { icono: "cultura", titulo: "Pueblo ecológico", texto: "Sin carros, con senderos peatonales y mucho cuidado por la naturaleza." },
    { icono: "agua", titulo: "Lagos de Tarapoto", texto: "Lagos amazónicos donde se ven delfines rosados y grises." },
    { icono: "cultura", titulo: "Comunidades tikuna", texto: "Conoce las tradiciones de los pueblos indígenas de la selva." },
  ],

  // ---------- INTERNACIONAL · Caribe ----------
  cancun: [
    { icono: "playa", titulo: "Playas turquesa", texto: "Arena blanca y mar azul en la zona hotelera y en Playa del Carmen." },
    { icono: "historia", titulo: "Chichén Itzá", texto: "La gran pirámide maya, una de las nuevas siete maravillas del mundo." },
    { icono: "agua", titulo: "Cenotes", texto: "Pozos naturales de agua cristalina dentro de cuevas para nadar." },
  ],
  "punta-cana": [
    { icono: "playa", titulo: "Todo incluido frente al mar", texto: "Resorts en playas como Bávaro, con comida y bebida sin preocuparte por nada." },
    { icono: "agua", titulo: "Isla Saona", texto: "Excursión en catamarán a una isla paradisíaca con piscinas naturales." },
    { icono: "naturaleza", titulo: "Hoyo Azul", texto: "Un pozo de agua azul intenso al pie de un acantilado." },
  ],
  aruba: [
    { icono: "playa", titulo: "Eagle Beach", texto: "Considerada una de las mejores playas del mundo, con sus árboles fofoti." },
    { icono: "naturaleza", titulo: "Parque Arikok", texto: "Cuevas, desierto y una piscina natural junto al mar." },
    { icono: "playa", titulo: "Flamencos", texto: "Comparte la playa con flamencos rosados en una isla privada." },
  ],
  curazao: [
    { icono: "historia", titulo: "Willemstad", texto: "Casas de colores Patrimonio de la Humanidad y el puente flotante Reina Emma." },
    { icono: "playa", titulo: "Playas escondidas", texto: "Calas como Grote Knip con agua transparente y acantilados." },
    { icono: "agua", titulo: "Nadar con tortugas", texto: "Playa Piskadó es famosa por las tortugas que nadan junto a los bañistas." },
  ],
  "cruceros-caribe": [
    { icono: "aventura", titulo: "El barco es el hotel", texto: "Comidas, piscinas, shows y actividades a bordo, todo en un mismo lugar." },
    { icono: "playa", titulo: "Varias islas en un viaje", texto: "Despierta cada día en un destino diferente del Caribe." },
    { icono: "cultura", titulo: "Expertos en Royal Caribbean", texto: "Estamos certificados para ayudarte a elegir el barco, la ruta y el camarote ideal." },
  ],
  panama: [
    { icono: "historia", titulo: "Canal de Panamá", texto: "Mira cómo los barcos gigantes pasan por las esclusas de Miraflores." },
    { icono: "historia", titulo: "Casco Viejo", texto: "Calles coloniales Patrimonio de la Humanidad, terrazas y vida nocturna." },
    { icono: "playa", titulo: "San Blas", texto: "Islas de arena blanca del pueblo guna, casi intactas." },
  ],

  // ---------- INTERNACIONAL · Norteamérica ----------
  "ciudad-de-mexico": [
    { icono: "historia", titulo: "Teotihuacán", texto: "Sube a las pirámides del Sol y de la Luna, a una hora de la ciudad." },
    { icono: "cultura", titulo: "Centro Histórico", texto: "El Zócalo, el Palacio de Bellas Artes y la Casa Azul de Frida Kahlo." },
    { icono: "comida", titulo: "Tacos y comida callejera", texto: "Tacos al pastor, tamales y churros: una de las mejores cocinas del mundo." },
  ],
  miami: [
    { icono: "playa", titulo: "South Beach", texto: "Playa, palmeras y los edificios Art Deco de Ocean Drive." },
    { icono: "cultura", titulo: "Wynwood Walls", texto: "Un barrio entero lleno de murales gigantes de artistas de todo el mundo." },
    { icono: "compras", titulo: "Compras", texto: "Outlets y centros comerciales como Dolphin Mall y Aventura Mall." },
  ],
  orlando: [
    { icono: "aventura", titulo: "Walt Disney World", texto: "Magic Kingdom, Epcot, Hollywood Studios y Animal Kingdom." },
    { icono: "aventura", titulo: "Universal Orlando", texto: "El mundo de Harry Potter y montañas rusas para los más valientes." },
    { icono: "historia", titulo: "Kennedy Space Center", texto: "Conoce cohetes reales y la historia de los viajes al espacio." },
  ],
  "nueva-york": [
    { icono: "cultura", titulo: "Times Square y Broadway", texto: "Las luces más famosas del mundo y los mejores musicales." },
    { icono: "naturaleza", titulo: "Central Park", texto: "Un parque inmenso en medio de los rascacielos." },
    { icono: "historia", titulo: "Estatua de la Libertad", texto: "El símbolo de la ciudad, visto desde el ferry." },
  ],

  // ---------- INTERNACIONAL · Suramérica ----------
  cusco: [
    { icono: "historia", titulo: "Machu Picchu", texto: "La ciudadela inca entre montañas, una de las nuevas siete maravillas del mundo." },
    { icono: "cultura", titulo: "Valle Sagrado", texto: "Pueblos andinos, mercados de artesanías y ruinas incas como Pisac y Ollantaytambo." },
    { icono: "aventura", titulo: "Montaña de Siete Colores", texto: "Una caminata de altura hasta Vinicunca, la montaña de rayas de colores." },
  ],
  "buenos-aires": [
    { icono: "cultura", titulo: "Tango", texto: "Shows y milongas en San Telmo y las casas de colores de Caminito en La Boca." },
    { icono: "comida", titulo: "Asado y vinos", texto: "Carne a la parrilla, empanadas y vino malbec argentino." },
    { icono: "historia", titulo: "Teatro Colón y Recoleta", texto: "Arquitectura europea, uno de los teatros más famosos del mundo y el cementerio de Recoleta." },
  ],
  "rio-de-janeiro": [
    { icono: "historia", titulo: "Cristo Redentor", texto: "La estatua en lo alto del Corcovado, con toda la ciudad a sus pies." },
    { icono: "naturaleza", titulo: "Pan de Azúcar", texto: "Sube en teleférico para ver la bahía y las playas al atardecer." },
    { icono: "playa", titulo: "Copacabana e Ipanema", texto: "Las playas más famosas de Brasil, con samba y vida de playa." },
  ],

  // ---------- INTERNACIONAL · Europa y más ----------
  espana: [
    { icono: "historia", titulo: "Madrid", texto: "El Museo del Prado, el Palacio Real y la Plaza Mayor." },
    { icono: "cultura", titulo: "Barcelona y Gaudí", texto: "La Sagrada Familia, el Park Güell y las playas del Mediterráneo." },
    { icono: "comida", titulo: "Tapas y paella", texto: "Jamón ibérico, tortilla de patatas, churros y paella valenciana." },
  ],
  francia: [
    { icono: "historia", titulo: "París", texto: "La Torre Eiffel, el Museo del Louvre y paseos por el río Sena." },
    { icono: "playa", titulo: "Costa Azul", texto: "Niza, Cannes y Mónaco frente al mar Mediterráneo." },
    { icono: "comida", titulo: "Gastronomía y vinos", texto: "Cruasanes, quesos, pastelería y los vinos más famosos del mundo." },
  ],
  alemania: [
    { icono: "historia", titulo: "Castillo de Neuschwanstein", texto: "El castillo de cuento que inspiró el de la Bella Durmiente." },
    { icono: "ciudad", titulo: "Berlín", texto: "La Puerta de Brandeburgo y lo que queda del Muro de Berlín." },
    { icono: "comida", titulo: "Mercados navideños y cerveza", texto: "Salchichas, pretzels y vino caliente en sus famosos mercados de Navidad." },
  ],
  italia: [
    { icono: "historia", titulo: "Roma y el Vaticano", texto: "El Coliseo, la Fontana di Trevi, la Basílica de San Pedro y la Capilla Sixtina." },
    { icono: "agua", titulo: "Venecia", texto: "Recorre sus canales en góndola y piérdete entre sus puentes." },
    { icono: "comida", titulo: "Pizza, pasta y gelato", texto: "La cocina italiana en su lugar de origen." },
  ],
  turquia: [
    { icono: "aventura", titulo: "Globos en Capadocia", texto: "Vuela al amanecer sobre chimeneas de roca y valles de colores." },
    { icono: "historia", titulo: "Santa Sofía y la Mezquita Azul", texto: "Joyas de Estambul, la ciudad entre Europa y Asia." },
    { icono: "compras", titulo: "Gran Bazar", texto: "Uno de los mercados cubiertos más grandes y antiguos del mundo." },
  ],
  dubai: [
    { icono: "ciudad", titulo: "Burj Khalifa", texto: "Sube al edificio más alto del mundo y mira la ciudad desde las nubes." },
    { icono: "aventura", titulo: "Safari en el desierto", texto: "Paseo en 4x4 por las dunas, camellos y cena bajo las estrellas." },
    { icono: "compras", titulo: "Compras", texto: "El Dubai Mall y los zocos del oro y las especias." },
  ],
};
