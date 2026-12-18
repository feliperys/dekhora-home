"use client";

import React, { useEffect, useRef } from "react";

interface DuotoneImageProps {
  src: string;
  alt: string;
  ratio?: string;
  focus?: string;
  className?: string;
  priority?: boolean;
}

export default function DuotoneImage({
  src,
  alt,
  ratio = "3 / 4",
  focus = "center",
  className = "",
  priority = false,
}: DuotoneImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    const colorEl = colorRef.current;
    if (!el || !colorEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const isTouchDevice = !window.matchMedia(
      "(any-hover: hover) and (pointer: fine)"
    ).matches;

    if (!isTouchDevice) return;

    // On touch/mobile devices, crossfade .img-color opacity 0 -> 1 -> 0 as card passes viewport center (verified in O0() of app.js)
    const onScroll = () => {
      const vh = window.innerHeight || 1;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height * 0.5;
      if (center <= 0 || center >= vh) {
        colorEl.style.opacity = "0";
        return;
      }
      const progress = 1 - Math.abs(center - vh * 0.5) / (vh * 0.5);
      const clamped = Math.max(0, Math.min(1, progress));
      colorEl.style.opacity = clamped.toFixed(2);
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
    <div
      ref={containerRef}
      className={`media cover duotone ${className}`.trim()}
      style={
        {
          "--ratio": ratio,
          "--focus": focus,
        } as React.CSSProperties
      }
    >
      <picture className="img img-gray loaded">
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : undefined}
          style={{ objectPosition: focus }}
        />
      </picture>
      <picture ref={colorRef} className="img img-color loaded">
        <img
          src={src}
          alt=""
          aria-hidden="true"
          loading={priority ? "eager" : undefined}
          style={{ objectPosition: focus }}
        />
      </picture>
    </div>
  );
}
