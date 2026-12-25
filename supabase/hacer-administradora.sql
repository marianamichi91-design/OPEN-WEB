-- Ejecuta esto DESPUÉS de crear y confirmar tu cuenta en la página.
-- Cambia TU-CORREO por el correo de esa cuenta. Quien esté en esta lista ve todos los pedidos.
insert into public.administradores (usuario_id)
select id from auth.users where email = lower('TU-CORREO') and email_confirmed_at is not null
on conflict do nothing;

-- Debe mostrar tu correo. Si sale vacío, la cuenta no existe o falta confirmarla.
select u.email from public.administradores a join auth.users u on u.id = a.usuario_id;
