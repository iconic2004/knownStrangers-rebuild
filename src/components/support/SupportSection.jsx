"use client";

export default function SupportSection({
  title,
  description,
}) {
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
        {title}
      </h2>

      {/* Description */}

      <p
        className="
          mt-4

          text-[14px]
          leading-7

          text-black/60
        "
      >
        {description}
      </p>
    </section>
  );
}