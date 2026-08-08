# Login Forms

FastAPI + PostgreSQL + SQLAlchemy authentication demo with a vanilla JS frontend.

## Features

- Register new users with bcrypt password hashing
- Login with email or username
- JWT issuance on register/login
- Protected `/me` endpoint
- Frontend stores JWT in `localStorage`
- Protected requests send `Authorization: Bearer <token>`
- Logout clears the token

## Backend

The API expects a PostgreSQL database URL. Set it with `DATABASE_URL`.

Example:

```bash
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/login_forms
SECRET_KEY=change-me
```

## Install

```bash
pip install -r requirements.txt
```

## Run

```bash
uvicorn project1.app:app --reload
```

Open the app at `http://127.0.0.1:8000/`.
