import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
    title: `${dict.footer.legalNotice} | Dekhora Home`,
  };
}

export default async function LegalNoticePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);

  return (
    <div className="page page-default">
      <Header lang={lang} />
      <main>
        <article>
          <header className="default-header">
            <h1>{dict.footer.legalNotice}</h1>
          </header>
          <div className="page-content">
            <h2>Studio Information</h2>
            <p>
              Dekhora Home — Interior Architecture &amp; Custom Millwork Studio,
              Colombia. Contact:{" "}
              <a href={`mailto:${dict.contact.email}`}>{dict.contact.email}</a>{" "}
              / <a href={`tel:${dict.contact.phoneHref}`}>{dict.contact.phone}</a>.
            </p>
            <h2>Intellectual Property</h2>
            <p>
              All architectural photography, drawings, millwork specifications,
              and editorial content published on this website are the intellectual
              property of Dekhora Home or their respective credited photographers.
            </p>
          </div>
        </article>
      </main>
      <Footer lang={lang} />
    </div>
  );
}

