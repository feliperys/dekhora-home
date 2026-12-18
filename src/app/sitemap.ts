import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { getAllWorks, workHref } from "@/data/works";
import { SUPPORTED_LOCALES } from "@/data/translations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dekhorahome.co";
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of SUPPORTED_LOCALES) {
    const coreRoutes = [
      `/${lang}`,
      `/${lang}/projects`,
      `/${lang}/dsgn-archive`,
      `/${lang}/office`,
      `/${lang}/contact`,
      `/${lang}/legal-notice`,
      `/${lang}/privacy-policy`,
    ];

    for (const route of coreRoutes) {
      entries.push({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === `/${lang}` ? 1.0 : 0.8,
      });
    }

    for (const project of PROJECTS) {
      entries.push({
        url: `${baseUrl}/${lang}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.9,
      });
    }

    for (const work of getAllWorks()) {
      entries.push({
        url: `${baseUrl}${workHref(lang, work)}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}

