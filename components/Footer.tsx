"use client";

import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-white/5 font-light">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10">
              <svg
                className="w-5 h-5 text-orange-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="m13 2-2 7h6L10 22l2-7H6l7-13Z" />
              </svg>
            </div>
            <span className="text-lg font-black tracking-wider bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
             FRSH MAKE
            </span>
          </div>
          <p className="text-sm leading-relaxed text-gray-500 font-normal">
            Redefining freshness for the modern age. We squeeze the sun, freeze the energy, and bottle pure health. No shortcuts, just nature.
          </p>
          <div className="flex items-center gap-4 mt-2">
            {["twitter", "instagram", "facebook"].map((social) => (
              <a
                key={social}
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-white transition-all duration-300"
              >
                <span className="sr-only">{social}</span>
                <span className="text-xs capitalize">{social[0]}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">
            Explore Flavors
          </h4>
          <ul className="space-y-4 text-sm font-normal">
            {[
              { name: "Cream Mango", hash: "#mango", idx: 0 },
              { name: "Dutch Chocolate", hash: "#chocolate", idx: 1 },
              { name: "Ruby Pomegranate", hash: "#pomegranate", idx: 2 },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.hash}
                  className="hover:text-white transition-colors duration-300 flex items-center gap-1 group"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById("scrollytelling-section");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                    window.dispatchEvent(
                      new CustomEvent("change-flavor", { detail: link.idx })
                    );
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 scale-0 group-hover:scale-100 transition-transform duration-300 mr-1" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">
            Support & Info
          </h4>
          <ul className="space-y-4 text-sm font-normal">
            {[
              "Our Story",
              "FAQ & Help",
              "Shipping Information",
              "100% Guarantee Policy",
              "Contact Clean Team",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">
            Get Fresh Updates
          </h4>
          <p className="text-sm leading-relaxed text-gray-500 mb-4 font-normal">
            Subscribe for limited-batch flavor drops and VIP pressery access.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-3">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/30 transition-all font-normal"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white hover:bg-orange-500 hover:text-white text-black font-semibold text-sm py-2.5 px-4 rounded-xl transition-all duration-300 active:scale-[0.98] shadow-md shadow-black/20"
            >
              Join the Pressery
            </button>
            {subscribed && (
              <p className="text-xs text-emerald-400 font-medium animate-pulse">
                ✓ Welcome to the inner circle!
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="border-t border-white/5 py-8 text-center text-xs text-gray-600">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-normal">
            © {new Date().getFullYear()} frsh make. All rights reserved.
          </p>
          <div className="flex gap-6 font-normal">
            <a href="#" className="hover:text-gray-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-gray-400 transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
