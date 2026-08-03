"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does shipping take?",
    answer:
      "Orders are usually dispatched within 24–48 hours. Delivery typically takes 3–7 business days depending on your location.",
  },
  {
    question: "Can I return my order?",
    answer:
      "No. We currently do not offer returns. However, if you've received the wrong size, a damaged product, or an incorrect item, we'll gladly assist you with an exchange.",
  },
  {
    question: "How do I request an exchange?",
    answer:
      "Simply contact us on WhatsApp within 7 days of delivery with your Order ID and clear images of the product. Our team will guide you through the process.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you'll receive tracking details via SMS and email. You can also track it from your Orders page.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "We accept UPI, Credit Cards, Debit Cards, Net Banking and other secure online payment methods.",
  },
  {
    question: "How can I contact Known Strangers?",
    answer:
      "The fastest way is through WhatsApp. You can also reach us via email for any support or business enquiries.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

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
        Frequently Asked Questions
      </h2>

      <div className="mt-6 divide-y divide-black/5">

        {faqs.map((faq, index) => {
          const open = openIndex === index;

          return (
            <div key={faq.question}>

              <button
                type="button"
                onClick={() =>
                  setOpenIndex(
                    open ? -1 : index
                  )
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between

                  py-5

                  text-left
                "
              >
                <span
                  className="
                    text-[15px]
                    font-medium
                  "
                >
                  {faq.question}
                </span>

                <ChevronDown
                  size={20}
                  className={`
                    transition-transform
                    duration-300

                    ${
                      open
                        ? "rotate-180"
                        : ""
                    }
                  `}
                />
              </button>

              <div
                className={`
                  overflow-hidden
                  transition-all
                  duration-300

                  ${
                    open
                      ? "max-h-40 pb-5"
                      : "max-h-0"
                  }
                `}
              >
                <p
                  className="
                    text-[14px]
                    leading-7

                    text-black/55
                  "
                >
                  {faq.answer}
                </p>
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}