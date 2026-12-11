import type { MetadataRoute } from "next";
import { getWork } from "@/content/work";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", ...getWork("tr").map((w) => `/projects/${w.slug}`)];
  return pages.flatMap((path) =>
    (["tr", "en"] as const).map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: { languages: { tr: `${SITE_URL}/tr${path}`, en: `${SITE_URL}/en${path}` } },
    })),
  );
}
