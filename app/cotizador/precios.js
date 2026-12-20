// ============================================================
//  TARIFARIO OPEN WEB — 28 sectores comerciales, agrupados por categoría.
//  Para cambiar un precio, edita el número (sin "S/" ni comas).
// ============================================================

// ------------------------------------------------------------
//  MÉTODOS DE PAGO
// ------------------------------------------------------------
export const PAGOS = {
  yape: {
    numero: "902549823",
    titular: "", // nombre que aparece al yapear (opcional), ej.: "Mariana P."
    qr: "", // imagen del QR en /public, ej.: "/pagos/yape-qr.png" (opcional)
  },
  plin: {
    numero: "902549823",
    titular: "",
    qr: "",
  },
  tarjeta: {
    // Link de pago de tu pasarela (Mercado Pago, Culqi o Izipay).
    // Mientras esté vacío, el botón pide el link de pago por WhatsApp.
    enlace: "",
  },
};

export const WHATSAPP_NUMERO = "51902549823";

// "modelo" es el ejemplo de diseño (en /ejemplos) que se muestra con el botón "Ver modelo".
export const CATEGORIAS = [
  {
    nombre: "Comercio y ventas",
    sectores: [
      { n: 5, nombre: "Comercio y tiendas", precio: 1490, modelo: "lua-moda" },
      { n: 14, nombre: "Moda y confecciones", precio: 1490, modelo: "lua-moda" },
      { n: 28, nombre: "Distribuidoras y mayoristas", precio: 1490, modelo: "huerta-andina" },
      { n: 1, nombre: "Restaurantes y gastronomía", precio: 790, modelo: "sabor-criollo" },
    ],
  },
  {
    nombre: "Salud, belleza y bienestar",
    sectores: [
      { n: 4, nombre: "Salud y bienestar", precio: 1190, modelo: "sonrie-dental" },
      { n: 13, nombre: "Deportes y gimnasios", precio: 890, modelo: "estudio-brillo" },
      { n: 2, nombre: "Belleza y estética", precio: 750, modelo: "estudio-brillo" },
      { n: 12, nombre: "Veterinarias y mascotas", precio: 790, modelo: "huellitas-vet" },
    ],
  },
  {
    nombre: "Servicios profesionales",
    sectores: [
      { n: 7, nombre: "Empresas y servicios profesionales", precio: 990, modelo: "rivera-asociados" },
      { n: 16, nombre: "Servicios jurídicos y abogados", precio: 1190, modelo: "rivera-asociados" },
      { n: 17, nombre: "Contabilidad y asesoría financiera", precio: 990, modelo: "rivera-asociados" },
      { n: 18, nombre: "Seguros y servicios financieros", precio: 1490, modelo: "rivera-asociados" },
      { n: 25, nombre: "Recursos humanos y selección", precio: 1190, modelo: "rivera-asociados" },
      { n: 24, nombre: "Tecnología y telecomunicaciones", precio: 1490, modelo: "rivera-asociados" },
    ],
  },
  {
    nombre: "Construcción, industria y agro",
    sectores: [
      { n: 3, nombre: "Inmobiliarias y construcción", precio: 1490, modelo: "altura-inmobiliaria" },
      { n: 19, nombre: "Arquitectura y diseño de interiores", precio: 1290, modelo: "rivera-asociados" },
      { n: 21, nombre: "Ferreterías y materiales de construcción", precio: 1290, modelo: "huerta-andina" },
      { n: 20, nombre: "Industria y manufactura", precio: 1790, modelo: "rivera-asociados" },
      { n: 11, nombre: "Agricultura y agroindustria", precio: 1490, modelo: "huerta-andina" },
    ],
  },
  {
    nombre: "Turismo, eventos y entretenimiento",
    sectores: [
      { n: 6, nombre: "Turismo y hotelería", precio: 1390, modelo: "vuela-tours" },
      { n: 15, nombre: "Fotografía y eventos", precio: 790, modelo: "vuela-tours" },
      { n: 23, nombre: "Eventos y entretenimiento", precio: 990, modelo: "vuela-tours" },
    ],
  },
  {
    nombre: "Educación y organizaciones",
    sectores: [
      { n: 8, nombre: "Educación y capacitación", precio: 1790, modelo: "rivera-asociados" },
      { n: 22, nombre: "ONG y fundaciones", precio: 990, modelo: "rivera-asociados" },
    ],
  },
  {
    nombre: "Transporte y servicios técnicos",
    sectores: [
      { n: 10, nombre: "Transporte y logística", precio: 1290, modelo: "rivera-asociados" },
      { n: 9, nombre: "Automotriz y talleres mecánicos", precio: 990, modelo: "estudio-brillo" },
      { n: 26, nombre: "Limpieza y mantenimiento", precio: 790, modelo: "estudio-brillo" },
      { n: 27, nombre: "Seguridad privada", precio: 1290, modelo: "rivera-asociados" },
    ],
  },
];
