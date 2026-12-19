import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DuotoneImage from "@/components/DuotoneImage";
import { PROJECTS } from "@/data/projects";
import { getCityWorks } from "@/data/works";
import { getDictionary, SUPPORTED_LOCALES } from "@/data/translations";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);

  return {
    title: `${dict.nav.projects} | Dekhora Home`,
    description: dict.home.srDescription,
    alternates: {
      canonical: `/${lang}/projects`,
      languages: {
        en: "/en/projects",
        es: "/es/projects",
      },
    },
    openGraph: {
      title: `${dict.nav.projects} | Dekhora Home`,
      description: dict.home.srDescription,
      type: "website",
      images: [PROJECTS[0].coverImage],
    },
  };
}

export default async function ProjectsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${dict.nav.projects} | Dekhora Home`,
    description: dict.home.srDescription,
    hasPart: PROJECTS.map((proj) => ({
      "@type": "CreativeWork",
      name: proj.cityTitle,
      headline: proj.fullTitle,
      url: `/${lang}/projects/${proj.slug}`,
      image: proj.coverImage,
    })),
  };

  return (
    <div className="page page-works">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header lang={lang} />
      <main id="main-content">
        <h1 className="sr">{dict.nav.projects}</h1>
        <ul className="works-grid">
          {PROJECTS.map((project, idx) => {
            const workCount = getCityWorks(project.slug).length;
            const workLabel =
              lang === "es"
                ? workCount === 1
                  ? "1 obra"
                  : `${workCount} obras`
                : workCount === 1
                ? "1 work"
                : `${workCount} works`;
            return (
              <li key={project.slug}>
                <Link
                  href={`/${lang}/projects/${project.slug}`}
                  className="work-link"
                >
                  <DuotoneImage
                    src={project.coverImage}
                    alt={`${project.cityTitle} — ${project.fullTitle}`}
                    ratio="3 / 4"
                    focus={project.coverFocus || "center"}
                    priority={idx < 3}
                  />
                  <div className="work-title-row">
                    <h2 className="work-title">{project.cityTitle}</h2>
                    {workCount > 0 && (
                      <span className="work-count">{workLabel}</span>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
