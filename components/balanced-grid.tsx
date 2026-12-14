import { Children, type ReactNode } from "react";
import { cn } from "@/components/ui";

/**
 * Flex-wrap rows with equal item widths. justify-center keeps a short last
 * row centered instead of leaving it on the left. Width classes must use
 * the same gap as `className`.
 */
export function BalancedGrid({
  children,
  className,
  itemClassName,
}: {
  children: ReactNode;
  className?: string;
  itemClassName: string;
}) {
  return (
    <ul className={cn("flex flex-wrap justify-center", className)}>
      {Children.map(children, (child) => (
        <li className={cn("flex min-w-0 [&>*]:h-full [&>*]:min-w-0 [&>*]:w-full", itemClassName)}>{child}</li>
      ))}
    </ul>
  );
}

/** gap-3. Two, then three, then four columns. Last rows center (11 → 4+4+3). */
export const PILL_WIDTHS =
  "w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-2.25rem)/4)]";

/** gap-6. First four of a seven-card set: pairs, then four across from lg. */
export const PROJECT_LEAD_WIDTHS =
  "w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]";

/** gap-6. Last three: one row of three until lg, then the same width as the row of four. */
export const PROJECT_TAIL_WIDTHS =
  "w-full sm:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]";

/** gap-6. First four text cards: pairs, then four across from xl. */
export const SERVICE_LEAD_WIDTHS =
  "w-full md:w-[calc((100%-1.5rem)/2)] xl:w-[calc((100%-4.5rem)/4)]";

/** gap-6. Last three text cards: one row of three until xl, then matching the row of four. */
export const SERVICE_TAIL_WIDTHS =
  "w-full md:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]";

/** gap-4. Two columns in a narrower content area. */
export const PAIR_WIDTHS = "w-full sm:w-[calc((100%-1rem)/2)]";

/** gap-4. Three equal columns filling the row. */
export const TRIO_WIDTHS = "w-full sm:w-[calc((100%-2rem)/3)]";

/** gap-3. Exactly three related cards in one row, or exactly two. */
export const RELATED_TRIO_WIDTHS = "w-full sm:w-[calc((100%-1.5rem)/3)]";
export const RELATED_PAIR_WIDTHS = "w-full sm:w-[calc((100%-0.75rem)/2)]";
