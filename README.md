# Alteração de Nome no Brasil

Site institucional e CMS editorial da MCDS Marcondes Advocacia para o tema de alteração de sobrenome no Brasil, com foco em brasileiros residentes no exterior.

## Funcionalidades

- Landing page completa e responsiva com CTAs rastreáveis para WhatsApp.
- Blog público paginado em `/artigos` e artigos dinâmicos em `/artigos/[slug]`.
- SEO técnico com metadata, canonical, Open Graph, JSON-LD, redirects de slug, sitemap, robots e RSS.
- Login administrativo exclusivo com Google via Supabase Auth.
- Autorização em duas camadas: `ADMIN_EMAIL` no servidor e UID autorizado por RLS no PostgreSQL.
- Dashboard, pesquisa, filtros e CRUD completo de artigos.
- Rascunho, publicação imediata, programação por data, preview e histórico de URLs.
- Editor Tiptap com texto formatado, imagens do Supabase Storage e links do YouTube.

## Instalação

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie `.env.example` para `.env.local` e preencha somente as variáveis previstas.

3. Aplique a migração [20260824000000_initial_schema.sql](supabase/migrations/20260824000000_initial_schema.sql) no projeto Supabase.

4. Configure o Google Provider e as URLs de autenticação conforme [supabase/README.md](supabase/README.md).

5. Inicie a aplicação:

   ```bash
   npm run dev
   ```

O site estará em `http://localhost:3000` e o painel em `http://localhost:3000/admin/login`.

## Verificação

```bash
npm run lint
npm run typecheck
npm run build
```

## Estrutura principal

- `src/app/(public)`: landing, central de artigos e páginas dos artigos.
- `src/app/admin`: autenticação, dashboard e CMS.
- `src/components`: componentes visuais por funcionalidade.
- `src/services/artigos`: consultas públicas e administrativas.
- `src/lib`: Supabase, validações, constantes e regras reutilizáveis.
- `supabase/migrations`: banco, RLS, redirects e Storage.

Os textos fixos da landing não são editáveis pelo painel. O CMS é dedicado exclusivamente ao blog.
