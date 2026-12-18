import React from "react";
import Link from "next/link";
import DuotoneImage from "@/components/DuotoneImage";
import { CityWork, workHref } from "@/data/works";
import { TranslationDictionary } from "@/data/translations";

interface CityWorksGridProps {
  lang: string;
  cityTitle: string;
  works: CityWork[];
  dict: TranslationDictionary;
}

/** dekhora-archive style grid listing every work done in one city. */
export default function CityWorksGrid({
  lang,
  cityTitle,
  works,
  dict,
}: CityWorksGridProps) {
  const l: "en" | "es" = lang === "es" ? "es" : "en";

  return (
    <section className="city-works" aria-labelledby="city-works-title">
      <header className="city-works-header">
        <h2 id="city-works-title">
          {dict.projectDetail.worksIn} {cityTitle}
        </h2>
        <span className="city-works-count">
          {String(works.length).padStart(2, "0")}
        </span>
      </header>

      <ul className="archives-grid city-works-grid">
        {works.map((work, idx) => (
          <li key={work.slug}>
            <Link href={workHref(lang, work)} className="archive city-work">
              <div className="archive-media">
                <DuotoneImage
                  src={work.coverImage}
                  alt={`${work.title[l]} — ${work.cityTitle}`}
                  ratio="3 / 4"
                  focus={work.coverFocus}
                  priority={idx < 3}
                />
              </div>
              <div className="archive-text">
                <header className="archive-header">
                  <h3 className="archive-title">
                    #{String(idx + 1).padStart(3, "0")} {work.title[l]}
                  </h3>
                </header>
                <dl className="specs archive-specs">
                  <dt>{dict.projectDetail.category}</dt>
                  <dd title={work.category[l]}>{work.category[l]}</dd>
                  {work.material ? (
                    <>
                      <dt>{dict.projectDetail.material}</dt>
                      <dd title={work.material[l]}>{work.material[l]}</dd>
                    </>
                  ) : (
                    work.area && (
                      <>
                        <dt>{dict.projectDetail.area}</dt>
                        <dd>{work.area}</dd>
                      </>
                    )
                  )}
                  <dt>{dict.projectDetail.year}</dt>
                  <dd>{work.year}</dd>
                </dl>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

