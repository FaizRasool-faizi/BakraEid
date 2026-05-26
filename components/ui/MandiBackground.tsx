"use client";
import React from "react";
import { motion } from "framer-motion";

export default function MandiBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-mandi-dark bg-opacity-95">
      {/* Decorative Radial Lighting Gradients */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-mandi-green/10 blur-[120px]" />
      <div className="absolute bottom-10 right-1/4 h-[600px] w-[600px] rounded-full bg-mandi-orange/10 blur-[150px]" />
      
      {/* Truck Art Floating Assets Mockup simulation */}
      <div className="absolute top-12 left-6 opacity-20 text-4xl animate-bounce">🐐</div>
      <div className="absolute top-1/3 right-10 opacity-15 text-5xl animate-pulse">✨</div>
      <div className="absolute bottom-24 left-16 opacity-20 text-4xl animate-bounce [animation-delay:2s]">🪔</div>
      <div className="absolute bottom-1/3 left-1/2 opacity-10 text-6xl">🌙</div>

      {/* Truck Art Stylized Border Lines top/bottom */}
      <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-mandi-gold via-mandi-orange to-mandi-green" />
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-mandi-green via-mandi-orange to-mandi-gold" />
    </div>
  );
}