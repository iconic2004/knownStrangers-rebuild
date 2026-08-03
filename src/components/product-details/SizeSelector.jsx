"use client";

export default function SizeSelector({
  sizes = [],
  selectedSize,
  onSelect,
}) {
  return (
    <div className=" bg-white overflow-hidden pb-4 pr-2 pl-2">

      {/* Heading */}

      <div className="mb-2 flex items-center justify-end">
        <button className="flex text-[12px] px-2 py-0.5 rounded-sm bg-gray-200 text-black">
          Size Guide
        </button>
      </div>

      {/* Sizes */}

      <div className="grid grid-cols-5 gap-3">

        {sizes.map((size) => {

          const active = selectedSize === size.name;

          return (
            <button
              key={size.name}
              type="button"
              disabled={!size.stock}
              onClick={() => onSelect(size.name)}
              className={`
                h-12
                rounded-full
                border
                text-[14px]
                font-medium
                transition-all
                duration-300

                ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-neutral-300 bg-white text-black hover:border-black"
                }

                ${
                  !size.stock
                    ? "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-400 line-through"
                    : ""
                }
              `}
            >
              {size.name}
            </button>
          );
        })}

      </div>

      {/* Stock Text */}

    </div>
  );
}