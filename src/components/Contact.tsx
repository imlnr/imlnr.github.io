"use client";

import { useEffect, useRef, useState } from "react";
import { contact, emailLink, personal } from "@/lib/content";
import { Icon } from "./Icon";

export function Contact() {
  const [status, setStatus] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );
  async function copy() {
    if (timeout.current) clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(personal.email);
      setStatus(contact.copiedLabel);
    } catch {
      setStatus("Select the email address to copy it, or use the email link.");
    }
    timeout.current = setTimeout(() => setStatus(""), 5000);
  }
  return (
    <section
      id="contact"
      className="contact-section section shell"
      aria-labelledby="contact-title"
    >
      <div className="contact-glow" />
      <div className="contact-content" data-reveal>
        <span className="eyebrow" data-enter="first">
          {contact.eyebrow}
        </span>
        <h2 id="contact-title" data-enter="second">
          {contact.heading.map((line, index) => (
            <span className={index === 1 ? "gradient-text" : ""} key={line}>
              {line}
            </span>
          ))}
        </h2>
        <p data-enter="third">{contact.description}</p>
        <div className="contact-cards" data-enter="third">
          {contact.options.map((option, index) => (
            <a
              className="contact-card"
              href={emailLink(option.subject, option.body)}
              key={option.id}
            >
              <span className="contact-card-top">
                <span className="eyebrow">{option.eyebrow}</span>
                <Icon name={index === 0 ? "code" : "spark"} size={24} />
              </span>
              <h3>{option.label}</h3>
              <p>{option.description}</p>
              <span className="contact-card-action">
                {contact.actionLabel}
                <Icon name="mail" size={17} />
              </span>
            </a>
          ))}
        </div>
        <div className="email-row">
          <a href={emailLink()}>{personal.email}</a>
          <button
            className="icon-button"
            type="button"
            onClick={copy}
            aria-label={contact.copyLabel}
            title={contact.copyLabel}
          >
            <Icon
              name={status === contact.copiedLabel ? "check" : "copy"}
              size={18}
            />
          </button>
        </div>
        <div className="copy-status" role="status">
          {status}
        </div>
        <nav className="contact-socials" aria-label="Contact social links">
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
        </nav>
        {contact.showPhone && (
          <a className="phone-link" href={`tel:${contact.phone}`}>
            {contact.phone}
          </a>
        )}
      </div>
    </section>
  );
}
