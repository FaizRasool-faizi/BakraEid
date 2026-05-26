"use client";
import React, { useRef, useState } from "react";
import { Camera, RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface CameraCaptureProps {
  onCapture: (base64Image: string) => void;
}

export default function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isActive, setIsActive] = useState(false);

  const startCamera = async () => {
    try {
      setIsActive(true);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 640 } },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error(err);
      toast.error("Camera access blocked! Check your browser permissions.");
      setIsActive(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 640;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      // Flip horizontal for intuitive selfie feel
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const base64 = canvas.toDataURL("image/jpeg");
      onCapture(base64);
      stopCamera();
      toast.success("Kamal shot khicha hai! 📸🔥");
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-4 bg-black/40 rounded-2xl border border-mandi-green/40">
      {!isActive ? (
        <button
          onClick={startCamera}
          className="flex items-center space-x-2 bg-gradient-to-r from-mandi-green to-mandi-neon hover:from-mandi-neon hover:to-mandi-green text-white px-6 py-3 rounded-xl font-bold border-2 border-white/20 shadow-xl transition-transform active:scale-95"
        >
          <Camera className="w-5 h-5 animate-bounce" />
          <span>Live Camera Open Karo 📸</span>
        </button>
      ) : (
        <div className="w-full max-w-sm flex flex-col items-center space-y-4">
          <div className="relative overflow-hidden rounded-xl border-4 border-mandi-gold bg-black aspect-square w-full">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover -scale-x-100"
            />
            <div className="absolute inset-x-0 bottom-2 text-center pointer-events-none">
              <span className="bg-mandi-orange text-white text-xs px-3 py-1 font-bold rounded-md animate-pulse">
                🔴 LIVE MANDI SCANNER ACTIVE
              </span>
            </div>
          </div>
          
          <div className="flex w-full gap-2">
            <button
              onClick={capturePhoto}
              className="flex-1 flex items-center justify-center space-x-2 bg-mandi-gold hover:bg-yellow-500 text-black font-extrabold py-3 px-4 rounded-xl shadow-lg transition-transform active:scale-95"
            >
              <Sparkles className="w-5 h-5" />
              <span>Chitka Khicho! ⚡</span>
            </button>
            <button
              onClick={stopCamera}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-xl font-bold transition-all"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}