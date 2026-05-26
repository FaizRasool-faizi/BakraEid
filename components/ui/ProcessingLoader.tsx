"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const loadingPhrases = [
  "Bakra DNA Scan ho raha hai... 🐐",
  "Mandi Inspector active... Verification ongoing 😭",
  "Punjabi Jugat engine garam ho rahi hai... 💀",
  "Nakhray check kiye jaa rahay hain... 💅",
  "Qurbani rate list analyze ho rahi hai... 💰",
  "Full heavy scenery processing matrix online... 🔥"
];

export default function ProcessingLoader() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % loadingPhrases.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-mandi-dark/90 border-2 border-mandi-gold rounded-3xl max-w-md mx-auto shadow-2xl space-y-6">
      <div className="relative flex items-center justify-center">
        {/* Animated Outer Pulse Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="w-24 h-24 border-4 border-t-mandi-orange border-r-mandi-gold border-b-mandi-green border-l-transparent rounded-full"
        />
        <div className="absolute text-4xl animate-bounce">🐐</div>
      </div>
      
      <div className="space-y-2">
        <motion.h3 
          key={phraseIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-xl font-extrabold text-mandi-gold uppercase tracking-wider"
        >
          {loadingPhrases[phraseIndex]}
        </motion.h3>
        <p className="text-sm text-gray-400">Dil thamb k baitho, AI sach bolnay wala hai! 😭🔥</p>
      </div>
    </div>
  );
}