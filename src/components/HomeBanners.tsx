"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InstagramSection from "@/components/InstagramSection";
import { HERO_BANNER, PROJECTS } from "@/data/projects";
import { getDictionary } from "@/data/translations";

interface HomeBannersProps {
  lang: string;
}

export default function HomeBanners({ lang }: HomeBannersProps) {
  const dict = getDictionary(lang);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pastBanners, setPastBanners] = useState(false);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);

  const heroImages = [
    "/images/dekhora/project-cocina-06.jpg",
    "/images/dekhora/clean-barbosa-wide.jpg",
    "/images/dekhora/clean-guepsa-wide.jpg",
  ];

  // Subtle ambient crossfade on the hero slide (properly cleaned up on unmount)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const startDelay = setTimeout(() => {
      intervalId = setInterval(() => {
        setHeroSlideIndex((prev) => (prev + 1) % heroImages.length);
      }, 6500);
    }, 2500);
    return () => {
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, [heroImages.length]);

  // Parallax scroll effect matching dsgninterior.se [data-scroll-parallax="60%"] and [data-scroll-parallax="-60"]
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const updateParallax = () => {
      const root = containerRef.current;
      if (!root) return;

      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const currentIdx = Math.min(
        totalSlides - 1,
        Math.max(0, Math.round(scrollY / vh))
      );
      setActiveIndex(currentIdx);

      const igSection = document.getElementById("instagram-community");
      if (igSection) {
        const igRect = igSection.getBoundingClientRect();
        setPastBanners(igRect.top <= vh - 72);
      } else {
        setPastBanners(false);
      }

      if (prefersReducedMotion) return;

      const banners = root.querySelectorAll<HTMLElement>(".banner");
      banners.forEach((banner) => {
        const rect = banner.getBoundingClientRect();
        // Progress: 0 when centered in viewport, -1 when scrolled 1vh above, +1 when 1vh below
        const progress = rect.top / vh;

        const media = banner.querySelector<HTMLElement>(".work-banner");
        const title = banner.querySelector<HTMLElement>(".banner-title");
        const titleSpan = banner.querySelector<HTMLElement>(".banner-title span");

        if (media) {
          // 60% parallax factor matching data-scroll-parallax="60%"
          const translateY = -progress * vh * 0.45;
          media.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        }

        if (title) {
          // Matching data-scroll-parallax="100%" so the two section titles meet right at the horizontal split seam
          const titleOffset = -progress * vh * 0.88;
          title.style.transform = `translate3d(0, ${titleOffset.toFixed(1)}px, 0)`;
        }

        if (titleSpan) {
          // Matching data-scroll-parallax="-60" (60px counter-offset)
          const spanOffset = -progress * 60;
          titleSpan.style.transform = `translate3d(0, ${spanOffset.toFixed(1)}px, 0)`;
        }

        // Monolog CTA kinetic text offset
        const ctaLine1 = banner.querySelector<HTMLElement>(".cta-line-1");
        const ctaLine2 = banner.querySelector<HTMLElement>(".cta-line-2");
        const ctaLine3 = banner.querySelector<HTMLElement>(".cta-line-3");
        const ctaLine4 = banner.querySelector<HTMLElement>(".cta-line-4");
        if (ctaLine1 && ctaLine2 && ctaLine3 && ctaLine4) {
          const shift = -progress * 70;
          ctaLine1.style.transform = `translate3d(${(-shift * 0.6).toFixed(1)}px, 0, 0)`;
          ctaLine2.style.transform = `translate3d(${(shift * 0.9).toFixed(1)}px, 0, 0)`;
          ctaLine3.style.transform = `translate3d(${(-shift * 0.4).toFixed(1)}px, 0, 0)`;
          ctaLine4.style.transform = `translate3d(${(shift * 0.5).toFixed(1)}px, 0, 0)`;
        }
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToBanner = (index: number) => {
    const el = document.getElementById(`banner-${index}`);
    if (el) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  const totalSlides = 1 + PROJECTS.length + 1;
  const isEs = lang === "es";
  const slideLabels = [
    isEs ? "Inicio" : "Home",
    ...PROJECTS.map((p) => p.cityTitle),
    isEs ? "Contacto" : "Contact",
  ];

  // Keyboard ArrowDown / ArrowUp navigation between full-screen banners (verified in n0() of app.js)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = Math.min(totalSlides - 1, activeIndex + 1);
        scrollToBanner(nextIdx);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIdx = Math.max(0, activeIndex - 1);
        scrollToBanner(prevIdx);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, totalSlides]);

  return (
    <div className="homepage page-home">
      <Header lang={lang} transparent />

      <main id="main-content">
        <div className="home-banners" ref={containerRef}>
          <div className="home-banners-wrapper">
          {/* Slide 0: Studio Hero Banner */}
          <header id="banner-0" className="banner">
            <div
              className="media work-banner"
              data-scroll-parallax="60%"
              style={{ "--focus": HERO_BANNER.focus } as React.CSSProperties}
            >
              {heroImages.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt="dekhora home interior architecture"
                  style={{
                    position: idx === 0 ? "relative" : "absolute",
                    inset: 0,
                    opacity: heroSlideIndex === idx ? 1 : 0,
                    transition: "opacity 1.4s ease-in-out",
                    objectPosition: "center 48%",
                  }}
                />
              ))}
            </div>

            <h1
              className="banner-title"
              data-scroll-parallax="100%"
              onClick={() => scrollToBanner(1)}
              style={{ cursor: "pointer" }}
            >
              <span className="split" data-scroll-parallax="-60">
                {dict.home.heroLine1}
                <br />
                {dict.home.heroLine2}
              </span>
            </h1>
            <p className="sr">{dict.home.srDescription}</p>
          </header>

          {/* Slides 1–8: City Project Sections */}
          {PROJECTS.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/${lang}/projects/${project.slug}`}
              id={`banner-${idx + 1}`}
              className="banner"
            >
              <div
                className="media work-banner"
                data-scroll-parallax="60%"
                style={
                  {
                    "--focus": project.bannerFocus || "center",
                  } as React.CSSProperties
                }
              >
                <img
                  src={project.bannerImage}
                  alt={`${project.cityTitle} — ${project.fullTitle}`}
                  loading={idx === 0 ? "eager" : "lazy"}
                  style={{
                    objectPosition: project.bannerFocus || "center",
                  }}
                />
              </div>

              <h2 className="banner-title" data-scroll-parallax="100%">
                <span data-scroll-parallax="-60">
                  {project.cityTitle}
                  <small className="banner-explore-cue">
                    {isEs ? "Ver obras" : "View works"}
                  </small>
                </span>
              </h2>
              <p className="sr">
                {project.presentation[lang as "en" | "es"] ||
                  project.presentation.en}
              </p>
            </Link>
          ))}

          {/* Slide Final: Monolog-style Architectural CTA Banner */}
          <section id={`banner-${PROJECTS.length + 1}`} className="banner banner-cta">
            <div
              className="media work-banner"
              data-scroll-parallax="60%"
              style={{ "--focus": "center 52%" } as React.CSSProperties}
            >
              <img
                src="/images/dekhora/clean-barbosa-wide.jpg"
                alt="Dekhora Home architecture studio"
                loading="lazy"
                className="banner-cta-bg"
              />
              <div className="banner-cta-overlay" />
            </div>

            <div className="banner-cta-content" data-scroll-parallax="100%">
              <p className="sr">{dict.home.ctaEyebrow}</p>
              
              <div className="banner-cta-headings">
                <div className="cta-line cta-line-1">
                  <span>{dict.home.ctaHeadline1}</span>
                </div>
                <div className="cta-line cta-line-2">
                  <span>{dict.home.ctaHeadline2}</span>
                </div>
                <div className="cta-line cta-line-3">
                  <span>{dict.home.ctaHeadline3}</span>
                </div>
                <div className="cta-line cta-line-4">
                  <span className="cta-arrow" aria-hidden="true">→</span>
                  <span>{dict.home.ctaHeadline4}</span>
                </div>
              </div>

              <div className="banner-cta-action">
                <Link
                  href={`/${lang}/contact`}
                  className="cta-button"
                  aria-label={dict.home.ctaButton}
                >
                  <span className="cta-button-text">{dict.home.ctaButton}</span>
                  <span className="cta-button-icon" aria-hidden="true">
                    <svg viewBox="0 0 12 12" fill="none" className="cta-svg">
                      <path
                        d="M8.90954 9.09046L9 3L2.90954 3.09046L2.90213 4.32367L6.86437 4.25391L2.55914 8.55914L3.44086 9.44086L7.74609 5.13563L7.68708 9.10862L8.90954 9.09046Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </section>
        </div>

          {/* Architectural Section Rail Pagination */}
          <nav
            className={`banners-pagination${pastBanners ? " is-hidden" : ""}`}
            aria-label={isEs ? "Navegación de secciones" : "Section navigation"}
          >
            {slideLabels.map((label, idx) => (
              <button
                key={label}
                type="button"
                className={`pagination-bullet${activeIndex === idx ? " active" : ""}`}
                aria-label={label}
                aria-current={activeIndex === idx ? "true" : undefined}
                data-label={label}
                onClick={() => scrollToBanner(idx)}
              />
            ))}
          </nav>
        </div>

        {/* Cartier-style Instagram Community Section positioned right before the footer */}
        <InstagramSection lang={lang} />
      </main>

      {/* Full Brand Footer */}
      <Footer lang={lang} />

      {/* Fixed Bottom Bar over Full-bleed Banners (fades out upon reaching Instagram section) */}
      <aside
        className={`footer home-floating-bar${pastBanners ? " is-hidden" : ""}`}
        aria-hidden={pastBanners}
      >
        <ul className="footer-grid">
          <li className="contacts">
            <a
              href={`mailto:${dict.contact.email}`}
              tabIndex={pastBanners ? -1 : undefined}
            >
              {dict.contact.email}
            </a>
            <a
              href={`tel:${dict.contact.phoneHref}`}
              tabIndex={pastBanners ? -1 : undefined}
            >
              {dict.contact.phone}
            </a>
          </li>
          <li className="scroll">
            <button
              type="button"
              className="scroll-explore-btn"
              tabIndex={pastBanners ? -1 : undefined}
              onClick={() =>
                scrollToBanner(
                  activeIndex < totalSlides - 1 ? activeIndex + 1 : 0
                )
              }
            >
              <span>
                {activeIndex < totalSlides - 1
                  ? dict.home.scrollToExplore
                  : isEs
                  ? "Volver al inicio"
                  : "Back to top"}
              </span>
            </button>
          </li>
        </ul>
      </aside>
    </div>
  );
}
