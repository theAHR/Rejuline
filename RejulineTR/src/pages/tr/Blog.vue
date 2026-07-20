<template>
  <section class="blog-page">

    <div class="post-grid">
      <article v-for="post in posts" :key="post.id" class="post-card">
        <div class="post-thumb">
          <img :src="post.image" :alt="post.title" loading="lazy" />
        </div>
        <div class="post-body">
          <h2>{{ post.title }}</h2>
          <p class="excerpt">{{ post.excerpt }}</p>
          <button type="button" class="read-more" @click="openPost(post)">
            Devamı »
          </button>
        </div>
      </article>
    </div>

    <div
      v-if="activePost"
      class="dialog-backdrop"
      role="presentation"
      @click.self="closePost"
    >
      <div
        class="dialog-panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="dialogTitleId"
      >
        <button type="button" class="dialog-close" aria-label="Kapat" @click="closePost">
          ×
        </button>
        <div class="dialog-layout">
          <main class="dialog-main">
            <div class="dialog-thumb">
              <img :src="activePost.image" :alt="activePost.title" />
            </div>
            <h2 :id="dialogTitleId" class="dialog-title">{{ activePost.title }}</h2>
            <div class="dialog-content">
              <template v-for="(block, i) in activePost.blocks" :key="i">
                <p v-if="block.type === 'p'" class="dialog-p">{{ block.text }}</p>
                <h3 v-else-if="block.type === 'h3'" class="dialog-h3">{{ block.text }}</h3>
                <ul v-else-if="block.type === 'ul'" class="dialog-ul">
                  <li v-for="(item, j) in block.items" :key="j">{{ item }}</li>
                </ul>
              </template>
            </div>
          </main>

          <aside class="dialog-aside" aria-label="Diğer yazılar">
            <div class="aside-head">
              <div class="aside-title">Diğer yazılar</div>
              <div class="aside-sub">Seçip hızlıca geçiş yapabilirsiniz</div>
            </div>

            <div class="aside-list">
              <button
                v-for="post in sidebarPosts"
                :key="post.id"
                type="button"
                class="aside-item"
                @click="openPost(post)"
              >
                <img :src="post.image" :alt="post.title" class="aside-thumb" loading="lazy" />
                <div class="aside-text">
                  <div class="aside-item-title">{{ post.title }}</div>
                  <div class="aside-item-excerpt">{{ post.excerpt }}</div>
                </div>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

const posts = [
  {
    id: 'karpuz-cekirdegi',
    image: '/blog1.webp',
    title: 'Karpuz Çekirdeği Yağı ve Cilt',
    excerpt:
      'Karpuz çekirdeği yağı Ootanga yağı ve Kalahari yağı olarak da bilinir; Omega 6 ve Omega 9 açısından zengin, hafif ve besleyici bir yağdır.',
    blocks: [
      {
        type: 'p',
        text:
          'Karpuz çekirdeği yağı aynı zamanda Ootanga yağı ve Kalahari yağı olarak da bilinir. Afrika’da karpuz çekirdekleri içerdikleri son derece besleyici yağdan dolayı değerlidir.',
      },
      {
        type: 'p',
        text:
          'Çekirdekler geleneksel yolla meyveden ayrılır ve dışarıda güneş altında kurutulur. Kurutulduktan sonra, faydalı yağın çıkartılması için sıkılırlar. Karpuz çekirdeği yağı Omega 6 ve Omega 9 temel yağ asitleri bakımından müthiş zengindir, bu da onu çok besleyici bir yağ haline getirir. Karpuz çekirdeği yağı ayrıca son derece sağaltıcıdır ve hasarlı, tahriş olmuş cildin onarımına yardımcı olur. Karpuz çekirdeği yağı hafif kurumaya yatkın olduğundan, yağlı ciltler için idealdir.',
      },
      { type: 'h3', text: 'Koyu halkaları giderir!' },
      {
        type: 'p',
        text:
          'Karpuz çekirdeği yağı göz etrafındaki koyu halka ve morlukları azaltmada ve gidermede müthiş etkilidir. Ciddi miktarda, halkaların giderilmesinde kritik öneme sahip olan, E vitamini içerir.',
      },
      {
        type: 'p',
        text:
          'E vitamini güçlü bir antioksidandır; serbest radikal zararlarıyla savaşarak ve bölgede kan dolaşımını sağlayarak koyu halkaların giderilmesine katkıda bulunur.',
      },
      { type: 'h3', text: 'Detoksifiyan!' },
      {
        type: 'p',
        text:
          'Araştırmalara göre bu yağın lokal ya da içten kullanımı, gözenekleri açmak ve karaciğer işlevlerini harekete geçirmek yoluyla cildi detoksifiye etmektedir. Karpuz genel olarak detoks işlemi için müthiştir; dolayısıyla aynı etkiyi cildinizde de göstermeleri son derece mantıklıdır. Cilde uygulandığında, kirleri çıkararak ve cildi içeriden temizleyecek şekilde çalışır.',
      },
      { type: 'h3', text: 'Yaşlanma önleyici!' },
      {
        type: 'p',
        text:
          'Fenol bileşikleri, lisopen ve karotenoid gibi çok sayıda antioksidan içeren bu yağ, kırışık görünümünü ve cilt lekelerini azaltmaya yardımcı olur.',
      },
      {
        type: 'p',
        text:
          'Karpuz çekirdeği yağı omega yağ asitleri bakımından zengindir; bu özelliği onu yaşlanma karşıtı etken bir madde haline getirir. Geceleri düzenli kullanımı kırışıkların ve ince çizgilerin azaltılmasına yardımcı olurken, cildin derinine de nüfuz ederek daha genç bir parıltı sağlar.',
      },
      { type: 'h3', text: 'Antienflamatuvar!' },
      {
        type: 'p',
        text:
          'Karpuz çekirdeği yağını sedef, gül hastalığı, egzama veya akne lekeleri gibi iltihaplı bölgelere uygulamak, tahrişi azaltır ve iltihaba neden olan enfeksiyonun tedavi edilmesine yardımcı olur.',
      },
    ],
  },
  {
    id: 'erik-cekirdegi',
    image: '/blog2.webp',
    title: 'Erik Çekirdeği Yağı ve Cilt',
    excerpt:
      'Fransız Ente Eriğinin çekirdeklerinden soğuk sıkım ile elde edilen saf yağ; ipeksi his, güçlü antioksidanlar ve hızlı emilim.',
    blocks: [
      {
        type: 'p',
        text:
          'Erik tohumu yağı veya erik çekirdeği yağı olarak da bilinen erik yağı, Fransız Ente Eriğinin çekirdeklerinden ya da tohumlarından soğuk sıkım tekniği ile çıkarılan saf bir yağdır.',
      },
      {
        type: 'p',
        text:
          'Bu zengin yağ, cildi nemlendiren, yapışık olmayan ipeksi bir his verir. Erik çekirdeği yağı egzotik ve zengin bir yağdır; cilde mükemmel nüfuz eder ve rahatsız edici yapışkan bir his bırakmaz. Cildin parlak ve sağlıklı olmasında kilit rol oynayan ve cildi zararlı serbest radikallerden koruyan güçlü antioksidan görevi gören temel yağ asitlerini çokça içerdiğinden, son derece besleyicidir. Ayrıca cildin yaşlanmasını önlerken cildi onarmaya yardımcı olur; cildin genç ve parlak görünmesini sağlar.',
      },
      {
        type: 'p',
        text:
          'Lokal olarak uygulandığında, erik çekirdeği yağının yumuşatıcı özelliği cildin dökülmesini ve nemlenmesini sağlar, cilt nemini korur, kuru cilt lekeleri bertaraf edilir ve gül hastalığı, sedef ve egzama gibi enflamatuvar sorunlar giderilir.',
      },
      {
        type: 'p',
        text:
          'Erik çekirdeği yağı hızla emilir ve yağlı cilt tiplerinin kullanımına uygun çok ince bir dokuya sahiptir. Dokusu ve yaşlandırmayı önleyici özelliği sayesinde, erik çekirdeği yağı cildi genç ve parlak tutmak için idealdir.',
      },
      {
        type: 'p',
        text:
          'Omega-6 ve oleik asit açısından zengin olan erik çekirdeği yağı, cildin nemlendirilmesi ve beslenmesine yardımcı olurken, yağ içeriğindeki A ve E vitaminleri deri hücrelerinin yenilenmesini ve kollajen üretimini artırarak ince çizgilerin ve kırışıkların azaltılmasına yardımcı olur.',
      },
      {
        type: 'p',
        text:
          'Oksidasyon serbest radikaller açığa çıkarabilen, dolayısıyla deri hücrelerine zarar verebilecek zincirleme reaksiyonlara sebebiyet verebilen bir kimyasal reaksiyondur. Tokoferoller veya E vitamini gibi antioksidanlar bu zincirleme reaksiyonları sona erdirir.',
      },
    ],
  },
  {
    id: 'hindistancevizi',
    image: '/blog3.webp',
    title: 'Hindistancevizi Yağı ve Cilt',
    excerpt:
      'Derin nemlendirme, antibakteriyel etki ve kollajen desteği — tropikal ada geleneğinden modern cilt bakımına.',
    blocks: [
      {
        type: 'p',
        text:
          'Yakın döneme kadar, hindistancevizi yağının faydaları yalnızca hindistancevizi yetişen bölgelerdeki insanlar tarafından biliniyordu.',
      },
      {
        type: 'p',
        text:
          'Çok iyi saklanan bir sır gibiydi. Söz konusu insanlar, seçimlerinden mecbur oldukları için bu yağı yemek pişirmede ve cilt ve saç bakımında kullanıyorlardı. Hindistancevizi yağı kullanan ada halklarının müthiş sağlığı ve uzun ömrü bugün herkesçe biliniyor.',
      },
      { type: 'h3', text: 'Hindistancevizi müthiş bir cilt nemlendiricidir' },
      {
        type: 'p',
        text:
          'Cilt gözeneklerine kolayca sızar ve herhangi bir kalıntı bırakmaz; böylece derinden ve bütünlüklü bir nemlendirme sağlar. Kuru ciltli kişiler üzerinde yapılan çalışmalara göre, hindistancevizi yağı cildin nem içeriğini artırabilir. Ayrıca egzama semptomlarını azaltır. Yağlı bir cildiniz olsa bile bu yağın nemlendirici etkisinden yararlanabilirsiniz. Aşırı sebum üretimi çoğu zaman uygunsuz cilt hidrasyonundan kaynaklanır; bu, vücudun daha fazla dehidrasyonu önlemek için bizzat yaptığı bir iştir. Ancak ekstra sebum salgılanması komedon oluşumu ve akne gibi cilt sorunlarına yol açabilir; özellikle kuru ve pul pul olan ciltler, foliküller üzerinde kolayca keratin buşonları üretir.',
      },
      { type: 'h3', text: 'Anti-bakteriyel ve anti-mikrobiyal koruma' },
      {
        type: 'p',
        text:
          'Hindistancevizi yağının anti-bakteriyel özellikleri cildi potansiyel patojenlere karşı korur. Daha da önemlisi, akneyi daha kötü hale getiren bakteriyel enfeksiyon riskini azaltır. Hindistancevizi yağının anti-mikrobiyal etkisi, ciltteki mantar enfeksiyonunu dahi önleyebilir.',
      },
      {
        type: 'p',
        text:
          'Hindistancevizi yağı yüzün pürüzsüz ve kırışıksız olmasını sağlar. Derinin iç katmanlarındaki yapısal bir protein olan kollajen, cildi esnek ve pürüzsüz tutar. UV ışınları, kirlilik, sigara ve fiziksel yaralanma gibi etkiler sonucu bozulabilir. Bozulmanın etkilerini gidermek adına kollajenin yenilenmesi gerekir. Hindistancevizi yağının cildin derinliklerine nüfuz edebildiği bulunmuştur. Yağdaki trigliseritler protein moleküllerini kendilerine çekerek, kollajen tabakasının vaktinde onarılmasını sağlar.',
      },
      {
        type: 'p',
        text:
          'Cildin erken yaşlanması UV ışınları, çevre kirliliği, ayrıca özensiz taşıma ve sert kimyasal kullanımı sonucu ciltte oluşan yaralanmalardan kaynaklanan oksidasyon stresinin sonucudur. Hindistancevizi yağı erken yaşlanmayı farklı yollardan önler. Cilt üzerinde bir nemlendirici gibi naziktir ve cildi aşındırmadan dökülür.',
      },
    ],
  },
  {
    id: 'cilt-karaciger',
    image: '/blog4.webp',
    title: 'Cilt ve Karaciğer Fonksiyonu',
    excerpt:
      'Cilt, iç sağlığın aynasıdır; karaciğer detoks ve lipit metabolizmasında merkezi rol oynar.',
    blocks: [
      {
        type: 'p',
        text:
          'İnsanlar yüzlerindeki lekeler gibi istenmeyen unsurları makyaj veya pudrayla kapatabilir; ancak minimum kozmetik kullanarak parlak ve ferah bir cilde sahip olmayı herkes tercih edecektir.',
      },
      {
        type: 'p',
        text:
          'Cilt esasen vücudun iç durumunu gösterir. Ana sebep, bilhassa karaciğer sorunları çözülmemişse, ünlü markaların pahalı ürünleri ve mikro-dermabrazyon gibi güncel tedavi yöntemleri bile kalıcı çözüm sağlayamaz. Aslına bakıldığında, karaciğer cilt sağlığında kilit öneme sahiptir.',
      },
      { type: 'h3', text: 'Karaciğer işlevini özel kılan nedir?' },
      {
        type: 'p',
        text:
          'Karaciğer vücuttaki en önemli detoksifiyan organdır. Vücudunuz hava, su ve gıdalardan gelen çok çeşitli toksinlere maruz kalır. Bu toksinler vücuttan atılmazsa, hastalıklar ortaya çıkar. Karaciğer esasen besleyicileri arıtır ve bunları zararlı maddelerden ayırır.',
      },
      {
        type: 'p',
        text:
          'Sağlıklı bir karaciğer zehirli maddeleri besleyici olanlardan ayırır; böylece vücut bunları idrar ve terleme yoluyla dışarı atabilir. Karaciğer düzgün çalışmazsa ciltte akne, komedon, sivilce ve makül oluşur. Karaciğerin bir diğer önemli işlevi, lipitleri parçalamak ve bunları başka bileşenlere dönüştürmektir. Karaciğer vücuttaki en büyük bezdir. En iyi bilinen işlevi, toksinlerle dolu bir dünyada çöp toplayıcı görevi yapmasıdır. Doğru takviyeler karaciğer genel işlevini en iyi hale getirmekle kalmaz, organın kendi metabolizmasını da destekler.',
      },
    ],
  },
  {
    id: 'cilt-yapisi',
    image: '/blog5.webp',
    title: 'Cildin Yapısı Ve İşlevi',
    excerpt:
      'Epiderm, dermis, koruyucu bariyer ve cildin temel işlevleri — yapı taşları ve günlük rolü.',
    blocks: [
      {
        type: 'p',
        text:
          'Cilt/deri vücudumuzdaki en büyük organdır ve onu zararlı dış maddelere karşı korur. Deri temel olarak iki katmandan oluşur.',
      },
      { type: 'h3', text: 'Epiderm (üstderi)' },
      {
        type: 'p',
        text:
          'Derinin farklı katmanlar içeren üst tabakasıdır. Üstderinin dış katmanında bir araya sıkıştırılmış, Stratum corneum adlı ölü hücreler bulunur ve bunlara üstderinin ‘sert katmanı’ denir.',
      },
      {
        type: 'p',
        text:
          'Stratum corneum’daki hücreler, zararlı kimyasalların ve mikropların girişine karşı vücudu koruyan fiziksel bir bariyer gibidir.',
      },
      { type: 'h3', text: 'Dermis' },
      {
        type: 'p',
        text:
          'Üstderinin altında bulunur. Bu katmanın işlevi, deriye sertlik ve esneklik vermektir.',
      },
      { type: 'p', text: 'Dermis katmanı aşağıdakilerden oluşur:' },
      {
        type: 'ul',
        items: [
          'Cildin temel bileşenleri olan ve onu güçlendiren kollajen protein lifleri.',
          'Cilde esnekliğini veren elastin protein lifleri.',
          'Ciltte suyun tutulmasını sağlayan jel-benzeri madde (matris jeli). Matris polisakkarit bakımından zengindir. İlerleyen yaş “kollajen biyosentezini” olumsuz etkileyebilir; bu etkiler Matris jelini azaltır ve cildin spesifik yapısını bozar. Tüm bunlar bir araya geldiğinde derinin incelmesine, gevşemesine ve sarkmasına sebep olurlar; sonuçta kırışıklıklar ortaya çıkar.',
        ],
      },
      { type: 'h3', text: 'Cildin işlevleri' },
      {
        type: 'p',
        text:
          'Tüm kaynaklarda cildin işlevleri duyum ve koruma olmak üzere iki kategori altında açıklanmıştır. Ancak Rejuline, cildin başrolde olduğu bir diğer önemli alanın varlığına inanır: karakterizasyon ve güzellik. Derinin rengi ve türü, insanları ayırt etmemize yardımcı olur.',
      },
      {
        type: 'p',
        text:
          '“Parmak izi” de deriye aittir.',
      },
      {
        type: 'p',
        text:
          'Bazı işlevler ayrıntılı olarak aşağıda belirtilmiştir:',
      },
      {
        type: 'ul',
        items: [
          'Dehidrasyonu önler',
          'Enfeksiyonu önler',
          'Deri, yaralanmalara karşı fiziksel bir bariyerdir',
          'Ultraviyole ışığı yaralanmasına karşı korur',
          'Termoregülasyon',
          'Metabolizma: Deri bizzat bir metabolik işleve sahiptir. Enerji çıktısının yaklaşık %20’si metabolik değişimlere gider.',
        ],
      },
    ],
  },
  {
    id: 'metabolizma-cilt',
    image: '/blog6.webp',
    title: 'Metabolizma ve Cilt',
    excerpt:
      'Katabolizma ve anabolizma; yaşla metabolizma hızı; cilt metabolizması ve bakım önerisi.',
    blocks: [
      {
        type: 'p',
        text:
          'Metabolizma, Yunanca ‘μεταβολή’ sözcüğünden türemiştir ve kabaca ‘değişim’ anlamına gelir.',
      },
      {
        type: 'p',
        text:
          'Metabolizma tanımında geçen değişim, tüm canlı organizmaların hücrelerinde meydana gelen, hayatı devam ettirici metabolik kimyasal dönüşümler anlamına gelir.',
      },
      {
        type: 'p',
        text:
          'Vücut metabolizmanız, uyumlu çalışmaları için vücut tarafından dikkatli biçimde düzenlenen iki parçadan oluşur:',
      },
      {
        type: 'p',
        text:
          'Katabolizma: Gıda bileşenlerinin enerji üretmek ve hem büyüme hem onarım için temel yapıtaşlarını sağlamakta kullanılacak daha basit formlara parçalanmasıdır.',
      },
      {
        type: 'p',
        text:
          'Anabolizma: Onarım ve yeniden yapım süreci; anabolizma, aldığımız gıda ve eklerden gelen enerjiye ihtiyaç duyar.',
      },
      {
        type: 'p',
        text:
          'Bu süreçler yavaşladığında olumsuz sonuçları hissedilebilir.',
      },
      {
        type: 'p',
        text:
          'Araştırmalara göre yetişkinlerde metabolizma hızı, daha genç yetişkinlerdekine göre %5 daha düşük olabilir. Bunun sebebi kesin olarak bilinmemekle beraber, araştırmacılara göre metabolik açıdan aktif organ dokusunun kaybından veya kas dokusundaki metabolizma hızının azalmasından kaynaklanıyor olabilir. En hızlı düşüş 40 yaş üstü erkeklerde ve 50 yaş üstü kadınlarda gözlenmektedir.',
      },
      { type: 'h3', text: 'Cilt metabolizması' },
      {
        type: 'p',
        text:
          'Metabolizmamız etkin bir şekilde çalıştığında, deri hücreleri birbiriyle iyi iletişim kurarak birbirlerinin sinyallerine cevap verir ve karşılıklı tepki gösterirler. Pratik anlamda bu, cildinizin metabolizma hızının hücrelerinizin kendi kendine dökülmesini sağladığı, yani her tür UV hasarının kısmen tamir edildiği ve deri tarafından kollajen üretildiği manasına gelir. Her şeyde olduğu gibi, metabolizma hızı da yaşla birlikte yavaşlar.',
      },
      {
        type: 'p',
        text:
          'Cildin metabolizma hızının düşmesinde sigara içmek, güneşe maruz kalmak ve şeker gibi dış saldırganlar da etkili olabilir.',
      },
      {
        type: 'p',
        text:
          'Yavaş cilt metabolizması ince çizgi ve kırışıklıklar, cilt lekeleri, kuru cilt ve matlık oluşturur.',
      },
      { type: 'h3', text: 'Cilt metabolizmasını güçlendirmek için!' },
      {
        type: 'p',
        text:
          'Doğru takviyelerle desteklenmiş kapsamlı bir cilt bakım protokolünün, cilt ve vücut için yapılabilecek en iyi şey olduğuna inanıyoruz.',
      },
    ],
  },
]

export default {
  name: 'TrBlog',
  setup() {
    const activePost = ref(null)

    const dialogTitleId = computed(() =>
      activePost.value ? `blog-dialog-title-${activePost.value.id}` : 'blog-dialog-title'
    )

    const openPost = (post) => {
      activePost.value = post
    }

    const closePost = () => {
      activePost.value = null
    }

    const sidebarPosts = computed(() => {
      if (!activePost.value) return posts
      return posts.filter((p) => p.id !== activePost.value.id)
    })

    const onKeydown = (e) => {
      if (e.key === 'Escape') closePost()
    }

    watch(activePost, (v) => {
      document.body.style.overflow = v ? 'hidden' : ''
    })

    onMounted(() => window.addEventListener('keydown', onKeydown))
    onUnmounted(() => {
      window.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    })

    return {
      posts,
      activePost,
      openPost,
      closePost,
      dialogTitleId,
      sidebarPosts,
    }
  },
}
</script>

<style scoped>
.blog-page {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.25rem 0.75rem 3rem;
}

.page-head {
  margin-bottom: 1.75rem;
  max-width: 42rem;
}

.page-head h1 {
  margin: 0 0 0.5rem;
  color: #0f172a;
  font-size: clamp(1.75rem, 2.8vw, 2.35rem);
  font-weight: 800;
}

.page-lead {
  margin: 0;
  color: #64748b;
  line-height: 1.65;
  font-size: 1.05rem;
}

.post-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.post-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.35rem;
  overflow: hidden;
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 52px rgba(15, 23, 42, 0.12);
}

.post-thumb {
  aspect-ratio: 16 / 10;
  background: #f1f5f9;
}

.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.post-body {
  padding: 1.1rem 1.2rem 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.post-body h2 {
  margin: 0 0 0.55rem;
  font-size: 1.08rem;
  color: #0f172a;
  line-height: 1.35;
}

.excerpt {
  margin: 0 0 1rem;
  flex: 1;
  color: #475569;
  font-size: 0.95rem;
  line-height: 1.65;
}

.read-more {
  align-self: flex-start;
  margin: 0;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-weight: 700;
  color: #2468f2;
  cursor: pointer;
  text-decoration: none;
}

.read-more:hover {
  text-decoration: underline;
}

.dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 1.25rem;
  overflow-y: auto;
}

.dialog-panel {
  position: relative;
  width: min(100%, 980px);
  margin: auto;
  background: #ffffff;
  border-radius: 1.25rem;
  padding: 1.35rem 1.45rem 1.6rem;
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.22);
  border: 1px solid rgba(15, 23, 42, 0.06);
  max-height: 88vh;
  height: min(88vh, 760px);
  overflow: hidden;
}

.dialog-close {
  position: absolute;
  top: 0.65rem;
  right: 0.75rem;
  width: 2.25rem;
  height: 2.25rem;
  border: none;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.06);
  color: #0f172a;
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.dialog-close:hover {
  background: rgba(15, 23, 42, 0.11);
}

.dialog-thumb {
  border-radius: 0.85rem;
  overflow: hidden;
  margin-bottom: 1rem;
  aspect-ratio: 16 / 9;
  background: #f8fafc;
}

.dialog-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.dialog-title {
  margin: 0 2rem 1rem 0;
  font-size: 1.25rem;
  color: #0f172a;
  line-height: 1.3;
}

.dialog-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 1.1rem;
  height: 100%;
}

.dialog-main {
  overflow: auto;
  padding-right: 0.25rem;
}

.dialog-aside {
  overflow: auto;
  padding-left: 0.25rem;
  border-left: 1px solid rgba(15, 23, 42, 0.08);
}

.aside-head {
  position: sticky;
  top: 0;
  background: #ffffff;
  padding: 0.2rem 0 0.8rem;
  z-index: 2;
}

.aside-title {
  font-weight: 800;
  color: #0f172a;
  letter-spacing: 0.01em;
}

.aside-sub {
  margin-top: 0.2rem;
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.45;
}

.aside-list {
  display: grid;
  gap: 0.65rem;
  padding-bottom: 0.25rem;
}

.aside-item {
  text-align: left;
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: 0.75rem;
  align-items: center;
  padding: 0.65rem 0.7rem;
  border-radius: 1rem;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
}

.aside-item:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.1);
  border-color: rgba(36, 104, 242, 0.25);
}

.aside-item:focus-visible {
  outline: 3px solid rgba(36, 104, 242, 0.35);
  outline-offset: 2px;
}

.aside-thumb {
  width: 64px;
  height: 48px;
  border-radius: 0.7rem;
  object-fit: cover;
  background: #f1f5f9;
}

.aside-text {
  min-width: 0;
  display: grid;
  gap: 0.2rem;
}

.aside-item-title {
  font-weight: 800;
  color: #0f172a;
  font-size: 0.95rem;
  line-height: 1.25;
}

.aside-item-excerpt {
  color: #64748b;
  font-size: 0.85rem;
  line-height: 1.35;
  line-clamp: 2;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dialog-content {
  max-height: none;
}

.dialog-p {
  margin: 0 0 0.85rem;
  color: #334155;
  line-height: 1.8;
  font-size: 0.98rem;
}

.dialog-h3 {
  margin: 1.15rem 0 0.55rem;
  font-size: 1.05rem;
  color: #0f172a;
}

.dialog-h3:first-of-type {
  margin-top: 0.35rem;
}

.dialog-ul {
  margin: 0 0 0.85rem 1.1rem;
  padding: 0;
  color: #334155;
  line-height: 1.75;
}

.dialog-ul li {
  margin-bottom: 0.45rem;
}

.dialog-ul li:last-child {
  margin-bottom: 0;
}

@media (max-width: 900px) {
  .post-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .blog-page {
    padding: 1rem 0.4rem 2rem;
  }

  .post-grid {
    grid-template-columns: 1fr;
  }

  .dialog-panel {
    padding: 1.1rem 1rem 1.35rem;
  }

  .dialog-layout {
    grid-template-columns: 1fr;
  }

  .dialog-aside {
    display: none;
  }
}
</style>
