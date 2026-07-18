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

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galería de imágenes"
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        overflow-hidden
        bg-black/85
        backdrop-blur-md
      "
      onClick={onClose}
    >
      {/* Cerrar */}
      <button
        type="button"
        aria-label="Cerrar galería"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        className="
          absolute
          right-4
          top-4
          z-[120]
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          border
          border-white/15
          bg-black/60
          text-white
          shadow-lg
          backdrop-blur-md
          transition
          hover:bg-white/20
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-blue-400
          sm:right-8
          sm:top-8
          sm:h-14
          sm:w-14
        "
      >
        <X className="pointer-events-none h-6 w-6" />
      </button>

      {/* Anterior */}
      <button
        type="button"
        aria-label="Imagen anterior"
        onClick={(event) => {
          event.stopPropagation();
          onPrevious();
        }}
        className="
          absolute
          left-3
          top-1/2
          z-[120]
          flex
          h-12
          w-12
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          border
          border-white/15
          bg-black/60
          text-white
          shadow-lg
          backdrop-blur-md
          transition
          hover:bg-white/20
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-blue-400
          sm:left-8
          sm:h-14
          sm:w-14
        "
      >
        <ChevronLeft className="pointer-events-none h-7 w-7" />
      </button>

      {/* Siguiente */}
      <button
        type="button"
        aria-label="Imagen siguiente"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        className="
          absolute
          right-3
          top-1/2
          z-[120]
          flex
          h-12
          w-12
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          border
          border-white/15
          bg-black/60
          text-white
          shadow-lg
          backdrop-blur-md
          transition
          hover:bg-white/20
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-blue-400
          sm:right-8
          sm:h-14
          sm:w-14
        "
      >
        <ChevronRight className="pointer-events-none h-7 w-7" />
      </button>

      {/* Imagen */}
      <div
        className="
          relative
          z-[110]
          h-[82vh]
          w-[88vw]
          max-w-7xl
        "
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={images[index].src}
          alt={images[index].alt}
          fill
          priority
          sizes="100vw"
          className="select-none object-contain"
          draggable={false}
        />
      </div>
    </div>
  );
}