"use client";

import { MessageCircle } from "lucide-react";

export default function ExchangeCard() {
    const whatsappNumber = "919876543210"; // Replace with your number

    return (
        <section
            className="
        rounded-[28px]

        bg-white

        p-6

        shadow-[0_10px_35px_rgba(0,0,0,.04)]
      "
        >
            {/* Heading */}

            <h2
                className="
          text-[20px]
          font-semibold

          tracking-tight
        "
            >
                Exchange Policy
            </h2>

            {/* Description */}

            <div
                className="
          mt-5

          space-y-4

          text-[14px]
          leading-7

          text-black/60
        "
            >
                <p>
                    We currently <strong className="text-black">do not offer returns.</strong>
                </p>

                <p>
                    If you've received the wrong size, a damaged product,
                    or an incorrect item, we're happy to help you with an
                    exchange.
                </p>

                <p>
                    Please contact us within
                    <strong className="text-black"> 7 days </strong>
                    of delivery along with your
                    <strong className="text-black"> Order ID </strong>
                    and clear images of the product.
                </p>

                <p>
                    Our support team will verify your request and guide
                    you through the exchange process.
                </p>
            </div>

            {/* CTA */}

            <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                    mt-8
                    inline-flex
                    items-center
                    gap-3
                    rounded-[28px]
                    border
                    border-black/30
                    px-6
                    py-3.5  
                    text-[14px]
                    font-medium
                    text-green-600
                "
            >
                <MessageCircle className="text-green-500" size={18} />

                Chat on WhatsApp
            </a>
        </section>
    );
}