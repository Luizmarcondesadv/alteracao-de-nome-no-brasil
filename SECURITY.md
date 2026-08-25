SECURITY.md — MCDS Alteração de Nome no Brasil
Este projeto deve utilizar uma política de segurança forte onde existe risco real e leve nas áreas públicas.
O objetivo é proteger:
painel administrativo;
autenticação;
banco de dados;
criação, edição e exclusão de artigos;
Supabase Storage;
credenciais;
conteúdo Rich Text.
Ao mesmo tempo, a segurança NÃO pode prejudicar:
SEO;
Googlebot;
Google Analytics;
Google Search Console;
acessibilidade;
navegação internacional;
performance;
Core Web Vitals;
usuários com configurações diferentes de navegador;
tráfego proveniente de anúncios.

1. CLASSIFICAÇÃO DE RISCO DO PROJETO
   Este projeto possui risco geral:
   baixo a moderado.
   O banco armazenará principalmente:
   artigos;
   informações editoriais;
   categorias;
   redirects;
   dados administrativos mínimos.
   Não armazenará:
   documentos de clientes;
   dados bancários;
   processos;
   certidões;
   documentos pessoais enviados por visitantes;
   informações médicas;
   senhas próprias;
   dados sensíveis de formulário.
   Portanto, não utilizar arquitetura de segurança equivalente a:
   banco;
   hospital;
   fintech;
   sistema governamental.
   Aplicar segurança proporcional.

2. PRINCÍPIO CENTRAL
   Separar completamente:
   SITE PÚBLICO

de:
ÁREA ADMINISTRATIVA

A área pública deve ser:
aberta;
rápida;
cacheável;
indexável;
acessível internacionalmente.
A área administrativa deve ser:
autenticada;
autorizada;
protegida pelo banco.

3. SITE PÚBLICO
   As seguintes rotas são públicas:
   /

/artigos

/artigos/[slug]

Não exigir:
login;
cookie de autenticação;
CAPTCHA;
geolocalização;
verificação de país;
verificação de IP;
JavaScript obrigatório para visualizar o conteúdo;
middleware de autenticação.
O visitante deve poder acessar normalmente de qualquer país.

4. GOOGLE E MECANISMOS DE BUSCA
   Não criar nenhuma regra de segurança que impeça:
   Googlebot;
   Bingbot;
   crawlers legítimos;
   Rich Results Test;
   Search Console;
   PageSpeed Insights;
   ferramentas de SEO.
   Conteúdo público importante deve estar disponível no HTML renderizado.
   Não exigir autenticação ou JavaScript do cliente para visualizar:
   H1;
   textos;
   artigos;
   links;
   metadata.

5. NÃO BLOQUEAR POR PAÍS
   Não utilizar bloqueio geográfico.
   Não bloquear:
   Estados Unidos;
   Portugal;
   Europa;
   outros países.
   O público principal está justamente fora do Brasil.
   Não implementar regras como:
   Brasil → permite
   exterior → bloqueia

ou qualquer variação semelhante.

6. NÃO PERSONALIZAR CONTEÚDO POR IP
   Não modificar a landing ou os artigos automaticamente com base no IP do visitante.
   Não fazer:
   IP EUA → conteúdo A
   IP Portugal → conteúdo B
   IP Brasil → conteúdo C

Isso pode dificultar rastreamento e indexação.
Todos devem receber essencialmente o mesmo conteúdo público.

7. GEOLOCALIZAÇÃO DO NAVEGADOR
   O projeto atualmente NÃO necessita acessar:
   navigator.geolocation

Portanto:
não solicitar localização;
não mostrar popup pedindo localização;
não utilizar localização precisa do dispositivo.
Porém também NÃO bloquear agressivamente geolocalização através de:
Permissions-Policy: geolocation=()

sem necessidade.
Manter o comportamento padrão do navegador.
Isso deixa o projeto preparado para uma eventual funcionalidade futura sem criar restrição artificial.

8. GEOLOCALIZAÇÃO E SEO
   Não utilizar geolocalização do navegador como estratégia de SEO.
   SEO geográfico deverá vir de informações reais como:
   Goiânia, Goiás, Brasil;
   endereço real, quando fornecido;
   telefone;
   Google Business Profile;
   conteúdo sobre brasileiros no exterior;
   idioma pt-BR;
   dados estruturados;
   links;
   autoridade do domínio.
   Não utilizar meta tags geográficas obsoletas.

9. ACESSIBILIDADE
   Nenhuma proteção pode impedir:
   navegação por teclado;
   leitores de tela;
   zoom;
   seleção de texto;
   copiar conteúdo;
   tecnologias assistivas;
   usuários sem JavaScript para conteúdo essencial.
   Não implementar:
   bloquear botão direito
   bloquear Ctrl+C
   bloquear DevTools
   bloquear seleção de texto

Esses mecanismos não aumentam segurança real e prejudicam acessibilidade.

10. DEVTOOLS
    Não tentar impedir que o visitante abra:
    Inspecionar
    DevTools
    Network
    Sources

Isso é impossível de proteger de forma real.
O sistema deve continuar seguro mesmo quando alguém inspeciona todo o frontend.

11. DADOS PÚBLICOS DO SUPABASE
    Estas informações podem aparecer no navegador:
    NEXT_PUBLIC_SUPABASE_URL=
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

Isso é esperado.
A Publishable Key foi criada especificamente para uso em aplicações públicas. Sua segurança depende de RLS e permissões corretamente configuradas.

12. SECRETS
    Nunca enviar ao navegador:
    Supabase Secret Key;
    Service Role;
    Google Client Secret;
    connection string PostgreSQL;
    senha;
    tokens administrativos;
    secrets do ambiente.
    Nunca utilizar prefixo:
    NEXT_PUBLIC_

em variável secreta.

13. .ENV
    Manter arquivos locais e qualquer arquivo com secrets fora do Git.
    O .gitignore deve incluir todos os arquivos de ambiente privados.
    O arquivo .env versionado pode conter exclusivamente configurações
    deliberadamente públicas, como Supabase URL, Publishable Key, URLs,
    telefone e e-mail de contato. Nunca incluir nele Secret Key, service_role,
    Google Client Secret, senha, token administrativo ou connection string.
    Manter também .env.example com as variáveis vazias.

14. BANCO DE DADOS
    Ativar:
    Row Level Security — RLS
    em todas as tabelas acessíveis pela Data API do Supabase.
    O Supabase recomenda RLS e privilégios mínimos para proteger tabelas acessíveis utilizando a Publishable Key.

15. LEITURA PÚBLICA
    Visitantes poderão consultar somente artigos que sejam efetivamente públicos.
    Regra:
    PUBLICADO

ou:
PROGRAMADO +
data_publicacao <= agora

Rascunhos e artigos futuros não podem aparecer através da API pública.

16. ESCRITA NO BANCO
    Visitantes anônimos nunca poderão:
    criar artigo;
    editar;
    excluir;
    alterar status;
    alterar redirects.
    Usuários autenticados que não sejam administradores também não poderão.

17. ADMIN
    O painel será protegido através de:
    Google OAuth
    ↓
    Supabase Auth
    ↓
    ADMIN_EMAIL
    ↓
    UID autorizado
    ↓
    RLS

Essa é a área onde a segurança deverá ser mais rígida.

18. ADMIN_EMAIL
    O servidor deverá verificar:
    usuario.email === ADMIN_EMAIL

antes de permitir acesso administrativo.
Não realizar essa validação somente no frontend.

19. UID ADMINISTRATIVO
    Além do e-mail, utilizar o UID fornecido pelo Supabase Auth para controlar permissões no banco.
    Preferir autorização baseada em:
    auth.uid()

e uma tabela ou regra explícita de administrador.

20. GOOGLE OAUTH
    Utilizar somente Google como provider.
    Não criar:
    senha;
    cadastro tradicional;
    login anônimo;
    magic link;
    providers adicionais.
    Isso reduz a superfície de ataque.

21. CONTA GOOGLE
    Recomendar ao administrador habilitar:
    verificação em duas etapas da Conta Google.
    Essa é uma das proteções mais importantes deste projeto e não afeta em nada a performance pública.

22. ROTAS ADMINISTRATIVAS
    Proteger:
    /admin
    /admin/*

Essas rotas não devem:
aparecer no sitemap;
ser indexadas;
possuir cache público.

23. SERVER ACTIONS
    Toda ação que modifica dados deverá verificar autorização novamente.
    Exemplo:
    criarArtigo
    editarArtigo
    publicarArtigo
    programarArtigo
    excluirArtigo
    uploadImagem

Fluxo:
verificarAdmin()
↓
validarDados()
↓
executar

Não confiar apenas na proteção visual de /admin.

24. VALIDAÇÃO
    Validar server-side:
    título;
    slug;
    conteúdo;
    status;
    datas;
    links;
    YouTube;
    uploads.
    Não depender exclusivamente das validações do navegador.

25. STATUS
    Aceitar apenas:
    rascunho
    programado
    publicado

Rejeitar valores arbitrários.

26. SLUG
    Permitir somente formato seguro:
    a-z
    0-9

-

Não aceitar:
../
\
?

#

27. TIPTAP
    Preferir armazenar o conteúdo do Tiptap em formato estruturado.
    Exemplo:
    JSON / JSONB

em vez de permitir HTML arbitrário.

28. XSS
    O artigo não poderá permitir execução de:

<script>

nem atributos como:
onclick
onerror
onload

Não permitir:
javascript:

em links.

29. HTML PERSONALIZADO
Não criar no editor uma função:
“Inserir HTML”
O administrador poderá inserir:
texto;
headings;
links;
imagens;
listas;
vídeos permitidos.
Não scripts.

30. YOUTUBE
Receber somente URL.
Validar hosts oficiais.
Aceitar:
youtube.com
www.youtube.com
youtu.be

A aplicação gera o embed.
Não aceitar iframe HTML inserido manualmente.

31. STORAGE
Utilizar Supabase Storage para imagens dos artigos.
Leitura das imagens pode ser pública.
Escrita deve ser exclusiva do administrador.

32. UPLOAD
Permitir somente imagens.
Tipos recomendados:
JPEG
PNG
WEBP
AVIF

Rejeitar:
HTML;
JavaScript;
executáveis;
SVG arbitrário;
arquivos sem relação com o CMS.

33. LIMITE DE ARQUIVO
Definir limite razoável.
Sugestão inicial:
8 MB

por imagem.
Isso evita abuso sem prejudicar uso normal.

34. NOME DOS ARQUIVOS
Gerar nome automaticamente.
Exemplo:
UUID.jpg

Não confiar integralmente no nome enviado pelo computador do usuário.

35. IMAGENS PÚBLICAS
O bucket público deve conter somente arquivos destinados ao site.
Nunca colocar nele:
documentos pessoais;
documentos jurídicos;
procurações;
certidões;
arquivos de clientes.

36. SQL
Não montar SQL através de concatenação de strings.
Usar:
Supabase SDK;
queries parametrizadas;
PostgreSQL seguro.

37. CONSOLE.LOG
Antes da produção remover:
console.log
console.debug

utilizados no desenvolvimento.
Nunca registrar:
sessão;
JWT;
cookies;
tokens;
secrets.

38. ERROS
Visitantes não devem visualizar:
SQL;
stack traces;
caminhos internos;
variáveis de ambiente;
informações do banco.
Mostrar erro amigável.

39. SECURITY HEADERS — VERSÃO LEVE
Aplicar somente headers que tragam benefício real sem interferir na experiência.
Utilizar:
X-Content-Type-Options: nosniff

Referrer-Policy: strict-origin-when-cross-origin

e proteção contra iframe externo.
Em produção com HTTPS estabilizado:
Strict-Transport-Security


40. PERMISSIONS-POLICY
Não utilizar uma Permissions-Policy extremamente restritiva.
Não bloquear geolocation sem necessidade.
Caso seja configurada, limitar somente recursos que definitivamente não serão utilizados, como:
camera=()
microphone=()

Não adicionar dezenas de diretivas preventivamente.

41. CSP — ABORDAGEM SIMPLES
Não criar CSP extremamente complexa para as páginas públicas.
Ela não deve bloquear:
Supabase;
Google Analytics;
Google Tag Manager quando utilizado;
YouTube;
imagens;
fontes;
recursos legítimos do site.
Preferir uma política clara e compatível com a aplicação.

42. NÃO USAR NONCE GLOBAL
Não transformar toda a landing e blog em renderização dinâmica somente para utilizar CSP com nonce.
O Next.js explica que static rendering oferece vantagens de cache, velocidade e SEO; páginas públicas e blog são bons candidatos para pré-renderização/cache.
A área administrativa pode utilizar regras mais rígidas se necessário.

43. PERFORMANCE
Não fazer verificação de autenticação em:
/

/artigos

/artigos/[slug]

Essas páginas não precisam conhecer o usuário.

44. CACHE
Landing:
preferencialmente estática.
Artigos:
usar cache/revalidation apropriados.
Isso reduz:
latência;
banco;
custo;
exposição a tráfego abusivo.

45. GOOGLE ANALYTICS
Carregar Analytics de forma que não bloqueie o conteúdo principal.
Scripts de terceiros podem ser carregados após a página se tornar interativa para reduzir impacto sobre LCP.

46. NÃO USAR CAPTCHA NO SITE PÚBLICO
O projeto atualmente não possui formulário público.
Portanto não existe motivo para inserir:
reCAPTCHA;
Turnstile;
desafios anti-bot.
Isso apenas adicionaria scripts e atrito.
Se futuramente surgir formulário público, analisar especificamente essa funcionalidade.

47. RATE LIMIT
Não aplicar rate limit agressivo em:
GET /
GET /artigos
GET /artigos/[slug]

O site receberá anúncios e tráfego legítimo.
Utilizar CDN/cache.

48. ADMIN E RATE LIMIT
Login já utilizará os controles do Supabase Auth/Google.
Ações administrativas podem possuir limites razoáveis se necessário, mas não é necessário desenvolver uma infraestrutura complexa de rate limiting para um único administrador.

49. DDOS
Não tentar solucionar DDoS dentro do PostgreSQL ou da aplicação.
Utilizar proteção da hospedagem/CDN.
Somente adicionar regras específicas caso exista abuso real.

50. CORS
Não adicionar:
Access-Control-Allow-Origin: *

indiscriminadamente.
Como frontend e backend pertencem à mesma aplicação, não criar configuração CORS complexa sem necessidade.

51. LINKS
Links externos abertos em nova aba devem utilizar:
noopener

e proteção apropriada.

52. REDIRECTS
Não permitir redirects para protocolos perigosos.
Nunca aceitar:
javascript:
data:


53. DEPENDÊNCIAS
Manter:
Next.js;
React;
Supabase;
Tiptap;
em versões estáveis suportadas.
Evitar pacotes desnecessários.

54. NEXT.JS
Utilizar versão estável suportada/LTS.
Não utilizar versão experimental em produção.

55. DEPENDENCY AUDIT
Antes do deploy:
verificar vulnerabilidades relevantes;
corrigir vulnerabilidades críticas/altas;
atualizar dependências quando necessário.

56. SUPABASE SECURITY ADVISOR
Antes da publicação, executar:
Supabase Security Advisor
e corrigir alertas reais relacionados a:
RLS;
grants;
funções;
banco.

57. TESTES DE SEGURANÇA ESSENCIAIS
Antes da entrega, testar:
Sem login
ler artigo publicado → SIM
ler rascunho → NÃO
criar artigo → NÃO
editar artigo → NÃO
excluir artigo → NÃO
upload → NÃO

Google não autorizado
entrar no /admin → NÃO
editar → NÃO
upload → NÃO

Administrador
admin → SIM
CRUD → SIM
upload → SIM


58. TESTE XSS
Tentar inserir conteúdo malicioso no editor.
Scripts não podem executar na página pública.

59. TESTE DEVTOOLS
Abrir:
Console
Network
Sources

É aceitável encontrar:
Supabase Project URL;
Publishable Key;
URLs públicas.
Não pode encontrar:
Secret Key;
Google Client Secret;
senha;
database connection string;
tokens administrativos expostos manualmente.

60. NÃO TENTAR ESCONDER O FRONTEND
Não:
ofuscar agressivamente;
bloquear inspect;
bloquear F12;
bloquear botão direito;
bloquear cópia;
detectar DevTools.
Essas técnicas não fornecem segurança real e podem prejudicar acessibilidade e usabilidade.

61. SEO E SEGURANÇA
Nenhuma medida de segurança poderá:
bloquear Googlebot;
exigir login para conteúdo;
alterar conteúdo dependendo do crawler;
esconder headings;
impedir sitemap;
bloquear imagens públicas relevantes;
bloquear structured data;
bloquear canonical;
impedir Google Analytics;
impedir Search Console.

62. INTERNACIONALIZAÇÃO
Brasileiros devem conseguir acessar o mesmo conteúdo independentemente de estarem:
Brasil;
Estados Unidos;
Portugal;
Europa;
Ásia;
qualquer outro país.
Não utilizar redirects automáticos baseados em país.

63. PRINCÍPIO FINAL
A segurança deste projeto deve se concentrar onde alguém realmente pode causar dano:
ADMIN
BANCO
STORAGE
EDITOR
SECRETS

A parte pública deve continuar:
ABERTA
RÁPIDA
INDEXÁVEL
ACESSÍVEL
GLOBAL


64. ARQUITETURA FINAL
VISITANTE
↓
CDN / CACHE
↓
Landing / Blog / Artigo
↓
conteúdo público

Sem autenticação.
Admin:
Google OAuth
↓
Supabase Auth
↓
ADMIN_EMAIL
↓
UID autorizado
↓
validação server-side
↓
RLS
↓
PostgreSQL / Storage


65. RESULTADO ESPERADO
Uma pessoa poderá:
acessar de qualquer país;
utilizar qualquer navegador moderno;
utilizar tecnologias assistivas;
encontrar o site pelo Google;
entrar por anúncios;
abrir artigos;
utilizar WhatsApp;
compartilhar links.
Sem barreiras artificiais.
Ao mesmo tempo, alguém que tente:
acessar /admin;
alterar banco;
publicar artigo;
apagar conteúdo;
fazer upload;
inserir scripts;
deverá ser bloqueado pelas camadas administrativas e pelo Supabase.
Esse é o nível de segurança adequado a este projeto.
