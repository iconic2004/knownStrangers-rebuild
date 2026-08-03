"use client";

import Image from "next/image";

export default function CarouselSlide({ src, active }) {
  return (
    <div
      className={`absolute inset-0 transition-all duration-1000 ${
        active
          ? "opacity-100 scale-100"
          : "opacity-0 scale-105"
      }`}
    >
      <Image
        src={src}
        alt=""
        fill
        priority
        className="object-cover"
      />
    </div>
  );
}