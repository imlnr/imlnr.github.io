import { emailLink, footer, personal, process, site } from "@/lib/content";
import { Icon } from "./Icon";
import { FooterScene } from "./FooterScene";
import { ContactChannels } from "./ContactChannels";

export function Footer() {
  return (
    <footer id="footer" className="landscape-footer">
      <FooterScene />
      <div className="footer-ground">
        <div className="shell">
          <div className="footer-main">
            <div className="footer-intro">
              <a
                className="brand"
                href="/#top"
                aria-label={`${personal.displayName} home`}
              >
                {personal.brand}
                <span className="brand-dot">.</span>
                <span className="brand-bracket">/</span>
              </a>
              <h2>{footer.heading}</h2>
              <p>{footer.description}</p>
              <a className="footer-email" href={emailLink()}>
                {personal.email}
              </a>
              <ContactChannels
                className="footer-contact-channels"
                label="Footer direct contact"
              />
            </div>
            <nav className="footer-link-column" aria-label="Footer navigation">
              <h3>{footer.navigationHeading}</h3>
              {site.navigation.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
              {process.items.length > 0 && (
                <a href="/#process">{footer.processLabel}</a>
              )}
              <a href="/#contact">{footer.contactLabel}</a>
            </nav>
            <nav
              className="footer-link-column"
              aria-label="Footer social links"
            >
              <h3>{footer.socialHeading}</h3>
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
              <a href={personal.resume} download={personal.resumeDownloadName}>
                <Icon name="download" size={17} />
                {footer.resumeLabel}
              </a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p>{site.footer}</p>
            <span>
              <Icon name="pin" size={15} />
              {personal.locationShort}
            </span>
            <a href="#top">{footer.backToTopLabel}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
