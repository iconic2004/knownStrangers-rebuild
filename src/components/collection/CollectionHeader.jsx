export default function CollectionHeader({
  title,
  subtitle,
  count,
}) {
  return (
    <div className="mb-10 flex items-end justify-between">

      <div>

        <h2 className="text-[14px] font-semibold tracking-tight text-neutral-900">
          {title}
        </h2>

        <p className="text-[13px] tracking-tight text-neutral-500">
          {subtitle}
        </p>

      </div>

      <span className="text-[13px] text-neutral-500 bg-white py-1 px-4 rounded-[28px]">
        {count} Products
      </span>

    </div>
  );
}