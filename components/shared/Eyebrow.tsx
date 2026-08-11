import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  withLine?: boolean;
}

export function Eyebrow({ children, className, align = "left", withLine = true }: EyebrowProps) {
  return (
    <div
      className={cn(
        "text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-8 flex items-center gap-4",
        align === "center" && "justify-center",
        className,
      )}
    >
      {withLine && <span className="w-8 h-[1px] bg-bronze" />}
      {children}
      {withLine && align === "center" && <span className="w-8 h-[1px] bg-bronze" />}
    </div>
  );
}
