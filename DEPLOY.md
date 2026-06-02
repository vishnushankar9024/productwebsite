# Deploy theHub website for external sharing

This is a **static site** (HTML/CSS/JS). After deploy you get a public HTTPS link to share for feedback.

---

## Option A — GitHub Pages (free, already wired in this repo)

**Best if:** the code stays on GitHub and you want auto-deploy on every push to `main`.

**Public URL:** `https://vishnushankar9024.github.io/productwebsite/`

### One-time setup (about 1 minute)

1. Open: https://github.com/vishnushankar9024/productwebsite/settings/pages  
2. **Build and deployment** → **Source** → **Deploy from a branch**  
3. **Branch:** `gh-pages` · **Folder:** `/ (root)`  
4. Click **Save**  
5. Wait 2–5 minutes, then open the URL above.

### Ongoing deploys

Every push to `main` runs `.github/workflows/deploy.yml` and updates `gh-pages`.

Local check (same paths as production):

```bash
npm install
npm run build:pages
npm run preview:pages
# open http://localhost:4173/productwebsite/
```

---

## Option B — Vercel (fastest for a shareable link)

**Best if:** you want a short URL like `https://thehub-xxx.vercel.app` in a few minutes.

1. Sign in at https://vercel.com (GitHub login works).  
2. **Add New** → **Project** → import `productwebsite`.  
3. Use defaults (reads `vercel.json`):
   - Build: `npm run build`
   - Output: `dist`
4. Deploy. Copy the `.vercel.app` URL and share it.

**CLI (optional):**

```bash
npm i -g vercel
npm run build
vercel --prod
```

Uses root path `/` (not `/productwebsite/`), so links are simpler.

---

## Option C — Netlify

**Best if:** you already use Netlify.

1. https://app.netlify.com → **Add new site** → **Import from Git**  
2. Repo: `productwebsite`  
3. Build command: `npm run build` · Publish directory: `dist`  
   (or use `netlify.toml` in the repo.)  
4. Deploy and share the `*.netlify.app` URL.

**Drag-and-drop (no Git):**

```bash
npm install
npm run build
```

Upload the `dist/` folder at https://app.netlify.com/drop

---

## Option D — Cloudflare Pages

1. https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**  
2. Build command: `npm run build` · Build output: `dist`  
3. Share the `*.pages.dev` URL.

---

## Which build command?

| Platform              | Command              | Why                          |
|-----------------------|----------------------|------------------------------|
| GitHub Pages          | `npm run build:pages` | Site lives under `/productwebsite/` |
| Vercel / Netlify / CF | `npm run build`       | Site at domain root `/`      |

Both produce a `dist/` folder; only the asset paths differ.

---

## Checklist before sharing

- [ ] Homepage hero and styles load  
- [ ] **Platform** and **Hubs** navigation work  
- [ ] At least one hub page opens (e.g. governHub)  
- [ ] **Contact** form shows (submission is demo-only until you add a backend)

---

## Custom domain (later)

- **GitHub Pages:** Settings → Pages → Custom domain  
- **Vercel / Netlify / Cloudflare:** Domain settings in the dashboard  

Point DNS to the provider’s instructions; HTTPS is automatic.
