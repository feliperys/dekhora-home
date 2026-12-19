"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import DuotoneImage from "@/components/DuotoneImage";
import { GalleryBlock } from "@/data/projects";
import { TranslationDictionary } from "@/data/translations";

export interface DetailNavLink {
  href: string;
  label: string;
}

export interface DetailRelatedItem {
  href: string;
  title: string;
  cover: string;
  focus?: string;
  alt: string;
}

interface ProjectDetailClientProps {
  dict: TranslationDictionary;
  /** Unique key used to reset state / effects when navigating */
  pageKey: string;
  bannerImage: string;
  bannerFocus?: string;
  bannerAlt: string;
  bannerTitle: string;
  /** Optional small link shown above the texts (e.g. back to the city) */
  breadcrumb?: DetailNavLink;
  specs: { label: string; value: string }[];
  presentation: string;
  paragraphs: string[];
  /** Editorial gallery (work pages) */
  galleryRows?: GalleryBlock[][];
  photographer?: string;
  /** Extra content rendered after the texts (e.g. the city works grid) */
  children?: React.ReactNode;
  relatedHeading: string;
  prev: DetailNavLink;
  next: DetailNavLink;
  related: DetailRelatedItem[];
}

export default function ProjectDetailClient({
  dict,
  pageKey,
  bannerImage,
  bannerFocus = "center",
  bannerAlt,
  bannerTitle,
  breadcrumb,
  specs,
  presentation,
  paragraphs,
  galleryRows,
  photographer,
  children,
  relatedHeading,
  prev,
  next,
  related,
}: ProjectDetailClientProps) {
  const pathname = usePathname() || "/es";
  const lang = pathname.startsWith("/en") ? "en" : "es";
  const isEs = lang === "es";

  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const bannerMediaRef = useRef<HTMLDivElement | null>(null);
  const bannerTitleRef = useRef<HTMLSpanElement | null>(null);
  const galleryImgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const flatGallery = useMemo(
    () => (galleryRows ? galleryRows.flat() : []),
    [galleryRows]
  );

  // Reset expanded & lightbox state when navigating between pages
  useEffect(() => {
    setExpanded(false);
    setLightboxIndex(null);
  }, [pageKey]);

  // Keyboard navigation & scroll lock when Gallery Lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % flatGallery.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + flatGallery.length) % flatGallery.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, flatGallery.length]);

  // Verified scroll parallax: 40% on hero media, 60% on hero title, 5% on gallery images
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateParallax = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 900;

      if (bannerMediaRef.current && scrollY <= vh * 1.2) {
        const mediaOffset = (scrollY / vh) * 40;
        bannerMediaRef.current.style.transform = `translate3d(0px, ${mediaOffset.toFixed(
          2
        )}%, 0px)`;
      }

      if (bannerTitleRef.current && scrollY <= vh * 1.2) {
        const titleOffset = (scrollY / vh) * 60;
        bannerTitleRef.current.style.transform = `translate3d(0px, ${titleOffset.toFixed(
          2
        )}%, 0px)`;
      }

      for (const imgEl of galleryImgRefs.current) {
        if (!imgEl) continue;
        const rect = imgEl.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) continue;
        const progress = (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh;
        const shiftPercent = Math.max(-5, Math.min(5, progress * 5));
        imgEl.style.transform = `scale(1.05) translate3d(0px, ${shiftPercent.toFixed(
          2
        )}%, 0px)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pageKey]);

  // Flatten gallery index counter for ref binding
  let imgCounter = 0;
  const hasReadMore = paragraphs.length > 0;

  return (
    <main id="main-content">
      <article className="work">
        <header className="banner">
          <div
            className="media work-banner"
            ref={bannerMediaRef}
            data-scroll-parallax="40%"
            style={{ "--focus": bannerFocus } as React.CSSProperties}
          >
            <img src={bannerImage} alt={bannerAlt} fetchPriority="high" />
          </div>
          <h1 className="banner-title">
            <span ref={bannerTitleRef} data-scroll-parallax="60%">
              {bannerTitle}
            </span>
          </h1>
        </header>

        <div className="work-texts">
          <div className="work-specs">
            {breadcrumb && (
              <Link href={breadcrumb.href} className="work-breadcrumb">
                ← {breadcrumb.label}
              </Link>
            )}
            <dl className="specs">
              {specs.map((s) => (
                <React.Fragment key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>

          <div className={`work-text${expanded ? " expanded" : ""}`}>
            {hasReadMore && (
              <button
                type="button"
                className="readmore-toggle"
                aria-expanded={expanded}
                onClick={() => setExpanded((p) => !p)}
              >
                <span className="readmore-toggle-more">
                  {dict.projectDetail.readMore}
                </span>
                <span className="readmore-toggle-less">
                  {dict.projectDetail.readLess}
                </span>
              </button>
            )}

            <p className="presentation">{presentation}</p>

            {hasReadMore && (
              <div className="readmore">
                <div className="readmore-content">
                  {paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {children}

        {galleryRows && galleryRows.length > 0 && (
          <div className="work-gallery">
            {galleryRows.map((row, rowIdx) => (
              <div className="gallery-row" key={rowIdx}>
                {row.map((block, blockIdx) => {
                  const refIndex = imgCounter++;
                  return (
                    <div
                      key={blockIdx}
                      className={`block block-${block.type}`}
                      data-columns={block.columns}
                      style={{ "--span": block.columns } as React.CSSProperties}
                    >
                      <button
                        type="button"
                        className="media gallery-zoom-trigger"
                        onClick={() => setLightboxIndex(refIndex)}
                        aria-label={
                          isEs
                            ? `Ampliar fotografía: ${block.alt}`
                            : `Expand photo: ${block.alt}`
                        }
                        style={
                          { "--focus": block.focus || "center" } as React.CSSProperties
                        }
                      >
                        <img
                          ref={(el) => {
                            galleryImgRefs.current[refIndex] = el;
                          }}
                          src={block.src}
                          alt={block.alt}
                          data-scroll-parallax="5%"
                        />
                        <span className="gallery-zoom-hint" aria-hidden="true">
                          +
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {photographer && (
          <footer className="work-credits">
            <p>
              {dict.projectDetail.photographer}: {photographer}
            </p>
          </footer>
        )}

        <section className="work-inquiry-band" aria-label={isEs ? "Asesoría de proyecto" : "Project inquiry"}>
          <div className="work-inquiry-copy">
            <p className="work-inquiry-title">
              {isEs
                ? "¿Te imaginas un espacio a medida con esta materialidad?"
                : "Envisioning a bespoke space with this materiality?"}
            </p>
            <p className="work-inquiry-sub">
              {isEs
                ? "Diseñamos y fabricamos arquitectura interior en Colombia. Agenda una llamada inicial de 30 minutos."
                : "We design and craft bespoke interior architecture in Colombia. Book a 30-minute discovery call."}
            </p>
          </div>
          <Link href={`/${lang}/contact`} className="work-inquiry-btn">
            {isEs ? "Agendar asesoría" : "Book a consultation"}
          </Link>
        </section>
      </article>

      {lightboxIndex !== null && flatGallery[lightboxIndex] && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={flatGallery[lightboxIndex].alt}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="gallery-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gallery-lightbox-bar">
              <span className="gallery-lightbox-counter">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(flatGallery.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="gallery-lightbox-close"
                onClick={() => setLightboxIndex(null)}
                aria-label={isEs ? "Cerrar vista ampliada" : "Close lightbox"}
              >
                {isEs ? "Cerrar" : "Close"} ✕
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              {flatGallery.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox-nav gallery-lightbox-nav--prev"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + flatGallery.length) %
                        flatGallery.length
                    )
                  }
                  aria-label={isEs ? "Fotografía anterior" : "Previous photo"}
                >
                  ‹
                </button>
              )}

              <img
                src={flatGallery[lightboxIndex].src}
                alt={flatGallery[lightboxIndex].alt}
                className="gallery-lightbox-img"
              />

              {flatGallery.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox-nav gallery-lightbox-nav--next"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % flatGallery.length)
                  }
                  aria-label={isEs ? "Siguiente fotografía" : "Next photo"}
                >
                  ›
                </button>
              )}
            </div>

            <p className="gallery-lightbox-caption">
              {flatGallery[lightboxIndex].alt}
            </p>
          </div>
        </div>
      )}

      <nav className="work-related" aria-label={relatedHeading}>
        <div className="work-related-header">
          <h2>{relatedHeading}</h2>
          <div className="work-prev-next">
            <Link href={prev.href} aria-label={`← ${prev.label}`}>
              ← {prev.label}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={next.href} aria-label={`${next.label} →`}>
              {next.label} →
            </Link>
          </div>
        </div>

        <ul className="works-grid">
          {related.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="work-link">
                <DuotoneImage
                  src={item.cover}
                  alt={item.alt}
                  ratio="3 / 4"
                  focus={item.focus || "center"}
                />
                <h3 className="work-title">{item.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
