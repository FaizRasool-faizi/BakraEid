"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";

import MandiBackground from "../components/ui/MandiBackground";
import FileUploader from "../components/ui/FileUploader";
import CameraCapture from "../components/ui/CameraCapture";
import ProcessingLoader from "../components/ui/ProcessingLoader";
import RoastCard from "../components/ui/RoastCard";

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [roastResult, setRoastResult] = useState<any | null>(null);
  const [inputMode, setInputMode] = useState<"none" | "upload" | "camera">("none");

  const startAnalysis = async (base64Img: string) => {
    setImage(base64Img);
    setLoading(true);
    setRoastResult(null);

    try {
      const response = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Img }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Mandi server system overload error.");

      setRoastResult(data);
      toast.success("Hahaha! Roast Tayyar Hai Jaani! 😭🔥");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Something went wrong! Dubara try maaro.");
      setImage(null);
    } finally {
      setLoading(false);
    }
  };

  const resetScanner = () => {
    setImage(null);
    setRoastResult(null);
    setLoading(false);
    setInputMode("none");
  };

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 select-none">
      <MandiBackground />

      <div className="w-full max-w-4xl z-10 flex flex-col items-center text-center space-y-8">
        
        {/* Headings Segment Banner Interface */}
        <AnimatePresence mode="wait">
          {!image && (
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="space-y-3">
                <div className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm md:text-lg font-extrabold px-6 py-2 rounded-full uppercase tracking-widest animate-pulse border-2 border-emerald-400 shadow-lg">
                  ✨ EID MUBARAK ✨
                </div>
              </div>
              <div className="inline-block bg-mandi-orange text-white text-xs md:text-sm font-extrabold px-4 py-1.5 rounded-full uppercase tracking-widest animate-truck-shake border border-mandi-gold">
                🔥 VIRAL EID FESTIVAL BANTER ATTRACTION
              </div>
              <h1 className="text-4xl md:text-7xl font-black tracking-tight leading-none bg-gradient-to-r from-mandi-gold via-white to-mandi-orange bg-clip-text text-transparent filter drop-shadow-md">
                Tera Eid Roast Karega 😭🐐
              </h1>
              <p className="text-base md:text-xl text-gray-300 max-w-xl mx-auto font-medium">
                Apni selfie upload kar ya camera chala... tera <span className="text-mandi-gold font-bold">Bakra Level</span> aur asli auqaat expose karega! 💀
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Action Interaction View Core Processing Matrix */}
        <div className="w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {/* Stage 1: Absolute State Clean State Mode Selection */}
            {!image && inputMode === "none" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col sm:flex-row gap-4 w-full max-w-md mt-4"
              >
                <button
                  onClick={() => setInputMode("upload")}
                  className="flex-1 bg-gradient-to-br from-mandi-green to-emerald-900 border-2 border-mandi-neon p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2 group hover:scale-105 transition-all duration-300 shadow-xl"
                >
                  <span className="text-4xl group-hover:animate-bounce">📁</span>
                  <span className="font-extrabold text-lg text-white">Selfie Upload Karo</span>
                  <span className="text-xs text-emerald-300">Gallery se photo uthao</span>
                </button>

                <button
                  onClick={() => setInputMode("camera")}
                  className="flex-1 bg-gradient-to-br from-mandi-orange to-amber-900 border-2 border-mandi-gold p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2 group hover:scale-105 transition-all duration-300 shadow-xl"
                >
                  <span className="text-4xl group-hover:rotate-12 transition-transform">📸</span>
                  <span className="font-extrabold text-lg text-white">Open Live Camera</span>
                  <span className="text-xs text-amber-200">Taaza snap khicho jhatpat</span>
                </button>
              </motion.div>
            )}

            {/* Stage 2: Selection Active Rendering Interface Mode Input Setup */}
            {!image && inputMode === "upload" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-md">
                <FileUploader onImageSelected={startAnalysis} />
                <button onClick={() => setInputMode("none")} className="text-xs text-gray-400 underline mt-4 block mx-auto hover:text-white">
                  Peeche jao
                </button>
              </motion.div>
            )}

            {!image && inputMode === "camera" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-md">
                <CameraCapture onCapture={startAnalysis} />
                <button onClick={() => setInputMode("none")} className="text-xs text-gray-400 underline mt-4 block mx-auto hover:text-white">
                  Peeche jao
                </button>
              </motion.div>
            )}

            {/* Stage 3: Live Background Server Operations Process Ingestion Mode */}
            {loading && (
              <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ProcessingLoader />
              </motion.div>
            )}

            {/* Stage 4: Result Output View Verification Complete View Render Card */}
            {roastResult && image && !loading && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30 }}
                className="w-full flex flex-col items-center space-y-6"
              >
                <RoastCard data={roastResult} imageUrl={image} />
                
                <button
                  onClick={resetScanner}
                  className="flex items-center space-x-2 bg-zinc-900 hover:bg-zinc-800 text-gray-300 font-bold px-6 py-3 rounded-xl border border-zinc-700 shadow-lg transition-transform active:scale-95 text-sm"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Dost Ka Roast Karo (Reset) 😭🔥</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer with Developer Credit */}
        <div className="mt-16 pt-8 border-t border-zinc-700/50 w-full max-w-4xl text-center">
          <p className="text-xs md:text-sm text-gray-400 font-medium">
            Developed by <span className="text-mandi-gold font-bold">Faizi</span> • Founder of <span className="text-white font-semibold">ZENTIC Studio</span>
          </p>
          <a
            href="https://www.linkedin.com/in/mfaizrasool"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-blue-400 hover:text-blue-300 underline text-xs md:text-sm transition-colors"
          >
            linkedin.com/in/mfaizrasool
          </a>
        </div>
      </div>
    </main>
  );
}