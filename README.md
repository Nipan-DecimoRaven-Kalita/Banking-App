# Kodbank

Simple banking app with registration, login (JWT in cookie), user dashboard, and check balance with confetti animation.

## Flow

Registration → Login → JWT generated & stored in `UserToken` → Dashboard → Check Balance → Verify JWT → Show balance (with animation).

## Database (Aiven MySQL)

Create these tables (run `npm run init-db` after setting env):

- **KodUser**: `uid`, `username`, `email`, `password`, `balance` (default 100000), `phone`, `role` (Customer only).
- **UserToken**: `tid`, `token`, `uid`, `expiry`.

### Aiven connection

1. In [Aiven Console](https://console.aiven.io/), open your MySQL service → **Overview**.
2. Copy **Host**, **Port**, **User** (e.g. `avnadmin`), **Password**, and **Database name**.
3. Put them in `.env` (see below).

To use the Aiven **API** (e.g. to fetch connection info), use your token in the header:

```http
Authorization: aivenv1 EYf2TY+RBjBsHuojhs8ITOLwLBVvUrAvTR0bEzvm2/...
```

The token you have is an **API token**; the MySQL **password** is the database user password from the service overview, not this token.

## Setup

1. **Install dependencies**

   ```bash
   cd kodbank
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env` and set:

   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` from Aiven MySQL overview.
   - `JWT_SECRET` (long random string for production).
   - Optional: `JWT_EXPIRY` (default `24h`), `PORT` (default `3000`).

3. **Create tables**

   ```bash
   npm run init-db
   ```

4. **Start server**

   ```bash
   npm start
   ```

5. Open **http://localhost:3000** → Login page; use **Register** to create a Customer account (default balance 100000), then login and go to **User Dashboard** → **Check Balance**.

## Rules

- Passwords are hashed with bcrypt.
- JWT is verified before returning balance; invalid/expired token returns an error.
- Balance is only available when logged in (cookie with JWT).
