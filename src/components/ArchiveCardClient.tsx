"use client";

import React, { useState } from "react";
import { ArchiveItem } from "@/data/archive";
import { Locale } from "@/data/translations";
import DuotoneImage from "@/components/DuotoneImage";

interface ArchiveCardClientProps {
  item: ArchiveItem;
  lang: Locale;
  labels: {
    archivePrefix: string;
    soldOut: string;
    object: string;
    quantity: string;
    condition: string;
    price: string;
  };
}

export function ArchiveCardClient({
  item,
  lang,
  labels,
}: ArchiveCardClientProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const hasMultiple = item.images.length > 1;

  const handleNextSlide = () => {
    if (!hasMultiple) return;
    setActiveSlide((prev) => (prev + 1) % item.images.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveSlide((prev) => (prev + 1) % item.images.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveSlide(
        (prev) => (prev - 1 + item.images.length) % item.images.length
      );
    }
  };

  return (
    <article className="archive">
      <div
        className={`archive-media ns${hasMultiple ? " swiper" : ""}`}
        onClick={handleNextSlide}
        onKeyDown={handleKeyDown}
        tabIndex={hasMultiple ? 0 : undefined}
        role={hasMultiple ? "button" : undefined}
        aria-label={
          hasMultiple
            ? `${labels.archivePrefix} #${item.number} — ${item.object[lang]} (${activeSlide + 1}/${item.images.length})`
            : undefined
        }
      >
        <div
          className="archive-slides"
          style={{
            transform: `translate3d(-${activeSlide * 100}%, 0, 0)`,
          }}
        >
          {item.images.map((imgSrc, idx) => (
            <div key={imgSrc + idx} className="archive-slide">
              <DuotoneImage
                src={imgSrc}
                alt={`${item.object[lang]} — ${idx + 1}`}
                ratio="3 / 4"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>
        {hasMultiple && (
          <div className="archive-pagination" aria-hidden="true">
            {item.images.map((_, idx) => (
              <span
                key={idx}
                className={`swiper-pagination-bullet${
                  idx === activeSlide ? " swiper-pagination-bullet-active" : ""
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="archive-text">
        <header className="archive-header">
          <h2 className="archive-title">
            {labels.archivePrefix} #{item.number}
          </h2>
          {item.soldOut && <span className="soldout">{labels.soldOut}</span>}
        </header>

        <dl className="specs archive-specs">
          <dt>{labels.object}</dt>
          <dd title={item.object[lang]}>{item.object[lang]}</dd>
          <dt>{labels.quantity}</dt>
          <dd title={item.quantity}>{item.quantity}</dd>
          <dt>{labels.condition}</dt>
          <dd title={item.condition[lang]}>{item.condition[lang]}</dd>
          <dt>{labels.price}</dt>
          <dd title={item.price[lang]}>{item.price[lang]}</dd>
        </dl>
      </div>
    </article>
  );
}
