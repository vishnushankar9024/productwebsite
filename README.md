# theHub — Product Website

Marketing website for **theHub**, the AI-native PMIS for construction and real estate development. Built from theHub Brand Guidelines v1 (June 2026).

## Stack

- [Vite](https://vitejs.dev/) static multi-page site
- Vanilla HTML + CSS + JavaScript (ES modules)
- [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview  # preview production build
```

## Pages

| Page | Path |
|------|------|
| Home | `/` |
| Platform | `/platform.html` |
| Hubibi | `/hubibi.html` |
| Clients | `/clients.html` |
| About | `/about.html` |
| Contact | `/contact.html` |
| Business Hubs | `/hubs/{engage,commercial,controls,govern,delivery,vendor,asset}.html` |

## Brand colours

- Navy `#1C2B3A`, Teal `#29AB87`, Yellow dot `#F0C030`, Surface `#F5F7F6`
- Hub accents defined in `css/variables.css` and `js/data.js`

## Live site (GitHub Pages)

**https://vishnushankar9024.github.io/productwebsite/**

Pushes to `main` deploy automatically via GitHub Actions (`.github/workflows/deploy.yml`).

```bash
npm run build:pages    # local build matching production paths
npm run preview:pages  # preview at /productwebsite/
```
