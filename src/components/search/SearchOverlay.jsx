"use client";

import { useEffect, useMemo, useState } from "react";

import searchData from "./SearchData";
import SearchDesktop from "./SearchDesktop";
import SearchMobile from "./SearchMobile";

export default function SearchOverlay({
    open,
    onClose,
}) {
    const [query, setQuery] = useState("");

    /* Lock Body */

    useEffect(() => {
  if (open) {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }

  return () => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  };
}, [open]);

    /* ESC Close */

    useEffect(() => {
        if (!open) return;

        const handleKey = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKey);

        return () => {
            window.removeEventListener("keydown", handleKey);
        };
    }, [open, onClose]);

    /* Reset Search */

    useEffect(() => {
        if (!open) {
            setQuery("");
        }
    }, [open]);

    /* Filtering */

    const filteredProducts = useMemo(() => {
        if (!query.trim()) {
            return searchData.products;
        }

        const search = query.toLowerCase();

        return searchData.products.filter((product) => {
            return (
                product.name.toLowerCase().includes(search) ||
                product.category.toLowerCase().includes(search)
            );
        });
    }, [query]);

    if (!open) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                onClick={onClose}
                className="fixed inset-0 top-[72px] z-[70] bg-black/40"
            />

            {/* Desktop Search */}
            <div
                className="
        fixed
        top-[52px]
        left-0
        right-0
        z-[72]
        hidden
        lg:block
      "
            >
                <div className="fixed
    top-[72px]
    left-0
    right-0
    z-[71]
    hidden
    lg:block
    bg-[#f5f5f5]
    rounded-b-[32px]
    shadow-2xl ">
                    <SearchDesktop
                        query={query}
                        setQuery={setQuery}
                        filteredProducts={filteredProducts}
                        searchData={searchData}
                        onClose={onClose}
                    />
                </div>
            </div>

            {/* Mobile Search */}
            <div className="lg:hidden">
                <SearchMobile
                    query={query}
                    setQuery={setQuery}
                    filteredProducts={filteredProducts}
                    searchData={searchData}
                    onClose={onClose}
                />
            </div>
        </>
    );
}