import type { Locale } from "@/lib/i18n/config";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  id: string;
  image: string;
  title: string;
  excerpt: string;
  blocks: BlogBlock[];
};

export const blogPosts: Record<Locale, BlogPost[]> = {
  en: [
  {
    "id": "watermelon-seed-oil",
    "image": "/blog1.webp",
    "title": "Watermelon Seed Oil and Skin",
    "excerpt": "Watermelon seed oil (also known as Ootanga oil and Kalahari oil) is a lightweight, nourishing oil rich in Omega-6 and Omega-9.",
    "blocks": [
      {
        "type": "p",
        "text": "Watermelon seed oil is also known as Ootanga oil and Kalahari oil. In Africa, watermelon seeds are valued for the exceptionally nourishing oil they contain."
      },
      {
        "type": "p",
        "text": "Traditionally, the seeds are separated from the fruit and sun-dried outdoors. After drying, they are pressed to extract the beneficial oil. Watermelon seed oil is exceptionally rich in essential fatty acids such as Omega-6 and Omega-9, which makes it highly nourishing. It is also considered very restorative and may help support the repair of damaged or irritated skin. Because it is light and tends to absorb quickly, it can be a good fit for oilier skin types as well."
      },
      {
        "type": "h3",
        "text": "Helps reduce the look of dark circles"
      },
      {
        "type": "p",
        "text": "Watermelon seed oil can be very effective in helping reduce the appearance of dark circles and discoloration around the eyes. It contains significant amounts of vitamin E, which is considered important for this concern."
      },
      {
        "type": "p",
        "text": "Vitamin E is a powerful antioxidant. By helping fight free-radical damage and supporting circulation in the area, it can contribute to a brighter-looking under-eye appearance."
      },
      {
        "type": "h3",
        "text": "Detox-supportive"
      },
      {
        "type": "p",
        "text": "Some sources suggest that topical or internal use of this oil may support skin detoxification by helping clear pores and supporting liver function. Watermelon is widely associated with detox routines, so it is reasonable that its seed oil is also linked with similar benefits. When applied to the skin, it can help lift impurities and support a cleaner-looking complexion."
      },
      {
        "type": "h3",
        "text": "Anti-aging support"
      },
      {
        "type": "p",
        "text": "With antioxidant compounds such as phenolics, lycopene, and carotenoids, this oil may help reduce the appearance of wrinkles and the look of uneven pigmentation."
      },
      {
        "type": "p",
        "text": "Because it is rich in omega fatty acids, watermelon seed oil is often considered a supportive ingredient for a more youthful-looking glow. With regular nighttime use, it may help soften the appearance of fine lines while absorbing well for a smoother-looking finish."
      },
      {
        "type": "h3",
        "text": "Anti-inflammatory support"
      },
      {
        "type": "p",
        "text": "Applying watermelon seed oil to inflamed-looking areas—such as those prone to psoriasis, rosacea, eczema, or acne marks—may help soothe irritation and support skin comfort."
      }
    ]
  },
  {
    "id": "plum-kernel-oil",
    "image": "/blog2.webp",
    "title": "Plum Kernel Oil and Skin",
    "excerpt": "A pure oil cold-pressed from the kernels of French Ente plum—silky feel, strong antioxidants, and quick absorption.",
    "blocks": [
      {
        "type": "p",
        "text": "Plum oil, also known as plum kernel oil, is a pure oil extracted by cold-pressing the kernels (seeds) of the French Ente plum."
      },
      {
        "type": "p",
        "text": "This rich oil moisturizes the skin while leaving a non-sticky, silky feel. It absorbs beautifully and does not leave an uncomfortable tacky residue. Because it contains essential fatty acids that act as powerful antioxidants—helping protect the skin from free-radical damage—it is highly nourishing. It may also help support repair and a more youthful, radiant appearance."
      },
      {
        "type": "p",
        "text": "When used topically, the emollient nature of plum kernel oil can help reduce flaking, support moisture retention, and improve the look of dry patches. It is also often mentioned in the context of inflammatory skin concerns such as rosacea, psoriasis, and eczema."
      },
      {
        "type": "p",
        "text": "Plum kernel oil absorbs quickly and has a very fine texture that can suit oilier skin types as well. Thanks to its texture and antioxidant profile, it is often considered ideal for maintaining a youthful-looking, luminous complexion."
      },
      {
        "type": "p",
        "text": "Rich in Omega-6 and oleic acid, plum kernel oil supports hydration and nourishment. Vitamins A and E naturally present in the oil may help support skin renewal and collagen-related processes, helping soften the appearance of fine lines and wrinkles over time."
      },
      {
        "type": "p",
        "text": "Oxidation is a chemical reaction that can release free radicals and trigger chain reactions that may damage skin cells. Antioxidants such as tocopherols (vitamin E) can help stop these chain reactions."
      }
    ]
  },
  {
    "id": "coconut-oil",
    "image": "/blog3.webp",
    "title": "Coconut Oil and Skin",
    "excerpt": "Deep moisturising, antibacterial support, and collagen-related benefits—traditional island use meets modern skincare.",
    "blocks": [
      {
        "type": "p",
        "text": "Until relatively recently, the benefits of coconut oil were mostly known to people living in regions where coconuts grow."
      },
      {
        "type": "p",
        "text": "It was like a well-kept secret. People in those regions used it for cooking as well as for skin and hair care—often out of necessity. The remarkable health and longevity associated with island communities that used coconut oil has become widely known."
      },
      {
        "type": "h3",
        "text": "Coconut oil is an excellent skin moisturiser"
      },
      {
        "type": "p",
        "text": "It can penetrate skin pores easily and leave little residue, supporting deep, comprehensive moisturising. Some studies on dry skin suggest coconut oil may help increase skin moisture and reduce eczema symptoms. Even if you have oily skin, you may still benefit from hydration—excess sebum production can sometimes be related to insufficient hydration. However, too much sebum can contribute to clogged pores and acne, especially when dry, flaky skin creates keratin plugs in follicles."
      },
      {
        "type": "h3",
        "text": "Antibacterial and antimicrobial support"
      },
      {
        "type": "p",
        "text": "The antibacterial properties of coconut oil may help protect the skin from potential pathogens and reduce the risk of bacterial infections that can worsen acne. Its antimicrobial effect is also often mentioned for supporting protection against fungal concerns on the skin."
      },
      {
        "type": "p",
        "text": "Coconut oil can help the face look smoother. Collagen—an important structural protein in deeper layers of the skin—helps maintain elasticity and smoothness, but it can be affected by UV exposure, pollution, smoking, and physical injury. Supporting timely repair is important. Coconut oil has been found to penetrate deeper layers, and its triglycerides may help attract protein molecules, supporting repair processes in the collagen layer."
      },
      {
        "type": "p",
        "text": "Premature aging is often linked to oxidative stress from UV exposure, environmental pollution, and skin damage caused by harsh chemicals or rough handling. Coconut oil may help reduce the impact of early aging in multiple ways. It can act as a gentle moisturiser that supports the skin without abrasive shedding."
      }
    ]
  },
  {
    "id": "skin-and-liver-function",
    "image": "/blog4.webp",
    "title": "Skin and Liver Function",
    "excerpt": "Skin reflects internal health; the liver plays a central role in detoxification and lipid metabolism.",
    "blocks": [
      {
        "type": "p",
        "text": "People can cover unwanted facial concerns—such as spots—with makeup or powder; however, most people would prefer naturally bright, fresh-looking skin with minimal cosmetics."
      },
      {
        "type": "p",
        "text": "Skin often reflects the body’s internal state. If underlying causes—especially liver-related issues—are not addressed, even expensive products and modern treatments such as microdermabrasion may fail to provide lasting results. In fact, the liver is considered key for skin health."
      },
      {
        "type": "h3",
        "text": "What makes liver function special?"
      },
      {
        "type": "p",
        "text": "The liver is one of the body’s most important detoxifying organs. The body is exposed to many toxins from air, water, and food. If these toxins are not eliminated, disease can arise. The liver essentially purifies nutrients and separates them from harmful substances."
      },
      {
        "type": "p",
        "text": "A healthy liver separates toxic substances from nourishing ones so the body can eliminate them via urine and sweating. When the liver does not function well, skin issues such as acne, comedones, pimples, and macules may appear. Another major liver function is breaking down lipids and converting them into other components. The liver is the largest gland in the body. Its best-known role is acting like a waste collector in a toxin-filled world. The right supplements can not only optimise overall liver function but also support the organ’s own metabolism."
      }
    ]
  },
  {
    "id": "skin-structure-and-function",
    "image": "/blog5.webp",
    "title": "Skin Structure and Function",
    "excerpt": "Epidermis, dermis, the protective barrier, and the skin’s core roles—its building blocks and daily work.",
    "blocks": [
      {
        "type": "p",
        "text": "Skin is the largest organ in the body and protects it from harmful external factors. The skin is generally composed of two main layers."
      },
      {
        "type": "h3",
        "text": "Epidermis"
      },
      {
        "type": "p",
        "text": "This is the upper layer of the skin with multiple sub-layers. The outermost layer contains tightly packed dead cells called the stratum corneum, often referred to as the “tough layer” of the epidermis."
      },
      {
        "type": "p",
        "text": "Cells in the stratum corneum act like a physical barrier that protects the body against the entry of harmful chemicals and microbes."
      },
      {
        "type": "h3",
        "text": "Dermis"
      },
      {
        "type": "p",
        "text": "This layer sits beneath the epidermis. Its function is to give the skin firmness and elasticity."
      },
      {
        "type": "p",
        "text": "The dermis layer includes:"
      },
      {
        "type": "ul",
        "items": [
          "Collagen protein fibers that strengthen the skin as key structural components.",
          "Elastin protein fibers that give the skin its elasticity.",
          "A gel-like substance (matrix gel) that helps retain water in the skin. The matrix is rich in polysaccharides. With age, “collagen biosynthesis” may be adversely affected, which can reduce the matrix gel and disrupt the skin’s specific structure. Together, these changes can cause thinning, laxity, and sagging—leading to the appearance of wrinkles."
        ]
      },
      {
        "type": "h3",
        "text": "Functions of the skin"
      },
      {
        "type": "p",
        "text": "Many sources describe skin functions under two categories: sensation and protection. However, Rejuline believes there is another important area in which the skin plays a leading role: characterisation and beauty. Skin color and type help us distinguish individuals."
      },
      {
        "type": "p",
        "text": "Fingerprints are also part of the skin."
      },
      {
        "type": "p",
        "text": "Some functions are listed below in more detail:"
      },
      {
        "type": "ul",
        "items": [
          "Prevents dehydration",
          "Helps prevent infection",
          "Acts as a physical barrier against injury",
          "Protects against ultraviolet radiation injury",
          "Thermoregulation",
          "Metabolism: The skin has its own metabolic function. Approximately 20% of energy output can be allocated to metabolic changes."
        ]
      }
    ]
  },
  {
    "id": "metabolism-and-skin",
    "image": "/blog6.webp",
    "title": "Metabolism and Skin",
    "excerpt": "Catabolism and anabolism; metabolic rate with age; skin metabolism and a care recommendation.",
    "blocks": [
      {
        "type": "p",
        "text": "The word metabolism comes from the Greek “μεταβολή” and roughly means “change.”"
      },
      {
        "type": "p",
        "text": "In the definition of metabolism, “change” refers to the life-sustaining chemical transformations that take place in the cells of all living organisms."
      },
      {
        "type": "p",
        "text": "Your body metabolism consists of two parts carefully regulated by the body so they work in harmony:"
      },
      {
        "type": "p",
        "text": "Catabolism: the breakdown of food components into simpler forms used to produce energy and provide basic building blocks for growth and repair."
      },
      {
        "type": "p",
        "text": "Anabolism: the repair and rebuilding process; anabolism requires energy from the food and supplements we take."
      },
      {
        "type": "p",
        "text": "When these processes slow down, negative outcomes can be felt."
      },
      {
        "type": "p",
        "text": "Research suggests that in adults, metabolic rate may be about 5% lower than in younger adults. The exact cause is not fully known, but researchers propose it may be due to the loss of metabolically active organ tissue or a reduced metabolic rate in muscle tissue. The steepest decline is observed in men over 40 and women over 50."
      },
      {
        "type": "h3",
        "text": "Skin metabolism"
      },
      {
        "type": "p",
        "text": "When metabolism works efficiently, skin cells communicate well and respond to each other’s signals. Practically, this means your skin’s metabolic rate supports natural shedding, partial repair of UV-related damage, and collagen production. Like everything else, metabolic rate slows down with age."
      },
      {
        "type": "p",
        "text": "Smoking, sun exposure, and external stressors such as sugar can also contribute to a decline in skin metabolic rate."
      },
      {
        "type": "p",
        "text": "Slower skin metabolism can contribute to fine lines and wrinkles, uneven pigmentation, dryness, and dullness."
      },
      {
        "type": "h3",
        "text": "To support skin metabolism"
      },
      {
        "type": "p",
        "text": "We believe a comprehensive skincare protocol supported by the right supplements can be one of the best things you can do for your skin and body."
      }
    ]
  }
] as BlogPost[],
  tr: [
  {
    "id": "karpuz-cekirdegi",
    "image": "/blog1.webp",
    "title": "Karpuz Çekirdeği Yağı ve Cilt",
    "excerpt": "Karpuz çekirdeği yağı Ootanga yağı ve Kalahari yağı olarak da bilinir; Omega 6 ve Omega 9 açısından zengin, hafif ve besleyici bir yağdır.",
    "blocks": [
      {
        "type": "p",
        "text": "Karpuz çekirdeği yağı aynı zamanda Ootanga yağı ve Kalahari yağı olarak da bilinir. Afrika’da karpuz çekirdekleri içerdikleri son derece besleyici yağdan dolayı değerlidir."
      },
      {
        "type": "p",
        "text": "Çekirdekler geleneksel yolla meyveden ayrılır ve dışarıda güneş altında kurutulur. Kurutulduktan sonra, faydalı yağın çıkartılması için sıkılırlar. Karpuz çekirdeği yağı Omega 6 ve Omega 9 temel yağ asitleri bakımından müthiş zengindir, bu da onu çok besleyici bir yağ haline getirir. Karpuz çekirdeği yağı ayrıca son derece sağaltıcıdır ve hasarlı, tahriş olmuş cildin onarımına yardımcı olur. Karpuz çekirdeği yağı hafif kurumaya yatkın olduğundan, yağlı ciltler için idealdir."
      },
      {
        "type": "h3",
        "text": "Koyu halkaları giderir!"
      },
      {
        "type": "p",
        "text": "Karpuz çekirdeği yağı göz etrafındaki koyu halka ve morlukları azaltmada ve gidermede müthiş etkilidir. Ciddi miktarda, halkaların giderilmesinde kritik öneme sahip olan, E vitamini içerir."
      },
      {
        "type": "p",
        "text": "E vitamini güçlü bir antioksidandır; serbest radikal zararlarıyla savaşarak ve bölgede kan dolaşımını sağlayarak koyu halkaların giderilmesine katkıda bulunur."
      },
      {
        "type": "h3",
        "text": "Detoksifiyan!"
      },
      {
        "type": "p",
        "text": "Araştırmalara göre bu yağın lokal ya da içten kullanımı, gözenekleri açmak ve karaciğer işlevlerini harekete geçirmek yoluyla cildi detoksifiye etmektedir. Karpuz genel olarak detoks işlemi için müthiştir; dolayısıyla aynı etkiyi cildinizde de göstermeleri son derece mantıklıdır. Cilde uygulandığında, kirleri çıkararak ve cildi içeriden temizleyecek şekilde çalışır."
      },
      {
        "type": "h3",
        "text": "Yaşlanma önleyici!"
      },
      {
        "type": "p",
        "text": "Fenol bileşikleri, lisopen ve karotenoid gibi çok sayıda antioksidan içeren bu yağ, kırışık görünümünü ve cilt lekelerini azaltmaya yardımcı olur."
      },
      {
        "type": "p",
        "text": "Karpuz çekirdeği yağı omega yağ asitleri bakımından zengindir; bu özelliği onu yaşlanma karşıtı etken bir madde haline getirir. Geceleri düzenli kullanımı kırışıkların ve ince çizgilerin azaltılmasına yardımcı olurken, cildin derinine de nüfuz ederek daha genç bir parıltı sağlar."
      },
      {
        "type": "h3",
        "text": "Antienflamatuvar!"
      },
      {
        "type": "p",
        "text": "Karpuz çekirdeği yağını sedef, gül hastalığı, egzama veya akne lekeleri gibi iltihaplı bölgelere uygulamak, tahrişi azaltır ve iltihaba neden olan enfeksiyonun tedavi edilmesine yardımcı olur."
      }
    ]
  },
  {
    "id": "erik-cekirdegi",
    "image": "/blog2.webp",
    "title": "Erik Çekirdeği Yağı ve Cilt",
    "excerpt": "Fransız Ente Eriğinin çekirdeklerinden soğuk sıkım ile elde edilen saf yağ; ipeksi his, güçlü antioksidanlar ve hızlı emilim.",
    "blocks": [
      {
        "type": "p",
        "text": "Erik tohumu yağı veya erik çekirdeği yağı olarak da bilinen erik yağı, Fransız Ente Eriğinin çekirdeklerinden ya da tohumlarından soğuk sıkım tekniği ile çıkarılan saf bir yağdır."
      },
      {
        "type": "p",
        "text": "Bu zengin yağ, cildi nemlendiren, yapışık olmayan ipeksi bir his verir. Erik çekirdeği yağı egzotik ve zengin bir yağdır; cilde mükemmel nüfuz eder ve rahatsız edici yapışkan bir his bırakmaz. Cildin parlak ve sağlıklı olmasında kilit rol oynayan ve cildi zararlı serbest radikallerden koruyan güçlü antioksidan görevi gören temel yağ asitlerini çokça içerdiğinden, son derece besleyicidir. Ayrıca cildin yaşlanmasını önlerken cildi onarmaya yardımcı olur; cildin genç ve parlak görünmesini sağlar."
      },
      {
        "type": "p",
        "text": "Lokal olarak uygulandığında, erik çekirdeği yağının yumuşatıcı özelliği cildin dökülmesini ve nemlenmesini sağlar, cilt nemini korur, kuru cilt lekeleri bertaraf edilir ve gül hastalığı, sedef ve egzama gibi enflamatuvar sorunlar giderilir."
      },
      {
        "type": "p",
        "text": "Erik çekirdeği yağı hızla emilir ve yağlı cilt tiplerinin kullanımına uygun çok ince bir dokuya sahiptir. Dokusu ve yaşlandırmayı önleyici özelliği sayesinde, erik çekirdeği yağı cildi genç ve parlak tutmak için idealdir."
      },
      {
        "type": "p",
        "text": "Omega-6 ve oleik asit açısından zengin olan erik çekirdeği yağı, cildin nemlendirilmesi ve beslenmesine yardımcı olurken, yağ içeriğindeki A ve E vitaminleri deri hücrelerinin yenilenmesini ve kollajen üretimini artırarak ince çizgilerin ve kırışıkların azaltılmasına yardımcı olur."
      },
      {
        "type": "p",
        "text": "Oksidasyon serbest radikaller açığa çıkarabilen, dolayısıyla deri hücrelerine zarar verebilecek zincirleme reaksiyonlara sebebiyet verebilen bir kimyasal reaksiyondur. Tokoferoller veya E vitamini gibi antioksidanlar bu zincirleme reaksiyonları sona erdirir."
      }
    ]
  },
  {
    "id": "hindistancevizi",
    "image": "/blog3.webp",
    "title": "Hindistancevizi Yağı ve Cilt",
    "excerpt": "Derin nemlendirme, antibakteriyel etki ve kollajen desteği — tropikal ada geleneğinden modern cilt bakımına.",
    "blocks": [
      {
        "type": "p",
        "text": "Yakın döneme kadar, hindistancevizi yağının faydaları yalnızca hindistancevizi yetişen bölgelerdeki insanlar tarafından biliniyordu."
      },
      {
        "type": "p",
        "text": "Çok iyi saklanan bir sır gibiydi. Söz konusu insanlar, seçimlerinden mecbur oldukları için bu yağı yemek pişirmede ve cilt ve saç bakımında kullanıyorlardı. Hindistancevizi yağı kullanan ada halklarının müthiş sağlığı ve uzun ömrü bugün herkesçe biliniyor."
      },
      {
        "type": "h3",
        "text": "Hindistancevizi müthiş bir cilt nemlendiricidir"
      },
      {
        "type": "p",
        "text": "Cilt gözeneklerine kolayca sızar ve herhangi bir kalıntı bırakmaz; böylece derinden ve bütünlüklü bir nemlendirme sağlar. Kuru ciltli kişiler üzerinde yapılan çalışmalara göre, hindistancevizi yağı cildin nem içeriğini artırabilir. Ayrıca egzama semptomlarını azaltır. Yağlı bir cildiniz olsa bile bu yağın nemlendirici etkisinden yararlanabilirsiniz. Aşırı sebum üretimi çoğu zaman uygunsuz cilt hidrasyonundan kaynaklanır; bu, vücudun daha fazla dehidrasyonu önlemek için bizzat yaptığı bir iştir. Ancak ekstra sebum salgılanması komedon oluşumu ve akne gibi cilt sorunlarına yol açabilir; özellikle kuru ve pul pul olan ciltler, foliküller üzerinde kolayca keratin buşonları üretir."
      },
      {
        "type": "h3",
        "text": "Anti-bakteriyel ve anti-mikrobiyal koruma"
      },
      {
        "type": "p",
        "text": "Hindistancevizi yağının anti-bakteriyel özellikleri cildi potansiyel patojenlere karşı korur. Daha da önemlisi, akneyi daha kötü hale getiren bakteriyel enfeksiyon riskini azaltır. Hindistancevizi yağının anti-mikrobiyal etkisi, ciltteki mantar enfeksiyonunu dahi önleyebilir."
      },
      {
        "type": "p",
        "text": "Hindistancevizi yağı yüzün pürüzsüz ve kırışıksız olmasını sağlar. Derinin iç katmanlarındaki yapısal bir protein olan kollajen, cildi esnek ve pürüzsüz tutar. UV ışınları, kirlilik, sigara ve fiziksel yaralanma gibi etkiler sonucu bozulabilir. Bozulmanın etkilerini gidermek adına kollajenin yenilenmesi gerekir. Hindistancevizi yağının cildin derinliklerine nüfuz edebildiği bulunmuştur. Yağdaki trigliseritler protein moleküllerini kendilerine çekerek, kollajen tabakasının vaktinde onarılmasını sağlar."
      },
      {
        "type": "p",
        "text": "Cildin erken yaşlanması UV ışınları, çevre kirliliği, ayrıca özensiz taşıma ve sert kimyasal kullanımı sonucu ciltte oluşan yaralanmalardan kaynaklanan oksidasyon stresinin sonucudur. Hindistancevizi yağı erken yaşlanmayı farklı yollardan önler. Cilt üzerinde bir nemlendirici gibi naziktir ve cildi aşındırmadan dökülür."
      }
    ]
  },
  {
    "id": "cilt-karaciger",
    "image": "/blog4.webp",
    "title": "Cilt ve Karaciğer Fonksiyonu",
    "excerpt": "Cilt, iç sağlığın aynasıdır; karaciğer detoks ve lipit metabolizmasında merkezi rol oynar.",
    "blocks": [
      {
        "type": "p",
        "text": "İnsanlar yüzlerindeki lekeler gibi istenmeyen unsurları makyaj veya pudrayla kapatabilir; ancak minimum kozmetik kullanarak parlak ve ferah bir cilde sahip olmayı herkes tercih edecektir."
      },
      {
        "type": "p",
        "text": "Cilt esasen vücudun iç durumunu gösterir. Ana sebep, bilhassa karaciğer sorunları çözülmemişse, ünlü markaların pahalı ürünleri ve mikro-dermabrazyon gibi güncel tedavi yöntemleri bile kalıcı çözüm sağlayamaz. Aslına bakıldığında, karaciğer cilt sağlığında kilit öneme sahiptir."
      },
      {
        "type": "h3",
        "text": "Karaciğer işlevini özel kılan nedir?"
      },
      {
        "type": "p",
        "text": "Karaciğer vücuttaki en önemli detoksifiyan organdır. Vücudunuz hava, su ve gıdalardan gelen çok çeşitli toksinlere maruz kalır. Bu toksinler vücuttan atılmazsa, hastalıklar ortaya çıkar. Karaciğer esasen besleyicileri arıtır ve bunları zararlı maddelerden ayırır."
      },
      {
        "type": "p",
        "text": "Sağlıklı bir karaciğer zehirli maddeleri besleyici olanlardan ayırır; böylece vücut bunları idrar ve terleme yoluyla dışarı atabilir. Karaciğer düzgün çalışmazsa ciltte akne, komedon, sivilce ve makül oluşur. Karaciğerin bir diğer önemli işlevi, lipitleri parçalamak ve bunları başka bileşenlere dönüştürmektir. Karaciğer vücuttaki en büyük bezdir. En iyi bilinen işlevi, toksinlerle dolu bir dünyada çöp toplayıcı görevi yapmasıdır. Doğru takviyeler karaciğer genel işlevini en iyi hale getirmekle kalmaz, organın kendi metabolizmasını da destekler."
      }
    ]
  },
  {
    "id": "cilt-yapisi",
    "image": "/blog5.webp",
    "title": "Cildin Yapısı Ve İşlevi",
    "excerpt": "Epiderm, dermis, koruyucu bariyer ve cildin temel işlevleri — yapı taşları ve günlük rolü.",
    "blocks": [
      {
        "type": "p",
        "text": "Cilt/deri vücudumuzdaki en büyük organdır ve onu zararlı dış maddelere karşı korur. Deri temel olarak iki katmandan oluşur."
      },
      {
        "type": "h3",
        "text": "Epiderm (üstderi)"
      },
      {
        "type": "p",
        "text": "Derinin farklı katmanlar içeren üst tabakasıdır. Üstderinin dış katmanında bir araya sıkıştırılmış, Stratum corneum adlı ölü hücreler bulunur ve bunlara üstderinin ‘sert katmanı’ denir."
      },
      {
        "type": "p",
        "text": "Stratum corneum’daki hücreler, zararlı kimyasalların ve mikropların girişine karşı vücudu koruyan fiziksel bir bariyer gibidir."
      },
      {
        "type": "h3",
        "text": "Dermis"
      },
      {
        "type": "p",
        "text": "Üstderinin altında bulunur. Bu katmanın işlevi, deriye sertlik ve esneklik vermektir."
      },
      {
        "type": "p",
        "text": "Dermis katmanı aşağıdakilerden oluşur:"
      },
      {
        "type": "ul",
        "items": [
          "Cildin temel bileşenleri olan ve onu güçlendiren kollajen protein lifleri.",
          "Cilde esnekliğini veren elastin protein lifleri.",
          "Ciltte suyun tutulmasını sağlayan jel-benzeri madde (matris jeli). Matris polisakkarit bakımından zengindir. İlerleyen yaş “kollajen biyosentezini” olumsuz etkileyebilir; bu etkiler Matris jelini azaltır ve cildin spesifik yapısını bozar. Tüm bunlar bir araya geldiğinde derinin incelmesine, gevşemesine ve sarkmasına sebep olurlar; sonuçta kırışıklıklar ortaya çıkar."
        ]
      },
      {
        "type": "h3",
        "text": "Cildin işlevleri"
      },
      {
        "type": "p",
        "text": "Tüm kaynaklarda cildin işlevleri duyum ve koruma olmak üzere iki kategori altında açıklanmıştır. Ancak Rejuline, cildin başrolde olduğu bir diğer önemli alanın varlığına inanır: karakterizasyon ve güzellik. Derinin rengi ve türü, insanları ayırt etmemize yardımcı olur."
      },
      {
        "type": "p",
        "text": "“Parmak izi” de deriye aittir."
      },
      {
        "type": "p",
        "text": "Bazı işlevler ayrıntılı olarak aşağıda belirtilmiştir:"
      },
      {
        "type": "ul",
        "items": [
          "Dehidrasyonu önler",
          "Enfeksiyonu önler",
          "Deri, yaralanmalara karşı fiziksel bir bariyerdir",
          "Ultraviyole ışığı yaralanmasına karşı korur",
          "Termoregülasyon",
          "Metabolizma: Deri bizzat bir metabolik işleve sahiptir. Enerji çıktısının yaklaşık %20’si metabolik değişimlere gider."
        ]
      }
    ]
  },
  {
    "id": "metabolizma-cilt",
    "image": "/blog6.webp",
    "title": "Metabolizma ve Cilt",
    "excerpt": "Katabolizma ve anabolizma; yaşla metabolizma hızı; cilt metabolizması ve bakım önerisi.",
    "blocks": [
      {
        "type": "p",
        "text": "Metabolizma, Yunanca ‘μεταβολή’ sözcüğünden türemiştir ve kabaca ‘değişim’ anlamına gelir."
      },
      {
        "type": "p",
        "text": "Metabolizma tanımında geçen değişim, tüm canlı organizmaların hücrelerinde meydana gelen, hayatı devam ettirici metabolik kimyasal dönüşümler anlamına gelir."
      },
      {
        "type": "p",
        "text": "Vücut metabolizmanız, uyumlu çalışmaları için vücut tarafından dikkatli biçimde düzenlenen iki parçadan oluşur:"
      },
      {
        "type": "p",
        "text": "Katabolizma: Gıda bileşenlerinin enerji üretmek ve hem büyüme hem onarım için temel yapıtaşlarını sağlamakta kullanılacak daha basit formlara parçalanmasıdır."
      },
      {
        "type": "p",
        "text": "Anabolizma: Onarım ve yeniden yapım süreci; anabolizma, aldığımız gıda ve eklerden gelen enerjiye ihtiyaç duyar."
      },
      {
        "type": "p",
        "text": "Bu süreçler yavaşladığında olumsuz sonuçları hissedilebilir."
      },
      {
        "type": "p",
        "text": "Araştırmalara göre yetişkinlerde metabolizma hızı, daha genç yetişkinlerdekine göre %5 daha düşük olabilir. Bunun sebebi kesin olarak bilinmemekle beraber, araştırmacılara göre metabolik açıdan aktif organ dokusunun kaybından veya kas dokusundaki metabolizma hızının azalmasından kaynaklanıyor olabilir. En hızlı düşüş 40 yaş üstü erkeklerde ve 50 yaş üstü kadınlarda gözlenmektedir."
      },
      {
        "type": "h3",
        "text": "Cilt metabolizması"
      },
      {
        "type": "p",
        "text": "Metabolizmamız etkin bir şekilde çalıştığında, deri hücreleri birbiriyle iyi iletişim kurarak birbirlerinin sinyallerine cevap verir ve karşılıklı tepki gösterirler. Pratik anlamda bu, cildinizin metabolizma hızının hücrelerinizin kendi kendine dökülmesini sağladığı, yani her tür UV hasarının kısmen tamir edildiği ve deri tarafından kollajen üretildiği manasına gelir. Her şeyde olduğu gibi, metabolizma hızı da yaşla birlikte yavaşlar."
      },
      {
        "type": "p",
        "text": "Cildin metabolizma hızının düşmesinde sigara içmek, güneşe maruz kalmak ve şeker gibi dış saldırganlar da etkili olabilir."
      },
      {
        "type": "p",
        "text": "Yavaş cilt metabolizması ince çizgi ve kırışıklıklar, cilt lekeleri, kuru cilt ve matlık oluşturur."
      },
      {
        "type": "h3",
        "text": "Cilt metabolizmasını güçlendirmek için!"
      },
      {
        "type": "p",
        "text": "Doğru takviyelerle desteklenmiş kapsamlı bir cilt bakım protokolünün, cilt ve vücut için yapılabilecek en iyi şey olduğuna inanıyoruz."
      }
    ]
  }
] as BlogPost[],
};
