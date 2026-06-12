"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
}

interface OverlaySectionProps {
  title: string;
  subtitle: string;
  align: "left" | "right" | "center";
  themeColor: string;
}

function OverlaySection({
  title,
  subtitle,
  align,
  themeColor,
}: OverlaySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track scroll position of this card relative to screen viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Smooth entrance (opacity 0 -> 1, y-shift 80 -> 0) and exit (opacity 1 -> 0, y-shift 0 -> -80)
  const opacity = useTransform(scrollYProgress, [0.15, 0.42, 0.58, 0.85], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0.15, 0.42, 0.58, 0.85], [80, 0, 0, -80]);
  const scale = useTransform(scrollYProgress, [0.15, 0.42, 0.58, 0.85], [0.95, 1, 1, 0.95]);

  const alignClass =
    align === "left"
      ? "text-left mr-auto md:ml-12"
      : align === "right"
      ? "text-right ml-auto md:mr-12"
      : "text-center mx-auto";

  return (
    <div
      ref={ref}
      className="h-[60vh] w-full flex items-center justify-center px-6 md:px-16 select-none"
    >
      <motion.div
        style={{ opacity, y, scale }}
        className={`max-w-xl md:max-w-2xl p-8 md:p-10 rounded-3xl glass-panel-dark shadow-[0_30px_60px_rgba(0,0,0,0.65)] border border-white/5 flex flex-col gap-4 pointer-events-auto ${alignClass}`}
      >
        {/* Glow accent */}
        <div
          className="w-12 h-1 rounded-full mb-1"
          style={{
            background: `linear-gradient(90deg, ${themeColor}, #ec4899)`,
            margin: align === "right" ? "0 0 0 auto" : align === "center" ? "0 auto" : "0",
          }}
        />

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none uppercase text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm md:text-base text-white/80 font-normal leading-relaxed">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}

export default function ProductTextOverlays({ product }: ProductTextOverlaysProps) {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none w-full flex flex-col">
      {/* Spacer to push first section slightly down so they scroll into it */}
      <div className="h-[10vh] w-full" />

      {/* Spaced vertical sections matching total 250vh height (10vh + 60vh * 4 = 250vh) */}
      <OverlaySection
        title={product.section1.title}
        subtitle={product.section1.subtitle}
        align="left"
        themeColor={product.themeColor}
      />

      <OverlaySection
        title={product.section2.title}
        subtitle={product.section2.subtitle}
        align="right"
        themeColor={product.themeColor}
      />

      <OverlaySection
        title={product.section3.title}
        subtitle={product.section3.subtitle}
        align="left"
        themeColor={product.themeColor}
      />

      <OverlaySection
        title={product.section4.title}
        subtitle="No heat treatment. No artificial sugars. Just organic freshness compressed into liquid energy."
        align="center"
        themeColor={product.themeColor}
      />
    </div>
  );
}
