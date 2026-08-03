export default function ProgressBar({ total, current }) {
  return (
    <div className="flex items-center gap-4">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`
            relative
            overflow-hidden
            rounded-full
            transition-all
            duration-500
            ${
              index === current
                ? "w-10 h-3 bg-white/20"
                : "w-3 h-3 bg-white/35"
            }
          `}
        >
          {index === current && (
            <div className="absolute inset-0 progress-fill rounded-full bg-white" />
          )}
        </div>
      ))}
    </div>
  );
}