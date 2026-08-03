"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./LiquidGlass.css";

export default function LiquidGlassCapsule({
  children,
  className = "",
}) {
  const capsuleRef = useRef(null);

  useEffect(() => {
    const capsule = capsuleRef.current;

    if (!capsule) {
      return undefined;
    }

    const glow = capsule.querySelector(".lg-glow");
    const highlight = capsule.querySelector(".lg-highlight");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        capsule,
        { y: 0 },
        {
          y: -1.5,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        },
      );

      gsap.to(glow, {
        scale: 1.08,
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(highlight, {
        xPercent: 4,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, capsule);

    const handleMove = (event) => {
      const rect = capsule.getBoundingClientRect();
      const pointerX = ((event.clientX - rect.left) / rect.width) * 100;
      const pointerY = ((event.clientY - rect.top) / rect.height) * 100;

      capsule.style.setProperty("--pointer-x", `${pointerX}%`);
      capsule.style.setProperty("--pointer-y", `${pointerY}%`);

      const rotateX = gsap.utils.mapRange(0, rect.height, 3, -3, event.clientY - rect.top);
      const rotateY = gsap.utils.mapRange(0, rect.width, -3, 3, event.clientX - rect.left);

      gsap.to(capsule, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 700,
        overwrite: true,
      });

      gsap.to(glow, {
        x: (pointerX - 50) * 0.06,
        y: (pointerY - 50) * 0.06,
        duration: 0.24,
        ease: "power2.out",
        overwrite: true,
      });

      gsap.to(highlight, {
        x: (pointerX - 50) * 0.02,
        y: (pointerY - 50) * 0.02,
        duration: 0.24,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const handleLeave = () => {
      capsule.style.setProperty("--pointer-x", "50%");
      capsule.style.setProperty("--pointer-y", "50%");

      gsap.to(capsule, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true,
      });

      gsap.to(glow, {
        x: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
        overwrite: true,
      });

      gsap.to(highlight, {
        x: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
        overwrite: true,
      });
    };

    capsule.addEventListener("pointermove", handleMove);
    capsule.addEventListener("pointerleave", handleLeave);

    return () => {
      ctx.revert();
      capsule.removeEventListener("pointermove", handleMove);
      capsule.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={capsuleRef}
      className={`liquid-glass-capsule ${className}`}
      style={{
        backdropFilter: "blur(90px) saturate(320%)",
        WebkitBackdropFilter: "blur(90px) saturate(320%)",
      }}
    >
      <span className="lg-highlight" />
      <span className="lg-glow" />

      <div className="lg-content">{children}</div>
    </div>
  );
}