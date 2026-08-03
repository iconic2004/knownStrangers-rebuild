import WishlistDesktop from "@/components/wishlist/WishlistDesktop";
import WishlistMobile from "@/components/wishlist/WishlistMobile";

export default function WishlistPage() {
  const isLoggedIn = true;
  const wishlist = [];

  return (
    <>
      <div className="hidden lg:block">
        <WishlistDesktop
          isLoggedIn={isLoggedIn}
          wishlist={wishlist}
        />
      </div>

      <div className="block lg:hidden">
        <WishlistMobile
          isLoggedIn={isLoggedIn}
          wishlist={wishlist}
        />
      </div>
    </>
  );
}