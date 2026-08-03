"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Plus } from "lucide-react";
import "./LiquidGlass.css";

export default function LiquidGlassButton({
  onClick,
  isOpen = false,
  icon = <Plus size={20} strokeWidth={2.4} />,
}) {
  const buttonRef = useRef(null);
  const iconWrapRef = useRef(null);

  useEffect(() => {
  if (!iconWrapRef.current) return;

  gsap.to(iconWrapRef.current, {
    rotation: isOpen ? 45 : 0,
    duration: 0.35,
    ease: "power2.out",
  });
}, [isOpen]);

  useEffect(() => {
    const button = buttonRef.current;

    if (!button) {
      return undefined;
    }


    const glow = button.querySelector(".lg-glow");
    const highlight = button.querySelector(".lg-highlight");
    const iconWrap = button.querySelector(".lg-icon");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        button,
        { y: 0 },
        {
          y: -1.5,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center center",
        },
      );

      gsap.to(glow, {
        scale: 1.08,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(highlight, {
        xPercent: 6,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, button);

    const handleMove = (event) => {
      const rect = button.getBoundingClientRect();
      const pointerX = ((event.clientX - rect.left) / rect.width) * 100;
      const pointerY = ((event.clientY - rect.top) / rect.height) * 100;

      button.style.setProperty("--pointer-x", `${pointerX}%`);
      button.style.setProperty("--pointer-y", `${pointerY}%`);

      const rotateX = gsap.utils.mapRange(0, rect.height, 5, -5, event.clientY - rect.top);
      const rotateY = gsap.utils.mapRange(0, rect.width, -5, 5, event.clientX - rect.left);

      gsap.to(button, {
        rotateX,
        rotateY,
        duration: 0.45,
        ease: "power2.out",
        transformPerspective: 700,
        overwrite: true,
      });

      gsap.to(glow, {
        x: (pointerX - 50) * 0.07,
        y: (pointerY - 50) * 0.07,
        duration: 0.24,
        ease: "power2.out",
        overwrite: true,
      });

      gsap.to(highlight, {
        x: (pointerX - 50) * 0.03,
        y: (pointerY - 50) * 0.03,
        duration: 0.24,
        ease: "power2.out",
        overwrite: true,
      });

      gsap.to(iconWrap, {
        scale: 1.05,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const handleLeave = () => {
      button.style.setProperty("--pointer-x", "50%");
      button.style.setProperty("--pointer-y", "50%");

      gsap.to(button, {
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

      gsap.to(iconWrap, {
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true,
      });
    };

    button.addEventListener("pointermove", handleMove);
    button.addEventListener("pointerleave", handleLeave);

    return () => {
      ctx.revert();
      button.removeEventListener("pointermove", handleMove);
      button.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      aria-label="Menu"
      onClick={onClick}
      className={`liquid-glass-btn ${isOpen ? "open" : ""}`}
      style={{
        backdropFilter: "blur(26px) saturate(180%)",
        WebkitBackdropFilter: "blur(26px) saturate(180%)",
      }}
    >
      <span className="lg-highlight" />
      <span className="lg-glow" />
      <span
        ref={iconWrapRef}
        className="lg-icon"
      >
        {icon}
      </span>
    </button>
  );
}
