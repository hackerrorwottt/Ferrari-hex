"use client";

import { useEffect, useRef, useCallback } from "react";
import { useMotionValueEvent, type MotionValue } from "framer-motion";

interface AntigravityScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
  className?: string;
}

export default function AntigravityScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
  className = "",
}: AntigravityScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  // Build filename from index
  const getFramePath = useCallback(
    (index: number) => {
      const paddedIndex = String(index + 1).padStart(3, "0");
      return `${imageFolderPath}/frame-${paddedIndex}.jpg`;
    },
    [imageFolderPath]
  );

  // Draw a specific frame on canvas
  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const img = imagesRef.current[frameIndex];

      if (!canvas || !ctx || !img || !img.complete) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      // Size canvas for retina
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
      }

      // Clear
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Draw with cover-fit
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = rect.width / rect.height;

      let drawWidth: number, drawHeight: number, drawX: number, drawY: number;

      if (canvasAspect > imgAspect) {
        drawWidth = rect.width;
        drawHeight = rect.width / imgAspect;
        drawX = 0;
        drawY = (rect.height - drawHeight) / 2;
      } else {
        drawHeight = rect.height;
        drawWidth = rect.height * imgAspect;
        drawX = (rect.width - drawWidth) / 2;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    },
    []
  );

  // Preload all frames
  useEffect(() => {
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        // Draw first frame when it loads
        if (i === 0) {
          drawFrame(0);
        }
      };
      images.push(img);
    }

    imagesRef.current = images;

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [totalFrames, getFramePath, drawFrame]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  // Respond to scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frameIndex = Math.min(
      Math.floor(latest * totalFrames),
      totalFrames - 1
    );

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      animationFrameRef.current = requestAnimationFrame(() => {
        drawFrame(frameIndex);
      });
    }
  });

  return (
    <div className={`${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: "block" }}
      />
      {/* Dark gradient overlays for better text readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.4) 0%, transparent 30%, transparent 70%, rgba(10,10,10,0.6) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(10,10,10,0.5) 0%, transparent 40%, transparent 100%)",
        }}
      />
    </div>
  );
}
