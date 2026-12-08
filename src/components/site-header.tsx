import Link from "next/link";
import { LoginPanel } from "./login-panel";
import { SiteLogo } from "./site-logo";

const navItems = [
  { label: "Live Stream", href: "#" },
  { label: "Believe", href: "#" },
  { label: "Bible", href: "/bible" },
  { label: "Media", href: "#" },
  { label: "Publications", href: "#" },
  { label: "About", href: "#" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
        <SiteLogo priority />
        <div className="flex items-center gap-6">
          <nav className="hidden gap-6 font-heading text-sm font-semibold md:flex">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-brand">
                {item.label}
              </Link>
            ))}
          </nav>
          <LoginPanel />
        </div>
      </div>
    </header>
  );
}
