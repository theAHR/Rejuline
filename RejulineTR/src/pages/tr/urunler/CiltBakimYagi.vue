<template>
  <section class="product-page">
    <div class="hero-shell">
      <div class="slideshow-shell">

        <div class="slides">
          <div
            v-for="(src, index) in slides"
            :key="src"
            class="slide"
            :class="{ active: index === activeSlide }"
          >
            <img :src="src" :alt="`Cilt Bakım Yağı slayt ${index + 1}`" />
          </div>
        </div>

        <div class="controls-row">
          <div class="dots">
            <button
              v-for="(_, idx) in slides"
              :key="idx"
              type="button"
              :class="['dot', { active: idx === activeSlide }]"
              @click="goTo(idx)"
              :aria-label="`Slayt ${idx + 1}`"
            />
          </div>
        </div>
      </div>

      <a href="https://www.trendyol.com/rejuline/skin-care-oil-100-dogal-italyan-inovasyonu-35-ml-p-37159221?boutiqueId=61&merchantId=142244&filterOverPriceListings=false&sav=true" target="_blank" rel="noopener noreferrer" class="trendyol-banner">
        <img :src="isMobile ? '/banner-mobile.png' : '/buy-now-click-here.png'" alt="Trendyol - Buy Now Click Here" />
      </a>

      <div class="content-grid">
        <article class="content-card" v-for="(card, index) in cards" :key="index">
          <span class="eyebrow">{{ card.eyebrow }}</span>

          <div class="card-body">
            <div v-if="card.type === 'ingredients'" class="card-content ingredients-preview">
              <div
                v-for="ingredient in card.ingredients"
                :key="`preview-${ingredient.id}`"
                class="ingredient-block"
              >
                <h3 class="ingredient-title">{{ ingredient.title }}</h3>
                <p class="card-description ingredient-preview-text">{{ ingredient.shortText }}</p>
              </div>
            </div>

            <div v-else class="card-content">
              <p class="card-description">{{ card.previewDescription }}</p>

              <ul class="benefit-list" v-if="card.descriptionBullets?.length || card.bullets?.length">
                <li v-for="(bullet, bulletIndex) in card.descriptionBullets" :key="`desc-${bulletIndex}`">{{ bullet }}</li>
                <li v-for="(bullet, bulletIndex) in card.bullets" :key="`main-${bulletIndex}`">{{ bullet }}</li>
              </ul>

              <p v-if="card.extraText" class="card-extra">{{ card.extraText }}</p>
            </div>
          </div>

          <button type="button" class="read-more-btn" @click="openDialog(card)">
            Daha fazlasını okuyun
          </button>
        </article>
      </div>

      <div v-if="activeDialogCard" class="dialog-backdrop" @click.self="closeDialog">
        <div class="dialog-panel" role="dialog" aria-modal="true" :aria-label="activeDialogCard.heading || 'Detay'">
          <button type="button" class="dialog-close" aria-label="Kapat" @click="closeDialog">×</button>
          <span v-if="activeDialogCard.eyebrow" class="eyebrow dialog-eyebrow">{{ activeDialogCard.eyebrow }}</span>
          <h2 v-if="activeDialogCard.heading" class="dialog-title">{{ activeDialogCard.heading }}</h2>
          <p v-if="activeDialogCard.description" class="dialog-description">{{ activeDialogCard.description }}</p>
          <div v-if="activeDialogCard.type === 'ingredients'" class="ingredients-card dialog-ingredients">
            <div
              v-for="ingredient in activeDialogCard.ingredients"
              :key="`dialog-${ingredient.id}`"
              class="ingredient-block"
            >
              <h3 class="ingredient-title">{{ ingredient.title }}</h3>
              <p class="card-description">{{ ingredient.shortText }}</p>
              <p class="ingredient-long">{{ ingredient.longText }}</p>
            </div>
          </div>
          <ul
            v-if="activeDialogCard.descriptionBullets?.length || activeDialogCard.bullets?.length"
            class="benefit-list dialog-list"
          >
            <li
              v-for="(bullet, bulletIndex) in activeDialogCard.descriptionBullets"
              :key="`dialog-desc-${bulletIndex}`"
            >
              {{ bullet }}
            </li>
            <li v-for="(bullet, bulletIndex) in activeDialogCard.bullets" :key="`dialog-main-${bulletIndex}`">
              {{ bullet }}
            </li>
          </ul>
          <p v-if="activeDialogCard.extraText" class="dialog-description">{{ activeDialogCard.extraText }}</p>
        </div>
      </div>

      <div class="magaza-section">
        <h2 class="magaza-title">Ürünlerimiz</h2>
        <div class="magaza-grid">
          <div class="magaza-card">
            <div class="magaza-image">
              <img src="/product1.webp" alt="Skin Care Protocol Package" />
            </div>
            <h3>Skin Care Protocol Package</h3>
            <router-link to="/tr/urunler/cilt-bakim-yagi" class="magaza-btn">Devamını Oku</router-link>
          </div>

          <div class="magaza-card">
            <div class="magaza-image">
              <img src="/product3.png" alt="Cilt Bakım Yağı" />
            </div>
            <h3>Cilt Bakım Yağı</h3>
            <router-link to="/tr/urunler/cilt-bakim-yagi" class="magaza-btn">Devamını Oku</router-link>
          </div>

          <div class="magaza-card">
            <div class="magaza-image">
              <img src="/product2.webp" alt="Nodibet" />
            </div>
            <h3>Nodibet</h3>
            <router-link to="/tr/urunler/nodibet" class="magaza-btn">Devamını Oku</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { computed, onMounted, onUnmounted, ref } from 'vue'

export default {
  name: 'TrCiltBakimYagi',
  setup() {
    const activeSlide = ref(0)
    const viewportWidth = ref(window.innerWidth)
    const isMobile = computed(() => viewportWidth.value <= 900)

    const desktopSlides = [
      '/Turkish-l1.png',
      '/TurkishL2.png'
    ]

    const mobileSlides = [
      '/Turkish1.png',
      '/Turkish-2.png'
    ]

    const PREVIEW_MAX_LENGTH = 240

    const buildPreview = (text) => {
      if (!text) return ''
      if (text.length <= PREVIEW_MAX_LENGTH) return text
      return `${text.slice(0, PREVIEW_MAX_LENGTH).trimEnd()}...`
    }

    const parseBullets = (text) => {
      const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
      const bullets = []
      const plainLines = []

      lines.forEach((line) => {
        const match = line.match(/^[•\-*]\s*(.+)/)
        if (match) {
          bullets.push(match[1])
        } else {
          plainLines.push(line)
        }
      })

      return {
        text: plainLines.join(' '),
        bullets,
      }
    }

    const cards = [
      {
        eyebrow: 'Rejuline® Skin Care Oil',
        heading: 'Cildinizin Doğal Dengesini Yeniden Hissettirin',
        description:
          'Güzel görünen bir cilt, yalnızca yüzeysel nemden daha fazlasına ihtiyaç duyar. Cildin daha yumuşak, daha aydınlık, daha pürüzsüz ve daha genç görünmesine yardımcı olan şey; konforu ve görünümü destekleyen dengeli bir bakım rutinidir.\n\nRejuline Skin Care Oil bu anlayışla geliştirilmiştir: saf, virgin ve değerli içeriklerle hazırlanmış, cildin daha dengeli, esnek ve ışıltılı görünümünü desteklemeye yönelik seçkin ve yüksek kaliteli bir kozmetik bakım yağıdır.',
        extraText: 'Düzenli kozmetik kullanımda cilt zamanla şu şekilde görünebilir:',
        bullets: [
          'daha yumuşak ve daha pürüzsüz',
          'daha az kuru görünümlü ve daha az gergin hissettiren',
          'daha taze ve daha eşit görünümlü',
          'ince çizgi ve kırışıklık görünümünden daha az etkilenmiş',
        ],
      },
      {
        eyebrow: 'Cilt, Su ve Lipid Dengesine İhtiyaç Duyar',
        description:
          'Cildin görünür kalitesi hem suyu seven hem de lipidi seven yapılarla ilişkilidir. Cildin daha esnek, daha pürüzsüz ve bakımlı görünmesi için bu iki yönün de düzenli bir cilt bakım rutini içinde desteklenmesi önemlidir. Rejuline Skin Care Oil, cilt bakımının lipit bazlı yönünü desteklemek üzere tasarlanmıştır.',
        extraText:
          'Bu ritüeli tamamlamak için, yağı kullandıktan yaklaşık 30 dakika sonra cilde az miktarda su uygulayın. Böylece basit iki aşamalı bir rutin oluşur: önce değerli bir yağ, ardından temiz sudan hafif bir dokunuş.',
      },
      {
        eyebrow: 'Sıradan Bir Yağdan Daha Fazlası',
        description:
          'Rejuline Skin Care Oil basit, günlük bir yağ değildir. Cildi ağırlaştırmadan yumuşaklık, pürüzsüzlük ve kozmetik denge hissini desteklemek için özenle seçilmiş doğal, virgin ve özel yağlarla hazırlanmıştır.\n\nRejuline Skin Care Oil’i farklı kılan yalnızca içerikleri değil, formülün arkasındaki yaklaşımdır: sadelik, saflık ve cildin doğal kozmetik ihtiyaçlarıyla uyum içinde bakım.',
      },
      {
        eyebrow: 'Kremler ve Losyonların Zayıf Noktası',
        description:
          'Çoğu krem ve losyon su ile yağların birleşiminden oluşur. Bu karışımın stabil kalması ve uygun dokuyu koruması için çoğu zaman destekleyici ajanlara ve stabilizatörlere ihtiyaç duyulur. Rejuline Skin Care Oil’de yaklaşım farklıdır: yağlar gereksiz bir karmaşıklık olmadan, saf halleriyle kullanılır.\n\nBu rutinde cilt önce yağ bazlı kozmetik unsurları alır; su ise bir sonraki adımda ayrı olarak uygulanır. Böylece daha hafif, daha rafine ve daha saf bir cilt bakım deneyimi oluşur.',
      },
      {
        eyebrow: 'Kozmetik Konfor İhtiyacı İşaretleri',
        description: 'Cildiniz:',
        extraText:
          'cildinizi basit, besleyici ve yağ bazlı bir kozmetik bakım rutiniyle desteklemenin zamanı gelmiş olabilir.',
        bullets: [
          'kuru görünüyorsa',
          'pürüzlü hissediliyor ve eski yumuşaklığını kısmen kaybetmişse',
          'kuruluğa bağlı olarak daha az konforlu hissediliyorsa',
          'gergin veya yorgun görünüyorsa',
          'ince çizgi ve kırışıklık görünümünü daha belirgin gösteriyorsa',
        ],
      },
      {
        type: 'ingredients',
        eyebrow: 'Ana İçerikler',
        ingredients: [
          {
            id: 'watermelon',
            title: 'Soğuk Sıkım Karpuz Çekirdeği Yağı',
            shortText:
              'Son derece hafif ve hızlı emilen bir yağdır. Cildin yumuşaklık ve esneklik hissini korumaya yardımcı olur. Ağır bir his bırakmadan cildin daha konforlu hissedilmesine ve daha pürüzsüz görünmesine destek verir.',
            longText:
              'Bu yağ, özellikle Afrika’nın Kalahari Çölü gibi sert iklim koşullarına sahip bazı bölgelerinde cilt bakımında uzun zamandır değer görmüştür. Soğuk sıkım yöntemi, yağın doğal olarak bulunan yağ asitlerinin ve değerli bileşenlerinin korunmasına yardımcı olur. Gerçek anlamda virgin, taze ve soğuk sıkım olan yüksek kaliteli örnekleri sınırlı ve değerlidir.',
          },
          {
            id: 'black-plum',
            title: 'Soğuk Sıkım Siyah Erik Çekirdeği Yağı',
            shortText:
              'Zengin ve değerli bir yağdır. Cildin esneklik hissini destekleyerek daha yumuşak, daha pürüzsüz ve daha genç görünümlü bir cilt görünümüne katkıda bulunur.',
            longText:
              'Son yıllarda lüks cilt bakımı içerikleri arasında özel bir yer edinmiştir. Doğal olarak bulunan E vitamini, polifenoller ve yağ asitleri; cildin görünümünü destekleme açısından bu yağı değerli kılar. Düzenli kozmetik kullanımda ince çizgi görünümünün daha az belirgin görünmesine ve daha rafine bir cilt görünümünün desteklenmesine yardımcı olabilir.',
          },
          {
            id: 'coconut',
            title: 'Soğuk Sıkım Hindistan Cevizi Yağı',
            shortText:
              'Besleyici ve bilinen bir yağdır. Kuruluk ve pürüzlülük görünümünü azaltmaya yardımcı olurken ciltte daha yüksek bir konfor hissi sağlar.',
            longText:
              'Hindistan cevizi yağı, tropikal bölgelerde cilt bakımında geleneksel olarak kullanılan en eski yağlardan biridir. Zengin dokusu, cildin daha az kuru ve daha az gergin hissedilmesine yardımcı olurken yumuşaklık ve konfor hissini artırır. Saf, doğal ve soğuk sıkım Hindistan cevizi yağı, sıradan ticari kalitelerden belirgin şekilde farklıdır.',
          },
          {
            id: 'iris',
            title: 'Doğal İris Esansı',
            shortText:
              'Rejuline Skin Care Oil’e lüks ve ayırt edici bir kimlik kazandıran; cilt görünümünün tazeliğini ve uyumunu destekleyen rafine, nadir ve değerli bir içeriktir.',
            longText:
              'İris, klasik Avrupa güzellik ve parfümeri geleneğinde uzun süredir seçkin bir yere sahiptir. Kokusu ve özü; zarafet, özgünlük ve kaliteyi simgeler. Doğal iris esansı, formüle daha sofistike ve özel bir karakter kazandırır.',
          },
        ],
      },
      {
        eyebrow: 'Rejuline Skin Care Oil’in Kozmetik Faydaları',
        description: 'Rejuline Skin Care Oil’in düzenli kozmetik kullanımında cilt:',
        bullets: [
          'daha yumuşak hissedebilir',
          'daha az kuru hissedebilir',
          'daha az gergin hissedebilir',
          'daha taze ve daha dengeli görünebilir',
          'ince çizgi ve kırışıklık görünümünü daha az belirgin gösterebilir',
          'özellikle yüzde daha ışıltılı ve daha iyi tonlanmış görünebilir',
        ],
        extraText:
          'Bu etkiler, cildi ağırlaştırmadan ve bakım rutinini gereksiz karmaşık içeriklerle doldurmadan, hedefe yönelik ve minimal bir cilt bakım yaklaşımından kaynaklanır.',
      },
      {
        eyebrow: 'Kullanım Şekli',
        description:
          'Cildi temizleyin. Cilde birkaç damla yağ uygulayın. Emilene kadar nazikçe masaj yapın. Yaklaşık 30 dakika sonra, az miktarda mineral su veya kaynatılıp soğutulmuş su ile cildi hafifçe nemlendirin. Bu adım için pamuk veya Rejutech Water Atomizer kullanılabilir. En iyi kozmetik görünüm için düzenli olarak günde iki kez kullanılması önerilir.',
      },
      {
        eyebrow: 'Düzenli Kullanımda Ne Bekleyebilirsiniz?',
        description: 'Rejuline Skin Care Oil’in düzenli kullanımında cilt zamanla:',
        bullets: [
          'daha yumuşak hissedebilir',
          'daha pürüzsüz ve daha zarif bir görünüme kavuşabilir',
          'daha taze ve daha aydınlık görünebilir',
          'daha az kuru ve daha az yorgun görünebilir',
          'ince çizgi görünümünü daha az belirgin gösterebilir',
        ],
      },
      {
        eyebrow: 'Sonuçları Daha Net Görmek İçin Öneri',
        description:
          'Başlamadan önce cildinizin fotoğraflarını aynı ışık koşullarında, birkaç farklı açıdan çekin. Bir haftalık düzenli kullanım sonrasında aynı koşullarda yeni fotoğraflar çekin ve karşılaştırın. Zamanla oluşan kozmetik değişiklikler bazen fotoğraflarda daha kolay fark edilir.',
      },
      {
        eyebrow: 'Rejuline Vaadi',
        description: 'Rejuline Skin Care Oil’in düzenli kullanımı cildin şu şekilde görünmesine yardımcı olabilir:',
        bullets: [
          'daha yumuşak ve daha pürüzsüz',
          'kırışıklık görünümünden daha az etkilenmiş',
          'doku olarak daha eşit',
          'daha taze ve daha ışıltılı',
        ],
        extraText:
          'Kuruluk, ton eşitsizliği, gerginlik veya yorgun görünümlü cilt gibi görünür kozmetik konular; cilt basit ve uyumlu bir bakım rutiniyle desteklendiğinde daha iyi yönetilebilir. Rejuline Skin Care Oil bu bakış açısıyla geliştirilmiştir: ciltte denge, yumuşaklık ve doğal güzellik hissini desteklemek için.',
      },
      {
        eyebrow: 'Neden Rejuline Skin Care Oil?',
        description: 'Çünkü cilt bakımı şu özellikleri taşıdığında daha değerli hale gelir:',
        bullets: [
          'formülün sade ama akıllı olması',
          'içeriklerin saf ve özenle seçilmiş olması',
          'sonucun cildin doğal görünümünde fark edilmesi',
          'ürünün gerçek anlamda lüks ve özgün bakım hissi vermesi',
        ],
        extraText:
          'Rejuline Skin Care Oil, bir cilt bakım ürününden yalnızca yumuşaklık değil; denge, kalite ve kalıcı güzellik hissi arayanlar için tasarlanmıştır.',
      },
    ].map((card) => {
      if (card.type === 'ingredients') return card

      const { text, bullets: descriptionBullets } = parseBullets(card.description)
      const previewDescription = buildPreview(text)

      return {
        ...card,
        description: text,
        descriptionBullets,
        previewDescription,
      }
    })

    const activeDialogCard = ref(null)

    const slides = computed(() => (isMobile.value ? mobileSlides : desktopSlides))

    const goTo = (index) => {
      activeSlide.value = index
    }

    const nextSlide = () => {
      activeSlide.value = (activeSlide.value + 1) % slides.value.length
    }

    const prevSlide = () => {
      activeSlide.value = (activeSlide.value - 1 + slides.value.length) % slides.value.length
    }

    const openDialog = (card) => {
      activeDialogCard.value = card
      document.body.style.overflow = 'hidden'
    }

    const closeDialog = () => {
      activeDialogCard.value = null
      document.body.style.overflow = ''
    }

    const handleResize = () => {
      viewportWidth.value = window.innerWidth
      if (activeSlide.value >= slides.value.length) {
        activeSlide.value = 0
      }
    }

    let intervalId = null
    onMounted(() => {
      intervalId = window.setInterval(nextSlide, 5000)
      window.addEventListener('resize', handleResize)
    })

    onUnmounted(() => {
      window.clearInterval(intervalId)
      window.removeEventListener('resize', handleResize)
      document.body.style.overflow = ''
    })

    return {
      activeSlide,
      slides,
      isMobile,
      goTo,
      nextSlide,
      prevSlide,
      cards,
      activeDialogCard,
      openDialog,
      closeDialog,
    }
  },
}
</script>

<style scoped>
.product-page {
  width: 100%;
  max-width: 1380px;
  margin: 0 auto;
  padding: 2rem 1rem 3rem;
  overflow-x: hidden;
}

.hero-shell {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  width: 100%;
  overflow-x: hidden;
}

.trendyol-banner {
  display: block;
  width: 100%;
  max-width: 100%;
  margin: 1rem 0;
  border-radius: 1rem;
  overflow: hidden;
  transition: transform 0.2s ease, opacity 0.2s ease;
  cursor: pointer;
}

.trendyol-banner:hover {
  transform: scale(1.02);
  opacity: 0.9;
}

.trendyol-banner img {
  width: 100%;
  max-width: 100%;
  height: auto;
  display: block;
}

.hero-copy {
  display: grid;
  gap: 1.2rem;
}

.eyebrow {
  display: inline-block;
  align-self: flex-start;
  padding: 0.45rem 0.9rem;
  min-height: 2.5rem;
  min-width: 0;
  max-width: 100%;
  line-height: 1.35;
  white-space: normal;
  border-radius: 999px;
  background: rgba(75, 75, 75, 0.1);
  color: #F16C2A;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 1.5rem;
  margin-top: 1.75rem;
  align-items: stretch;
  width: 100%;
  min-width: 0;
}

.content-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.75rem;
  padding: 1.75rem;
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 250px;
  height: 100%;
  width: 100%;
  min-width: 0;
  overflow-x: hidden;
}

.magaza-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
  width: 100%;
  min-width: 0;
}

.magaza-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.75rem;
  padding: 1.5rem;
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  min-width: 0;
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
}

.card-content {
  height: 150px;
  max-height: 150px;
  overflow: hidden;
}

.card-content.ingredients-preview {
  height: 150px;
  max-height: 150px;
}

.card-description {
  margin: 0 0 0.75rem;
}

.card-extra {
  margin: 0.75rem 0 0;
}

.ingredients-card {
  display: grid;
  gap: 1.25rem;
}

.ingredient-block + .ingredient-block {
  padding-top: 1.25rem;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
}

.ingredient-title {
  margin: 0 0 0.55rem;
  font-size: 1.02rem;
  color: #0f172a;
}

.ingredient-toggle {
  border: none;
  background: transparent;
  color: #1163AD;
  font-weight: 700;
  font-size: 0.98rem;
  cursor: pointer;
  padding: 0;
  margin: 0.25rem 0 0.75rem;
}

.ingredient-long {
  margin: 0;
  color: #334155;
  line-height: 1.8;
  white-space: pre-line;
}

.read-more-btn {
  border: none;
  background: transparent;
  color: #1163AD;
  font-weight: 700;
  font-size: 0.98rem;
  cursor: pointer;
  padding: 0;
  align-self: flex-start;
  margin-top: auto;
}

.dialog-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.35);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1200;
  display: grid;
  place-items: center;
  padding: 1rem;
}

.dialog-panel {
  width: min(860px, 100%);
  max-height: min(88vh, 900px);
  overflow: auto;
  background: #ffffff;
  border-radius: 1.25rem;
  border: 1px solid rgba(15, 23, 42, 0.1);
  box-shadow: 0 24px 65px rgba(15, 23, 42, 0.28);
  padding: 1.35rem 1.35rem 1.5rem;
}

.dialog-close {
  border: none;
  background: rgba(15, 23, 42, 0.06);
  color: #0f172a;
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 1.2rem;
  margin-left: auto;
}

.dialog-eyebrow {
  margin: 0.4rem 0 0.75rem;
}

.dialog-title {
  margin: 0 0 0.85rem;
  font-size: 1.35rem;
  color: #0f172a;
}

.dialog-description {
  margin: 0 0 0.9rem;
  white-space: pre-line;
  color: #334155;
  line-height: 1.8;
}

.dialog-list {
  margin-bottom: 0.9rem;
}

.content-card--title h1 {
  margin: 0;
  font-size: clamp(2rem, 2.8vw, 3rem);
  line-height: 1.02;
}

.content-card--title .eyebrow {
  margin-bottom: 0.75rem;
}

.content-card h2 {
  margin: 0;
  font-size: 1.05rem;
  color: #0f172a;
}

.content-card p,
.content-card li {
  margin: 0;
  font-size: 1rem;
  color: #334155;
  line-height: 1.8;
}

.benefit-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.85rem;
}

.benefit-list li {
  color: #334155;
  padding-left: 1.25rem;
  position: relative;
}

.benefit-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #0f172a;
}

.benefit-list li {
  color: #334155;
  padding-left: 1.25rem;
  position: relative;
}

.benefit-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #0f172a;
}

.slideshow-shell {
  display: grid;
  gap: 1rem;
  width: 100%;
  overflow-x: hidden;
}

.slide-label-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
}

.slide-label {
  display: block;
  font-size: 0.85rem;
  color: #64748b;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.slide-subtitle {
  margin: 0.25rem 0 0;
  color: #0f172a;
  font-size: 1.15rem;
  font-weight: 700;
}

.slides {
  position: relative;
  width: 100%;
  max-width: 1440px;
  min-width: 0;
  aspect-ratio: 1440 / 649;
  max-height: 600px;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 1.75rem;
  background: #f8fafc;
}

.slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(0.98);
  transition: opacity 0.8s ease, transform 0.8s ease;
  display: grid;
  place-items: center;
}

.slide.active {
  opacity: 1;
  transform: scale(1);
  z-index: 1;
}

.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 2rem;
  min-width: 0;
}

.controls-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.control-btn {
  border: none;
  border-radius: 999px;
  background: #0f172a;
  color: white;
  padding: 0.75rem 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.control-btn:hover {
  transform: translateY(-1px);
  background: #1e293b;
}

.dots {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex: 1;
}

.dot {
  width: 8px;
  height: 8PX;
  border-radius: 999px;
  border: none;
  background: rgba(31, 61, 131, 0.25);
  transition: transform 0.2s ease, background-color 0.2s ease;
  cursor: pointer;
}

.dot.active {
  width: 8px;
  height: 8px;
  background: #223b75;
}

.alt-light {
  background: #f8fafc;
}

.magaza-section {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(15, 23, 42, 0.08);
}

.magaza-title {
  margin: 0 0 2rem;
  font-size: 1.75rem;
  font-weight: 700;
  color: #0f172a;
  text-align: center;
}

.magaza-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
}

.magaza-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.75rem;
  padding: 1.5rem;
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.magaza-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
}

.magaza-image {
  width: 100%;
  max-width: 400px;
  aspect-ratio: 400 / 533;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  background: #f8fafc;
  border-radius: 1rem;
  overflow: hidden;
}

.magaza-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.magaza-card h3 {
  margin: 1.5 0 0.5rem;
  font-size: 1.1rem;
  color: #0f172a;
}

.magaza-price {
  margin: 0 0 1.5rem;
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff6b35;
}

.magaza-btn {
  padding: 0.75rem 1.5rem;
  background: #1163AD;
  color: white;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 700;
  font-size: 0.95rem;
  transition: background 0.2s ease;
  display: inline-block;
}

.magaza-btn:hover {
  background: #F16C2A;
}

@media (max-width: 1024px) {
  .magaza-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .magaza-grid {
    grid-template-columns: 1fr;
  }

  .slides {
    max-width: 540px;
    width: 100%;
    aspect-ratio: 1080 / 1920;
    margin: 0 auto;
  }

  .controls-row {
    flex-direction: column;
    align-items: stretch;
  }

  .control-btn {
    width: 100%;
  }

  .dots {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .product-page {
    padding: 1.25rem 0.75rem 2rem;
  }

  .slide-label-row,
  .content-card {
    padding: 0.9rem;
  }
}
</style>
