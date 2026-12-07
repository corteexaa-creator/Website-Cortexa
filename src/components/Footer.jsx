import { site, nav, footer } from "../data/content.js";
import { LinkedInIcon, GitHubIcon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <p className="font-semibold text-white">{site.name}</p>
            <p className="mt-2 text-sm text-zinc-500">{site.tagline}</p>
            <div className="mt-4 flex gap-3 text-zinc-400">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">
                <LinkedInIcon />
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
                <GitHubIcon />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="text-zinc-400 hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            {footer.links.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-zinc-300">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
