"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface NavbarProps {
  onOrderClick?: () => void;
}

export default function Navbar({ onOrderClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFlavorClick = (flavor: string, index: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname !== "/") {
      router.push(`/?flavor=${flavor.toLowerCase()}`);
    } else {
      const element = document.getElementById("scrollytelling-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      window.dispatchEvent(
        new CustomEvent("change-flavor", { detail: index })
      );
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/45 backdrop-blur-xl border-b border-white/5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Branding */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 group-hover:border-orange-500/50 group-hover:bg-orange-500/10 transition-all duration-500 shadow-inner">
            <svg
              className="w-6 h-6 text-orange-500 group-hover:text-pink-500 group-hover:scale-110 transition-all duration-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Custom SVG combining stylized banana curve with a lightning bolt edge */}
              <path
                d="M6 3c3.5 0 9 2.5 12 8s2.5 9.5.5 10c-2 .5-9.5-3.5-12-8.5C4 7 4.5 3.5 6 3Z"
                fill="currentColor"
                fillOpacity="0.1"
              />
              <path d="m13 2-2 7h6L10 22l2-7H6l7-13Z" />
            </svg>
            <div className="absolute inset-0 rounded-xl bg-orange-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-orange-400 via-amber-500 to-pink-500 bg-clip-text text-transparent group-hover:brightness-110 transition-all">
            NANO BANANA
          </span>
        </Link>

        {/* Navigation Items (Stylized Menu Links) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <Link
            href="/antigravity"
            className={`hover:text-white transition-all duration-300 relative group py-2 flex items-center gap-1.5 ${
              pathname === "/antigravity" ? "text-orange-400 font-bold" : ""
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            Zero Gravity
            <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-orange-400 to-pink-500 transition-all duration-300 ${
              pathname === "/antigravity" ? "w-full" : "w-0 group-hover:w-full"
            }`} />
          </Link>
        </nav>

        {/* Action Button */}
        <div>
          <button
            onClick={onOrderClick}
            className="relative px-6 py-2.5 rounded-full text-sm font-semibold text-white overflow-hidden group transition-all duration-300 active:scale-95 shadow-[0_4px_20px_rgba(249,115,22,0.15)] hover:shadow-[0_4px_25px_rgba(249,115,22,0.4)]"
          >
            {/* Background Gradient */}
            <span className="absolute inset-0 bg-gradient-to-r from-orange-500 via-amber-500 to-pink-500 transition-all duration-500 group-hover:opacity-90" />
            {/* Glowing Hover Effect */}
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-1.5">
              Order Now
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
