import { ArrowRight, Instagram, Mail, Play } from "lucide-react";

const links = [
  { label: "Approach", href: "#approach" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Notes", href: "#notes" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "Instagram", icon: Instagram },
  { label: "Vimeo", icon: Play },
  { label: "Email", icon: Mail },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="paper-grain" aria-hidden="true" />
      <div className="site-grid">
        <a href="#top" className="footer-logo" aria-label="FIELD NOTES STUDIO home">
          Field Notes
          <br />
          Studio
        </a>

        <div className="footer-columns">
          <nav aria-label="Footer sitemap">
            <p>Sitemap</p>
            {links.map((item) => (
              <a key={item.href} href={item.href} className="footer-link">
                {item.label}
              </a>
            ))}
          </nav>

          <nav aria-label="Social links">
            <p>Social</p>
            {socials.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} href={item.label === "Email" ? "mailto:hello@fieldnotes.example" : "#contact"} className="footer-link">
                  <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="footer-note">
            <p>Start here</p>
            <a href="#contact">
              Bring us a place
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Original prototype. No copied source-site assets.</span>
          <span>© 2026 FIELD NOTES STUDIO</span>
        </div>
      </div>
    </footer>
  );
}
