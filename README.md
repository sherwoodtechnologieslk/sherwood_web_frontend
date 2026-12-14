# Sherwood Technologies website

Static site, no framework. Source lives in `site/`:

- `site/index.html` – the whole site (styles and scripts inline)
- `site/privacy.html` – privacy policy (also served at `/privacy`)
- `site/logo.png`, `site/img/` – assets

## Commands

```bash
npm install          # once
npm run dev          # http://localhost:5174, proxies /api to http://localhost:4000
npm run build        # copies site/ into dist/
```

## Forms

Both forms post JSON to the backend (`web_backend`):

| Form | Endpoint | Stored in |
|---|---|---|
| Contact section ("Get in touch") | `POST /api/contact` | `contact_messages` |
| "Book a consultation" modal | `POST /api/consultations` | `consultation_requests` |

In production the API is same-origin (nginx proxies `/api/` to the Node backend on port 4000).
To point the page at another API, add `<meta name="api-base" content="https://api.example.com">` to the page head.

## Deploy (droplet)

```bash
cd /var/www/sherwood_web_frontend
git pull origin main
npm install
npm run build
```

nginx serves `dist/` directly, so no restart is needed.
