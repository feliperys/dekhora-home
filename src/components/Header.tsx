"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/data/translations";

interface HeaderProps {
  lang: string;
  transparent?: boolean;
  scrollSolidOnHero?: boolean;
}

export default function Header({
  lang,
  transparent = false,
  scrollSolidOnHero = false,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const pathname = usePathname() || `/${lang}`;
  const dict = getDictionary(lang);

  useEffect(() => {
    if (!scrollSolidOnHero && !transparent) {
      setScrolledPastHero(false);
      return;
    }

    const onScroll = () => {
      const lightSection = document.querySelector(
        ".work-texts, .instagram-community"
      );
      if (lightSection) {
        const rect = lightSection.getBoundingClientRect();
        const threshold = lightSection.classList.contains("instagram-community")
          ? 48
          : 20;
        setScrolledPastHero(rect.top <= threshold);
      } else if (scrollSolidOnHero) {
        const threshold = Math.max(window.innerHeight - 260, 100);
        setScrolledPastHero(window.scrollY >= threshold);
      } else {
        setScrolledPastHero(false);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [scrollSolidOnHero, transparent, pathname]);

  // Close mobile menu on Escape key and lock scroll while open
  useEffect(() => {
    if (!menuOpen) {
      document.documentElement.classList.remove("lenis-stopped");
      return;
    }

    document.documentElement.classList.add("lenis-stopped");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.classList.remove("lenis-stopped");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Build equivalent route in alternate language
  const switchLangHref = (targetLang: string) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return `/${targetLang}`;
    segments[0] = targetLang;
    return `/${segments.join("/")}`;
  };

  const isActive = (segment: string) => pathname.includes(`/${segment}`);

  const isTransparent = transparent && !menuOpen && !scrolledPastHero;
  const useLightLogo = isTransparent || menuOpen;

  return (
    <header
      className={`header${isTransparent ? " transparent" : ""}${
        menuOpen ? " open" : ""
      }`}
    >
      <a href="#main-content" className="skip-link">
        {lang === "es" ? "Ir al contenido principal" : "Skip to main content"}
      </a>
      <div className="header-logo">
        <Link
          href={`/${lang}`}
          aria-label="Dekhora Home"
          onClick={() => setMenuOpen(false)}
        >
          {/* Desktop Main Logo (Light vs Dark) */}
          <img
            src={
              useLightLogo
                ? "/logos/Dekhora_Light_Min.svg"
                : "/logos/Dekhora_Dark_Main.svg"
            }
            alt="Dekhora Home"
            className="header-logo-main"
          />
          {/* Mobile Isotype (White vs Coffee) */}
          <img
            src={
              useLightLogo
                ? "/logos/Dekhora_ISO_White.svg"
                : "/logos/Dekhora_ISO_Coffe.svg"
            }
            alt="Dekhora Home"
            className="header-logo-iso"
          />
        </Link>
      </div>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="menu"
        aria-label={dict.nav.menu}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {!menuOpen ? (
          <span className="menu-toggle-open">{dict.nav.menu}</span>
        ) : (
          <span className="menu-toggle-close">{dict.nav.close}</span>
        )}
      </button>

      <nav className={`menu${menuOpen ? " open" : ""}`} id="menu">
        <ul className="menu-links">
          <li>
            <Link
              href={`/${lang}/projects`}
              className={isActive("projects") ? "active" : undefined}
              aria-current={isActive("projects") ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span>{dict.nav.projects}</span>
            </Link>
          </li>
          <li>
            <Link
              href={`/${lang}/dsgn-archive`}
              className={isActive("dsgn-archive") ? "active" : undefined}
              aria-current={isActive("dsgn-archive") ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span>{dict.nav.archive}</span>
            </Link>
          </li>
          <li>
            <Link
              href={`/${lang}/office`}
              className={isActive("office") ? "active" : undefined}
              aria-current={isActive("office") ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span>{dict.nav.office}</span>
            </Link>
          </li>
          <li>
            <Link
              href={`/${lang}/contact`}
              className={isActive("contact") ? "active" : undefined}
              aria-current={isActive("contact") ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span>{dict.nav.contact}</span>
            </Link>
          </li>
        </ul>

        <div className="languages">
          {lang === "es" ? (
            <Link
              hrefLang="en"
              href={switchLangHref("en")}
              aria-label="English"
              onClick={() => setMenuOpen(false)}
            >
              en
            </Link>
          ) : (
            <Link
              hrefLang="es"
              href={switchLangHref("es")}
              aria-label="Español"
              onClick={() => setMenuOpen(false)}
            >
              es
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
