"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface ProductBottleScrollProps {
  product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const isMango = product.id === "mango";
  const totalFrames = isMango ? 220 : (product.id === "pomegranate" ? 160 : 120);

  // Set up central scroll container tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Dynamic sci-fi loading messages
  const getLoadingMessage = (progress: number) => {
    if (progress < 30) {
      if (product.id === "mango") return "Sourcing Ratnagiri Alphonso mangoes...";
      if (product.id === "chocolate") return "Importing sustainable Ghanaian cocoa...";
      return "Harvesting organic Ruby pomegranates...";
    } else if (progress < 70) {
      if (product.id === "mango") return "Cold pressing pulp at optimal pressure...";
      if (product.id === "chocolate") return "Blending silky home-pressed almond base...";
      return "Separating bitter pith from ruby arils...";
    } else {
      if (product.id === "mango") return "Injecting vitamin C & bottling freshness...";
      if (product.id === "chocolate") return "Chilling chocolate protein compounds...";
      return "Applying high pressure (HPP) oxidation shields...";
    }
  };

  // Preload Images when the active product changes
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setLoadingProgress(0);

    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    let failedCount = 0;

    const checkFinish = () => {
      const progress = Math.round(((loadedCount + failedCount) / totalFrames) * 100);
      if (isMounted) {
        setLoadingProgress(progress);
      }
      if (loadedCount + failedCount === totalFrames) {
        if (isMounted) {
          setImages(loadedImages);
          setLoading(false);
        }
      }
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      let path = "";
      if (isMango) {
        const frameNum = String(i + 1).padStart(3, "0");
        path = `/images/mango/ezgif-frame-${frameNum}.png`;
      } else if (product.id === "pomegranate") {
        const frameNum = String(i + 1).padStart(3, "0");
        path = `/images/pomegranate/ezgif-frame-${frameNum}.png`;
      } else {
        path = `${product.folderPath}/${i + 1}.webp`;
      }

      img.src = path;
      img.onload = () => {
        loadedImages[i] = img;
        loadedCount++;
        checkFinish();
      };
      img.onerror = () => {
        // Create an empty fallback 1x1 image so array indices align properly
        const canvasPlaceholder = document.createElement("canvas");
        canvasPlaceholder.width = 1;
        canvasPlaceholder.height = 1;
        const emptyImg = new Image();
        emptyImg.src = canvasPlaceholder.toDataURL();
        loadedImages[i] = emptyImg;
        failedCount++;
        checkFinish();
      };
    }

    return () => {
      isMounted = false;
    };
  }, [product.id, product.folderPath, totalFrames, isMango]);

  // High-performance canvas drawing loop (auto-playing at 30fps)
  useEffect(() => {
    if (loading || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let currentFrame = 0;
    let lastTime = performance.now();
    const fps = 30;
    const frameInterval = 1000 / fps;

    const render = (currentTime: number) => {
      const container = canvas.parentElement;
      if (!container) return;

      const dpr = window.devicePixelRatio || 1;
      const width = container.clientWidth;
      const height = container.clientHeight;

      // Adjust resolution for retina displays
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      // Advance frame on timer tick (auto-play loop)
      const deltaTime = currentTime - lastTime;
      if (deltaTime >= frameInterval) {
        currentFrame = (currentFrame + 1) % totalFrames;
        lastTime = currentTime - (deltaTime % frameInterval);
      }

      // Use scroll for subtle vertical parallax only
      const scrollVal = scrollYProgress.get();
      const frameIdx = currentFrame;
      const currentImage = images[frameIdx];

      if (currentImage && currentImage.naturalWidth > 1) {
        const imgWidth = currentImage.naturalWidth;
        const imgHeight = currentImage.naturalHeight;
        
        // Scale to COVER screen boundaries exactly, plus an extra 15% zoom buffer for parallax
        const scale = Math.max(width / imgWidth, height / imgHeight) * 1.15;
        const newWidth = imgWidth * scale;
        const newHeight = imgHeight * scale;
        
        // Center horizontally
        const x = (width - newWidth) / 2;
        
        // Translate vertically: calculate maximum safe translation using the zoom buffer
        const baseCenterY = (height - newHeight) / 2;
        const maxTranslation = (newHeight - height) / 2;
        const scrollTranslation = (scrollVal - 0.5) * 2 * maxTranslation;
        const y = baseCenterY + scrollTranslation;

        ctx.drawImage(currentImage, x, y, newWidth, newHeight);
      } else {
        // Fallback to procedurally animated bottle
        drawProceduralBottle(ctx, width, height, scrollVal);
      }

      ctx.restore();

      // Loop drawing
      animationFrameId = requestAnimationFrame(render);
    };

    // Helper vector drawer
    const drawProceduralBottle = (
      c: CanvasRenderingContext2D,
      w: number,
      h: number,
      progress: number
    ) => {
      c.save();
      // Translate: center position + scroll translation (moves down from -80px to +80px as you scroll)
      const scrollTranslation = (progress - 0.5) * 160;
      c.translate(w / 2, h / 2 + scrollTranslation);
      c.rotate(progress * Math.PI * 3);
      
      const scaleMultiplier = 1.0 + Math.sin(progress * Math.PI * 6) * 0.05;
      c.scale(scaleMultiplier, scaleMultiplier);

      c.shadowBlur = 50;
      c.shadowColor = product.themeColor;
      c.strokeStyle = "rgba(255, 255, 255, 0.4)";
      c.lineWidth = 5;
      
      const juiceGradient = c.createLinearGradient(0, -180, 0, 180);
      juiceGradient.addColorStop(0, product.themeColor);
      juiceGradient.addColorStop(0.7, product.themeColor + "cc");
      juiceGradient.addColorStop(1, "#180808");

      c.fillStyle = juiceGradient;

      c.beginPath();
      c.moveTo(-24, -180);
      c.lineTo(24, -180);
      c.lineTo(24, -120);
      c.bezierCurveTo(24, -100, 68, -90, 68, -40);
      c.lineTo(68, 140);
      c.bezierCurveTo(68, 180, -68, 180, -68, 140);
      c.lineTo(-68, -40);
      c.bezierCurveTo(-68, -90, -24, -100, -24, -120);
      c.closePath();
      
      c.fill();
      c.stroke();

      c.shadowBlur = 10;
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.roundRect(-28, -200, 56, 20, 4);
      c.fill();

      c.shadowBlur = 0;
      c.strokeStyle = "rgba(255, 255, 255, 0.25)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(-52, -10);
      c.lineTo(-52, 110);
      c.stroke();

      c.fillStyle = "rgba(255, 255, 255, 0.95)";
      c.beginPath();
      c.roundRect(-42, -30, 84, 85, 8);
      c.fill();

      c.fillStyle = "#000000";
      c.textAlign = "center";
      c.font = "900 12px sans-serif";
      c.fillText("NANO", 0, -10);
      c.fillText("BANANA", 0, 4);

      c.strokeStyle = "#e5e7eb";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(-30, 12);
      c.lineTo(30, 12);
      c.stroke();

      c.fillStyle = product.themeColor;
      c.font = "bold 9px sans-serif";
      c.fillText(product.name.toUpperCase(), 0, 24);

      c.fillStyle = "#4b5563";
      c.font = "600 6px sans-serif";
      c.fillText("100% COLD PRESSED", 0, 36);
      c.fillText("300ML e", 0, 45);

      c.restore();
    };

    render(performance.now());

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [loading, images, product.id, product.name, product.themeColor, totalFrames, isMango, scrollYProgress]);

  return (
    <div ref={containerRef} className="relative w-full h-[250vh]">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden z-20 pointer-events-none">
        {/* Soft Background Radial Light */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[140px] opacity-15 pointer-events-none transition-all duration-1000"
          style={{
            background: product.themeColor,
          }}
        />

        {loading ? (
          <div className="flex flex-col items-center gap-4 text-center select-none pointer-events-auto">
            <div className="relative w-20 h-20">
              <div
                className="absolute inset-0 rounded-full border-4 border-white/5 border-t-orange-500 animate-spin"
                style={{ borderTopColor: product.themeColor }}
              />
              <div className="absolute inset-2 rounded-full border-2 border-white/5 border-b-pink-500 animate-spin animate-duration-1000" />
              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
                {loadingProgress}%
              </div>
            </div>
            <div className="flex flex-col gap-1.5 mt-2">
              <span className="text-xs uppercase tracking-widest text-white/40 font-bold">
                Analyzing Ingredients
              </span>
              <span className="text-sm font-medium text-white/80 max-w-[280px] h-10 leading-snug">
                {getLoadingMessage(loadingProgress)}
              </span>
            </div>
          </div>
        ) : (
          <canvas ref={canvasRef} className="max-w-full max-h-screen" />
        )}
      </div>

      {/* Render text overlays directly inside the scroll flow */}
      {!loading && (
        <ProductTextOverlays product={product} />
      )}
    </div>
  );
}
