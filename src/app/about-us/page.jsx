"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-[#ECECE8]">
      <section className="mx-auto max-w-[900px] px-5 py-8 md:py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-[13px] font-medium text-black/60 hover:opacity-60 transition-opacity">
          <ArrowLeft size={18} />
          Back
        </Link>

        <div className="mt-8">
          <p className="text-[12px] uppercase tracking-[0.22em] text-black/45">Our Brand</p>
          <h1 className="mt-2 text-[42px] font-semibold tracking-tight">About Us</h1>
        </div>

        <div className="mt-10 rounded-[28px] bg-white p-7 shadow-[0_10px_35px_rgba(0,0,0,.04)] space-y-12">
          <section>
            <h2 className="text-[26px] font-semibold tracking-tight">Known Strangers</h2>
            <p className="mt-5 text-[15px] leading-8 text-black/65">
              Known Strangers is a premium streetwear label born from the belief that every unforgettable story begins with someone the world doesn't know yet.
            </p>
            <p className="mt-5 text-[15px] leading-8 text-black/65">
              Founded in India, the brand represents dreamers, creators and individuals who choose authenticity over trends. We create garments designed to become part of your journey—not just your wardrobe.
            </p>
            <p className="mt-5 text-[15px] leading-8 text-black/65">
              Every collection is inspired by ambition, self-expression and the moments that shape who we become. Instead of chasing fast fashion, we focus on timeless silhouettes, premium fabrics and thoughtful details.
            </p>
          </section>

          <section>
            <h2 className="text-[26px] font-semibold tracking-tight">Our Philosophy</h2>
            <p className="mt-5 text-[15px] leading-8 text-black/65">
              Everyone begins as a stranger. Before success. Before recognition. Before anyone knows your name.
            </p>
            <p className="mt-5 text-[15px] leading-8 text-black/65">
              Known Strangers exists for people building quietly, chasing something bigger and refusing to stop believing.
            </p>
          </section>

          <section>
            <h2 className="text-[26px] font-semibold tracking-tight">What We Stand For</h2>
            <ul className="mt-6 list-disc pl-6 space-y-3 text-[15px] leading-8 text-black/65">
              <li>Quality over quantity.</li>
              <li>Premium fabrics.</li>
              <li>Timeless designs.</li>
              <li>Built for dreamers and creators.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[26px] font-semibold tracking-tight">The Journey Continues</h2>
            <p className="mt-5 text-[15px] leading-8 text-black/65">
              Today's stranger can become tomorrow's inspiration. Every collection is another chapter. Every customer becomes part of the story.
            </p>
            <p className="mt-8 text-[18px] font-semibold">Welcome to Known Strangers.</p>
          </section>
        </div>
      </section>
    </main>
  );
}
