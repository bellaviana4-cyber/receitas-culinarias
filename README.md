# À mesa — meu caderno de receitas

Aplicação web responsiva para registrar, descobrir e guardar receitas.

## Desenvolvimento
Abra index.html para testar o modo local (não precisa de build). As receitas locais ficam no navegador. A publicação online será feita em etapa posterior.

## Configurar os serviços na nuvem
1. Crie um projeto no Supabase, sem contratar plano pago sem autorização.
2. Aplique a migração em supabase/migrations/202612050001_recipes.sql ao banco PostgreSQL. Ela cria as tabelas, políticas de acesso por usuário (RLS) e limite diário de pesquisa.
3. Na constante CONFIG de index.html, preencha a URL do projeto e a chave **publishable** (ou anon legada). Nunca coloque service_role, senha do banco ou chaves privadas no código.
4. Habilite autenticação por email e senha; configure a URL de redirecionamento para o domínio que será publicado, depois de escolhê-lo.
5. Crie uma chave Brave Search API e configure-a como segredo BRAVE_SEARCH_API_KEY no Supabase (não no GitHub). Avalie o plano e eventuais custos antes de ativar.
6. Faça deploy da Edge Function recipe-search. Ela valida o usuário no Supabase Auth e consulta o Brave no servidor. O limite padrão é 30 buscas por usuário/dia; não substitui limites orçamentários do provedor.
7. Teste com dois usuários distintos, verificando que cada conta vê apenas suas próprias receitas. Teste cadastro, favoritos, exclusão, sincronização entre navegadores e busca real.

A primeira sessão não importa o caderno local automaticamente: use Minha conta > Importar caderno local. Alterações pendentes ficam em cache por conta, com retry ao voltar online. Alterações simultâneas na mesma receita seguem a última gravação; registros diferentes são sincronizados separadamente. O aplicativo consulta a nuvem ao abrir, retornar à janela e a cada 30 segundos; não publica nada nesta etapa.
