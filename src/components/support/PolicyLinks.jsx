"use client";

import Link from "next/link";
import {
  ChevronRight,
  FileText,
  ShieldCheck,
  Truck,
  RefreshCcw,
} from "lucide-react";

const policies = [
  {
    title: "Terms & Conditions",
    description:
      "Read the terms that govern purchases and use of our website.",
    href: "/terms",
    icon: FileText,
  },
  {
    title: "Privacy Policy",
    description:
      "Learn how we collect, use and protect your personal data.",
    href: "/privacy-policy",
    icon: ShieldCheck,
  },
  {
    title: "Shipping Policy",
    description:
      "Delivery timelines, shipping charges and dispatch information.",
    href: "/shipping-policy",
    icon: Truck,
  },
  {
    title: "Exchange Policy",
    description:
      "Know our exchange process, eligibility and important guidelines.",
    href: "/exchange-policy",
    icon: RefreshCcw,
  },
];

export default function PolicyLinks() {
  return (
    <section
      className="
        rounded-[28px]
        bg-white
        p-6
        shadow-[0_10px_35px_rgba(0,0,0,.04)]
      "
    >
      <h2 className="text-[20px] font-semibold tracking-tight">
        Policies
      </h2>

      <div className="mt-6 space-y-3">
        {policies.map((policy) => {
          const Icon = policy.icon;

          return (
            <Link
              key={policy.title}
              href={policy.href}
              className="
                group
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-black/5
                bg-[#FAFAFA]
                px-5
                py-4
                transition-all
                duration-300
                hover:bg-white
                hover:shadow-[0_8px_20px_rgba(0,0,0,.05)]
              "
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="text-[14px] font-medium">
                    {policy.title}
                  </h3>

                  <p className="mt-1 text-[12px] text-black/50">
                    {policy.description}
                  </p>
                </div>
              </div>

              <ChevronRight
                size={18}
                className="
                  text-black/35
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}