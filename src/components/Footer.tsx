import Link from "next/link";
import { site } from "@/content/site";
import { defaultChrome, type SiteChrome } from "@/content/siteChrome";
import { siteImagePreviewUrl } from "@/puck/editor/siteImageLibrary";

function logoSrc(url: string): string {
  if (url.startsWith("http")) return url;
  return siteImagePreviewUrl(url);
}

export function Footer({ chrome = defaultChrome() }: { chrome?: SiteChrome }) {
  return (
    <footer className="rule mt-32">
      <div className="shell py-16 text-center md:text-left">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            {chrome.footerLogoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoSrc(chrome.footerLogoUrl)}
                alt={chrome.footerLogoText}
                style={{ height: 22, width: "auto" }}
              />
            ) : (
              <p className="wordmark" style={{ fontSize: 18 }}>{chrome.footerLogoText}</p>
            )}
            <p className="copy mx-auto mt-4 max-w-[28ch] md:mx-0">{chrome.footerTagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
          <nav aria-label="Collection">
            <ul className="flex flex-col gap-3">
              {chrome.footerPrimary.map((item) => (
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
              {chrome.footerSecondary.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="label link-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          </div>

          <div className="flex flex-col items-center gap-3 md:items-start">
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

        <div className="mt-20 flex flex-col items-center gap-2 md:flex-row md:items-start md:justify-start md:gap-10">
          <p className="label label-mute">© {site.copyrightYear} AYU</p>
          <p className="label label-mute">{site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
