import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/utils";

// Desktop counterpart of ScreenshotFrame: the merchant console is a desktop-first screen, so it
// gets a browser window instead of a phone bezel.
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  className,
  priority,
}: {
  src: string | StaticImageData;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xl",
        className,
      )}
    >
      <div
        aria-hidden
        className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 py-2"
      >
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
      />
    </div>
  );
}
