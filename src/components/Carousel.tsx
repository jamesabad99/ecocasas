"use client";

import { useRef } from "react";
import Image from "next/image";

const images = [
  { src: "/img5.png", alt: "Escalera moderna de madera y vidrio" },
  { src: "/img11.png", alt: "Escalera de madera con barandal de vidrio" },
  { src: "/img10.png", alt: "Pérgola de madera" },
  { src: "/img17.png", alt: "Techo de madera interior" },
  { src: "/img8.png", alt: "Terraza de madera" },
  { src: "/img7.png", alt: "Casa moderna de madera" },
  { src: "/img4.png", alt: "Terraza con pérgola de madera" },
];

export default function Carousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 700;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div>
      {/* Carrusel */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative aspect-[3/4] w-[300px] flex-shrink-0 overflow-hidden rounded-2xl md:w-[320px]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Flechas */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          onClick={() => scroll("left")}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-white transition-colors hover:bg-dark"
          aria-label="Anterior"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
        </button>
        <button
          onClick={() => scroll("right")}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-white transition-colors hover:bg-dark"
          aria-label="Siguiente"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
