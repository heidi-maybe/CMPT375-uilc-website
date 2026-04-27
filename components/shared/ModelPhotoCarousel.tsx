"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";

interface Slide {
  img: string | StaticImageData;
  title: string;
  text: string;
  /** Screen-reader description of the image. Falls back to title if omitted. */
  alt?: string;
}

export default function ModelPhotoCarousel({ slides, title }: { slides: Slide[], title: string }) {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div 
      aria-label={title} 
      className="relative w-full overflow-hidden rounded-2xl bg-gray-900 group shadow-2xl transition-all duration-300 hover:shadow-cyan-900/10"
    >
      {/* 1. Added 'relative' here so 'fill' works correctly */}
      <div className="relative aspect-[16/9] w-full bg-gray-800 overflow-hidden">
        <Image
          src={slides[index].img}
          alt={slides[index].alt ?? slides[index].title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority={index === 0}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
 
      <button onClick={prevSlide} type="button" aria-label="Previous" className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-3xl pb-1 hover:bg-white/20 transition-all">‹</button>

      <button onClick={nextSlide} type="button" aria-label="Next" className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-3xl pb-1 hover:bg-white/20 transition-all">›</button>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <h3 className="text-2xl font-bold tracking-tight mb-1 drop-shadow-md">
          {slides[index].title}
        </h3>
        <p className="text-sm text-gray-200 opacity-90 leading-relaxed max-w-[80%] drop-shadow-sm">
          {slides[index].text}
        </p>
      </div>

      <div className="absolute bottom-4 right-8 flex gap-2">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "bg-white w-6" : "bg-white/30 w-1.5"}`}
          />
        ))}
      </div>
    </div>
  );
}