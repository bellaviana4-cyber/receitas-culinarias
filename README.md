# À mesa

> meu caderno de receitas

**[Acesse o aplicativo](https://bellaviana4-cyber.github.io/receitas-culinarias/)**

## Sobre o projeto

Desde pequena, lembro dos cadernos de receitas da minha mãe e da minha avó. Neles, elas anotavam as receitas que faziam, as que gostavam e até algumas adaptações que iam fazendo com o tempo.

Foi daí que surgiu a ideia do À mesa: criar o meu próprio caderno de receitas, mas em um formato digital. Queria ter um lugar onde pudesse guardar tanto as receitas da minha família quanto aquelas que encontro na internet e quero testar, além de registrar como elas ficaram e o que faria diferente da próxima vez.

Com o tempo, fui adicionando outras funcionalidades para facilitar também a organização das refeições e das compras do dia a dia. A ideia é conseguir fazer tudo isso em um só lugar, tanto pelo computador quanto pelo celular.

## O que dá para fazer no À mesa?

### Meu caderno

- Cadastrar, editar e excluir receitas, com ingredientes, modo de preparo, tempo, porções, fotos e anotações.
- Organizar as receitas por tipo de prato e ocasião (refeições ou cafés da manhã e da tarde).
- Buscar pelo nome do prato ou pelos ingredientes.
- Favoritar receitas, identificar as receitas de família e marcar o que já testei ou ainda quero experimentar.
- Criar coleções personalizadas, como sobremesas favoritas, jantares especiais ou receitas para testar. Uma mesma receita pode fazer parte de mais de uma coleção.
- Criar uma versão adaptada de uma receita sem alterar a original.
- Usar o **Me surpreenda** para sortear uma receita do caderno quando não sei o que cozinhar.

### Explorar e adicionar receitas

Também dá para procurar receitas diretamente no aplicativo, sem precisar abrir vários sites diferentes.

A busca reúne resultados de fontes culinárias como TudoGostoso, Receitas Globo, Receiteria, Panelinha e Receitas Nestlé, entre outras. Posso guardar ou favoritar um resultado e, quando o site disponibiliza os dados necessários, importar automaticamente os ingredientes, o preparo, o tempo e o rendimento.

Também posso criar uma receita do zero, colar o texto de uma receita que encontrei ou guardar apenas o link para preencher as informações depois. A importação automática por link exige uma conta e depende dos dados disponíveis na página original; nem sempre todos os campos serão preenchidos. A pesquisa pode apresentar anúncios.

### Na hora de cozinhar

- **Modo cozinha:** marcar os ingredientes conforme separo ou utilizo cada um e acompanhar o preparo passo a passo.
- **Ajuste de porções:** aumentar ou diminuir o rendimento e recalcular as quantidades dos ingredientes, sem perder as medidas da receita original. Medidas ambíguas e quantidades a gosto precisam ser conferidas manualmente.
- **Temporizador:** acompanhar o tempo de preparo no próprio aplicativo e receber um aviso quando terminar, enquanto o app estiver aberto. O modo cozinha também tenta manter a tela ativa, quando o dispositivo permite.
- **Conversor de medidas:** converter xícaras, colheres, mililitros e litros. A conversão de volume para peso depende do ingrediente e não é feita automaticamente.

### Organização da semana

- **Minha semana:** planejar o café da manhã, almoço, lanche e jantar de cada dia, escolhendo receitas do caderno e suas porções.
- **Lista de compras:** reunir os ingredientes das receitas escolhidas ou gerar uma lista a partir do planejamento semanal, com as quantidades ajustadas e itens marcáveis durante as compras. Os ingredientes são agrupados por receita para evitar somar medidas incompatíveis.
- **Minha despensa:** registrar os ingredientes que tenho em casa, acompanhar as datas de validade e encontrar receitas que utilizem esses ingredientes. As sugestões são baseadas na correspondência dos nomes, sem verificar se a quantidade em estoque é suficiente. A lista de compras também indica ingredientes que parecem já estar na despensa.

### Diário culinário

Uma das partes que mais gosto da ideia do aplicativo é poder voltar às receitas e lembrar de como foi prepará-las.

Posso registrar a data de cada preparo, adicionar uma foto do resultado, dar uma nota de 1 a 5 estrelas e anotar o que gostei ou mudaria da próxima vez. Assim, consigo acompanhar o histórico de uma mesma receita sem sobrescrever as experiências anteriores. Também posso registrar uma foto própria e uma avaliação diretamente na receita.

### Acesso pelo celular e pelo computador

A proposta é usar o mesmo caderno em diferentes dispositivos. Para isso, basta entrar com a mesma conta.

As receitas, favoritos, fotos, anotações, avaliações, coleções, planejamento semanal, lista de compras, diário e despensa são sincronizados pela conta. Sem internet, as alterações ficam no navegador e são enviadas quando a conexão volta. A sincronização ocorre ao abrir o aplicativo, retornar à janela e periodicamente, a cada 30 segundos enquanto o aplicativo está aberto e sem um formulário ativo.

Também é possível utilizar o À mesa sem criar uma conta. Nesse caso, os dados ficam no navegador. Caso eu decida sincronizá-los depois, posso usar **Minha conta → Importar caderno local** para copiar as receitas e os ingredientes locais para a conta.

A interface se adapta a diferentes tamanhos de tela e o aplicativo pode ser instalado no celular pelo navegador. No menu de três pontinhos, ficam as opções de atualização, instalação (quando disponível) e exportação de uma cópia dos dados em JSON.

## Como o aplicativo foi desenvolvido

| Tecnologia | Onde é utilizada |
|---|---|
| HTML, CSS e JavaScript | Interface, navegação, filtros e funcionalidades do aplicativo |
| GitHub Pages | Hospedagem do site |
| Supabase / PostgreSQL | Armazenamento e sincronização dos dados |
| Supabase Auth | Cadastro e login por e-mail e senha |
| Google Programmable Search | Busca de receitas em diferentes sites |
| Supabase Edge Functions (Deno / TypeScript) | Importação dos dados estruturados das receitas |
| PWA (manifest e service worker) | Instalação pelo navegador, cache offline e atualização do aplicativo |

### Alguns detalhes sobre os dados

Os dados de cada conta são separados pelas políticas de acesso do Supabase (Row Level Security). A chave publishable é pública; credenciais administrativas não devem ser incluídas no frontend.

As fotos são compactadas antes de serem salvas. A importação por link consulta metadados Recipe (JSON-LD) de domínios autorizados, com autenticação, limite diário de 30 consultas por usuário, timeout e limite de tamanho da resposta. Somente campos vazios são preenchidos; informações que não estão disponíveis na fonte não são inventadas.

Em alterações simultâneas da mesma receita, prevalece a última gravação. A sincronização da despensa utiliza registros individuais no banco, separados das receitas na interface. Os testes completos de sincronização entre dois aparelhos ainda precisam ser realizados.

## Como executar o projeto

1. Abra o arquivo `index.html` para utilizar o modo local, ou execute um servidor HTTP local.
2. Configure um projeto no Supabase e aplique a migração `supabase/migrations/202612050001_recipes.sql`.
3. Preencha a URL e a chave publishable na constante `CONFIG` e configure a URL de autenticação correspondente à hospedagem.
4. Configure um mecanismo de pesquisa programável do Google e informe o identificador em `CSE_ID`.
5. Implante `supabase/functions/recipe-import/index.ts` como Edge Function `recipe-import`, com a origem CORS da hospedagem, mantendo a validação do usuário e as políticas de acesso.
6. Publique o conteúdo da branch principal pelo GitHub Pages.

A função legada `recipe-search` não é utilizada pela busca atual. O projeto utiliza os planos gratuitos dos serviços, sujeitos aos respectivos limites.

## Instalação no celular

Abra o [À mesa](https://bellaviana4-cyber.github.io/receitas-culinarias/) pelo navegador e selecione **Instalar aplicativo** ou **Adicionar à tela inicial**, dependendo do aparelho. Após uma visita online, a interface e os dados disponíveis localmente podem ser acessados offline. A pesquisa, a importação automática e a sincronização dependem de internet.

---

O À mesa é um projeto pessoal que pretendo continuar desenvolvendo conforme for usando e percebendo o que mais faz sentido para a minha rotina.
