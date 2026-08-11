import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { fadeUp, transitionFadeUp, viewportOnce } from "@/lib/motion";
import { Eyebrow } from "./Eyebrow";
import { StatGroup } from "./StatGroup";
import { ReactNode } from "react";

interface PageHeroStat {
  value: string;
  label: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  blurb: string;
  stats?: PageHeroStat[];
  children?: ReactNode;
  className?: string;
}

export function PageHero({ eyebrow, title, blurb, stats, children, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative min-h-[90vh] flex items-center bg-carbon text-white overflow-hidden selection:bg-bronze selection:text-white pt-24 pb-12",
        className,
      )}
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 w-full">
          {/* Text Content */}
          <div className="w-full lg:w-1/2 relative z-20">
            <motion.div
              variants={fadeUp}
              initial="initial"
              whileInView="whileInView"
              viewport={viewportOnce}
              transition={transitionFadeUp}
            >
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-light leading-[1] tracking-tighter mb-8">
                {title}
              </h1>
              <p className="text-white/60 text-lg font-light leading-relaxed max-w-xl">
                {blurb}
              </p>

              {stats && stats.length > 0 && (
                <div className="grid grid-cols-2 gap-8 mt-12 pt-8 border-t border-white/10 max-w-md">
                  {stats.map((stat, i) => (
                    <div key={i}>
                      <div className="text-3xl md:text-4xl font-playfair font-medium text-white mb-1">
                        {stat.value}
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-bronze">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Visual Content */}
          {children && <div className="w-full lg:w-1/2 relative z-20">{children}</div>}
        </div>
      </div>
    </section>
  );
}
