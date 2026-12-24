# Private Space Setup & Deployment Guide

The **Private Space** is a completely separate, single-user, password-protected digital sanctuary powered by **Java 21 + Spring Boot 3.4.2 + Spring Security + MySQL 8**, integrated cleanly with the existing React + Vite portfolio via **React Router** and **Axios**.

---

## 1. MySQL Database Setup (Local)

1. Start MySQL 8:
   ```sh
   sudo /usr/local/mysql/support-files/mysql.server start
   ```
   *(Or start MySQL via System Settings → MySQL on macOS.)*

2. Create the database and dedicated user using [backend/schema.sql](backend/schema.sql):
   ```sh
   mysql -u root -p < backend/schema.sql
   ```
   And create a least-privilege app user:
   ```sql
   CREATE USER IF NOT EXISTS 'private_space_user'@'localhost' IDENTIFIED BY 'YOUR_STRONG_DB_PASSWORD';
   GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX ON private_space.* TO 'private_space_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

---

## 2. Configure Your Environment & Initial Password Securely

Copy the template (never commit `.env` to GitHub):

```sh
cp backend/.env.example backend/.env
```

Edit `backend/.env` and fill in:
- `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`
- `PRIVATE_SPACE_USERNAME` (default: `vaibhav`)
- `PRIVATE_SPACE_INITIAL_PASSWORD` (minimum 10 characters — used **only once** when `admin_users` is empty; hashed with **BCrypt cost 12** and stored in MySQL)

> Optional: To generate a standalone BCrypt(12) hash without echoing your password:
> ```sh
> cd backend
> mvn -q compile exec:java -Dexec.mainClass=com.portfolio.privatespace.config.PasswordHashTool
> ```

After the first successful startup initializes `admin_users`, remove `PRIVATE_SPACE_INITIAL_PASSWORD` from your environment.

---

## 3. Run Backend & Frontend Independently

### Backend (Spring Boot on port `5001`)
```sh
cd backend
set -a; source .env; set +a
mvn spring-boot:run
```

### Frontend (React + Vite on port `5173`)
```sh
npm run dev
```
Vite proxies `/api/private/*` to `http://127.0.0.1:5001`, keeping frontend and backend same-origin during local development so HTTP-only `SameSite=Lax` cookies and CSRF tokens work seamlessly.

Open the portfolio footer and click the discreet **Private Space** lock icon (or navigate directly to `/private-login`).

---

## 4. Security Architecture Summary

- **No hardcoded passwords**, no public registration endpoint, no credentials or private data in `localStorage`/`sessionStorage`.
- **BCrypt (cost 12)** password hashing via Spring Security.
- **HTTP-only, SameSite** session cookie (`PRIVATE_SPACE_SESSION`) with session-fixation rotation on login and idle expiration (`SESSION_TIMEOUT=30m`).
- **Password-change invalidation**: Changing your password updates `password_changed_at` and immediately invalidates all other logged-in sessions.
- **CSRF protection**: `CookieCsrfTokenRepository` (`XSRF-TOKEN` / `X-XSRF-TOKEN`) enforced on every mutating request, including login and logout.
- **Per-IP sliding-window login rate limiter**: 5 failed attempts per 15 minutes → `429 Too Many Requests` with `Retry-After`.
- **Owner-scoped database access**: Every query filters by authenticated `admin_user_id` derived solely from Spring SecurityContext (never from client input).
- **Private image uploads**: Stored outside `public/`/`static/` with UUID filenames, validated by extension + MIME + magic-bytes header (5 MB max), served strictly via authenticated `GET /api/private/memories/image/{filename}`.
- **Search indexing blocked**: `public/robots.txt`, dynamic `<meta name="robots" content="noindex, nofollow, noarchive">`, `vercel.json` headers, and backend `X-Robots-Tag` headers.

---

## 5. Production Deployment

### Backend (Railway / Render / Fly.io / VPS with HTTPS)
1. Provision a managed **MySQL 8** database and run `backend/schema.sql`.
2. Set environment variables on your host:
   - `SPRING_PROFILES_ACTIVE=prod` *(enables `ddl-auto: validate`, `COOKIE_SECURE=true`, minimal logging)*
   - `SERVER_PORT=5001` (or host-assigned port)
   - `DB_URL` *(with `useSSL=true`)*, `DB_USERNAME`, `DB_PASSWORD`
   - `ALLOWED_ORIGINS=https://your-portfolio-domain.vercel.app`
   - `COOKIE_SECURE=true`
   - `COOKIE_SAMESITE=None` *(required if frontend & backend are on different domains; use `Lax` if sharing a root domain via reverse proxy!)*
   - `UPLOAD_DIR=/persistent/volume/uploads` *(mount a persistent volume, or swap `FileStorageService` for S3/GCS for ephemeral containers)*
   - `PRIVATE_SPACE_INITIAL_PASSWORD` *(first boot only; remove afterward)*
3. Build & run jar:
   ```sh
   cd backend
   mvn -DskipTests clean package
   java -jar target/private-space-backend-1.0.0.jar
   ```

### Frontend (Vercel)
1. Set `VITE_PRIVATE_API_URL=https://your-spring-backend-domain` in Vercel Project Settings → Environment Variables (if hosted on a separate domain).
2. `vercel.json` already handles SPA rewrites for `/private-login` and `/private/dashboard` plus `X-Robots-Tag: noindex` headers.
3. Deploy via Git push or `vercel --prod`.

### Backups
Schedule regular MySQL backups alongside the persistent upload directory:
```sh
mysqldump --single-transaction -u private_space_user -p private_space | gzip > backup-$(date +%F).sql.gz
```

---

## 6. Run Automated Backend Security & CRUD Tests
```sh
cd backend
mvn test
```
Runs `PrivateSpaceIntegrationTest` against isolated H2 (MySQL compatibility mode) verifying unauthenticated rejections, CSRF enforcement, rate limiting, full CRUD for Journal/Notes/Goals/Memories/Thoughts, spoofed-image rejection, authenticated image serving, password change invalidating stale sessions, and logout.
