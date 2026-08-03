"use client";

import { Check } from "lucide-react";

const genders = [
  {
    id: "male",
    label: "Male",
  },
  {
    id: "female",
    label: "Female",
  },
  {
    id: "other",
    label: "Prefer not to say",
  },
];

export default function GenderSelector({
  value,
  onChange,
}) {
  return (
    <div className="space-y-3">

      <label
        className="
          block
          text-[13px]
          font-medium
          tracking-tight
          text-black
        "
      >
        Gender
      </label>

      <div className="space-y-3">

        {genders.map((gender) => {

          const active = value === gender.id;

          return (

            <button
              key={gender.id}
              type="button"
              onClick={() => onChange(gender.id)}
              className={`
                w-full

                flex
                items-center
                justify-between

                rounded-2xl

                border

                px-5
                py-4

                transition-all
                duration-300

                ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-black/10 bg-white hover:border-black/20"
                }
              `}
            >

              <span
                className="
                  text-[14px]
                  font-medium
                "
              >
                {gender.label}
              </span>

              {active && (
                <Check
                  size={18}
                  strokeWidth={2}
                />
              )}

            </button>

          );
        })}

      </div>

    </div>
  );
}