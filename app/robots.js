// Le dice a Google y otros buscadores qué pueden revisar y dónde está el mapa del sitio.
const URL_SITIO = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/ejemplos/"] }],
    sitemap: `${URL_SITIO}/sitemap.xml`,
    host: URL_SITIO,
  };
}
