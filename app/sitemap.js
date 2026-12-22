// Mapa del sitio: la lista de páginas que queremos que aparezcan en Google.
// Los ejemplos (negocios ficticios) no se incluyen a propósito.
const URL_SITIO = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export default function sitemap() {
  const hoy = new Date();
  return [
    { url: `${URL_SITIO}/`, lastModified: hoy, changeFrequency: "weekly", priority: 1 },
    { url: `${URL_SITIO}/ayuda`, lastModified: hoy, changeFrequency: "monthly", priority: 0.4 },
    { url: `${URL_SITIO}/libro-de-reclamaciones`, lastModified: hoy, changeFrequency: "yearly", priority: 0.3 },
    { url: `${URL_SITIO}/terminos`, lastModified: hoy, changeFrequency: "yearly", priority: 0.2 },
    { url: `${URL_SITIO}/privacidad`, lastModified: hoy, changeFrequency: "yearly", priority: 0.2 },
    { url: `${URL_SITIO}/cookies`, lastModified: hoy, changeFrequency: "yearly", priority: 0.2 },
    { url: `${URL_SITIO}/datos-personales`, lastModified: hoy, changeFrequency: "yearly", priority: 0.2 },
  ];
}
