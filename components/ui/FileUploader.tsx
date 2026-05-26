"use client";
import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface FileUploaderProps {
  onImageSelected: (base64Image: string) => void;
}

export default function FileUploader({ onImageSelected }: FileUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.size > 4.5 * 1024 * 1024) {
      toast.error("Oye boht barri pic hai! Upload under 4.5MB context.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onImageSelected(reader.result);
        toast.success("Selfie fully loaded! Mandi check status green.");
      }
    };
    reader.readAsDataURL(file);
  }, [onImageSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".png", ".jpg", ".webp"] },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className={`border-4 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 bg-mandi-dark/50 backdrop-blur-md ${
        isDragActive 
          ? "border-mandi-gold scale-105 bg-mandi-green/20" 
          : "border-mandi-orange/50 hover:border-mandi-gold hover:bg-mandi-orange/5"
      }`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center space-y-3">
        <div className="p-4 bg-mandi-orange/20 rounded-full text-mandi-gold animate-pulse">
          <UploadCloud className="w-10 h-10" />
        </div>
        <p className="text-xl font-bold tracking-wide">
          {isDragActive ? "Haan jaani, yahan sato! 🐐" : "Selfie Drag Karo ya Browser se Select Karo"}
        </p>
        <span className="text-xs text-gray-400 bg-black/40 px-3 py-1 rounded-full border border-gray-700">
          PNG, JPG, WEBP (MAX 4.5MB)
        </span>
      </div>
    </div>
  );
}