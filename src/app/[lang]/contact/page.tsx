import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactBooking from "@/components/ContactBooking";
import { getDictionary, Locale, SUPPORTED_LOCALES } from "@/data/translations";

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
        ? "Contacto & Agendamiento | Dekhora Home"
        : "Contact & Discovery Call | Dekhora Home",
    description:
      lang === "es"
        ? "Agenda una asesoría de diseño con nuestro estudio de arquitectura de interiores."
        : "Book a project discovery call with our interior architecture studio.",
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = rawLang === "es" ? "es" : "en";
  const dict = getDictionary(lang);

  return (
    <div className="page page-contact">
      <Header lang={lang} />
      <main className="contact-main">
        <ContactBooking dict={dict} lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}

