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

### Pedidos y panel

1. En Supabase, SQL Editor, ejecuta `supabase/esquema.sql`. Crea las tablas y los permisos.
2. Crea tu cuenta en `/ingresar`, confírmala y ejecuta `supabase/hacer-administradora.sql` con tu correo.
3. Inicia sesión: entrarás a `/panel`. Los clientes entran a `/cuenta` y solo ven sus pedidos.

Un pedido se guarda cuando un cliente con sesión abierta lo envía desde el carrito. Sin sesión, llega solo por WhatsApp.

## Libro de Reclamaciones

Cada hoja se guarda en la tabla `reclamaciones` con un código correlativo (`LR-2026-00001`). Luego sale un aviso a
`openweb.pe@gmail.com` y una copia al correo del cliente. La administradora responde en `/panel` (le llega copia y
cada respuesta queda en `reclamacion_respuestas` con su fecha de envío); el cliente ve su hoja y la respuesta en `/cuenta#reclamos` si su cuenta usa el mismo correo.

1. En Supabase, SQL Editor, ejecuta `supabase/reclamaciones.sql` (después de `esquema.sql`).
2. En la cuenta de Google de `openweb.pe@gmail.com`, activa la verificación en dos pasos y crea una contraseña de
   aplicación en https://myaccount.google.com/apppasswords.
3. En Vercel, Settings → Environment Variables, guárdala como `GMAIL_CLAVE_APP` (Production, Sensitive) y vuelve a publicar.

Sin `GMAIL_CLAVE_APP` las hojas se guardan igual, pero no salen correos. No desactives «Confirm email» en
Supabase: es lo que impide ver los reclamos de otra persona registrándose con su correo.

### Si el registro muestra un código

- `sin_respuesta`: `NEXT_PUBLIC_SUPABASE_URL` está mal (debe ser `https://xxxx.supabase.co`), o el proyecto está pausado o fue eliminado.
- `401`: `NEXT_PUBLIC_SUPABASE_ANON_KEY` no corresponde a ese proyecto.
- `signup_disabled` o `email_provider_disabled`: activa los registros y el correo en Authentication → Sign In / Providers.
- `500` o `unexpected_failure`: Supabase no pudo enviar el correo o guardar la cuenta; revisa Authentication → Logs.
- `email_address_not_authorized`: el correo de prueba de Supabase solo escribe a tu equipo; configura un SMTP propio.

Después de cambiar una variable en Vercel hay que volver a publicar.
