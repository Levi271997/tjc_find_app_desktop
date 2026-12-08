import { SITE_NAME } from "@/lib/site";
import { SiteLogo } from "./site-logo";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "size-4 shrink-0",
  "aria-hidden": true,
};

const otherSites = [
  {
    label: "TJC International",
    href: "https://tjc.org/",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
      </svg>
    ),
  },
  {
    label: "Find a Church",
    href: "https://tjc.org/find-a-church/",
    icon: (
      <svg {...iconProps}>
        <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zm0 0v14m6-12v14" />
      </svg>
    ),
  },
  {
    label: "Get In Touch",
    href: "https://tjc.org/get-in-touch/",
    icon: (
      <svg {...iconProps}>
        <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-7.5v-1a1.5 1.5 0 0 1 3 0V12m0-7a1.5 1.5 0 0 1 3 0v7m0-4.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.8-2.4L3.5 15a1.5 1.5 0 0 1 2.3-1.9L8 15" />
      </svg>
    ),
  },
];

const linkClass = "text-brand hover:text-brand-dark hover:underline";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white text-sm">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div className="text-center md:text-left">
          <SiteLogo />
          <p className="mt-5 leading-relaxed text-muted">
            Copyright © 2026 {SITE_NAME} · All Rights Reserved ·{" "}
            <a
              href="https://tjc.org/terms-conditions/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Terms &amp; Conditions
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold">Other TJC Sites</h2>
          <ul className="mt-4 space-y-3">
            {otherSites.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  {s.icon}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold">
            Why “True” Jesus Church?
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-muted">
            <p>
              The God we worship is the true God; thus His church is the true
              church.
            </p>
            <p>
              The Lord Jesus called Himself the true vine. The church, which is
              His body, is therefore called the true church.
            </p>
            <p>
              The true church preaches the true and complete gospel, which is
              confirmed by the Holy Spirit, signs, and miracles.
            </p>
            <p>(References: 1 Jn 5:20; Jn 15:1, 5; 17:3)</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
