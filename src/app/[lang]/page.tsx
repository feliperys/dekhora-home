import React from "react";
import HomeBanners from "@/components/HomeBanners";
import { SUPPORTED_LOCALES } from "@/data/translations";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <HomeBanners lang={lang} />;
}

