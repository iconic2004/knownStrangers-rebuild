"use client";

export default function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <div className="space-y-2">
      <label className="block text-[13px] font-medium tracking-tight text-black">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="
          w-full
          h-12

          rounded-2xl

          border
          border-black/10

          bg-white

          px-4

          text-[14px]

          outline-none

          transition-all
          duration-300

          focus:border-black
          focus:ring-2
          focus:ring-black/5
        "
      />
    </div>
  );
}