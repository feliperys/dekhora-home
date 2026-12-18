"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { getDictionary } from "@/data/translations";

interface FooterProps {
  lang: string;
}

export default function Footer({ lang }: FooterProps) {
  const dict = getDictionary(lang);
  const footerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  // Scroll-linked footer reveal matching L0() in app.js (fromTo .footer-grid { yPercent: -20, opacity: 0 } -> { yPercent: 0, opacity: 1 })
  useEffect(() => {
    const footerEl = footerRef.current;
    const gridEl = gridRef.current;
    if (!footerEl || !gridEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const onScroll = () => {
      const vh = window.innerHeight || 1;
      const rect = footerEl.getBoundingClientRect();
      const footerH = rect.height || 168;
      if (rect.top >= vh) {
        gridEl.style.transform = "translate3d(0, 0%, 0)";
        gridEl.style.opacity = "1";
        return;
      }
      // Progress: 0 when footer top hits viewport bottom, 1 when footer bottom hits viewport bottom
      const rawProgress = (vh - rect.top) / footerH;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const yPercent = -20 * (1 - progress);
      gridEl.style.transform = `translate3d(0, ${yPercent.toFixed(2)}%, 0)`;
      gridEl.style.opacity = Math.max(0.15, progress).toFixed(3);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <ul ref={gridRef} className="footer-grid">
        <li className="logo">
          <Link href={`/${lang}`} aria-label="dekhora home">
            <img src="/logos/Dekhora_Light_Min.svg" alt="Dekhora Home" />
          </Link>
        </li>
        <li className="contacts">
          <a href={`mailto:${dict.contact.email}`}>{dict.contact.email}</a>
          <a href={`tel:${dict.contact.phoneHref}`}>{dict.contact.phone}</a>
        </li>
        <li className="rs">
          <a
            href="https://www.instagram.com/dekhorahome/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://www.instagram.com/p/DfDVfnRGBum/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Portfolio Reel
          </a>
        </li>
        <li className="legal">
          <Link href={`/${lang}/legal-notice`}>{dict.footer.legalNotice}</Link>
          <Link href={`/${lang}/privacy-policy`}>
            {dict.footer.privacyPolicy}
          </Link>
        </li>
        <li className="credits">
          <p>{dict.footer.copyright}</p>
          <p>
            By{" "}
            <a
              href="https://www.instagram.com/dekhorahome/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dekhora Studio
            </a>
          </p>
        </li>
      </ul>
    </footer>
  );
}
