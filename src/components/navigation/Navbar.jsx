"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { usePathname } from "next/navigation";

import StoryButton from "@/components/story/StroryButton";
import StoryViewer from "@/components/story/StoryViewer";
import LiquidGlassButton from "@/components/ui/LiquidGlassButton";
import LiquidGlassCapsule from "@/components/ui/LiquidGlassCapsule";
import SearchOverlay from "@/components/search/SearchOverlay";
import CartMobile from "@/components/cart/CartMobile";

import {
  Search,
  User,
  Bookmark,
  ShoppingBag,
  Equal,
  X,
} from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [openCart, setOpenCart] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = window.localStorage.getItem("ks_auth");
      const parsed = stored ? JSON.parse(stored) : null;
      setIsLoggedIn(Boolean(parsed?.loggedIn));
    } catch {
      setIsLoggedIn(true);
    }
  }, []);

  const [heroVisible, setHeroVisible] = useState(true);
  const [mobileNavVisible, setMobileNavVisible] = useState(true);

  const hideTimer = useRef(null);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);





  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    // Sirf desktop home page par scroll animation
    if (!isHome || window.innerWidth < 1024) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (window.innerWidth >= 1024) return;

    // Home page
    if (isHome) {
      const hero = document.getElementById("hero");

      if (!hero) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setHeroVisible(entry.isIntersecting);

          if (entry.isIntersecting) {
            setMobileNavVisible(true);
          } else {
            setMobileNavVisible(false);
          }
        },
        {
          rootMargin: "-80px 0px 0px 0px",
          threshold: 0,
        }
      );

      observer.observe(hero);

      return () => observer.disconnect();
    }

    // All other pages
    setHeroVisible(false);
    setMobileNavVisible(true);
  }, [isHome]);

  useEffect(() => {
    if (window.innerWidth >= 1024) return;

    const showNavbar = () => {
      if (heroVisible) return;

      setMobileNavVisible(true);

      clearTimeout(hideTimer.current);

      hideTimer.current = setTimeout(() => {
        setMobileNavVisible(false);
      }, 2000);
    };

    window.addEventListener("touchstart", showNavbar);
    window.addEventListener("touchmove", showNavbar);
    window.addEventListener("scroll", showNavbar);

    return () => {
      window.removeEventListener("touchstart", showNavbar);
      window.removeEventListener("touchmove", showNavbar);
      window.removeEventListener("scroll", showNavbar);

      clearTimeout(hideTimer.current);
    };
  }, [heroVisible]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-[55] w-full transition-all duration-500 ${isHome
          ? scrolled
            ? "lg:bg-white lg:border-b lg:border-gray-200 bg-transparent"
            : "bg-transparent"
          : "lg:bg-white lg:border-b lg:border-gray-200 bg-transparent"
          }`}
      >
        <div className="relative h-[72px]">


          {/* ================= MOBILE NAVBAR ================= */}

          <div
            className={`lg:hidden h-full px-4 flex items-center transition-all duration-500 ${mobileNavVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-3 pointer-events-none"
              }`}
          >

            <div className="w-full flex items-center justify-between">

              {/* LEFT CAPSULE */}

              <LiquidGlassCapsule className="h-12 px-0.5 flex items-center">

                <LiquidGlassButton
                  onClick={() => setMenuOpen(!menuOpen)}
                  isOpen={menuOpen}
                />

                <Link
                  href="/"
                  className="flex h-full items-center"
                >
                  <Image
                    src="/images/Black-logo.svg"
                    alt="Known Strangers"
                    width={102}
                    height={18}
                    priority
                    style={{ width: "102px", height: "auto" }}
                  />
                </Link>

              </LiquidGlassCapsule>

              {/* RIGHT SIDE */}

              <div className="relative flex items-center">

                {/* RIGHT CAPSULE */}

                <LiquidGlassCapsule className="h-12 pl-2 pr-2">

                  <div className="flex items-center gap-2">

                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        setSearchOpen(true);
                      }}
                      className="flex items-center justify-center"
                    >
                      <Search size={19} strokeWidth={1.7} />
                    </button>

                    <Link href="/wishlist">
                      <Bookmark
                        size={19}
                        strokeWidth={1.7}
                        className="cursor-pointer transition-opacity hover:opacity-60"
                      />
                    </Link>

                    {isLoggedIn ? (
                      <button
                        onClick={() => {
                          if (window.innerWidth < 1024) {
                            setOpenCart(true);
                          } else {
                            window.location.href = "/cart";
                          }
                        }}
                        className="flex items-center justify-center"
                      >
                        <ShoppingBag size={19} strokeWidth={1.7} />
                      </button>
                    ) : (
                      <Link href="/auth">
                        <User size={19} strokeWidth={1.7} />
                      </Link>
                    )}

                  </div>

                </LiquidGlassCapsule>

                {/* STORY */}

                <div
                  className="
                            absolute
                            left-0
                            top-1/2
                           -translate-x-[113%]
                            -translate-y-1/2
                            z-30  
                          "
                >
                  <StoryButton
                    onClick={() => setStoryOpen(true)}
                  />
                </div>

              </div>

            </div>

          </div>

          <div className="relative mx-auto hidden lg:flex h-full max-w-full items-center justify-between px-10 xl:flex xl:px-16">

            {/* LEFT */}
            <nav className="hidden w-[360px] items-center gap-10 pl-8 text-sm font-medium lg:flex">
              <Link href="#">New in</Link>
              <Link href="#">Collections</Link>
            </nav>

            {/* CENTER */}
            <Link
              href="/"
              className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <Image
                src="/images/Black-logo.svg"
                alt="Known Strangers"
                width={220}
                height={40}
                priority
              />
            </Link>

            {/* RIGHT (desktop only) */}
            <div className="hidden lg:flex w-[360px] items-center justify-end gap-7 pr-8">

              {/* KS Pulse */}
              <StoryButton onClick={() => setStoryOpen(true)} />

              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center justify-center"
              >
                <Search size={22} strokeWidth={1.6} />
              </button>
              <User size={22} strokeWidth={1.6} />
              <Bookmark size={22} strokeWidth={1.6} />
              <ShoppingBag size={22} strokeWidth={1.6} />

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="flex h-8 w-12 items-center justify-center rounded-full bg-gray-200"
              >
                {menuOpen ? (
                  <X size={20} strokeWidth={1.6} />
                ) : (
                  <Equal size={24} strokeWidth={1.6} />
                )}
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* ================= SHARED DROP-DOWN MENU (Desktop Mega / Mobile Fullscreen) ================= */}
      <div
        className={`fixed
                    z-50
                    bg-[#ECECE8]
                    transition-all
                    duration-500
                    overflow-hidden

                    inset-0

                    lg:top-[72px]
                    lg:left-0
                    lg:right-0
                    lg:inset-auto
                    lg:h-[250px]
                    lg:rounded-b-[20px]
                    lg:shadow-lg ${menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
          }`}
        aria-hidden={!menuOpen}
      >
        {/* Panel inner container */}
        <div className="w-full">
          {/* Top row inside panel: close + logo (keeps attached to navbar) */}
          <div className="h-[72px]" />

          {/* Content: desktop mega and mobile list share same data but different layout */}
          <div className="w-full">
            {/* Desktop Mega Menu */}
            <div className={`hidden lg:block px-8 py-6`}>
              <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-4 gap-8">
                  {[
                    ['New Arrivals', 'Winter Collection', 'Basics', 'Iconics'],
                    ['Top', 'Bottom', 'Accessories', 'Shop by Color'],
                    ['Footwear', 'Bags', 'Jewelry', 'Eyewear'],
                    ['Support', 'Gift Cards', 'Stores', 'Size Guide']
                  ].map((col, ci) => (
                    <div key={ci}>
                      <ul className="space-y-3 text-[15px] text-neutral-800">
                        {col.map((item, i) => (
                          <li key={i} className="hover:underline cursor-pointer">{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Fullscreen Menu */}
            <div className={`block lg:hidden px-5 pt-6 pb-2`}>
              <div className="flex flex-col">
                {['New Arrivals', 'Winter Collection', 'Basics', 'Iconics', 'Top', 'Bottom', 'Accessories', 'Shop by Color', 'My account', 'Support'].map((item, idx) => (
                  <a key={item} href="#" onClick={() => setMenuOpen(false)} className={`block text-[15px] tracking-wide text-black transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} style={{ transitionDelay: `${idx * 40}ms` }}>
                    {item}
                  </a>
                ))}

              </div>
              <div className="absolute bottom-15 left-5 right-5 flex flex-col gap-1">
                {['Instagram', 'About us', 'Contact'].map((item, idx) => (
                  <a
                    key={item}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className={`block text-[11px]  tracking-tight text-black/60 transition-all duration-300 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                      }`}
                    style={{ transitionDelay: `${(idx + 10) * 40}ms` }}
                  >
                    {item}
                  </a>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <CartMobile
        open={openCart}
        onClose={() => setOpenCart(false)}
      />

      {/* KS Pulse Viewer */}
      <StoryViewer
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
      />
    </>
  );
}