create extension if not exists pgcrypto;
create extension if not exists citext with schema extensions;

create table if not exists public.admin_emails (
  email extensions.citext primary key,
  created_at timestamptz not null default now()
);

insert into public.admin_emails (email)
values ('advogadonobrasil@gmail.com')
on conflict (email) do nothing;

create table if not exists public.administradores (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email extensions.citext not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_emails enable row level security;
alter table public.administradores enable row level security;

create or replace function public.registrar_admin_autorizado()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is not null and exists (
    select 1
    from public.admin_emails
    where email = lower(new.email)::extensions.citext
  ) then
    insert into public.administradores (user_id, email)
    values (new.id, lower(new.email)::extensions.citext)
    on conflict (user_id) do update set email = excluded.email;
  end if;

  return new;
end;
$$;

revoke all on function public.registrar_admin_autorizado() from public;

drop trigger if exists on_auth_user_created_registrar_admin on auth.users;
create trigger on_auth_user_created_registrar_admin
after insert or update of email on auth.users
for each row execute function public.registrar_admin_autorizado();

insert into public.administradores (user_id, email)
select users.id, lower(users.email)::extensions.citext
from auth.users as users
inner join public.admin_emails as permitidos
  on permitidos.email = lower(users.email)::extensions.citext
where users.email is not null
on conflict (user_id) do update set email = excluded.email;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.administradores
    where user_id = auth.uid()
      and email = lower(coalesce(auth.jwt() ->> 'email', ''))::extensions.citext
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "Administrador consulta o próprio vínculo" on public.administradores;
create policy "Administrador consulta o próprio vínculo"
on public.administradores
for select
to authenticated
using (user_id = auth.uid() and public.is_admin());

create table if not exists public.artigos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null default '',
  slug text not null unique,
  resumo text not null default '',
  conteudo jsonb not null default '{"type":"doc","content":[{"type":"paragraph"}]}'::jsonb,
  imagem_capa text,
  imagem_capa_alt text not null default '',
  imagem_og text,
  categoria text,
  autor text not null default 'Dr. Luiz Fernando Marcondes',
  oab_autor text default 'OAB/GO 26.927',
  seo_title text,
  seo_description text,
  seo_canonical text,
  palavra_chave_principal text,
  status text not null default 'rascunho',
  data_publicacao timestamptz,
  created_by uuid not null default auth.uid() references auth.users(id),
  updated_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint artigos_status_check check (status in ('rascunho', 'programado', 'publicado')),
  constraint artigos_slug_check check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint artigos_titulo_length_check check (char_length(titulo) <= 180),
  constraint artigos_resumo_length_check check (char_length(resumo) <= 500),
  constraint artigos_publicacao_check check (status = 'rascunho' or data_publicacao is not null)
);

create index if not exists artigos_publicacao_idx
on public.artigos (data_publicacao desc)
where status in ('publicado', 'programado');

create index if not exists artigos_categoria_idx on public.artigos (categoria);

create table if not exists public.artigos_redirects (
  id uuid primary key default gen_random_uuid(),
  artigo_id uuid not null references public.artigos(id) on delete cascade,
  slug_antigo text not null unique,
  created_at timestamptz not null default now(),
  constraint artigos_redirects_slug_check check (slug_antigo ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create index if not exists artigos_redirects_artigo_idx
on public.artigos_redirects (artigo_id);

create or replace function public.atualizar_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  new.updated_by = auth.uid();
  return new;
end;
$$;

revoke all on function public.atualizar_updated_at() from public;

drop trigger if exists artigos_atualizar_updated_at on public.artigos;
create trigger artigos_atualizar_updated_at
before update on public.artigos
for each row execute function public.atualizar_updated_at();

create or replace function public.artigo_esta_publico(
  artigo_status text,
  artigo_data_publicacao timestamptz
)
returns boolean
language sql
stable
set search_path = ''
as $$
  select artigo_status = 'publicado'
    or (
      artigo_status = 'programado'
      and artigo_data_publicacao is not null
      and artigo_data_publicacao <= now()
    );
$$;

grant execute on function public.artigo_esta_publico(text, timestamptz) to anon, authenticated;

alter table public.artigos enable row level security;
alter table public.artigos_redirects enable row level security;

drop policy if exists "Leitura pública de artigos" on public.artigos;
create policy "Leitura pública de artigos"
on public.artigos
for select
to anon, authenticated
using (public.artigo_esta_publico(status, data_publicacao));

drop policy if exists "Administrador consulta todos os artigos" on public.artigos;
create policy "Administrador consulta todos os artigos"
on public.artigos
for select
to authenticated
using (public.is_admin());

drop policy if exists "Administrador cria artigos" on public.artigos;
create policy "Administrador cria artigos"
on public.artigos
for insert
to authenticated
with check (public.is_admin() and created_by = auth.uid() and updated_by = auth.uid());

drop policy if exists "Administrador atualiza artigos" on public.artigos;
create policy "Administrador atualiza artigos"
on public.artigos
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Administrador exclui artigos" on public.artigos;
create policy "Administrador exclui artigos"
on public.artigos
for delete
to authenticated
using (public.is_admin());

drop policy if exists "Leitura pública de redirects válidos" on public.artigos_redirects;
create policy "Leitura pública de redirects válidos"
on public.artigos_redirects
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.artigos
    where artigos.id = artigos_redirects.artigo_id
      and public.artigo_esta_publico(artigos.status, artigos.data_publicacao)
  )
);

drop policy if exists "Administrador consulta todos os redirects" on public.artigos_redirects;
create policy "Administrador consulta todos os redirects"
on public.artigos_redirects
for select
to authenticated
using (public.is_admin());

drop policy if exists "Administrador cria redirects" on public.artigos_redirects;
create policy "Administrador cria redirects"
on public.artigos_redirects
for insert
to authenticated
with check (public.is_admin());

drop policy if exists "Administrador atualiza redirects" on public.artigos_redirects;
create policy "Administrador atualiza redirects"
on public.artigos_redirects
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Administrador exclui redirects" on public.artigos_redirects;
create policy "Administrador exclui redirects"
on public.artigos_redirects
for delete
to authenticated
using (public.is_admin());

revoke all on table public.admin_emails, public.administradores from anon, authenticated;
revoke all on table public.artigos, public.artigos_redirects from anon, authenticated;
grant select on public.artigos, public.artigos_redirects to anon;
grant select, insert, update, delete on public.artigos, public.artigos_redirects to authenticated;
grant select on public.administradores to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'artigos',
  'artigos',
  true,
  8000000,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Leitura pública das imagens de artigos" on storage.objects;

drop policy if exists "Administrador envia imagens de artigos" on storage.objects;
create policy "Administrador envia imagens de artigos"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'artigos' and public.is_admin());

drop policy if exists "Administrador atualiza imagens de artigos" on storage.objects;
create policy "Administrador atualiza imagens de artigos"
on storage.objects
for update
to authenticated
using (bucket_id = 'artigos' and public.is_admin())
with check (bucket_id = 'artigos' and public.is_admin());

drop policy if exists "Administrador exclui imagens de artigos" on storage.objects;
create policy "Administrador exclui imagens de artigos"
on storage.objects
for delete
to authenticated
using (bucket_id = 'artigos' and public.is_admin());
