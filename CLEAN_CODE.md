CLEAN_CODE.md — MCDS Alteração de Nome no Brasil
Este arquivo define os padrões obrigatórios de qualidade, organização, nomenclatura e simplicidade do projeto.
Ele deve ser utilizado como fonte de verdade para decisões relacionadas a:
arquitetura do código;
estrutura de pastas;
componentização;
nomenclatura;
TypeScript;
React;
Next.js;
Supabase;
CSS;
legibilidade;
manutenção;
reutilização;
remoção de código desnecessário;
textos da interface;
prevenção de padrões genéricos associados a interfaces geradas automaticamente.
O objetivo é entregar um projeto que pareça ter sido construído e revisado cuidadosamente por um desenvolvedor profissional.
O código deve ser fácil de:
entender;
modificar;
testar;
depurar;
expandir.
Não criar complexidade apenas para demonstrar arquitetura.

1. PRINCÍPIO CENTRAL
   O código deve privilegiar:
   clareza antes de esperteza.
   Um desenvolvedor deve conseguir abrir um arquivo e compreender rapidamente:
   o que ele faz;
   do que depende;
   quais dados recebe;
   o que retorna;
   onde encontrar a lógica relacionada.
   Evitar código excessivamente compacto que economiza linhas mas dificulta leitura.

2. CLEAN CODE
   Utilizar como referência conceitual os princípios consolidados de Clean Code e refatoração:
   nomes que revelem intenção;
   funções focadas;
   separação de responsabilidades;
   baixa duplicação;
   baixo acoplamento;
   alta coesão;
   tratamento explícito de erros;
   comentários somente quando necessários;
   remoção de código morto;
   estrutura previsível.
   Não aplicar regras de livros de forma dogmática.
   O objetivo é legibilidade e manutenção.

3. NÃO SUPERARQUITETAR
   O projeto não precisa possuir dezenas de camadas abstratas.
   Não criar automaticamente:
   Controller
   Manager
   Handler
   Gateway
   Factory
   Provider
   Repository
   UseCase
   Adapter
   Facade

para cada pequena operação.
Adicionar uma camada somente quando ela tiver responsabilidade real.
Preferir:
solução simples +
boa separação +
tipagem forte

em vez de:
arquitetura enorme +
pouco benefício

4. ESTRUTURA GERAL
   Utilizar:
   src/

para o código da aplicação.
Estrutura conceitual recomendada:
src/
├── app/
│ ├── (public)/
│ │ ├── page.tsx
│ │ └── artigos/
│ │ ├── page.tsx
│ │ └── [slug]/
│ │ └── page.tsx
│ │
│ ├── admin/
│ │ ├── login/
│ │ ├── artigos/
│ │ └── page.tsx
│ │
│ └── layout.tsx
│
├── components/
│ ├── ui/
│ ├── layout/
│ ├── landing/
│ ├── artigos/
│ └── admin/
│
├── lib/
│ ├── supabase/
│ ├── validators/
│ ├── constants/
│ └── utils/
│
├── services/
│ └── artigos/
│
├── types/
│
└── styles/

Adaptar quando necessário.
Não criar pasta vazia apenas porque aparece nesta sugestão.

5. APP ROUTER
   O diretório:
   app/

deve se concentrar principalmente em:
rotas;
layouts;
metadata;
loading;
error;
not-found;
composição das páginas.
Evitar colocar toda a regra de negócio diretamente dentro de:
page.tsx

6. PAGE.TSX DEVE SER SIMPLES
   Uma página deve principalmente:
   buscar ou receber dados;
   validar parâmetros necessários;
   compor os componentes;
   renderizar.
   Evitar arquivos page.tsx com centenas de linhas de JSX.
   Exemplo conceitual:
   export default async function ArtigoPage({ params }: ArtigoPageProps) {
   const artigo = await buscarArtigoPorSlug(params.slug);

return <ArtigoDetalhes artigo={artigo} />;
}

A implementação visual extensa pertence aos componentes apropriados.

7. COMPONENTIZAÇÃO
   Um componente deve possuir uma responsabilidade clara.
   Exemplo da landing:
   Hero
   Consequencias
   MudancaNaoAutomatica
   ComparativoRegularizacao
   SituacoesSobrenome
   AlteracaoCartorio
   ServicosRelacionados
   AtendimentoDistancia
   ComoFunciona
   Feedbacks
   ApresentacaoAdvogado
   PerguntasFrequentes
   ChamadaFinal

Não construir toda a landing dentro de:
page.tsx

8. NÃO FRAGMENTAR DEMAIS
   Componentização não significa transformar cada:

<div>
<span>
<p>

em um componente.
Criar um componente quando existir pelo menos uma destas razões:
responsabilidade visual própria;
comportamento próprio;
reutilização;
lógica própria;
necessidade de isolamento;
melhora clara da leitura.
Não criar:
TextoNormal
TextoPequeno
DivPadrao
ContainerTexto
WrapperDoWrapper

sem motivo.

9. COMPONENTES REUTILIZÁVEIS
   Componentes realmente compartilhados ficam em:
   components/ui/

Exemplos:
Button
Container
SectionHeading
Badge
Dialog
Accordion
EmptyState
LoadingIndicator

Componentes exclusivos de uma funcionalidade devem permanecer próximos dessa funcionalidade.

10. NÃO GENERALIZAR PREMATURAMENTE
    Não criar um componente universal cheio de propriedades porque duas seções parecem vagamente semelhantes.
    Evitar:

<Section
  variant="dark"
  layout="twoColumns"
  imagePosition="left"
  hasOrangeThing
  cardMode="special"
  ...
/>

quando componentes específicos seriam mais claros.
Reutilização deve reduzir complexidade.
Não criá-la apenas para reduzir linhas.

11. REGRA DE NOMEAÇÃO
    A nomenclatura da aplicação deve ser consistente.
    Utilizar:
    Variáveis
    camelCase

Exemplos:
artigoAtual
dataPublicacao
imagemCapa
usuarioAdmin

12. FUNÇÕES
    Utilizar:
    camelCase

Exemplos:
buscarArtigoPorSlug()
criarArtigo()
atualizarArtigo()
excluirArtigo()
gerarSlug()
validarUsuarioAdmin()

Funções devem preferencialmente começar com um verbo.

13. BOOLEANS
    Variáveis booleanas devem revelar que são booleanas.
    Preferir prefixos:
    is
    has
    can
    should
    did
    will

Quando o projeto utilizar nomes em português, utilizar equivalentes claros e consistentes:
const estaPublicado = true;
const possuiImagem = false;
const podeEditar = true;
const deveExibir = false;

Não utilizar:
const artigo = true;
const admin = false;

quando representam boolean.

14. COMPONENTES REACT
    Componentes utilizam:
    PascalCase

Exemplos:
HeroPrincipal
CardArtigo
EditorArtigo
ListaArtigos
PainelAdministrativo

Não utilizar camelCase para componentes JSX.

15. TYPES E INTERFACES
    Utilizar:
    PascalCase

Exemplos:
type Artigo = {};
type StatusArtigo = {};
interface EditorArtigoProps {}

Não adicionar prefixos artificiais como:
IArtigo
TArtigo

sem necessidade.

16. PROPS
    Props devem possuir nomes claros.
    Exemplo:
    interface CardArtigoProps {
    titulo: string;
    resumo: string;
    slug: string;
    imagemCapa: string;
    }

Evitar:
interface Props {
data: any;
value: any;
item: any;
}

quando nomes mais específicos estiverem disponíveis.

17. HOOKS
    Hooks customizados utilizam obrigatoriamente:
    use...

Exemplo:
useEditorArtigo()
useUploadImagem()

Não criar hooks quando uma função normal resolver o problema.

18. CONSTANTES GLOBAIS
    Constantes verdadeiramente globais e imutáveis podem utilizar:
    UPPER_SNAKE_CASE

Exemplo:
const MAX_UPLOAD_SIZE = 8_000_000;
const DEFAULT_PAGE_SIZE = 12;

Variáveis locais declaradas com const continuam utilizando camelCase:
const artigosPublicados = [];

Não transformar toda variável const em UPPER_CASE.

19. BANCO DE DADOS
    No PostgreSQL/Supabase, utilizar convenção natural do banco:
    snake_case

Exemplo:
created_at
updated_at
data_publicacao
imagem_capa

Na aplicação TypeScript, utilizar:
camelCase

quando os dados forem transformados para modelos internos.
Não utilizar nomes PostgreSQL entre aspas apenas para forçar camelCase no banco.

20. NOMES DE ARQUIVOS
    Manter padrão previsível.
    Componentes React:
    PascalCase.tsx

Exemplo:
HeroPrincipal.tsx
CardArtigo.tsx
EditorArtigo.tsx

Hooks e utilitários:
camelCase.ts

Exemplo:
gerarSlug.ts
formatarData.ts
useUploadImagem.ts

Arquivos especiais do Next.js devem respeitar a convenção do framework:
page.tsx
layout.tsx
loading.tsx
error.tsx
not-found.tsx
route.ts

21. PASTAS
    Pastas técnicas e de funcionalidades devem possuir nomes:
    curtos;
    previsíveis;
    sem abreviações obscuras.
    Exemplo:
    components
    artigos
    admin
    validators
    services
    supabase

Não usar:
misc
stuff
things
helpers2
new
temp

22. NOMES DEVEM EXPLICAR INTENÇÃO
    Evitar:
    const x = ...
    const data = ...
    const temp = ...
    const obj = ...
    const val = ...

quando existe um nome melhor.
Preferir:
const artigosPublicados = ...
const artigoSelecionado = ...
const dataProgramada = ...
const usuarioAutenticado = ...

23. EVITAR ABREVIAÇÕES
    Evitar abreviações que obriguem o leitor a interpretar.
    Ruim:
    usr
    art
    cfg
    usrAdm
    pubDt

Preferir:
usuario
artigo
configuracao
usuarioAdmin
dataPublicacao

Abreviações universalmente conhecidas podem permanecer:
id
url
seo
html
css
api

24. FUNÇÕES
    Uma função deve fazer uma tarefa coerente.
    Exemplo:
    async function publicarArtigo() {
    }

não deve simultaneamente:
publicar;
enviar e-mail;
alterar configuração global;
fazer upload;
formatar HTML;
calcular métricas;
sem que essas responsabilidades estejam devidamente separadas.

25. FUNÇÃO GRANDE É SINAL DE REVISÃO
    Não utilizar um número rígido de linhas.
    Porém, se uma função:
    possui várias etapas independentes;
    possui muitos níveis de indentação;
    precisa de comentários internos explicando blocos;
    mistura banco, validação e transformação;
    é difícil de nomear;
    avaliar extração.
    Exemplo:
    validarDadosArtigo()
    salvarArtigo()
    sincronizarImagemCapa()

é geralmente mais legível do que uma função gigante.

26. EARLY RETURN
    Preferir retornos antecipados quando diminuírem aninhamento.
    Ruim:
    if (usuario) {
    if (usuario.admin) {
    if (artigo) {
    // lógica
    }
    }
    }

Preferir:
if (!usuario) return;
if (!usuario.admin) return;
if (!artigo) return;

// lógica principal

27. CONDICIONAIS
    Condições complexas devem possuir nomes.
    Evitar:
    if (
    artigo.status === "programado" &&
    artigo.dataPublicacao &&
    artigo.dataPublicacao <= new Date() &&
    !artigo.excluido
    ) {
    }

Quando a regra for reutilizada ou importante, preferir:
if (artigoEstaDisponivelPublicamente(artigo)) {
}

28. EVITAR ELSE DESNECESSÁRIO
    Quando um return resolve o fluxo, não manter else apenas por hábito.
    Preferir fluxo linear.

29. DUPLICAÇÃO
    Não copiar e colar blocos inteiros de lógica.
    Se a mesma regra existe em vários locais, extrair para uma função comum.
    Exemplos:
    gerarSlug()
    formatarDataPublicacao()
    obterUrlImagem()
    validarVideoYoutube()

30. MAS NÃO CRIAR DRY ABSOLUTO
    Nem toda semelhança é duplicação prejudicial.
    Não criar abstrações obscuras apenas porque duas funções compartilham três linhas.
    Prioridade:
    clareza

>

eliminação absoluta de duplicação

31. MAGIC NUMBERS
    Evitar valores sem contexto.
    Ruim:
    if (arquivo.size > 8000000) {
    }

Preferir:
const MAX_UPLOAD_SIZE = 8_000_000;

if (arquivo.size > MAX_UPLOAD_SIZE) {
}

32. MAGIC STRINGS
    Valores importantes e repetidos devem possuir fonte única.
    Exemplo:
    const statusArtigo = {
    rascunho: "rascunho",
    programado: "programado",
    publicado: "publicado",
    } as const;

Não repetir manualmente as mesmas strings críticas em dezenas de arquivos.

33. TYPE SAFETY
    Evitar:
    any

por padrão.
Não resolver erros TypeScript trocando tipos por any.
Preferir:
unknown

quando o valor realmente for desconhecido e realizar narrowing antes do uso.

34. NÃO UTILIZAR @ts-ignore COMO ATALHO
    Evitar:
    // @ts-ignore

Se absolutamente necessário, documentar o motivo.
Preferir corrigir o tipo.

35. NON-NULL ASSERTION
    Evitar:
    valor!

quando a ausência do valor é possível.
Tratar corretamente:
if (!valor) {
return;
}

ou validar anteriormente.

36. DADOS EXTERNOS
    Nunca assumir que dados vindos de:
    Supabase;
    URL;
    formulário;
    editor;
    APIs;
    estão automaticamente no formato esperado.
    Validar nas fronteiras da aplicação.

37. SERVER COMPONENTS
    No Next.js App Router:
    Server Component é o padrão.
    Não adicionar:
    "use client";

automaticamente.
Utilizar Client Component apenas quando necessário para:
estado;
eventos;
APIs do navegador;
editor;
interações específicas.

38. "USE CLIENT"
    Quanto menor a árvore client-side, melhor.
    Não colocar:
    "use client";

em:
layout inteiro
página inteira
landing inteira

apenas porque um botão precisa de interação.
Isolar a interação em componente pequeno.

39. BUSCA DE DADOS
    Centralizar acesso aos dados de artigos.
    Evitar consultas ao Supabase espalhadas aleatoriamente por componentes.
    Exemplo:
    services/artigos/

pode possuir:
buscarArtigosPublicados()
buscarArtigoPorSlug()
criarArtigo()
atualizarArtigo()
excluirArtigo()

40. NÃO MISTURAR UI E BANCO
    Componentes visuais não devem conhecer detalhes desnecessários do banco.
    Ruim:
    <CardArtigo
      supabaseRow={row}
    />

Preferir transformar os dados antes:
<CardArtigo artigo={artigo} />

41. MAPEAMENTO DE DADOS
    Quando necessário, criar uma função explícita:
    mapearArtigoDoBanco()

para converter:
snake_case

do banco em:
camelCase

da aplicação.
Isso mantém a camada visual limpa.

42. CSS
    Utilizar CSS Modules conforme definido pelo projeto.
    Evitar:
    CSS inline repetido;
    style={{}} para valores estáticos;
    regras duplicadas;
    seletores extremamente específicos.

43. CLASSES CSS
    Dentro de CSS Modules, utilizar nomes claros.
    Preferir:
    .heroContent {}
    .articleCard {}
    .sectionTitle {}
    .primaryButton {}

Evitar:
.box1 {}
.left2 {}
.itemX {}
.test {}
.abc {}

44. CSS DE RESPONSABILIDADE LOCAL
    Estilos exclusivos de um componente devem permanecer próximos dele.
    Não transformar globals.css em arquivo gigante contendo toda a aplicação.
    globals.css deve ficar principalmente com:
    reset;
    tokens;
    estilos globais realmente compartilhados;
    elementos base.

45. NÃO DUPLICAR TOKENS
    Valores definidos no DESIGN.md devem possuir fonte única no CSS.
    Não repetir cores, espaçamentos e medidas principais aleatoriamente em dezenas de arquivos.

46. JSX LIMPO
    Evitar JSX gigante cheio de lógica.
    Ruim:
    return (
    <>
    {artigos
    .filter(...)
    .map(...)
    .sort(...)
    .slice(...)
    .map(...)}
    </>
    );

Preparar os dados antes da renderização quando isso melhorar leitura.

47. NÃO CRIAR FUNÇÃO DENTRO DO JSX SEM NECESSIDADE
    Evitar cálculos complexos diretamente durante renderização.
    Preferir variáveis claramente nomeadas.

48. PROPS EXCESSIVAS
    Se um componente recebe 15 ou 20 props independentes, avaliar sua responsabilidade.
    Pode ser sinal de:
    componente grande demais;
    dados mal modelados;
    responsabilidades misturadas.
    Não criar objeto artificial apenas para esconder o problema.

49. ESTADO
    Manter estado o mais próximo possível do componente que realmente precisa dele.
    Não colocar tudo em estado global.
    Este projeto não necessita de uma biblioteca global de estado por padrão.
    Não instalar:
    Redux
    Zustand
    MobX

sem necessidade concreta.

50. CONTEXT
    React Context deve ser utilizado apenas para informações realmente compartilhadas por uma árvore relevante.
    Não criar Context para substituir props normais de dois níveis.

51. EFEITOS
    Evitar useEffect desnecessário.
    Não usar efeito para calcular algo que pode ser obtido diretamente durante renderização.
    Não utilizar useEffect como mecanismo genérico de fluxo da aplicação.

52. MEMOIZAÇÃO
    Não adicionar automaticamente:
    useMemo
    useCallback
    memo

em todos os componentes.
Otimizar somente quando existir motivo.
Performance prematura também cria ruído.

53. COMENTÁRIOS
    Comentário deve explicar:
    por que
    e não simplesmente:
    o que o código já diz.
    Ruim:
    // Busca o artigo
    const artigo = await buscarArtigo();

Bom, quando necessário:
// Mantemos o slug publicado estável para preservar URLs já indexadas.

54. NÃO DEIXAR COMENTÁRIOS DE IA
    Remover comentários como:
    // Aqui fazemos...
    // Agora vamos...
    // Importante:
    // Esta função é responsável por...

quando apenas repetem o código.
Não narrar cada linha.

55. TODO
    Não deixar:
    TODO
    FIXME
    TEMP
    HACK

em funcionalidade que deveria estar concluída.
Se realmente existir trabalho futuro, documentar de forma explícita e justificável.

56. CÓDIGO MORTO
    Antes da entrega, remover:
    componentes não usados;
    imports não usados;
    funções antigas;
    arquivos temporários;
    mocks substituídos;
    versões antigas;
    CSS sem uso;
    imagens temporárias;
    código comentado.
    Não manter código antigo “caso precise depois”.
    Git existe para histórico.

57. ARQUIVOS TEMPORÁRIOS
    Não manter:
    teste2.tsx
    page-old.tsx
    backup.ts
    final-final.tsx
    component-copy.tsx

A árvore do projeto deve parecer intencional.

58. IMPORTS
    Utilizar alias:
    @/

quando configurado.
Preferir:
import { Button } from "@/components/ui/Button";

em vez de:
import { Button } from "../../../../components/ui/Button";

59. ORDEM DOS IMPORTS
    Manter uma ordem consistente:
    framework / bibliotecas
    ↓
    componentes internos
    ↓
    services / lib
    ↓
    types
    ↓
    styles

Separar grupos quando melhorar leitura.

60. BARREL FILES
    Não criar dezenas de:
    index.ts

apenas para reduzir caracteres de import.
Utilizar barrel exports somente quando melhorarem claramente a API de um módulo.
Evitar ciclos de dependência.

61. DEPENDÊNCIAS
    Antes de instalar uma biblioteca, perguntar:
    Isso realmente precisa de uma dependência?
    Não instalar pacote para:
    formatar uma data simples;
    gerar um slug simples;
    juntar classes simples;
    funções triviais;
    quando a solução nativa é clara.

62. COMPONENTES DE BIBLIOTECA
    Não adicionar uma UI library completa para resolver um único componente.
    O projeto possui identidade visual própria.
    Bibliotecas devem resolver funcionalidade, não substituir decisões de design.

63. TRATAMENTO DE ERROS
    Não usar:
    try {
    } catch {
    }

vazio.
Todo erro deve:
ser tratado;
ser transformado em resultado esperado;
ou ser registrado adequadamente no servidor.

64. MENSAGENS DE ERRO
    Separar:
    erro técnico

de:
mensagem para usuário

Usuário recebe texto compreensível.
Código recebe contexto suficiente para diagnóstico.

65. VALORES DE RETORNO
    Funções relacionadas devem ter retornos previsíveis.
    Evitar uma função retornar:
    Artigo
    false
    null
    "erro"
    undefined

dependendo do cenário.
Criar contratos claros.

66. ASSINCRONISMO
    Utilizar:
    async/await

de forma consistente.
Evitar misturar desnecessariamente:
.then()
.catch()

com await no mesmo fluxo.

67. PROMISES EM PARALELO
    Quando duas operações independentes puderem ocorrer simultaneamente, considerar:
    Promise.all()

Não serializar operações independentes sem necessidade.
Sem sacrificar clareza.

68. PERFORMANCE E CLEAN CODE
    Código limpo não significa criar dezenas de pequenas chamadas ao banco.
    Separação lógica não deve produzir:
    N+1 queries

ou round trips desnecessárias.
Legibilidade e eficiência devem coexistir.

69. REGRAS DE BANCO
    Deixar regras de integridade que pertencem ao banco no banco.
    Exemplos:
    UNIQUE
    NOT NULL
    CHECK
    foreign key
    default timestamps

Não duplicar toda a responsabilidade no frontend.

70. FUNÇÕES DE DOMÍNIO
    Regras importantes devem possuir nomes claros.
    Exemplos:
    artigoEstaPublicado()
    artigoPodeSerExibido()
    podeAlterarSlug()
    gerarUrlArtigo()

Isso ajuda o código a expressar o próprio domínio.

71. NOMES DO DOMÍNIO
    Utilizar os mesmos termos em toda a aplicação.
    Se o sistema usa:
    artigo

não alternar aleatoriamente entre:
post
blogPost
materia
publicacao
article

sem motivo.
Escolher um vocabulário e manter.

72. PORTUGUÊS NO CÓDIGO
    Este projeto poderá utilizar nomes em português para regras próprias da aplicação.
    Exemplo:
    buscarArtigosPublicados()

Em integrações e APIs externas, respeitar os nomes oficiais.
Não traduzir nomes de métodos das bibliotecas.

73. MISTURA DE IDIOMAS
    Evitar:
    getArtigosPublicados()
    updateArtigo()
    buscarArticleBySlug()

Escolher um padrão por domínio.
Para este projeto, preferir português nas funções próprias.

74. TESTABILIDADE
    Lógica de domínio deve ser separada de UI quando isso permitir testes simples.
    Exemplo:
    gerarSlug()
    validarUrlYoutube()
    artigoEstaDisponivelPublicamente()

podem ser testados sem montar um componente React inteiro.

75. TESTES ÚTEIS
    Priorizar testes de:
    regras;
    transformações;
    estados;
    fluxos críticos.
    Não criar centenas de snapshots de markup apenas para aumentar cobertura.

76. LINT
    Manter ESLint configurado.
    Não desativar regras globalmente apenas para remover avisos.
    Se uma exceção for realmente necessária, fazê-la localmente e justificar.

77. TYPESCRIPT-ESLINT
    Configurar convenções que reforcem, sem criar complexidade excessiva:
    variables/functions → camelCase
    components/types → PascalCase
    constants globais → UPPER_CASE quando adequado

Não criar uma configuração de naming com dezenas de exceções difíceis de manter.

78. FORMATADOR
    Utilizar um formatador consistente.
    Preferência:
    Prettier

O código não deve depender de formatação manual.

79. FORMATAÇÃO NÃO É ARQUITETURA
    Um arquivo formatado não significa que ele está limpo.
    O Codex deve revisar também:
    responsabilidades;
    duplicações;
    nomes;
    tamanho;
    acoplamento;
    abstrações desnecessárias.

80. COMPLEXIDADE
    Evitar árvores com muitos níveis:
    if
    if
    if
    if

Quebrar fluxo e nomear decisões.

81. GOD COMPONENTS
    Não permitir componentes que controlem simultaneamente:
    fetch;
    upload;
    editor;
    modal;
    SEO;
    listagem;
    publicação;
    filtros;
    notificações;
    em um único arquivo gigante.
    Separar responsabilidades.

82. GOD FILES
    Se um arquivo começa a acumular várias responsabilidades independentes, dividi-lo.
    Não dividir apenas por quantidade de linhas.
    A responsabilidade é o principal critério.

83. GOD SERVICES
    Não criar:
    supabaseService.ts

com 2.000 linhas contendo todas as operações do projeto.
Separar por domínio.
Exemplo:
services/artigos/
services/storage/
services/auth/

quando necessário.

84. HELPERS GENÉRICOS
    Evitar uma pasta:
    helpers/

cheia de funções sem relação.
Preferir localização por responsabilidade:
lib/slug/
lib/date/
lib/youtube/

ou arquivos claramente nomeados.

85. ABSTRAÇÃO HONESTA
    Uma função ou componente deve ter um nome compatível com o que realmente faz.
    Não chamar:
    processarDados()

quando na verdade:
publicarArtigo()

é a ação.

86. VISUAL CLEAN
    Além do código, o resultado renderizado deve permanecer limpo.
    Não interpretar “interface profissional” como necessidade de adicionar elementos em todos os espaços.
    Espaço vazio também é parte do design.

87. PREVENÇÃO DE ESTÉTICA GENÉRICA DE IA
    Evitar padrões adicionados automaticamente sem justificativa.
    Não criar por hábito:
    três cards apenas porque existem três tópicos;
    gradiente decorativo;
    blobs;
    círculos flutuantes;
    badges em todo título;
    ícone em todo parágrafo;
    card para qualquer texto;
    números gigantes decorativos;
    grids simétricos sem necessidade;
    excesso de sombras;
    excesso de border-radius;
    “glassmorphism”;
    efeitos neon;
    decorações abstratas.
    Cada elemento precisa possuir função visual ou informacional.

88. NÃO TRANSFORMAR TUDO EM CARD
    Um dos vícios mais comuns de interfaces geradas automaticamente é colocar praticamente todo conteúdo dentro de caixas.
    Neste projeto:
    texto pode simplesmente ser texto.
    Usar cards apenas quando ajudarem a:
    agrupar;
    comparar;
    separar situações;
    representar uma entidade;
    criar interação.
    Não criar:
    card dentro de card dentro de section card

89. NÃO TRANSFORMAR TODA SEÇÃO NA MESMA FÓRMULA
    Evitar repetir em toda a landing:
    LABEL PEQUENO
    ↓
    Título enorme centralizado
    ↓
    Subtítulo
    ↓
    3 cards

Cada seção deve receber a composição mais adequada ao conteúdo.
Variar naturalmente entre:
texto;
lista;
comparação;
cards;
imagem;
etapas;
FAQ;
depoimentos.

90. NÃO CENTRALIZAR TUDO
    Nem todo conteúdo precisa ser centralizado.
    Textos jurídicos extensos geralmente ficam mais legíveis alinhados à esquerda.
    Centralização deve ser usada quando fizer sentido para:
    hero;
    CTA;
    pequenos títulos;
    e não como padrão universal.

91. ÍCONES
    Não adicionar um ícone apenas porque existe um espaço vazio.
    Ícone deve:
    melhorar leitura;
    diferenciar conteúdo;
    indicar ação;
    comunicar significado.
    Não criar fileiras de ícones genéricos sem necessidade.

92. NUMERAÇÃO
    Não numerar conteúdos apenas para parecer organizado.
    Utilizar números quando houver:
    sequência;
    etapas;
    prioridade;
    ranking;
    ordem cronológica.
    Exemplo correto:
93. Conversa inicial
94. Análise
95. Definição do caminho
96. Procedimento

porque existe sequência real.
Não utilizar:
01 Sobre o problema
02 O advogado
03 Perguntas
04 Rodapé

apenas como decoração.

93. NÚMEROS DECORATIVOS
    Não colocar números gigantes:
    01
    02
    03

em todas as seções só porque esse padrão é visualmente comum em sites gerados.
Usar apenas onde existe significado.

94. TRAVESSÃO
    Evitar o uso automático e frequente de travessão:
    —

nos textos do site.
Não escrever constantemente estruturas como:
Alteração de sobrenome — entenda como funciona

Atendimento internacional — simples e seguro

Documentos — veja o que é necessário

Preferir português natural usando:
ponto;
vírgula;
dois-pontos;
parênteses quando necessários;
frases separadas.

95. TRAVESSÃO NÃO É PROIBIDO
    Travessão pode ser utilizado quando houver função gramatical real.
    Não utilizá-lo como vício estilístico ou substituto genérico de pontuação.

96. LISTAS
    Não transformar todo texto em lista.
    Lista deve ser usada quando realmente facilitar leitura de itens independentes.
    Se uma explicação é melhor como dois parágrafos, usar dois parágrafos.

97. EXCESSO DE BULLETS
    Evitar páginas onde praticamente tudo segue:
    • item
    • item
    • item
    • item

Misturar naturalmente:
parágrafos;
listas;
cards;
títulos;
conteúdo visual.

98. EXCESSO DE HEADINGS
    Não criar um heading para cada duas frases.
    A hierarquia precisa representar a estrutura real do conteúdo.

99. DOIS-PONTOS
    Evitar fórmulas repetitivas do tipo:
    Clareza:
    Segurança:
    Agilidade:
    Confiança:

em todas as áreas.
Utilizar apenas quando a estrutura pedir.

100. FRASES GENÉRICAS DE IA
     Evitar textos vazios ou genéricos como:
     Uma solução completa para suas necessidades.

Transformando desafios em soluções.

Excelência, inovação e confiança.

Mais do que um serviço, uma experiência.

Sua jornada começa aqui.

O texto deve falar especificamente sobre o serviço jurídico e o problema do visitante.

101. ESTRUTURAS RETÓRICAS REPETIDAS
     Não utilizar repetidamente fórmulas como:
     Não é apenas X. É Y.

Mais do que X, oferecemos Y.

Seja X, seja Y...

De X a Y...

quando não forem necessárias.
Esses recursos podem aparecer ocasionalmente, mas não devem se tornar padrão textual.

102. TOM NATURAL
     Os textos devem parecer escritos por uma pessoa.
     Priorizar:
     frases diretas;
     português brasileiro natural;
     vocabulário jurídico compreensível;
     ritmo variado;
     sem floreios artificiais.

103. NÃO EXAGERAR NO MARKETING
     O projeto é jurídico.
     Evitar:
     superlativos;
     urgência artificial;
     promessas;
     frases sensacionalistas;
     copy de infoproduto.
     Manter o conteúdo fornecido pelo cliente.

104. NÃO INVENTAR MICROCOPY
     Se o prompt possui:
     Analisar minha situação

não substituir automaticamente por:
Comece sua jornada agora

ou outro texto considerado “mais criativo”.
Respeitar o conteúdo definido.

105. NÃO INVENTAR CONTEÚDO
     Não criar:
     estatísticas;
     depoimentos;
     números;
     premiações;
     certificações;
     experiências;
     países atendidos;
     além dos dados fornecidos.

106. NÃO CRIAR BADGES DESNECESSÁRIOS
     Evitar:
     ESPECIALISTA
     100% ONLINE
     RÁPIDO
     SEGURO
     INTERNACIONAL

como pequenos pills espalhados na página sem necessidade.
Labels devem possuir valor real.

107. NÃO USAR PILLS EM EXCESSO
     Botões e tags não precisam possuir:
     border-radius: 9999px

automaticamente.
Respeitar o sistema visual definido no DESIGN.md.

108. NÃO CRIAR GRADIENTES POR PADRÃO
     Não adicionar gradientes apenas porque parecem modernos.
     Se o design system trabalha com cores sólidas, respeitar isso.

109. NÃO CRIAR GLOW
     Evitar:
     glow em botões;
     glow em cards;
     glow em textos;
     neon;
     luzes abstratas.
     A sombra específica definida no Hero pelo DESIGN.md é uma decisão deliberada e deve ser respeitada.

110. NÃO CRIAR EFEITOS DE MOVIMENTO SEM NECESSIDADE
     Não adicionar:
     floating;
     bouncing;
     pulse;
     fade em toda seção;
     slide em todo elemento;
     stagger automático;
     mouse-follow;
     tilt.
     Interação deve permanecer funcional e discreta.

111. NÃO CRIAR CURSOR PERSONALIZADO
     Utilizar cursor padrão do sistema.
     Cursores customizados raramente agregam valor neste projeto.

112. NÃO CRIAR LOADING CINEMATOGRÁFICO
     Não adicionar splash screen ou animação de logo antes da página.
     O conteúdo deve aparecer rapidamente.

113. NÃO CRIAR SCROLL HIJACKING
     Não controlar artificialmente a velocidade ou posição do scroll.
     O usuário controla a navegação.

114. NÃO CRIAR PARALLAX DESNECESSÁRIO
     Não utilizar parallax neste projeto sem solicitação específica.

115. NÃO REPETIR CTA A CADA PARÁGRAFO
     Os CTAs já estão definidos estrategicamente.
     Não inserir botão adicional após cada pequeno bloco.

116. NÃO CRIAR “FEATURE GRID” GENÉRICO
     Se existem quatro situações diferentes, cards fazem sentido.
     Se existe apenas um texto explicativo, não quebrá-lo artificialmente em três “benefícios” para montar um grid.
     A estrutura deve seguir o conteúdo.

117. ASSIMETRIA CONTROLADA
     Nem todas as seções precisam possuir exatamente:
     50% texto
     50% imagem

A composição pode variar conforme a quantidade e importância do conteúdo.

118. RESPONSIVIDADE REAL
     Não desenvolver desktop primeiro e apenas empilhar tudo em mobile.
     Cada seção precisa ser pensada considerando:
     leitura;
     ordem;
     espaço;
     CTA;
     imagem;
     interação;
     em telas pequenas.

119. MOBILE NÃO É DESKTOP PEQUENO
     No celular é permitido:
     alterar ordem;
     reduzir elementos decorativos;
     trocar grid por coluna;
     mudar alinhamento;
     transformar feedbacks em carrossel;
     reposicionar CTA.
     Preservar conteúdo e intenção.

120. CONTEÚDO ANTES DA DECORAÇÃO
     Antes de adicionar qualquer elemento visual, perguntar:
     Ele ajuda o usuário a entender, navegar ou agir?
     Se não:
     não adicionar.

121. CONSISTÊNCIA
     Um mesmo componente deve se comportar da mesma forma em toda a aplicação.
     Exemplo:
     botão principal

não deve possuir cinco implementações diferentes.

122. CONSISTÊNCIA NÃO SIGNIFICA REPETIÇÃO
     Manter:
     tipografia;
     spacing;
     botões;
     cores;
     containers;
     consistentes.
     Mas permitir que cada seção possua sua própria composição.

123. PAINEL ADMIN
     O painel deve ser funcional antes de ser decorativo.
     Priorizar:
     legibilidade;
     hierarquia;
     velocidade;
     ações claras.
     Não transformar o dashboard em vitrine de design.

124. DASHBOARD SEM EXCESSO DE MÉTRICAS
     Exibir apenas métricas solicitadas.
     Não inventar gráficos e estatísticas apenas para preencher espaço.

125. EDITOR LIMPO
     A área principal do editor deve possuir destaque.
     Evitar dezenas de painéis laterais abertos simultaneamente.
     Agrupar configurações secundárias quando necessário.

126. TOOLBAR
     A toolbar do Tiptap deve conter apenas funcionalidades disponíveis.
     Não mostrar botão desabilitado “para o futuro”.

127. MODAIS
     Não utilizar modal para tarefas que funcionam melhor inline.
     Usar modal principalmente para:
     confirmação;
     pequena configuração;
     ação temporária.

128. CONFIRMAÇÕES
     Não pedir confirmação para ações reversíveis e simples.
     Utilizar confirmação para ações destrutivas relevantes, como exclusão.

129. TOASTS
     Não disparar toast para cada pequeno clique.
     Utilizar para resultados importantes:
     Artigo salvo
     Artigo publicado
     Erro ao salvar

130. EMPTY STATES
     Estados vazios devem ser simples e úteis.
     Exemplo:
     Nenhum artigo publicado ainda.

Adicionar ação somente se houver contexto.
Não criar ilustração gigantesca genérica sem necessidade.

131. SKELETONS
     Utilizar skeleton somente onde uma espera real justificar.
     Não adicionar skeleton em conteúdo estático.

132. ANTES DE CRIAR UM COMPONENTE
     Perguntar:
     possui responsabilidade clara?
     será reutilizado?
     melhora leitura?
     isola comportamento?
     reduz duplicação real?
     Se todas forem “não”, provavelmente não precisa ser componente.

133. ANTES DE CRIAR UMA ABSTRAÇÃO
     Perguntar:
     qual problema atual resolve?
     quantos locais realmente precisam dela?
     fica mais fácil de entender?
     existe necessidade concreta?
     Não criar abstração para problema imaginário futuro.

134. ANTES DE INSTALAR UMA DEPENDÊNCIA
     Perguntar:
     já existe solução nativa?
     a biblioteca está mantida?
     o benefício compensa?
     aumenta muito o bundle?
     cria dependência desnecessária?

135. ANTES DE CRIAR ESTADO
     Perguntar:
     isso pode ser derivado?
     isso pertence ao servidor?
     precisa sobreviver entre componentes?
     realmente muda durante interação?

136. REVISÃO FINAL DO CÓDIGO
     Antes de concluir o projeto, revisar:
     [ ] arquivos desnecessários removidos
     [ ] código morto removido
     [ ] imports não usados removidos
     [ ] comentários inúteis removidos
     [ ] console.log removidos
     [ ] funções claramente nomeadas
     [ ] variáveis claramente nomeadas
     [ ] componentes com responsabilidades claras
     [ ] nenhuma página gigante sem motivo
     [ ] nenhuma duplicação relevante
     [ ] nenhum any injustificado
     [ ] nenhum ts-ignore injustificado
     [ ] Client Components limitados ao necessário
     [ ] consultas ao banco organizadas
     [ ] CSS organizado
     [ ] dependências desnecessárias removidas

137. REVISÃO FINAL DA INTERFACE
     Verificar:
     [ ] não existe excesso de cards
     [ ] não existe excesso de badges
     [ ] não existe excesso de ícones
     [ ] não existe numeração decorativa
     [ ] não existe travessão usado como vício
     [ ] não existem gradientes genéricos
     [ ] não existe glow
     [ ] não existem animações gratuitas
     [ ] não existem textos genéricos inventados
     [ ] não existe repetição da mesma composição em todas as seções
     [ ] não existem elementos apenas para preencher espaço
     [ ] mobile foi tratado individualmente
     [ ] conteúdo fornecido pelo cliente foi preservado

138. LINT, TYPECHECK E BUILD
     Antes da conclusão executar:
     npm run lint

npm run typecheck

se existir script específico.
Depois:
npm run build

Todos devem concluir sem erros.
Não finalizar o projeto com erros conhecidos de TypeScript ou ESLint.

139. NÃO DESATIVAR A QUALIDADE PARA PASSAR BUILD
     Não utilizar atalhos como:
     ignoreBuildErrors
     ignoreDuringBuilds

para esconder problemas.
Corrigir os problemas reais.

140. PRINCÍPIO FINAL DE CÓDIGO
     O código ideal deste projeto deve parecer:
     simples

-

previsível +
bem nomeado +
bem dividido +
fortemente tipado +
sem duplicação desnecessária +
sem abstrações artificiais

Quando existir escolha entre:
solução inteligente e difícil

e:
solução simples e clara

preferir a simples e clara, desde que atenda corretamente o problema.

141. PRINCÍPIO FINAL DE INTERFACE
     A interface ideal deve parecer:
     intencional

-

humana +
profissional +
limpa +
jurídica

e não:
template genérico +
elementos adicionados automaticamente +
excesso de cards +
excesso de listas +
excesso de números +
texto formulaico +
decoração gratuita

142. REGRA DE OURO
     Não adicionar código, componente, texto, efeito ou elemento visual apenas porque:
     “normalmente sites têm isso”.
     Cada decisão deve possuir uma justificativa concreta dentro deste projeto.
     Se algo não melhora:
     funcionamento;
     compreensão;
     manutenção;
     experiência;
     legibilidade;
     não adicionar.
