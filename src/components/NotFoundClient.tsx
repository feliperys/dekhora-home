"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFoundClient() {
  const pathname = usePathname() || "/es";
  const lang = pathname.startsWith("/en") ? "en" : "es";
  const isEs = lang === "es";

  return (
    <div className="page page-not-found">
      <Header lang={lang} />

      <main id="main-content" className="not-found-main">
        <section className="not-found-grid" aria-labelledby="not-found-title">
          <div className="not-found-copy">
            <p className="not-found-code" aria-hidden="true">
              404
            </p>
            <h1 id="not-found-title" className="not-found-title">
              {isEs ? "Este espacio no existe" : "This space doesn\u2019t exist"}
            </h1>
            <p className="not-found-description">
              {isEs
                ? "La página que buscas fue movida o la dirección tiene un error. Puedes volver al inicio o explorar directamente nuestras obras y biblioteca de materiales."
                : "The page you\u2019re looking for was moved or the address is incorrect. Return home or jump directly into our projects and material archive."}
            </p>

            <div className="not-found-actions">
              <Link href={`/${lang}`} className="not-found-primary-btn">
                {isEs ? "Volver al inicio" : "Return home"}
              </Link>
              <Link href={`/${lang}/projects`} className="not-found-secondary-link">
                {isEs ? "Ver proyectos" : "View projects"}
              </Link>
              <Link href={`/${lang}/dsgn-archive`} className="not-found-secondary-link">
                {isEs ? "Archivo 3D" : "3D Archive"}
              </Link>
              <Link href={`/${lang}/contact`} className="not-found-secondary-link">
                {isEs ? "Contacto" : "Contact"}
              </Link>
            </div>
          </div>

          <figure className="not-found-visual">
            <Link
              href={`/${lang}/projects/barbosa/cocina-capri-fresno`}
              className="not-found-visual-link"
            >
              <div className="not-found-media">
                <img
                  src="/images/dekhora/project-cocina-06.jpg"
                  alt={
                    isEs
                      ? "Cocina integral en Capri y Fresno Europeo — Dekhora Home"
                      : "Bespoke Capri and European Ash kitchen — Dekhora Home"
                  }
                />
              </div>
              <figcaption className="not-found-caption">
                <span>
                  {isEs ? "Obra destacada" : "Featured work"}
                </span>
                <span>Cocina Capri &amp; Fresno · Barbosa</span>
              </figcaption>
            </Link>
          </figure>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
