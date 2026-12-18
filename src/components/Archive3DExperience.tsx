"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  ColorToneCategory,
  MATERIAL_COLOR_ARCHIVE,
  MaterialColorSample,
  ProjectSpaceType,
  SPACE_TYPE_LABELS,
  TONE_CATEGORY_LABELS,
} from "@/data/materialArchive";
import { Locale } from "@/data/translations";

interface Archive3DExperienceProps {
  lang: Locale;
}

const CITIES_FILTER = [
  { slug: "barbosa", label: "Barbosa" },
  { slug: "guepsa", label: "Güepsa" },
  { slug: "tunja", label: "Tunja" },
  { slug: "bogota", label: "Bogotá" },
  { slug: "villa-de-leyva", label: "Villa de Leyva" },
];

const ZOOM_LEVELS = [1, 1.38, 1.78];

/** Builds a crisp architectural milled specimen plank (~2.85 x 4.15 x 0.14, matching Xiloteca's square-edged plaques). */
function createBeveledPlaqueGeometry(
  width = 2.85,
  height = 4.15,
  depth = 0.14
): THREE.ExtrudeGeometry {
  const r = 0.018;
  const hw = width / 2;
  const hh = height / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const bevelSize = 0.012;
  const bevelThickness = 0.014;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize,
    bevelThickness,
  });

  geo.center();

  // Re-normalize UVs to [0..1] across full front/back bounding footprint
  const posAttr = geo.attributes.position;
  const uvAttr = geo.attributes.uv;
  const totalW = width + bevelSize * 2;
  const totalH = height + bevelSize * 2;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const u = (x + totalW / 2) / totalW;
    const v = (y + totalH / 2) / totalH;
    uvAttr.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
  }
  uvAttr.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Generates a soft rectangular ambient cast shadow texture matching flat 3D specimen plaques on a light stone surface. */
function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Layered soft-blurred rectangular shadow matching Xiloteca's overhead plaque shadows
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (typeof ctx.filter === "string") {
      ctx.filter = "blur(18px)";
      ctx.fillStyle = "rgba(42, 28, 18, 0.34)";
      ctx.fillRect(42, 42, canvas.width - 84, canvas.height - 84);
      ctx.filter = "blur(8px)";
      ctx.fillStyle = "rgba(42, 28, 18, 0.18)";
      ctx.fillRect(50, 50, canvas.width - 100, canvas.height - 100);
      ctx.filter = "none";
    } else {
      ctx.fillStyle = "rgba(42, 28, 18, 0.18)";
      ctx.fillRect(48, 48, canvas.width - 96, canvas.height - 96);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function inOutQuart(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

/** Dedicated interactive 3D tilt inspector matching Xiloteca's specimen modal viewer (#viewer3d). */
function SpecimenViewer3D({ sample }: { sample: MaterialColorSample }) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const rect = container.getBoundingClientRect();
    const w = Math.max(240, rect.width || 360);
    const h = Math.max(240, rect.height || 360);

    const camera = new THREE.PerspectiveCamera(28, w / h, 0.1, 100);
    camera.position.set(0, 0, 11.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfcf9f4, 0x7b695d, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.55);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe6cc, 0.7);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const geo = createBeveledPlaqueGeometry(2.65, 3.65, 0.34);
    const texLoader = new THREE.TextureLoader();
    const texture = texLoader.load(sample.textureImage);
    texture.colorSpace = THREE.SRGBColorSpace;

    const frontMat = new THREE.MeshStandardMaterial({
      map: texture,
      bumpMap: texture,
      bumpScale: 0.014,
      roughness: sample.roughness,
      metalness: 0.04,
    });
    const edgeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(sample.edgeHex),
      roughness: Math.min(0.9, sample.roughness + 0.08),
      metalness: 0.05,
    });

    const plaque = new THREE.Mesh(geo, [frontMat, edgeMat]);
    plaque.rotation.set(-0.08, 0.18, 0);
    scene.add(plaque);

    let pointerInside = false;
    let targetRotX = -0.06;
    let targetRotY = 0.22;

    const onMove = (e: PointerEvent) => {
      const box = container.getBoundingClientRect();
      const nx = ((e.clientX - box.left) / box.width) * 2 - 1;
      const ny = ((e.clientY - box.top) / box.height) * 2 - 1;
      pointerInside = true;
      targetRotY = nx * 0.48;
      targetRotX = ny * 0.32;
    };
    const onLeave = () => {
      pointerInside = false;
    };

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);

    const onResize = () => {
      const r2 = container.getBoundingClientRect();
      const nw = Math.max(200, r2.width || w);
      const nh = Math.max(200, r2.height || h);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer?.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const startTime = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const t = (now - startTime) * 0.001;
      if (!pointerInside) {
        targetRotY = Math.sin(t * 0.75) * 0.26;
        targetRotX = Math.cos(t * 0.55) * 0.1;
      }
      plaque.rotation.y += (targetRotY - plaque.rotation.y) * 0.08;
      plaque.rotation.x += (targetRotX - plaque.rotation.x) * 0.08;
      plaque.position.y = Math.sin(t * 1.4) * 0.06;
      renderer?.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      texture.dispose();
      frontMat.dispose();
      edgeMat.dispose();
      renderer?.dispose();
    };
  }, [sample]);

  return <div ref={hostRef} className="archive3d-modal-canvas" />;
}

export default function Archive3DExperience({ lang }: Archive3DExperienceProps) {
  const isEs = lang === "es";

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const labelsLayerRef = useRef<HTMLDivElement | null>(null);
  const pointerTooltipRef = useRef<HTMLDivElement | null>(null);

  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [filterOpen, setFilterOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTones, setSelectedTones] = useState<ColorToneCategory[]>([]);
  const [selectedSpaces, setSelectedSpaces] = useState<ProjectSpaceType[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [zoomIdx, setZoomIdx] = useState(0);
  const [selectedSample, setSelectedSample] =
    useState<MaterialColorSample | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const availableCities = useMemo(() => {
    const activeSlugs = new Set<string>();
    MATERIAL_COLOR_ARCHIVE.forEach((s) =>
      s.projects.forEach((p) => activeSlugs.add(p.citySlug))
    );
    return CITIES_FILTER.filter((c) => activeSlugs.has(c.slug));
  }, []);

  const availableBrands = useMemo(() => {
    const names = new Set<string>();
    MATERIAL_COLOR_ARCHIVE.forEach((s) => {
      if (s.brand?.name) names.add(s.brand.name);
      if (s.brand?.distributor) names.add(s.brand.distributor);
    });
    return Array.from(names);
  }, []);

  const filteredSamples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MATERIAL_COLOR_ARCHIVE.filter((sample) => {
      if (
        selectedTones.length > 0 &&
        !selectedTones.includes(sample.toneCategory)
      ) {
        return false;
      }
      if (
        selectedSpaces.length > 0 &&
        !sample.projects.some((p) => selectedSpaces.includes(p.spaceType))
      ) {
        return false;
      }
      if (
        selectedCities.length > 0 &&
        !sample.projects.some((p) => selectedCities.includes(p.citySlug))
      ) {
        return false;
      }
      if (selectedBrands.length > 0) {
        const matchesBrand =
          (sample.brand?.name && selectedBrands.includes(sample.brand.name)) ||
          (sample.brand?.distributor &&
            selectedBrands.includes(sample.brand.distributor));
        if (!matchesBrand) return false;
      }
      if (q) {
        const hay = [
          sample.code,
          sample.name.en,
          sample.name.es,
          sample.subtitle.en,
          sample.subtitle.es,
          sample.brand?.name || "",
          sample.brand?.distributor || "",
          ...sample.projects.map((p) => `${p.title.en} ${p.title.es} ${p.cityTitle}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedTones, selectedSpaces, selectedCities, selectedBrands]);

  // Ref mirrors synced into WebGL animation loop cleanly
  const viewModeRef = useRef(viewMode);
  const zoomIdxRef = useRef(zoomIdx);
  const filteredRef = useRef(filteredSamples);
  const highlightedIdRef = useRef(highlightedId);
  const focusSampleFnRef = useRef<((id: string) => void) | null>(null);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);
  useEffect(() => {
    zoomIdxRef.current = zoomIdx;
  }, [zoomIdx]);
  useEffect(() => {
    filteredRef.current = filteredSamples;
  }, [filteredSamples]);
  useEffect(() => {
    highlightedIdRef.current = highlightedId;
  }, [highlightedId]);

  // Close modal / drawers on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedSample) setSelectedSample(null);
        else if (filterOpen) setFilterOpen(false);
        else if (infoOpen) setInfoOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedSample, filterOpen, infoOpen]);

  // Main Three.js WebGL 3D Engine (Xiloteca Carousel + Overhead 3D Table Grid)
  useEffect(() => {
    const host = canvasHostRef.current;
    const labelsLayer = labelsLayerRef.current;
    const tooltipEl = pointerTooltipRef.current;
    if (!host || !labelsLayer || !tooltipEl) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      setWebglSupported(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xede5db);

    const rect = host.getBoundingClientRect();
    const initW = Math.max(320, rect.width || window.innerWidth);
    const initH = Math.max(360, rect.height || window.innerHeight - 64);

    // Camera starts in Xiloteca's axonometric Carousel View (-52, 46, -68) with narrow FOV
    const CAROUSEL_CAM = new THREE.Vector3(-52, 46, -68);
    const camera = new THREE.PerspectiveCamera(6.2, initW / initH, 0.5, 450);
    camera.position.copy(CAROUSEL_CAM);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    // Warm gallery lighting matching Xiloteca's limestone / warehouse look
    const hemiLight = new THREE.HemisphereLight(0xfdfaf5, 0x998779, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(-28, 52, -44);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf5e8d8, 0.55);
    fillLight.position.set(22, 18, 30);
    scene.add(fillLight);

    const plaqueGeo = createBeveledPlaqueGeometry(2.85, 4.15, 0.14);
    const shadowGeo = new THREE.PlaneGeometry(3.8, 5.2);
    const shadowTex = createSoftShadowTexture();
    const texLoader = new THREE.TextureLoader();

    interface PlaqueEntry {
      sample: MaterialColorSample;
      group: THREE.Group;
      mesh: THREE.Mesh;
      shadow: THREE.Mesh;
      shadowMat: THREE.MeshBasicMaterial;
      frontMat: THREE.MeshStandardMaterial;
      edgeMat: THREE.MeshStandardMaterial;
      texture: THREE.Texture;
      labelEl: HTMLDivElement;
      rand: number;
      gridX: number;
      gridZ: number;
      hoverT: number;
      opacity: number;
      yPos: number;
    }

    const entries: PlaqueEntry[] = [];

    MATERIAL_COLOR_ARCHIVE.forEach((sample, idx) => {
      const tex = texLoader.load(sample.textureImage);
      tex.colorSpace = THREE.SRGBColorSpace;

      const frontMat = new THREE.MeshStandardMaterial({
        map: tex,
        bumpMap: tex,
        bumpScale: 0.012,
        roughness: sample.roughness,
        metalness: 0.03,
        transparent: true,
        opacity: 1,
      });

      const edgeMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(sample.edgeHex),
        roughness: Math.min(0.92, sample.roughness + 0.08),
        metalness: 0.04,
        transparent: true,
        opacity: 1,
      });

      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      });

      const group = new THREE.Group();
      const mesh = new THREE.Mesh(plaqueGeo, [frontMat, edgeMat]);
      // Upright by default in Carousel mode (broad textured face toward -Z camera)
      mesh.rotation.set(0, Math.PI, 0);
      mesh.userData.sampleId = sample.id;

      const shadow = new THREE.Mesh(shadowGeo, shadowMat);
      shadow.rotation.set(-Math.PI * 0.5, 0, 0);
      shadow.position.set(0.08, -2.22, 0.05);
      shadow.scale.set(1.05, 0.24, 1);

      group.add(shadow);
      group.add(mesh);
      scene.add(group);

      const labelEl = document.createElement("div");
      labelEl.className = "archive3d-board-label";
      const brandTag = sample.brand
        ? `<span class="lbl-brand">· ${sample.brand.name}</span>`
        : "";
      labelEl.innerHTML = `<span class="lbl-swatch" style="background:${sample.hex}"></span><span class="lbl-name">${
        isEs ? sample.name.es : sample.name.en
      }</span>${brandTag}<span class="lbl-count">${sample.projects.length}</span>`;
      labelsLayer.appendChild(labelEl);

      entries.push({
        sample,
        group,
        mesh,
        shadow,
        shadowMat,
        frontMat,
        edgeMat,
        texture: tex,
        labelEl,
        rand: ((idx * 0.37) % 1) * 0.7 + 0.15,
        gridX: 0,
        gridZ: 0,
        hoverT: 0,
        opacity: 1,
        yPos: 0,
      });
    });

    // Subtle filler white corridor ghost tiles standing upright (Xiloteca visual continuity)
    const ghostGeo = createBeveledPlaqueGeometry(2.85, 4.15, 0.12);
    const ghostMat = new THREE.MeshBasicMaterial({
      color: 0xf7f2ec,
      transparent: true,
      opacity: 0.35,
    });
    const ghostMeshes: THREE.Mesh[] = [];
    for (let g = 0; g < 6; g++) {
      const gm = new THREE.Mesh(ghostGeo, ghostMat);
      gm.rotation.set(0, Math.PI, 0);
      scene.add(gm);
      ghostMeshes.push(gm);
    }

    // Scene state variables
    let currentSceneMode: "carousel" | "grid" = viewModeRef.current;
    let isTransitioning = false;
    let transitionPhase: "none" | "out" | "in" = "none";
    let transitionStart = 0;
    const TRANSITION_DUR = prefersReducedMotion ? 10 : 620;

    let scrollProgress = 0.08;
    let scrollVelocity = 0;
    let gridCamX = 0;
    let gridCamZ = 0;
    let gridBounds = { minX: -6, maxX: 6, minZ: -6, maxZ: 6 };
    let zoomFactor = ZOOM_LEVELS[zoomIdxRef.current];

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-99, -99);
    let pointerScreenX = 0;
    let pointerScreenY = 0;
    let hoveredSampleId: string | null = null;
    let isPointerDown = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let lastDragX = 0;
    let lastDragY = 0;
    let totalDragPx = 0;

    const recomputeGridPositions = (activeList: MaterialColorSample[]) => {
      const count = activeList.length;
      if (count === 0) return;
      const cols = count <= 2 ? count : Math.max(3, Math.ceil(Math.sqrt(count * 1.65)));
      const stepX = 4.95;
      const stepZ = 5.85;

      let minX = Infinity;
      let maxX = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;

      activeList.forEach((sample, idx) => {
        const entry = entries.find((e) => e.sample.id === sample.id);
        if (!entry) return;
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        // Xiloteca staggered museum table rhythm: alternating vertical offsets across columns
        const staggerZ = (col % 2 === 0 ? -1.15 : 1.05) + (entry.rand - 0.5) * 0.65;
        entry.gridX = col * stepX;
        entry.gridZ = row * stepZ + staggerZ;
        minX = Math.min(minX, entry.gridX);
        maxX = Math.max(maxX, entry.gridX);
        minZ = Math.min(minZ, entry.gridZ);
        maxZ = Math.max(maxZ, entry.gridZ);
      });

      const cx = (minX + maxX) * 0.5;
      const cz = (minZ + maxZ) * 0.5;
      // Center table around origin (0, 0)
      activeList.forEach((sample) => {
        const entry = entries.find((e) => e.sample.id === sample.id);
        if (!entry) return;
        entry.gridX -= cx;
        entry.gridZ -= cz;
      });

      gridBounds = {
        minX: minX - cx - 3.2,
        maxX: maxX - cx + 3.2,
        minZ: minZ - cz - 3.4,
        maxZ: maxZ - cz + 3.4,
      };
    };

    recomputeGridPositions(filteredRef.current);

    focusSampleFnRef.current = (id: string) => {
      const activeList = filteredRef.current;
      const idx = activeList.findIndex((s) => s.id === id);
      if (idx === -1) return;
      if (currentSceneMode === "carousel") {
        scrollProgress = idx / Math.max(1, activeList.length);
        scrollVelocity = 0;
      } else {
        const entry = entries.find((e) => e.sample.id === id);
        if (entry) {
          gridCamX = entry.gridX;
          gridCamZ = entry.gridZ;
        }
      }
    };

    const pickPlaque = (): string | null => {
      const visibleMeshes = entries
        .filter((e) => e.group.visible && e.opacity > 0.25)
        .map((e) => e.mesh);
      if (visibleMeshes.length === 0) return null;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(visibleMeshes, false);
      if (hits.length > 0) {
        return (hits[0].object.userData.sampleId as string) || null;
      }
      return null;
    };

    const domEl = renderer.domElement;

    const updatePointer = (e: PointerEvent) => {
      const box = domEl.getBoundingClientRect();
      pointerScreenX = e.clientX;
      pointerScreenY = e.clientY;
      pointerNDC.x = ((e.clientX - box.left) / box.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - box.top) / box.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      updatePointer(e);
      isPointerDown = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      totalDragPx = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      tooltipEl.style.transform = `translate3d(${pointerScreenX + 20}px, ${pointerScreenY - 22}px, 0)`;

      if (!isPointerDown) return;
      const dx = e.clientX - lastDragX;
      const dy = e.clientY - lastDragY;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      totalDragPx += Math.hypot(dx, dy);

      if (currentSceneMode === "carousel") {
        const dragDelta = (-dy - dx * 0.45) * 0.00024;
        scrollProgress = (1 + scrollProgress + dragDelta) % 1;
        scrollVelocity = Math.max(-0.006, Math.min(0.006, dragDelta * 0.45));
      } else {
        const panScale = ((11.53 * zoomFactor) / Math.max(360, domEl.clientHeight || initH));
        gridCamX = Math.max(
          gridBounds.minX,
          Math.min(gridBounds.maxX, gridCamX - dx * panScale)
        );
        gridCamZ = Math.max(
          gridBounds.minZ,
          Math.min(gridBounds.maxZ, gridCamZ - dy * panScale)
        );
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      updatePointer(e);
      if (isPointerDown && totalDragPx < 7) {
        const picked = pickPlaque();
        if (picked) {
          const found = MATERIAL_COLOR_ARCHIVE.find((s) => s.id === picked);
          if (found) setSelectedSample(found);
        }
      }
      isPointerDown = false;
    };

    const onPointerLeave = () => {
      isPointerDown = false;
      pointerNDC.set(-99, -99);
      hoveredSampleId = null;
      tooltipEl.classList.remove("is-active");
      domEl.style.cursor = "default";
    };

    const onWheel = (e: WheelEvent) => {
      // Check if scrollable modal or filter is open -> let modal scroll normally
      if (document.body.classList.contains("archive3d-modal-open")) return;
      const rawDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const modeMult = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? 200 : 1;
      const clampedStep = Math.max(-85, Math.min(85, rawDelta * modeMult));

      if (currentSceneMode === "carousel") {
        e.preventDefault();
        scrollVelocity = Math.max(
          -0.0075,
          Math.min(0.0075, scrollVelocity + clampedStep * 0.000026)
        );
      } else {
        // In Grid view allow calm XY panning via wheel calibrated to fov = 5 overhead view
        e.preventDefault();
        const panStepX = Math.max(-60, Math.min(60, e.deltaX * modeMult)) * 0.009 * zoomFactor;
        const panStepY = Math.max(-60, Math.min(60, e.deltaY * modeMult)) * 0.009 * zoomFactor;
        gridCamX = Math.max(
          gridBounds.minX,
          Math.min(gridBounds.maxX, gridCamX + panStepX)
        );
        gridCamZ = Math.max(
          gridBounds.minZ,
          Math.min(gridBounds.maxZ, gridCamZ + panStepY)
        );
      }
    };

    const onResize = () => {
      const r2 = host.getBoundingClientRect();
      const nw = Math.max(300, r2.width || window.innerWidth);
      const nh = Math.max(320, r2.height || window.innerHeight - 64);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer?.setSize(nw, nh);
    };

    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("pointerleave", onPointerLeave);
    domEl.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let lastNow = performance.now();

    const tempVec = new THREE.Vector3();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      const activeList = filteredRef.current;
      const desiredMode = viewModeRef.current;
      const targetZoom = ZOOM_LEVELS[zoomIdxRef.current] ?? 1;
      zoomFactor += (targetZoom - zoomFactor) * Math.min(1, 8 * dt);

      // Start Xiloteca fall-outro -> camera glide -> appear transition when viewMode switches
      if (desiredMode !== currentSceneMode && !isTransitioning) {
        isTransitioning = true;
        transitionPhase = "out";
        transitionStart = now;
      }

      if (isTransitioning) {
        const elapsed = now - transitionStart;
        const p = Math.min(1, elapsed / TRANSITION_DUR);
        const eased = inOutQuart(p);
        if (transitionPhase === "out") {
          entries.forEach((entry) => {
            entry.opacity = 1 - eased;
            entry.yPos = -3.2 * eased;
          });
          ghostMat.opacity = 0.45 * (1 - eased);
          if (p >= 1) {
            currentSceneMode = desiredMode;
            recomputeGridPositions(activeList);
            if (currentSceneMode === "grid") {
              gridCamX = 0;
              gridCamZ = 0;
              // Match Xiloteca's pseudo-orthographic Grid View camera (fov = 5, y = 132..148)
              camera.fov = 5;
              camera.position.set(0, 148 * zoomFactor, 0.01);
              camera.lookAt(0, 0, 0);
            } else {
              camera.fov = 6.2;
              camera.position.copy(CAROUSEL_CAM);
              camera.lookAt(0, 0, 0);
            }
            camera.updateProjectionMatrix();
            transitionPhase = "in";
            transitionStart = now;
          }
        } else if (transitionPhase === "in") {
          entries.forEach((entry) => {
            entry.opacity = eased;
            entry.yPos = -3.6 * (1 - eased);
          });
          ghostMat.opacity = currentSceneMode === "carousel" ? 0.35 * eased : 0;
          if (p >= 1) {
            isTransitioning = false;
            transitionPhase = "none";
            entries.forEach((entry) => {
              entry.opacity = 1;
              entry.yPos = 0;
            });
          }
        }
      }

      // Apply camera placement in active mode
      if (!isTransitioning) {
        if (currentSceneMode === "carousel") {
          camera.fov = 6.2;
          camera.position.lerp(CAROUSEL_CAM, 0.14);
          camera.lookAt(0, 0, 0);
          camera.updateProjectionMatrix();
        } else {
          camera.fov = 5;
          const targetY = 132 * zoomFactor;
          camera.position.x += (gridCamX - camera.position.x) * 0.14;
          camera.position.z += (gridCamZ + 0.01 - camera.position.z) * 0.14;
          camera.position.y += (targetY - camera.position.y) * 0.14;
          camera.lookAt(camera.position.x, 0, camera.position.z);
          camera.updateProjectionMatrix();
        }
      }

      // Carousel momentum decay & gentle studio idle drift (refresh-rate normalized)
      if (currentSceneMode === "carousel") {
        if (Math.abs(scrollVelocity) > 0.00001) {
          scrollProgress = (1 + scrollProgress + scrollVelocity * (dt * 60)) % 1;
          scrollVelocity *= Math.exp(-8.5 * dt);
        } else if (!prefersReducedMotion && !isPointerDown && !hoveredSampleId) {
          scrollProgress = (1 + scrollProgress + dt * 0.0045) % 1;
        }
      }

      // Hover raycasting
      if (!isTransitioning) {
        const picked = pickPlaque();
        hoveredSampleId = picked;
        if (picked) {
          const hoveredEntry = entries.find((e) => e.sample.id === picked);
          if (hoveredEntry) {
            const brandSuffix = hoveredEntry.sample.brand
              ? ` · ${hoveredEntry.sample.brand.name}`
              : "";
            tooltipEl.innerHTML = `<span class="tip-dot" style="background:${hoveredEntry.sample.hex}"></span><strong>${
              isEs ? hoveredEntry.sample.name.es : hoveredEntry.sample.name.en
            }</strong>${brandSuffix} · ${hoveredEntry.sample.projects.length} ${
              isEs
                ? hoveredEntry.sample.projects.length === 1
                  ? "proyecto"
                  : "proyectos"
                : hoveredEntry.sample.projects.length === 1
                ? "project"
                : "projects"
            }`;
            tooltipEl.classList.add("is-active");
            domEl.style.cursor = "pointer";
          }
        } else {
          tooltipEl.classList.remove("is-active");
          domEl.style.cursor = isPointerDown ? "grabbing" : currentSceneMode === "grid" ? "grab" : "default";
        }
      }

      // Update each plaque transform, shadow, opacity & projected HUD label
      const activeIds = new Map<string, number>();
      activeList.forEach((s, idx) => activeIds.set(s.id, idx));

      const spacingZ = 2.55;
      const totalCount = Math.max(1, activeList.length);
      const canvasW = domEl.clientWidth || initW;
      const canvasH = domEl.clientHeight || initH;

      recomputeGridPositions(activeList);

      entries.forEach((entry) => {
        const activeIdx = activeIds.get(entry.sample.id);
        if (activeIdx === undefined) {
          entry.group.visible = false;
          entry.labelEl.style.display = "none";
          return;
        }

        entry.group.visible = true;
        const isHovered =
          hoveredSampleId === entry.sample.id ||
          highlightedIdRef.current === entry.sample.id;
        const targetHover = isHovered ? 1 : 0;
        entry.hoverT += (targetHover - entry.hoverT) * Math.min(1, 14 * dt);

        if (currentSceneMode === "carousel") {
          let rel = activeIdx / totalCount - scrollProgress;
          if (rel > 0.5) rel -= 1;
          if (rel < -0.5) rel += 1;

          const z = rel * totalCount * spacingZ;
          const xSlide = -1.9 * inOutQuart(entry.hoverT);
          entry.group.position.set(xSlide, entry.yPos, z);
          entry.group.rotation.set(0, 0, 0);
          entry.mesh.rotation.set(0, Math.PI, 0);

          entry.shadow.position.set(0.08, -2.22, 0.05);
          entry.shadow.scale.set(1.05, 0.24, 1);

          // Soft fade near corridor ends
          const distFade = Math.max(0.08, 1 - Math.abs(z) / 14);
          const finalOp = entry.opacity * distFade;
          entry.frontMat.opacity = finalOp;
          entry.edgeMat.opacity = finalOp;
          entry.shadowMat.opacity = finalOp * 0.45;

          // Label extends outward right-below the rack rail into open cream space (never overlapping boards)
          tempVec.set(xSlide - 1.85, entry.yPos - 1.75, z).project(camera);
          const inFrustum =
            tempVec.x > -1.08 &&
            tempVec.x < 1.08 &&
            tempVec.y > -1.08 &&
            tempVec.y < 1.08 &&
            finalOp > 0.35;
          if (inFrustum) {
            entry.labelEl.style.display = "inline-flex";
            entry.labelEl.style.left = `${(tempVec.x + 1) * 0.5 * canvasW}px`;
            entry.labelEl.style.top = `${(1 - tempVec.y) * 0.5 * canvasH}px`;
            entry.labelEl.style.opacity = isHovered
              ? "1"
              : Math.min(0.7, Math.max(0.15, finalOp)).toFixed(2);
            entry.labelEl.classList.toggle("is-highlighted", isHovered);
          } else {
            entry.labelEl.style.display = "none";
          }
        } else {
          // Grid view (overhead 3D flat table): hover lifts board gently along +Y and widens cast shadow
          const liftY = 1.0 * inOutQuart(entry.hoverT);
          entry.group.position.set(entry.gridX, entry.yPos + liftY, entry.gridZ);
          entry.group.rotation.set(0, 0, 0);
          entry.mesh.rotation.set(-Math.PI * 0.5, 0, 0);

          entry.shadow.position.set(0.16 + liftY * 0.18, -0.18 - liftY * 0.88, 0.24 + liftY * 0.2);
          const shScale = 1.12 + liftY * 0.12;
          entry.shadow.scale.set(shScale * 1.04, shScale, 1);

          entry.frontMat.opacity = entry.opacity;
          entry.edgeMat.opacity = entry.opacity;
          entry.shadowMat.opacity = entry.opacity * (0.48 - liftY * 0.14);

          // Project clean flush-left caption right beneath each flat 3D wood plaque (matching Xiloteca)
          tempVec.set(entry.gridX - 1.425, entry.yPos + liftY, entry.gridZ + 2.26).project(camera);
          const inFrustum =
            tempVec.x > -1.12 &&
            tempVec.x < 1.12 &&
            tempVec.y > -1.12 &&
            tempVec.y < 1.12 &&
            entry.opacity > 0.2;
          if (inFrustum) {
            entry.labelEl.style.display = "inline-flex";
            entry.labelEl.style.left = `${(tempVec.x + 1) * 0.5 * canvasW}px`;
            entry.labelEl.style.top = `${(1 - tempVec.y) * 0.5 * canvasH}px`;
            entry.labelEl.style.opacity = isHovered ? "1" : "0.85";
            entry.labelEl.classList.toggle("is-highlighted", isHovered);
          } else {
            entry.labelEl.style.display = "none";
          }
        }
      });

      // Position ghost corridor extensions before & after visible carousel segment
      const span = totalCount * spacingZ;
      ghostMeshes.forEach((gm, gIdx) => {
        if (currentSceneMode !== "carousel" || activeList.length === 0) {
          gm.visible = false;
          return;
        }
        gm.visible = true;
        const side = gIdx < 3 ? -1 : 1;
        const offsetIdx = (gIdx % 3) + 1;
        gm.position.set(0, 0, side * (span * 0.5 + offsetIdx * spacingZ));
      });

      renderer?.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("pointerleave", onPointerLeave);
      domEl.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);

      entries.forEach((entry) => {
        entry.texture.dispose();
        entry.frontMat.dispose();
        entry.edgeMat.dispose();
        entry.shadowMat.dispose();
        entry.labelEl.remove();
      });
      plaqueGeo.dispose();
      shadowGeo.dispose();
      shadowTex.dispose();
      ghostGeo.dispose();
      ghostMat.dispose();
      renderer?.dispose();
    };
  }, [isEs]);

  // Body scroll lock while detail modal is open
  useEffect(() => {
    if (selectedSample) {
      document.body.classList.add("archive3d-modal-open");
    } else {
      document.body.classList.remove("archive3d-modal-open");
    }
    return () => document.body.classList.remove("archive3d-modal-open");
  }, [selectedSample]);

  const toggleTone = (tone: ColorToneCategory) => {
    setSelectedTones((prev) =>
      prev.includes(tone) ? prev.filter((t) => t !== tone) : [...prev, tone]
    );
  };

  const toggleSpace = (space: ProjectSpaceType) => {
    setSelectedSpaces((prev) =>
      prev.includes(space) ? prev.filter((s) => s !== space) : [...prev, space]
    );
  };

  const toggleCity = (city: string) => {
    setSelectedCities((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const toggleBrand = (brandName: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedTones([]);
    setSelectedSpaces([]);
    setSelectedCities([]);
    setSelectedBrands([]);
  };

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedTones.length > 0 ||
    selectedSpaces.length > 0 ||
    selectedCities.length > 0 ||
    selectedBrands.length > 0;

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div ref={stageRef} className={`archive3d-stage mode-${viewMode}`}>
      {/* WebGL Canvas Container */}
      {webglSupported ? (
        <>
          <div ref={canvasHostRef} className="archive3d-canvas-host" />
          <div ref={labelsLayerRef} className="archive3d-labels-layer" aria-hidden="true" />
          <div
            ref={pointerTooltipRef}
            className="archive3d-pointer-tooltip"
            aria-hidden="true"
          />
        </>
      ) : (
        /* Graceful CSS-Perspective Fallback if WebGL unavailable */
        <div className="archive3d-fallback-grid">
          {filteredSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="archive3d-fallback-card"
              onClick={() => setSelectedSample(sample)}
            >
              <div className="fallback-plaque">
                <img src={sample.textureImage} alt={sample.name[lang]} />
              </div>
              <div className="fallback-meta">
                <span className="fallback-dot" style={{ background: sample.hex }} />
                <span>{sample.name[lang]}</span>
                <small>{sample.projects.length}</small>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* No Results Overlay */}
      {filteredSamples.length === 0 && (
        <div className="archive3d-empty">
          <p className="archive3d-empty-title">
            {isEs ? "Sin coincidencias en este filtro" : "No finishes match these filters"}
          </p>
          <button
            type="button"
            className="archive3d-pill-btn"
            onClick={clearAllFilters}
          >
            {isEs ? "Restablecer filtros" : "Reset filters"}
          </button>
        </div>
      )}

      {/* TOP CENTER HUD: Xiloteca 9-Dot Carousel / Grid Toggle */}
      <div className="archive3d-hud-top-center">
        <button
          type="button"
          className={`archive3d-pill-btn archive3d-view-toggle${
            viewMode === "grid" ? " is-grid" : " is-carousel"
          }`}
          onClick={() => setViewMode((v) => (v === "carousel" ? "grid" : "carousel"))}
          aria-label={
            viewMode === "carousel"
              ? isEs
                ? "Cambiar a vista de mesa 3D"
                : "Switch to 3D table grid view"
              : isEs
              ? "Cambiar a vista carrusel"
              : "Switch to carousel view"
          }
        >
          <svg
            className="icon-grid-carousel"
            width="15"
            height="15"
            viewBox="0 0 19 19"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect className="dot dot-1" x="0" y="0" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-2" x="7.5" y="0" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-3" x="15" y="0" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-4" x="0" y="7.5" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-5" x="7.5" y="7.5" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-6" x="15" y="7.5" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-7" x="0" y="15" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-8" x="7.5" y="15" width="3.5" height="3.5" rx="0.7" />
            <rect className="dot dot-9" x="15" y="15" width="3.5" height="3.5" rx="0.7" />
          </svg>
          <span className="view-toggle-label">
            {viewMode === "carousel"
              ? isEs
                ? "Vista Mesa 3D"
                : "Grid View"
              : isEs
              ? "Vista Carrusel"
              : "Carousel View"}
          </span>
        </button>
      </div>

      {/* TOP RIGHT HUD: Info Guide Trigger */}
      <div className="archive3d-hud-top-right">
        <button
          type="button"
          className={`archive3d-pill-btn archive3d-pill-btn--light${
            infoOpen ? " is-active" : ""
          }`}
          onClick={() => setInfoOpen((p) => !p)}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5.8" stroke="currentColor" strokeWidth="1.2" />
            <path d="M7 6.2V10M7 4.1V4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <span>{isEs ? "Guía" : "Information"}</span>
        </button>
      </div>

      {/* BOTTOM LEFT HUD: Xiloteca Dark Filter Trigger + Accent Count Badge */}
      <div className="archive3d-hud-bottom-left">
        <div className="archive3d-filter-trigger-wrap">
          <button
            type="button"
            className={`archive3d-filter-btn${filterOpen ? " is-active" : ""}`}
            onClick={() => setFilterOpen((p) => !p)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2.2 3.5H11.8M3.9 7H10.1M5.7 10.5H8.3"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span>{isEs ? "Filtrar" : "Filter"}</span>
          </button>
          <span className="archive3d-count-badge">{filteredSamples.length}</span>
        </div>
      </div>

      {/* Expandable Info Popover */}
      {infoOpen && (
        <div className="archive3d-info-popover" role="dialog" aria-label="Archive navigation info">
          <div className="archive3d-info-head">
            <strong>{isEs ? "Biblioteca Material 3D" : "3D Material & Color Archive"}</strong>
            <button type="button" onClick={() => setInfoOpen(false)} aria-label="Close">
              ✕
            </button>
          </div>
          <p>
            {isEs
              ? "Cada tabla 3D representa una paleta cromática o acabado arquitectónico real de Dekhora Home. Desliza con la rueda o arrastra para recorrer la colección, cambia a Vista Mesa 3D o haz clic sobre cualquier color para descubrir las obras construidas con ese material."
              : "Each 3D board represents a real Dekhora Home material finish. Scroll or drag to browse the corridor, toggle Grid View to inspect the full 3D table from above, and click any finish to explore every project crafted in that color."}
          </p>
        </div>
      )}

      {/* Expandable Xiloteca-Style Filter Drawer */}
      <aside
        className={`archive3d-filter-drawer${filterOpen ? " is-open" : ""}`}
        aria-hidden={!filterOpen}
      >
        <div className="filter-drawer-head">
          <span>{isEs ? "Filtrar colección" : "Filter selection"}</span>
          <div className="filter-drawer-actions">
            {hasActiveFilters && (
              <button type="button" className="filter-reset-btn" onClick={clearAllFilters}>
                {isEs ? "Limpiar" : "Reset"}
              </button>
            )}
            <button
              type="button"
              className="filter-close-btn"
              onClick={() => setFilterOpen(false)}
              aria-label={isEs ? "Cerrar filtros" : "Close filters"}
            >
              ✕
            </button>
          </div>
        </div>

        <div className="filter-drawer-body">
          <div className="filter-search-box">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEs ? "Buscar color, madera o ciudad..." : "Search color, timber or city..."
              }
              aria-label={isEs ? "Buscar acabado" : "Search finish"}
            />
          </div>

          <div className="filter-group">
            <h3>{isEs ? "Tonalidad y Material" : "Color Family & Tone"}</h3>
            <div className="filter-chips">
              {(Object.keys(TONE_CATEGORY_LABELS) as ColorToneCategory[]).map((tone) => (
                <button
                  key={tone}
                  type="button"
                  className={`filter-chip${selectedTones.includes(tone) ? " is-active" : ""}`}
                  onClick={() => toggleTone(tone)}
                >
                  {TONE_CATEGORY_LABELS[tone][lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3>{isEs ? "Tipo de Espacio" : "Project Space"}</h3>
            <div className="filter-chips">
              {(Object.keys(SPACE_TYPE_LABELS) as ProjectSpaceType[]).map((space) => (
                <button
                  key={space}
                  type="button"
                  className={`filter-chip${selectedSpaces.includes(space) ? " is-active" : ""}`}
                  onClick={() => toggleSpace(space)}
                >
                  {SPACE_TYPE_LABELS[space][lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3>{isEs ? "Ciudad" : "City"}</h3>
            <div className="filter-chips">
              {availableCities.map((city) => (
                <button
                  key={city.slug}
                  type="button"
                  className={`filter-chip${selectedCities.includes(city.slug) ? " is-active" : ""}`}
                  onClick={() => toggleCity(city.slug)}
                >
                  {city.label}
                </button>
              ))}
            </div>
          </div>

          {availableBrands.length > 0 && (
            <div className="filter-group">
              <h3>{isEs ? "Marca Oficial de Tablero" : "Official Panel Brand"}</h3>
              <div className="filter-chips">
                {availableBrands.map((brandName) => (
                  <button
                    key={brandName}
                    type="button"
                    className={`filter-chip${selectedBrands.includes(brandName) ? " is-active" : ""}`}
                    onClick={() => toggleBrand(brandName)}
                  >
                    {brandName}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* BOTTOM SELECTABLE COLOR BAR: Direct one-click Color Swatch selector */}
      <div className="archive3d-color-dock" aria-label={isEs ? "Selector de colores" : "Color selector"}>
        <div className="color-dock-scroll">
          {filteredSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className={`color-dock-pill${
                highlightedId === sample.id || selectedSample?.id === sample.id
                  ? " is-active"
                  : ""
              }`}
              onMouseEnter={() => {
                setHighlightedId(sample.id);
                focusSampleFnRef.current?.(sample.id);
              }}
              onMouseLeave={() => setHighlightedId(null)}
              onClick={() => setSelectedSample(sample)}
              title={sample.name[lang]}
            >
              <span className="dock-swatch" style={{ background: sample.hex }} />
              <span className="dock-name">{sample.name[lang]}</span>
              <span className="dock-count">{sample.projects.length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* BOTTOM RIGHT HUD: Zoom Controls (active in Grid View) */}
      {viewMode === "grid" && (
        <div className="archive3d-zoom-controls">
          <span className="zoom-hint">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 1.5V14.5M1.5 8H14.5M8 1.5L6.3 3.2M8 1.5L9.7 3.2M8 14.5L6.3 12.8M8 14.5L9.7 12.8M1.5 8L3.2 6.3M1.5 8L3.2 9.7M14.5 8L12.8 6.3M14.5 8L12.8 9.7"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {isEs ? "Arrastra para explorar" : "Drag to explore"}
          </span>
          <div className="zoom-btn-group">
            <button
              type="button"
              className="zoom-btn"
              disabled={zoomIdx >= ZOOM_LEVELS.length - 1}
              onClick={() => setZoomIdx((z) => Math.min(ZOOM_LEVELS.length - 1, z + 1))}
              aria-label={isEs ? "Alejar" : "Zoom out"}
            >
              −
            </button>
            <button
              type="button"
              className="zoom-btn"
              disabled={zoomIdx <= 0}
              onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
              aria-label={isEs ? "Acercar" : "Zoom in"}
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* ========================================================
          XILOTECA-STYLE DETAIL MODAL (3D Demonstrator + Projects by Color)
          ======================================================== */}
      {selectedSample && (
        <div
          className="archive3d-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-color-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSample(null);
          }}
        >
          <div className="archive3d-modal-card">
            <button
              type="button"
              className="archive3d-modal-close"
              onClick={() => setSelectedSample(null)}
              aria-label={isEs ? "Cerrar detalle" : "Close modal"}
            >
              ✕
            </button>

            <div className="archive3d-modal-grid">
              {/* Left Panel: Interactive 3D Specimen Tilt Inspector + Color Specs */}
              <div className="archive3d-modal-viewer-col">
                <div className="viewer-meta-top">
                  <span className="viewer-code">{selectedSample.code}</span>
                  <span className="viewer-tone-badge">
                    {TONE_CATEGORY_LABELS[selectedSample.toneCategory][lang]}
                  </span>
                </div>

                <div className="viewer-3d-frame">
                  <SpecimenViewer3D sample={selectedSample} />
                  <span className="viewer-tilt-hint">
                    {isEs ? "Mueve el cursor para inclinar en 3D" : "Move cursor to tilt 3D board"}
                  </span>
                </div>

                <div className="viewer-specs">
                  <button
                    type="button"
                    className="viewer-hex-chip"
                    onClick={() => copyHex(selectedSample.hex)}
                  >
                    <span className="hex-dot" style={{ background: selectedSample.hex }} />
                    <span>{selectedSample.hex}</span>
                    <small>
                      {copiedHex === selectedSample.hex
                        ? isEs
                          ? "Copiado"
                          : "Copied"
                        : isEs
                        ? "Copiar"
                        : "Copy"}
                    </small>
                  </button>
                  <div className="viewer-finish-row">
                    <span>{isEs ? "Acabado" : "Finish"}</span>
                    <strong>{selectedSample.finishType[lang]}</strong>
                  </div>
                  {selectedSample.brand && (
                    <div className="viewer-brand-card">
                      <div className="brand-card-top">
                        <span>{isEs ? "Marca Oficial" : "Official Brand"}</span>
                        <a
                          href={selectedSample.brand.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brand-official-pill"
                        >
                          {selectedSample.brand.name} ↗
                        </a>
                      </div>
                      <p className="brand-collection-name">
                        {selectedSample.brand.collection[lang]}
                      </p>
                      {selectedSample.brand.distributor && (
                        <p className="brand-distributor-row">
                          {isEs ? "Disponible en " : "Distributed via "}
                          {selectedSample.brand.distributorUrl ? (
                            <a
                              href={selectedSample.brand.distributorUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {selectedSample.brand.distributor}
                            </a>
                          ) : (
                            <span>{selectedSample.brand.distributor}</span>
                          )}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Complementary Pairings */}
                {selectedSample.pairings.length > 0 && (
                  <div className="viewer-pairings">
                    <span className="pairings-label">
                      {isEs ? "Combinaciones sugeridas" : "Recommended pairings"}
                    </span>
                    <div className="pairings-list">
                      {selectedSample.pairings.map((pid) => {
                        const target = MATERIAL_COLOR_ARCHIVE.find((m) => m.id === pid);
                        if (!target) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            className="pairing-btn"
                            onClick={() => setSelectedSample(target)}
                          >
                            <span className="p-swatch" style={{ background: target.hex }} />
                            <span>{target.name[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Panel: Projects Crafted With This Color */}
              <div className="archive3d-modal-projects-col">
                <div className="modal-color-header">
                  <p className="modal-subtitle">{selectedSample.subtitle[lang]}</p>
                  <h2 id="modal-color-title" className="modal-title">
                    {selectedSample.name[lang]}
                  </h2>
                  <p className="modal-description">{selectedSample.description[lang]}</p>
                </div>

                <div className="modal-projects-section">
                  <div className="modal-projects-heading">
                    <h3>
                      {isEs
                        ? `Proyectos realizados con este color (${selectedSample.projects.length})`
                        : `Projects crafted in this color (${selectedSample.projects.length})`}
                    </h3>
                  </div>

                  <div className="modal-projects-list">
                    {selectedSample.projects.map((proj) => (
                      <article
                        key={`${proj.citySlug}-${proj.workSlug}`}
                        className="modal-project-card"
                      >
                        <Link
                          href={`/${lang}/projects/${proj.citySlug}/${proj.workSlug}`}
                          className="modal-project-thumb"
                        >
                          <img src={proj.image} alt={proj.title[lang]} loading="lazy" />
                        </Link>
                        <div className="modal-project-info">
                          <div className="modal-project-tags">
                            <span className="tag-city">{proj.cityTitle}</span>
                            <span className="tag-cat">{proj.category[lang]}</span>
                            <span className="tag-year">{proj.year}</span>
                          </div>
                          <h4>{proj.title[lang]}</h4>
                          <p>{proj.usageNote[lang]}</p>
                          <Link
                            href={`/${lang}/projects/${proj.citySlug}/${proj.workSlug}`}
                            className="modal-project-link"
                          >
                            {isEs ? "Ver proyecto completo →" : "Explore full project →"}
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="modal-footer-cta">
                  <Link href={`/${lang}/contact`} className="modal-cta-btn">
                    {isEs
                      ? `Cotizar proyecto en ${selectedSample.name.es}`
                      : `Start a project in ${selectedSample.name.en}`}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
