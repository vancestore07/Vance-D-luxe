/* ============================================================
   CONFIGURACIÓN GENERAL — Vance D'Luxe
   Aquí se cambian los datos que aún están "en proceso".
   ============================================================ */
window.VANCE_CONFIG = {
  brandName: "Vance D'Luxe Fragrance House",

  // Moneda para mostrar los precios
  currency: "COP",

  // CONTACTO (por ahora vacío a propósito).
  // Cuando esté listo, escribe el número con indicativo y sin signos.
  // Ejemplo de formato: "57XXXXXXXXXX"
  // Si queda vacío, el botón "Finalizar pedido" muestra un aviso "Muy pronto".
  whatsappNumber: "",

  // Formatos en los que se vende cada perfume.
  // El 'id' debe coincidir con las llaves de 'prices' en products.js
  sizes: [
    { id: "d3",   label: "Decant 3 ml",     short: "3 ml",  hint: "Ideal para probar" },
    { id: "d5",   label: "Decant 5 ml",     short: "5 ml",  hint: "Para varios días" },
    { id: "d10",  label: "Decant 10 ml",    short: "10 ml", hint: "Semanas de uso" },
    { id: "full", label: "Frasco completo", short: "Frasco", hint: "Original" }
  ],

  // Categorías del menú superior (filtran por las 'tags' de cada perfume)
  categories: [
    { id: "todos",     label: "Todos" },
    { id: "fresco",    label: "Frescos" },
    { id: "dulce",     label: "Dulces" },
    { id: "amaderado", label: "Amaderados" },
    { id: "limitada",  label: "Edición limitada" }
  ]
};
