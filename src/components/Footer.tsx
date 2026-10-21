import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="rule mt-32">
      <div className="shell py-16 text-center">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <p className="wordmark" style={{ fontSize: 18 }}>{site.name}</p>
            <p className="copy mx-auto mt-4 max-w-[28ch]">{site.tagline}, by a small team of makers.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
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

          </div>

          <div className="flex flex-col items-center gap-3">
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

        <div className="mt-20 flex flex-col items-center gap-2 md:flex-row md:justify-center md:gap-8">
          <p className="label label-mute">© {site.copyrightYear} AYU</p>
          <p className="label label-mute">{site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
