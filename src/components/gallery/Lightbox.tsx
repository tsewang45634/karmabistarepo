"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryImage } from "@/types";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/ui/icons";

type Props = {
  images: GalleryImage[];
  /** Index of the open photo, or null when closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/**
 * Full-screen photo viewer on the native <dialog>: it traps focus, closes on
 * Escape and marks the page behind as inert. Arrow keys and swipes move between photos.
 */
export function Lightbox({ images, index, onChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const open = index !== null;
  const image = open ? images[index] : null;
  const count = images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      const { overflow } = document.documentElement.style;
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = overflow;
      };
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (count === 0) return null;

  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + count) % count);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onClick={(event) => {
        // A click on the backdrop area (the dialog itself, not its content) closes it.
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const dx = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-950/95 p-0 text-white backdrop:bg-ink-950/80"
    >
      {image && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-sm tabular-nums text-white/70" aria-live="polite">
              {index! + 1} / {count}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
              aria-label="Close photo viewer"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <Image
              key={image.id}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="100vw"
              className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:left-5 sm:flex"
                  aria-label="Previous photo"
                >
                  <ChevronLeftIcon className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:right-5 sm:flex"
                  aria-label="Next photo"
                >
                  <ChevronRightIcon className="size-6" />
                </button>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 px-4 pb-5 pt-4 sm:px-6">
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-white/90">
              {image.caption ?? image.alt}
            </p>
            {image.credit && (
              <p className="text-xs text-white/60">
                Photo:{" "}
                {image.creditUrl ? (
                  <a
                    href={image.creditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-white"
                  >
                    {image.credit}
                  </a>
                ) : (
                  image.credit
                )}
              </p>
            )}
          </div>

          {count > 1 && (
            <div className="flex justify-center gap-3 pb-5 sm:hidden">
              <button
                type="button"
                onClick={() => step(-1)}
                className="flex size-11 items-center justify-center rounded-full bg-white/10"
                aria-label="Previous photo"
              >
                <ChevronLeftIcon className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="flex size-11 items-center justify-center rounded-full bg-white/10"
                aria-label="Next photo"
              >
                <ChevronRightIcon className="size-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
