"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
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
                1. Information We Collect
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                When you browse or shop with Known Strangers, we may collect
                information such as your name, email address, phone number,
                shipping address, billing address and order details.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                2. How We Use Your Information
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                We use your information to process orders, deliver products,
                provide customer support, improve our website and communicate
                important updates related to your purchases.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                3. Payments
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Payment information is securely processed through trusted
                payment providers. Known Strangers does not store your complete
                debit or credit card information on our servers.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                4. Cookies
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                Cookies help us remember your preferences, improve website
                performance and provide a better shopping experience.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                5. Sharing Information
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                We do not sell your personal information. Information is shared
                only with trusted partners required to process payments,
                deliveries and essential website services.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                6. Data Security
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                We take reasonable technical and organizational measures to
                protect your personal information against unauthorized access,
                misuse or disclosure.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                7. Your Rights
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                You may request access, correction or deletion of your personal
                information by contacting our support team.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold">
                8. Contact Us
              </h2>

              <p className="mt-4 text-[15px] leading-8 text-black/65">
                For any privacy-related questions, please contact us through the
                Support page or email us at:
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