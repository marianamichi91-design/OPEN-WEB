-- Cuentas, pedidos y panel de OPEN WEB.
-- Supabase → SQL Editor → New query → pega todo → Run. Se puede ejecutar más de una vez.

create table if not exists public.administradores (
  usuario_id uuid primary key references auth.users (id) on delete cascade
);

create table if not exists public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null default '' check (char_length(nombre) <= 80),
  celular text not null default '' check (celular ~ '^[0-9+ ]{0,16}$'),
  negocio text not null default '' check (char_length(negocio) <= 80),
  rubro text not null default '' check (char_length(rubro) <= 80),
  ubicacion text not null default '' check (char_length(ubicacion) <= 150)
);

create table if not exists public.pedidos (
  id bigint generated always as identity primary key,
  usuario_id uuid references auth.users (id) on delete set null,
  nombre text not null default '',
  correo text not null default '',
  celular text not null default '',
  negocio text not null default '',
  ubicacion text not null default '',
  rubros int[] not null,
  total int not null,
  metodo text not null,
  estado text not null default 'nuevo'
    check (estado in ('nuevo', 'confirmado', 'en_diseno', 'en_revision', 'entregado', 'cancelado')),
  creado timestamptz not null default now()
);
create index if not exists pedidos_usuario on public.pedidos (usuario_id, id desc);

create table if not exists public.historial (
  id bigint generated always as identity primary key,
  pedido_id bigint not null references public.pedidos (id) on delete cascade,
  estado text not null,
  mensaje text not null default '',
  creado timestamptz not null default now()
);
create index if not exists historial_pedido on public.historial (pedido_id, id);

-- ¿Quien pregunta es la administradora?
create or replace function public.es_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.administradores where usuario_id = (select auth.uid()));
$$;

-- Permisos: cada cliente ve solo lo suyo; la administradora ve todo.
alter table public.administradores enable row level security;
alter table public.perfiles enable row level security;
alter table public.pedidos enable row level security;
alter table public.historial enable row level security;

revoke all on public.administradores, public.perfiles, public.pedidos, public.historial from anon, authenticated;
grant select, insert, update on public.perfiles to authenticated;
grant select on public.pedidos, public.historial to authenticated;

drop policy if exists "ver perfil" on public.perfiles;
create policy "ver perfil" on public.perfiles for select to authenticated
  using (id = (select auth.uid()) or (select public.es_admin()));
drop policy if exists "crear perfil propio" on public.perfiles;
create policy "crear perfil propio" on public.perfiles for insert to authenticated
  with check (id = (select auth.uid()));
drop policy if exists "cambiar perfil propio" on public.perfiles;
create policy "cambiar perfil propio" on public.perfiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop policy if exists "ver pedidos" on public.pedidos;
create policy "ver pedidos" on public.pedidos for select to authenticated
  using (usuario_id = (select auth.uid()) or (select public.es_admin()));
drop policy if exists "ver historial" on public.historial;
create policy "ver historial" on public.historial for select to authenticated
  using (exists (select 1 from public.pedidos p where p.id = pedido_id));

-- El cliente envía su pedido. Si repite el mismo en menos de 2 horas, se actualiza en vez de duplicarse.
create or replace function public.crear_pedido(p_rubros int[], p_total int, p_metodo text, p_ubicacion text default '')
returns bigint language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_rubros int[];
  v_id bigint;
begin
  if v_uid is null then raise exception 'Inicia sesión'; end if;
  select array_agg(distinct r order by r) into v_rubros from unnest(p_rubros) r where r is not null;
  if v_rubros is null or cardinality(v_rubros) > 50 or p_total is null or p_total <= 0 or p_total > 1000000
     or p_metodo is null or p_metodo not in ('yape', 'plin', 'tarjeta', 'por_definir') then
    raise exception 'Pedido no válido';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(v_uid::text, 0));

  select id into v_id from public.pedidos
    where usuario_id = v_uid and estado = 'nuevo' and rubros = v_rubros and total = p_total
      and creado > now() - interval '2 hours'
    order by id desc limit 1;
  if v_id is not null then
    if p_metodo <> 'por_definir' then
      update public.pedidos set metodo = p_metodo where id = v_id;
    end if;
    return v_id;
  end if;

  if (select count(*) from public.pedidos where usuario_id = v_uid and creado > now() - interval '1 day') >= 20 then
    raise exception 'Demasiados pedidos por hoy';
  end if;

  insert into public.pedidos (usuario_id, nombre, correo, celular, negocio, ubicacion, rubros, total, metodo)
  select u.id, left(coalesce(nullif(p.nombre, ''), u.raw_user_meta_data ->> 'nombre', ''), 80), coalesce(u.email, ''),
         coalesce(p.celular, ''), coalesce(p.negocio, ''),
         left(coalesce(nullif(p_ubicacion, ''), p.ubicacion, ''), 150), v_rubros, p_total, p_metodo
  from auth.users u left join public.perfiles p on p.id = u.id where u.id = v_uid
  returning id into v_id;
  insert into public.historial (pedido_id, estado) values (v_id, 'nuevo');
  return v_id;
end $$;

-- El cliente puede cancelar mientras el pedido siga en "nuevo".
create or replace function public.cancelar_pedido(p_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.pedidos set estado = 'cancelado'
    where id = p_id and usuario_id = auth.uid() and estado = 'nuevo';
  if not found then raise exception 'Este pedido ya no se puede cancelar'; end if;
  insert into public.historial (pedido_id, estado, mensaje) values (p_id, 'cancelado', 'Cancelado por el cliente.');
end $$;

-- Solo la administradora cambia el estado y deja mensajes.
create or replace function public.actualizar_pedido(p_id bigint, p_estado text, p_mensaje text default '') returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'No autorizado'; end if;
  update public.pedidos set estado = p_estado where id = p_id;
  if not found then raise exception 'El pedido no existe'; end if;
  insert into public.historial (pedido_id, estado, mensaje) values (p_id, p_estado, left(coalesce(trim(p_mensaje), ''), 500));
end $$;

-- Lista de clientes registrados, solo para la administradora.
create or replace function public.listar_clientes()
returns table (id uuid, nombre text, correo text, celular text, negocio text, rubro text, ubicacion text, creado timestamptz, pedidos bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'No autorizado'; end if;
  return query
    select u.id, coalesce(nullif(p.nombre, ''), u.raw_user_meta_data ->> 'nombre', ''), u.email::text,
           coalesce(p.celular, ''), coalesce(p.negocio, ''), coalesce(p.rubro, ''), coalesce(p.ubicacion, ''), u.created_at,
           (select count(*) from public.pedidos o where o.usuario_id = u.id)
    from auth.users u left join public.perfiles p on p.id = u.id
    where not exists (select 1 from public.administradores a where a.usuario_id = u.id)
    order by u.created_at desc;
end $$;

revoke execute on function public.es_admin(), public.crear_pedido(int[], int, text, text), public.cancelar_pedido(bigint),
  public.actualizar_pedido(bigint, text, text), public.listar_clientes() from public, anon;
grant execute on function public.es_admin(), public.crear_pedido(int[], int, text, text), public.cancelar_pedido(bigint),
  public.actualizar_pedido(bigint, text, text), public.listar_clientes() to authenticated;
