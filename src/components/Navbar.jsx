import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#recursos", label: "Recursos" },
  { href: "/#exemplos", label: "Exemplos" },
  { href: "/#specs", label: "Specs" },
  { href: "/#codigo", label: "Código" },
  { href: "/#automacao", label: "Automação" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const isDocs =
    typeof window !== "undefined" &&
    window.location.pathname.replace(/\/+$/, "") === "/docs";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <a className="logo" href="/" aria-label="Kiro, início">
          <span className="logo__mark" aria-hidden="true">
            K
          </span>
          <span className="logo__text">
            Kiro<span className="logo__dot">.</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Navegação principal">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn--ghost btn--sm"
          href="/docs"
          aria-current={isDocs ? "page" : undefined}
        >
          Docs do dev
        </a>
      </div>
    </header>
  );
}
