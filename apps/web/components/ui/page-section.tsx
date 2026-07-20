import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
};

export default function PageSection({ children, className, narrow }: Props) {
  return (
    <section
      className={cn(
        "mx-auto px-6 py-16 lg:px-10 lg:py-24",
        narrow ? "max-w-[900px]" : "max-w-[1400px]",
        className
      )}
    >
      {children}
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-copper">
      {children}
    </p>
  );
}

export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("space-y-5 text-[0.9375rem] leading-[1.85] text-charcoal/75 sm:text-base", className)}>
      {children}
    </div>
  );
}
