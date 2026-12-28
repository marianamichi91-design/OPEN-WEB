-- Libro de Reclamaciones de OPEN WEB. Va después de supabase/esquema.sql (usa es_admin).
-- Supabase → SQL Editor → New query → pega todo → Run. Se puede ejecutar más de una vez.

create table if not exists public.reclamos (
  id bigint generated always as identity primary key,
  numero int not null unique check (numero > 0),             -- correlativo, sin saltos
  codigo text not null unique,                               -- ej.: LR-2026-00001
  clave uuid not null unique,                                -- evita duplicar la hoja si se reintenta el envío
  nombre text not null check (char_length(nombre) between 1 and 100),
  tipo_doc text not null check (tipo_doc in ('DNI', 'CE', 'Pasaporte', 'RUC')),
  num_doc text not null check (num_doc ~ '^[A-Za-z0-9]{6,15}$'),
  domicilio text not null check (char_length(domicilio) between 1 and 160),
  telefono text not null default '' check (telefono ~ '^([0-9+ ]{6,16})?$'),
  correo text not null check (char_length(correo) <= 100 and correo ~ '^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$'),
  apoderado text not null default '' check (char_length(apoderado) <= 100),
  bien text not null check (bien in ('Servicio', 'Producto')),
  monto numeric(12, 2) check (monto >= 0),
  descripcion text not null check (char_length(descripcion) between 1 and 200),
  tipo text not null check (tipo in ('Reclamo', 'Queja')),
  detalle text not null check (char_length(detalle) between 1 and 1600),
  pedido text not null check (char_length(pedido) between 1 and 700),
  creado timestamptz not null default now(),
  aviso_titular boolean not null default false,              -- llegó a salir el correo a OPEN WEB
  copia_cliente boolean not null default false,              -- llegó a salir la copia al cliente
  respondido timestamptz                                     -- fecha de la primera respuesta
);

create table if not exists public.reclamo_respuestas (
  id bigint generated always as identity primary key,
  reclamo_id bigint not null references public.reclamos (id) on delete restrict,
  acciones text not null default '' check (char_length(acciones) <= 2200),
  texto text not null check (char_length(texto) between 1 and 3200),
  creado timestamptz not null default now(),
  enviado timestamptz,
  id_correo text not null default ''
);
create index if not exists reclamo_respuestas_reclamo on public.reclamo_respuestas (reclamo_id, id);
create index if not exists reclamos_correo on public.reclamos (correo, creado desc);
create index if not exists reclamos_creado on public.reclamos (creado);

-- Correo confirmado de quien tiene la sesión abierta.
create or replace function public.mi_correo() returns text
language sql stable security definer set search_path = '' as $$
  select lower(email) from auth.users where id = (select auth.uid()) and email_confirmed_at is not null;
$$;

-- El cliente ve las hojas hechas con su correo; la administradora, todas. Nadie escribe directo en la tabla.
alter table public.reclamos enable row level security;
alter table public.reclamo_respuestas enable row level security;
revoke all on public.reclamos, public.reclamo_respuestas from anon, authenticated;
grant select (id, numero, codigo, nombre, tipo_doc, num_doc, domicilio, telefono, correo, apoderado, bien, monto,
  descripcion, tipo, detalle, pedido, creado, aviso_titular, copia_cliente, respondido)
  on public.reclamos to authenticated;
drop policy if exists "ver reclamos" on public.reclamos;
create policy "ver reclamos" on public.reclamos for select to authenticated
  using (correo = (select public.mi_correo()) or (select public.es_admin()));
grant select on public.reclamo_respuestas to authenticated;
drop policy if exists "ver respuestas" on public.reclamo_respuestas;
create policy "ver respuestas" on public.reclamo_respuestas for select to authenticated
  using (exists (select 1 from public.reclamos r where r.id = reclamo_id));

-- Registra la hoja y le da su número. No exige cuenta. Con la misma clave devuelve la hoja ya registrada.
create or replace function public.crear_reclamo(p_clave uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v public.reclamos;
  v_correo text := lower(trim(p ->> 'correo'));
  v_numero int;
begin
  if p_clave is null then raise exception 'Falta la clave'; end if;
  perform pg_advisory_xact_lock(hashtextextended('reclamos', 0));

  select * into v from public.reclamos where clave = p_clave;
  if found then return to_jsonb(v); end if;

  -- Freno contra envíos automáticos (cada hoja también manda correos).
  if (select count(*) from public.reclamos where correo = v_correo and creado > now() - interval '1 day') >= 5
     or (select count(*) from public.reclamos where creado > now() - interval '1 day') >= 100 then
    raise exception 'Demasiadas hojas por hoy' using errcode = 'P0429';
  end if;

  select coalesce(max(numero), 0) + 1 into v_numero from public.reclamos;
  insert into public.reclamos (numero, codigo, clave, nombre, tipo_doc, num_doc, domicilio, telefono, correo, apoderado,
                               bien, monto, descripcion, tipo, detalle, pedido)
  values (v_numero, 'LR-' || to_char(now() at time zone 'America/Lima', 'YYYY') || '-' || lpad(v_numero::text, greatest(5, length(v_numero::text)), '0'),
          p_clave, trim(p ->> 'nombre'), p ->> 'tipo_doc', trim(p ->> 'num_doc'), trim(p ->> 'domicilio'),
          coalesce(trim(p ->> 'telefono'), ''), v_correo, coalesce(trim(p ->> 'apoderado'), ''),
          p ->> 'bien', nullif(trim(p ->> 'monto'), '')::numeric, trim(p ->> 'descripcion'),
          p ->> 'tipo', trim(p ->> 'detalle'), trim(p ->> 'pedido'))
  returning * into v;
  return to_jsonb(v);
end $$;

-- Anota qué correos salieron. Solo sirve a quien tiene la clave de la hoja.
create or replace function public.anotar_correos_reclamo(p_clave uuid, p_titular boolean, p_cliente boolean) returns void
language sql security definer set search_path = '' as $$
  update public.reclamos set aviso_titular = aviso_titular or coalesce(p_titular, false),
                             copia_cliente = copia_cliente or coalesce(p_cliente, false)
  where clave = p_clave;
$$;

-- Solo la administradora responde. Cada respuesta se agrega; las anteriores no se cambian ni se borran.
create or replace function public.responder_reclamo(p_id bigint, p_texto text, p_acciones text default '') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v public.reclamos;
  r public.reclamo_respuestas;
begin
  if not public.es_admin() then raise exception 'No autorizado' using errcode = '42501'; end if;
  update public.reclamos set respondido = coalesce(respondido, now()) where id = p_id returning * into v;
  if not found then raise exception 'La hoja no existe'; end if;
  insert into public.reclamo_respuestas (reclamo_id, texto, acciones)
    values (p_id, trim(p_texto), coalesce(trim(p_acciones), '')) returning * into r;
  return (to_jsonb(v) - 'clave') || jsonb_build_object('nueva', to_jsonb(r));
end $$;

-- Evidencia: cuándo aceptó Gmail la respuesta y con qué identificador de mensaje.
create or replace function public.anotar_respuesta_enviada(p_id bigint, p_id_correo text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'No autorizado' using errcode = '42501'; end if;
  update public.reclamo_respuestas set enviado = now(), id_correo = left(p_id_correo, 300) where id = p_id and enviado is null;
end $$;

revoke execute on function public.mi_correo(), public.crear_reclamo(uuid, jsonb), public.anotar_correos_reclamo(uuid, boolean, boolean),
  public.responder_reclamo(bigint, text, text), public.anotar_respuesta_enviada(bigint, text) from public, anon, authenticated;
grant execute on function public.mi_correo(), public.responder_reclamo(bigint, text, text), public.anotar_respuesta_enviada(bigint, text) to authenticated;
grant execute on function public.crear_reclamo(uuid, jsonb), public.anotar_correos_reclamo(uuid, boolean, boolean) to anon, authenticated;
