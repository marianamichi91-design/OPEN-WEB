// ============================================================
//  TARIFARIO OPEN WEB — 28 sectores comerciales, agrupados por categoría.
//  Para cambiar un precio, edita el número (sin "S/" ni comas).
// ============================================================

// Enlace de pago en línea (por ejemplo, un enlace de cobro de GoDaddy).
// Si lo dejas vacío, el botón "Pagar en línea" no aparece.
export const ENLACE_PAGO = "";

export const WHATSAPP_NUMERO = "51902549823";

export const CATEGORIAS = [
  {
    nombre: "Comercio y ventas",
    sectores: [
      { n: 5, nombre: "Comercio y tiendas", precio: 1490 },
      { n: 14, nombre: "Moda y confecciones", precio: 1490 },
      { n: 28, nombre: "Distribuidoras y mayoristas", precio: 1490 },
      { n: 1, nombre: "Restaurantes y gastronomía", precio: 790 },
    ],
  },
  {
    nombre: "Salud, belleza y bienestar",
    sectores: [
      { n: 4, nombre: "Salud y bienestar", precio: 1190 },
      { n: 13, nombre: "Deportes y gimnasios", precio: 890 },
      { n: 2, nombre: "Belleza y estética", precio: 750 },
      { n: 12, nombre: "Veterinarias y mascotas", precio: 790 },
    ],
  },
  {
    nombre: "Servicios profesionales",
    sectores: [
      { n: 7, nombre: "Empresas y servicios profesionales", precio: 990 },
      { n: 16, nombre: "Servicios jurídicos y abogados", precio: 1190 },
      { n: 17, nombre: "Contabilidad y asesoría financiera", precio: 990 },
      { n: 18, nombre: "Seguros y servicios financieros", precio: 1490 },
      { n: 25, nombre: "Recursos humanos y selección", precio: 1190 },
      { n: 24, nombre: "Tecnología y telecomunicaciones", precio: 1490 },
    ],
  },
  {
    nombre: "Construcción, industria y agro",
    sectores: [
      { n: 3, nombre: "Inmobiliarias y construcción", precio: 1490 },
      { n: 19, nombre: "Arquitectura y diseño de interiores", precio: 1290 },
      { n: 21, nombre: "Ferreterías y materiales de construcción", precio: 1290 },
      { n: 20, nombre: "Industria y manufactura", precio: 1790 },
      { n: 11, nombre: "Agricultura y agroindustria", precio: 1490 },
    ],
  },
  {
    nombre: "Turismo, eventos y entretenimiento",
    sectores: [
      { n: 6, nombre: "Turismo y hotelería", precio: 1390 },
      { n: 15, nombre: "Fotografía y eventos", precio: 790 },
      { n: 23, nombre: "Eventos y entretenimiento", precio: 990 },
    ],
  },
  {
    nombre: "Educación y organizaciones",
    sectores: [
      { n: 8, nombre: "Educación y capacitación", precio: 1790 },
      { n: 22, nombre: "ONG y fundaciones", precio: 990 },
    ],
  },
  {
    nombre: "Transporte y servicios técnicos",
    sectores: [
      { n: 10, nombre: "Transporte y logística", precio: 1290 },
      { n: 9, nombre: "Automotriz y talleres mecánicos", precio: 990 },
      { n: 26, nombre: "Limpieza y mantenimiento", precio: 790 },
      { n: 27, nombre: "Seguridad privada", precio: 1290 },
    ],
  },
];
