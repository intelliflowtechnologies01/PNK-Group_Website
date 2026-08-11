import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { fadeUp, transitionFadeUp, viewportOnce } from "@/lib/motion";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  eyebrowWithLine?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  eyebrowWithLine = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      whileInView="whileInView"
      viewport={viewportOnce}
      transition={transitionFadeUp}
      className={cn(align === "center" && "text-center max-w-3xl mx-auto", className)}
    >
      {eyebrow && (
        <Eyebrow align={align} withLine={eyebrowWithLine}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-outfit font-light leading-[1.05] tracking-tighter">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-slate text-lg font-light leading-relaxed mt-6",
            align === "center" && "max-w-2xl mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
