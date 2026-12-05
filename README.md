# À mesa — meu caderno de receitas

Aplicação web responsiva para registrar, descobrir e guardar receitas.

## Desenvolvimento
Abra index.html para testar o modo local (não precisa de build). As receitas locais ficam no navegador. A publicação online será feita em etapa posterior.

## Configurar os serviços na nuvem
1. Crie um projeto no Supabase, sem contratar plano pago sem autorização.
2. Aplique a migração em supabase/migrations/202612050001_recipes.sql ao banco PostgreSQL. Ela cria as tabelas, políticas de acesso por usuário (RLS) e limite diário de pesquisa.
3. Na constante CONFIG de index.html, preencha a URL do projeto e a chave **publishable** (ou anon legada). Nunca coloque service_role, senha do banco ou chaves privadas no código.
4. Habilite autenticação por email e senha; configure a URL de redirecionamento para o domínio que será publicado, depois de escolhê-lo.
5. A busca integrada usa a API pública do Wikilivros em português, sem chave ou assinatura. Não é necessário configurar o Brave nem implantar sua função para este fluxo. Links externos ampliam a descoberta de receitas.
6. Teste com dois usuários distintos, verificando que cada conta vê apenas suas próprias receitas. Teste cadastro, favoritos, exclusão, sincronização entre navegadores e busca real.

A primeira sessão não importa o caderno local automaticamente: use Minha conta > Importar caderno local. Alterações pendentes ficam em cache por conta, com retry ao voltar online. Alterações simultâneas na mesma receita seguem a última gravação; registros diferentes são sincronizados separadamente. O aplicativo consulta a nuvem ao abrir, retornar à janela e a cada 30 segundos; não publica nada nesta etapa.

## Instalação e validação
O manifest e o service worker estão preparados para hospedagem HTTPS. Em navegadores compatíveis, use Instalar aplicativo; no iOS, use Compartilhar > Adicionar à Tela de Início. Depois de uma visita online, o shell pode abrir offline; a busca e a sincronização exigem conexão. O cache do service worker não armazena respostas do banco.

Auditoria realizada no painel Supabase em 05/12/2026: RLS ativa em recipes (4 políticas) e recipe_search_quota (0 políticas, acesso direto negado); leitura anônima negada nas duas tabelas. Cadastro, favoritos e exclusão foram validados em teste simulado do cliente. Login real, sincronização entre aparelhos, instalação e teste visual em HTTPS ainda pendentes.
