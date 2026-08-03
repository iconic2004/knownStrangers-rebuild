export default function Container({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        mx-auto
        w-full
        max-w-[1380px]
        px-[12px]
        sm:px-[18px]
        md:px-[24px]
        lg:px-[32px]
        xl:px-[40px]
        ${className}
      `}
    >
      {children}
    </div>
  );
}