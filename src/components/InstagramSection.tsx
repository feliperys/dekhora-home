"use client";

import React, { useEffect, useRef, useState } from "react";
import { getDictionary } from "@/data/translations";

interface InstagramSectionProps {
  lang: string;
}

interface GalleryPhoto {
  src: string;
  altEn: string;
  altEs: string;
  slotIndex: 0 | 1 | 2 | 3;
}

// Two distinct 4-card architectural sets matching Cartier WW26's asymmetric cadence
// (0: large portrait, 1: smaller overlapping portrait, 2: wide landscape, 3: tall portrait)
const PHOTO_GROUPS: GalleryPhoto[][] = [
  [
    {
      src: "/images/dekhora/barbosa-closet/closet-01.jpg",
      altEn: "Floor-to-ceiling European Ash custom closet in Barbosa",
      altEs: "Closet de piso a techo en Fresno Europeo en Barbosa",
      slotIndex: 0,
    },
    {
      src: "/images/dekhora/project-cocina-05.jpg",
      altEn: "Illuminated smoked-glass vitrine and slatted Fresno cabinetry",
      altEs: "Vitrina iluminada en vidrio ahumado y alistonado en Fresno",
      slotIndex: 1,
    },
    {
      src: "/images/dekhora/clean-guepsa-wide.jpg",
      altEn: "Bellota vertical timber louvers and warm recessed LED architecture",
      altEs: "Alistonado arquitectónico en madera Bellota e iluminación cálida",
      slotIndex: 2,
    },
    {
      src: "/images/dekhora/ig-DekYkZgsrdr.jpg",
      altEn: "Tactile stone joinery and indirect amber perimeter glow",
      altEs: "Carpintería arquitectónica y luz perimetral cálida",
      slotIndex: 3,
    },
  ],
  [
    {
      src: "/images/dekhora/project-cocina-06.jpg",
      altEn: "Integral Capri and Fresno kitchen peninsula with Calacatta Gold",
      altEs: "Cocina integral en Capri, Fresno y piedra sinterizada Calacatta Gold",
      slotIndex: 0,
    },
    {
      src: "/images/dekhora/clean-guepsa-planter-detail.jpg",
      altEn: "Sculptural vessel over dark Bellota cabinetry detail",
      altEs: "Detalle de mobiliario oscuro en Bellota y pieza cerámica",
      slotIndex: 1,
    },
    {
      src: "/images/dekhora/clean-barbosa-wide.jpg",
      altEn: "Open social kitchen bar with fluted Fresno cladding",
      altEs: "Barra social abierta con revestimiento alistonado en Fresno",
      slotIndex: 2,
    },
    {
      src: "/images/dekhora/barbosa-closet/closet-03.jpg",
      altEn: "Bespoke ash wood dressing room with warm linear lighting",
      altEs: "Vestier a medida en Fresno Europeo con iluminación lineal",
      slotIndex: 3,
    },
  ],
];

// Repeat 2x ([Group0, Group1, Group0, Group1]) so half-track widths match pixel-for-pixel
const LOOP_GROUPS: GalleryPhoto[][] = [
  PHOTO_GROUPS[0],
  PHOTO_GROUPS[1],
  PHOTO_GROUPS[0],
  PHOTO_GROUPS[1],
];

const INSTAGRAM_URL = "https://www.instagram.com/dekhorahome/";
const AUTO_SCROLL_SPEED_PX = 60; // Cartier GPt = 60 px/s
const DRAG_SCALE_TARGET = 0.9; // Cartier j1e = 0.9 scale-out during drag
const DRAG_LERP_LAMBDA = 6;
const RELEASE_LERP_LAMBDA = 6;
const CURSOR_FOLLOW_LAMBDA = 10;
const VELOCITY_WINDOW_MS = 80;
const MOMENTUM_FACTOR_MS = 140;
const MOMENTUM_MAX_PX = 420;
const IMAGE_BASE_SCALE = 1.2; // Cartier scaleOffsetAmount = 1.2 for parallax & drag bleed

export default function InstagramSection({ lang }: InstagramSectionProps) {
  const dict = getDictionary(lang);
  const isEs = lang === "es";

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackOuterRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const [inView, setInView] = useState(false);
  const [cursorShown, setCursorShown] = useState(false);
  const [cursorPressed, setCursorPressed] = useState(false);
  const [cursorOverMedia, setCursorOverMedia] = useState(false);

  // Reveal heading + handle cleanly when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Main Cartier physics engine: auto-scroll, pointer drag/momentum, drag scale (0.9),
  // opposing vertical card parallax (-9% / +9%), and custom lag cursor (< o >)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const viewportEl = viewportRef.current;
    const trackOuterEl = trackOuterRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !viewportEl || !trackOuterEl || !trackEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let halfTrackWidth = 0;
    let currentX = 0;
    let targetX = 0;
    let dragTargetX = 0;
    let autoSpeed = prefersReducedMotion ? 0 : AUTO_SCROLL_SPEED_PX;
    let currentAutoSpeed = autoSpeed;

    let isDragging = false;
    let isTouchPending = false;
    let activePointerId: number | null = null;
    let startClientX = 0;
    let startClientY = 0;
    let lastClientX = 0;
    let dragStartTargetX = 0;
    let totalDragMovement = 0;

    // Animated drag progress [0..1] mirroring Cartier's GSAP expo.out 1s in / 1.3s out
    let dragT = 0;
    let dragTStart = 0;
    let dragTTarget = 0;
    let dragAnimStart = 0;
    let dragAnimDuration = 1000;

    // Velocity samples for momentum throw
    const samples: Array<{ t: number; s: number }> = [];

    // Cursor lerp coordinates
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let cursorHasPos = false;

    const mediaWrappers = Array.from(
      trackEl.querySelectorAll<HTMLElement>(".instagram-card-parallax")
    );
    const mediaImgs = Array.from(
      trackEl.querySelectorAll<HTMLImageElement>(".instagram-card-img")
    );

    const measure = () => {
      halfTrackWidth = trackEl.scrollWidth / 2;
      wrapPositions();
    };

    const wrapPositions = () => {
      if (halfTrackWidth <= 0) return;
      let guard = 0;
      while (currentX >= halfTrackWidth && guard++ < 32) {
        currentX -= halfTrackWidth;
        targetX -= halfTrackWidth;
        dragTargetX -= halfTrackWidth;
      }
      guard = 0;
      while (currentX < 0 && guard++ < 32) {
        currentX += halfTrackWidth;
        targetX += halfTrackWidth;
        dragTargetX += halfTrackWidth;
      }
    };

    const pruneSamples = (now: number) => {
      while (samples.length && samples[0].t < now - VELOCITY_WINDOW_MS) {
        samples.shift();
      }
    };

    const setDragScaleState = (dragging: boolean) => {
      if (prefersReducedMotion) {
        dragT = 0;
        dragTTarget = 0;
        return;
      }
      dragTStart = dragT;
      dragTTarget = dragging ? 1 : 0;
      dragAnimStart = performance.now();
      dragAnimDuration = dragging ? 1000 : 1300;
    };

    const expoOut = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));

    const beginDrag = (e: PointerEvent) => {
      isDragging = true;
      dragTargetX = currentX;
      targetX = currentX;
      dragStartTargetX = dragTargetX;
      lastClientX = e.clientX;
      samples.length = 0;
      samples.push({ t: performance.now(), s: dragTargetX });
      setDragScaleState(true);
      setCursorPressed(true);
      try {
        viewportEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on non-primary pointers
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      activePointerId = e.pointerId;
      startClientX = e.clientX;
      startClientY = e.clientY;
      lastClientX = e.clientX;
      totalDragMovement = 0;

      if (e.pointerType === "touch") {
        isTouchPending = true;
        return;
      }
      isTouchPending = false;
      beginDrag(e);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activePointerId !== null && e.pointerId !== activePointerId) return;

      if (isTouchPending && e.pointerType === "touch") {
        const dx = Math.abs(e.clientX - startClientX);
        const dy = Math.abs(e.clientY - startClientY);
        if (dx < 6 && dy < 6) return;
        if (dx > dy) {
          isTouchPending = false;
          beginDrag(e);
        } else {
          // Vertical scroll gesture — yield back to browser
          isTouchPending = false;
          activePointerId = null;
          return;
        }
      }

      if (!isDragging) return;
      if (e.cancelable) e.preventDefault();

      const now = performance.now();
      const dx = e.clientX - lastClientX;
      lastClientX = e.clientX;
      totalDragMovement += Math.abs(dx);

      const multiplier = window.innerWidth >= 1280 ? 1.65 : 1.8;
      dragTargetX -= dx * multiplier;
      pruneSamples(now);
      samples.push({ t: now, s: dragTargetX });
    };

    const endDrag = (e: PointerEvent) => {
      if (isTouchPending) {
        isTouchPending = false;
        activePointerId = null;
        return;
      }
      if (!isDragging) return;

      isDragging = false;
      activePointerId = null;
      setDragScaleState(false);
      setCursorPressed(false);

      try {
        viewportEl.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }

      const now = performance.now();
      pruneSamples(now);

      let nextTarget = dragTargetX;
      if (samples.length >= 2) {
        const newest = samples[samples.length - 1];
        const prev = samples[samples.length - 2];
        const dt = newest.t - prev.t;
        if (dt > 0.001) {
          let momentum = ((newest.s - prev.s) / dt) * MOMENTUM_FACTOR_MS;
          if (Math.abs(momentum) > MOMENTUM_MAX_PX) {
            momentum = Math.sign(momentum) * MOMENTUM_MAX_PX;
          }
          nextTarget = dragTargetX + momentum;
        }
      }

      if (!prefersReducedMotion && AUTO_SCROLL_SPEED_PX > 0 && samples.length >= 2) {
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dir = Math.sign(last.s - first.s) || Math.sign(dragTargetX - dragStartTargetX);
        if (dir !== 0) {
          autoSpeed = dir * AUTO_SCROLL_SPEED_PX;
        }
      }

      currentAutoSpeed = autoSpeed;
      targetX = nextTarget;
      dragTargetX = currentX;
      wrapPositions();
    };

    const onClickLinkGuard = (e: MouseEvent) => {
      // Prevent opening link after a drag gesture
      if (totalDragMovement > 8) {
        e.preventDefault();
      }
    };

    const onMouseMoveGlobal = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!cursorHasPos) {
        cursorX = mouseX;
        cursorY = mouseY;
        cursorHasPos = true;
      }
      const el = document.elementFromPoint(mouseX, mouseY);
      const insideSlider = Boolean(el?.closest("[data-cursor-slider]"));
      setCursorShown(insideSlider);
      setCursorOverMedia(Boolean(insideSlider && el?.closest("[data-cursor-slider-media]")));
    };

    const onMouseLeaveViewport = () => {
      if (!isDragging) {
        setCursorShown(false);
        setCursorOverMedia(false);
      }
    };

    let rafId = 0;
    let prevTime = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = prevTime > 0 ? Math.min((now - prevTime) / 1000, 0.05) : 0;
      prevTime = now;

      // 1. Marquee speed damping while dragging
      if (dt > 0) {
        if (isDragging) {
          const damp = Math.min(1, 10 * dt);
          currentAutoSpeed += (0 - currentAutoSpeed) * damp;
        } else {
          currentAutoSpeed = autoSpeed;
        }

        if (currentAutoSpeed !== 0) {
          const advance = currentAutoSpeed * dt;
          currentX += advance;
          dragTargetX += advance;
          targetX += advance;
        }
      }

      // 2. Smooth horizontal position lerp
      if (isDragging) {
        const diff = dragTargetX - currentX;
        currentX += prefersReducedMotion ? diff : diff * Math.min(1, DRAG_LERP_LAMBDA * dt);
      } else {
        const diff = targetX - currentX;
        currentX += prefersReducedMotion ? diff : diff * Math.min(1, RELEASE_LERP_LAMBDA * dt);
      }

      wrapPositions();
      trackEl.style.transform = `translate3d(${(-currentX).toFixed(2)}px, 0, 0)`;

      // 3. Animated drag scale-out (1 -> 0.9) & inverse image counter-scale
      if (dragT !== dragTTarget) {
        const elapsed = now - dragAnimStart;
        const p = Math.min(1, elapsed / dragAnimDuration);
        dragT = dragTStart + (dragTTarget - dragTStart) * expoOut(p);
        if (p >= 1) dragT = dragTTarget;
      }

      const frameScale = 1 + (DRAG_SCALE_TARGET - 1) * dragT;
      trackOuterEl.style.transform = `scale(${frameScale.toFixed(4)})`;

      // 4. Vertical scroll parallax (-9% / +9%) + counter-scale per card
      const vh = window.innerHeight || 1;
      const rect = viewportEl.getBoundingClientRect();
      // Normalized progress [-1..1] while viewport crosses the screen
      const centerRatio = (vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh * 0.5 + rect.height * 0.5);
      const clampedProgress = Math.max(-1, Math.min(1, centerRatio));
      const invImgScale = IMAGE_BASE_SCALE / Math.max(0.5, frameScale);

      for (let i = 0; i < mediaWrappers.length; i++) {
        const wrapper = mediaWrappers[i];
        const img = mediaImgs[i];
        const dir = i % 2 === 0 ? -1 : 1;
        const parallaxY = prefersReducedMotion ? 0 : clampedProgress * 9 * dir;
        wrapper.style.transform = `translate3d(0, ${parallaxY.toFixed(2)}%, 0)`;
        if (img) {
          img.style.transform = `scale(${invImgScale.toFixed(4)})`;
        }
      }

      // 5. Smooth lag follow for custom < o > cursor
      const cursorEl = cursorRef.current;
      if (cursorEl && cursorHasPos) {
        const cMix = Math.min(1, CURSOR_FOLLOW_LAMBDA * (dt || 0.016));
        cursorX += (mouseX - cursorX) * cMix;
        cursorY += (mouseY - cursorY) * cMix;
        cursorEl.style.transform = `translate3d(${(cursorX - 41).toFixed(1)}px, ${(cursorY - 21).toFixed(1)}px, 0)`;
      }
    };

    measure();
    rafId = requestAnimationFrame(tick);

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(viewportEl);
    resizeObserver?.observe(trackEl);

    const preventTouchMove = (e: TouchEvent) => {
      if (isDragging && e.cancelable) e.preventDefault();
    };

    viewportEl.addEventListener("pointerdown", onPointerDown);
    viewportEl.addEventListener("pointermove", onPointerMove);
    viewportEl.addEventListener("pointerup", endDrag);
    viewportEl.addEventListener("pointercancel", endDrag);
    viewportEl.addEventListener("click", onClickLinkGuard);
    viewportEl.addEventListener("mouseleave", onMouseLeaveViewport);
    viewportEl.addEventListener("touchmove", preventTouchMove, { passive: false });
    window.addEventListener("pointermove", onMouseMoveGlobal, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      viewportEl.removeEventListener("pointerdown", onPointerDown);
      viewportEl.removeEventListener("pointermove", onPointerMove);
      viewportEl.removeEventListener("pointerup", endDrag);
      viewportEl.removeEventListener("pointercancel", endDrag);
      viewportEl.removeEventListener("click", onClickLinkGuard);
      viewportEl.removeEventListener("mouseleave", onMouseLeaveViewport);
      viewportEl.removeEventListener("touchmove", preventTouchMove);
      window.removeEventListener("pointermove", onMouseMoveGlobal);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section
      id="instagram-community"
      ref={sectionRef}
      className={`instagram-community${inView ? " is-visible" : ""}`}
      aria-labelledby="instagram-community-heading"
    >
      {/* Top Centered Editorial Heading & Handle (Cartier TextBlock equivalent) */}
      <div className="instagram-header">
        <h2 id="instagram-community-heading" className="instagram-title">
          {dict.home.instagramHeadline}
        </h2>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-handle"
        >
          {dict.home.instagramHandle}
        </a>
      </div>

      {/* Infinite Staggered Asymmetric Gallery (Cartier SliderBlock equivalent) */}
      <div
        ref={viewportRef}
        className={`instagram-viewport${cursorPressed ? " is-dragging" : ""}`}
        data-cursor-slider=""
        aria-roledescription="carousel"
        aria-label={dict.home.instagramHeadline}
      >
        <div ref={trackOuterRef} className="instagram-track-outer">
          <div ref={trackRef} className="instagram-track">
            {LOOP_GROUPS.map((group, groupIdx) => (
              <React.Fragment key={`group-${groupIdx}`}>
                <div className="instagram-slide-group">
                  {group.map((photo, photoIdx) => (
                    <a
                      key={`item-${groupIdx}-${photoIdx}`}
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                      className={`instagram-card-link instagram-media instagram-media--${photo.slotIndex}`}
                      aria-label={`${isEs ? photo.altEs : photo.altEn} — ${dict.home.instagramHandle}`}
                    >
                      <div
                        className="instagram-card-parallax"
                        data-cursor-slider-media=""
                      >
                        <img
                          src={photo.src}
                          alt={isEs ? photo.altEs : photo.altEn}
                          draggable={false}
                          loading="lazy"
                          className="instagram-card-img"
                        />
                      </div>
                    </a>
                  ))}
                </div>
                <div className="instagram-loop-gap" aria-hidden="true" />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Cartier-style Floating Circle & Arrows Cursor */}
      <div
        ref={cursorRef}
        className={`cursor-slider${cursorShown ? " cursor-slider--shown" : ""}${
          cursorPressed ? " cursor-slider--pressed" : ""
        }${cursorOverMedia ? " cursor-slider--over-media" : ""}`}
        aria-hidden="true"
      >
        <svg
          className="cursor-slider__svg"
          width="82"
          height="42"
          viewBox="0 0 82 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="cursor-slider__arrow cursor-slider__arrow--left">
            <path d="M4 18L0 21L4 24V18Z" fill="currentColor" />
          </g>
          <g className="cursor-slider__ring-visibility">
            <g className="cursor-slider__ring-interaction">
              <circle
                className="cursor-slider__ring-circle"
                cx="41"
                cy="21"
                r="20.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          </g>
          <g className="cursor-slider__arrow cursor-slider__arrow--right">
            <path d="M78 18L82 21L78 24V18Z" fill="currentColor" />
          </g>
        </svg>
      </div>
    </section>
  );
}
