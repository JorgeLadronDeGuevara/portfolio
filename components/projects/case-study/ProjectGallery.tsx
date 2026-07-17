"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

import type { Locale, Project } from "@/types/project";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import GalleryModal from "./GalleryModal";
import { getProjectTheme } from "@/config/projectTheme";

type ProjectGalleryProps = {
  project: Project;
  locale: Locale;
};

export default function ProjectGallery({
  project,
  locale,
}: ProjectGalleryProps) {
  const gallery = project.gallery ?? [];
  const theme = getProjectTheme(project.theme);

  const carouselRef = useRef<HTMLDivElement>(null);

  const [selectedImage, setSelectedImage] = useState<number | null>(
    null,
  );

  const labels =
    locale === "es"
      ? {
          title: "Galería del proyecto",
          empty: "Este proyecto aún no tiene imágenes disponibles.",
          previous: "Imágenes anteriores",
          next: "Imágenes siguientes",
          open: "Abrir imagen",
          viewGallery: "Ver galería completa",
        }
      : {
          title: "Project gallery",
          empty: "This project doesn't have gallery images yet.",
          previous: "Previous images",
          next: "Next images",
          open: "Open image",
          viewGallery: "View full gallery",
        };

  if (!gallery.length) {
    return (
      <section className="py-3">
        <Container>
          <p className="text-slate-500">{labels.empty}</p>
        </Container>
      </section>
    );
  }

  const images = gallery.map((image) => ({
    src: image.src,
    alt: image.alt[locale],
  }));

  function scrollCarousel(direction: "left" | "right") {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstCard = carousel.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard?.offsetWidth ?? carousel.clientWidth;
    const gap = 16;

    carousel.scrollBy({
      left:
        direction === "right"
          ? cardWidth + gap
          : -(cardWidth + gap),
      behavior: "smooth",
    });
  }

  return (
    <>
      <section id="gallery" className="relative py-3">
        <Container>
          <FadeIn>
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#07101b]/90 shadow-[0_28px_80px_rgba(0,0,0,0.24)]">
              {/* Luz ambiental */}
              <div
                className={`
                  pointer-events-none
                  absolute
                  left-1/2
                  top-0
                  h-64
                  w-[70%]
                  -translate-x-1/2
                  rounded-full
                  ${theme.accentGlow}
                  opacity-20
                  blur-[110px]
                `}
              />

              <div className="relative p-5 sm:p-6 lg:p-7">
                {/* Encabezado y controles */}
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-sm font-black uppercase tracking-[0.04em] text-white sm:text-base">
                      {labels.title}
                    </h2>

                    <div
                      className={`mt-2 h-[2px] w-5 bg-gradient-to-r ${theme.accent}`}
                    />
                  </div>

                  {images.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => scrollCarousel("left")}
                        aria-label={labels.previous}
                        className={`
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-full
                          border
                          border-white/10
                          bg-white/[0.03]
                          text-slate-300
                          transition
                          ${theme.accentHoverBorder}
                          ${theme.accentHoverSoft}
                          hover:text-white
                        `}
                      >
                        <ChevronLeft size={19} />
                      </button>

                      <button
                        type="button"
                        onClick={() => scrollCarousel("right")}
                        aria-label={labels.next}
                        className={`
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-full
                          border
                          border-white/10
                          bg-white/[0.03]
                          text-slate-300
                          transition
                          ${theme.accentHoverBorder}
                          ${theme.accentHoverSoft}
                          hover:text-white
                        `}
                      >
                        <ChevronRight size={19} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Carrusel */}
                <div
                  ref={carouselRef}
                  className="
                    mt-6
                    grid
                    auto-cols-[88%]
                    grid-flow-col
                    gap-4
                    overflow-x-auto
                    scroll-smooth
                    pb-2
                    [scrollbar-width:none]
                    [&::-webkit-scrollbar]:hidden
                    sm:auto-cols-[calc(50%-0.5rem)]
                    lg:auto-cols-[calc(33.333%-0.667rem)]
                    xl:auto-cols-[calc(25%-0.75rem)]
                  "
                >
                  {images.map((image, index) => {
                    const isMobileImage =
                      image.src.toLowerCase().includes("mobile");

                    return (
                      <button
                        key={`${image.src}-${index}`}
                        type="button"
                        onClick={() => setSelectedImage(index)}
                        aria-label={`${labels.open}: ${image.alt}`}
                        className={`
                          group
                          relative
                          snap-start
                          overflow-hidden
                          rounded-xl
                          border
                          border-white/10
                          bg-[#0b111d]
                          text-left
                          transition
                          duration-300
                          hover:-translate-y-0.5
                          ${theme.accentHoverBorder}
                        `}
                      >
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="
                              (max-width: 640px) 88vw,
                              (max-width: 1024px) 50vw,
                              (max-width: 1280px) 33vw,
                              25vw
                            "
                            className={
                              isMobileImage
                                ? "object-contain p-2 transition duration-500 group-hover:scale-[1.03]"
                                : "object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                            }
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                          <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/60 text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                            <Images size={17} />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Botón de apertura */}
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(0)}
                    className={`
                      inline-flex
                      items-center
                      gap-2
                      rounded-xl
                      border
                      border-white/10
                      bg-white/[0.03]
                      px-5
                      py-3
                      text-sm
                      font-semibold
                      text-white
                      transition
                      ${theme.accentHoverBorder}
                      ${theme.accentHoverSoft}
                    `}
                  >
                    <Images size={18} />
                    {labels.viewGallery}
                  </button>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {selectedImage !== null && (
        <GalleryModal
          images={images}
          index={selectedImage}
          onClose={() => setSelectedImage(null)}
          onPrevious={() =>
            setSelectedImage(
              (selectedImage - 1 + images.length) % images.length,
            )
          }
          onNext={() =>
            setSelectedImage(
              (selectedImage + 1) % images.length,
            )
          }
        />
      )}
    </>
  );
}