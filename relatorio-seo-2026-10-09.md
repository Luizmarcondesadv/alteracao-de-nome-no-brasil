# Relatório de revisão técnica de SEO

Site: https://www.alteracaodenomenobrasil.com.br/

Data da revisão: 9 de outubro de 2026.

## O que precisava de ajuste

| Página | Situação encontrada | Ajuste realizado |
| --- | --- | --- |
| Página inicial | A meta description ainda continha a redação anterior. Trata-se da atualização solicitada, não de um bloqueio de indexação. | Substituição apenas da meta description pelo texto fornecido. |
| `/artigos` | O HTML não incluía `og:image`, embora a imagem padrão da marca estivesse disponível. | Inclusão explícita da imagem existente da MCDS nos metadados Open Graph, com URL absoluta, texto alternativo e dimensões de 1200 × 630 pixels. Inclusão do nome do site no Open Graph. |
| `/artigos` | O cartão de compartilhamento do X usava título e descrição herdados da página inicial. | Configuração de título e descrição próprios da central de artigos, aproveitando os textos de Open Graph já existentes. Configuração da imagem padrão da marca. |

O título SEO da página inicial foi preservado exatamente:

**Alteração de Sobrenome no Brasil | Brasileiros no Exterior | MCDS**

A nova meta description é:

> Mudou seu sobrenome no exterior e precisa atualizar seu nome no Brasil? A MCDS atua em pedidos de inclusão, exclusão e alteração de sobrenome, inclusive pelo artigo 57.

## Resultado da revisão dos artigos

Foram comparados os 7 artigos acessíveis pela consulta pública do banco com o HTML de cada página e com o sitemap do site.

| Verificação | Resultado |
| --- | --- |
| Disponibilidade | Os 7 artigos responderam com HTTP 200. |
| Títulos SEO | Os 7 artigos possuem títulos próprios e diferentes entre si. |
| Meta descriptions | Os 7 artigos possuem descrições próprias e diferentes entre si. |
| Canônicas | Cada artigo emite uma única canonical apontando para sua própria URL no domínio HTTPS com `www`. |
| Sitemap | Todos os 7 artigos publicados constam no sitemap, que responde com HTTP 200. |
| Rastreamento | O `robots.txt` permite as páginas públicas e restringe `/admin/` e `/auth/`. |
| Indexação | Os artigos emitem `index, follow` para robôs e Googlebot. Não foi encontrado cabeçalho `X-Robots-Tag` restritivo nas páginas públicas verificadas. |
| Open Graph dos artigos | Título, descrição, URL e tipo `article` correspondem à publicação. Cada artigo aponta para sua imagem de compartilhamento ou sua capa existente. |
| Imagens | Todas as imagens referenciadas responderam com HTTP 200 e puderam ser decodificadas. As imagens dos artigos têm 1672 × 941 pixels; a imagem padrão da marca tem 1200 × 630 pixels. |

As publicações verificadas foram:

| Artigo | Fonte do título SEO | Fonte da meta description | Canonical, sitemap, indexação e Open Graph |
| --- | --- | --- | --- |
| [Casei sem mudar meu nome: posso incluir o sobrenome do meu marido depois?](https://www.alteracaodenomenobrasil.com.br/artigos/casei-sem-mudar-meu-nome-incluir-sobrenome-depois) | Campo SEO | Campo SEO | Corretos |
| [Mudei meu nome por decisão judicial nos EUA (Court Order): como alterar no Brasil?](https://www.alteracaodenomenobrasil.com.br/artigos/mudei-meu-nome-por-decisao-judicial-nos-eua-court-order-como-alterar-no-brasil) | Campo SEO | Campo SEO | Corretos |
| [Casei no exterior: como mudar meu sobrenome no Brasil](https://www.alteracaodenomenobrasil.com.br/artigos/casei-no-exterior-como-mudar-meu-sobrenome-no-brasil) | Título da publicação, pelo fallback existente | Campo SEO | Corretos |
| [Como tirar o sobrenome do ex-marido depois de um divórcio no exterior?](https://www.alteracaodenomenobrasil.com.br/artigos/divorciei-no-exterior-voltei-ao-nome-de-solteira) | Campo SEO | Campo SEO | Corretos |
| [Green Card com nome de casada e passaporte brasileiro com nome de solteira: o que fazer?](https://www.alteracaodenomenobrasil.com.br/artigos/green-card-nome-de-casada-passaporte-brasileiro-nome-de-solteira) | Campo SEO | Campo SEO | Corretos |
| [Casei nos Estados Unidos: a certidão de casamento americana muda meu nome no Brasil?](https://www.alteracaodenomenobrasil.com.br/artigos/casei-nos-estados-unidos-e-mudei-de-sobrenome) | Campo SEO | Resumo da publicação, pelo fallback existente | Corretos |
| [Mudei meu nome no exterior: como atualizar meu nome no Brasil?](https://www.alteracaodenomenobrasil.com.br/artigos/mudei-meu-nome-no-exterior-como-atualizar-meu-nome-no-brasil) | Campo SEO | Campo SEO | Corretos |

Os dois fallbacks acima já produziam metadados próprios no HTML. Portanto, esses campos opcionais vazios não significam ausência de título ou descrição, e não exigiram alteração dos artigos.

O domínio sem `www` redireciona para a versão com `www`, compatível com as canônicas existentes. Nenhum endereço de página foi alterado.

## Validação e preservação do site

- Compilação de produção concluída com sucesso (`npm run build`).
- Verificação de tipos concluída com sucesso (`npm run typecheck`).
- Formatação dos dois arquivos alterados verificada com Prettier.
- Respostas HTTP da versão compilada local verificadas para a página inicial, a central de artigos, os 7 artigos, o sitemap e o `robots.txt`.
- Metadados no `<head>` confirmados para o robô de compartilhamento do Facebook na página inicial, em `/artigos` e em um artigo.
- Conteúdo de `<main>` da página inicial e dos 7 artigos comparado com o site publicado e preservado. Conteúdo de `/artigos` também confirmado como idêntico em requisições do robô de compartilhamento.
- Nenhum artigo, slug, imagem publicada, componente visual ou folha de estilos foi alterado. O banco foi utilizado somente para consultas públicas.
- Nenhuma solicitação de indexação foi feita ou modificada no Google Search Console. A revisão não encontrou falha técnica nos artigos que justificasse alterá-los por ainda não estarem indexados.

As mudanças de código estão restritas a `src/app/layout.tsx` e `src/app/(public)/artigos/page.tsx`, registradas no commit `935c75c93d03abe7862a583541348767690f9ef9`.

Situação da publicação: alterações concluídas e validadas no projeto local. O envio para `origin/main` não foi concluído porque o Git não dispõe de autenticação válida para o GitHub neste computador. Portanto, a atualização no domínio público ainda está pendente. Após autenticar o Git, o commit acima pode ser enviado pelo fluxo existente de publicação da Vercel.
