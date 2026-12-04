/* ============================================================
   CONFIGURACIÓN GENERAL — Vance D'Luxe
   Aquí se cambian los datos que aún están "en proceso".
   ============================================================ */
window.VANCE_CONFIG = {
  brandName: "Vance D'Luxe Fragrance House",

  // Moneda para mostrar los precios
  currency: "COP",

  // REDES SOCIALES (solo el usuario, sin @ ni enlace).
  // Si un campo queda vacío, ese icono no se muestra en la página.
  social: {
    instagram: "vance_parfums",
    tiktok: ""            // ← escribe aquí el usuario de TikTok cuando lo tengas
  },

  // CONTACTO (por ahora vacío a propósito).
  // Cuando esté listo, escribe el número con indicativo y sin signos.
  // Ejemplo de formato: "57XXXXXXXXXX"
  // Si queda vacío, el botón "Finalizar pedido" muestra un aviso "Muy pronto".
  whatsappNumber: "573135761676",

  // Formatos en los que se vende cada perfume.
  // El 'id' debe coincidir con las llaves de 'prices' en products.js
  // (la información de rocíos/usos es aproximada; cámbiala si quieres)
  sizes: [
    {
      id: "d3", label: "Decant 3 ml", short: "3 ml", hint: "Ideal para probar",
      title: "Decant de 3 ml", tag: "Para probar",
      sprays: "≈ 30 rocíos", uses: "≈ 10 usos", ideal: "Probar en tu piel",
      text: "El tamaño perfecto para conocer un perfume antes de comprometerte con el frasco. Cabe en cualquier bolsillo y te deja ver cómo evoluciona la fragancia durante varios días."
    },
    {
      id: "d5", label: "Decant 5 ml", short: "5 ml", hint: "Para varios días",
      title: "Decant de 5 ml", tag: "El más práctico",
      sprays: "≈ 50 rocíos", uses: "≈ 16 usos", ideal: "Uso de varios días",
      text: "El punto medio entre probar y disfrutar. Tienes perfume de sobra para usarlo en distintos momentos y climas, y te sirve para viajes y escapadas."
    },
    {
      id: "d10", label: "Decant 10 ml", short: "10 ml", hint: "Semanas de uso",
      title: "Decant de 10 ml", tag: "Para enamorarte",
      sprays: "≈ 100 rocíos", uses: "≈ 33 usos", ideal: "Semanas de uso",
      text: "Para cuando ya sabes que te encanta pero todavía no quieres el frasco completo. Te dura semanas y es ideal para tener varias fragancias en rotación."
    },
    {
      id: "full", label: "Frasco completo", short: "Frasco", hint: "Original",
      title: "Frasco completo", tag: "El original",
      sprays: "≈ 1.000 rocíos", uses: "Meses de uso", ideal: "Tu favorito o un regalo",
      text: "El perfume tal como sale de la casa, en su presentación original de 100 ml. La mejor opción para tu fragancia de cabecera o para regalar."
    }
  ],

  // Categorías del menú superior (filtran por las 'tags' de cada perfume)
  categories: [
    { id: "todos",     label: "Todos" },
    { id: "fresco",    label: "Frescos" },
    { id: "dulce",     label: "Dulces" },
    { id: "amaderado", label: "Amaderados" }
  ]
};
