"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

type GalleryModalProps = {
  images: {
    src: string;
    alt: string;
  }[];

  index: number;

  onClose: () => void;

  onPrevious: () => void;

  onNext: () => void;
};

export default function GalleryModal({
  images,
  index,
  onClose,
  onPrevious,
  onNext,
}: GalleryModalProps) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();

      if (event.key === "ArrowLeft") onPrevious();

      if (event.key === "ArrowRight") onNext();
    }

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onNext, onPrevious]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute right-8 top-8 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <X size={22} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrevious();
        }}
        className="absolute left-8 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-8 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <ChevronRight size={28} />
      </button>

      <div
        className="relative h-[82vh] w-[92vw] max-w-7xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[index].src}
          alt={images[index].alt}
          fill
          priority
          className="object-contain"
        />
      </div>
    </div>
  );
}