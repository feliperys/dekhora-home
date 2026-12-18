import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectDetailClient from "@/components/ProjectDetailClient";
import {
  getAdjacentWorks,
  getAllWorks,
  getWork,
  workHref,
} from "@/data/works";
import { getDictionary, SUPPORTED_LOCALES } from "@/data/translations";

export function generateStaticParams() {
  const params: { lang: string; slug: string; work: string }[] = [];
  for (const lang of SUPPORTED_LOCALES) {
    for (const w of getAllWorks()) {
      params.push({ lang, slug: w.citySlug, work: w.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string; work: string }>;
}): Promise<Metadata> {
  const { lang, slug, work: workSlug } = await params;
  const work = getWork(slug, workSlug);
  if (!work) return { title: "Not Found | Dekhora Home" };

  const l: "en" | "es" = lang === "es" ? "es" : "en";
  const title = `${work.title[l]} — ${work.cityTitle} | Dekhora Home`;

  return {
    title,
    description: work.presentation[l],
    alternates: {
      canonical: workHref(lang, work),
      languages: {
        en: workHref("en", work),
        es: workHref("es", work),
      },
    },
    openGraph: {
      title,
      description: work.presentation[l],
      type: "article",
      images: [work.bannerImage],
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string; work: string }>;
}) {
  const { lang, slug, work: workSlug } = await params;
  const work = getWork(slug, workSlug);
  if (!work) notFound();

  const dict = getDictionary(lang);
  const l: "en" | "es" = lang === "es" ? "es" : "en";
  const { prev, next } = getAdjacentWorks(work.citySlug, work.slug);

  // Related: other works from the same city first, then the rest
  const others = getAllWorks().filter(
    (w) => !(w.citySlug === work.citySlug && w.slug === work.slug)
  );
  const related = [
    ...others.filter((w) => w.citySlug === work.citySlug),
    ...others.filter((w) => w.citySlug !== work.citySlug),
  ].slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: work.title[l],
    description: work.presentation[l],
    locationCreated: { "@type": "Place", name: work.location },
    dateCreated: work.year,
    creator: { "@type": "Organization", name: "Dekhora Home" },
    image: work.bannerImage,
  };

  const workLabel = (w: typeof work) => `${w.cityTitle} · ${w.title[l]}`;

  return (
    <div className="page page-work">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header lang={lang} transparent scrollSolidOnHero />
      <ProjectDetailClient
        dict={dict}
        pageKey={`${work.citySlug}/${work.slug}`}
        bannerImage={work.bannerImage}
        bannerFocus={work.bannerFocus}
        bannerAlt={`${work.title[l]} — ${work.cityTitle}`}
        bannerTitle={work.title[l]}
        breadcrumb={{
          href: `/${lang}/projects/${work.citySlug}`,
          label: work.cityTitle,
        }}
        specs={[
          { label: dict.projectDetail.location, value: work.location },
          { label: dict.projectDetail.category, value: work.category[l] },
          { label: dict.projectDetail.material, value: work.material?.[l] ?? "" },
          { label: dict.projectDetail.area, value: work.area },
          { label: dict.projectDetail.year, value: work.year },
        ].filter((s) => s.value)}
        presentation={work.presentation[l]}
        paragraphs={work.readMoreParagraphs[l]}
        galleryRows={work.galleryRows}
        photographer={work.photographer}
        relatedHeading={dict.projectDetail.discoverMore}
        prev={{ href: workHref(lang, prev), label: workLabel(prev) }}
        next={{ href: workHref(lang, next), label: workLabel(next) }}
        related={related.map((w) => ({
          href: workHref(lang, w),
          title: workLabel(w),
          cover: w.coverImage,
          focus: w.coverFocus,
          alt: `${w.title[l]} — ${w.cityTitle}`,
        }))}
      />
      <Footer lang={lang} />
    </div>
  );
}

