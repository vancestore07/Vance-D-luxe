/* ============================================================
   CATÁLOGO — Vance D'Luxe
   Para agregar un perfume, copia un bloque y cambia los datos.
   PRECIOS: números en pesos, sin puntos. Ej: full: 209000
   (mientras sea null, la página muestra "Precio por definir")
   ============================================================ */
window.VANCE_PRODUCTS = [
  {
    id: "odyssey-mandarin-sky",
    brand: "Armaf",
    name: "Odyssey Mandarin Sky",
    concentration: "Eau de Parfum",
    badge: "",
    image: "assets/img/products/odyssey-mandarin-sky.jpg",
    tags: ["fresco"],
    family: "Cítrico · Gourmand",
    description: "Mandarina y naranja con un toque de azafrán y salvia al abrir, que se vuelve cálido y goloso con caramelo y haba tonka. Funda turquesa y tapa naranja, como un atardecer en botella.",
    notes: ["Mandarina", "Naranja", "Azafrán", "Caramelo", "Haba tonka"],
    fullSize: "100 ml",
    prices: { d3: 11900, d5: 16300, d10: 29000, full: 209000 }
  },
  {
    id: "hawas-ice",
    brand: "Rasasi",
    name: "Hawas Ice For Him",
    concentration: "Eau de Parfum",
    badge: "",
    image: "assets/img/products/hawas-ice.jpg",
    tags: ["fresco"],
    family: "Frutal · Acuático · Fresco",
    description: "La versión helada del icónico Hawas: limón, manzana y bergamota con un hilo de anís al abrir, un corazón de ciruela y flor de azahar, y un fondo de almizcle y ámbar.",
    notes: ["Limón", "Manzana", "Bergamota", "Anís estrellado", "Ciruela", "Flor de azahar"],
    fullSize: "100 ml",
    prices: { d3: 13500, d5: 18600, d10: 33700, full: 244900 }
  },
  {
    id: "afnan-9pm",
    brand: "Afnan",
    name: "9 PM",
    concentration: "Eau de Parfum",
    badge: "",
    image: "assets/img/products/afnan-9pm.jpg",
    tags: ["dulce"],
    family: "Ámbar · Vainilla",
    description: "Dulce, cálido y nocturno. Abre con manzana, canela y lavanda, florece con azahar y termina en vainilla, haba tonka y ámbar. Un favorito para salir de noche.",
    notes: ["Manzana", "Canela", "Lavanda", "Vainilla", "Ámbar"],
    fullSize: "100 ml",
    prices: { d3: 12500, d5: 17400, d10: 30900, full: 229000 }
  },
  {
    id: "asad-bourbon",
    brand: "Lattafa",
    name: "Asad Bourbon",
    concentration: "Eau de Parfum",
    badge: "",
    image: "assets/img/products/asad-bourbon.jpg",
    tags: ["amaderado", "dulce"],
    family: "Gourmand · Especiado",
    description: "Cálido, especiado y goloso: pimienta rosa, lavanda y ciruela al abrir, cacao y nuez moscada en el corazón, y un fondo de vainilla bourbon, ámbar y vetiver.",
    notes: ["Pimienta rosa", "Lavanda", "Cacao", "Vainilla bourbon", "Ámbar"],
    fullSize: "100 ml",
    prices: { d3: 12200, d5: 16900, d10: 29900, full: 220000 }
  }
];
