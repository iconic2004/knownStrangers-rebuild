import Container from "./Container";

export default function Section({
  children,
  className = "",
}) {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div
          className={`
            w-full
            rounded-[36px]
            border
            border-[#E4E4E4]
            bg-[#FAFA00]
            shadow-sm
            overflow-hidden

            px-0

            ${className}
          `}
        >
          {children}
        </div>
      </Container>
    </section>
  );
}