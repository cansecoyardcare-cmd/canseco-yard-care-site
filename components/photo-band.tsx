import Image from "next/image";
import type { ReactNode } from "react";
import type { StockImage } from "@/lib/stock-images";
import { cn } from "@/components/ui";

/** Full-bleed photo with a dark forest overlay. The photo is decorative; copy sits on top. */
export function PhotoBand({
  image,
  children,
  className = "",
  priority = false,
  contentClassName = "",
}: {
  image: StockImage;
  children: ReactNode;
  className?: string;
  priority?: boolean;
  contentClassName?: string;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-forest-950 text-cream", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
        style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest-950/94 via-forest-950/84 to-forest-950/58"
        aria-hidden="true"
      />
      <div className={cn("relative", contentClassName)}>{children}</div>
    </div>
  );
}
