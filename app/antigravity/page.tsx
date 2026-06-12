"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Sliders, 
  Rotate3d, 
  RefreshCw, 
  Compass, 
  HelpCircle, 
  ChevronsUp, 
  Layers,
  Sparkles,
  Info
} from "lucide-react";

// --- Types ---
interface FloatingAsset {
  id: string;
  type: "bottle" | "fruit" | "badge" | "text" | "bubble" | "crystal";
  flavor: "mango" | "chocolate" | "pomegranate" | "all";
  label?: string;
  startX: number; // percentage
  startY: number; // percentage
  zDepth: number; // 0.1 to 1.0 (parallax factor)
  driftY: number; // pixels to drift upwards
  rotateSpeed: number; // degrees to spin
  scaleFactor: number; // percentage scale increase
  scrollTriggerStart: number; // start scroll progress
  scrollTriggerEnd: number; // end scroll progress
}

// --- Floating Asset Data (39 elements for visual richness) ---
const assetData: FloatingAsset[] = [
  // Crystals (Refractive 3D glass shapes)
  {
    id: "crystal-1",
    type: "crystal",
    flavor: "all",
    startX: 28,
    startY: 40,
    zDepth: 0.9,
    driftY: -720,
    rotateSpeed: 180,
    scaleFactor: 0.15,
    scrollTriggerStart: 0.05,
    scrollTriggerEnd: 0.65,
  },
  {
    id: "crystal-2",
    type: "crystal",
    flavor: "all",
    startX: 74,
    startY: 72,
    zDepth: 0.5,
    driftY: -520,
    rotateSpeed: -120,
    scaleFactor: 0.08,
    scrollTriggerStart: 0.18,
    scrollTriggerEnd: 0.85,
  },
  {
    id: "crystal-3",
    type: "crystal",
    flavor: "all",
    startX: 18,
    startY: 84,
    zDepth: 0.7,
    driftY: -640,
    rotateSpeed: 95,
    scaleFactor: 0.1,
    scrollTriggerStart: 0.22,
    scrollTriggerEnd: 0.88,
  },
  {
    id: "crystal-4",
    type: "crystal",
    flavor: "all",
    startX: 85,
    startY: 32,
    zDepth: 0.8,
    driftY: -780,
    rotateSpeed: -150,
    scaleFactor: 0.14,
    scrollTriggerStart: 0.02,
    scrollTriggerEnd: 0.58,
  },

  // 1. Product Cards (Glassmorphic details of the flavors)
  {
    id: "card-mango",
    type: "bottle",
    flavor: "mango",
    startX: 12,
    startY: 65,
    zDepth: 0.8,
    driftY: -720,
    rotateSpeed: 30,
    scaleFactor: 0.1,
    scrollTriggerStart: 0.08,
    scrollTriggerEnd: 0.72,
  },
  {
    id: "card-chocolate",
    type: "bottle",
    flavor: "chocolate",
    startX: 66,
    startY: 58,
    zDepth: 0.85,
    driftY: -800,
    rotateSpeed: -35,
    scaleFactor: 0.12,
    scrollTriggerStart: 0.12,
    scrollTriggerEnd: 0.78,
  },
  {
    id: "card-pomegranate",
    type: "bottle",
    flavor: "pomegranate",
    startX: 38,
    startY: 74,
    zDepth: 0.75,
    driftY: -680,
    rotateSpeed: 25,
    scaleFactor: 0.08,
    scrollTriggerStart: 0.05,
    scrollTriggerEnd: 0.7,
  },

  // 2. Fruit slices / components (Interactive SVG graphics)
  {
    id: "fruit-mango-1",
    type: "fruit",
    flavor: "mango",
    startX: 6,
    startY: 28,
    zDepth: 0.95,
    driftY: -780,
    rotateSpeed: 140,
    scaleFactor: 0.15,
    scrollTriggerStart: 0.01,
    scrollTriggerEnd: 0.62,
  },
  {
    id: "fruit-mango-2",
    type: "fruit",
    flavor: "mango",
    startX: 28,
    startY: 78,
    zDepth: 0.5,
    driftY: -450,
    rotateSpeed: -90,
    scaleFactor: 0.06,
    scrollTriggerStart: 0.22,
    scrollTriggerEnd: 0.88,
  },
  {
    id: "fruit-cocoa-1",
    type: "fruit",
    flavor: "chocolate",
    startX: 88,
    startY: 18,
    zDepth: 0.9,
    driftY: -800,
    rotateSpeed: 160,
    scaleFactor: 0.18,
    scrollTriggerStart: 0.03,
    scrollTriggerEnd: 0.58,
  },
  {
    id: "fruit-cocoa-2",
    type: "fruit",
    flavor: "chocolate",
    startX: 58,
    startY: 82,
    zDepth: 0.6,
    driftY: -480,
    rotateSpeed: -80,
    scaleFactor: 0.05,
    scrollTriggerStart: 0.25,
    scrollTriggerEnd: 0.85,
  },
  {
    id: "fruit-pom-1",
    type: "fruit",
    flavor: "pomegranate",
    startX: 50,
    startY: 25,
    zDepth: 0.65,
    driftY: -540,
    rotateSpeed: 110,
    scaleFactor: 0.1,
    scrollTriggerStart: 0.08,
    scrollTriggerEnd: 0.68,
  },
  {
    id: "fruit-pom-2",
    type: "fruit",
    flavor: "pomegranate",
    startX: 22,
    startY: 88,
    zDepth: 0.55,
    driftY: -500,
    rotateSpeed: -100,
    scaleFactor: 0.07,
    scrollTriggerStart: 0.18,
    scrollTriggerEnd: 0.82,
  },

  // 3. Glowing badges
  {
    id: "badge-cold",
    type: "badge",
    flavor: "all",
    label: "Cold Pressed",
    startX: 8,
    startY: 72,
    zDepth: 0.8,
    driftY: -680,
    rotateSpeed: 60,
    scaleFactor: 0.1,
    scrollTriggerStart: 0.1,
    scrollTriggerEnd: 0.75,
  },
  {
    id: "badge-raw",
    type: "badge",
    flavor: "all",
    label: "Raw & Pure",
    startX: 82,
    startY: 65,
    zDepth: 0.7,
    driftY: -590,
    rotateSpeed: -45,
    scaleFactor: 0.08,
    scrollTriggerStart: 0.15,
    scrollTriggerEnd: 0.85,
  },
  {
    id: "badge-organic",
    type: "badge",
    flavor: "all",
    label: "100% Organic",
    startX: 45,
    startY: 48,
    zDepth: 0.6,
    driftY: -520,
    rotateSpeed: -30,
    scaleFactor: 0.05,
    scrollTriggerStart: 0.05,
    scrollTriggerEnd: 0.65,
  },
  {
    id: "badge-hpp",
    type: "badge",
    flavor: "all",
    label: "HPP Shielded",
    startX: 32,
    startY: 18,
    zDepth: 0.78,
    driftY: -630,
    rotateSpeed: 50,
    scaleFactor: 0.1,
    scrollTriggerStart: 0.04,
    scrollTriggerEnd: 0.72,
  },

  // 4. Words (Bold outline typography)
  {
    id: "word-antigravity",
    type: "text",
    flavor: "all",
    label: "ANTIGRAVITY",
    startX: 34,
    startY: 10,
    zDepth: 0.35,
    driftY: -350,
    rotateSpeed: -10,
    scaleFactor: 0.02,
    scrollTriggerStart: 0.0,
    scrollTriggerEnd: 0.55,
  },
  {
    id: "word-zerog",
    type: "text",
    flavor: "all",
    label: "ZERO SUGAR",
    startX: 3,
    startY: 45,
    zDepth: 0.82,
    driftY: -720,
    rotateSpeed: 15,
    scaleFactor: 0.12,
    scrollTriggerStart: 0.12,
    scrollTriggerEnd: 0.78,
  },
  {
    id: "word-raw",
    type: "text",
    flavor: "all",
    label: "FUTURE FRESH",
    startX: 52,
    startY: 85,
    zDepth: 0.45,
    driftY: -450,
    rotateSpeed: -8,
    scaleFactor: 0.04,
    scrollTriggerStart: 0.22,
    scrollTriggerEnd: 0.88,
  },

  // 5. Bubbles (randomly structured)
  ...Array.from({ length: 16 }, (_, i) => ({
    id: `bubble-${i}`,
    type: "bubble" as const,
    flavor: (i % 3 === 0 ? "mango" : i % 3 === 1 ? "chocolate" : "pomegranate") as any,
    startX: 15 + (i * 6.2) % 70,
    startY: 72 + (i * 7.8) % 20,
    zDepth: 0.25 + (i * 0.045) % 0.7, // depth ranges from 0.25 to 0.95
    driftY: -550 - ((i * 38) % 350), // drifts up by 550 to 900px
    rotateSpeed: (i * 15 - 90) % 180,
    scaleFactor: 0.04 + (i * 0.02) % 0.15,
    scrollTriggerStart: 0.01 + (i * 0.015) % 0.35,
    scrollTriggerEnd: 0.55 + (i * 0.02) % 0.4,
  }))
];

// --- Procedural Asset Rendering Components ---
const MangoSlice = ({ color }: { color: string }) => (
  <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="filter drop-shadow-[0_8px_16px_rgba(255,183,77,0.35)]">
    <path d="M10 80C30 80 80 70 80 30C80 10 60 10 45 25C30 40 10 50 10 80Z" fill={color} fillOpacity="0.85" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
    <path d="M25 65C35 65 65 58 65 35C65 25 55 25 45 35C35 45 25 52 25 65Z" fill="#FFA726" fillOpacity="0.9" />
    <circle cx="48" cy="45" r="2" fill="white" fillOpacity="0.6" />
    <circle cx="58" cy="38" r="3" fill="white" fillOpacity="0.5" />
  </svg>
);

const PomegranateAril = ({ color }: { color: string }) => (
  <svg width="32" height="32" viewBox="0 0 60 60" fill="none" className="filter drop-shadow-[0_6px_14px_rgba(229,115,115,0.45)]">
    <path d="M30 5C45 5 55 15 55 30C55 45 42 55 30 55C18 55 5 45 5 30C5 15 15 5 30 5Z" fill={color} fillOpacity="0.9" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
    <path d="M18 18C25 10 35 10 42 18" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="25" cy="25" r="4" fill="white" fillOpacity="0.75" />
  </svg>
);

const CocoaBean = ({ color }: { color: string }) => (
  <svg width="55" height="42" viewBox="0 0 80 60" fill="none" className="filter drop-shadow-[0_6px_14px_rgba(141,110,99,0.35)]">
    <path d="M10 30C10 10 40 5 70 30C70 50 40 55 10 30Z" fill={color} fillOpacity="0.85" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
    <path d="M20 28C35 22 55 22 65 28" stroke="#5D4037" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M18 34C32 38 52 38 62 34" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
    <circle cx="35" cy="18" r="2" fill="white" fillOpacity="0.4" />
  </svg>
);

const GlassBadge = ({ text, color }: { text: string; color: string }) => (
  <div className="px-4 py-2 rounded-full border text-xs font-black uppercase tracking-wider backdrop-blur-md shadow-lg flex items-center gap-2 select-none"
    style={{
      borderColor: `${color}35`,
      backgroundColor: `${color}10`,
      color: color,
      boxShadow: `0 10px 25px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.1), 0 0 15px ${color}10`
    }}
  >
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
    </span>
    {text}
  </div>
);

const OrganicStamp = ({ color }: { color: string }) => (
  <div className="w-20 h-20 rounded-full border flex items-center justify-center text-center font-black uppercase tracking-widest text-[8px] leading-tight select-none relative"
    style={{
      borderColor: `${color}40`,
      color: color,
      backgroundColor: `${color}05`,
      boxShadow: `0 10px 20px rgba(0,0,0,0.5), 0 0 25px ${color}15`
    }}
  >
    <div className="absolute inset-1 rounded-full border border-dashed animate-spin-slow" style={{ borderColor: `${color}20`, animationDuration: '15s' }} />
    <span>100%<br />RAW &<br />FRESH</span>
  </div>
);

const StrokeText = ({ text }: { text: string }) => (
  <span className="text-stroke font-black uppercase tracking-tighter text-6xl md:text-8xl select-none block leading-none">
    {text}
  </span>
);

const Bubble = () => (
  <div className="rounded-full bg-gradient-to-tr from-white/12 to-white/0 border border-white/20 shadow-[0_4px_12px_rgba(255,255,255,0.1),inset_0_2px_4px_rgba(255,255,255,0.25)] backdrop-blur-[2px]"
    style={{
      width: '100%',
      height: '100%',
    }}
  />
);

const GlassGem = ({ color }: { color: string }) => (
  <div className="w-10 h-14 relative overflow-hidden backdrop-blur-md opacity-70 group rounded-xl"
    style={{
      clipPath: "polygon(50% 0%, 100% 30%, 80% 100%, 20% 100%, 0% 30%)",
      background: `linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.02) 100%)`,
      border: "1px solid rgba(255,255,255,0.3)",
      boxShadow: `0 10px 20px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15), 0 0 15px ${color}15`
    }}
  >
    {/* Refractive Facet details */}
    <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/20" />
    <div className="absolute top-[30%] left-0 w-full h-[1px] bg-white/25" />
    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15 group-hover:to-white/35 transition-all duration-500" />
  </div>
);

const RenderProductCard = ({ flavor, color, name, onClick }: { flavor: string; color: string; name: string; onClick: () => void }) => {
  return (
    <div 
      onClick={onClick}
      className="w-72 p-4 rounded-3xl border glass-panel shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col gap-4 group/card relative overflow-hidden cursor-pointer"
      style={{
        borderColor: `${color}30`,
        boxShadow: `0 20px 45px rgba(0,0,0,0.8), 0 0 35px ${color}10, inset 0 1px 2px rgba(255,255,255,0.1)`
      }}
    >
      {/* Light shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000" />
      
      {/* Image container */}
      <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black/40 relative border border-white/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/${flavor}/details.png`}
          alt={name}
          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute bottom-3 left-3 text-[10px] font-black uppercase tracking-widest text-white px-2.5 py-1 rounded bg-black/50 border border-white/10">
          Raw Juice
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-1.5 px-1">
        <h3 className="text-base font-extrabold uppercase text-white tracking-tight flex justify-between items-center">
          {name}
          <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold" style={{ backgroundColor: `${color}20`, color: color }}>
            Fresh
          </span>
        </h3>
        <p className="text-[11px] text-white/50 leading-relaxed line-clamp-2">
          {flavor === "mango" && "Rich Alphonso pulp cold-pressed to preserve taste & vitamins."}
          {flavor === "chocolate" && "Ghanaian cocoa with almond milk and plant-powered proteins."}
          {flavor === "pomegranate" && "Nature's antioxidant powerhouse with zero thermal heating."}
        </p>
      </div>

      {/* Button */}
      <button className="w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider text-black bg-white group-hover/card:bg-orange-500 group-hover/card:text-white transition-colors duration-300">
        Order Flavor
      </button>
    </div>
  );
};

// --- Child Item Wrapper implementing Scroll Drift & 3D Mouse Parallax ---
interface FloatingItemProps {
  asset: FloatingAsset;
  scrollYProgress: any;
  gravityMultiplier: number;
  tiltSensitivity: number;
  tiltEnabled: boolean;
  activeFlavor: string;
  mouseX: any;
  mouseY: any;
}

const FloatingItem: React.FC<FloatingItemProps> = ({
  asset,
  scrollYProgress,
  gravityMultiplier,
  tiltSensitivity,
  tiltEnabled,
  activeFlavor,
  mouseX,
  mouseY
}) => {
  const router = useRouter();

  // Scroll mapping staggered for this specific item
  const itemProgress = useTransform(
    scrollYProgress,
    [asset.scrollTriggerStart, asset.scrollTriggerEnd],
    [0, 1],
    { clamp: true }
  );

  // Computes motion translations from scroll
  const yDrift = useTransform(itemProgress, [0, 1], [0, asset.driftY * gravityMultiplier]);
  const opacity = useTransform(itemProgress, [0, 0.12, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(itemProgress, [0, 1], [1, 1 + asset.scaleFactor]);
  const rotate = useTransform(itemProgress, [0, 1], [0, asset.rotateSpeed]);

  // Mouse tilt offsets scaled by this asset's Z-depth (closer items shift more)
  const mouseTranslateX = useTransform(mouseX, [-0.5, 0.5], [-35 * asset.zDepth * tiltSensitivity, 35 * asset.zDepth * tiltSensitivity]);
  const mouseTranslateY = useTransform(mouseY, [-0.5, 0.5], [-35 * asset.zDepth * tiltSensitivity, 35 * asset.zDepth * tiltSensitivity]);

  const mouseRotateX = useTransform(mouseY, [-0.5, 0.5], [12 * asset.zDepth * tiltSensitivity, -12 * asset.zDepth * tiltSensitivity]);
  const mouseRotateY = useTransform(mouseX, [-0.5, 0.5], [-12 * asset.zDepth * tiltSensitivity, 12 * asset.zDepth * tiltSensitivity]);

  // Combine scroll drift Y and mouse drift Y
  const combinedY = useTransform([yDrift, mouseTranslateY], ([drift, mouseShift]) => (drift as number) + (mouseShift as number));

  // Determine active visual colors
  const themeColors = {
    mango: "#FFB74D",
    chocolate: "#8D6E63",
    pomegranate: "#E57373",
    all: "#ffffff"
  };
  const itemColor = themeColors[asset.flavor] || "#ffffff";

  // Hide elements if flavor filtering is active
  const isFiltered = activeFlavor !== "all" && asset.flavor !== "all" && asset.flavor !== activeFlavor;

  if (isFiltered) return null;

  // Render appropriate shapes based on configuration
  const renderContent = () => {
    switch (asset.type) {
      case "bottle":
        return (
          <RenderProductCard 
            flavor={asset.flavor} 
            color={itemColor} 
            name={asset.flavor === "mango" ? "Cream Mango" : asset.flavor === "chocolate" ? "Dutch Chocolate" : "Ruby Pomegranate"}
            onClick={() => router.push(`/?flavor=${asset.flavor}`)}
          />
        );
      case "fruit":
        if (asset.flavor === "mango") return <MangoSlice color={itemColor} />;
        if (asset.flavor === "chocolate") return <CocoaBean color={itemColor} />;
        return <PomegranateAril color={itemColor} />;
      case "badge":
        if (asset.label === "100% Organic") return <OrganicStamp color="#FFB74D" />;
        return <GlassBadge text={asset.label || ""} color={itemColor} />;
      case "text":
        return <StrokeText text={asset.label || ""} />;
      case "bubble":
        return <Bubble />;
      case "crystal":
        return <GlassGem color={itemColor} />;
      default:
        return null;
    }
  };

  const isBubble = asset.type === "bubble";

  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${asset.startX}%`,
        top: `${asset.startY}%`,
        x: mouseTranslateX,
        y: combinedY,
        scale: scale,
        rotate: rotate,
        rotateX: tiltEnabled ? mouseRotateX : 0,
        rotateY: tiltEnabled ? mouseRotateY : 0,
        opacity: opacity,
        zIndex: Math.round(asset.zDepth * 100),
        transformStyle: "preserve-3d",
        perspective: 1000,
        width: isBubble ? `${20 + asset.zDepth * 30}px` : "auto",
        height: isBubble ? `${20 + asset.zDepth * 30}px` : "auto",
      }}
      whileHover={!isBubble ? { 
        scale: 1.05, 
        z: 35, 
        transition: { duration: 0.3 } 
      } : undefined}
      className="transition-opacity duration-500 ease-in-out select-none pointer-events-auto"
    >
      {renderContent()}
    </motion.div>
  );
};

// --- Main Page Component ---
export default function AntiGravityPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  // HUD Control states
  const [gravityMultiplier, setGravityMultiplier] = useState(1.0);
  const [tiltSensitivity, setTiltSensitivity] = useState(1.0);
  const [tiltEnabled, setTiltEnabled] = useState(true);
  const [activeFlavor, setActiveFlavor] = useState("all");
  const [showHelp, setShowHelp] = useState(false);

  // Track overall scroll progress of the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track mouse coordinates for 3D tilt
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  // Smooth mouse coordinates with Spring physics
  const mouseX = useSpring(rawMouseX, { stiffness: 100, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 100, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const width = window.innerWidth;
    const height = window.innerHeight;
    // Map to coordinate bounds [-0.5, 0.5]
    const relativeX = clientX / width - 0.5;
    const relativeY = clientY / height - 0.5;
    rawMouseX.set(relativeX);
    rawMouseY.set(relativeY);
  };

  // Maps scroll progress to helper states (like fading out instruction badges)
  const introOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.15], [0, -60]);

  // Determine current active theme color for HUD lighting
  const getThemeColor = () => {
    if (activeFlavor === "mango") return "#FFB74D";
    if (activeFlavor === "chocolate") return "#8D6E63";
    if (activeFlavor === "pomegranate") return "#E57373";
    return "#f97316"; // defaults to Pluck orange
  };

  const activeThemeColor = getThemeColor();

  const handleReset = () => {
    setGravityMultiplier(1.0);
    setTiltSensitivity(1.0);
    setTiltEnabled(true);
    setActiveFlavor("all");
  };

  return (
    <div className="relative min-h-screen bg-[#06030c] selection:bg-orange-500 selection:text-white">
      {/* Background Starfield & Space Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Deep space radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(25,10,50,0.4)_0%,rgba(0,0,0,0.95)_90%)]" />
        
        {/* Dynamic active flavor space nebula glow */}
        <div 
          className="absolute w-[80vw] h-[80vw] rounded-full blur-[160px] opacity-15 -top-1/4 -left-1/4 transition-all duration-1000"
          style={{
            background: activeThemeColor,
            boxShadow: `0 0 200px ${activeThemeColor}20`
          }}
        />

        {/* Dynamic bottom right space nebula glow */}
        <div 
          className="absolute w-[60vw] h-[60vw] rounded-full blur-[140px] opacity-10 -bottom-1/4 -right-1/4 transition-all duration-1000"
          style={{
            background: activeFlavor === "all" ? "#ec4899" : activeThemeColor,
            boxShadow: `0 0 150px ${activeThemeColor}10`
          }}
        />

        {/* Ambient Grid overlay for 3D depth reference */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            backgroundPosition: "center"
          }}
        />

        {/* Floating dust particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full opacity-20 filter blur-[1px]"
              style={{
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.4 + 0.1,
              }}
            />
          ))}
        </div>
      </div>

      <Navbar onOrderClick={() => router.push("/#buy-now-section")} />

      {/* Main 300vh Scroll Container */}
      <div 
        ref={containerRef} 
        onMouseMove={handleMouseMove}
        className="relative w-full h-[300vh] z-10"
      >
        {/* Sticky Viewport Container */}
        <div 
          className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center"
          style={{
            perspective: "1200px",
            transformStyle: "preserve-3d"
          }}
        >
          {/* Scroll progress indicators on side */}
          <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 h-[40vh] w-0.5 bg-white/5 z-40 rounded-full overflow-hidden hidden sm:block">
            <motion.div 
              style={{ scaleY: scrollYProgress, transformOrigin: "top" }} 
              className="w-full h-full bg-gradient-to-b from-orange-400 via-amber-500 to-pink-500"
            />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] font-black uppercase text-white/40 tracking-wider">0G</span>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-black uppercase text-white/40 tracking-wider">MAX</span>
          </div>

          {/* Intro Card Overlay (Fades out on scroll) */}
          <motion.div 
            style={{ opacity: introOpacity, y: introY }}
            className="absolute z-30 max-w-xl text-center px-6 flex flex-col items-center gap-6 pointer-events-none select-none"
          >
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-orange-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Experiment No. 42</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white leading-none">
              Anti-Gravity<br />
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-pink-500 bg-clip-text text-transparent">Chamber</span>
            </h1>
            
            <p className="text-white/60 text-sm md:text-base leading-relaxed">
              Welcome to the Zero-Gravity simulation. Scroll down slowly to release atmospheric pressure, suspending ingredients, product modules, and typography in deep space.
            </p>

            <div className="flex flex-col items-center gap-2 mt-4">
              <span className="text-[10px] uppercase font-black text-white/40 tracking-widest animate-pulse">Scroll to Deactivate Gravity</span>
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronsUp className="w-6 h-6 text-white/30 rotate-180" />
              </motion.div>
            </div>
          </motion.div>

          {/* Interactive Space Vortex (fancy element filling the background) */}
          <motion.div 
            style={{
              rotateX: tiltEnabled ? useTransform(mouseY, [-0.5, 0.5], [20 * tiltSensitivity, -20 * tiltSensitivity]) : 0,
              rotateY: tiltEnabled ? useTransform(mouseX, [-0.5, 0.5], [-20 * tiltSensitivity, 20 * tiltSensitivity]) : 0,
              z: -120,
              transformStyle: "preserve-3d",
            }}
            className="absolute w-[600px] h-[600px] pointer-events-none z-0 opacity-40 flex items-center justify-center select-none"
          >
            {/* Nested rotating circles */}
            <div className="absolute inset-0 border border-white/5 rounded-full animate-spin" style={{ animationDuration: "20s" }} />
            <div className="absolute inset-10 border border-dashed border-white/10 rounded-full animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }} />
            <div className="absolute inset-20 border border-white/5 rounded-full animate-spin" style={{ animationDuration: "10s" }} />
            
            {/* Rotating particle rings */}
            <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0 animate-spin" style={{ animationDuration: "35s" }}>
              <circle cx="50" cy="50" r="45" stroke="rgba(249,115,22,0.15)" strokeWidth="0.5" strokeDasharray="1 8" strokeLinecap="round" />
              <circle cx="50" cy="50" r="35" stroke="rgba(229,115,115,0.15)" strokeWidth="0.5" strokeDasharray="3 12" strokeLinecap="round" />
              <circle cx="50" cy="50" r="25" stroke="rgba(141,110,99,0.15)" strokeWidth="0.5" strokeDasharray="2 6" strokeLinecap="round" />
            </svg>
            
            {/* Glow core */}
            <div 
              className="w-36 h-36 rounded-full blur-[60px] opacity-40 transition-all duration-1000 animate-pulse"
              style={{
                background: `radial-gradient(circle, ${activeThemeColor} 0%, transparent 70%)`
              }}
            />
          </motion.div>

          {/* Suspended Assets Canvas */}
          <div className="absolute inset-0 pointer-events-none w-full h-full">
            {assetData.map((asset) => (
              <FloatingItem
                key={asset.id}
                asset={asset}
                scrollYProgress={scrollYProgress}
                gravityMultiplier={gravityMultiplier}
                tiltSensitivity={tiltSensitivity}
                tiltEnabled={tiltEnabled}
                activeFlavor={activeFlavor}
                mouseX={mouseX}
                mouseY={mouseY}
              />
            ))}
          </div>

          {/* Bottom HUD: Gravity Indicator Overlay */}
          <div className="absolute bottom-6 left-6 md:left-12 z-40 flex items-center gap-4 select-none pointer-events-auto">
            <div className="glass-panel px-4 py-2.5 rounded-xl border border-white/5 flex items-center gap-3">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" style={{ backgroundColor: activeThemeColor }}></span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] uppercase tracking-wider text-white/40 font-bold">Chamber Status</span>
                <span className="text-xs font-black uppercase text-white tracking-widest">
                  {gravityMultiplier === 0 ? "Gravity Stabilized (1G)" : `Zero-G active (${gravityMultiplier.toFixed(1)}x)`}
                </span>
              </div>
            </div>
          </div>

          {/* Gravity Control HUD Panel (Bottom Right) */}
          <div className="absolute bottom-6 right-6 md:right-12 z-40 select-none pointer-events-auto max-w-[280px] w-full">
            <div 
              className="glass-panel-dark p-5 rounded-3xl border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col gap-4"
              style={{
                boxShadow: `0 20px 45px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.05), 0 0 30px ${activeThemeColor}10`
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-white/80" style={{ color: activeThemeColor }} />
                  <span className="text-xs font-black uppercase tracking-wider text-white">Chamber Controls</span>
                </div>
                <div className="flex gap-1.5">
                  <button 
                    onClick={() => setShowHelp(p => !p)} 
                    className="p-1 rounded-lg hover:bg-white/5 text-white/50 hover:text-white transition-colors"
                    aria-label="Toggle Help"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={handleReset} 
                    className="p-1 rounded-lg hover:bg-white/5 text-white/50 hover:text-white transition-colors"
                    aria-label="Reset parameters"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Help Overlay (Toggled inside HUD) */}
              {showHelp ? (
                <div className="text-[10px] text-white/70 leading-relaxed py-2 flex flex-col gap-2 transition-all duration-300">
                  <p>
                    <strong className="text-white">Zero-G Drift:</strong> Adjusts how fast elements float upward as you scroll.
                  </p>
                  <p>
                    <strong className="text-white">3D Mouse Tilt:</strong> Tilts objects in 3D coordinate space relative to your cursor position.
                  </p>
                  <p>
                    <strong className="text-white">Active Flavor:</strong> Isolates flavor assets to inspect ingredient suspensions individually.
                  </p>
                  <button 
                    onClick={() => setShowHelp(false)}
                    className="w-full mt-2 py-1 rounded bg-white/5 text-[9px] font-bold uppercase tracking-wider text-white/70 hover:bg-white/10"
                  >
                    Dismiss
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3.5">
                  {/* Slider: Gravity Strength */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[10px] font-bold uppercase text-white/60 tracking-wider">
                      <span>Zero-G Drift</span>
                      <span style={{ color: activeThemeColor }}>{gravityMultiplier.toFixed(1)}x</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.0" 
                      max="2.5" 
                      step="0.1"
                      value={gravityMultiplier}
                      onChange={(e) => setGravityMultiplier(parseFloat(e.target.value))}
                      className="w-full accent-orange-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      style={{ accentColor: activeThemeColor }}
                    />
                  </div>

                  {/* Slider: 3D Mouse Tilt */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[10px] font-bold uppercase text-white/60 tracking-wider">
                      <span>3D Tilt sensitivity</span>
                      <span style={{ color: activeThemeColor }}>{tiltEnabled ? `${tiltSensitivity.toFixed(1)}x` : "Disabled"}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input 
                        type="range" 
                        min="0.0" 
                        max="2.0" 
                        step="0.1"
                        disabled={!tiltEnabled}
                        value={tiltSensitivity}
                        onChange={(e) => setTiltSensitivity(parseFloat(e.target.value))}
                        className={`flex-1 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer disabled:opacity-30`}
                        style={{ accentColor: activeThemeColor }}
                      />
                      <button 
                        onClick={() => setTiltEnabled(p => !p)} 
                        className={`p-1.5 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                          tiltEnabled 
                            ? "bg-white/5 border-white/10 text-white" 
                            : "bg-red-500/10 border-red-500/20 text-red-400"
                        }`}
                        aria-label="Toggle 3D Mouse Tilt"
                      >
                        <Rotate3d className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Selector: Active Flavor */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold uppercase text-white/60 tracking-wider">Active Flavor</span>
                    <div className="grid grid-cols-4 gap-1 p-0.5 rounded-xl bg-black/40 border border-white/5">
                      {["all", "mango", "chocolate", "pomegranate"].map((flav) => (
                        <button
                          key={flav}
                          onClick={() => setActiveFlavor(flav)}
                          className={`py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all duration-300 ${
                            activeFlavor === flav
                              ? "text-black shadow-md scale-105"
                              : "text-white/40 hover:text-white hover:bg-white/5"
                          }`}
                          style={{
                            backgroundColor: activeFlavor === flav 
                              ? flav === "mango" ? "#FFB74D" : flav === "chocolate" ? "#8D6E63" : flav === "pomegranate" ? "#E57373" : "#f97316"
                              : "transparent"
                          }}
                        >
                          {flav === "pomegranate" ? "POM" : flav === "chocolate" ? "CHO" : flav}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section (before footer) */}
      <section className="relative z-20 py-24 px-6 md:px-12 max-w-4xl mx-auto text-center border-t border-white/5 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-[#06030c] to-black pointer-events-none -z-10" />
        <div className="flex flex-col items-center gap-6">
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-orange-500 shadow-inner">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">
            Gravity is only a theory
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl">
            Nano Banana cold-pressed juices suspend heavy flavor profiles and vital nutrients in an organic solution, giving you a fresh boost that defies limitations.
          </p>
          <button 
            onClick={() => router.push("/#buy-now-section")}
            className="px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-widest text-black bg-white hover:bg-orange-500 hover:text-white transition-all duration-300 shadow-lg active:scale-95"
          >
            Experience Pluck
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
