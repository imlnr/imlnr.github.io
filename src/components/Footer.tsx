import { personal, site } from "@/lib/content";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="site-footer shell">
      <div>
        <a className="brand" href="/#top">
          {personal.brand}
          <span className="brand-dot">.</span>
        </a>
        <p>{site.footer}</p>
      </div>
      <div className="footer-socials">
        {personal.socials.map((social) => (
          <a
            href={social.url}
            key={social.label}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name={social.icon} size={17} />
            {social.label}
          </a>
        ))}
      </div>
      <a href="#top" className="back-top">
        Back to top
      </a>
    </footer>
  );
}
