"use client";

import Image from "next/image";
import Link from "next/link";

const footerData = [
  {
    title: "Connect with us",
    links: [
      { name: "Instagram", href: "https://www.instagram.com/knownstrangers.in" },
      { name: "WhatsApp", href: "https://wa.me/919876543210x" },
      { name: "Email", href: "mailto:knownstrangers26@gmail.com" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Shipping Policy", href: "/shipping-policy" },
      { name: "Returns & Exchanges", href: "/return-policy" },
      { name: "Track Order", href: "/track-order" },
      { name: "FAQs", href: "/faq" },
      { name: "Terms", href: "/terms" },
    ],
  },
  {
    title: "Known Strangers",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/support" },
      { name: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#ECECE8] flex justify-center pt-15 ">

      <div className="mx-auto w-[92%]  max-w-[1480px] overflow-hidden rounded-t-[25px] bg-white">

        <div className=" px-8 py-10 md:px-10 lg:px-20">

          <div className="grid gap-14 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">

            {/* Left Columns */}

            {footerData.map((section) => (
              <div key={section.title}>

                <h3 className="mb-4 text-[13px] font-semibold tracking-[-0.03em]">
                  {section.title}
                </h3>

                <ul className="space-y-1">

                  {section.links.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-[11px] text-black/40 transition hover:text-black"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}

                </ul>

              </div>
            ))}

            {/* Right */}

            <div className="flex flex-col items-center justify-center">



              {/* Logo */}

              <Image
                src="/images/Black-logo-png.png"
                alt="Packaging"
                width={180}
                height={220}
                className=" h-auto w-[180px] transition duration-500 hover:-translate-y-2"
              />

            </div>

          </div>



          {/* Bottom */}

          <div className="flex flex-col md:mt-4 items-center justify-between gap-5 text-[13px] text-neutral-500 md:flex-row">

            <p>
              © {new Date().getFullYear()} Known Strangers. All Rights Reserved.
            </p>

            <div className="flex gap-8">

              <Link href="/privacy-policy" className="hover:text-black">
                Here every piece made by love for loved once.
              </Link>


            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}