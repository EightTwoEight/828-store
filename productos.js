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
    imagen: "img/freidora-aire.jpg",
    whatsapp: "Hola, me interesa la Freidora de Aire 10 L a $140.000. ¿Está disponible?"
  },
  {
    id: 13,
    nombre: "Control Inalámbrico para PS5",
    precio: "$170.000",
    categoria: "Tecnologia",
    etiqueta: "Navidad",
    descripcion: "Conexión inalámbrica, vibración envolvente, alta precisión y batería de larga duración. Colores disponibles: blanco, azul y negro.",
    imagen: "img/control-ps5.jpg",
    whatsapp: "Hola, me interesa el Control Inalámbrico para PS5 a $170.000. ¿Está disponible?"
  },
  {
    id: 14,
    nombre: "Combo Gamer JG1200",
    precio: "$110.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "Teclado retroiluminado RGB, mouse de alta precisión y audífonos con sonido envolvente y micrófono. Conexión USB para PC y consolas.",
    imagen: "img/combo-gamer.jpg",
    whatsapp: "Hola, me interesa el Combo Gamer JG1200 a $110.000. ¿Está disponible?"
  },
  {
    id: 15,
    nombre: "Consola Retro Mini · 620 Juegos",
    precio: "$70.000",
    categoria: "Tecnologia",
    etiqueta: "Nuevo",
    descripcion: "620 juegos clásicos incorporados, dos controles incluidos. Se conecta a tu TV y queda lista para jugar. Diversión para toda la familia.",
    imagen: "img/consola-retro.jpg",
    whatsapp: "Hola, me interesa la Consola Retro Mini de 620 juegos a $70.000. ¿Está disponible?"
  },
  {
    id: 16,
    nombre: "Masajeador Eléctrico para Manos y Muñecas",
    precio: "$55.000",
    categoria: "Belleza",
    etiqueta: "Nuevo",
    descripcion: "Compresión de calor y masaje profundo con 3 niveles de intensidad. Alivia la tensión de manos y muñecas. Pantalla digital, recargable por USB.",
    imagen: "img/masajeador-munecas.jpg",
    whatsapp: "Hola, me interesa el Masajeador Eléctrico para Manos y Muñecas a $55.000. ¿Está disponible?"
  },
  {
    id: 17,
    nombre: "Almohada Ergonómica Viscoelástica",
    precio: "$65.000",
    categoria: "Belleza",
    etiqueta: "Nuevo",
    descripcion: "Espuma viscoelástica (memory foam) que alinea cuello y columna. Dos alturas de soporte y tela transpirable para un descanso profundo.",
    imagen: "img/almohada-ergonomica.jpg",
    whatsapp: "Hola, me interesa la Almohada Ergonómica Viscoelástica a $65.000. ¿Está disponible?"
  },
  {
    id: 18,
    nombre: "Bicicleta de Balance",
    precio: "$100.000",
    categoria: "Niños",
    etiqueta: "Regalo ideal",
    descripcion: "Ligera, segura y resistente. Desarrolla el equilibrio y la coordinación de niños de 2 a 5 años. Colores: negro, azul, rojo, rosado y blanco.",
    imagen: "img/bicicleta-balance.jpg",
    whatsapp: "Hola, me interesa la Bicicleta de Balance a $100.000. ¿Está disponible?"
  },
  {
    id: 19,
    nombre: "Scooter Infantil",
    precio: "$140.000",
    categoria: "Niños",
    etiqueta: "Regalo ideal",
    descripcion: "Scooter de 3 ruedas, estable y con manubrio de altura ajustable. Perfecto para que los más pequeños jueguen con seguridad.",
    imagen: "img/scooter-infantil.jpg",
    whatsapp: "Hola, me interesa el Scooter Infantil a $140.000. ¿Está disponible?"
  },
  {
    id: 20,
    nombre: "Cortador de Figuras y Moldes para Comida",
    precio: "$70.000",
    categoria: "Hogar",
    etiqueta: "Nuevo",
    descripcion: "Set de 52 piezas en acero inoxidable apto para alimentos: cortadores, molde para huevo, tenedores y palillos decorativos. Ideal para loncheras.",
    imagen: "img/cortador-figuras.jpg",
    whatsapp: "Hola, me interesa el Cortador de Figuras y Moldes para Comida a $70.000. ¿Está disponible?"
  },
  {
    id: 21,
    nombre: "Organizador de Cocina de Pared",
    precio: "$40.000",
    categoria: "Hogar",
    etiqueta: "Entrega inmediata",
    descripcion: "8 ganchos para utensilios, 2 recipientes inferiores, compartimentos superiores y barra frontal. Diseño moderno que aprovecha cada espacio.",
    imagen: "img/organizador-cocina.jpg",
    whatsapp: "Hola, me interesa el Organizador de Cocina de Pared a $40.000. ¿Está disponible?"
  },
  {
    id: 22,
    nombre: "Matamosquitos Ultrasónico con Luz LED",
    precio: "$20.000",
    categoria: "Hogar",
    descripcion: "Protección silenciosa, sin químicos ni olores. Con luz LED nocturna, ideal para dormitorios, habitaciones de niños u oficina.",
    imagen: "img/matamosquitos-ultrasonico.jpg",
    whatsapp: "Hola, me interesa el Matamosquitos Ultrasónico con Luz LED a $20.000. ¿Está disponible?"
  },
  {
    id: 23,
    nombre: "Raqueta Eléctrica Antimosquitos",
    precio: "$50.000",
    categoria: "Hogar",
    descripcion: "Elimina mosquitos e insectos al instante, sin químicos. Recargable por USB, con luz LED nocturna, base y malla de seguridad.",
    imagen: "img/raqueta-electrica.jpg",
    whatsapp: "Hola, me interesa la Raqueta Eléctrica Antimosquitos a $50.000. ¿Está disponible?"
  },
  {
    id: 24,
    nombre: "Delantal Decorativo Navideño",
    precio: "$25.000",
    categoria: "Hogar",
    etiqueta: "Navidad",
    descripcion: "Edición navideña con diseño único. Tela resistente y fácil de limpiar. Precio por unidad.",
    imagen: "img/delantal-navideno.jpg",
    whatsapp: "Hola, me interesa el Delantal Decorativo Navideño a $25.000. ¿Está disponible?"
  },
  {
    id: 7,
    nombre: "Limpiador de Ventanas Magnético",
    precio: "$45.000",
    categoria: "Hogar",
    etiqueta: "Más vendido",
    descripcion: "Limpia ambos lados a la vez. Ideal para ventanas y espejos. Fácil de usar. Acabado impecable.",
    imagen: "https://i.ibb.co/nMDfQ57N/Whats-App-Image-2026-06-23-at-1-34-03-PM.jpg",
    whatsapp: "Hola, me interesa el Limpiador de Ventanas Magnético a $45.000. ¿Está disponible?"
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
