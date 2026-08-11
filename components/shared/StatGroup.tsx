import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { fadeUp, transitionFadeUp, viewportOnce } from "@/lib/motion";
import { Eyebrow } from "./Eyebrow";

interface Stat {
  value: string;
  label: string;
  desc?: string;
}

interface StatGroupProps {
  stats: Stat[];
  variant?: "light" | "dark";
  className?: string;
}

export function StatGroup({ stats, variant = "dark", className }: StatGroupProps) {
  const isDark = variant === "dark";

  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12", className)}>
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          variants={fadeUp}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportOnce}
          transition={{ ...transitionFadeUp, delay: i * 0.1 }}
          className="relative"
        >
          <div
            className={cn(
              "text-4xl md:text-5xl lg:text-6xl font-playfair font-medium leading-none mb-3",
              isDark ? "text-white" : "text-carbon",
            )}
          >
            {stat.value}
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-bronze mb-2">
            {stat.label}
          </div>
          {stat.desc && (
            <p
              className={cn(
                "text-sm font-light leading-relaxed",
                isDark ? "text-white/50" : "text-slate",
              )}
            >
              {stat.desc}
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}
