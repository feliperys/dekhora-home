import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OfficeClient } from "@/components/OfficeClient";
import { Locale, SUPPORTED_LOCALES } from "@/data/translations";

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
        ? "Estudio de arquitectura de interiores | Dekhora Home"
        : "Interior architecture studio | Dekhora Home",
  };
}

export default async function OfficePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = rawLang === "es" ? "es" : "en";

  return (
    <div className="page page-office">
      <Header lang={lang} />
      <OfficeClient lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}
