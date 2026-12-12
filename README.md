# ROCCOB Agency website

Single-page site built with React, Vite, and Tailwind CSS v4.

## Run locally

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev            # open the address shown (usually http://localhost:5173)
```

## Build for production

```bash
npm run build          # output in dist/
npm run preview        # preview the production build
```

## Configure the contact form

The form does not send anything until you set `VITE_FORM_ENDPOINT` in `.env`. Point it at any service or API that accepts a JSON `POST` and returns a 2xx status (for example Formspree or Netlify Forms). Without it, the form shows an error and the visitor is directed to `VITE_CONTACT_EMAIL`.

## Before launch

- Replace `https://www.example.com/` in `index.html` (canonical, Open Graph, and JSON-LD) with your real domain.
- Set `VITE_CONTACT_EMAIL`.
- Review the copy in `src/data.js` and `src/components/About.jsx`, and adjust any claim to match your business.
