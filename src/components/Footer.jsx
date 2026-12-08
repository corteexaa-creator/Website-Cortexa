import { site, nav, footer, contact } from "../data/content.js";
import { LinkedInIcon, GitHubIcon } from "./Icons.jsx";
import ContactForm from "./ContactForm.jsx";

export default function Footer() {
  return (
    <footer id="message" className="border-t border-white/10 pb-10 pt-16 sm:pt-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* the enquiry form */}
          <div className="lg:col-span-3">
            <h2 data-section-heading className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {contact.formTitle}
            </h2>
            <p className="mb-6 mt-3 max-w-lg text-zinc-400">{contact.formSubtitle}</p>
            <ContactForm />
          </div>

          {/* brand + links */}
          <div className="flex flex-col gap-10 lg:col-span-2 lg:pl-8">
            <div className="max-w-xs">
              <p className="font-semibold text-white">{site.name}</p>
              <p className="mt-2 text-sm text-zinc-500">{site.tagline}</p>
              <p className="mt-4 text-sm text-zinc-400">
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </p>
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
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:justify-between">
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
