# Mithidle

Mithidle é um jogo idle de navegador em pixel art. Esta base implementa a Fase 0: página inicial, API de saúde, ambiente local e wiki editorial em rascunho. O nome ainda requer verificação de marca.

## Requisitos

- Docker Desktop com Docker Compose v2, ou Node.js 22+ e Python 3.12+ para execução individual.

## Executar localmente

Na raiz do repositório (`mithidle`):

```sh
docker compose up --build
```

- Página: http://localhost:5174
- API: http://localhost:8001/health
- OpenAPI: http://localhost:8001/docs
- PostgreSQL roda apenas na rede interna do Compose para evitar conflito com serviços locais na porta 5432. Acesse com `docker compose exec db psql -U mithidle_local -d mithidle`.

Para encerrar: `docker compose down`. Os dados locais ficam no volume `mithidle-postgres`; para removê-los intencionalmente use `docker compose down -v`.

### Execução sem Docker

Terminal 1:

```sh
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Terminal 2:

```sh
cd frontend
npm install
npm run dev
```

O banco só é iniciado pelo Compose nesta fase; a rota de saúde não depende dele.

## Verificação automatizada

Frontend:

```sh
cd frontend
npm ci
npm run build
```

API:

```sh
cd backend
pip install -r requirements.txt -r requirements-dev.txt
pytest -q
```

## Estrutura

- `frontend/`: React, TypeScript e Vite; interface responsiva inspirada em RPGs portáteis 2D da era GBA, com mapa em tiles de pixel art original.
- `backend/`: FastAPI e teste automatizado de `/health`; dependências para SQLAlchemy, Alembic e PostgreSQL.
- `wiki/`: páginas com IDs estáveis derivadas do catálogo candidato. Todas começam como rascunho sem fontes verificadas.
- `docs/reference/`: documento de referência recebido para o projeto.
- `SPEC.md`: escopo e requisitos do jogo.

## Agentes do Claude Code

Subagentes do projeto ficam em `.claude/agents/` e são carregados pelo Claude Code ao abrir esta pasta. O Claude delega a eles pela descrição; também é possível pedir pelo nome ("use o gba-art-director para revisar esta tela").

| Agente | Papel | Edita? |
| --- | --- | --- |
| `gba-art-director` | Estilo pixel art inspirado em RPGs portáteis da era GBA: tiles, paletas de 15 bits, sprites, escala inteira; impede cópia de Pokémon ou outros jogos | Sim |
| `pixel-ui-engineer` | Frontend React/TypeScript: mapa em tiles, diálogos, menus, i18n, mobile | Sim |
| `idle-systems-designer` | Economia, missões, progressão offline e tutorial, com simulações em `docs/design/` | Sim |
| `fastapi-backend-engineer` | API, banco, migrações, servidor autoritativo, claims idempotentes, testes | Sim |
| `game-security-reviewer` | Revisão de trapaça, duplicação de recursos, IDOR e autenticação | Não |
| `mythology-wiki-editor` | Pesquisa com fontes verificáveis e revisão cultural da wiki | Sim (só `wiki/`) |
| `qa-playtester` | Build, testes, fluxo no navegador desktop/mobile e critérios de aceite | Não |

Os agentes com memória de projeto (`gba-art-director`, `idle-systems-designer` e `mythology-wiki-editor`) guardam decisões em `.claude/agent-memory/`, que pode ser versionado.

## Verificações registradas

- 2026-12-21: `docker compose config -q` sem erros após corrigir o volume do PostgreSQL (`mithidle-postgres`) e isolar `node_modules` do container web com volume anônimo. A subida completa (`docker compose up --build`) não foi executada nesta verificação.
- 2026-12-21: wiki regenerada com 266 entradas, todas em rascunho: adicionadas as entradas da lista Cristã, removidos pontos finais dos nomes e índice agrupado por tradição na ordem do `SPEC.md`. A seção Aborígene australiana segue sem entradas, por definição do SPEC.

## Pendências

A Fase 0 não implementa contas, equipes, missões, saldos, progressão offline ou recompensas. A API ainda não conecta ao banco nem implementa autenticação, limites de requisição ou dados do jogo. Antes das fases seguintes: integrar persistência e migrações, ampliar testes, verificar fontes e licenças da wiki e validar a marca. Não há pagamentos, marketplace ou saques.
