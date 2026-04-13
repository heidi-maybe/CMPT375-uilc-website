"use client";

import { useState } from "react";

interface Slide {
  img: string;
  title: string;
  text: string;
}

export default function ModelPhotoCarousel({ slides, title }: { slides: Slide[], title: string }) {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section 
      aria-label={title} 
      className="relative w-full overflow-hidden rounded-2xl bg-gray-900 group shadow-2xl transition-all duration-300 hover:shadow-cyan-900/10"
    >
      {/* Main Image with Aspect Ratio Control */}
      <div className="aspect-[16/9] w-full bg-gray-800 overflow-hidden">
        <img
          src={slides[index].img}
          alt={slides[index].title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Modern Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
      {/* Left Button */}
      <button onClick={prevSlide} type="button" aria-label="Previous" className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-3xl pb-1 hover:bg-white/20 transition-all">‹</button>

      {/* Right Button */}
      <button onClick={nextSlide} type="button" aria-label="Next" className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-3xl pb-1 hover:bg-white/20 transition-all">›</button>
       {/* Text Content: Clean & Bold */}
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <h3 className="text-2xl font-bold tracking-tight mb-1 drop-shadow-md">
          {slides[index].title}
        </h3>
        <p className="text-sm text-gray-200 opacity-90 leading-relaxed max-w-[80%] drop-shadow-sm">
          {slides[index].text}
        </p>
      </div>

      {/* Progress Dots */}
      <div className="absolute bottom-4 right-8 flex gap-2">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "bg-white w-6" : "bg-white/30 w-1.5"}`}
          />
        ))}
      </div>
    </section>
  );
}