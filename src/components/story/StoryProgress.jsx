"use client";

export default function StoryProgress({
  current = 0,
  total = 1,
  progress = 0,
}) {
  return (
    <div className="absolute left-3 right-3 top-3 z-30 flex gap-1.5">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/25"
        >
          {/* Completed */}
          {index < current && (
            <div className="absolute inset-0 bg-white" />
          )}

          {/* Current */}
          {index === current && (
            <div
              className="absolute left-0 top-0 h-full bg-white transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          )}
        </div>
      ))}
    </div>
  );
}