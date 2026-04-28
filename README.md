# 📅 Agenda

Uma aplicação full-stack moderna para gerenciar contactos de forma simples e elegante.

## Visão Geral

**Agenda** permite criar, editar, pesquisar e excluir contactos com autenticação segura via JWT. O projeto é composto por um backend em **Django REST Framework** e um frontend em **Next.js**.

---

## Tecnologias

### Backend

- **Python** / **Django 6** + **Django REST Framework**
- **PostgreSQL** (SQLite em testes)
- **SimpleJWT** — autenticação via tokens JWT (access + refresh)
- **django-cors-headers** — CORS
- **uvicorn** — servidor ASGI

### Frontend

- **Next.js 16** / **React 19**
- **Tailwind CSS 4**
- **axios / fetch** com renovação automática de tokens
- **react-hot-toast** — notificações

---

## Estrutura do Projeto

```
agenda/
├── backend/
│   └── app/
│       ├── api/           # Configuração de rotas e permissões
│       ├── users/         # Gestão de utilizadores
│       ├── contactos/     # Gestão de contactos
│       ├── app/           # Configurações do Django
│       ├── manage.py
│       ├── Makefile
│       ├── .envExample    # Variáveis de ambiente de exemplo
│       └── requirements.txt
└── frontend/
    └── app/
        ├── app/
        │   ├── (auth)/    # Páginas de login e registo
        │   ├── (private)/ # Dashboard, contactos e perfil (requer auth)
        │   ├── components/ # Componentes reutilizáveis
        │   └── lib/       # Hooks e cliente de API
        ├── .env.local      # Variáveis de ambiente do frontend
        └── package.json
```

---

## API REST

Base URL: `http://localhost:8000/api`

### Autenticação

| Método | Endpoint         | Descrição                        |
| ------ | ---------------- | -------------------------------- |
| `POST` | `/auth/login/`   | Obter tokens de acesso e refresh |
| `POST` | `/auth/refresh/` | Renovar o access token           |

**Corpo do login:**

```json
{
  "username": "johndoe",
  "password": "minha_senha"
}
```

### Utilizadores

| Método  | Endpoint           | Descrição                       | Auth          |
| ------- | ------------------ | ------------------------------- | ------------- |
| `POST`  | `/users/register/` | Registar novo utilizador        | Não           |
| `GET`   | `/users/me/`       | Dados do utilizador autenticado | Sim           |
| `PATCH` | `/users/{id}/`     | Atualizar perfil                | Sim (próprio) |
| `GET`   | `/users/`          | Listar utilizadores             | Admin         |

**Corpo do registo:**

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "name": "John Doe",
  "password": "minha_senha_secreta"
}
```

### Contactos

| Método   | Endpoint                     | Descrição                      | Auth |
| -------- | ---------------------------- | ------------------------------ | ---- |
| `GET`    | `/contactos/`                | Listar contactos do utilizador | Sim  |
| `POST`   | `/contactos/`                | Criar contacto                 | Sim  |
| `GET`    | `/contactos/{id}/`           | Ver contacto                   | Sim  |
| `PATCH`  | `/contactos/{id}/`           | Editar contacto                | Sim  |
| `DELETE` | `/contactos/{id}/`           | Excluir contacto               | Sim  |
| `GET`    | `/contactos/search/?q=termo` | Pesquisar contactos            | Sim  |

**Corpo de criação de contacto:**

```json
{
  "nome": "Maria Silva",
  "email": "maria@example.com",
  "telefone": "912345678"
}
```

> Todos os endpoints protegidos requerem o header `Authorization: Bearer <access_token>`.

---

## Configuração e Execução

### Pré-requisitos

- Python 3.10+
- Node.js 18+
- PostgreSQL

---

### Backend

**1. Instalar dependências**

```bash
cd backend
pip install -r requirements.txt
```

**2. Configurar variáveis de ambiente**

```bash
cd backend/app
cp .envExample .env
# Edite o ficheiro .env com os seus dados
```

Conteúdo do `.env`:

```env
DB_ENGINE=django.db.backends.postgresql
DB_NAME=agenda
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_HOST=localhost
DB_PORT=5432
SECRET_KEY=django-insecure-chave-secreta
```

**3. Executar migrações**

```bash
cd backend/app
make migrate
```

**4. Iniciar o servidor**

```bash
# Modo de desenvolvimento
make run
# ou com uvicorn (reload automático)
make up
```

O backend ficará disponível em `http://localhost:8000`.

---

### Frontend

**1. Instalar dependências**

```bash
cd frontend/app
npm install
```

**2. Configurar variáveis de ambiente**

```bash
# O ficheiro .env.local já está configurado para desenvolvimento local
# NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

**3. Iniciar o servidor**

```bash
npm run dev
```

O frontend ficará disponível em `http://localhost:3000`.

---

## Testes

### Backend

```bash
cd backend/app
make test
# ou diretamente
python manage.py test
```

Os testes utilizam SQLite em memória e cobrem:

- Criação e validação de utilizadores
- Autenticação (login com credenciais corretas e incorretas)
- Listagem de utilizadores com verificação de permissões
- CRUD de contactos

---

## Funcionalidades

- ✅ Registo e autenticação de utilizadores
- ✅ Criação, edição e exclusão de contactos
- ✅ Pesquisa de contactos por nome, email ou telefone
- ✅ Renovação automática do token de sessão
- ✅ Modo claro / escuro
- ✅ Interface responsiva

---

## Licença

Este projeto está disponível para uso pessoal e educacional.
