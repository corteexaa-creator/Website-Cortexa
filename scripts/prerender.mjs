// Post-build step: write the site's real copy into dist/index.html as plain,
// semantic HTML inside #root. Crawlers and AI bots that do not run JavaScript
// then see the full content. React replaces it as soon as the app mounts.
import { createServer } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const server = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
let c;
try {
  c = await server.ssrLoadModule("/src/data/content.js");
} finally {
  await server.close();
}

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Drop editor notes such as "[Edit to match your reality.] " from the start of a string.
const clean = (s = "") => String(s).replace(/^\s*\[[^\]]*\]\s*/, "");
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

const html = `<div data-prerender style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">
<header><nav aria-label="Primary">${list(c.nav.map((n) => `<a href="${esc(n.href)}">${esc(n.label)}</a>`))}</nav></header>
<main>
<section><h1>${esc(c.hero.title)}</h1><p>${esc(c.hero.subtitle)}</p><p>${esc(c.hero.trustLine)}</p>
<a href="${esc(c.site.bookingUrl)}">${esc(c.hero.primaryCta)}</a></section>
<section id="services"><h2>${esc(c.services.title)}</h2><p>${esc(c.services.subtitle)}</p>
${c.services.items.map((s) => `<article><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p><p>${esc(s.outcome)}</p></article>`).join("")}</section>
<section id="work"><h2>${esc(c.work.title)}</h2><p>${esc(c.work.subtitle)}</p>
${c.work.items.map((w) => `<article><h3>${esc(clean(w.title))}</h3><p>${esc(w.industry)} demo project. ${esc(w.short)}</p><p>${esc(clean(w.overview))}</p><p>Problem: ${esc(w.problem)}</p><p>Solution: ${esc(w.solution)}</p>${list((w.features || []).map((f) => `<strong>${esc(f.title)}</strong>: ${esc(f.text)}`))}</article>`).join("")}</section>
<section id="process"><h2>${esc(c.process.title)}</h2><p>${esc(c.process.subtitle)}</p>
<ol>${c.process.steps.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></li>`).join("")}</ol></section>
<section id="about"><h2>${esc(c.about.title)}</h2><p>${esc(c.about.subtitle)}</p>
${c.about.founders.map((f) => `<article><h3>${esc(f.name)}</h3><p>${esc(f.role)}</p>${(f.summary || []).map((x) => `<p>${esc(x)}</p>`).join("")}</article>`).join("")}</section>
<section id="faq"><h2>${esc(c.faq.title)}</h2>
${c.faq.items.map((q) => `<h3>${esc(q.q)}</h3><p>${esc(clean(q.a))}</p>`).join("")}</section>
<section id="contact"><h2>${esc(c.contact.title)}</h2><p>${esc(c.contact.subtitle)}</p>
<p>Email <a href="mailto:${esc(c.site.email)}">${esc(c.site.email)}</a> or <a href="${esc(c.site.bookingUrl)}">${esc(c.contact.cta)}</a>.</p></section>
</main></div>`;

const file = resolve(root, "dist/index.html");
const page = readFileSync(file, "utf8");
if (!page.includes('<div id="root"></div>')) throw new Error("prerender: #root marker not found in dist/index.html");
writeFileSync(file, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
console.log(`prerender: injected ${html.length} chars of static content into dist/index.html`);
