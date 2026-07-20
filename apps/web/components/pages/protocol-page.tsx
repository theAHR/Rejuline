import type { ProtocolSection } from "@/lib/content/long-form-pages";
import { assetPath } from "@/lib/asset-path";
import PageHero from "@/components/ui/page-hero";
import PageSection from "@/components/ui/page-section";

type Props = {
  title: string;
  lead: string;
  sections: ProtocolSection[];
  video?: string;
};

export default function ProtocolPage({ title, lead, sections, video }: Props) {
  return (
    <>
      <PageHero eyebrow="Ritual" title={title} subtitle={lead} />

      {video && (
        <div className="relative bg-charcoal">
          <video
            className="mx-auto max-h-[min(520px,55vh)] w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={assetPath(video)} type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/40 to-transparent" />
        </div>
      )}

      <PageSection narrow>
        <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="grid gap-6 py-10 lg:grid-cols-[140px_1fr] lg:py-12"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.3em] text-copper">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 font-display text-2xl leading-tight text-charcoal">
                  {section.title}
                </h2>
              </div>
              <div>
                {section.ordered.length > 0 && (
                  <ol className="space-y-4">
                    {section.ordered.map((item, i) => (
                      <li
                        key={item.slice(0, 40)}
                        className="flex gap-4 text-[0.9375rem] leading-relaxed text-charcoal/75"
                      >
                        <span className="shrink-0 font-mono text-[10px] tabular-nums text-mist">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                )}
                {section.list.length > 0 && (
                  <ul className="space-y-3">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[0.9375rem] leading-relaxed text-charcoal/75"
                      >
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-moss" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </>
  );
}
