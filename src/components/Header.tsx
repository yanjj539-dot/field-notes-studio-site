import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { navItems } from "../data";
import { useSectionSpy } from "../hooks/useSectionSpy";

export function Header() {
  const [open, setOpen] = useState(false);
  const activeId = useSectionSpy();
  const scrolled = activeId !== "top";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="header-shell">
        <a href="#top" className="brand-mark" aria-label="FIELD NOTES STUDIO home">
          FIELD NOTES STUDIO
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeId === item.href.slice(1) ? "is-active" : ""}`}
              aria-current={activeId === item.href.slice(1) ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="header-cta">
          Start a Story
          <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="menu-button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
        </button>
      </div>

      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeId === item.href.slice(1) ? "is-active" : ""}
              aria-current={activeId === item.href.slice(1) ? "page" : undefined}
              onClick={closeMenu}
            >
              {item.label}
              <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </a>
          ))}
          <a href="#contact" className="mobile-cta" onClick={closeMenu}>
            Start a Story
            <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </nav>
        <p>Local stories. Field journals.</p>
      </div>
    </header>
  );
}
