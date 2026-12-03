# E-Library

A complete starter E-Library built with Flask, SQLite, HTML, CSS, and JavaScript.

## Setup

```powershell
python -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000`.

For a production-style local server:

```powershell
python -m pip install -r requirements.txt
$env:FLASK_ENV="production"
$env:SECRET_KEY="replace-with-a-random-secret"
python serve.py
```

## Accounts

By default, the development admin account is:

- Email: `admin@elibrary.local`
- Password: `admin123`

Override these credentials and security settings through environment variables:

```powershell
$env:SECRET_KEY="a-long-random-value"
$env:ADMIN_EMAIL="your-admin@example.com"
$env:ADMIN_PASSWORD="a-long-random-password"
$env:SESSION_COOKIE_SECURE="1"
python app.py
```

Use secure HTTPS hosting for `SESSION_COOKIE_SECURE=1`.

## Features

- Registration and login
- Password hashing
- CSRF checks
- Search and category filtering
- Personal My Library collection with saved books
- Book details
- Authenticated PDF reading and downloading
- PDF uploads
- Admin-only book creation, editing, and deletion
