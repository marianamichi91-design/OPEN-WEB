# OPEN-WEB
Página web profesional de OPEN WEB - Diseño web y tiendas virtuales.

Hecha con [Next.js](https://nextjs.org) (App Router) y desplegada en [Vercel](https://vercel.com).

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000. El contenido está en `app/page.js` y los estilos en `app/globals.css`.

La lista de departamentos, provincias y distritos (`app/ubicacion/ubigeo.json`) viene del paquete
[peru-ubigeo](https://www.npmjs.com/package/peru-ubigeo) (licencia MIT, © 2019 Lord Dicus).

## Cuentas de clientes

El inicio de sesión funciona solo si existen estas variables; sin ellas, el formulario avisa que las cuentas aún no están activas (en Vercel o en `.env.local`):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (la clave pública; nunca la `secret` ni la `service_role`)

En Supabase, Authentication → URL Configuration, agrega la dirección del sitio y `/cuenta` como redirección.
