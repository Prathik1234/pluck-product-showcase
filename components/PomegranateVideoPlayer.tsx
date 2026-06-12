"use client";

import React, { useRef, useEffect, useState } from "react";

const TOTAL_FRAMES = 160;
const IMAGE_PATH = "/images/pomegranate/ezgif-frame-";
const FPS = 30;
const PLAY_THRESHOLD = 0.3; // Start playing once 30% of frames are loaded

export default function PomegranateVideoPlayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [readyToPlay, setReadyToPlay] = useState(false);

  // Parallel load all frames at once
  useEffect(() => {
    let loadedCount = 0;
    let mounted = true;
    let playTriggered = false;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = String(i + 1).padStart(3, "0");
      img.src = `${IMAGE_PATH}${frameNum}.png`;

      img.onload = () => {
        if (!mounted) return;
        imagesRef.current[i] = img;
        loadedCount++;
        setLoadingProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (!playTriggered && loadedCount >= TOTAL_FRAMES * PLAY_THRESHOLD) {
          playTriggered = true;
          setReadyToPlay(true);
        }
      };

      img.onerror = () => {
        if (!mounted) return;
        loadedCount++;
        setLoadingProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (!playTriggered && loadedCount >= TOTAL_FRAMES * PLAY_THRESHOLD) {
          playTriggered = true;
          setReadyToPlay(true);
        }
      };
    }

    return () => { mounted = false; };
  }, []);

  // Auto-playing animation loop
  useEffect(() => {
    if (!readyToPlay) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let currentFrame = 0;
    let lastTime = performance.now();
    const frameInterval = 1000 / FPS;

    const render = (currentTime: number) => {
      const container = canvas.parentElement;
      if (!container) return;

      const dpr = window.devicePixelRatio || 1;
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      const deltaTime = currentTime - lastTime;
      if (deltaTime >= frameInterval) {
        // Skip to next available frame
        let next = (currentFrame + 1) % TOTAL_FRAMES;
        let attempts = 0;
        while (!imagesRef.current[next] && attempts < TOTAL_FRAMES) {
          next = (next + 1) % TOTAL_FRAMES;
          attempts++;
        }
        currentFrame = next;
        lastTime = currentTime - (deltaTime % frameInterval);
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      const img = imagesRef.current[currentFrame];
      if (img && img.naturalWidth > 0) {
        const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render(performance.now());
    return () => cancelAnimationFrame(animationFrameId);
  }, [readyToPlay]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        backgroundColor: "#0a0a0a",
        overflow: "hidden",
      }}
    >
      {!readyToPlay && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "white",
            textAlign: "center",
            fontFamily: "sans-serif",
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              border: "4px solid rgba(255,255,255,0.08)",
              borderTop: "4px solid #dc143c",
              animation: "spin 0.9s linear infinite",
              margin: "0 auto 16px",
            }}
          />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <div style={{ fontSize: "13px", color: "#aaa", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Loading Ruby Pomegranate
          </div>
          <div style={{ fontSize: "28px", fontWeight: 900, marginTop: "6px", color: "#dc143c" }}>
            {loadingProgress}%
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block", opacity: readyToPlay ? 1 : 0, transition: "opacity 0.5s" }}
      />
    </div>
  );
}