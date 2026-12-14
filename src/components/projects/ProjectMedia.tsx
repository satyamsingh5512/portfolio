import { canOptimizeImage } from "@/lib/image";
import Image from "next/image";
import React from "react";

import { BrowserMockup, type BrowserPreview } from "./BrowserMockup";

interface ProjectMediaProps {
  title: string;
  image: string;
  preview?: BrowserPreview;
  priority?: boolean;
  sizes?: string;
}

/**
 * Card / hero media for a project: an animated browser window when the project
 * has a live site to show, otherwise its cover image.
 */
export function ProjectMedia({
  title,
  image,
  preview,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ProjectMediaProps) {
  if (preview) {
    return (
      <BrowserMockup
        preview={preview}
        title={title}
        priority={priority}
        sizes={sizes}
      />
    );
  }

  return (
    <Image
      className="h-full w-full object-cover"
      src={image}
      alt={title}
      width={1600}
      height={900}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      unoptimized={!canOptimizeImage(image)}
    />
  );
}
