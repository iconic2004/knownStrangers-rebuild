"use client";

import { usePathname } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import NotificationContainer from "@/components/notification/NotificationContainer";
import SmoothScroll from "@/components/providers/SmoothScroll";

export default function AppShell({ children }) {
  const pathname = usePathname();

  // Hide Navbar & Footer on Auth pages
  const isAuthRoute = pathname?.startsWith("/auth");

  // Pages that need spacing below fixed navbar
  const needsTopSpacing =
    pathname?.startsWith("/account") ||
  pathname?.startsWith("/support") ||
  pathname?.startsWith("/wishlist");

  return (
    <>
     <SmoothScroll>
      <NotificationContainer />

      {!isAuthRoute && <Navbar />}

      <main
        className={`
          flex-1
          ${
            isAuthRoute
              ? "bg-[#EFEFEF]"
              : "bg-[#EFEFEF]"
          }
          ${
            !isAuthRoute && needsTopSpacing
              ? "sm:pt-20 md:pt-11 lg:pt-12"
              : ""
          }
        `}
      >
        {children}
      </main>

      {!isAuthRoute && <Footer />}
      </SmoothScroll>
    </>
  );
}