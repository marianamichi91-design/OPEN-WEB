// ============================================================
//  PALABRAS CLAVE DEL BUSCADOR "Busca tu rubro…"
//  Cada número es el "n" del rubro en precios.js.
//  Agrega aquí las palabras que tus clientes escribirían (sin tildes ni mayúsculas
//  no importa: el buscador las ignora).
// ============================================================

export const PALABRAS_CLAVE = {
  // Comercio y tiendas
  5: [
    "tienda", "tiendas", "bodega", "minimarket", "market", "abarrotes", "comercio", "negocio",
    "venta", "ventas", "vender", "catalogo", "tienda online", "tienda virtual", "ecommerce",
    "e-commerce", "libreria", "bazar", "regalos", "juguetes", "celulares", "accesorios",
    "electrodomesticos", "muebles", "perfumeria", "joyeria", "optica", "farmacia", "botica",
    "floreria", "flores", "licoreria", "licores", "jugueteria", "relojeria", "merceria", "verduleria", "carniceria",
  ],
  // Moda y confecciones
  14: [
    "tienda de ropa", "ropa", "moda", "boutique", "confecciones", "textil", "polos", "zapatos", "zapateria",
    "calzado", "carteras", "bolsos", "lenceria", "ropa de bebe", "uniformes", "costura",
    "sastreria", "gamarra", "vestidos", "accesorios de moda", "bisuteria",
  ],
  // Distribuidoras y mayoristas
  28: [
    "distribuidora", "mayorista", "por mayor", "al por mayor", "importadora", "importaciones",
    "proveedor", "abastecimiento", "almacen", "productos", "venta por mayor",
  ],
  // Restaurantes y gastronomía
  1: [
    "restaurante", "restaurant", "comida", "polleria", "pollos a la brasa", "cevicheria",
    "ceviche", "chifa", "pizzeria", "pizza", "hamburguesas", "cafe", "cafeteria", "panaderia",
    "pasteleria", "tortas", "postres", "heladeria", "bar", "juguería", "jugueria", "menu",
    "comida rapida", "delivery", "cocina", "catering", "food truck", "parrillas", "anticuchos",
    "sangucheria", "dulces", "chocolates",
    "cocinero", "chef", "sushi", "comida vegetariana", "picanteria",
  ],
  // Salud y bienestar
  4: [
    "salud", "clinica", "consultorio", "doctor", "medico", "dentista", "odontologia", "dental",
    "psicologo", "psicologia", "nutricionista", "nutricion", "fisioterapia", "terapia",
    "laboratorio", "optometria", "pediatra", "ginecologo", "enfermeria", "centro medico",
    "bienestar", "yoga", "meditacion", "masajes", "quiropractico",
    "hospital", "policlinico", "posta medica", "obstetra", "podologo", "podologia", "dermatologo", "cardiologo", "traumatologo", "oftalmologo", "cirujano", "ortodoncia", "enfermera", "terapeuta", "medicina",
  ],
  // Deportes y gimnasios
  13: [
    "gimnasio", "gym", "deporte", "deportes", "fitness", "crossfit", "entrenador",
    "entrenador personal", "personal trainer", "baile", "danza", "zumba", "artes marciales",
    "karate", "box", "futbol", "academia deportiva", "natacion", "piscina", "pilates",
    "cancha", "canchas sinteticas", "suplementos",
  ],
  // Belleza y estética
  2: [
    "belleza", "salon", "salon de belleza", "peluqueria", "barberia", "barbero", "estetica",
    "spa", "unas", "manicure", "pedicure", "maquillaje", "maquilladora", "cejas", "pestanas",
    "depilacion", "cosmetologia", "cosmeticos", "tatuajes", "estilista", "uñas",
  ],
  // Veterinarias y mascotas
  12: [
    "veterinaria", "veterinario", "mascotas", "mascota", "perros", "gatos", "pet shop",
    "petshop", "grooming", "bano de mascotas", "peluqueria canina", "alimento para mascotas",
    "adiestramiento", "guarderia de mascotas",
  ],
  // Empresas y servicios profesionales
  7: [
    "empresa", "empresas", "corporativo", "corporativa", "consultoria", "consultor", "asesoria",
    "servicios", "profesional", "independiente", "freelance", "agencia", "marketing",
    "publicidad", "imprenta", "traducciones", "pagina corporativa", "diseno web", "disenador web", "pyme", "emprendedor",
  ],
  // Servicios jurídicos y abogados
  16: [
    "abogado", "abogados", "estudio juridico", "juridico", "legal", "notaria", "notario",
    "derecho", "asesoria legal", "penalista", "laboralista", "civil", "divorcios",
  ],
  // Contabilidad y asesoría financiera
  17: [
    "contador", "contadora", "contabilidad", "estudio contable", "contable", "impuestos",
    "sunat", "tributario", "auditoria", "finanzas", "asesoria financiera", "planillas",
  ],
  // Seguros y servicios financieros
  18: [
    "seguros", "seguro", "corredor de seguros", "broker", "financiera", "prestamos", "creditos",
    "cooperativa", "caja", "inversiones", "casa de cambio", "cambio de dolares",
  ],
  // Recursos humanos y selección
  25: [
    "recursos humanos", "rrhh", "seleccion de personal", "reclutamiento", "empleo", "trabajo",
    "bolsa de trabajo", "headhunter", "outsourcing", "capacitacion de personal",
  ],
  // Tecnología y telecomunicaciones
  24: [
    "tecnologia", "software", "sistemas", "informatica", "computadoras", "laptops",
    "soporte tecnico", "reparacion de celulares", "internet", "telecomunicaciones", "redes",
    "camaras de seguridad", "desarrollo", "apps", "startup",
  ],
  // Inmobiliarias y construcción
  3: [
    "inmobiliaria", "inmobiliarias", "bienes raices", "departamentos", "casas", "terrenos",
    "alquiler", "venta de casas", "lotes", "condominio", "constructora", "construccion",
    "obras", "edificios", "agente inmobiliario", "corredor inmobiliario",
  ],
  // Arquitectura y diseño de interiores
  19: [
    "arquitecto", "arquitectura", "diseno de interiores", "interiorismo", "decoracion",
    "remodelacion", "planos", "carpinteria", "muebles a medida", "drywall", "paisajismo",
  ],
  // Ferreterías y materiales de construcción
  21: [
    "ferreteria", "materiales de construccion", "cemento", "fierro", "pinturas", "herramientas",
    "electricidad", "gasfiteria", "sanitarios", "ceramicos", "mayolicas", "vidrieria",
  ],
  // Industria y manufactura
  20: [
    "industria", "fabrica", "fabricacion", "manufactura", "produccion", "metalmecanica",
    "maquinaria", "planta", "envases", "plasticos", "imprenta industrial", "taller industrial",
  ],
  // Agricultura y agroindustria
  11: [
    "agricultura", "agro", "agroindustria", "agricola", "campo", "cultivos", "frutas",
    "verduras", "organico", "organicos", "cafe peruano", "cacao", "exportacion", "ganaderia",
    "granja", "vivero", "plantas", "fertilizantes", "miel",
  ],
  // Turismo y hotelería
  6: [
    "turismo", "agencia de viajes", "viajes", "tours", "hotel", "hoteles", "hostal", "hospedaje",
    "alojamiento", "airbnb", "paquetes turisticos", "excursiones", "cusco", "machu picchu",
    "pasajes", "guia turistico", "bungalows", "casa de campo",
  ],
  // Fotografía y eventos
  15: [
    "fotografia", "fotografo", "fotos", "video", "videografo", "filmacion", "bodas",
    "quinceaneros", "sesion de fotos", "estudio fotografico", "drone",
    "arte", "artista", "galeria de arte",
  ],
  // Eventos y entretenimiento
  23: [
    "eventos", "fiestas", "organizacion de eventos", "wedding planner", "local de eventos",
    "salon de eventos", "dj", "musica", "orquesta", "banda", "animacion infantil", "payasos",
    "decoracion de fiestas", "globos", "catering para eventos", "discoteca", "karaoke",
  ],
  // Educación y capacitación
  8: [
    "educacion", "colegio", "escuela", "nido", "inicial", "academia", "instituto",
    "universidad", "cursos", "clases", "profesor", "tutor", "capacitacion", "idiomas", "ingles",
    "preuniversitaria", "talleres", "cursos online",
  ],
  // ONG y fundaciones
  22: [
    "ong", "fundacion", "asociacion", "sin fines de lucro", "voluntariado", "donaciones",
    "iglesia", "parroquia", "comunidad", "beneficencia", "albergue",
  ],
  // Transporte y logística
  10: [
    "transporte", "logistica", "mudanzas", "courier", "envios", "delivery", "taxi",
    "movilidad", "carga", "fletes", "camiones", "buses", "agencia de transporte", "encomiendas",
  ],
  // Automotriz y talleres mecánicos
  9: [
    "automotriz", "taller", "taller mecanico", "mecanico", "autos", "carros", "vehiculos",
    "repuestos", "autopartes", "lubricentro", "llantas", "lavado de autos", "car wash",
    "concesionario", "motos", "planchado y pintura", "venta de autos",
  ],
  // Limpieza y mantenimiento
  26: [
    "limpieza", "lavanderia", "mantenimiento", "fumigacion", "jardineria", "gasfitero",
    "electricista", "pintor", "servicio de limpieza", "limpieza de oficinas", "tapiceria",
    "lavado de muebles", "cerrajeria",
  ],
  // Seguridad privada
  27: [
    "seguridad", "seguridad privada", "vigilancia", "vigilantes", "agentes de seguridad",
    "alarmas", "camaras", "resguardo", "custodia",
  ],
};
