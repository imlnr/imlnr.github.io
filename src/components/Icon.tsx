import type { CSSProperties } from "react";
import type { IconName } from "@/lib/iconNames.mjs";

export function Icon({
  name,
  size = 20,
  style,
}: {
  name: string;
  size?: number;
  style?: CSSProperties;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    code: (
      <>
        <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
      </>
    ),
    workflow: (
      <>
        <rect x="2" y="9" width="5" height="6" rx="1" />
        <rect x="17" y="2" width="5" height="6" rx="1" />
        <rect x="17" y="16" width="5" height="6" rx="1" />
        <path d="M7 12h5m0 0V5h5m-5 7v7h5" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z" />
        <path d="m20 2 .5 1.5L22 4l-1.5.5L20 6l-.5-1.5L18 4l1.5-.5L20 2Z" />
      </>
    ),
    shield: (
      <>
        <path d="m12 2 8 3v7c0 5-8 10-8 10S4 17 4 12V5l8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    moon: <path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z" />,
    pause: (
      <>
        <path d="M8 5v14M16 5v14" />
      </>
    ),
    play: <path d="m8 4 12 8-12 8V4Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    phone: (
      <path d="M21 16.5v3a1.5 1.5 0 0 1-1.6 1.5C10.5 20.5 3.5 13.5 3 4.6A1.5 1.5 0 0 1 4.5 3h3l1.4 4.6-2.1 1.6a15.8 15.8 0 0 0 8 8l1.6-2.1L21 16.5Z" />
    ),
    whatsapp: (
      <>
        <path d="M21 11.5a9 9 0 0 1-13.6 7.8L3 21l1.6-4.5A9 9 0 1 1 21 11.5Z" />
        <path d="m8 7 1.5 2-1 1a10 10 0 0 0 5.5 5l1-1 2 1c-1 3-4 1-6-1-3-2-5-5-3-7Z" />
      </>
    ),
    leetcode: (
      <>
        <path d="m15 3-9 9a4.2 4.2 0 0 0 0 6l2 2a4.2 4.2 0 0 0 6 0l2-2M9 9l2-2a4.2 4.2 0 0 1 6 0l2 2" />
        <path d="M10 14h11" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="13" rx="2" />
        <path d="M16 8V3H3v13h5" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="9" r="2" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-2-.5-2.5 3-.3 6-1.5 6-6a5 5 0 0 0-1.3-3.5 4.7 4.7 0 0 0-.1-3.5S18 2 15 4a13 13 0 0 0-6 0C6 2 4.9 2.5 4.9 2.5a4.7 4.7 0 0 0-.1 3.5A5 5 0 0 0 3.5 9.5c0 4.5 3 5.7 6 6C9 16 9 17 9 18v4" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="8" width="4" height="13" />
        <circle cx="5" cy="3" r="1" />
        <path d="M11 21V8h4v2c1-3 6-3 6 2v9m-6 0v-8" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    "arrow-up": <path d="M12 20V4m-6 6 6-6 6 6" />,
    expand: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />,
    external: (
      <>
        <path d="M14 3h7v7m0-7L10 14" />
        <path d="M10 3H3v18h18v-7" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      {paths[name as IconName] ?? paths.code}
    </svg>
  );
}
