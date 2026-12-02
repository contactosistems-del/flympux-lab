import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { serviceLines } from "@/content/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...serviceLines.map((l) => ({ url: `${site.url}/servicios/${l.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/galeria/`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site.url}/aviso-de-privacidad/`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
