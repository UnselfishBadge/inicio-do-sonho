# inicio-do-sonho-api

Aplicação full-stack com API em Python/FastAPI e interface React + TypeScript + Vite.

## Requisitos

- Python 3.12+
- Node.js 20.19+ ou 22.12+
- Opcional: Docker

## API

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -e ".[dev]"
copy .env.example .env
uvicorn app.main:app --app-dir src --reload
```

## Front-end

Em outro terminal, na raiz do projeto:

```powershell
cd frontend
copy .env.example .env
npm install
npm run dev
```

O Vite encaminha chamadas `/api` para `http://localhost:8000`. Inicie a API
antes de abrir a interface.

## Endpoints e documentação

- Interface: http://localhost:5173
- Swagger: http://localhost:8000/docs
- OpenAPI: http://localhost:8000/openapi.json

## Testes da API

Na raiz do projeto:

```powershell
pytest
```

## Build do front-end

```powershell
cd frontend
npm run build
```

## Docker

Na raiz do projeto:

```powershell
copy .env.example .env
docker compose up --build
```
