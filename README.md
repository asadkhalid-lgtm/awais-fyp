# NCBA&E Student Portal (MERN)

| Folder   | Kya hai                                  | Local port |
|----------|------------------------------------------|------------|
| `server` | Express + MongoDB API (+ Gemini chatbot) | 5000       |
| `client` | Website + Student portal (React + Vite)  | 5173       |
| `admin`  | Admin panel (React + Vite)               | 5174       |

## Local run
```bash
cd server && npm install && cp .env.example .env   # MONGO_URI, JWT_SECRET, GEMINI_API_KEY bharein
npm run seed       # admin + 19 programs ke subjects + timetable
npm run dev
cd ../client && npm install && cp .env.example .env && npm run dev
cd ../admin  && npm install && cp .env.example .env && npm run dev
```
`npm run seed:timetable` = saare timetables dobara banata hai (1 subject/din, 3 ghante).

## Vercel par deploy (3 projects, 1 GitHub repo)
1. **MongoDB Atlas** (free): cluster banayein -> Database Access mein user+password -> Network Access mein `0.0.0.0/0` allow -> Connect > Drivers se URI copy karein (`.../ncba_portal` database name ke saath).
2. **Seed (sirf ek baar, apne PC se):** `server/.env` mein Atlas ka `MONGO_URI` rakh kar `npm run seed`.
3. **GitHub:** `git init && git add . && git commit -m "init"`, repo banayein aur push karein.
4. **Vercel > Add New Project** (same repo 3 dafa import, har baar alag *Root Directory*):
   - `server` -> Framework: *Other*. Env: `MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `CLIENT_URL`, `ADMIN_URL` (pehle khali chor sakte hain).
   - `client` -> Framework: *Vite*. Env: `VITE_API_URL` = `https://<server-url>/api`
   - `admin`  -> Framework: *Vite*. Env: `VITE_API_URL` = `https://<server-url>/api`
5. Server deploy hone ke baad `CLIENT_URL` aur `ADMIN_URL` mein client/admin ke Vercel URLs daalein (bina `/` ke) aur server **Redeploy** karein.
6. Check: `https://<server-url>/api/health` -> `{"ok":true}`. Phir admin URL par seed wale admin se login.

> `VITE_*` variable badalne ke baad client/admin ko **Redeploy** karna zaroori hai.
