import { contact } from "@/lib/content";
import { Icon } from "./Icon";

export function ContactChannels({
  className = "",
  label = "Direct contact",
}: {
  className?: string;
  label?: string;
}) {
  if (!contact.showPhone && !contact.showWhatsApp) return null;
  return (
    <nav className={`contact-channels ${className}`} aria-label={label}>
      {contact.showPhone && (
        <a
          href={`tel:${contact.phone}`}
          aria-label={`${contact.phoneLabel}: ${contact.phoneDisplay}`}
        >
          <Icon name="phone" size={18} />
          {contact.phoneDisplay}
        </a>
      )}
      {contact.showWhatsApp && (
        <a
          href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="whatsapp" size={18} />
          {contact.whatsappLabel}
        </a>
      )}
    </nav>
  );
}
