import AppImage from "@/components/ui/app-image";
import type { Locale } from "@/lib/i18n/config";
import PageHero from "@/components/ui/page-hero";

const products = [
  {
    image: "/Rejutech-product.jpg.webp",
    title: { en: "Rejutech Water Atomizer", tr: "Rejutech Su Püskürteci" },
    short: { en: "Smart mist delivery", tr: "Akıllı buhar dağıtımı" },
    description: {
      en: "This modern sprayer, with its unique and beautiful design, sprays water particles prepared by the mixer in the properties of smart molecules (increased-dose water particles) without any change in their characteristics; you witness their effects on the cell mind in your organs upon first contact with your body. The device can be charged with a battery via an Android cable and has a transparent water tank.",
      tr: "Modern teknoloji ürünü bu püskürtücü, benzersiz ve güzel tasarımıyla, mikser tarafından hazırlanmış su partiküllerini akıllı moleküllerin (dozu artırılmış su partikülleri) özelliklerinde herhangi bir değişim olmayacak şekilde püskürtür; bu su partiküllerinin vücudunuzla ilk temasında, organlarınızdaki hücre aklı üzerindeki etkilerine bizzat tanık olursunuz. Bu cihaz Android kablo aracılığıyla bataryayla şarj edilebilir ve transparan su haznesine sahiptir.",
    },
  },
  {
    image: "/Rejutech-product1.jpg.webp",
    title: { en: "Rejutech Mixer", tr: "Rejutech Mikser" },
    short: { en: "Electromagnetic blending", tr: "Elektromanyetik karışım" },
    description: {
      en: "An innovative device designed for distributing smart water molecules in defined volume into the Rejuline bottle. (With special electromagnetic properties.) A blue light spreads from the central axis of the mixer toward water particles. After pressing the start button, the mixer begins working and stops when the defined time is complete.",
      tr: "(Özel elektromanyetik özelliklere sahip) Akıllı su moleküllerinin Rejuline şişesi içine belirlenen hacimde dağıtımı için tasarlanmış yenilikçi cihaz. Mikserin merkez ekseninden su partiküllerine doğru mavi bir ışık yayılır. Başlat butonuna bastıktan sonra mikser çalışmaya başlar ve tanımlanan süre dolunca çalışmayı durdurur.",
    },
  },
  {
    image: "/Rejutech-product2.jpg.webp",
    title: { en: "Cable, Adapter & AAA Battery", tr: "Kablo, Adaptör ve AAA Pil" },
    short: { en: "Power system · 3.7V", tr: "Güç sistemi · 3,7 V" },
    description: {
      en: "Technically developed and designed with an innovative approach so the Rejutech Water Atomizer delivers higher performance and maximum service life with special rechargeable batteries. The cable has a user-friendly design with an LED indicator inside.",
      tr: "Rejutech Su Püskürtecinin özel şarj edilebilir pillerle daha yüksek performans ve maksimum kullanım ömrü sağlaması için yenilikçi bir yaklaşımla teknik olarak geliştirilmiş ve tasarlanmıştır. Kablo, içindeki LED gösterge ile kullanıcı dostu bir tasarıma sahiptir.",
    },
  },
  {
    image: "/Rejutech-product3.jpg.webp",
    title: { en: "Rejutech Bottle", tr: "Rejutech Şişe" },
    short: { en: "Precision vessel", tr: "Hassas hazne" },
    description: {
      en: "This container is designed to fit inside the Rejutech Mixer and attach on top. Pour boiled and cooled water up to the marked line; then add Rejuline rose water. Attach the Rejutech Mixer and start it — when mixing is complete, your increased-dose water is ready.",
      tr: "Bu hazne Rejutech Mikserin içine sığacağı ve üzerine takılacağı şekilde tasarlanmıştır. Kaynatılıp soğumuş suyu işaretli çizgiye kadar dökün; ardından Rejuline gül suyunu ekleyin. Rejutech Mikseri takıp başlatın, karıştırma süresinin sonunda, dozu artırılmış suyunuz hazır olacaktır.",
    },
  },
];

export default function RejutechPage({ locale }: { locale: Locale }) {
  const intro = {
    en: "Series of the devices which have been designed innovatively to be used especially for Rejuline Rose water products.",
    tr: "Özellikle Rejuline gül suyu ürünlerinin kullanımı için yenilikçi bir yaklaşımla tasarlanmış cihazlar serisi.",
  };

  const comingSoon = locale === "tr" ? "Çok yakında" : "Coming soon";

  return (
    <>
      <PageHero
        eyebrow={locale === "tr" ? "Cihazlar" : "Devices"}
        title="Rejutech"
        subtitle={intro[locale]}
        dark={false}
        size="md"
      />

      {/* Exhibition strip */}
      <div className="border-y border-charcoal/10 bg-void">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 sm:grid-cols-4">
          {products.map((item, index) => (
            <a
              key={item.title.en}
              href={`#device-${index + 1}`}
              className="group flex flex-col items-center gap-3 border-charcoal/20 px-4 py-8 transition-colors hover:bg-charcoal sm:border-r sm:last:border-r-0 [&:nth-child(odd)]:border-r max-sm:[&:nth-child(1)]:border-b max-sm:[&:nth-child(2)]:border-b"
            >
              <span className="font-mono text-[10px] tracking-[0.35em] text-copper-soft">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex h-36 w-full items-center justify-center sm:h-44">
                <AppImage
                  src={item.image}
                  alt=""
                  width={200}
                  height={200}
                  className="max-h-36 w-auto object-contain opacity-90 transition-transform duration-500 group-hover:scale-105 sm:max-h-44"
                />
              </div>
              <p className="text-center font-mono text-[9px] uppercase tracking-[0.2em] text-parchment/50 group-hover:text-parchment/80">
                {item.short[locale]}
              </p>
            </a>
          ))}
        </div>
      </div>

      {/* Device chapters — large staged product shots */}
      <div className="bg-bone">
        {products.map((item, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={item.title.en}
              id={`device-${index + 1}`}
              className="scroll-mt-24 border-b border-charcoal/10"
            >
              <div
                className={`mx-auto grid max-w-[1400px] items-stretch lg:grid-cols-12 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image stage */}
                <div
                  className={`relative flex items-center justify-center px-6 py-16 sm:py-20 lg:col-span-7 lg:px-10 lg:py-24 ${
                    reverse ? "bg-charcoal" : "bg-parchment"
                  }`}
                >
                  {/* Giant watermark number */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-4 top-2 font-display text-[clamp(6rem,18vw,11rem)] leading-none tracking-tight select-none lg:left-6 ${
                      reverse ? "text-parchment/[0.06]" : "text-charcoal/[0.06]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Copper frame — larger stage */}
                  <div
                    className={`relative z-10 flex h-[min(560px,72vw)] w-full max-w-[560px] items-center justify-center border p-6 sm:p-8 lg:p-10 ${
                      reverse
                        ? "border-copper/25 bg-void/40"
                        : "border-copper/30 bg-bone"
                    }`}
                  >
                    <AppImage
                      src={item.image}
                      alt={item.title[locale]}
                      width={520}
                      height={520}
                      className="max-h-[480px] w-auto max-w-full object-contain"
                      sizes="(max-width: 1024px) 85vw, 560px"
                    />
                  </div>
                </div>

                {/* Copy */}
                <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-5 lg:px-12 lg:py-20">
                  <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-copper">
                    {item.short[locale]}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-charcoal">
                    {item.title[locale]}
                  </h2>
                  <div className="mt-6 h-px w-12 bg-moss" />
                  <p className="mt-6 max-w-lg text-[0.9375rem] leading-[1.85] text-charcoal/65 sm:text-base">
                    {item.description[locale]}
                  </p>
                  <span className="mt-8 inline-flex w-fit items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-moss">
                    <span className="h-px w-6 bg-moss/50" />
                    {comingSoon}
                  </span>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
