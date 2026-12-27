const PRODUCTOS = [
  {
    id: 1,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul",
    colorHex: "#0f4bc7",
    precio: 34.0,
    tallas: ["S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/13.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas (top con tirante ajustable y short de cintura ancha). Tejido suave, elástico y de gran ajuste para entrenamiento o uso diario."
  },
  {
    id: 2,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Fucsia",
    colorHex: "#d62976",
    precio: 34.0,
    tallas: ["S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/12.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas (top con tirante ajustable y short con frunce realzador y pretina ancha). Cómodo, flexible y favorecedor."
  },
  {
    id: 3,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul",
    colorHex: "#0f4bc7",
    precio: 34.0,
    tallas: ["XS"],
    etiqueta: "DISPONIBLE",
    imagen: "img/11.jpeg",
    descripcion:
      "Conjunto deportivo de bra y short con pretina ancha acanalada y acabado elástico. Ideal para rutinas de fuerza, cardio o uso casual."
  },
  {
    id: 4,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#5b3b2c",
    precio: 49.0,
    tallas: ["S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/14.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y leggings largos de cintura alta con frunce realzador. Ajuste firme y cómodo."
  },
  {
    id: 5,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Gris",
    colorHex: "#55575a",
    precio: 49.0,
    tallas: ["S", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/15.jpeg",
    descripcion:
      "Conjunto deportivo de top y leggings largos de compresión suave y pretina ancha. Perfecto para entrenar con libertad de movimiento."
  },
  {
    id: 6,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Rojo",
    colorHex: "#8c1f28",
    precio: 49.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/16.jpeg",
    descripcion:
      "Conjunto deportivo de top y leggings largos con tejido acanalado de alta elasticidad y realce natural. Estilo moderno para el gym."
  },
  {
    id: 7,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa",
    colorHex: "#d96cb8",
    precio: 37.0,
    tallas: ["XS"],
    etiqueta: "DISPONIBLE",
    imagen: "img/17.jpeg",
    descripcion:
      "Conjunto deportivo de top y short con cintura alta anatómica y textura suave. Ligero, favorecedor y listo para entrenar."
  },
  {
    id: 8,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#222326",
    precio: 37.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/18.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas (top de tirante y short de pretina ancha acanalada). Ajuste firme, cómodo y versátil para entrenar."
  },
  {
    id: 9,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Celeste",
    colorHex: "#4aa6df",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/19.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y short con pretina ancha acanalada. Tejido elástico y suave para cardio o gimnasio."
  },
  {
    id: 10,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Amarillo Pastel",
    colorHex: "#ebd878",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/20.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas (top con tirante ajustable y short de cintura alta). Fresco, favorecedor y de gran movilidad."
  },
  {
    id: 11,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Rojo Oscuro",
    colorHex: "#8c1f28",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/21.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y short con pretina ancha acanalada. Compresión cómoda y estilo marcado."
  },
  {
    id: 12,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Pastel",
    colorHex: "#ebb1c8",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/22.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas en tono pastel (top con tirante ajustable y short de ajuste suave). Ideal para entrenamientos diarios."
  },
  {
    id: 13,
    nombre: "Dfyne Short + Top Set",
    categoria: "CONJUNTOS",
    color: "Azul Marino",
    colorHex: "#24314a",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/23.jpeg",
    descripcion:
      "Conjunto deportivo de short con pretina ancha acanalada y top con tirante ajustable. Sobrio, elástico y de excelente soporte."
  },
  {
    id: 14,
    nombre: "Dfyne Short + Top Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 35.0,
    tallas: ["XS", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/24.jpeg",
    descripcion:
      "Conjunto deportivo de short de cintura alta y top con tirante ajustable. Acabado liso con pretina acanalada para entrenar con seguridad."
  },
  {
    id: 15,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Blanco",
    colorHex: "#f4f5f7",
    precio: 35.0,
    tallas: ["XS","M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/25.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas (top con tirante ajustable y short con pretina ancha acanalada). Limpio, elástico y cómodo para entrenar."
  },
  {
    id: 16,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Lila Pastel",
    colorHex: "#b3a5df",
    precio: 35.0,
    tallas: ["XS","S","M","L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/26.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y short de cintura alta con acabado suave. Ideal para rutinas de fuerza o uso diario."
  },
  {
    id: 17,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Gris Grafito",
    colorHex: "#55575a",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/27.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas en tono grafito con pretina ancha acanalada. Compresión equilibrada y gran libertad de movimiento."
  },
  {
    id: 18,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#5b3b2c",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/28.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y short con cintura ancha. Tejido firme, suave y fácil de combinar."
  },
  {
    id: 19,
    nombre: "Dfyne Bra + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 39.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/29.jpeg",
    descripcion:
      "Conjunto deportivo de bra con frunce frontal y leggings largos de pretina ancha acanalada. Ajuste moldeador y cómodo."
  },
  {
    id: 20,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Rojo Oscuro",
    colorHex: "#8c1f28",
    precio: 40.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/30.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y leggings largos de cintura alta. Ideal para entrenamientos intensos."
  },
  {
    id: 21,
    nombre: "Dfyne Leggings Scrunch",
    categoria: "LEGGINGS",
    color: "Rojo Oscuro",
    colorHex: "#8c1f28",
    precio: 24.0,
    tallas: ["S", "M", "L"],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/31.jpeg",
    descripcion:
      "Leggings deportivos de cintura alta con pretina ancha acanalada y detalle scrunch realzador. Tejido elástico y de buen soporte."
  },
  {
    id: 22,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Ciruela",
    colorHex: "#5d2242",
    precio: 35.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/32.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas (top con tirante ajustable y short con pretina ancha acanalada). Tono profundo, elástico y cómodo para entrenar."
  },
  {
    id: 23,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 19.0,
    tallas: [],
    etiqueta: "DISPONIBLE",
    imagen: "img/33.jpeg",
    descripcion:
      "Short deportivo de cintura alta con pretina ancha acanalada y acabado suave. Ideal para fuerza, cardio o uso diario."
  },
  {
    id: 24,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 19.0,
    tallas: [],
    etiqueta: "DISPONIBLE",
    imagen: "img/34.jpeg",
    descripcion:
      "Short deportivo de ajuste firme con pretina ancha acanalada. Cómodo, elástico y fácil de combinar con tops o bras."
  },
  {
    id: 25,
    nombre: "Dfyne Short + Top Set (Butter)",
    categoria: "CONJUNTOS",
    color: "Butter",
    colorHex: "#f3e5a6",
    precio: 34.0,
    tallas: ["M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/35.jpeg",
    descripcion:
      "Conjunto deportivo de short y top con tirante ajustable en tono Butter (amarillo mantequilla). Tejido suave, ligero y favorecedor."
  },
  {
    id: 26,
    nombre: "Dfyne Leggings Deportivo",
    categoria: "LEGGINGS",
    color: "Rojo Oscuro",
    colorHex: "#6d232c",
    precio: 24.0,
    tallas: ["S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/36.jpeg",
    descripcion:
      "Leggings largos de cintura alta con pretina ancha acanalada. Compresión cómoda y excelente ajuste para entrenamiento."
  },
  {
    id: 27,
    nombre: "Dfyne Leggings Deportivo",
    categoria: "LEGGINGS",
    color: "Gris Grafito",
    colorHex: "#55595d",
    precio: 24.0,
    tallas: [],
    etiqueta: "DISPONIBLE",
    imagen: "img/37.jpeg",
    descripcion:
      "Leggings deportivos de tejido acanalado con cintura alta y acabado mate. Versátiles para gimnasio o uso casual."
  },
  {
    id: 28,
    nombre: "Dfyne Leggings Scrunch",
    categoria: "LEGGINGS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 24.0,
    tallas: ["S", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/38.jpeg",
    descripcion:
      "Leggings de cintura alta con pretina ancha acanalada y frunce scrunch realzador. Elásticos y de gran soporte."
  },
  {
    id: 29,
    nombre: "Dfyne Bra Deportivo",
    categoria: "TOPS",
    color: "Blanco",
    colorHex: "#f2f3f5",
    precio: 17.0,
    tallas: [],
    etiqueta: "DISPONIBLE",
    imagen: "img/39.jpeg",
    descripcion:
      "Bra deportivo con tirante ajustable y frunce central suave. Ideal para combinar con leggings o shorts de entrenamiento."
  },
  {
    id: 30,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#5b3b2c",
    precio: 40.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/40.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y leggings largos de cintura alta. Tejido firme, cómodo y de excelente ajuste."
  },
  {
    id: 31,
    nombre: "Dfyne Enterizo Deportivo",
    categoria: "ENTERIZOS",
    color: "Amarillo Mostaza",
    colorHex: "#e8be63",
    precio: 39.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/41.jpeg",
    descripcion:
      "Enterizo deportivo de una pieza con tejido acanalado y ajuste moldeador. Ideal para entrenamientos de fuerza, cardio o pilates."
  },
  {
    id: 32,
    nombre: "Dfyne Enterizo Deportivo",
    categoria: "ENTERIZOS",
    color: "Verde Menta",
    colorHex: "#9bc99b",
    precio: 39.0,
    tallas: ["S", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/42.jpeg",
    descripcion:
      "Enterizo deportivo en tono verde menta con textura acanalada elástica y soporte cómodo. Favorecedor y fresco."
  },
  {
    id: 33,
    nombre: "Dfyne Enterizo Deportivo",
    categoria: "ENTERIZOS",
    color: "Butter",
    colorHex: "#f3e5a6",
    precio: 39.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/43.jpeg",
    descripcion:
      "Enterizo deportivo de una pieza en tono Butter con compresión suave y gran libertad de movimiento."
  },
  {
    id: 34,
    nombre: "Dfyne Enterizo Deportivo",
    categoria: "ENTERIZOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/44.jpeg",
    descripcion:
      "Enterizo deportivo negro de corte anatómico y tejido acanalado de alta elasticidad. Clásico, estilizado y versátil."
  },
  {
    id: 35,
    nombre: "Dfyne Enterizo Deportivo",
    categoria: "ENTERIZOS",
    color: "Coral",
    colorHex: "#e17464",
    precio: 39.0,
    tallas: ["XS", "S", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/45.jpeg",
    imagenes: ["img/45.jpeg", "img/47.jpeg"],
    descripcion:
      "Enterizo deportivo en tono coral con acabado acanalado y ajuste firme. Destaca en el gym con total comodidad."
  },
  {
    id: 36,
    nombre: "Dfyne Enterizo Manga Larga",
    categoria: "ENTERIZOS",
    color: "Crema / Butter",
    colorHex: "#efe4b5",
    precio: 39.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/46.jpeg",
    descripcion:
      "Enterizo deportivo de manga larga en tono crema suave con tejido elástico y ajuste moldeador."
  },
  {
    id: 37,
    nombre: "Dfyne Enterizo Manga Larga",
    categoria: "ENTERIZOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 39.0,
    tallas: ["S"],
    etiqueta: "DISPONIBLE",
    imagen: "img/48.jpeg",
    descripcion:
      "Enterizo deportivo de manga larga en negro con tejido acanalado y ajuste moldeador. Ideal para entrenar con soporte y estilo."
  },
  {
    id: 38,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#4d342a",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/49.jpeg",
    descripcion:
      "Conjunto deportivo de bra con frunce central y short de pretina ancha acanalada. Ajuste cómodo, elástico y favorecedor."
  },
  {
    id: 39,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Marino",
    colorHex: "#262d47",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/50.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas con bra de tirante ajustable y short de cintura alta. Versátil para gimnasio o cardio."
  },
  {
    id: 40,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Chicle",
    colorHex: "#c962a8",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/51.jpeg",
    descripcion:
      "Conjunto deportivo en tono rosa vibrante con bra fruncido y short acanalado. Ligero, elástico y de gran soporte."
  },
  {
    id: 41,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Rojo Oscuro",
    colorHex: "#7c1c28",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/52.jpeg",
    descripcion:
      "Conjunto deportivo de bra con detalle central y short de cintura ancha. Compresión cómoda para rutinas intensas."
  },
  {
    id: 42,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Verde Esmeralda",
    colorHex: "#235943",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/53.jpeg",
    descripcion:
      "Conjunto deportivo en verde esmeralda con textura acanalada y acabado suave. Combina firmeza y libertad de movimiento."
  },
  {
    id: 43,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Morado Oscuro",
    colorHex: "#4d2859",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/54.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas en tono morado profundo con pretina ancha acanalada. Ideal para entrenamientos diarios."
  },
  {
    id: 44,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Marino",
    colorHex: "#293556",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/55.jpeg",
    descripcion:
      "Conjunto deportivo de bra con tirante y short de cintura alta con acabado acanalado. Ajuste seguro y moderno."
  },
  {
    id: 45,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#692338",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/56.jpeg",
    descripcion:
      "Conjunto deportivo en tono vino con bra fruncido y short de pretina ancha. Suave, elástico y fácil de combinar."
  },
  {
    id: 46,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Berenjena",
    colorHex: "#432833",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/57.jpeg",
    descripcion:
      "Conjunto deportivo de bra fruncido y short de pretina ancha acanalada en tono berenjena. Ajuste firme, suave y favorecedor."
  },
  {
    id: 47,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Acero",
    colorHex: "#5d748f",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/58.jpeg",
    descripcion:
      "Conjunto deportivo en tono azul acero con bra de tirante y short de cintura alta. Cómodo, elástico y fácil de combinar."
  },
  {
    id: 48,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Butter",
    colorHex: "#f3e5a6",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/59.jpeg",
    descripcion:
      "Conjunto deportivo de dos piezas en tono Butter con detalle central y pretina acanalada. Ligero y de gran movilidad."
  },
  {
    id: 49,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Amarillo Limón",
    colorHex: "#e3d64b",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/60.jpeg",
    descripcion:
      "Conjunto deportivo vibrante con bra fruncido y short de cintura ancha. Tejido elástico ideal para entrenamientos intensos."
  },
  {
    id: 50,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Blanco Crema",
    colorHex: "#f6f5f0",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/61.jpeg",
    descripcion:
      "Conjunto deportivo de top halter con frunce central y short de pretina ancha. Limpio, suave y de excelente soporte."
  },
  {
    id: 51,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Bebé",
    colorHex: "#f2c6da",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/62.jpeg",
    descripcion:
      "Conjunto deportivo en rosa bebé con top de tirante al cuello y short acanalado. Femenino, cómodo y elástico."
  },
  {
    id: 52,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/63.jpeg",
    descripcion:
      "Conjunto deportivo negro de top halter y short de cintura alta con pretina ancha. Clásico, firme y versátil."
  },
  {
    id: 53,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Celeste Claro",
    colorHex: "#a7c8eb",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/64.jpeg",
    descripcion:
      "Conjunto deportivo en celeste claro con top fruncido y short de ajuste suave. Fresco para gimnasio o uso diario."
  },
  {
    id: 54,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Gris Topo",
    colorHex: "#7b757a",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/65.jpeg",
    descripcion:
      "Conjunto deportivo en gris topo con textura elástica y pretina ancha. Sobrio, moldeador y muy cómodo."
  },
  {
    id: 55,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Terracota",
    colorHex: "#b35b52",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/66.jpeg",
    descripcion:
      "Conjunto deportivo en tono terracota con top halter y short de cintura alta. Compresión equilibrada y gran estilo."
  },
  {
    id: 56,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/67.jpeg",
    descripcion:
      "Conjunto deportivo de bra fruncido con tirante al cuello y short de pretina ancha acanalada en azul eléctrico. Ajuste firme, cómodo y de gran soporte."
  },
  {
    id: 57,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Gris Grafito",
    colorHex: "#6d6f75",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/1.jpeg",
    descripcion:
      "Conjunto deportivo de top halter de cobertura media y short de cintura alta con pretina acanalada. Compresión suave y versátil para el gym."
  },
  {
    id: 58,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Chicle",
    colorHex: "#f37ec4",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/2.jpeg",
    descripcion:
      "Conjunto deportivo en rosa chicle con top halter de escote limpio y short de pretina ancha. Elástico, favorecedor y listo para entrenar."
  },
  {
    id: 59,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/3.jpeg",
    descripcion:
      "Conjunto deportivo de top halter y short de cintura alta con detalle acanalado. Tejido firme, suave y de excelente libertad de movimiento."
  },
  {
    id: 60,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#141518",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/4.jpeg",
    descripcion:
      "Conjunto deportivo negro de top halter de ajuste anatómico y short con pretina ancha. Clásico, estilizado y ideal para rutinas intensas."
  },
  {
    id: 61,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/5.jpeg",
    descripcion:
      "Conjunto deportivo en café chocolate con top halter y short de cintura alta. Acabado suave, cómodo y fácil de combinar."
  },
  {
    id: 62,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#6e132b",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/6.jpeg",
    descripcion:
      "Conjunto deportivo en tono vino con top halter de buen soporte y short de pretina ancha acanalada. Ajuste moldeador para fuerza o cardio."
  },
  {
    id: 63,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Verde Bosque",
    colorHex: "#1b3b2d",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/7.jpeg",
    descripcion:
      "Conjunto deportivo en verde bosque con top halter y short de cintura alta. Tejido elástico, resistente y de gran presencia."
  },
  {
    id: 64,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Marino",
    colorHex: "#162647",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/8.jpeg",
    descripcion:
      "Conjunto deportivo en azul marino profundo con top halter y short de pretina ancha. Sobrio, firme y cómodo para uso diario o gym."
  },
  {
    id: 65,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#6e132b",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/9.jpeg",
    descripcion:
      "Conjunto deportivo en tono vino con top halter de buen soporte y short de pretina ancha. Ajuste moldeador, elástico y cómodo para entrenar."
  },
  {
    id: 66,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Terracota",
    colorHex: "#b35b52",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/10.jpeg",
    descripcion:
      "Conjunto deportivo en tono terracota con top halter de ajuste anatómico y short de cintura alta con pretina acanalada. Ideal para fuerza o cardio."
  },
  {
    id: 67,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Fucsia Vibrante",
    colorHex: "#d61c7c",
    precio: 34.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/189.jpeg",
    descripcion:
      "Conjunto deportivo de bra fruncido con tirante al cuello y short de pretina ancha acanalada. Ajuste firme, cómodo y de gran soporte."
  },
  {
    id: 68,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 49.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/68.jpeg",
    descripcion:
      "Conjunto deportivo negro de top con tirante ajustable y leggings largos de tiro alto con frunce moldeador y pretina acanalada."
  },
  {
    id: 69,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 40.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/69.jpeg",
    descripcion:
      "Conjunto deportivo de top con tirante ajustable y leggings largos de cintura alta acanalada. Tejido firme, suave y versátil."
  },
  {
    id: 70,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Vino / Berenjena",
    colorHex: "#5c1d3d",
    precio: 40.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/70.jpeg",
    descripcion:
      "Conjunto deportivo en tono vino berenjena con top de tirante ajustable y leggings largos de pretina ancha. Ajuste moldeador y cómodo."
  },
  {
    id: 71,
    nombre: "Dfyne Top + Leggings Set",
    categoria: "CONJUNTOS",
    color: "Rosa Pastel",
    colorHex: "#ebb1c8",
    precio: 40.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/71.jpeg",
    descripcion:
      "Conjunto deportivo en rosa pastel con top halter de tirante ajustable y leggings largos acanalados. Ligero, elástico y favorecedor."
  },
  {
    id: 72,
    nombre: "Dfyne Leggings Deportivos",
    categoria: "LEGGINGS",
    color: "Rosa Pastel",
    colorHex: "#ebb1c8",
    precio: 24.0,
    tallas: ["XL"],
    etiqueta: "DISPONIBLE",
    imagen: "img/72.jpeg",
    descripcion:
      "Leggings deportivos de cintura alta con pretina ancha acanalada en rosa pastel. Compresión suave y gran libertad de movimiento."
  },
  {
    id: 73,
    nombre: "Dfyne Leggings Deportivos",
    categoria: "LEGGINGS",
    color: "Azul Marino",
    colorHex: "#24314a",
    precio: 24.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/73.jpeg",
    descripcion:
      "Leggings deportivos en azul marino con pretina ancha acanalada y tejido firme. Ideales para entrenamientos de fuerza o cardio."
  },
  {
    id: 74,
    nombre: "Dfyne Leggings Deportivos",
    categoria: "LEGGINGS",
    color: "Café Chocolate",
    colorHex: "#4d342a",
    precio: 24.0,
    tallas: ["M"],
    etiqueta: "DISPONIBLE",
    imagen: "img/74.jpeg",
    descripcion:
      "Leggings deportivos en café chocolate con cintura alta y ajuste anatómico. Suaves, elásticos y fáciles de combinar."
  },
  {
    id: 75,
    nombre: "Dfyne Leggings Deportivos",
    categoria: "LEGGINGS",
    color: "Gris Grafito",
    colorHex: "#3e4247",
    precio: 24.0,
    tallas: ["S", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/75.jpeg",
    descripcion:
      "Leggings deportivos en gris grafito con pretina ancha acanalada y soporte cómodo para rutinas diarias o gimnasio."
  },
  {
    id: 76,
    nombre: "Dfyne Leggings Deportivos",
    categoria: "LEGGINGS",
    color: "Verde Oliva",
    colorHex: "#7c8a5e",
    precio: 24.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/76.jpeg",
    descripcion:
      "Leggings deportivos en verde oliva con cintura alta acanalada y tejido elástico. Favorecedores, firmes y muy cómodos."
  },
  {
    id: 77,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#6e132b",
    precio: 37.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/77.jpeg",
    descripcion:
      "Conjunto deportivo de camiseta manga corta ajustada con logo frontal y short de cintura alta. Tejido elástico y moldeador."
  },
  {
    id: 78,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/78.jpeg",
    descripcion:
      "Conjunto deportivo en café chocolate con camiseta manga corta de ajuste anatómico y short de tiro alto. Ideal para entrenar."
  },
  {
    id: 79,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Verde Bosque",
    colorHex: "#1b3b2d",
    precio: 37.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/79.jpeg",
    descripcion:
      "Conjunto deportivo en verde bosque con camiseta manga corta y short de pretina firme. Cómodo y de excelente soporte."
  },
  {
    id: 80,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Chicle",
    colorHex: "#f37ec4",
    precio: 37.0,
    tallas: ["XS", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/80.jpeg",
    descripcion:
      "Conjunto deportivo en rosa chicle de camiseta manga corta y short ajustado. Ligero, elástico y favorecedor."
  },
  {
    id: 81,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 37.0,
    tallas: ["XS", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/81.jpeg",
    descripcion:
      "Conjunto deportivo en azul eléctrico con camiseta manga corta de ajuste firme y short de cintura alta para rutinas intensas."
  },
  {
    id: 82,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Gris Grafito",
    colorHex: "#6d6f75",
    precio: 37.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/82.jpeg",
    descripcion:
      "Conjunto deportivo en gris grafito con camiseta manga corta y short de compresión suave. Versátil para gimnasio o cardio."
  },
  {
    id: 83,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#141518",
    precio: 37.0,
    tallas: ["XS", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/83.jpeg",
    descripcion:
      "Conjunto deportivo negro de camiseta manga corta con detalle en cintura y short moldeador. Clásico y fácil de combinar."
  },
  {
    id: 84,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Terracota",
    colorHex: "#b35b52",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/84.jpeg",
    descripcion:
      "Conjunto deportivo en terracota con camiseta manga corta y short de cintura alta. Tejido suave y de gran movilidad."
  },
  {
    id: 85,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Gris Topo",
    colorHex: "#7b757a",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/85.jpeg",
    descripcion:
      "Conjunto deportivo en gris topo de camiseta manga corta y short anatómico. Sobrio, firme y cómodo para uso diario."
  },
  {
    id: 86,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Bebé",
    colorHex: "#f2c6da",
    precio: 37.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/86.jpeg",
    descripcion:
      "Conjunto deportivo en rosa bebé con camiseta manga corta y short de ajuste suave. Femenino y listo para entrenar."
  },
  {
    id: 87,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Marino",
    colorHex: "#162647",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/87.jpeg",
    descripcion:
      "Conjunto deportivo en azul marino con camiseta manga corta de ajuste anatómico y short de cintura alta. Cómodo y firme para entrenar."
  },
  {
    id: 88,
    nombre: "Dfyne Calsetas Deportivas",
    categoria: "CALSETAS",
    color: "Blanco / Logo Verde",
    colorHex: "#f4f6f5",
    precio: 14.0,
    tallas: ["UNITALLA"],
    unitalla: true,
    etiqueta: "DISPONIBLE",
    imagen: "img/88.jpeg",
    descripcion:
      "Calsetas deportivas de caña media en blanco con puño acanalado y logo Dfyne en verde. Suaves, transpirables y de ajuste cómodo."
  },
  {
    id: 89,
    nombre: "Dfyne Calsetas Deportivas",
    categoria: "CALSETAS",
    color: "Blanco / Logo Rosa",
    colorHex: "#f8eef2",
    precio: 14.0,
    tallas: ["UNITALLA"],
    unitalla: true,
    etiqueta: "DISPONIBLE",
    imagen: "img/89.jpeg",
    descripcion:
      "Calsetas deportivas de caña media en blanco con detalle de logo en rosa. Ideales para gimnasio, caminatas o uso diario."
  },
  {
    id: 90,
    nombre: "Dfyne Calsetas Deportivas",
    categoria: "CALSETAS",
    color: "Blanco / Rayas Azules",
    colorHex: "#1b76d1",
    precio: 14.0,
    tallas: ["UNITALLA"],
    unitalla: true,
    etiqueta: "DISPONIBLE",
    imagen: "img/90.jpeg",
    descripcion:
      "Calsetas deportivas blancas con franjas azules en el puño acanalado y logo Dfyne. Buen soporte y ajuste antideslizante."
  },
  {
    id: 91,
    nombre: "Dfyne Calsetas Deportivas",
    categoria: "CALSETAS",
    color: "Blanco / Rayas Negras",
    colorHex: "#1f2328",
    precio: 14.0,
    tallas: ["UNITALLA"],
    unitalla: true,
    etiqueta: "DISPONIBLE",
    imagen: "img/91.jpeg",
    descripcion:
      "Calsetas deportivas blancas con franjas negras en el puño y tejido elástico de alta durabilidad. Clásicas y fáciles de combinar."
  },
  {
    id: 92,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Rojo Intenso",
    colorHex: "#b81d34",
    precio: 34.0,
    tallas: ["S", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/92.jpeg",
    descripcion:
      "Conjunto deportivo en rojo intenso con bra fruncido y short de pretina ancha acanalada. Ajuste firme y favorecedor."
  },
  {
    id: 93,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Celeste Eléctrico",
    colorHex: "#169be0",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/93.jpeg",
    descripcion:
      "Conjunto deportivo en celeste eléctrico con camiseta manga corta y short de cintura alta acanalada. Fresco y elástico."
  },
  {
    id: 94,
    nombre: "Dfyne Camisa + Short Set",
    categoria: "CONJUNTOS",
    color: "Celeste Pastel",
    colorHex: "#b6cae8",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/94.jpeg",
    descripcion:
      "Conjunto deportivo en celeste pastel con camiseta manga corta y short de pretina ancha. Suave, ligero y versátil."
  },
  {
    id: 95,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Berenjena",
    colorHex: "#432833",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/95.jpeg",
    descripcion:
      "Conjunto deportivo en tono berenjena con top de tirante ajustable y short de cintura alta con pretina ancha acanalada."
  },
  {
    id: 96,
    nombre: "Dfyne Enterizo Manga Larga",
    categoria: "ENTERIZOS",
    color: "Vino / Guinda",
    colorHex: "#6e132b",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/96.jpeg",
    descripcion:
      "Enterizo deportivo de manga larga en tono vino con tejido acanalado y ajuste moldeador. Ideal para entrenar con soporte."
  },
  {
    id: 97,
    nombre: "Dfyne Enterizo Manga Larga",
    categoria: "ENTERIZOS",
    color: "Gris Topo",
    colorHex: "#7b757a",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/97.jpeg",
    descripcion:
      "Enterizo deportivo de manga larga en gris topo con tejido acanalado y ajuste moldeador. Ideal para entrenamientos con soporte."
  },
  {
    id: 98,
    nombre: "Dfyne Enterizo Manga Larga",
    categoria: "ENTERIZOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/98.jpeg",
    descripcion:
      "Enterizo deportivo de manga larga en azul eléctrico con detalle acanalado y compresión firme. Cómodo y estilizado."
  },
  {
    id: 99,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 37.0,
    tallas: ["XS", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/99.jpeg",
    descripcion:
      "Conjunto deportivo negro de top de tirante ajustable y short de cintura alta con pretina ancha acanalada."
  },
  {
    id: 100,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Verde Oliva",
    colorHex: "#7c8a5e",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/100.jpeg",
    descripcion:
      "Conjunto deportivo en verde oliva con top de tirante ajustable y short moldeador de pretina acanalada."
  },
  {
    id: 101,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 37.0,
    tallas: ["XS", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/101.jpeg",
    descripcion:
      "Conjunto deportivo en azul eléctrico con top halter de tirante ajustable y short de cintura alta. Firme y elástico."
  },
  {
    id: 102,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/102.jpeg",
    descripcion:
      "Conjunto deportivo negro de top de buen soporte y short de pretina ancha acanalada. Clásico para fuerza o cardio."
  },
  {
    id: 103,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Marino",
    colorHex: "#24314a",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/103.jpeg",
    descripcion:
      "Conjunto deportivo en azul marino con top de tirante ajustable y short de cintura alta acanalada. Muy cómodo."
  },
  {
    id: 104,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/104.jpeg",
    descripcion:
      "Conjunto deportivo negro de bra con tirantes finos y short de cintura alta con pretina ancha acanalada. Ajuste firme y versátil."
  },
  {
    id: 105,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/105.jpeg",
    descripcion:
      "Conjunto deportivo en tono vino con bra de tirantes finos y short moldeador de pretina acanalada. Cómodo para fuerza o cardio."
  },
  {
    id: 106,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/106.jpeg",
    descripcion:
      "Conjunto deportivo en azul eléctrico de bra con tirantes delgados y short de cintura alta. Tejido elástico y de buen soporte."
  },
  {
    id: 107,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Pastel",
    colorHex: "#ebb1c8",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/107.jpeg",
    descripcion:
      "Conjunto deportivo en rosa pastel con bra de tirantes finos y short de pretina ancha acanalada. Ligero, suave y favorecedor."
  },
  {
    id: 108,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Blanco",
    colorHex: "#f2f3f5",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/108.jpeg",
    descripcion:
      "Conjunto deportivo blanco de bra con tirantes delgados y short de cintura alta. Limpio, anatómico y fácil de combinar."
  },
  {
    id: 109,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Crema / Butter",
    colorHex: "#efe4b5",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/109.jpeg",
    descripcion:
      "Conjunto deportivo en crema butter con bra de tirantes finos y short de pretina acanalada. Ajuste suave y muy cómodo."
  },
  {
    id: 110,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Coral",
    colorHex: "#e17464",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/110.jpeg",
    descripcion:
      "Conjunto deportivo en tono coral con bra de tirantes delgados y short moldeador de cintura alta. Ideal para entrenar."
  },
  {
    id: 111,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Amarillo Mostaza",
    colorHex: "#e8be63",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/111.jpeg",
    descripcion:
      "Conjunto deportivo en amarillo mostaza suave con bra de tirantes finos y short de pretina ancha. Elástico y respirable."
  },
  {
    id: 112,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Verde Menta",
    colorHex: "#9bc99b",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/112.jpeg",
    descripcion:
      "Conjunto deportivo en verde menta con bra de tirantes delgados y short de cintura alta acanalada. Fresco y anatómico."
  },
  {
    id: 113,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Celeste Claro",
    colorHex: "#a7c8eb",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/113.jpeg",
    descripcion:
      "Conjunto deportivo en celeste claro con bra halter de buen soporte y short de pretina ancha. Cómodo para gimnasio o día a día."
  },
  {
    id: 114,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L", "XL"],
    etiqueta: "DISPONIBLE",
    imagen: "img/114.jpeg",
    descripcion:
      "Short deportivo negro de cintura alta con pretina ancha acanalada y logo lateral. Ajuste moldeador, elástico y cómodo para entrenar."
  },
  {
    id: 115,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Rosa Bebé",
    colorHex: "#f2c6da",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L", "XL"],
    etiqueta: "DISPONIBLE",
    imagen: "img/115.jpeg",
    descripcion:
      "Short deportivo en rosa bebé de tiro alto con pretina ancha y ajuste suave. Ligero, elástico y favorecedor para gimnasio o cardio."
  },
  {
    id: 116,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Celeste Eléctrico",
    colorHex: "#169be0",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L", "XL"],
    etiqueta: "DISPONIBLE",
    imagen: "img/116.jpeg",
    descripcion:
      "Short deportivo en celeste eléctrico con cintura alta acanalada y logo Dfyne. Compresión cómoda y gran libertad de movimiento."
  },
  {
    id: 117,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Celeste Claro",
    colorHex: "#a7c8eb",
    precio: 19.0,
    tallas: ["XS", "S"],
    etiqueta: "DISPONIBLE",
    imagen: "img/117.jpeg",
    descripcion:
      "Short deportivo en celeste claro con pretina ancha moldeadora y tejido elástico. Fresco, suave y versátil."
  },
  {
    id: 120,
    nombre: "Dfyne Top Halter Fruncido",
    categoria: "TOPS",
    color: "Rosa Pastel",
    colorHex: "#ebb1c8",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/118.jpeg",
    descripcion:
      "Top deportivo halter en rosa pastel con frunce central y tirantes finos. Buen soporte, ajuste anatómico y muy cómodo."
  },
  {
    id: 121,
    nombre: "Dfyne Top Halter Fruncido",
    categoria: "TOPS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 19.0,
    tallas: ["M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/119.jpeg",
    descripcion:
      "Top deportivo halter en azul eléctrico con detalle fruncido al frente y tirantes delgados. Tejido firme y elástico para entrenar."
  },
  {
    id: 122,
    nombre: "Dfyne Leggings Flare",
    categoria: "LEGGINGS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 33.0,
    tallas: ["S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/120.jpeg",
    descripcion:
      "Leggings deportivos corte flare en tono vino con cintura alta acanalada. Silueta estilizada, elástica y muy cómoda para entrenar o uso diario."
  },
  {
    id: 123,
    nombre: "Dfyne Leggings Flare",
    categoria: "LEGGINGS",
    color: "Gris Grafito",
    colorHex: "#55575a",
    precio: 33.0,
    tallas: ["S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/121.jpeg",
    descripcion:
      "Leggings deportivos corte flare en gris grafito con pretina ancha acanalada. Ajuste moldeador en cadera y caída amplia en la bota."
  },
  {
    id: 124,
    nombre: "Dfyne Leggings Flare",
    categoria: "LEGGINGS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 33.0,
    tallas: ["S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/122.jpeg",
    descripcion:
      "Leggings deportivos corte flare en color negro con cintura alta y logo lateral. Clásicos, versátiles y de excelente caída."
  },
  {
    id: 125,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 19.0,
    tallas: ["M"],
    etiqueta: "DISPONIBLE",
    imagen: "img/123.jpeg",
    descripcion:
      "Short deportivo en tono vino con cintura alta acanalada y ajuste firme. Ideal para fuerza, cardio o rutinas diarias."
  },
  {
    id: 126,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/124.jpeg",
    descripcion:
      "Conjunto deportivo negro de top de tirantes finos con logo frontal y short de cintura alta. Ajuste moldeador, elástico y cómodo para entrenar."
  },
  {
    id: 127,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Gris Grafito",
    colorHex: "#55575a",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/125.jpeg",
    descripcion:
      "Short deportivo en gris grafito de cintura alta con pretina ancha acanalada y logo lateral. Tejido firme y elástico para fuerza o cardio."
  },
  {
    id: 128,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/126.jpeg",
    descripcion:
      "Conjunto deportivo en tono vino de top de tirantes finos y short de tiro alto. Suave, firme y favorecedor para tus rutinas."
  },
  {
    id: 129,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 19.0,
    tallas: ["L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/127.jpeg",
    descripcion:
      "Short deportivo en azul eléctrico con pretina ancha moldeadora y logo lateral. Compresión cómoda y gran libertad de movimiento."
  },
  {
    id: 130,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Pastel",
    colorHex: "#ebb1c8",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/128.jpeg",
    descripcion:
      "Conjunto deportivo en rosa pastel con top de tirantes delgados y short de cintura alta. Ligero, elástico y muy cómodo."
  },
  {
    id: 131,
    nombre: "Dfyne Manga Larga + Short Set",
    categoria: "CONJUNTOS",
    color: "Rojo Oscuro",
    colorHex: "#8c1f28",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/129.jpeg",
    descripcion:
      "Conjunto deportivo en rojo oscuro de camiseta manga larga con abertura para pulgar y short de tiro alto. Ajuste firme y estilizado."
  },
  {
    id: 132,
    nombre: "Dfyne Manga Larga + Short Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/130.jpeg",
    descripcion:
      "Conjunto deportivo en café chocolate con top manga larga ajustado y short de cintura alta. Ideal para entrenamientos de fuerza o cardio."
  },
  {
    id: 133,
    nombre: "Dfyne Manga Larga + Short Set",
    categoria: "CONJUNTOS",
    color: "Blanco",
    colorHex: "#f2f3f5",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/131.jpeg",
    descripcion:
      "Conjunto deportivo blanco de manga larga con abertura para el pulgar y short de tiro alto. Limpio, elástico y anatómico."
  },
  {
    id: 134,
    nombre: "Dfyne Dynamic Flare | V-Back",
    categoria: "LEGGINGS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 33.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/133.jpeg",
    imagenes: ["img/133.jpeg", "img/132.jpeg"],
    descripcion:
      "Leggings flare deportivos en tono vino con pretina V-Back moldeadora y caída amplia. Ajuste firme, elástico y muy favorecedor."
  },
  {
    id: 135,
    nombre: "Dfyne Dynamic Flare | V-Back",
    categoria: "LEGGINGS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 33.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/134.jpeg",
    descripcion:
      "Leggings flare deportivos en café chocolate con corte V-Back en la cintura y logo lateral. Ideales para fuerza o uso diario."
  },
  {
    id: 136,
    nombre: "Dfyne Dynamic Flare | V-Back",
    categoria: "LEGGINGS",
    color: "Celeste Claro",
    colorHex: "#a7c8eb",
    precio: 33.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/135.jpeg",
    descripcion:
      "Leggings flare en celeste claro con cintura V-Back anatómica y tejido suave de compresión cómoda."
  },
  {
    id: 137,
    nombre: "Dfyne Dynamic Flare | V-Back",
    categoria: "LEGGINGS",
    color: "Gris Grafito",
    colorHex: "#55575a",
    precio: 33.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/136.jpeg",
    descripcion:
      "Leggings flare en gris grafito con pretina V-Back moldeadora y silueta estilizada de pierna acampanada."
  },
  {
    id: 138,
    nombre: "Dfyne Dynamic Flare | V-Back",
    categoria: "LEGGINGS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 33.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/137.jpeg",
    descripcion:
      "Leggings flare negros con cintura V-Back, ajuste firme y caída fluida. Clásicos para entrenar o combinar."
  },
  {
    id: 139,
    nombre: "Dfyne Short V-Back",
    categoria: "SHORTS",
    color: "Celeste Claro",
    colorHex: "#a7c8eb",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/138.jpeg",
    descripcion:
      "Short deportivo en celeste claro con pretina V-Back moldeadora y tejido elástico de buen soporte."
  },
  {
    id: 140,
    nombre: "Dfyne Short V-Back",
    categoria: "SHORTS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/139.jpeg",
    descripcion:
      "Short deportivo en tono vino con cintura V-Back y ajuste anatómico. Cómodo para gimnasio o cardio."
  },
  {
    id: 141,
    nombre: "Dfyne Short V-Back",
    categoria: "SHORTS",
    color: "Gris Grafito",
    colorHex: "#55575a",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/140.jpeg",
    descripcion:
      "Short deportivo en gris grafito con pretina V-Back y compresión firme. Versátil y resistente."
  },
  {
    id: 142,
    nombre: "Dfyne Short V-Back",
    categoria: "SHORTS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/142.jpeg",
    descripcion:
      "Short deportivo en café chocolate con cintura V-Back y acabado suave. Ideal para entrenamientos de pierna."
  },
  {
    id: 143,
    nombre: "Dfyne Short V-Back",
    categoria: "SHORTS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/143.jpeg",
    descripcion:
      "Short deportivo negro con pretina V-Back moldeadora y logo lateral. Ajuste firme, elástico y cómodo para entrenamientos."
  },
  {
    id: 144,
    nombre: "Dfyne Top Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Celeste Claro",
    colorHex: "#a7c8eb",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/145.jpeg",
    imagenes: ["img/145.jpeg", "img/144.jpeg"],
    descripcion:
      "Top deportivo halter en celeste claro con cuello cruzado y espalda descubierta con logo Dfyne. Ajuste suave y anatómico."
  },
  {
    id: 145,
    nombre: "Dfyne Top Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Blanco",
    colorHex: "#f2f3f5",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/146.jpeg",
    imagenes: ["img/146.jpeg", "img/150.jpeg"],
    descripcion:
      "Top deportivo halter blanco con cuello cruzado y espalda abierta. Limpio, elástico y fácil de combinar para gimnasio o día a día."
  },
  {
    id: 146,
    nombre: "Dfyne Top Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Gris Grafito",
    colorHex: "#55575a",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/147.jpeg",
    descripcion:
      "Top deportivo halter en gris grafito con cuello cruzado y ajuste moldeador. Ideal para entrenamientos con libertad de movimiento."
  },
  {
    id: 147,
    nombre: "Dfyne Top Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/148.jpeg",
    descripcion:
      "Top deportivo halter en café chocolate con cuello cruzado y tejido firme. Cómodo y favorecedor para fuerza o cardio."
  },
  {
    id: 148,
    nombre: "Dfyne Top Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/149.jpeg",
    descripcion:
      "Top deportivo halter negro con cuello cruzado y logo lateral. Clásico, elástico y versátil para cualquier rutina."
  },
  {
    id: 149,
    nombre: "Dfyne Top Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/151.jpeg",
    descripcion:
      "Top deportivo halter en tono vino con cuello cruzado y ajuste anatómico. Suave, firme y muy cómodo."
  },
  {
    id: 150,
    nombre: "Dfyne Bra Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Blanco",
    colorHex: "#f2f3f5",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/152.jpeg",
    descripcion:
      "Bra deportivo halter blanco con cuello cruzado y logo inferior. Ajuste firme, ligero y cómodo para entrenamientos."
  },
  {
    id: 151,
    nombre: "Dfyne Bra Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/154.jpeg",
    imagenes: ["img/154.jpeg", "img/153.jpeg"],
    descripcion:
      "Bra deportivo halter en tono vino con cuello cruzado y espalda abierta con tira fina. Soporte cómodo y silueta estilizada."
  },
  {
    id: 152,
    nombre: "Dfyne Bra Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Celeste Claro",
    colorHex: "#a7c8eb",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/155.jpeg",
    imagenes: ["img/155.jpeg", "img/156.jpeg"],
    descripcion:
      "Bra deportivo halter en celeste claro con cuello cruzado y espalda descubierta. Tejido suave y elástico para gimnasio o pilates."
  },
  {
    id: 153,
    nombre: "Dfyne Bra Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/157.jpeg",
    imagenes: ["img/157.jpeg", "img/158.jpeg"],
    descripcion:
      "Bra deportivo halter negro con cuello cruzado, logo lateral y espalda abierta. Clásico, firme y muy versátil."
  },
  {
    id: 154,
    nombre: "Dfyne Bra Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Gris Grafito",
    colorHex: "#55575a",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/159.jpeg",
    descripcion:
      "Bra deportivo halter en gris grafito con cuello cruzado y ajuste anatómico. Ideal para fuerza o cardio."
  },
  {
    id: 155,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Verde Oliva",
    colorHex: "#7c8a5e",
    precio: 37.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/160.jpeg",
    descripcion:
      "Conjunto deportivo en verde oliva con top cruzado al frente y short de cintura alta. Ajuste firme, elástico y favorecedor."
  },
  {
    id: 156,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/161.jpeg",
    descripcion:
      "Conjunto deportivo en café chocolate con top escote cruzado y tirantes finos más short de tiro alto. Cómodo para fuerza o cardio."
  },
  {
    id: 157,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/162.jpeg",
    descripcion:
      "Conjunto deportivo en tono vino con top cruzado al frente y short moldeador. Tejido suave, elástico y de buen soporte."
  },
  {
    id: 158,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Chicle",
    colorHex: "#e38bc2",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/164.jpeg",
    descripcion:
      "Conjunto deportivo en rosa chicle con top de tirantes delgados y short de cintura alta. Ligero, anatómico y muy cómodo."
  },
  {
    id: 159,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 37.0,
    tallas: ["XS", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/165.jpeg",
    descripcion:
      "Conjunto deportivo en azul eléctrico con top cruzado y short de pretina alta. Compresión cómoda para entrenamientos intensos."
  },
  {
    id: 160,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/188.jpeg",
    descripcion:
      "Conjunto deportivo negro con bra escote V y tirantes finos más short moldeador. Clásico, firme y versátil."
  },
  {
    id: 161,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Rosa Chicle",
    colorHex: "#e38bc2",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/166.jpeg",
    descripcion:
      "Conjunto deportivo en rosa chicle con bra de detalle cruzado al frente y short de pretina ancha. Muy favorecedor."
  },
  {
    id: 162,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/167.jpeg",
    descripcion:
      "Conjunto deportivo negro con bra cruzado y short de cintura envolvente con logo lateral. Ajuste seguro y elástico."
  },
  {
    id: 163,
    nombre: "Dfyne Top + Short Set",
    categoria: "CONJUNTOS",
    color: "Gris Topo",
    colorHex: "#7b757a",
    precio: 37.0,
    tallas: ["XS", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/168.jpeg",
    descripcion:
      "Conjunto deportivo con top cruzado y short de cintura envolvente. Ajuste cómodo y firme para gimnasio o uso diario."
  },
  {
    id: 164,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/169.jpeg",
    descripcion:
      "Conjunto deportivo en café chocolate con bra cruzado al frente y short de cintura alta. Ajuste firme, elástico y muy cómodo."
  },
  {
    id: 165,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Gris Pizarra",
    colorHex: "#4a535e",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/170.jpeg",
    descripcion:
      "Conjunto deportivo en gris pizarra con bra cruzado y short de pretina envolvente con logo lateral. Ideal para fuerza o cardio."
  },
  {
    id: 166,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 37.0,
    tallas: ["XS"],
    etiqueta: "DISPONIBLE",
    imagen: "img/171.jpeg",
    descripcion:
      "Conjunto deportivo en azul eléctrico con bra cruzado y short de cintura envolvente. Compresión cómoda y gran elasticidad."
  },
  {
    id: 167,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Verde Oliva",
    colorHex: "#7c8a5e",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/172.jpeg",
    descripcion:
      "Conjunto deportivo en verde oliva con bra de detalle cruzado al frente y short moldeador. Suave, firme y favorecedor."
  },
  {
    id: 168,
    nombre: "Dfyne Bra + Short Set",
    categoria: "CONJUNTOS",
    color: "Azul Marino",
    colorHex: "#24314a",
    precio: 37.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/173.jpeg",
    descripcion:
      "Conjunto deportivo en azul marino con bra cruzado y short de pretina envolvente con logo lateral. Ajuste seguro para entrenar."
  },
  {
    id: 169,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Gris Topo",
    colorHex: "#7b757a",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/174.jpeg",
    descripcion:
      "Short deportivo en gris topo con pretina envolvente y logo lateral. Tejido firme, elástico y cómodo para tus rutinas."
  },
  {
    id: 170,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Verde Oliva",
    colorHex: "#7c8a5e",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/175.jpeg",
    descripcion:
      "Short deportivo en verde oliva de tiro alto con pretina envolvente. Ajuste moldeador ideal para pierna o gimnasio."
  },
  {
    id: 171,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Gris Pizarra",
    colorHex: "#4a535e",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/176.jpeg",
    descripcion:
      "Short deportivo en gris pizarra con pretina ancha envolvente y compresión cómoda. Muy versátil para entrenar."
  },
  {
    id: 172,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Rosa Chicle",
    colorHex: "#e38bc2",
    precio: 19.0,
    tallas: ["XS", "S", "M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/177.jpeg",
    descripcion:
      "Short deportivo en rosa chicle de cintura alta envolvente. Ligero, suave y favorecedor para fuerza o cardio."
  },
  {
    id: 173,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 19.0,
    tallas: ["M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/179.jpeg",
    descripcion:
      "Short deportivo negro de cintura alta envolvente con logo lateral. Ajuste firme, elástico y cómodo para entrenar."
  },
  {
    id: 174,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Azul Eléctrico",
    colorHex: "#1b5cff",
    precio: 19.0,
    tallas: ["M", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/180.jpeg",
    descripcion:
      "Short deportivo en azul eléctrico con pretina ancha envolvente y logo lateral. Compresión cómoda para fuerza o cardio."
  },
  {
    id: 175,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/181.jpeg",
    descripcion:
      "Short deportivo en tono vino con cintura alta envolvente y tejido elástico. Ideal para rutinas de pierna o gimnasio."
  },
  {
    id: 176,
    nombre: "Dfyne Short Deportivo",
    categoria: "SHORTS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 19.0,
    tallas: ["XS", "L"],
    etiqueta: "DISPONIBLE",
    imagen: "img/182.jpeg",
    descripcion:
      "Short deportivo negro con pretina moldeadora y logo lateral. Clásico, firme y versátil para el día a día."
  },
  {
    id: 177,
    nombre: "Dfyne Enterizo Deportivo Espalda Abierta",
    categoria: "CONJUNTOS",
    color: "Rojo Oscuro",
    colorHex: "#8c1f28",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/184.jpeg",
    imagenes: ["img/184.jpeg", "img/183.jpeg"],
    descripcion:
      "Enterizo deportivo en rojo oscuro de una pieza con escote frontal y espalda descubierta con broche superior. Ajuste anatómico y estilizado."
  },
  {
    id: 178,
    nombre: "Dfyne Enterizo Deportivo Espalda Abierta",
    categoria: "CONJUNTOS",
    color: "Blanco",
    colorHex: "#f2f3f5",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/185.jpeg",
    descripcion:
      "Enterizo deportivo blanco con espalda abierta, tirantes finos y ajuste moldeador. Ideal para entrenar o sesiones de estudio."
  },
  {
    id: 179,
    nombre: "Dfyne Enterizo Deportivo Espalda Abierta",
    categoria: "CONJUNTOS",
    color: "Negro",
    colorHex: "#1c1d20",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/186.jpeg",
    descripcion:
      "Enterizo deportivo negro de una pieza con espalda descubierta y detalle de logo en la cintura. Firme, elástico y favorecedor."
  },
  {
    id: 180,
    nombre: "Dfyne Enterizo Deportivo Espalda Abierta",
    categoria: "CONJUNTOS",
    color: "Verde Oliva",
    colorHex: "#7c8a5e",
    precio: 39.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/187.jpeg",
    descripcion:
      "Enterizo deportivo en verde oliva con espalda abierta y tirantes cruzados superiores. Cómodo, anatómico y con gran sujeción."
  },
  {
    id: 181,
    nombre: "Dfyne Bra Halter Espalda Descubierta",
    categoria: "TOPS",
    color: "Café Chocolate",
    colorHex: "#44282b",
    precio: 19.0,
    tallas: [],
    etiqueta: "BAJO PEDIDO",
    imagen: "img/141.jpeg",
    descripcion:
      "Bra deportivo halter en café chocolate con cuello cruzado y espalda abierta con tira fina. Ajuste firme y suave."
  },
  {
    id: 182,
    nombre: "Dfyne Enterizo Deportivo Manga Corta",
    categoria: "CONJUNTOS",
    color: "Vino / Guinda",
    colorHex: "#6f2539",
    precio: 39.0,
    tallas: ["S", "M"],
    etiqueta: "DISPONIBLE",
    imagen: "img/190.jpeg",
    descripcion:
      "Enterizo deportivo de una pieza en tono vino con manga corta, tejido acanalado moldeador y logo Dfyne en la espalda. Ajuste firme, elástico y cómodo para entrenar."
  },
  
];