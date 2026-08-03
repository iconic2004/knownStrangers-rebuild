"use client";

export default function OrderStatusBadge({
  status,
}) {
  const variants = {
    Delivered: {
      bg: "bg-green-100",
      text: "text-green-700",
      dot: "bg-green-500",
    },

    Shipped: {
      bg: "bg-blue-100",
      text: "text-blue-700",
      dot: "bg-blue-500",
    },

    Processing: {
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      dot: "bg-yellow-500",
    },

    Cancelled: {
      bg: "bg-red-100",
      text: "text-red-700",
      dot: "bg-red-500",
    },

    Returned: {
      bg: "bg-purple-100",
      text: "text-purple-700",
      dot: "bg-purple-500",
    },
  };

  const current =
    variants[status] || variants.Processing;

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-2

        rounded-full

        px-3
        py-1.5

        text-[11px]
        font-medium

        ${current.bg}
        ${current.text}
      `}
    >
      <span
        className={`
          h-2
          w-2

          rounded-full

          ${current.dot}
        `}
      />

      {status}
    </span>
  );
}