# Java em prática

Site de estudos para evoluir de Java 21 até Spring Boot, com desafios de 15 minutos.

## Site publicado

https://java-pratica-pedro-reis.dampchina5.chatgpt.site/

## Funcionalidades

- 31 desafios progressivos de Java, APIs REST, JPA, validação, testes e Spring Security.
- Objetivos, código inicial, dicas, critérios e soluções comentadas.
- Progresso por módulo, anotações e histórico por usuário.
- Revisões sugeridas, referências oficiais e cronômetro.
- Atalho para continuar as correções no chat.

Os lembretes diários são uma automação do ChatGPT configurada separadamente. Clonar este repositório não instala nem transfere essa automação. O site não envia push por conta própria. Os status e anotações não são sincronizados com o histórico da conversa.

## Tecnologias

React 19, TypeScript, Vinext, Vite, Cloudflare Workers, D1 e Drizzle ORM. Vinext oferece compatibilidade com a estrutura App Router. Os exemplos Java são conteúdo educacional, não o backend que executa o site.

## Executar localmente

Requer Node.js 22.13 ou superior e npm.

```bash
npm ci
npm run build
```

Crie a tabela no banco local antes de usar o progresso.

```bash
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_panoramic_firedrake.sql
npm run dev
```

Abra o endereço exibido pelo terminal, normalmente http://localhost:5173. No perfil local portátil, use o link Entrar para ativar a identidade de desenvolvimento. Essa simulação é restrita ao desenvolvimento local. Na publicação privada, a autenticação é fornecida pela plataforma ChatGPT Sites.

Se o banco estiver vazio, o painel usa o ponto de partida das respostas revisadas no chat. Alterar um status ou anotação salva o estado na conta autenticada. O botão de conclusão fica desativado quando o carregamento autenticado falha.

## Estrutura principal

| Arquivo | Finalidade |
| --- | --- |
| app/dashboard.tsx | Interface, filtros, cronômetro, revisões e progresso |
| app/challenges.json | Conteúdo dos 31 desafios |
| app/preparation.ts | Preparação e exemplos Maven/Java |
| app/globals.css | Estilo e adaptação ao celular |
| app/api/progress/route.ts | Leitura e gravação do progresso autenticado |
| app/chatgpt-auth.ts | Integração de identidade com ChatGPT |
| db/schema.ts | Modelo da tabela de progresso |
| drizzle/ | Migração inicial do banco |
| worker/index.ts | Entrada do Worker de produção |
| .openai/hosting.json | Identidade do site e declaração do banco D1 |

## Guardar no GitHub

Extraia este ZIP e abra um terminal dentro da pasta java-em-pratica. Crie um repositório vazio no GitHub e execute os comandos abaixo, substituindo o endereço pelo seu repositório real.

```bash
git init
git add .
git commit -m "feat: adiciona plataforma Java em pratica"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

## Publicação e dados

O projeto mantém a configuração do site existente. Fazer push no seu GitHub guarda o código. A publicação no ChatGPT Sites ocorre pelo fluxo de publicação dessa plataforma. Outra hospedagem exige adaptar autenticação e provisionar um banco D1 equivalente.

O arquivo .openai/hosting.json contém identificadores de configuração, sem credenciais. Os scripts e arquivos vendor fazem parte do suporte do projeto e devem ser mantidos. Os arquivos de dependências, caches, banco local, credenciais e histórico Git ficam fora deste ZIP.

## Validação realizada

O código publicado passou por TypeScript e build. A navegação e a busca foram inspecionadas no navegador. A gravação autenticada de progresso após login não foi verificada de ponta a ponta. Os exemplos Java são exercícios para execução no ambiente do aluno.
