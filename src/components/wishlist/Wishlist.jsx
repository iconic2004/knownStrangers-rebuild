"use client";

import { useEffect, useState } from "react";

import WishlistDesktop from "./WishlistDesktop";
import WishlistMobile from "./WishlistMobile";

export default function Wishlist({
  isLoggedIn = true,
  wishlist = [],
}) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  if (isDesktop) {
    return (
      <WishlistDesktop
        isLoggedIn={isLoggedIn}
        wishlist={wishlist}
      />
    );
  }

  return (
    <WishlistMobile
      isLoggedIn={isLoggedIn}
      wishlist={wishlist}
    />
  );
}