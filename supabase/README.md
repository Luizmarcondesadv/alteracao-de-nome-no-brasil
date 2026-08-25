# Configuração do Supabase

A aplicação utiliza exclusivamente Supabase PostgreSQL, Auth e Storage. Nenhuma chave secreta ou `service_role` é necessária no frontend ou no servidor Next.js.

## 1. Aplicar a migração

No Dashboard do Supabase, abra **SQL Editor**, crie uma nova consulta, cole integralmente o conteúdo de:

`supabase/migrations/20260824000000_initial_schema.sql`

e execute uma única vez.

A migração cria:

- `public.admin_emails`;
- `public.administradores`;
- `public.artigos`;
- `public.artigos_redirects`;
- funções e triggers de autorização, publicação e atualização;
- políticas RLS para leitura pública e CRUD administrativo;
- bucket público `artigos`, limitado a imagens de até 8 MB;
- políticas de escrita do Storage exclusivas do administrador.

O e-mail autorizado inicial é `advogadonobrasil@gmail.com`, igual ao `ADMIN_EMAIL` fornecido para a aplicação. Se ele mudar, atualize a variável e a allowlist no banco antes do novo login.

## 2. Configurar URLs de autenticação

Em **Authentication → URL Configuration**:

- use `http://localhost:3000` como Site URL durante o desenvolvimento;
- adicione `http://localhost:3000/auth/callback` em Redirect URLs;
- adicione `https://alteracaodenomenobrasil.com.br/auth/callback` para produção;
- quando o domínio estiver publicado, altere a Site URL para `https://alteracaodenomenobrasil.com.br`.

## 3. Configurar Google OAuth

No Google Cloud Console:

1. Crie ou selecione um projeto.
2. Configure a OAuth consent screen.
3. Crie um OAuth Client ID do tipo **Web application**.
4. Em **Authorized redirect URIs**, informe a callback exibida pelo Supabase. Para este projeto ela é:

   `https://mupwiwrkkhfdjidlhcbz.supabase.co/auth/v1/callback`

5. Copie o Client ID e o Client Secret.

No Supabase, acesse **Authentication → Providers → Google**, habilite o provider e informe essas duas credenciais. Elas permanecem no Supabase e não devem ser adicionadas ao `.env.local`.

Mantenha apenas Google habilitado para o fluxo administrativo desta aplicação. Recomenda-se ativar a verificação em duas etapas na Conta Google autorizada.

## 4. Validar a segurança

Depois do primeiro login autorizado:

```sql
select user_id, email, created_at
from public.administradores;
```

O resultado deve conter o UID da Conta Google autorizada. Em seguida, execute o **Security Advisor** do Supabase e confirme que as tabelas públicas e `storage.objects` permanecem com RLS ativo.

Uma conta Google com outro e-mail pode autenticar no Google, mas será desconectada pela callback do servidor e não receberá vínculo em `public.administradores`; as políticas RLS também bloquearão leitura privada, escrita e uploads.
