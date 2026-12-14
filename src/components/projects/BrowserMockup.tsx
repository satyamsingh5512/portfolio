import Image from "next/image";
import React from "react";

export interface BrowserPreview {
  /** Tall screenshot of the live site (pre-optimised, served from /public). */
  src: string;
  /** Address shown in the frame's address bar. */
  url: string;
  width: number;
  height: number;
}

interface BrowserMockupProps {
  preview: BrowserPreview;
  title: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

function hostOf(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url.replace(/^https?:\/\//, "");
  }
}

/**
 * A browser window that slowly scrolls through a full-page screenshot.
 *
 * Server component with no client JavaScript: the scroll is a CSS transform
 * animation (see `.browser-scroll` in globals.css), so it costs nothing at
 * hydration and runs on the compositor. A screenshot shorter than the window
 * does not move. Reduced-motion users get the static first screen.
 */
export function BrowserMockup({
  preview,
  title,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
}: BrowserMockupProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 p-3 sm:p-5 dark:from-slate-800 dark:to-slate-950 ${className}`}
    >
      <div className="flex h-full w-full flex-col overflow-hidden rounded-lg bg-white shadow-xl ring-1 shadow-black/20 ring-black/10 dark:bg-neutral-900 dark:ring-white/10">
        <div className="flex h-6 shrink-0 items-center gap-2 border-b border-black/5 bg-neutral-100 px-2.5 sm:h-7 dark:border-white/10 dark:bg-neutral-800">
          <span aria-hidden="true" className="flex gap-1">
            <i className="block size-1.5 rounded-full bg-[#ff5f57] sm:size-2" />
            <i className="block size-1.5 rounded-full bg-[#febc2e] sm:size-2" />
            <i className="block size-1.5 rounded-full bg-[#28c840] sm:size-2" />
          </span>
          <span className="mx-auto max-w-[70%] truncate rounded bg-white px-3 py-px text-center text-[9px] leading-4 text-neutral-500 sm:text-[10px] dark:bg-neutral-900 dark:text-neutral-400">
            {hostOf(preview.url)}
          </span>
          <span aria-hidden="true" className="w-6 sm:w-8" />
        </div>
        <div className="browser-viewport relative min-h-0 flex-1 overflow-hidden">
          <Image
            className="browser-scroll block h-auto w-full"
            src={preview.src}
            alt={`${title} website preview`}
            width={preview.width}
            height={preview.height}
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
