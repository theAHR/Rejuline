import AppImage from "@/components/ui/app-image";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  dark?: boolean;
  size?: "md" | "lg";
  align?: "left" | "center";
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  dark = true,
  size = "lg",
  align = "left",
}: Props) {
  const hasImage = Boolean(image);

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        hasImage ? "min-h-[58svh]" : "pt-32 pb-16 lg:pt-36 lg:pb-20",
        !hasImage && (dark ? "bg-void text-parchment" : "bg-parchment text-charcoal")
      )}
    >
      {hasImage && (
        <>
          <AppImage
            src={image!}
            alt={imageAlt ?? title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void/92 via-void/55 to-void/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-void/35" />
        </>
      )}

      <div
        className={cn(
          "relative z-10 mx-auto flex max-w-[1400px] flex-col justify-end px-6 lg:px-10",
          hasImage ? "min-h-[58svh] pb-14 pt-32 lg:pb-20" : "w-full",
          align === "center" && "items-center text-center"
        )}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-copper-soft">
          {eyebrow}
        </p>
        <h1
          className={cn(
            "mt-4 font-display leading-[0.98] tracking-[-0.02em]",
            size === "lg"
              ? "text-[clamp(2.75rem,7vw,5.5rem)]"
              : "text-[clamp(2.25rem,5vw,4rem)]",
            hasImage || dark ? "text-parchment" : "text-charcoal"
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={cn(
              "mt-5 max-w-2xl text-[0.95rem] leading-relaxed sm:text-base",
              hasImage || dark ? "text-parchment/55" : "text-charcoal/60",
              align === "center" && "mx-auto"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
