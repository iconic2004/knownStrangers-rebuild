"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import StoryProgress from "./StoryProgress";
import stories from "./stories";

export default function StoryViewer({ open, onClose }) {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!open) return;

    setCurrent(0);
    setProgress(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          if (current < stories.length - 1) {
            setCurrent((prevStory) => prevStory + 1);
            return 0;
          }

          onClose();
          return 100;
        }

        return prev + 2;
      });
    }, stories[current].duration / 50);

    return () => clearInterval(interval);
  }, [current, open, onClose]);

  if (!open) return null;

  const story = stories[current];

  if (!story) {
    onClose();
    return null;
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">

      {/* Close */}
      <button
        onClick={onClose}
        className="absolute right-6 top-6 z-50 text-white"
      >
        <X size={34} strokeWidth={2} />
      </button>

      {/* Story Card */}
      <div
        className="
    relative
    h-screen
    w-screen

    md:h-[500px]
    md:w-[380px]

    overflow-hidden

    md:rounded-[28px]
  "
      >

        {/* Story Image */}
        <Image
          src={story.image}
          alt={story.title}
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Progress */}
        <StoryProgress
          current={current}
          total={stories.length}
          progress={progress}
        />

        {/* Left Click */}
        <button
          onClick={() => {
            if (current === 0) return;
            setCurrent(current - 1);
          }}
          className="absolute left-0 top-0 z-20 h-full w-1/2"
        />

        {/* Right Click */}
        <button
          onClick={() => {
            if (current === stories.length - 1) {
              onClose();
              return;
            }

            setCurrent(current + 1);
          }}
          className="absolute right-0 top-0 z-20 h-full w-1/2"
        />

        {/* Content */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white">

          <h1 className="text-4xl font-bold tracking-wider">
            {story.title}
          </h1>

          <p className="mt-5 text-md opacity-90">
            {story.subtitle}
          </p>

        </div>

        {/* CTA */}
        <button className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 font-medium underline tracking-tight text-white transition hover:scale-105">
          {story.button}
        </button>

      </div>

    </div>
  );
}