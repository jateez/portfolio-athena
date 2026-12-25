import { ArrowUpRight } from "lucide-react";

import FooterControls from "@/components/footer-controls";
import { EXTERNAL_LINK_PROPS, site, socialLinks } from "@/data/site";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="border-t-2 border-line bg-surface/60">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm sm:flex-row">
        <p className="text-muted">
          © {site.name} {await currentYear()}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ul className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-0.5 font-medium text-fg transition duration-150 hover:text-accent"
                >
                  {link.label} <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
          <FooterControls />
        </div>
      </div>
    </footer>
  );
}
