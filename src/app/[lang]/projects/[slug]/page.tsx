import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectDetailClient from "@/components/ProjectDetailClient";
import CityWorksGrid from "@/components/CityWorksGrid";
import {
  getProjectBySlug,
  getAdjacentProjects,
  PROJECTS,
} from "@/data/projects";
import { getCityWorks, workHref } from "@/data/works";
import { CITIES_DATA } from "@/data/cities";
import { getDictionary, SUPPORTED_LOCALES } from "@/data/translations";

export function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of SUPPORTED_LOCALES) {
    for (const proj of PROJECTS) {
      params.push({ lang, slug: proj.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const city = getProjectBySlug(slug);
  if (!city) {
    return { title: "Not Found | Dekhora Home" };
  }

  const localeKey: "en" | "es" = lang === "es" ? "es" : "en";
  const cityInfo = CITIES_DATA[city.slug];
  const description = cityInfo?.presentation[localeKey] || city.presentation[localeKey];

  return {
    title: `${city.cityTitle} | Dekhora Home`,
    description,
    alternates: {
      canonical: `/${lang}/projects/${city.slug}`,
      languages: {
        en: `/en/projects/${city.slug}`,
        es: `/es/projects/${city.slug}`,
      },
    },
    openGraph: {
      title: `${city.cityTitle} | Dekhora Home`,
      description,
      type: "website",
      images: [city.bannerImage],
    },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const city = getProjectBySlug(slug);
  if (!city) notFound();

  const dict = getDictionary(lang);
  const localeKey: "en" | "es" = lang === "es" ? "es" : "en";
  const cityInfo = CITIES_DATA[city.slug];
  const works = getCityWorks(city.slug);
  const { prev, next, related } = getAdjacentProjects(city.slug);

  const cityPresentation = cityInfo?.presentation[localeKey] || city.presentation[localeKey];

  const specs = [
    { label: dict.projectDetail.location, value: city.location },
    ...(cityInfo
      ? [
          { label: dict.projectDetail.region, value: cityInfo.region[localeKey] },
          { label: dict.projectDetail.elevation, value: cityInfo.elevation },
          { label: dict.projectDetail.climate, value: cityInfo.climate[localeKey] },
        ]
      : []),
    {
      label: dict.projectDetail.works,
      value: String(works.length).padStart(2, "0"),
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${city.cityTitle} | Dekhora Home`,
    description: cityPresentation,
    hasPart: works.map((w) => ({
      "@type": "CreativeWork",
      name: w.title[localeKey],
      url: workHref(lang, w),
      image: w.coverImage,
    })),
  };

  return (
    <div className="page page-work">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header lang={lang} transparent scrollSolidOnHero />
      <ProjectDetailClient
        dict={dict}
        pageKey={city.slug}
        bannerImage={city.bannerImage}
        bannerFocus={city.bannerFocus}
        bannerAlt={`${city.cityTitle} — Dekhora Home`}
        bannerTitle={city.cityTitle}
        specs={specs}
        presentation={cityPresentation}
        paragraphs={[]}
        relatedHeading={dict.projectDetail.otherCities}
        prev={{ href: `/${lang}/projects/${prev.slug}`, label: prev.cityTitle }}
        next={{ href: `/${lang}/projects/${next.slug}`, label: next.cityTitle }}
        related={related.map((c) => ({
          href: `/${lang}/projects/${c.slug}`,
          title: c.cityTitle,
          cover: c.coverImage,
          focus: c.coverFocus,
          alt: `${c.cityTitle} — Dekhora Home`,
        }))}
      >
        <CityWorksGrid
          lang={lang}
          cityTitle={city.cityTitle}
          works={works}
          dict={dict}
        />
      </ProjectDetailClient>
      <Footer lang={lang} />
    </div>
  );
}
