"use client";
import React, { useRef } from "react";
import html2canvas from "html2canvas";
import confetti from "canvas-confetti";
import { Download, Share2, Award, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface RoastData {
  title: string;
  roasts: string[];
  compliment: string;
  eidWish: string;
  swagScore: string;
  bakraType: string;
}

interface RoastCardProps {
  data: RoastData;
  imageUrl: string;
}

export default function RoastCard({ data, imageUrl }: RoastCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      // Trigger instant burst celebration
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
      
      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        scale: 2, // High resolution scale factor
        backgroundColor: "#0b130e",
      });
      
      const link = document.createElement("a");
      link.download = `EidRoast_${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast.success("Card downloaded successfully! Machao ab WhatsApp pa! 🔥");
    } catch (err) {
      console.error(err);
      toast.error("Download fail hua, custom internal canvas mapping blocked.");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Mera Eid Roast Check Karo! 🐐😭",
        text: `AI ne mujhe declare kia: ${data.bakraType}! Tum bhi apna roast check karo.`,
        url: window.location.origin,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${window.location.origin} - Mera AI Eid Roast: ${data.bakraType} 💀`);
      toast.info("Link clip-board par copy hogaya hai! Dosto ko bhejo.");
    }
  };

  return (
    <div className="w-full flex flex-col items-center space-y-6">
      {/* Target Shareable Component Card View Area */}
      <div
        ref={cardRef}
        className="w-full max-w-[420px] aspect-[4/5] bg-gradient-to-b from-mandi-dark via-[#112217] to-mandi-dark border-4 border-mandi-gold p-6 rounded-3xl relative overflow-hidden shadow-[0_0_40px_rgba(245,158,11,0.2)] flex flex-col justify-between"
      >
        {/* Background Ethnic Traditional Aesthetic Overlays */}
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-mandi-orange via-mandi-gold to-mandi-green" />
        <div className="absolute top-2 left-2 text-mandi-orange opacity-40 font-mono text-xs">🪔 BANDEY DA ROAST</div>
        <div className="absolute top-2 right-2 text-mandi-gold opacity-40 text-sm">🌙</div>

        {/* Dynamic Image Module Setup Frame */}
        <div className="flex flex-col items-center mt-3">
          <div className="relative w-32 h-32 rounded-full border-4 border-mandi-orange overflow-hidden shadow-lg bg-black">
            <img src={imageUrl} alt="User Selfie" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 right-0 bg-mandi-gold text-black text-[10px] font-extrabold px-1.5 py-0.5 rounded-tl-md">
              LIVE
            </div>
          </div>
          <h2 className="text-xl font-extrabold tracking-wide mt-2 text-mandi-gold text-center drop-shadow-md uppercase">
            {data.title || "VIP ASSET"}
          </h2>
        </div>

        {/* Roasts Render Segment */}
        <div className="my-4 bg-black/60 backdrop-blur-md rounded-xl p-4 border border-mandi-green/40 space-y-2 flex-grow flex flex-col justify-center">
          {data.roasts.map((roast, index) => (
            <p key={index} className="text-sm font-medium text-white text-left flex items-start space-x-2 leading-relaxed">
              <span className="text-base select-none">{index === 0 ? "😭" : index === 1 ? "💀" : "🐐"}</span>
              <span>{roast}</span>
            </p>
          ))}
        </div>

        {/* Scores Metric Display Bar Layout Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-mandi-orange/10 border border-mandi-orange/30 p-2 rounded-xl text-center">
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3 text-mandi-orange" /> Swag Score
            </div>
            <div className="text-lg font-black text-mandi-orange">{data.swagScore}</div>
          </div>
          <div className="bg-mandi-green/20 border border-mandi-neon/30 p-2 rounded-xl text-center">
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center justify-center gap-1">
              <Award className="w-3 h-3 text-mandi-gold" /> Mandi Status
            </div>
            <div className="text-xs font-black text-mandi-gold truncate">{data.bakraType}</div>
          </div>
        </div>

        {/* Footer Segment Greetings Zone */}
        <div className="text-center bg-gradient-to-r from-mandi-orange/20 to-mandi-gold/20 py-2 px-3 rounded-xl border border-mandi-gold/30">
          <p className="text-xs font-extrabold text-mandi-gold tracking-wide">{data.eidWish}</p>
          <span className="text-[9px] block text-gray-400 tracking-widest uppercase font-mono mt-1">
            Generated via BakraVision AI
          </span>
        </div>
        
        {/* Bottom Decorative Border Ribbon */}
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-mandi-green via-mandi-gold to-mandi-orange" />
      </div>

      {/* Sharing and Action Controls Buttons Interface */}
      <div className="flex gap-4 w-full max-w-[420px]">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-mandi-gold to-mandi-orange hover:from-mandi-orange hover:to-mandi-gold text-white font-extrabold py-3.5 px-4 rounded-xl shadow-xl transition-all transform active:scale-95 border-2 border-white/10"
        >
          <Download className="w-5 h-5" />
          <span>Card Download Karo 🖼️</span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 text-white font-bold p-3.5 rounded-xl transition-all transform active:scale-95 border border-zinc-700"
          title="Share to friends"
        >
          <Share2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}