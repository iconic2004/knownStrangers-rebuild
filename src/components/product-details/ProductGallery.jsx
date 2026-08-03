"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";


import "swiper/css";


import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductGallery({ images = [] }) {
  if (!images.length) return null;

  const firstImage = images[0];
  const remainingImages = images.slice(1);

  // Mobile Slider
  const sliderRef = useRef(null);


  const [activeIndex, setActiveIndex] = useState(0);



  const handleScroll = () => {
    if (!sliderRef.current) return;

    const width = sliderRef.current.clientWidth;
    const index = Math.round(sliderRef.current.scrollLeft / width);

    setActiveIndex(index);
  };

  return (
    <>
      {/* ========================= DESKTOP ========================= */}

      <section className="hidden lg:block w-full">
        <div className="grid grid-cols-2 gap-3">
          {/* LEFT COLUMN - Sticky */}

          <div className="sticky top-[72px] self-start h-fit">
            <div
              className="
                relative
                aspect-[0.78]
                overflow-hidden
                rounded-[22px]
                bg-[#ECECE8]
              "
            >
              <Image
                src={firstImage}
                alt="Product Image 1"
                fill
                priority
                sizes="(max-width:768px) 100vw, 50vw"
                className="
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  hover:scale-[1.03]
                "
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}

          <div className="flex flex-col gap-3">
            {remainingImages.map((image, index) => (
              <div
                key={index}
                className="
                  group
                  relative
                  aspect-[0.78]
                  overflow-hidden
                  rounded-[22px]
                  bg-[#ECECE8]
                "
              >
                <Image
                  src={image}
                  alt={`Product ${index + 2}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-[1.03]
                  "
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= MOBILE ========================= */}



      <section className="block lg:hidden w-full overflow-x-hidden">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div
                className="
          relative
          w-full
          h-[70vh]
          overflow-hidden
        "
              >
                <Image
                  src={image}
                  alt={`Product ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Bottom Controls */}

        <div className="flex items-center justify-between px-4 py-4">

          {/* Dots */}

          <div className="flex items-center gap-2">
            {images.map((_, index) => (
              <span
                key={index}
                className={`
                  h-2 w-2 rounded-full transition-all duration-300
                  ${activeIndex === index
                    ? "w-6 bg-black"
                    : "bg-black/20"
                  }
                `}
              />
            ))}
          </div>

          {/* Counter */}

          <span className="text-xs tracking-wider text-black/60">
            {activeIndex + 1} / {images.length}
          </span>

        </div>

      </section>

    </>
  );
}