"use client";

import type { MouseEvent, ReactNode } from "react";
import { personal } from "@/lib/content";

export function ResumeLink({
  children,
  className,
  onActivate,
}: {
  children: ReactNode;
  className?: string;
  onActivate?: () => void;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Keep modifier-clicks under the browser's normal link behavior.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    onActivate?.();

    const download = document.createElement("a");
    download.href = personal.resume;
    download.download = personal.resumeDownloadName;
    download.hidden = true;
    document.body.append(download);
    download.click();
    download.remove();

    // Leave the visible link's default action intact to open the PDF in a new tab.
  }

  return (
    <a
      className={className}
      href={personal.resume}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={personal.resumeLabel}
      title={personal.resumeActionDescription}
      data-resume-link
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
