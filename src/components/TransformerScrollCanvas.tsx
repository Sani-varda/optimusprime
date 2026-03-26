"use client";

import { useEffect, useRef, useCallback } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";
import { SEQUENCE_CONFIG } from "@/data/transformerData";

interface TransformerScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
}

// ═══════════════════════════════════════════════════════════════════
// TRANSFORMER SCROLL CANVAS — True frame-by-frame scroll animation
// High-DPI aware, object-fit: cover logic
// ═══════════════════════════════════════════════════════════════════
export default function TransformerScrollCanvas({
  scrollYProgress,
}: TransformerScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const allLoadedRef = useRef(false);
  const lastDrawnFrameRef = useRef(-1); // -1 forces first draw
  const rafIdRef = useRef<number>(0);
  const progressRef = useRef(0);
  const dprRef = useRef(1);

  const { totalFrames, folder, filePrefix, fileExtension } = SEQUENCE_CONFIG;

  // ─── Sync scroll progress to ref ──────────────────────────────
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progressRef.current = v;
  });

  // ─── Generate frame URL ──────────────────────────────────────
  const getFrameUrl = useCallback(
    (index: number) => {
      const paddedIndex = String(index + 1).padStart(3, "0");
      return `${folder}${filePrefix}${paddedIndex}${fileExtension}`;
    },
    [folder, filePrefix, fileExtension]
  );

  // ─── Preload all frames ──────────────────────────────────────
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(totalFrames);
    let loaded = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loaded++;
        // Force a redraw anytime an image loads (especially the first few)
        lastDrawnFrameRef.current = -1;
        if (loaded === totalFrames) {
          allLoadedRef.current = true;
        }
      };
      img.onerror = () => {
        loaded++;
        // Keep moving even on error
        lastDrawnFrameRef.current = -1;
        if (loaded === totalFrames) {
          allLoadedRef.current = true;
        }
      };
      images[i] = img;
    }

    imagesRef.current = images;
  }, [totalFrames, getFrameUrl]);

  // ─── Draw image with object-fit: cover ───────────────────────
  const drawFrame = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      canvasW: number,
      canvasH: number
    ) => {
      if (!img || !img.naturalWidth) return;

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const canvasRatio = canvasW / canvasH;
      const imgRatio = iw / ih;

      let drawW: number, drawH: number, drawX: number, drawY: number;

      if (imgRatio > canvasRatio) {
        drawH = canvasH;
        drawW = canvasH * imgRatio;
        drawX = (canvasW - drawW) / 2;
        drawY = 0;
      } else {
        drawW = canvasW;
        drawH = canvasW / imgRatio;
        drawX = 0;
        drawY = (canvasH - drawH) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    },
    []
  );

  // ─── Draw vignette ───────────────────────────────────────────
  const drawVignette = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.max(w, h) * 0.75;
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.25,
        cx,
        cy,
        radius
      );
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(0.7, "rgba(0,0,0,0.15)");
      grad.addColorStop(1, "rgba(0,0,0,0.7)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    },
    []
  );

  // ═══════════════════════════════════════════════════════════════
  // MAIN RENDER LOOP
  // ═══════════════════════════════════════════════════════════════
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      rafIdRef.current = requestAnimationFrame(render);
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      rafIdRef.current = requestAnimationFrame(render);
      return;
    }

    const dpr = dprRef.current;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    // Map scroll progress [0..1] → frame index [0..totalFrames-1]
    const p = Math.max(0, Math.min(1, progressRef.current));
    const targetFrame = Math.min(
      Math.floor(p * totalFrames),
      totalFrames - 1
    );

    // Only redraw if frame changed (or first draw)
    if (targetFrame !== lastDrawnFrameRef.current) {
      lastDrawnFrameRef.current = targetFrame;

      // Reset transform to avoid accumulation, then apply DPR scale
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Clear to black
      ctx.fillStyle = "#0b0b0b";
      ctx.fillRect(0, 0, w, h);

      const img = imagesRef.current[targetFrame];
      if (img && img.naturalWidth > 0) {
        drawFrame(ctx, img, w, h);
        drawVignette(ctx, w, h);
      } else {
        // Fallback: find closest loaded frame
        for (let offset = 1; offset < totalFrames; offset++) {
          const below =
            targetFrame - offset >= 0
              ? imagesRef.current[targetFrame - offset]
              : null;
          const above =
            targetFrame + offset < totalFrames
              ? imagesRef.current[targetFrame + offset]
              : null;
          if (below && below.naturalWidth > 0) {
            drawFrame(ctx, below, w, h);
            drawVignette(ctx, w, h);
            break;
          }
          if (above && above.naturalWidth > 0) {
            drawFrame(ctx, above, w, h);
            drawVignette(ctx, w, h);
            break;
          }
        }
      }
    }

    rafIdRef.current = requestAnimationFrame(render);
  }, [totalFrames, drawFrame, drawVignette]);

  // ─── Canvas resize (High-DPI) ────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dprRef.current = dpr;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      // Force redraw on resize
      lastDrawnFrameRef.current = -1;
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // ─── Start render loop ───────────────────────────────────────
  useEffect(() => {
    rafIdRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafIdRef.current);
  }, [render]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      aria-hidden="true"
      style={{ width: "100%", height: "100%" }}
    />
  );
}
