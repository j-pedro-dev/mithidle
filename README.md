# Mithidle

Mithidle é um jogo idle de navegador em pixel art. Esta base implementa a Fase 0: página inicial, API de saúde, ambiente local e wiki editorial em rascunho. O nome ainda requer verificação de marca.

## Requisitos

- Docker Desktop com Docker Compose v2, ou Node.js 22+ e Python 3.12+ para execução individual.

## Executar localmente

Na raiz do repositório (`mithidle`):

```sh
docker compose up --build
```

- Página: http://localhost:5173
- API: http://localhost:8000/health
- OpenAPI: http://localhost:8000/docs
- PostgreSQL local: `localhost:5432` (database `mithidle`, user `mithidle_local`; credencial exclusiva de desenvolvimento declarada no Compose).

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

- `frontend/`: React, TypeScript e Vite; tema pixelado responsivo e ilustração provisória em CSS.
- `backend/`: FastAPI e teste automatizado de `/health`; dependências para SQLAlchemy, Alembic e PostgreSQL.
- `wiki/`: páginas com IDs estáveis derivadas do catálogo candidato. Todas começam como rascunho sem fontes verificadas.
- `docs/reference/`: documento de referência recebido para o projeto.
- `SPEC.md`: escopo e requisitos do jogo.

## Pendências

A Fase 0 não implementa contas, equipes, missões, saldos, progressão offline ou recompensas. A API ainda não conecta ao banco nem implementa autenticação, limites de requisição ou dados do jogo. Antes das fases seguintes: integrar persistência e migrações, ampliar testes, verificar fontes e licenças da wiki e validar a marca. Não há pagamentos, marketplace ou saques.
