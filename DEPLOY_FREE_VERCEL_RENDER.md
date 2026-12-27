# Stride — Free Temporary Deployment Guide (Vercel + Render + Turso)

> **Author & Developer:** Ayushi Raj (`@Ayushi507`)  
> **Monthly Cost:** `$0` (Free Tier split stack until a dedicated VM/VPS is provisioned)

## Architecture Overview
- **Vercel Free (Hobby):** Next.js 16 web app & API routes (global CDN, zero sleep)
- **Render Free (`512 MB RAM`):** Lightweight FastAPI Agent Gateway (`Dockerfile.agent.lite`, no Chromium OOM risk)
- **Turso Cloud Free:** Persistent LibSQL database (`5 GB` storage — mandatory because Vercel/Render Free have no persistent SQLite disk)
- **GitHub Actions Free:** `.github/workflows/job-sync.yml` runs remote job scrapers every 3 hours directly into Turso
- **In-Memory Fallback:** Omit `REDIS_URL`; `src/lib/cache/redis.ts` degrades cleanly without Redis

---

## Step 1: Push to Your Own `@Ayushi507` GitHub Repo
1. Create a new repo on GitHub under `@Ayushi507` (e.g., `https://github.com/Ayushi507/Stride.git`).
2. Update remote & push cleanly (never push `.env*` files):
   ```powershell
   cd "Stride"
   git remote set-url origin https://github.com/Ayushi507/<your-repo>.git
   git -c user.name="Ayushi507" -c user.email="ayushi29507@gmail.com" push -u origin main
   ```

## Step 2: Set Up Free Turso Database (`turso.tech`)
1. Create a free database on **Turso** → copy `TURSO_DATABASE_URL` (`libsql://...`) and generate `TURSO_AUTH_TOKEN`.
2. Push schema from your machine (zero secret values saved in repo):
   ```powershell
   cd "Stride"
   npx prisma generate
   # Set TURSO_DATABASE_URL & TURSO_AUTH_TOKEN in your shell, then push schema to Turso
   npx prisma db push --url "$env:TURSO_DATABASE_URL"
   ```

## Step 3: Deploy Lite Agent Gateway on Render Free *(Optional — Recommended)*
1. Render Dashboard → **New → Blueprint** (or **Web Service**) → connect your `@Ayushi507` Stride repo.
2. Render detects `render.yaml` (`dockerfilePath: ./Dockerfile.agent.lite`, `plan: free`, `healthCheckPath: /health`).
3. Add environment variable:
   - `GEMINI_API_KEY` *(your Gemini API key)*
4. Deploy and copy your Render URL (e.g., `https://stride-agent-gateway.onrender.com`).
5. Verify `https://<your-render-url>/health` returns `200 { "status": "healthy" }`.
   *(Note: Render Free sleeps after 15m idle; Next.js routes automatically fall back to built-in Groq/Gemini/Cerebras/NVIDIA after 12–15s if sleeping.)*

## Step 4: Deploy Stride Web App on Vercel Free
1. Vercel Dashboard → **Add New Project** → import your `@Ayushi507` Stride repo.
2. Framework: **Next.js** (Build Command: default `npm run build` — runs `prisma generate && node scripts/package-extension.js && next build`).
3. Add these **Environment Variables** *(never commit values!)*:
   - `TURSO_DATABASE_URL`
   - `TURSO_AUTH_TOKEN`
   - `NEXTAUTH_URL` *(set to your exact `https://<project>.vercel.app` URL)*
   - `NEXTAUTH_SECRET` *(generate random 32-byte base64 secret)*
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
   - `GITHUB_ID`, `GITHUB_SECRET`
   - `GROQ_API_KEY`, `GEMINI_API_KEY`, `CEREBRAS_API_KEY`, `NVIDIA_NIM_API_KEY`
   - `AUTO_START_SCHEDULER=false`
   - `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true`
   - `AGENT_GATEWAY_URL` *(your Render URL from Step 3, or omit to use built-in LLM fallback only)*
   - `EMAIL_SERVER`, `EMAIL_FROM` *(optional)*
4. Click **Deploy**.
5. Verify `https://<project>.vercel.app/api/health` returns `200 { "status": "ok", "db": "connected" }`.

## Step 5: OAuth Callbacks & GitHub Actions Cron
1. Update Google & GitHub OAuth app callback URLs to include:
   - `https://<project>.vercel.app/api/auth/callback/google`
   - `https://<project>.vercel.app/api/auth/callback/github`
2. In your GitHub repo **Settings → Secrets and variables → Actions**, add:
   - `TURSO_DATABASE_URL`
   - `TURSO_AUTH_TOKEN`
3. Run `.github/workflows/job-sync.yml` manually once (`Actions → Run workflow`) to populate fresh remote jobs.
