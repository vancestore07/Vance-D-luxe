/* ============================================================
   CATÁLOGO — Vance D'Luxe
   Para agregar un perfume, copia un bloque y cambia los datos.
   PRECIOS: reemplaza null por el valor en pesos. Ej: d3: 25000
   (mientras sea null, la página muestra "Precio por definir")
   ============================================================ */
window.VANCE_PRODUCTS = [
  {
    id: "odyssey-mandarin-sky",
    brand: "Armaf",
    name: "Odyssey Mandarin Sky",
    concentration: "Eau de Parfum",
    badge: "Edición limitada",
    image: "assets/img/products/odyssey-mandarin-sky.jpg",
    tags: ["fresco", "limitada"],
    family: "Cítrico",
    description: "Edición limitada con funda turquesa y tapa naranja. Una explosión luminosa de mandarina, juvenil y alegre, pensada para días de sol.",
    notes: ["Mandarina", "Cítricos", "Almizcle"],
    fullSize: "100 ml",
    prices: { d3: null, d5: null, d10: null, full: null }
  },
  {
    id: "hawas-ice",
    brand: "Rasasi",
    name: "Hawas Ice For Him",
    concentration: "Eau de Parfum",
    badge: "",
    image: "assets/img/products/hawas-ice.jpg",
    tags: ["fresco"],
    family: "Acuático · Fresco",
    description: "La versión helada del icónico Hawas: acuática, cítrica y refrescante, con una frescura que se siente desde el primer rocío.",
    notes: ["Cítricos", "Notas marinas", "Menta", "Ámbar"],
    fullSize: "100 ml",
    prices: { d3: null, d5: null, d10: null, full: null }
  },
  {
    id: "afnan-9pm",
    brand: "Afnan",
    name: "9 PM",
    concentration: "Eau de Parfum",
    badge: "",
    image: "assets/img/products/afnan-9pm.jpg",
    tags: ["dulce"],
    family: "Dulce · Ámbar vainilla",
    description: "Dulce, cálido y nocturno. Un favorito para salir de noche, con vainilla y ámbar que dejan una estela inconfundible.",
    notes: ["Manzana", "Canela", "Vainilla", "Ámbar"],
    fullSize: "100 ml",
    prices: { d3: null, d5: null, d10: null, full: null }
  },
  {
    id: "asad-bourbon",
    brand: "Lattafa",
    name: "Asad Bourbon",
    concentration: "Eau de Parfum",
    badge: "",
    image: "assets/img/products/asad-bourbon.jpg",
    tags: ["amaderado", "dulce"],
    family: "Amaderado · Especiado",
    description: "Cálido, especiado y envolvente, con carácter de bourbon sobre una base de vainilla y maderas. Elegante y con mucha presencia.",
    notes: ["Bourbon", "Especias", "Vainilla", "Maderas"],
    fullSize: "100 ml",
    prices: { d3: null, d5: null, d10: null, full: null }
  }
];
