import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Archive3DExperience from "@/components/Archive3DExperience";
import { archivePresentation } from "@/data/archive";
import {
  getDictionary,
  Locale,
  SUPPORTED_LOCALES,
} from "@/data/translations";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = rawLang === "es" ? "es" : "en";
  return {
    title:
      lang === "es"
        ? "Archivo Material 3D | Dekhora Home"
        : "3D Material & Color Archive | Dekhora Home",
    description: archivePresentation[lang],
  };
}

export default async function ArchivePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = rawLang === "es" ? "es" : "en";
  const dict = getDictionary(lang);

  return (
    <div className="page page-archives page-archives-3d">
      <Header lang={lang} />

      <main className="archives-3d-main">
        <h1 className="sr">{dict.nav.archive}</h1>
        <Archive3DExperience lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
