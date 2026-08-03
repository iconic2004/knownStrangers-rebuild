"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function TermsSection() {
    const [expanded, setExpanded] = useState(false);

    return (
        <section className="w-full flex justify-center bg-[#ECECE8] px-5 py-8 md:px-10">
            <div className="mx-auto w-[96%] max-w-[1480px] overflow-hidden rounded-[25px]  bg-white  shadow-black/20 shadow-xs p-8 md:p-8">
                <div >

                    {/* Title */}

                    <h2 className="text-[14px] font-semibold tracking-[-0.03em]">
                        Terms & Conditions
                    </h2>

                </div>

                {/* Hidden Content */}

                <div
                    className={`overflow-hidden transition-all duration-500 ${expanded
                            ? "max-h-[700px] mt-6 pb-2"
                            : "max-h-0 mt-0 pb-0"
                        }`}
                >
                    <div className="space-y-6 text-[12px] leading-8 text-neutral-600">

                        <p>
                            At <span className="font-semibold text-black">Known Strangers</span>,
                            transparency matters. Before placing an order, we encourage you to
                            review our shipping, returns, privacy and payment policies.
                        </p>

                        <p>
                            By continuing to browse or purchase from our store, you agree to
                            our terms and conditions.
                        </p>

                    </div>

                    <div className="my-10 h-px bg-neutral-200" />

                    <div className="flex flex-wrap gap-4">

                        {[
                            ["Shipping", "/shipping-policy"],
                            ["Returns", "/return-policy"],
                            ["Privacy", "/privacy-policy"],
                            ["Contact", "/contact"],
                            ["FAQ", "/faq"],
                        ].map(([title, href]) => (
                            <Link
                                key={title}
                                href={href}
                                className="group flex items-center gap-2  px-5 py-3 text-[12px] text-blue-800/80 underline-offset-2 hover:text-blue-600 hover:underline"
                            >
                                {title}
                                
                            </Link>
                        ))}

                    </div>
                </div>

                {/* Toggle */}

                <button
                    onClick={() => setExpanded(!expanded)}
                    className="flex items-center gap-2 text-[11px] text-black/60 font-medium hover:opacity-70"
                >
                    {expanded ? "Read Less" : "Read More..."}

                </button>

            </div>
        </section>
    );
}