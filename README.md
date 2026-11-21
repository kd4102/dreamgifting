# DreamGifting (Phase 1: Foundation)

Spring Boot 3 / Java 21 backend, React + Vite frontend, PostgreSQL, Redis. Payments are simulated; no real money moves.

## What works in Phase 1
- Register, log in, log out, refresh-token rotation (reuse of an old token revokes all sessions)
- BCrypt password hashing, 15-minute JWT access token, 30-day refresh token in an HttpOnly SameSite=Strict cookie (stored hashed in the database)
- Role-based authorization (ORGANIZER, ADMIN), global error handling, Flyway migration, Swagger UI
- Landing page with an interactive sample Shagun envelope, login, register, protected dashboard

## Not built yet
Email verification, forgot/reset password, rate limiting (Redis), events, dreams, payments, ledger, Shagun designer, memory wall, group gifting, admin, notifications. See the phase plan.

## Run it on Windows 11
Prerequisites: Java 21, Maven, Node.js 20+, Docker Desktop.

1. Create your config. In PowerShell, from the project root:
   ```powershell
   Copy-Item .env.example .env
   ```
   Open `.env` and set `POSTGRES_PASSWORD` and `DB_PASSWORD` (same value), and `JWT_SECRET` (32+ characters).
   To generate a secret:
   ```powershell
   $b=New-Object byte[] 48; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); [Convert]::ToBase64String($b)
   ```
2. Start PostgreSQL and Redis:
   ```powershell
   docker compose up -d postgres redis
   ```
3. Start the backend (new terminal; Flyway creates the tables on first start):
   ```powershell
   cd backend
   mvn spring-boot:run
   ```
   The backend reads `../.env` automatically. In IntelliJ, set the run configuration's working directory to `backend`.
4. Start the frontend (new terminal):
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
5. Open http://localhost:5173. API docs: http://localhost:8080/swagger-ui.html

## Run the tests
Docker Desktop must be running (tests start a throwaway PostgreSQL with Testcontainers).
```powershell
cd backend
mvn test
```

## Everything in containers (optional)
```powershell
docker compose --profile full up --build
```
