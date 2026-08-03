"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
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
            Terms & Conditions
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
                1. Acceptance of Terms
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                By accessing or using the Known Strangers website, you agree to
                comply with these Terms & Conditions. If you do not agree with
                any part of these terms, please discontinue using the website.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                2. Products
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                We strive to display products, colors and descriptions as
                accurately as possible. Minor differences may occur depending on
                your device or display settings.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                3. Pricing
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                All prices are listed in Indian Rupees (INR). Prices may change
                without prior notice. Applicable taxes and shipping charges are
                calculated during checkout.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                4. Orders
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                We reserve the right to accept, reject or cancel any order due
                to stock availability, payment verification or other operational
                reasons.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                5. Intellectual Property
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                All logos, graphics, photographs, designs, text and branding on
                this website are the intellectual property of Known Strangers
                and may not be copied, reproduced or distributed without written
                permission.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                6. User Responsibilities
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Users must provide accurate information while placing orders and
                must not misuse the website, attempt unauthorized access or
                engage in fraudulent activities.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                7. Limitation of Liability
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Known Strangers shall not be liable for indirect, incidental or
                consequential damages arising from the use of this website or
                purchase of our products.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                8. Changes to Terms
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                We reserve the right to update or modify these Terms &
                Conditions at any time. Changes become effective immediately
                upon publication on this page.
              </p>

            </section>

            <section>

              <h2 className="text-[22px] font-semibold">
                9. Contact
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                If you have any questions regarding these Terms & Conditions,
                please contact our support team.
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