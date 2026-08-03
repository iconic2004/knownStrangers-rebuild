"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, Plus } from "lucide-react";
import useNotificationStore from "@/components/notification/notificationStore";

export default function ProductCard({
  id,
  name,
  price,
  image,
  href = "#",
  stock,
  isNew = false,
  featured = false,
}) {
  const { showNotification } = useNotificationStore();
  const normalizedStock =
    typeof stock === "number" || typeof stock === "string"
      ? Number(stock)
      : undefined;
  const isSoldOut =
    typeof normalizedStock === "number" &&
    !Number.isNaN(normalizedStock) &&
    normalizedStock <= 0;

  const handleAddToCart = (e) => {
  e.preventDefault();
  e.stopPropagation(); // ⭐

  if (isSoldOut) return;

  showNotification({
    type: "cart",
    title: name,
    price: `INR ${price}`,
    image,
  });
};

  const handleWishlist = (e) => {
  e.preventDefault();
  e.stopPropagation(); // ⭐ Ye add kar

  showNotification({
    type: "wishlist",
    title: name,
    price: `INR ${price}`,
    image,
  });
};

  return (
    <Link
      href={href}
      className="group block w-full"
    >
      <article className="w-full">

        {/* Product Image */}

        <div className="relative w-full aspect-[0.72] overflow-hidden rounded-xl bg-[#E6E6E6]">

          <Image
            src={image}
            alt={name}
            fill
            priority={false}
            sizes="(max-width:640px) 50vw,
                   (max-width:1024px) 33vw,
                   25vw"
            className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
              isSoldOut ? "opacity-50" : "opacity-100"
            }`}
          />

          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/5" />

          <button
  type="button"
  onClick={handleWishlist}
  className="
    absolute
    top-4
    right-4
    z-20
    flex
    h-9
    w-9
    items-center
    justify-center
  "
>
  <Bookmark size={17} strokeWidth={1.8} />
</button>

          <div className="absolute top-4 left-4 flex flex-col gap-2">

            {isSoldOut && (
              <span className="rounded-full bg-black px-3 py-1 text-[10px] font-semibold uppercase text-white">
                SOLD OUT
              </span>
            )}

          </div>

        </div>

        {/* Product Info */}

        <div className="mt-2 flex items-start justify-between gap-3">

          <div className="min-w-0 flex-1">

            <h3 className="truncate text-[14px] font-semibold tracking-tight text-black">
              {name}
            </h3>

            <p className="mt-1 text-[13px] text-neutral-500">
              INR {price}
            </p>

          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isSoldOut}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-90"
          >
            <Plus size={18} strokeWidth={1.8} />
          </button>

        </div>

      </article>
    </Link>
  );
}