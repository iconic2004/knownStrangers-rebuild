import CartDesktop from "@/components/cart/CartDesktop";

export default function CartPage() {
  return (
    <>
      <div className="hidden lg:block">
        <CartDesktop />
      </div>

      <div className="block bg-[#ECECE8] px-5 py-16 text-center lg:hidden">
        <div className="mx-auto max-w-md rounded-[24px] border border-black/10 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-black/55">Cart</p>
          <h1 className="mt-3 text-2xl font-semibold">Mobile cart view coming soon</h1>
          <p className="mt-2 text-sm text-black/60">
            This route is currently built for the desktop reference layout.
          </p>
        </div>
      </div>
    </>
  );
}
