"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import ExchangeCard from "./ExchangeCard";
import SupportSection from "./SupportSection";
import FAQAccordion from "./FAQAccordion";
import PolicyLinks from "./PolicyLinks";
import ContactCard from "./ContactCard";

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#ECECE8]">

      <section className="mx-auto w-full max-w-[760px] px-5 pt-[90px] pb-10">

        {/* Back */}

        <Link
          href="/"
          className="
            inline-flex
            items-center
            gap-2

            text-[13px]
            font-medium

            text-black/60

            transition-opacity
            duration-300

            hover:opacity-60
          "
        >
          <ArrowLeft size={18} />

          Back
        </Link>

        {/* Header */}

        <div className="mt-8">

          <h1
            className="
              text-[34px]
              font-semibold

              tracking-tight
            "
          >
            Support
          </h1>

          <p
            className="
              mt-3

              max-w-[520px]

              text-[14px]
              leading-7

              text-black/55
            "
          >
            Need help with your order, shipping, exchanges or
            anything else? We've gathered everything you need
            in one place.
          </p>

        </div>

        {/* Shipping */}

        <div className="mt-10">

          <SupportSection
            title="Shipping"
            description="
              We currently deliver across India.
              Most orders are dispatched within 24–48 hours
              and delivered within 3–7 business days depending
              on your location.
            "
          />

        </div>

        {/* Exchange */}

        <div className="mt-6">

          <ExchangeCard />

        </div>

        {/* Policies */}

        <div className="mt-6">

          <PolicyLinks />

        </div>

        {/* FAQ */}

        <div className="mt-6">

          <FAQAccordion />

        </div>

        {/* Contact */}

        <div className="mt-6 mb-20">

          <ContactCard />

        </div>

      </section>

    </main>
  );
}