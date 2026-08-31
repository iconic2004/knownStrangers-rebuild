import Link from "next/link";
import { ArrowLeft, CreditCard } from "lucide-react";

export const metadata = {
  title: "Payment Methods | Known Strangers",
};

export default function PaymentsPage() {
  return (
    <main className="min-h-screen bg-[#ECECE8]">

      <section className="mx-auto w-full max-w-[760px] px-5 py-10">

        {/* Back */}

        <Link
          href="/account"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-black/65 hover:opacity-60"
        >
          <ArrowLeft size={18} />
          Back
        </Link>

        {/* Header */}

        <div className="mt-7">

          <h1 className="text-[30px] font-semibold tracking-tight">
            Payment Methods
          </h1>

          <p className="mt-2 text-[13px] text-black/55">
            Manage your saved payment methods.
          </p>

        </div>

        {/* Content */}

        <div className="mt-10 flex flex-col items-center rounded-2xl bg-white/60 px-6 py-14 text-center">

          <CreditCard size={30} className="text-black/35" />

          <p className="mt-4 text-[15px] font-medium">
            No payment methods yet
          </p>

          <p className="mt-2 text-[13px] text-black/55">
            Saved cards and UPI options will appear here.
          </p>

        </div>

      </section>

    </main>
  );
}
