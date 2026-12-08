# Progresso do Adler Catalog

## 2026-12-07 · Primeiro incremento da v0.1.0

**Branch** `feat/catalog-core-foundation`

A stack aprovada para o núcleo é TypeScript estrito com Vitest. A versão de Node usada na verificação local foi 26.14.0. Antes de cada nova etapa, apresentar o plano e aguardar aprovação. Consultar o responsável antes de implementar decisões importantes de arquitetura ou de semântica bibliográfica.

### Entregas

- RF-002, RN-003 e RN-018. O caso de uso consulta as entradas de uma coleção por uma interface de leitura e devolve uma cópia ordenada pelo número histórico, preservando o texto original. Os testes usam um repositório em memória.
- RN-011. A construção do destino de uma recomendação aceita uma obra ou um grupo de obras. A função rejeita destinos ambíguos e ausentes.
- O README descreve a instalação e os comandos de teste e checagem de tipos.

### Verificação local

- `npm ci --offline --no-audit` reinstalou as dependências a partir do lockfile com o cache local.
- `npm test` passou nos sete cenários. Três cobrem ordem e texto, isolamento entre coleções e coleção vazia. Quatro cobrem as combinações de destino da recomendação.
- `npm run typecheck` passou com TypeScript em modo estrito.

### Em aberto

A escolha do autor de referência para ordenação alfabética e o alcance da busca por obras em grupos continuam pendentes de decisão. A validação da RN-011 no PostgreSQL está prevista para a v0.2.0.

## 2026-12-07 · Unicidade das entradas históricas (RN-002)

**Branch** `feat/validate-collection-entry-uniqueness`, criada a partir da `main` após a integração do PR #10.

A função de domínio `validateUniqueCollectionEntries` verifica a combinação de coleção e número em uma passagem pelo lote. Ao encontrar a primeira repetição, lança `DuplicateCollectionEntryError` com os campos `collectionId` e `number`. O mesmo número pode aparecer em coleções diferentes. A validação preserva a ordem recebida e o texto original.

Os sete novos cenários cobrem lote vazio, entrada única, números distintos, repetição entre coleções, duplicatas com texto igual ou diferente e a ordem de detecção dos conflitos. Os 14 testes passaram com `npm test`. A checagem `npm run typecheck` também passou.

A garantia deste incremento abrange o lote recebido. A restrição de unicidade no PostgreSQL está prevista para a v0.2.0. A política de reimportação (RN-030) segue pendente.

## 2026-12-07 · Autores de uma entrada histórica (RF-005 e RN-005)

**Branch** `feat/collection-entry-authors`, criada a partir da `main` após a integração do PR #11.

O caso de uso `getCollectionEntryAuthors` consulta os autores pelo identificador da coleção e pelo número histórico da entrada. O repositório fornece todos os autores na ordem da fonte, e a consulta preserva essa ordem. Cada associação traz o identificador e o nome do autor e indica se ele recebeu a marca `**` naquela entrada. A consulta devolve `[]` para uma entrada sem autores e `null` quando a entrada não existe.

Os quatro novos testes em memória cobrem coautores na sequência Z–A, números históricos compartilhados entre coleções, marcadores diferentes para o mesmo autor e a distinção entre entrada sem autores e entrada inexistente. Os 18 testes passaram com `npm test`, e `npm run typecheck` passou em modo estrito.

A representação da ordem da fonte no PostgreSQL fica para a v0.2.0. A escolha do autor de referência para a ordenação A–Z continua em aberto.

## 2026-12-07 · Unicidade de autores por entrada (RN-007)

**Branch** `feat/validate-collection-entry-authors`, criada a partir da `main` após a integração do PR #12.

O validador de domínio `validateUniqueCollectionEntryAuthors` percorre o lote na ordem recebida. Ao encontrar a primeira repetição do par `(collectionEntryId, authorId)`, lança `DuplicateCollectionEntryAuthorError` com os dois IDs, mesmo que os marcadores sejam diferentes. Cada entrada pode reunir vários autores, e o mesmo autor pode aparecer em entradas distintas.

Os seis novos testes cobrem lote vazio, coautoria, reutilização de autor em outra entrada, duplicatas com marcadores iguais ou diferentes e a ordem de detecção. Os 24 testes passaram com `npm test`. A checagem `npm run typecheck` também passou.

A validação se aplica ao lote recebido. A chave composta no PostgreSQL fica para a v0.2.0.

## 2026-12-07 · Recomendações de uma entrada histórica (RF-007 e RF-008)

**Branch** `feat/collection-entry-recommendations`, criada a partir da `main` após a integração do PR #13.

`getCollectionEntryRecommendations` consulta as indicações explícitas pelo identificador da coleção e pelo número histórico da entrada. A consulta preserva a sequência recebida do repositório. Cada recomendação identifica seu destino com `RecommendationTarget` e traz o nome da obra ou do grupo, o qualificador e o marcador `*` da indicação.

Os quatro novos testes em memória cobrem grupo e obra destacados separadamente, indicação exclusiva de grupo, isolamento entre coleções e a distinção entre entrada sem recomendações (`[]`) e entrada inexistente (`null`). Os 28 testes passaram com `npm test`, e `npm run typecheck` passou em modo estrito.

## 2026-12-07 · Biografia e anos de vida dos autores (RF-006)

**Branch** `feat/collection-entry-author-biographies`, criada após a integração do PR #14.

A consulta de autores inclui biografia, nacionalidade e anos de nascimento e morte. Cada campo admite `null` de forma independente. O tipo `HistoricalYear` associa o ano à precisão `exact` ou `approximate`, sustentada pela fonte ou pela curadoria. Datas desconhecidas, intervalos sem ano único e anos legados de precisão desconhecida resultam em `null` no contrato de leitura.

Os testes em memória cobrem ano negativo aproximado, ano exato, dados parciais ou ausentes e o mesmo autor com marcadores diferentes em duas entradas. Os 29 testes passaram com `npm test`, e `npm run typecheck` passou em modo estrito. A representação no PostgreSQL fica para a v0.2.0 e a formatação visual para a v0.3.0.

## 2026-12-07 · Detalhes de uma entrada histórica (RF-004 e RF-009)

**Branch** `feat/collection-entry-details`, criada a partir da `main` após a integração do PR #15.

`getCollectionEntryDetails` consulta uma entrada pelo identificador da coleção e pelo número histórico. A resposta reúne a transcrição integral, os autores e as recomendações explícitas na ordem da fonte. Cada lista pode estar vazia. Uma chave inexistente devolve `null`.

Os seis novos testes em memória verificam a preservação de espaços, quebras de linha e marcadores, a ordem dos coautores e das recomendações, a precisão dos anos, os qualificadores, o isolamento entre coleções e as entradas com listas vazias. Os 35 testes passaram com `npm test`, e `npm run typecheck` passou em modo estrito. O adaptador PostgreSQL fica para a v0.2.0 e o controle visual de expansão para a v0.3.0.

## 2026-12-07 · Aceite do domínio v0.1.0 (RN-008 a RN-010)

Os validadores de obras, autores e grupos informam os dois IDs da primeira associação repetida. Os testes aceitam obras sem autores, coautoria, autoria em várias obras e participação em vários grupos. Os 40 testes passaram com `npm test`, e `npm run typecheck` passou em modo estrito.

## 2026-12-07 · Primeira leitura em PostgreSQL com Drizzle

A migration inicial cria nove tabelas e garante as chaves históricas, as associações únicas, a posição de cada item na lista e um destino por recomendação. Para nascimento e morte, o banco exige que o ano e a precisão sejam preenchidos juntos. O adaptador de detalhes lê a entrada e suas duas listas em uma transação de leitura com isolamento `REPEATABLE READ`.

A suíte aplicou a migration a um banco PostgreSQL vazio e consultou a entrada #10 em duas coleções. A comparação integral verificou espaços, tabulação, quebras de linha, ordem dos dois coautores e das duas recomendações, marcadores, qualificadores e precisão dos anos. Também passaram os casos de listas vazias, chave inexistente e rejeição de dados inválidos. Passaram os 13 testes de integração, os 40 testes unitários e a checagem de tipos.

## 2026-12-08 · Importação da coleção de 1972

O comando `npm run import:1972` carrega as 137 entradas do Apêndice A de *Como Ler Livros* (1972) em uma transação, com transcrição, autores, obras, grupos, recomendações e a nota da entrada 114.

A política editorial aprovada para RN-029 e RN-030 preserva entradas existentes. A reexecução sem divergência de transcrição ou nota pode preencher entradas faltantes. Se houver conflito, o comando mantém a coleção intacta e relata a entrada e as duas versões. Correções de autoria, grupos e marcadores passam por revisão editorial explícita.

Em PostgreSQL 17 descartável, a migração aplicou com sucesso, a primeira execução inseriu 137 entradas e a segunda inseriu zero. Um conflito simulado na entrada 114 retornou as duas versões em JSON, preservou a revisão e encerrou com código `1`. Também passaram os 15 testes de integração, os 40 testes unitários e a checagem de tipos.
