# inicio-do-sonho-api

API em Python com FastAPI, organizada para crescimento sustentável.

## Requisitos

- Python 3.12+
- Opcional: Docker

## Instalação

```powershell
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install --upgrade pip
pip install -e ".[dev]"
copy .env.example .env
```

## Execução

```powershell
uvicorn app.main:app --app-dir src --reload
```

Documentação:

- Swagger: http://localhost:8000/docs
- OpenAPI: http://localhost:8000/openapi.json

## Testes

```powershell
pytest
```

## Docker

```powershell
copy .env.example .env
docker compose up --build
```
