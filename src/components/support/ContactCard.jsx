"use client";

import {
    Mail,
    Phone,
    MessageCircle,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa6";

export default function ContactCard() {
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
                Still Need Help?
            </h2>

            <p
                className="
          mt-3

          text-[14px]
          leading-7

          text-black/55
        "
            >
                If you couldn't find the answer you're looking for,
                our team is always happy to help.
            </p>

            {/* Contact Options */}

            <div className="mt-8 space-y-3">

                {/* WhatsApp */}

                <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
            group

            flex
            items-center
            gap-4

            rounded-2xl

            border
            border-black/5

            bg-[#FAFAFA]

            p-4

            transition-all
            duration-300

            hover:bg-white
            hover:shadow-[0_8px_20px_rgba(0,0,0,.05)]
          "
                >
                    <div
                        className="
              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-full

              bg-white
            "
                    >
                        <MessageCircle
                            size={20}
                            strokeWidth={1.8}
                        />
                    </div>

                    <div>
                        <h3 className="text-[14px] font-medium">
                            WhatsApp
                        </h3>

                        <p className="mt-1 text-[12px] text-black/50">
                            Chat with our support team
                        </p>
                    </div>
                </a>

                {/* Email */}

                <a
                    href="mailto:knownstranger26@gmail.com"
                    className="
            group

            flex
            items-center
            gap-4

            rounded-2xl

            border
            border-black/5

            bg-[#FAFAFA]

            p-4

            transition-all
            duration-300

            hover:bg-white
            hover:shadow-[0_8px_20px_rgba(0,0,0,.05)]
          "
                >
                    <div
                        className="
              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-full

              bg-white
            "
                    >
                        <Mail
                            size={20}
                            strokeWidth={1.8}
                        />
                    </div>

                    <div>
                        <h3 className="text-[14px] font-medium">
                            Email
                        </h3>

                        <p className="mt-1 text-[12px] text-black/50">
                            knownstranger26@gmail.com
                        </p>
                    </div>
                </a>

                {/* Phone */}

                <a
                    href="tel:+919876543210"
                    className="
            group

            flex
            items-center
            gap-4

            rounded-2xl

            border
            border-black/5

            bg-[#FAFAFA]

            p-4

            transition-all
            duration-300

            hover:bg-white
            hover:shadow-[0_8px_20px_rgba(0,0,0,.05)]
          "
                >
                    <div
                        className="
              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-full

              bg-white
            "
                    >
                        <Phone
                            size={20}
                            strokeWidth={1.8}
                        />
                    </div>

                    <div>
                        <h3 className="text-[14px] font-medium">
                            Phone
                        </h3>

                        <p className="mt-1 text-[12px] text-black/50">
                            +91 98765 43210
                        </p>
                    </div>
                </a>

                {/* Instagram */}

                <a
                    href="https://instagram.com/knownstrangers.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
            group

            flex
            items-center
            gap-4

            rounded-2xl

            border
            border-black/5

            bg-[#FAFAFA]

            p-4

            transition-all
            duration-300

            hover:bg-white
            hover:shadow-[0_8px_20px_rgba(0,0,0,.05)]
          "
                >
                    <div
                        className="
              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-full

              bg-white
            "
                    >
                        <FaInstagram className="text-[20px]" />

                    </div>

                    <div>
                        <h3 className="text-[14px] font-medium">
                            Instagram
                        </h3>

                        <p className="mt-1 text-[12px] text-black/50">
                            @knownstrangers.in
                        </p>
                    </div>
                </a>

            </div>
        </section>
    );
}