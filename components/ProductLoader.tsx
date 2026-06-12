"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface ProductLoaderProps {
  product: "mango" | "pomegranate" | "chocolate";
}

export default function ProductLoader({ product }: ProductLoaderProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const getProductTitle = () => {
    switch (product) {
      case "mango":
        return "MANGO";
      case "pomegranate":
        return "POMEGRANATE";
      case "chocolate":
        return "CHOCOLATE";
    }
  };

  const getProductSubtitle = () => {
    switch (product) {
      case "mango":
        return "Golden Essence";
      case "pomegranate":
        return "Ruby Elixir";
      case "chocolate":
        return "Velvet Indulgence";
    }
  };

  const getProductColor = () => {
    switch (product) {
      case "mango":
        return "#FFA500"; // Orange for mango
      case "pomegranate":
        return "#FF0000"; // Red for pomegranate
      case "chocolate":
        return "#8B4513"; // Brown for chocolate
    }
  };

  const getProductImage = () => {
    switch (product) {
      case "mango":
        return "/images/mango/photo1.png";
      case "pomegranate":
        return "/images/pomegranate/photo3.png";
      case "chocolate":
        return "/images/chocolate/photo2.png";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
      {/* Elegant background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-90" />
      
      {/* Decorative ambient light */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${getProductColor()}20 0%, transparent 50%)`,
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-12">
        {/* Product image with elegant presentation */}
        <div className="relative w-72 h-72 md:w-96 md:h-96">
          {/* Premium glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{ backgroundColor: getProductColor() }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Subtle ring effect */}
          <motion.div
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: getProductColor(), opacity: 0.3 }}
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Product image with sophisticated animation */}
          <motion.div
            className="relative w-full h-full flex items-center justify-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.img
              src={getProductImage()}
              alt={getProductTitle()}
              onLoad={() => setImageLoaded(true)}
              className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
              animate={{
                y: [0, -15, 0],
                rotate: [0, 3, -3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>

        {/* Luxury typography */}
        <div className="text-center space-y-4">
          {/* Main title with elegant animation */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl md:text-8xl font-black tracking-widest"
            style={{
              background: `linear-gradient(135deg, ${getProductColor()} 0%, white 50%, ${getProductColor()} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 20px rgba(255,255,255,0.3))",
            }}
          >
            {getProductTitle()}
          </motion.h1>

          {/* Elegant subtitle with letter spacing */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-2xl font-light tracking-[0.5em] text-white/80 uppercase"
          >
            {getProductSubtitle()}
          </motion.p>
        </div>

        {/* Decorative line */}
        <motion.div
          className="w-24 h-0.5"
          style={{ backgroundColor: getProductColor() }}
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 96, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        />
      </div>
    </div>
  );
}