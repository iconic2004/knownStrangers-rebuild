"use client";

import {
  ShoppingBag,
  Package,
  Truck,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    key: "Ordered",
    label: "Ordered",
    icon: ShoppingBag,
  },
  {
    key: "Packed",
    label: "Packed",
    icon: Package,
  },
  {
    key: "Shipped",
    label: "Shipped",
    icon: Truck,
  },
  {
    key: "Out For Delivery",
    label: "Out",
    icon: MapPin,
  },
  {
    key: "Delivered",
    label: "Delivered",
    icon: CheckCircle2,
  },
];

export default function OrderTimeline({
  status,
}) {
  const currentIndex = steps.findIndex(
    (step) => step.key === status
  );

  return (
    <div
      className="
        rounded-[28px]
        bg-white
        p-6

        shadow-[0_10px_35px_rgba(0,0,0,.04)]
      "
    >
      <h2
        className="
          text-[18px]
          font-semibold

          tracking-tight
        "
      >
        Order Timeline
      </h2>

      <div
        className="
          mt-8

          flex
          items-start
          justify-between

          gap-3
        "
      >
        {steps.map((step, index) => {
          const Icon = step.icon;

          const completed =
            index <= currentIndex;

          return (
            <div
              key={step.key}
              className="
                relative

                flex-1

                flex
                flex-col
                items-center
              "
            >
              {/* Line */}

              {index !== steps.length - 1 && (
                <div
                  className={`
                    absolute

                    top-5
                    left-1/2

                    h-[2px]
                    w-full

                    ${
                      index < currentIndex
                        ? "bg-black"
                        : "bg-black/10"
                    }
                  `}
                />
              )}

              {/* Circle */}

              <div
                className={`
                  relative
                  z-10

                  flex
                  h-10
                  w-10
                  items-center
                  justify-center

                  rounded-full

                  transition-all
                  duration-300

                  ${
                    completed
                      ? "bg-black text-white"
                      : "bg-[#F3F3F3] text-black/40"
                  }
                `}
              >
                <Icon
                  size={18}
                  strokeWidth={1.8}
                />
              </div>

              {/* Label */}

              <span
                className={`
                  mt-3

                  text-center

                  text-[11px]

                  leading-4

                  ${
                    completed
                      ? "text-black font-medium"
                      : "text-black/40"
                  }
                `}
              >
                {step.label}
              </span>

            </div>
          );
        })}
      </div>
    </div>
  );
}