"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ChocolateVideoPlayer from "@/components/scrollreveal";
import PomegranateVideoPlayer from "@/components/PomegranateVideoPlayer";
import ProductLoader from "@/components/ProductLoader";
import { ShoppingBag, ChevronRight, ArrowLeft, ArrowRight, Check, Plus, Minus } from "lucide-react";


export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  const activeProduct = products[currentIndex];

  // Auto Scroll reset on product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as any });
    setShowLoader(true);
    setTimeout(() => setShowLoader(false), 2000);
  }, [currentIndex]);

  // Hook into search params (for cross-page navigation from Zero-G Mode)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const flavorParam = params.get("flavor");
      if (flavorParam) {
        const idx = products.findIndex((p) => p.id === flavorParam);
        if (idx !== -1) {
          setCurrentIndex(idx);
          setTimeout(() => {
            const element = document.getElementById("scrollytelling-section");
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }, 100);
        }
      }
    }
  }, []);

  // Hook into navbar click events (dispatched from Navbar.tsx)
  useEffect(() => {
    const handleFlavorChange = (e: Event) => {
      const customEvent = e as CustomEvent<number>;
      if (customEvent.detail >= 0 && customEvent.detail < products.length) {
        setCurrentIndex(customEvent.detail);
      }
    };
    window.addEventListener("change-flavor", handleFlavorChange);
    return () => window.removeEventListener("change-flavor", handleFlavorChange);
  }, []);

  const handleNextFlavor = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrevFlavor = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2500);
  };

  const scrollToBuyNow = () => {
    const element = document.getElementById("buy-now-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const nextIndex = (currentIndex + 1) % products.length;
  const nextProduct = products[nextIndex];

  return (
    <div className="relative min-h-screen bg-black selection:bg-orange-500 selection:text-white">
      {/* 3D Product Loader */}
      <AnimatePresence>
        {showLoader && (
          <ProductLoader 
            product={activeProduct.id as "mango" | "pomegranate" | "chocolate"} 
          />
        )}
      </AnimatePresence>

      {/* Dynamic inline variable for body background gradient transition */}
      <div
        className="w-full min-h-screen flex flex-col transition-all duration-1000"
        style={{
          background: activeProduct.gradient,
        }}
      >
        <Navbar onOrderClick={scrollToBuyNow} />

        {/* Left Arrow Button */}
        <button
          onClick={handlePrevFlavor}
          className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-black/35 backdrop-blur-md border border-white/10 hover:border-white/20 text-white/70 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 group shadow-lg shadow-black/20"
          aria-label="Previous Flavor"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={handleNextFlavor}
          className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-black/35 backdrop-blur-md border border-white/10 hover:border-white/20 text-white/70 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 group shadow-lg shadow-black/20"
          aria-label="Next Flavor"
        >
          <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Center Bottom Pill Navigation */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-3 py-2.5 rounded-full bg-black/45 backdrop-blur-2xl border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-1.5 md:gap-2">
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(idx)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-500 ${currentIndex === idx
                ? "text-black scale-105 shadow-[0_4px_15px_rgba(0,0,0,0.25)]"
                : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              style={{
                backgroundColor: currentIndex === idx ? p.themeColor : "transparent",
              }}
            >
              {p.name.split(" ")[1] || p.name}
            </button>
          ))}
        </div>

        {/* Core Content Layout wrap in AnimatePresence for cross-flavor transition */}
        <AnimatePresence mode="wait">
          <motion.main
            key={activeProduct.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
            className="flex-1"
          >
            {/* 1. Scrollytelling Viewport - Chocolate Video or Product Bottle Scroll */}
            <section id="scrollytelling-section" className="relative w-full">

              {activeProduct.id === "chocolate" ? (
                <ChocolateVideoPlayer />
              ) : activeProduct.id === "pomegranate" ? (
                <PomegranateVideoPlayer />
              ) : (
                <ProductBottleScroll product={activeProduct} />
              )}

            </section>

            {/* 2. Product Details Grid (revealed on scroll) */}
            <section className="relative px-6 md:px-12 py-24 max-w-7xl mx-auto z-30">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
              >
                {/* Visual side */}
                <div className="relative group rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-white/5">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/${activeProduct.id}/details.png`}
                    alt={activeProduct.detailsSection.imageAlt}
                    className="w-full aspect-square object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  {/* Glow overlay */}
                  <div
                    className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${activeProduct.themeColor} 0%, transparent 70%)`,
                    }}
                  />
                </div>

                {/* Content side */}
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col gap-3">
                    <span
                      className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border w-fit"
                      style={{
                        color: activeProduct.themeColor,
                        borderColor: `${activeProduct.themeColor}35`,
                        backgroundColor: `${activeProduct.themeColor}10`,
                      }}
                    >
                      Flavor Profile
                    </span>
                    <h3 className="text-4xl md:text-5xl font-black uppercase text-white tracking-tight leading-none">
                      {activeProduct.detailsSection.title}
                    </h3>
                  </div>

                  <p className="text-white/70 text-base md:text-lg leading-relaxed font-light">
                    {activeProduct.detailsSection.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-3 gap-4">
                    {activeProduct.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="p-5 rounded-2xl glass-panel border border-white/5 flex flex-col items-center justify-center text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                      >
                        <span
                          className="text-2xl md:text-3xl font-black tracking-tight"
                          style={{ color: activeProduct.themeColor }}
                        >
                          {stat.val}
                        </span>
                        <span className="text-xs text-white/40 uppercase tracking-widest font-semibold mt-1">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Features Bullets */}
                  <div className="flex flex-wrap gap-3">
                    {activeProduct.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white/90 flex items-center gap-2"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: activeProduct.themeColor }}
                        />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </section>

            {/* 3. Farm to Bottle / Freshness Banner */}
            <section className="relative px-6 md:px-12 py-16 max-w-7xl mx-auto z-30">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="p-8 md:p-12 rounded-3xl glass-panel-dark border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
              >
                <div className="max-w-xl text-center md:text-left">
                  <h4 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight mb-3">
                    {activeProduct.freshnessSection.title}
                  </h4>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
                    {activeProduct.freshnessSection.description}
                  </p>
                </div>
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0 border-2 font-black text-xs text-center leading-tight uppercase tracking-widest rotate-12 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                  style={{
                    color: activeProduct.themeColor,
                    borderColor: `${activeProduct.themeColor}50`,
                    boxShadow: `0 0 30px ${activeProduct.themeColor}15`,
                  }}
                >
                  100%
                  <br />
                  Organic
                </div>
              </motion.div>
            </section>

            {/* 4. Commerce Section (Buy Now Checkout Card) */}
            <section
              id="buy-now-section"
              className="relative px-6 md:px-12 py-24 max-w-5xl mx-auto z-30 scroll-mt-24"
            >
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-3xl glass-panel-dark border border-white/5 overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.85)] flex flex-col md:flex-row"
              >
                {/* Visual half */}
                <div
                  className="w-full md:w-[40%] p-8 flex flex-col justify-between items-center text-center relative min-h-[300px] md:min-h-auto"
                  style={{
                    background: `radial-gradient(circle at center, ${activeProduct.themeColor}20 0%, transparent 100%)`,
                  }}
                >
                  <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
                  <div className="relative z-10">
                    <span className="text-xs uppercase tracking-widest text-white/40 font-bold block mb-1">
                      Bottle Size
                    </span>
                    <span className="text-sm font-semibold text-white/80 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                      300ml Glass Flask
                    </span>
                  </div>

                  {/* Centered stylized visual representing the active item */}
                  <div className="relative w-28 h-48 my-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] group">
                    <div
                      className="absolute inset-0 rounded-2xl border border-white/20 transition-all duration-500 group-hover:scale-105"
                      style={{
                        background: `linear-gradient(180deg, ${activeProduct.themeColor}cc, #180808)`,
                        boxShadow: `0 0 35px ${activeProduct.themeColor}30`,
                      }}
                    />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-4 bg-white/90 rounded-t-md" />
                    <div className="absolute inset-x-3 top-10 bottom-6 bg-white/95 rounded-md flex flex-col items-center justify-center p-2">
                      <span className="text-[10px] font-black text-black tracking-tighter leading-none">
                        NANO
                      </span>
                      <span className="text-[10px] font-black text-black tracking-tighter leading-none">
                        BANANA
                      </span>
                      <div className="w-6 h-0.5 bg-gray-200 my-1" />
                      <span
                        className="text-[6px] font-black text-center leading-none"
                        style={{ color: activeProduct.themeColor }}
                      >
                        {activeProduct.name.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 text-white/50 text-xs font-medium">
                    Fully recyclable glass bottle
                  </div>
                </div>

                {/* Info & Checkout half */}
                <div className="w-full md:w-[60%] p-8 md:p-12 flex flex-col gap-6 border-t md:border-t-0 md:border-l border-white/5">
                  <div className="flex flex-col gap-1">
                    <h4 className="text-3xl font-extrabold uppercase text-white tracking-tight">
                      {activeProduct.name}
                    </h4>
                    <span className="text-sm text-white/40 font-normal">
                      {activeProduct.subName}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-white">
                      {activeProduct.buyNowSection.price}
                    </span>
                    <span className="text-white/40 text-sm font-medium">
                      / {activeProduct.buyNowSection.unit}
                    </span>
                  </div>

                  {/* Details parameters pills */}
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.buyNowSection.processingParams.map((param) => (
                      <span
                        key={param}
                        className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/80"
                      >
                        {param}
                      </span>
                    ))}
                  </div>

                  <hr className="border-white/5" />

                  {/* Quantity and CTA row */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    {/* Quantity counter */}
                    <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-1 w-full sm:w-auto justify-between">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 active:scale-90 transition-all rounded-lg"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold text-white px-5 min-w-[40px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 active:scale-90 transition-all rounded-lg"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Add to Cart button */}
                    <button
                      onClick={handleAddToCart}
                      disabled={isAdded}
                      className="w-full sm:flex-1 relative h-12 rounded-xl font-bold text-sm tracking-wider uppercase text-black overflow-hidden group transition-all duration-300 shadow-lg active:scale-[0.98]"
                    >
                      {/* Active Background */}
                      <span
                        className={`absolute inset-0 bg-white transition-transform duration-500 ease-out group-hover:brightness-95 ${isAdded ? "translate-y-full" : "translate-y-0"
                          }`}
                      />
                      {/* Success Background */}
                      <span
                        className={`absolute inset-0 bg-emerald-500 transition-transform duration-500 ease-out ${isAdded ? "translate-y-0" : "-translate-y-full"
                          }`}
                      />

                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 text-white animate-bounce" />
                            <span className="text-white">Added to Cart!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-black group-hover:scale-110 transition-transform" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </span>
                    </button>
                  </div>

                  {/* Extra policies text */}
                  <div className="flex flex-col gap-2 mt-2 text-xs text-white/40 leading-relaxed font-light">
                    <p>
                      <strong className="text-white/60 font-semibold">Delivery:</strong>{" "}
                      {activeProduct.buyNowSection.deliveryPromise}
                    </p>
                    <p>
                      <strong className="text-white/60 font-semibold">Guarantee:</strong>{" "}
                      {activeProduct.buyNowSection.returnPolicy}
                    </p>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* 5. Next Flavor slant-edge CTA banner */}
            <section className="relative z-30 select-none cursor-pointer">
              <div onClick={handleNextFlavor} className="group relative overflow-hidden h-[300px]">
                {/* Slant-edge clip path container */}
                <div
                  className="absolute inset-0 transition-transform duration-1000 group-hover:scale-[1.02]"
                  style={{
                    clipPath: "polygon(0 20%, 100% 0, 100% 100%, 0 100%)",
                    background: nextProduct.gradient,
                  }}
                />

                {/* Inner Content centered */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-10">
                  <span className="text-xs font-black uppercase tracking-widest text-black/50 mb-2 group-hover:text-black/60 transition-colors">
                    Continue the Journey
                  </span>
                  <h3 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight flex items-center gap-2 group-hover:scale-105 transition-transform duration-500">
                    Next: {nextProduct.name}
                    <ChevronRight className="w-8 h-8 md:w-12 md:h-12 group-hover:translate-x-2 transition-transform duration-500" />
                  </h3>
                  <span className="text-sm font-semibold text-white/70 mt-2 uppercase tracking-wide opacity-80 group-hover:opacity-100 transition-opacity">
                    {nextProduct.subName}
                  </span>
                </div>

                {/* Hover line light flash */}
                <div className="absolute top-0 inset-x-0 h-1 bg-white/20 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
              </div>
            </section>
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>
    </div>
  );
}
