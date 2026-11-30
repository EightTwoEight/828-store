const PRODUCTOS = [
  {
    id: 11,
    nombre: "Combo Bienestar: Tensiómetro + Oxímetro",
    precio: "$80.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "Tensiómetro digital + Oxímetro de pulso. Envío gratis a toda Colombia. 10% OFF pagando por adelantado: $72.000.",
    imagen: "combo.jpg",
    landing: "#combo",
    whatsapp: "Hola, me interesa el Combo Bienestar (Tensiómetro + Oxímetro) a $80.000. ¿Está disponible?"
  },
  {
    id: 12,
    nombre: "Freidora de Aire 10 L",
    precio: "$140.000",
    categoria: "Hogar",
    etiqueta: "Nuevo",
    descripcion: "Gran capacidad de 10 L, 2400 W y pantalla táctil. Cocina más saludable con menos aceite. Incluye 100 papeles para freidora de regalo.",
    imagen: "freidora-aire.jpg",
    whatsapp: "Hola, me interesa la Freidora de Aire 10 L a $140.000. ¿Está disponible?"
  },
  {
    id: 13,
    nombre: "Control Inalámbrico para PS5",
    precio: "$170.000",
    categoria: "Tecnologia",
    etiqueta: "Navidad",
    descripcion: "Conexión inalámbrica, vibración envolvente, alta precisión y batería de larga duración. Colores disponibles: blanco, azul y negro.",
    imagen: "control-ps5.jpg",
    whatsapp: "Hola, me interesa el Control Inalámbrico para PS5 a $170.000. ¿Está disponible?"
  },
  {
    id: 14,
    nombre: "Combo Gamer JG1200",
    precio: "$110.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "Teclado retroiluminado RGB, mouse de alta precisión y audífonos con sonido envolvente y micrófono. Conexión USB para PC y consolas.",
    imagen: "combo-gamer.jpg",
    whatsapp: "Hola, me interesa el Combo Gamer JG1200 a $110.000. ¿Está disponible?"
  },
  {
    id: 15,
    nombre: "Consola Retro Mini · 620 Juegos",
    precio: "$70.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "620 juegos clásicos incorporados, dos controles incluidos. Se conecta a tu TV y queda lista para jugar. Diversión para toda la familia.",
    imagen: "consola-retro.jpg",
    whatsapp: "Hola, me interesa la Consola Retro Mini de 620 juegos a $70.000. ¿Está disponible?"
  },
  {
    id: 16,
    nombre: "Masajeador Eléctrico para Manos y Muñecas",
    precio: "$55.000",
    categoria: "Belleza",
    etiqueta: "Nuevo",
    descripcion: "Compresión de calor y masaje profundo con 3 niveles de intensidad. Alivia la tensión de manos y muñecas. Pantalla digital, recargable por USB.",
    imagen: "masajeador-munecas.jpg",
    whatsapp: "Hola, me interesa el Masajeador Eléctrico para Manos y Muñecas a $55.000. ¿Está disponible?"
  },
  {
    id: 17,
    nombre: "Almohada Ergonómica Viscoelástica",
    precio: "$65.000",
    categoria: "Belleza",
    etiqueta: "Nuevo",
    descripcion: "Espuma viscoelástica (memory foam) que alinea cuello y columna. Dos alturas de soporte y tela transpirable para un descanso profundo.",
    imagen: "almohada-ergonomica.jpg",
    whatsapp: "Hola, me interesa la Almohada Ergonómica Viscoelástica a $65.000. ¿Está disponible?"
  },
  {
    id: 18,
    nombre: "Bicicleta de Balance",
    precio: "$100.000",
    categoria: "Niños",
    etiqueta: "Regalo ideal",
    descripcion: "Ligera, segura y resistente. Desarrolla el equilibrio y la coordinación de niños de 2 a 5 años. Colores: negro, azul, rojo, rosado y blanco.",
    imagen: "bicicleta-balance.jpg",
    whatsapp: "Hola, me interesa la Bicicleta de Balance a $100.000. ¿Está disponible?"
  },
  {
    id: 19,
    nombre: "Scooter Infantil",
    precio: "$140.000",
    categoria: "Niños",
    etiqueta: "Regalo ideal",
    descripcion: "Scooter de 3 ruedas, estable y con manubrio de altura ajustable. Perfecto para que los más pequeños jueguen con seguridad.",
    imagen: "scooter-infantil.jpg",
    whatsapp: "Hola, me interesa el Scooter Infantil a $140.000. ¿Está disponible?"
  },
  {
    id: 20,
    nombre: "Cortador de Figuras y Moldes para Comida",
    precio: "$70.000",
    categoria: "Hogar",
    etiqueta: "Nuevo",
    descripcion: "Set de 52 piezas en acero inoxidable apto para alimentos: cortadores, molde para huevo, tenedores y palillos decorativos. Ideal para loncheras.",
    imagen: "cortador-figuras.jpg",
    whatsapp: "Hola, me interesa el Cortador de Figuras y Moldes para Comida a $70.000. ¿Está disponible?"
  },
  {
    id: 21,
    nombre: "Organizador de Cocina de Pared",
    precio: "$40.000",
    categoria: "Hogar",
    etiqueta: "Entrega inmediata",
    descripcion: "8 ganchos para utensilios, 2 recipientes inferiores, compartimentos superiores y barra frontal. Diseño moderno que aprovecha cada espacio.",
    imagen: "organizador-cocina.jpg",
    whatsapp: "Hola, me interesa el Organizador de Cocina de Pared a $40.000. ¿Está disponible?"
  },
  {
    id: 22,
    nombre: "Matamosquitos Ultrasónico con Luz LED",
    precio: "$20.000",
    categoria: "Hogar",
    descripcion: "Protección silenciosa, sin químicos ni olores. Con luz LED nocturna, ideal para dormitorios, habitaciones de niños u oficina.",
    imagen: "matamosquitos-ultrasonico.jpg",
    whatsapp: "Hola, me interesa el Matamosquitos Ultrasónico con Luz LED a $20.000. ¿Está disponible?"
  },
  {
    id: 23,
    nombre: "Raqueta Eléctrica Antimosquitos",
    precio: "$50.000",
    categoria: "Hogar",
    descripcion: "Elimina mosquitos e insectos al instante, sin químicos. Recargable por USB, con luz LED nocturna, base y malla de seguridad.",
    imagen: "raqueta-electrica.jpg",
    whatsapp: "Hola, me interesa la Raqueta Eléctrica Antimosquitos a $50.000. ¿Está disponible?"
  },
  {
    id: 24,
    nombre: "Delantal Decorativo Navideño",
    precio: "$25.000",
    categoria: "Hogar",
    etiqueta: "Navidad",
    descripcion: "Edición navideña con diseño único. Tela resistente y fácil de limpiar. Precio por unidad.",
    imagen: "delantal-navideno.jpg",
    whatsapp: "Hola, me interesa el Delantal Decorativo Navideño a $25.000. ¿Está disponible?"
  },
  {
    id: 25,
    nombre: "Smartwatch Ultra 2 (T900)",
    precio: "$40.000",
    categoria: "Tecnologia",
    etiqueta: "Oferta",
    descripcion: "Llamadas, notificaciones, frecuencia cardíaca, pasos, sueño y modos deportivos. Compatible con Android y iPhone. Incluye 2 correas (negra y blanca) y cargador magnético. Promo: 2 relojes por $70.000 hasta el 24 de diciembre.",
    imagen: "smartwatch-ultra-2.jpg",
    whatsapp: "Hola, me interesa el Smartwatch Ultra 2 (T900) a $40.000. ¿Está disponible?"
  },
  {
    id: 26,
    nombre: "Combo Navideño: Tren + Tapete",
    precio: "$99.000",
    categoria: "Niños",
    etiqueta: "Navidad",
    descripcion: "Tren eléctrico navideño con luces, sonido y humo (22 piezas, desde 3 años) + tapete navideño decorativo. El regalo perfecto para esta Navidad.",
    imagen: "combo-navideno-tren-tapete.jpg",
    whatsapp: "Hola, me interesa el Combo Navideño (Tren + Tapete) a $99.000. ¿Está disponible?"
  },
  {
    id: 27,
    nombre: "Carro Eléctrico Drift Infantil",
    precio: "$400.000",
    categoria: "Niños",
    etiqueta: "Regalo ideal",
    descripcion: "Eléctrico recargable con función drift (giro 360°), cinturón de seguridad, luces LED y música integrada. Colores: blanco y rojo.",
    imagen: "carro-drift-infantil.jpg",
    whatsapp: "Hola, me interesa el Carro Eléctrico Drift Infantil a $400.000. ¿Está disponible?"
  },
  {
    id: 28,
    nombre: "Celular Interactivo Infantil",
    precio: "$110.000",
    categoria: "Niños",
    etiqueta: "Regalo ideal",
    descripcion: "Doble cámara para fotos y videos, juegos, música, alarma y reloj. Funda de silicona 3D antigolpes. Diseños de dinosaurio y unicornio.",
    imagen: "celular-infantil.jpg",
    whatsapp: "Hola, me interesa el Celular Interactivo Infantil a $110.000. ¿Está disponible?"
  },
  {
    id: 29,
    nombre: "Aspirador Nasal para Bebés",
    precio: "$55.000",
    categoria: "Niños",
    descripcion: "Elimina suavemente la secreción nasal. 3 niveles de succión, bajo ruido y recargable por USB. Incluye 2 boquillas de silicona y cepillo de limpieza.",
    imagen: "aspirador-nasal.jpg",
    whatsapp: "Hola, me interesa el Aspirador Nasal para Bebés a $55.000. ¿Está disponible?"
  },
  {
    id: 30,
    nombre: "Portarretrato Digital Frameo 10.1\"",
    precio: "$260.000",
    categoria: "Tecnologia",
    etiqueta: "Regalo ideal",
    descripcion: "Pantalla táctil HD de 10.1\", WiFi y 32 GB. Envía fotos y videos desde tu celular con la app Frameo. Rotación automática, para pared o mesa.",
    imagen: "portarretrato-digital.jpg",
    whatsapp: "Hola, me interesa el Portarretrato Digital Frameo a $260.000. ¿Está disponible?"
  },
  {
    id: 31,
    nombre: "Consola de Videojuegos Portátil 500 en 1",
    precio: "$90.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "Pantalla HD de 3.5\", 500 juegos, control adicional para dos jugadores y conexión a TV. Batería de larga duración.",
    imagen: "consola-portatil.jpg",
    whatsapp: "Hola, me interesa la Consola de Videojuegos Portátil 500 en 1 a $90.000. ¿Está disponible?"
  },
  {
    id: 32,
    nombre: "Compresor de Aire Portátil",
    precio: "$75.000",
    categoria: "Tecnologia",
    descripcion: "Inflado rápido para carros, motos y bicicletas. También infla balones. Se conecta a 12V del automóvil e incluye boquillas.",
    imagen: "compresor-aire.jpg",
    whatsapp: "Hola, me interesa el Compresor de Aire Portátil a $75.000. ¿Está disponible?"
  },
  {
    id: 33,
    nombre: "Nebulizador Portátil Mesh",
    precio: "$45.000",
    categoria: "Tecnologia",
    descripcion: "Compacto, ligero y silencioso. Recargable por USB. Incluye mascarillas para adulto y niño.",
    imagen: "nebulizador-portatil.jpg",
    whatsapp: "Hola, me interesa el Nebulizador Portátil Mesh a $45.000. ¿Está disponible?"
  },
  {
    id: 34,
    nombre: "Sellador al Vacío Portátil",
    precio: "$65.000",
    categoria: "Hogar",
    etiqueta: "Nuevo",
    descripcion: "Conserva la frescura de tus alimentos por más tiempo y evita la humedad. Portátil, ligero y recargable por USB.",
    imagen: "sellador-al-vacio.jpg",
    whatsapp: "Hola, me interesa el Sellador al Vacío Portátil a $65.000. ¿Está disponible?"
  },
  {
    id: 35,
    nombre: "Mesa Auxiliar de Diseño Moderno",
    precio: "$80.000",
    categoria: "Hogar",
    etiqueta: "Navidad",
    descripcion: "Superficie de madera con estructura metálica resistente y base estable antideslizante. Ideal para sala, dormitorio u oficina.",
    imagen: "mesa-auxiliar.jpg",
    whatsapp: "Hola, me interesa la Mesa Auxiliar de Diseño Moderno a $80.000. ¿Está disponible?"
  },
  {
    id: 36,
    nombre: "Soporte de Pared para Televisor",
    precio: "$45.000",
    categoria: "Hogar",
    descripcion: "Para TV de 14\" a 55\", soporta hasta 40 kg. Brazo articulado para inclinar, girar, acercar o alejar el televisor.",
    imagen: "soporte-tv.jpg",
    whatsapp: "Hola, me interesa el Soporte de Pared para Televisor a $45.000. ¿Está disponible?"
  },
  {
    id: 37,
    nombre: "Prensa Francesa 1000 ml",
    precio: "$55.000",
    categoria: "Hogar",
    descripcion: "Acero inoxidable y vidrio, filtro de alta calidad. Prepara café intenso, té o infusiones.",
    imagen: "prensa-francesa.jpg",
    whatsapp: "Hola, me interesa la Prensa Francesa 1000 ml a $55.000. ¿Está disponible?"
  },
  {
    id: 38,
    nombre: "Tapete Navideño",
    precio: "$12.000",
    categoria: "Hogar",
    etiqueta: "Navidad",
    descripcion: "Diseños navideños decorativos y funcionales, ideales para el hogar. Precio por unidad.",
    imagen: "tapete-navideno.jpg",
    whatsapp: "Hola, me interesa el Tapete Navideño a $12.000. ¿Está disponible?"
  },
  {
    id: 39,
    nombre: "Soporte Adhesivo para Sandalias",
    precio: "$20.000",
    categoria: "Hogar",
    descripcion: "Instalación sin perforaciones, firme y resistente. Ideal para baño, habitación o entrada. Varios colores. Precio por soporte.",
    imagen: "soporte-sandalias.jpg",
    whatsapp: "Hola, me interesa el Soporte Adhesivo para Sandalias a $20.000. ¿Está disponible?"
  },
  {
    id: 40,
    nombre: "Maleta Deportiva T60",
    precio: "$60.000",
    categoria: "Deporte",
    etiqueta: "Nuevo",
    descripcion: "Amplia y resistente, con bolsillo lateral para zapatos y correa ajustable. Ideal para gimnasio y viajes. 5 colores: morado, negro, verde, gris y rosado.",
    imagen: "maleta-deportiva-t60.jpg",
    whatsapp: "Hola, me interesa la Maleta Deportiva T60 a $60.000. ¿Está disponible?"
  },
  {
    id: 41,
    nombre: "Banda para Glúteos con Pesas",
    precio: "$40.000",
    categoria: "Deporte",
    descripcion: "Activa y fortalece glúteos, mejora la fuerza y estabiliza el core. Cómoda y antideslizante, ideal para entrenar en casa.",
    imagen: "banda-gluteos.jpg",
    whatsapp: "Hola, me interesa la Banda para Glúteos con Pesas a $40.000. ¿Está disponible?"
  },
  {
    id: 42,
    nombre: "Tensiómetro Digital de Brazo x2",
    precio: "$99.000",
    categoria: "Tecnologia",
    etiqueta: "Oferta",
    descripcion: "Promo: 2 tensiómetros digitales de brazo por $99.000. Medición precisa, fácil de usar y con memoria de registros. Ideal para toda la familia.",
    imagen: "tensiometros-x2.jpg",
    whatsapp: "Hola, me interesa la promo de 2 Tensiómetros Digitales de Brazo a $99.000. ¿Está disponible?"
  },
  {
    id: 43,
    nombre: "Smartwatch Mini 10 (41 mm)",
    precio: "$58.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "Pantalla táctil, notificaciones de llamadas y mensajes, modos deportivos. Incluye 8 correas de colores y cargador magnético.",
    imagen: "smartwatch-mini-10.jpg",
    whatsapp: "Hola, me interesa el Smartwatch Mini 10 a $58.000. ¿Está disponible?"
  },
  {
    id: 44,
    nombre: "Combo Audífonos Inalámbricos + Case",
    precio: "$80.000",
    categoria: "Tecnologia",
    etiqueta: "Navidad",
    descripcion: "Audio de alta calidad, Bluetooth estable, control táctil y micrófono incorporado. Compatibles con iPhone. De obsequio: case en silicona (colores sujetos a disponibilidad).",
    imagen: "combo-audifonos.jpg",
    whatsapp: "Hola, me interesa el Combo de Audífonos Inalámbricos + Case a $80.000. ¿Está disponible?"
  },
  {
    id: 45,
    nombre: "Consola Retro Inalámbrica Game Stick 4K",
    precio: "$100.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "Salida 4K Ultra HD, 2 controles inalámbricos incluidos y gran variedad de juegos retro. Conexión plug & play a tu TV.",
    imagen: "consola-game-stick-4k.jpg",
    whatsapp: "Hola, me interesa la Consola Retro Inalámbrica Game Stick 4K a $100.000. ¿Está disponible?"
  },
  {
    id: 46,
    nombre: "CarPlay para Moto con Cámaras",
    precio: "$400.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "Pantalla touch HD con CarPlay y Android Auto inalámbricos, GPS y Bluetooth. Resistente al agua (IP67). Incluye cámara frontal y trasera.",
    imagen: "carplay-moto.jpg",
    whatsapp: "Hola, me interesa el CarPlay para Moto con Cámaras a $400.000. ¿Está disponible?"
  },
  {
    id: 47,
    nombre: "Depiladora Eléctrica Doble Cabezal",
    precio: "$30.000",
    categoria: "Belleza",
    etiqueta: "Nuevo",
    descripcion: "Depilación práctica y sin dolor para piernas, axilas, bikini y rostro. Doble cabezal, recargable por USB, compacta y liviana.",
    imagen: "depiladora-electrica.jpg",
    whatsapp: "Hola, me interesa la Depiladora Eléctrica Doble Cabezal a $30.000. ¿Está disponible?"
  },
  {
    id: 48,
    nombre: "Cojín Ortopédico para Piernas",
    precio: "$35.000",
    categoria: "Belleza",
    etiqueta: "Navidad",
    descripcion: "Alinea la columna, reduce la presión en las articulaciones y brinda mayor descanso. Promo: 2 unidades por $60.000.",
    imagen: "cojin-ortopedico.jpg",
    whatsapp: "Hola, me interesa el Cojín Ortopédico para Piernas a $35.000. ¿Está disponible?"
  },
  {
    id: 49,
    nombre: "Triciclo Caminador Moto Vespa",
    precio: "$150.000",
    categoria: "Niños",
    etiqueta: "Regalo ideal",
    descripcion: "Con luces LED y sonido integrado. Plástico de alta calidad y ensamblaje sencillo. Soporta hasta 45 kg. Medidas aprox. 45 x 53 cm. Colores: rosado, morado y verde.",
    imagen: "triciclo-vespa.jpg",
    whatsapp: "Hola, me interesa el Triciclo Caminador Moto Vespa a $150.000. ¿Está disponible?"
  },
  {
    id: 50,
    nombre: "Hidrolavadora Portátil Eléctrica",
    precio: "$150.000",
    categoria: "Hogar",
    etiqueta: "Nuevo",
    descripcion: "Bomba de alta presión que ahorra agua. Ideal para carro, moto, bicicleta, patios y fachadas. Conexión 12V. Incluye manguera, pistola, cepillo y accesorios.",
    imagen: "hidrolavadora-portatil.jpg",
    whatsapp: "Hola, me interesa la Hidrolavadora Portátil Eléctrica a $150.000. ¿Está disponible?"
  },
  {
    id: 51,
    nombre: "Mata Zancudos LED",
    precio: "$20.000",
    categoria: "Hogar",
    descripcion: "Luz UV que atrae y elimina zancudos, moscas y otros insectos voladores. Sin químicos ni olores, bajo consumo (4W). Se conecta directo al enchufe.",
    imagen: "mata-zancudos-led.jpg",
    whatsapp: "Hola, me interesa el Mata Zancudos LED a $20.000. ¿Está disponible?"
  },
  {
    id: 52,
    nombre: "Termo Shaker 30 oz con Mezclador",
    precio: "$100.000",
    categoria: "Deporte",
    etiqueta: "Navidad",
    descripcion: "Conserva el frío hasta 30 h y el calor hasta 8 h. Antiderrames, con compartimento para proteína y mezclador integrado. Colores: azul, morado, gris y negro.",
    imagen: "termo-shaker.jpg",
    whatsapp: "Hola, me interesa el Termo Shaker 30 oz con Mezclador a $100.000. ¿Está disponible?"
  },
  {
    id: 7,
    nombre: "Limpiador de Ventanas Magnético",
    precio: "$35.000",
    categoria: "Hogar",
    etiqueta: "Más vendido",
    descripcion: "Limpia ambos lados a la vez. Ideal para ventanas y espejos. Fácil de usar. Acabado impecable.",
    imagen: "limpiavidrios-magnetico.jpg",
    whatsapp: "Hola, me interesa el Limpiador de Ventanas Magnético a $35.000. ¿Está disponible?"
  },
  {
    id: 10,
    nombre: "Pelota LED·Juego Inteligente",
    precio: "$35.000",
    categoria: "Mascotas",
    etiqueta: "Nuevo",
    descripcion: "Luz LED de alta intensidad, cuerda reforzada resistente. Estimula el juego, reduce el estrés y activa a tu mascota. Para perros y gatos de todas las edades.",
    imagen: "https://i.ibb.co/ksc0r2pd/Whats-App-Image-2026-06-23-at-1-54-02-PM.jpg",
    whatsapp: "Hola, me interesa la Pelota LED 828 para mascotas a $35.000. ¿Está disponible?"
  }
];

const CONFIG = {
  whatsappNumero: "573182711886",
  nombreTienda: "Eight Two Eight",
  instagram: "https://instagram.com/828store",
  tiktok: "",
  emailContacto: "catabohada@gmail.com",
  ciudadEnvio: "Colombia",
  tiempoEntrega: "1 a 2 días hábiles"
};
