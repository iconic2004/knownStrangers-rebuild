"use client";

import { useEffect, useState } from "react";
import CarouselSlide from "./CarouselSlide";
import ProgressBar from "./ProgressBar";
import slides from "./data";

export default function FeaturedCarousel() {
  const [current, setCurrent] = useState(0);

 useEffect(() => {
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, 5000);


    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Slides */}
      {slides.map((slide, index) => (
        <CarouselSlide
          key={index}
          src={slide}
          active={index === current}
        />
      ))}

      {/* Bottom Gradient */}
      {/* Bottom Gradient */}
<div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 via-black/25 to-transparent z-10" />

{/* Progress */}
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
  <ProgressBar
    total={slides.length}
    current={current}
  /></div>
    </section>
  );
}