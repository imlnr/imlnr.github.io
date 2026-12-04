import type { MetadataRoute } from "next";
import { personal } from "@/lib/content";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${personal.website}/` }];
}
