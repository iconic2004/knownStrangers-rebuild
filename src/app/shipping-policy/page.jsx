"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ShippingPolicyPage() {
  const updated = "30 July 2026";

  return (
    <main className="min-h-screen bg-[#ECECE8]">
      <section className="mx-auto w-full max-w-[900px] px-5 py-8 md:py-10">

        {/* Back */}

        <Link
          href="/support"
          className="
            inline-flex
            items-center
            gap-2
            text-[13px]
            font-medium
            text-black/60
            transition-opacity
            hover:opacity-60
          "
        >
          <ArrowLeft size={18} />
          Back to Support
        </Link>

        {/* Header */}

        <div className="mt-8">

          <p className="text-[12px] uppercase tracking-[0.22em] text-black/45">
            Legal
          </p>

          <h1 className="mt-2 text-[38px] font-semibold tracking-tight">
            Shipping Policy
          </h1>

          <p className="mt-3 text-[14px] text-black/55">
            Last Updated: {updated}
          </p>

        </div>

        {/* Content */}

        <div className="mt-10 rounded-[28px] bg-white p-7 shadow-[0_10px_35px_rgba(0,0,0,0.04)]">

          <div className="space-y-10">

            <section>

              <h2 className="text-[22px] font-semibold">
                1. Order Processing
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                All orders are processed within 24–48 business hours after
                successful payment confirmation. Orders placed on weekends or
                public holidays are processed on the next working day.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                2. Shipping Coverage
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Known Strangers currently ships across India. We are working
                towards expanding our delivery network in the future.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                3. Delivery Time
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Estimated delivery time is generally between 3–7 business days,
                depending on your city, courier service availability and
                unforeseen circumstances.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                4. Shipping Charges
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Shipping charges, if applicable, are displayed during checkout
                before payment. Promotional offers with free shipping may be
                available from time to time.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                5. Order Tracking
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Once your order has been shipped, you will receive tracking
                details via email, SMS or WhatsApp (where applicable). You can
                also track your shipment from your Orders page.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                6. Delayed Deliveries
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Delivery timelines may be affected by weather conditions,
                festivals, courier delays, natural disasters or other events
                beyond our control. We appreciate your patience in such cases.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                7. Incorrect Address
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Customers are responsible for providing an accurate shipping
                address. Known Strangers is not responsible for delays or failed
                deliveries caused by incorrect or incomplete address details.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                8. Contact
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                If you have any questions regarding shipping or delivery,
                please contact our support team through the Support page.
              </p>

              <p className="mt-3 font-medium">
                knownstranger26@gmail.com
              </p>

            </section>

          </div>

        </div>

      </section>
    </main>
  );
}