"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {

  // Later ye values backend se aayengi
  const hero = {
    image: "/images/hero-cta.png",
    productUrl: "/products/tiger-fury",
  };

  return (
    <section
      id="hero"
      className="overflow-hidden"
    >

      <div className="relative h-screen w-full">

        <Image
          src={hero.image}
          alt="Known Strangers Hero"
          fill
          priority
          className="object-cover"
        />

        {/* Optional Overlay */}

        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

        {/* CTA */}

        <div className="absolute bottom-35 left-1/2 z-20 -translate-x-1/2">

          <Link
            href={hero.productUrl}
            className="group inline-flex items-center"
          >
            <span
              className="
        border-b
        border-white/90
        pb-[2px]
        text-[15px]
        font-regular
        tracking-wide
        text-white/90
        transition-all
        duration-300
        tracking-[0.03rem]
        group-hover:opacity-70
      "
            >
              Shop now
            </span>
          </Link>

        </div>
      </div>

    </section>
  );
}