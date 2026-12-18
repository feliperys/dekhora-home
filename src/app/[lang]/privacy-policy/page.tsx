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
    title: `${dict.footer.privacyPolicy} | Dekhora Home`,
  };
}

export default async function PrivacyPolicyPage({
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
            <h1>{dict.footer.privacyPolicy}</h1>
          </header>
          <div className="page-content">
            <h2>Data Protection &amp; Privacy</h2>
            <p>
              Dekhora Home respects your privacy. When you contact us via email
              or telephone regarding interior architecture projects or archive
              acquisitions, we process your contact details solely to respond to
              your enquiry.
            </p>
            <h2>Contact</h2>
            <p>
              For any privacy-related requests, please contact{" "}
              <a href={`mailto:${dict.contact.email}`}>{dict.contact.email}</a>.
            </p>
          </div>
        </article>
      </main>
      <Footer lang={lang} />
    </div>
  );
}

