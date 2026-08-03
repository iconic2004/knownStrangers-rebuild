"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ExchangePolicyPage() {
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
            Exchange Policy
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
                1. No Returns
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Known Strangers does not accept returns for products that have
                been successfully delivered. Please review product details and
                size information carefully before placing your order.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                2. Exchange Eligibility
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Exchanges are available only for eligible products. The request
                must be made within 7 days of delivery and the item must be
                unused, unwashed, with original tags and packaging intact.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                3. Damaged or Incorrect Products
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                If you receive a damaged, defective or incorrect item, please
                contact us within 48 hours of delivery along with clear photos
                of the product and packaging for verification.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                4. Exchange Process
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                To request an exchange, please contact our support team through
                WhatsApp. Once your request is reviewed and approved, we will
                guide you through the next steps.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                5. Exchange Availability
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Exchanges are subject to product availability. If your requested
                size or item is unavailable, our team will assist you with the
                available alternatives.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                6. Shipping Charges
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Exchange shipping charges, if applicable, will be communicated
                during the exchange process.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                7. Contact for Exchange
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                For all exchange requests, please contact us through WhatsApp.
                Our support team will assist you as quickly as possible.
              </p>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-6
                  inline-flex
                  items-center
                  rounded-full
                  bg-black
                  px-6
                  py-3
                  text-[14px]
                  font-medium
                  text-white
                  transition-opacity
                  hover:opacity-90
                "
              >
                Contact on WhatsApp
              </a>

            </section>

          </div>

        </div>

      </section>
    </main>
  );
}