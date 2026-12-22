"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface ZoomableImageProps {
  src: string;
  alt: string;
  className?: string;
  hint?: string;
}

/**
 * Click-to-zoom image thumbnail backed by a native <dialog> lightbox.
 */
export function ZoomableImage({ src, alt, className = "", hint = "點擊放大" }: ZoomableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget) return false;
    const rect = e.currentTarget.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${alt}（點擊放大檢視）`}
        className="group relative inline-block max-w-full cursor-zoom-in rounded-lg text-left focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className={className} />
        <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2 py-0.5 text-[11px] font-medium text-white opacity-85 transition group-hover:opacity-100">
          <ZoomIn className="h-3 w-3" aria-hidden="true" />
          {hint}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutside(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutside(e)) {
            dialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto max-h-[94vh] w-[min(96vw,64rem)] rounded-2xl border border-slate-700 bg-slate-950/95 p-0 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <span className="truncate text-xs font-semibold text-slate-200">{alt}</span>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="關閉放大圖片"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex max-h-[82vh] items-center justify-center overflow-auto bg-white p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="h-auto max-h-[78vh] w-auto max-w-full object-contain" />
        </div>
      </dialog>
    </>
  );
}
