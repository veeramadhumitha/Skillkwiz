"use client";

import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
  onClose?: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
  onClose,
}: SuccessMessageProps) {
  const handleDismiss = onClose ?? onContinue;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-popup-title"
      onClick={handleDismiss}
    >
      <div
        className="relative w-full max-w-md rounded-xl bg-gradient-to-br from-[#2d4578] to-[#1a2b4a] border border-white/15 p-8 text-center text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close popup"
          className="absolute top-3 right-3 text-white/70 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-5">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
        </div>

        <h2
          id="thank-you-popup-title"
          className="text-2xl md:text-3xl font-semibold mb-3"
        >
          {title}
        </h2>
        <p className="text-gray-200 mb-7 max-w-sm mx-auto">{message}</p>

        <button
          type="button"
          onClick={onContinue}
          className="px-10 py-3 rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium transition-opacity"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
