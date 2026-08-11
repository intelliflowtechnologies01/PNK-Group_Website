import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  bg?: "carbon" | "limestone" | "white" | "olive";
  id?: string;
  /** Fluid vertical padding using clamp() — default true */
  rhythm?: boolean;
  /** Add film-grain noise overlay for premium texture */
  grain?: boolean;
  /** Container max-width */
  container?: "sm" | "md" | "lg" | "xl" | "full" | "none";
}

const bgMap = {
  carbon: "bg-carbon text-white",
  limestone: "bg-limestone text-carbon",
  white: "bg-white text-carbon",
  olive: "bg-olive text-white",
};

const containerMap = {
  sm: "max-w-3xl mx-auto",
  md: "max-w-5xl mx-auto",
  lg: "max-w-6xl mx-auto",
  xl: "max-w-7xl mx-auto",
  full: "max-w-full mx-auto",
  none: "",
};

export function Section({
  children,
  className,
  bg = "limestone",
  id,
  rhythm = true,
  grain = false,
  container = "xl",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        bgMap[bg],
        rhythm && "py-[var(--section-py)]",
        grain && "film-grain",
        className,
      )}
    >
      {container !== "none" ? (
        <div className={cn("px-6 md:px-12 lg:px-24", containerMap[container])}>
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
