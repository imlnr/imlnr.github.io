import type { ImgHTMLAttributes } from "react";
import imageManifest from "@/generated/imageManifest.json";

type ImageEntry = {
  width: number;
  height: number;
  variants: { width: number; src: string }[];
};
const manifest: Record<string, ImageEntry> = imageManifest;

/** Prebuilt image variants work on GitHub Pages without an image server. */
export function StaticImage({
  src,
  alt,
  width,
  height,
  sizes,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }) {
  const image = manifest[src];
  return (
    <img
      loading="lazy"
      decoding="async"
      {...props}
      src={image?.variants.find((v) => v.width >= 640)?.src ?? src}
      alt={alt}
      width={image?.width ?? width}
      height={image?.height ?? height}
      sizes={sizes}
      srcSet={image?.variants.map((v) => `${v.src} ${v.width}w`).join(", ")}
    />
  );
}
