"use client";

import React, { useEffect, useRef, useState } from "react";
import { Locale } from "@/data/translations";
import { officeData } from "@/data/office";
import DuotoneImage from "@/components/DuotoneImage";

interface OfficeClientProps {
  lang: Locale;
}

type SectionDockState = "top" | "bottom" | "";

export function OfficeClient({ lang }: OfficeClientProps) {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const processItemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [sectionStates, setSectionStates] = useState<SectionDockState[]>([
    "top",
    "bottom",
    "bottom",
    "bottom",
    "bottom",
  ]);
  const [processEnd, setProcessEnd] = useState(false);
  const [activeSteps, setActiveSteps] = useState<boolean[]>([
    true,
    false,
    false,
    false,
    false,
  ]);

  useEffect(() => {
    const updateScrollbarWidth = () => {
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty(
        "--scrollbar-width",
        `${sbw}px`
      );
    };

    const handleScroll = () => {
      const vh = window.innerHeight;
      if (vh < 640) {
        return;
      }

      let isContactMidTransition = false;

      const nextStates: SectionDockState[] = sectionRefs.current.map(
        (sec, idx) => {
          if (idx === 0 || !sec) return "top";
          const titleEl = sec.querySelector<HTMLElement>(".section-title");
          const titleOffsetH = titleEl ? titleEl.offsetHeight : 287;
          const rect = sec.getBoundingClientRect();
          const startThreshold = vh - titleOffsetH;

          if (rect.top > startThreshold) {
            return "bottom";
          } else if (rect.top <= 0) {
            if (idx === 4) {
              isContactMidTransition = true;
            }
            return "top";
          } else {
            if (idx === 4) {
              isContactMidTransition = true;
            }
            return "";
          }
        }
      );

      setSectionStates((prev) =>
        prev.every((v, i) => v === nextStates[i]) ? prev : nextStates
      );
      setProcessEnd(isContactMidTransition);

      if (window.innerWidth >= 978) {
        const triggerY = vh * 0.6;
        const nextActive = processItemRefs.current.map((li, idx) => {
          if (idx === 0) return true;
          if (!li) return false;
          const textEl = li.querySelector<HTMLElement>(".process-text") || li;
          return textEl.getBoundingClientRect().top <= triggerY;
        });
        setActiveSteps((prev) =>
          prev.every((v, i) => v === nextActive[i]) ? prev : nextActive
        );
      }
    };

    updateScrollbarWidth();
    handleScroll();

    window.addEventListener("resize", updateScrollbarWidth);
    window.addEventListener("resize", handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", updateScrollbarWidth);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (index: number) => {
    const sec = sectionRefs.current[index];
    if (!sec) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targetEl =
      index === 4
        ? sec.querySelector<HTMLElement>(".section-content") || sec
        : sec;
    const rect = targetEl.getBoundingClientRect();
    const style = window.getComputedStyle(targetEl);
    const marginTop = parseFloat(style.marginTop) || 0;
    const targetY = Math.max(0, rect.top + window.scrollY - marginTop);

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleTitleKeyDown = (
    e: React.KeyboardEvent<HTMLSpanElement>,
    index: number
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scrollToSection(index);
    }
  };

  const titles = officeData.sectionTitles[lang];

  return (
    <main
      data-sections="5"
      style={{ "--sections": 5 } as React.CSSProperties}
    >
      <header className="sr">
        <h1>{lang === "es" ? "Estudio" : "Office"}</h1>
      </header>

      {/* 01 Presentation */}
      <section
        ref={(el) => {
          sectionRefs.current[0] = el;
        }}
        className={`office-section section-presentation ${sectionStates[0]}`.trim()}
        style={{ "--index": 1 } as React.CSSProperties}
      >
        <h2 className="section-title ns">
          <span
            tabIndex={0}
            role="button"
            onClick={() => scrollToSection(0)}
            onKeyDown={(e) => handleTitleKeyDown(e, 0)}
          >
            {titles.presentation}
          </span>
        </h2>

        <div className="section-content">
          <p className="office-presentation split">
            {officeData.presentationHeadline[lang]}
          </p>

          <div className="office-banner block block-video-office block-video-landscape-portrait">
            <div className="media parallax">
              <picture
                className="img loaded"
                style={{ "--ratio": "1920 / 1080" } as React.CSSProperties}
              >
                <img
                  src={officeData.bannerImage}
                  alt="Dekhora Home Studio"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>
          </div>

          <div className="readmore office-readmore">
            {officeData.presentationParagraphs[lang].map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Team */}
      <section
        ref={(el) => {
          sectionRefs.current[1] = el;
        }}
        className={`office-section section-team ${sectionStates[1]}`.trim()}
        style={{ "--index": 2 } as React.CSSProperties}
      >
        <h2 className="section-title ns">
          <span
            tabIndex={0}
            role="button"
            onClick={() => scrollToSection(1)}
            onKeyDown={(e) => handleTitleKeyDown(e, 1)}
          >
            {titles.team}
          </span>
        </h2>

        <div className="section-content">
          <ul className="team-list">
            {officeData.team.map((member) => (
              <li key={member.name} className="team-member">
                <DuotoneImage
                  src={member.image}
                  alt={member.name}
                  ratio="1 / 1"
                  className="avatar"
                  priority
                />
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 Services */}
      <section
        ref={(el) => {
          sectionRefs.current[2] = el;
        }}
        className={`office-section section-services ${sectionStates[2]}`.trim()}
        style={{ "--index": 3 } as React.CSSProperties}
      >
        <h2 className="section-title ns">
          <span
            tabIndex={0}
            role="button"
            onClick={() => scrollToSection(2)}
            onKeyDown={(e) => handleTitleKeyDown(e, 2)}
          >
            {titles.services}
          </span>
        </h2>

        <div className="section-content">
          <ul>
            {officeData.services[lang].map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 Process */}
      <section
        ref={(el) => {
          sectionRefs.current[3] = el;
        }}
        className={`office-section section-process ${sectionStates[3]}${
          processEnd ? " end" : ""
        }`.trim()}
        style={{ "--index": 4 } as React.CSSProperties}
      >
        <h2 className="section-title ns">
          <span
            tabIndex={0}
            role="button"
            onClick={() => scrollToSection(3)}
            onKeyDown={(e) => handleTitleKeyDown(e, 3)}
          >
            {titles.process}
          </span>
        </h2>

        <div className="section-content">
          <ol className="process-list">
            {officeData.process.map((step, idx) => (
              <li
                key={step.title.en}
                ref={(el) => {
                  processItemRefs.current[idx] = el;
                }}
                className={`process${activeSteps[idx] ? " active" : ""}`}
              >
                <div
                  className="media cover work-cover parallax process-media"
                  style={{ "--ratio": "1 / 1" } as React.CSSProperties}
                >
                  <picture className="img img-color">
                    <img
                      src={step.image}
                      alt={step.title[lang]}
                      loading="eager"
                      decoding="async"
                    />
                  </picture>
                </div>
                <div className="process-text">
                  <h3 className="process-title">{step.title[lang]}</h3>
                  <p className="process-description">
                    {step.description[lang]}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 Contact */}
      <section
        ref={(el) => {
          sectionRefs.current[4] = el;
        }}
        className={`office-section section-contact ${sectionStates[4]}`.trim()}
        style={{ "--index": 5 } as React.CSSProperties}
      >
        <h2 className="section-title ns">
          <span
            className="title-contact"
            tabIndex={0}
            role="button"
            onClick={() => scrollToSection(4)}
            onKeyDown={(e) => handleTitleKeyDown(e, 4)}
          >
            {titles.contact}
          </span>
        </h2>
        <div className="section-content" />
      </section>
    </main>
  );
}
