import Image from "next/image";
import type { Locale } from "@/lib/i18n/config";
import PageHero from "@/components/ui/page-hero";
import PageSection, { Prose, SectionLabel } from "@/components/ui/page-section";

const content = {
  en: {
    title: "About Rejuline",
    heroAlt: "Rejuline — modern laboratory and research environment",
    eyebrow: "2015 — Italia",
    intro: [
      'The origin of the word Rejuline is "Rejuvenate" which means "being young again".',
      "The purpose of the creation of the brand Rejuline® is creating a new line of protocols and products in the field of health for being young again.",
    ],
    historyTitle: "Our History",
    pillars: [
      { label: "Founded", value: "2015" },
      { label: "Origin", value: "Italy" },
      { label: "Focus", value: "Cellular wisdom" },
    ],
    history: [
      "In 2015 a group of scientists who have researched on alternative methods for chronic diseases since 1990, funded the Rejuline® Corporation in Italy. The Rejuline® model is the fruit of their effort. Based on Rejuline model the biological process in cells of living organs has been analyzed with a different approach. The outcome of this approach is new methods for improving cell functions. In Rejuline model it is presumed that, a living cellule has consciousness and wisdom which controls all the reactions and functions of the cell, living organs and body. Although the hypothesis has been stated by different scientists around the world, there is no product based on it in the market to affect the cellular wisdom. Rejuline® has been innovating new products for chronic disease by caring for cellular wisdom.",
      "Also regarding natural products, Rejuline has new approaches by using its own formulas and latest technologies to reach the most valuable natural ingredients, providing new products for people who has not been satisfied by the routine medicines.",
    ],
  },
  tr: {
    title: "Rejuline Hakkında",
    heroAlt: "Rejuline — modern laboratuvar ve araştırma ortamı",
    eyebrow: "2015 — Italia",
    intro: [
      'Rejuline sözcüğü, "yeniden gençleşmek" anlamına gelen "rejuvenate" kelimesinden türemiştir.',
      "Rejuline® markasının kuruluşundaki amaç, yeniden gençleşmeniz için sağlık alanında yeni protokoller ve ürünler serisi yaratmaktır.",
    ],
    historyTitle: "Tarihçe",
    pillars: [
      { label: "Kuruluş", value: "2015" },
      { label: "Menşei", value: "İtalya" },
      { label: "Odak", value: "Hücre bilgeliği" },
    ],
    history: [
      "1990'dan bu yana kronik hastalıkların tedavisinde alternatif yöntemler üzerinde çalışan bir grup bilim insanı, 2015 yılında İtalya'da Rejuline® Şirketini kurmuştur. Rejuline® modeli onların çabalarının meyvesidir. Rejuline® modelinde, yaşayan organların hücrelerindeki biyolojik süreçler farklı bir yaklaşımla analiz edilmiştir. Bu yaklaşımın sonucunda, hücre fonksiyonlarını iyileştirmek adına yeni yöntemler ortaya çıkmıştır. Rejuline® modelinde, yaşayan bir hücrenin, kendisinin, canlı organların ve vücudun tüm reaksiyonlarını ve işlevlerini kontrol eden bir bilince ve akla sahip olduğu varsayılmıştır. Hipotez tüm dünyadaki farklı bilim insanlarınca ortaya konmuş olsa da, piyasada hücre bilgeliğine etki edecek nitelikte bir ürün yoktur. Rejuline® hücre bilgeliğini dikkate alarak, kronik hastalıklara yönelik yeni ürünler geliştirmektedir.",
      "Rejuline doğal ürünler konusunda da, en değerli doğal içeriklere ulaşmak adına kendi formüllerini ve en son teknolojiyi kullanarak yeni yaklaşımlar geliştirmiş, bunun sonucunda rutin ilaçlarla çare bulamayan kişiler için yeni ürünler ortaya çıkarmıştır.",
    ],
  },
};

export default function AboutPage({ locale }: { locale: Locale }) {
  const c = content[locale];

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        image="/lab.png"
        imageAlt={c.heroAlt}
      />

      <div className="border-b border-charcoal/10 bg-parchment">
        <div className="mx-auto grid max-w-[1400px] divide-y divide-charcoal/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {c.pillars.map((p) => (
            <div key={p.label} className="px-6 py-8 text-center lg:px-10 lg:py-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">
                {p.label}
              </p>
              <p className="mt-2 font-display text-2xl text-charcoal lg:text-3xl">{p.value}</p>
            </div>
          ))}
        </div>
      </div>

      <PageSection>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="space-y-6 lg:col-span-5">
            {c.intro.map((p) => (
              <p
                key={p.slice(0, 30)}
                className="font-display text-[clamp(1.35rem,2.5vw,2rem)] leading-snug text-charcoal"
              >
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel>{c.historyTitle}</SectionLabel>
            <Prose className="mt-6">
              {c.history.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </Prose>
          </div>
        </div>
      </PageSection>
    </>
  );
}
