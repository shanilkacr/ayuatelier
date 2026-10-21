import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="rule mt-32">
      <div className="shell py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <p className="wordmark" style={{ fontSize: 18 }}>{site.name}</p>
            <p className="copy mt-4 max-w-[28ch]">{site.tagline}, by a small team of makers.</p>
          </div>

          <nav aria-label="Collection">
            <ul className="flex flex-col gap-3">
              {site.footer.primary.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="label link-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Information">
            <ul className="flex flex-col gap-3">
              {site.footer.secondary.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="label link-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <a href={`mailto:${site.email}`} className="label link-underline">
              {site.email}
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="label link-underline"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 md:flex-row md:justify-between">
          <p className="label label-mute">© {site.copyrightYear} AYU</p>
          <p className="label label-mute">{site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
