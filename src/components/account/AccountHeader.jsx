"use client";

export default function AccountHeader({
  title = "My Account",
  subtitle = "Manage your profile, orders and preferences.",
}) {
  return (
    <header className="mb-8">

      <h1
        className="
          text-[28px]
          font-semibold
          tracking-tight
          text-black
        "
      >
        {title}
      </h1>

      <p
        className="
          mt-2
          text-[13px]
          text-neutral-500
        "
      >
        {subtitle}
      </p>

    </header>
  );
}