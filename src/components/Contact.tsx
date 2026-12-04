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
        <span className="eyebrow">
          <span className="status-dot" /> Let’s connect
        </span>
        <h2 id="contact-title">
          {contact.heading.map((line, index) => (
            <span className={index === 1 ? "gradient-text" : ""} key={line}>
              {line}
            </span>
          ))}
        </h2>
        <p>{contact.description}</p>
        <div className="contact-options">
          {contact.options.map((option, index) => (
            <a
              className={`button ${index === 0 ? "button-primary" : ""}`}
              href={emailLink(option.subject, option.body)}
              key={option.id}
            >
              <Icon name={index === 0 ? "code" : "spark"} size={18} />
              {option.label}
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
        {contact.showPhone && (
          <a className="phone-link" href={`tel:${contact.phone}`}>
            {contact.phone}
          </a>
        )}
      </div>
    </section>
  );
}
