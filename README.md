# AI Services Company Website

React + Vite + Tailwind CSS (v3). Fully static, no backend.

## Run locally

```bash
npm install
cp .env.example .env     # then edit the form endpoint
npm run dev              # http://localhost:5173
npm run build            # outputs ./dist
```

## Project structure

```
index.html              SEO + Open Graph tags (edit here)
public/favicon.svg      Favicon (replace); add og-image.png (1200x630) here
tailwind.config.js      Accent color + fonts
src/
  data/content.js       ALL text/links live here
  components/           Navbar, Hero, Services, Work, Process, TechStack,
                        About, FAQ, Contact, Footer + shared Section/Button/Reveal/Icons
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. vercel.com → Add New → Project → import the repo. Vercel auto-detects Vite
   (Build: `npm run build`, Output: `dist`).
3. Settings → Environment Variables: add `VITE_FORM_ENDPOINT` (and `VITE_WEB3FORMS_KEY` if using Web3Forms).
4. Deploy. Then add your custom domain under Settings → Domains.

Or via CLI: `npm i -g vercel && vercel --prod`.

## Contact form setup

- **Formspree:** create a form at formspree.io, copy the URL (`https://formspree.io/f/abcd1234`) into `VITE_FORM_ENDPOINT`.
- **Web3Forms:** set `VITE_FORM_ENDPOINT=https://api.web3forms.com/submit` and `VITE_WEB3FORMS_KEY=<your access key>`.

## ✏️ Placeholders you must replace

| Where | What |
|---|---|
| `src/data/content.js` → `site` | company name, email, WhatsApp, Calendly/Cal.com link, LinkedIn, GitHub, domain |
| `src/data/content.js` → `hero` | headline / subtitle for your niche |
| `src/data/content.js` → `work.items` | 3 demo projects: title, text, `demoUrl`, `videoUrl`, and every `[Add result]` |
| `src/data/content.js` → `about.founders` | names, roles, bios, skills, social links, `photo` (put files in `public/`) |
| `src/data/content.js` → `faq.items` | answers marked `[ ... ]` must match your real terms |
| `src/data/content.js` → `contact.budgets` | budget ranges / currency; response-time line in `Contact.jsx` |
| `src/data/content.js` → `footer.links` | Privacy Policy and Terms URLs |
| `index.html` | `<title>`, description, canonical, `og:*` URLs, `og:image` |
| `public/` | add `og-image.png`, replace `favicon.svg` |
| `src/components/Navbar.jsx` | logo mark (currently first letter of company name) |
| `src/components/TechStack.jsx` | monogram tiles → official logos if wanted |
| `tailwind.config.js` | `accent` colors (currently violet); also hex values in `Hero.jsx` glow |
| `.env` | `VITE_FORM_ENDPOINT` |

Tip: search the project for `REPLACE` and `[` to find everything.
