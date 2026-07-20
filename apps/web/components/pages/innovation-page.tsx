import type { InnovationSection } from "@/lib/content/long-form-pages";
import PageHero from "@/components/ui/page-hero";
import PageSection, { SectionLabel } from "@/components/ui/page-section";

type Props = {
  title: string;
  sections: InnovationSection[];
  locale?: "en" | "tr";
};

export default function InnovationPage({ title, sections, locale = "en" }: Props) {
  return (
    <>
      <PageHero
        eyebrow={locale === "tr" ? "Teori" : "Theory"}
        title={title}
        subtitle={
          locale === "tr"
            ? "Rejuline'ın bilimsel yaklaşımı ve yenilikçi formülasyon felsefesi."
            : "Rejuline's scientific approach and innovative formulation philosophy."
        }
      />

      <PageSection narrow>
        <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
          {sections.map((section, index) => (
            <article key={`${section.heading}-${index}`} className="py-10 lg:py-12">
              <div className="flex gap-6 lg:gap-10">
                <span className="shrink-0 font-mono text-[11px] tabular-nums tracking-[0.2em] text-copper">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  {section.heading && (
                    <h2
                      className={
                        section.headingLevel === 3
                          ? "font-display text-xl italic text-moss"
                          : "font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight text-charcoal"
                      }
                    >
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs?.map((p) => (
                    <p
                      key={p.slice(0, 40)}
                      className="mt-4 text-[0.9375rem] leading-[1.85] text-charcoal/75 sm:text-base"
                    >
                      {p}
                    </p>
                  ))}
                  {section.subhead && (
                    <SectionLabel>{section.subhead}</SectionLabel>
                  )}
                  {section.ordered && section.ordered.length > 0 && (
                    <ol className="mt-4 space-y-2 pl-1">
                      {section.ordered.map((item) => (
                        <li
                          key={item.slice(0, 40)}
                          className="flex gap-3 text-[0.9375rem] text-charcoal/75"
                        >
                          <span className="mt-2.5 h-px w-3 shrink-0 bg-copper" />
                          {item}
                        </li>
                      ))}
                    </ol>
                  )}
                  {section.formula && (
                    <p className="mt-5 border border-charcoal/10 bg-parchment px-4 py-3 font-mono text-xs leading-relaxed text-charcoal">
                      {section.formula}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </>
  );
}
