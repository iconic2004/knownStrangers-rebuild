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
          className="inline-flex items-center gap-2 text-[13px] font-medium text-black/60 hover:opacity-60 transition-opacity"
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

        <div className="mt-10 rounded-[28px] bg-white p-7 shadow-[0_10px_35px_rgba(0,0,0,.04)]">

          <div className="space-y-10">

            <section>
              <h2 className="text-[22px] font-semibold">
                1. No Returns
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Known Strangers does not offer returns once an order has been
                delivered. Please review the product description and size guide
                carefully before placing your order.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                2. Exchange Eligibility
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Exchanges are accepted within 7 days of delivery for eligible
                products. Items must be unused, unwashed, undamaged and
                returned with their original tags and packaging.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                3. Damaged or Wrong Item
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                If you receive a damaged, defective or incorrect item, please
                contact our support team within 48 hours of delivery with clear
                photos of the product and packaging.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                4. Exchange Process
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                To request an exchange, contact us through WhatsApp or email.
                Once your request is approved, our team will guide you through
                the exchange process.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                5. Product Availability
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Exchanges are subject to stock availability. If your requested
                size or product is unavailable, we'll help you choose an
                alternative.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                6. Shipping Charges
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Exchange shipping charges, if applicable, will be communicated
                before processing your request.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                7. Contact
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                For exchange requests or questions, please contact our support
                team.
              </p>

              <p className="mt-3 font-medium">
                knownstrangers26@gmail.com
              </p>
            </section>

          </div>

        </div>

      </section>
    </main>
  );
}