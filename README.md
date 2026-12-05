# À mesa · Meu caderno de receitas

> Receitas, histórias e memórias — um cantinho para descobrir sabores e guardar o que vale a pena repetir.

**[Acesse o aplicativo](https://bellaviana4-cyber.github.io/receitas-culinarias/)**

## Sobre o projeto

O À mesa nasceu de uma lembrança de infância: os cadernos de receitas que minha mãe e minha avó mantinham, anotando os pratos que faziam e gostavam, suas adaptações e o jeito de preparar cada um. A ideia é preservar esse hábito em um formato digital, reunindo em um único lugar receitas pessoais, descobertas da internet e memórias de família.

O objetivo é tornar a organização culinária tão simples quanto abrir um caderno, mas com a praticidade de pesquisar, filtrar, favoritar e acessar de diferentes dispositivos.

## O que é possível fazer

- **Início:** descobrir ideias e navegar por ocasiões.
- **Meu caderno:** criar, editar e organizar receitas por ingredientes, categoria e ocasião (refeições ou cafés da manhã/tarde).
- **Explorar:** pesquisar automaticamente em 11 fontes culinárias pelo Google Programmable Search, incluindo TudoGostoso, Receitas Globo, Receiteria, Panelinha e Receitas Nestlé.
- **Importar:** ao guardar uma receita online, tentar preencher ingredientes, preparo, tempo e porções a partir dos dados estruturados da fonte. É possível editar tudo antes de salvar, ou guardar somente o link e completar manualmente.
- **Modo cozinha:** marque ingredientes e avance pelo preparo etapa por etapa.
- **Porções:** ajuste quantidades iniciais (números, frações, decimais e intervalos), mantendo a receita original. Medidas ambíguas e quantidades a gosto devem ser revisadas.
- **Compras:** reúna receitas e marque os ingredientes já comprados; itens ficam agrupados por receita, nas porções escolhidas.
- **Fotos próprias:** selecione uma imagem do aparelho, que será compactada em JPEG e armazenada junto à receita. Uma foto por receita, no máximo cerca de 100 KB codificados.
- **Avaliações:** registre uma nota de 1 a 5 estrelas e comentários sobre o que gostou ou mudaria.
- **Favoritos:** reunir as receitas preferidas.
- **Família:** identificar e preservar receitas com significado afetivo.
- **Sincronização:** entrar na mesma conta em diferentes dispositivos para acessar o próprio caderno.

A busca utiliza o índice dos sites selecionados e pode apresentar anúncios. A importação requer uma conta e depende da disponibilidade de metadados Recipe (JSON-LD) na página; não contorna bloqueios de sites nem garante preenchimento completo. A fonte original permanece registrada.

## Como funciona

| Componente | Tecnologia | Função |
|---|---|---|
| Interface | HTML, CSS e JavaScript | Navegação responsiva, cadastro e filtros |
| Hospedagem | GitHub Pages | Aplicação estática em HTTPS |
| Banco | Supabase / PostgreSQL | Armazenamento de receitas por conta |
| Autenticação | Supabase Auth | Login por e-mail e senha |
| Pesquisa | Google Programmable Search Element | Resultados de múltiplas fontes |
| Importação | Supabase Edge Function (Deno / TypeScript) | Consulta e extração de metadados das páginas |
| PWA | Manifest e Service Worker | Instalação e acesso ao aplicativo em navegadores compatíveis |

### Dados e privacidade

Cada receita pertence à conta que a registrou. O banco usa Row Level Security (RLS) para restringir leitura e alterações ao proprietário. A chave publishable é pública; credenciais administrativas nunca devem ser incluídas no frontend.

A importação usa autenticação, uma lista de domínios autorizados, limite diário de 30 consultas por usuário, timeout e limite de tamanho da resposta. Apenas campos vazios são preenchidos; nenhum texto é gerado ou inventado quando a fonte não fornece dados.

O modo local mantém receitas no navegador. Para migrá-las, entre na conta e use **Minha conta > Importar caderno local**. Alterações pendentes são reenviadas quando a conexão retorna; conflitos de edição simultânea da mesma receita seguem a última gravação. A sincronização ocorre ao abrir a aplicação, voltar à janela e periodicamente.

## Desenvolvimento e implantação

1. Abra `index.html` para explorar o modo local, ou utilize um servidor HTTP local.
2. Configure um projeto Supabase e aplique `supabase/migrations/202612050001_recipes.sql`.
3. Configure a URL e a chave publishable na constante `CONFIG` e a URL de autenticação correspondente à hospedagem.
4. Crie um mecanismo de pesquisa programável do Google com as fontes desejadas e configure `CSE_ID`.
5. Implante `supabase/functions/recipe-import/index.ts` como Edge Function `recipe-import`. Ajuste a origem CORS para o domínio de produção. Mantenha a validação do usuário e as políticas do banco.
6. Publique o conteúdo da raiz da branch principal no GitHub Pages.

A função legada `recipe-search` não é necessária para a busca atual. Nenhuma assinatura paga foi contratada para o projeto; aplicam-se os limites dos planos gratuitos.

## Instalação no celular

Abra o endereço do aplicativo no navegador e use **Instalar aplicativo** ou **Adicionar à tela inicial**, conforme o aparelho. O shell pode abrir offline após uma visita online, mas pesquisa, importação e sincronização exigem internet.

## Validação e próximos passos

A publicação HTTPS, pesquisa online com múltiplas fontes e abertura do formulário a partir dos resultados foram testadas. A autenticação apresentou estado sincronizado no navegador; teste completo entre aparelhos permanece pendente. A importação foi implementada e implantada, com disponibilidade dependente de cada fonte.

Possíveis evoluções: planejamento semanal, várias fotos por receita e consolidação inteligente de ingredientes compatíveis na lista de compras. A nova versão inclui modo cozinha, porções, compras, foto própria e avaliação; o ajuste de quantidades foi validado com exemplos de frações, decimais e intervalos.

---

Feito para guardar um pedacinho da nossa história.
