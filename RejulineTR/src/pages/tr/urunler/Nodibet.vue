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
            <img :src="src" :alt="`Nodibet slayt ${index + 1}`" />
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

      <div class="content-grid">
        <article class="content-card" v-for="(card, index) in cards" :key="index">
          <span v-if="card.eyebrow" class="eyebrow">{{ card.eyebrow }}</span>

          <div class="card-body">
            <h2 v-if="card.heading">{{ card.heading }}</h2>

            <div class="card-content">
              <p v-if="card.description" class="card-description" v-html="card.previewHtml"></p>

              <ul class="benefit-list" v-if="card.descriptionBullets?.length || card.bullets?.length">
                <li v-for="(bullet, bulletIndex) in card.descriptionBullets" :key="`desc-${bulletIndex}`">{{ bullet }}</li>
                <li v-for="(bullet, bulletIndex) in card.bullets" :key="`main-${bulletIndex}`">{{ bullet }}</li>
              </ul>

              <p v-if="card.extraText">{{ card.extraText }}</p>
            </div>
          </div>

          <button v-if="!card.disableReadMore" type="button" class="read-more-btn" @click="openDialog(card)">Daha fazlasını okuyun</button>
        </article>
      </div>

      <div v-if="activeDialogCard" class="dialog-backdrop" @click.self="closeDialog">
        <div
          class="dialog-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="activeDialogCard.heading || activeDialogCard.eyebrow || 'Detay'"
        >
          <button type="button" class="dialog-close" aria-label="Kapat" @click="closeDialog">×</button>
          <span v-if="activeDialogCard.eyebrow" class="eyebrow dialog-eyebrow">{{ activeDialogCard.eyebrow }}</span>
          <h2 v-if="activeDialogCard.heading" class="dialog-title">{{ activeDialogCard.heading }}</h2>
          <p v-if="activeDialogCard.description" class="dialog-description" v-html="activeDialogCard.descriptionHtml"></p>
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
    </div>
  </section>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue'

export default {
  name: 'TrNodibet',
  setup() {
    const activeSlide = ref(0)
    const slides = [
      '/Site-Banner1.png',
      '/Site-Banner2.png',
    ]

    const parseBullets = (text) => {
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
      const bullets = []
      const plainLines = []

      lines.forEach((line) => {
        if (!line) {
          plainLines.push('')
          return
        }
        const match = line.match(/^[•\-*]\s*(.+)/)
        if (match) bullets.push(match[1])
        else plainLines.push(line)
      })

      return {
        text: plainLines.join('\n'),
        bullets,
      }
    }

    const escapeHtml = (text) =>
      text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;')

    const ingredientTitles = new Set([
      'Soğuk Sıkım Kırmızı Biber Tohumu Yağı',
      'Soğuk Sıkım Keten Tohumu Yağı',
      'Propolis',
    ])

    const formatDescriptionHtml = (text) =>
      text
        .split('\n')
        .map((line) => {
          const safeLine = escapeHtml(line)
          return ingredientTitles.has(line.trim()) ? `<strong>${safeLine}</strong>` : safeLine
        })
        .join('\n')

    const cards = [
      {
        eyebrow: 'Nodibet®',
        description: `Premium Gıda Takviyesi

Nodibet®, propolis ve özel soğuk sıkım tohum yağları içeren yenilikçi formüle sahip premium bir gıda takviyesidir. Dengeli bir yaşam tarzını, çeşitli beslenmeyi ve düzenli wellness rutinini tamamlamak üzere tasarlanmıştır.

Nodibet® içerikleri doğal kökenleri ve bilinen besinsel profilleri nedeniyle seçilmiştir; bu profil, doğal olarak bulunan antioksidan bileşenleri ve doymamış yağ asitlerini içerir. Nodibet® bir ilaç değildir; herhangi bir hastalığı teşhis etmek, tedavi etmek, iyileştirmek veya önlemek amacıyla kullanılmaz.`,
      },
      {
        eyebrow: 'Açıklama',
        description: `Nodibet®, propolisi soğuk sıkım tohum yağlarıyla kapsül formunda bir araya getirir. Propolis, arılar tarafından üretilen doğal bir maddedir ve geleneksel kullanım geçmişi uzun yıllara dayanır. Soğuk sıkım tohum yağları ise doğal olarak bulunan yağ asitleri ve antioksidan bileşenleri nedeniyle değer görür.

Nodibet®'te kullanılan propolis, yenilikçi ham madde teknolojisi geliştirmiş olan Bnatural Italy Co. tarafından tedarik edilmektedir. Formül, özenle seçilmiş doğal içeriklere dayalı premium bir gıda takviyesi arayan kişiler için tasarlanmıştır.`,
      },
      {
        eyebrow: "Nodibet®'in Beslenmeye Yönelik Destekleyici Özellikleri",
        description: `Nodibet®, doğal propolis ve soğuk sıkım tohum yağlarından oluşan ayırt edici bir kombinasyon sunar. Çeşitli ve dengeli bir beslenmenin parçası olarak, içerikleri doymamış yağ asitleri ve antioksidan bileşenlerin doğal içeriği sayesinde genel beslenme iyi oluşunu desteklemeye yardımcı olabilir.

Ürün bir gıda takviyesi olarak kullanılmalıdır; dengeli beslenmenin, reçete edilmiş bir tedavinin veya tıbbi tavsiyenin yerine geçmez. Tıbbi durumu olanlar, ilaç kullananlar, hamile veya emziren kadınlar ve arı ürünlerine alerjisi olan kişiler kullanmadan önce bir sağlık profesyoneline danışmalıdır.`,
      },
      {
        eyebrow: 'Gıda Takviyesi Olarak Nasıl Çalışır?',
        description: `Oksidatif stres, vücuttaki serbest radikaller ile antioksidan bileşenler arasındaki dengeyle ilişkili olduğu için beslenme ve wellness alanında sıkça ele alınan bir konudur. Antioksidan özellik taşıyan besinler ve doğal bileşenler, genel iyi oluşu desteklemek amacıyla gıda takviyelerinde yaygın olarak kullanılır.

Nodibet®, doğal olarak değerli besinsel bileşenler sağlayan propolis ve soğuk sıkım tohum yağları içerir. Bu özellik, formülü doğal içeriklere, antioksidan desteğine ve günlük wellness rutinlerine ilgi duyan kişiler için rafine bir takviye seçeneği haline getirir.

Formülde sıvı formda propolis ile birlikte soğuk sıkım kırmızı biber tohumu yağı ve soğuk sıkım keten tohumu yağı bulunur. Bu içerikler kalite, doğal köken ve besinsel değer dikkate alınarak seçilmiştir.`,
      },
      {
        eyebrow: 'Kullanım Şekli',
        description:
          'Bir sağlık profesyoneli tarafından farklı şekilde önerilmediği sürece, öğünlerden önce veya sonra günde en fazla 4 kapsül alınabilir. Tavsiye edilen günlük porsiyon aşılmamalıdır. Takviye edici gıdalar, çeşitli ve dengeli beslenmenin ve sağlıklı yaşam tarzının yerine geçmez. Çocukların ulaşamayacağı yerde saklayın.',
      },
      {
        eyebrow: 'Formül',
        description: `Soğuk Sıkım Kırmızı Biber Tohumu Yağı

Kırmızı biber tohumlarından soğuk sıkım yöntemiyle elde edilir. Doğal besinsel profili ve değerli yağ asidi içeriği nedeniyle seçilmiş özel bir tohum yağıdır.

Soğuk Sıkım Keten Tohumu Yağı

Keten tohumlarından soğuk sıkım yöntemiyle elde edilir. Doğal olarak bulunan doymamış yağ asitleri nedeniyle değer gören bilinen bir bitkisel yağdır.

Propolis

Bal arısı kovanlarından elde edilen, arı kaynaklı doğal bir içeriktir. Karakteristik bileşimi ve antioksidan özellikleri nedeniyle geleneksel olarak değer görür.`,
      },
      {
        eyebrow: 'Önemli Bilgilendirme',
        description:
          'Nodibet® bir gıda takviyesidir; tıbbi ürün değildir. Herhangi bir hastalığın teşhisi, tedavisi, iyileştirilmesi veya önlenmesi amacıyla kullanılmaz. Ürün bilgileri yalnızca genel wellness ve beslenme amaçlıdır. Sağlıkla ilgili sorular için lütfen yetkin bir sağlık profesyoneline danışın.',
      },
    ].map((card) => {
      const { text, bullets: descriptionBullets } = parseBullets(card.description || '')
      const previewText = text || descriptionBullets[0] || card.description || ''
      const trimmedPreview =
        previewText.length > 240 ? `${previewText.slice(0, 240).trimEnd()}...` : previewText

      return {
        ...card,
        description: text,
        descriptionBullets,
        previewText: trimmedPreview,
        previewHtml: formatDescriptionHtml(trimmedPreview),
        descriptionHtml: formatDescriptionHtml(text),
      }
    })

    const activeDialogCard = ref(null)

    const goTo = (index) => {
      activeSlide.value = index
    }

    const nextSlide = () => {
      activeSlide.value = (activeSlide.value + 1) % slides.length
    }

    const openDialog = (card) => {
      activeDialogCard.value = card
      document.body.style.overflow = 'hidden'
    }

    const closeDialog = () => {
      activeDialogCard.value = null
      document.body.style.overflow = ''
    }

    let intervalId = null
    onMounted(() => {
      intervalId = window.setInterval(nextSlide, 5000)
    })

    onUnmounted(() => {
      window.clearInterval(intervalId)
      document.body.style.overflow = ''
    })

    return {
      activeSlide,
      slides,
      goTo,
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

.slideshow-shell {
  display: grid;
  gap: 1rem;
  width: 100%;
  overflow-x: hidden;
}

.slides {
  position: relative;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  aspect-ratio: 1920 / 868;
  max-height: 868px;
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

.dots {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex: 1;
}

.dot {
  width: 8px;
  height: 8px;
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
  color: #f16c2a;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 1rem;
  margin-top: 1.5rem;
  align-items: stretch;
  width: 100%;
  min-width: 0;
}

.content-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.5rem;
  padding: 1.25rem;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 250px;
  height: 100%;
  width: 100%;
  min-width: 0;
  overflow-x: hidden;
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

.card-description {
  margin-bottom: 1rem;
  white-space: pre-line;
}

.read-more-btn {
  border: none;
  background: transparent;
  color: #1163ad;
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

.ingredients-section {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(15, 23, 42, 0.08);
}

.ingredients-heading {
  margin: 0 0 2rem;
  font-size: 1.75rem;
  font-weight: 700;
  color: #0f172a;
  text-align: center;
}

.ingredients-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  width: min(100%, 1080px);
  margin: 0 auto;
  min-width: 0;
  align-items: stretch;
}

.ingredient-card {
  position: relative;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.75rem;
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 1.2rem 1.1rem 1.35rem;
  gap: 0.8rem;
  overflow: hidden;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
  min-width: 0;
  animation: ingredient-card-in 0.7s ease both;
  animation-delay: var(--card-delay, 0ms);
}

.ingredient-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 26px 62px rgba(15, 23, 42, 0.15);
}

.ingredient-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  border: 1px solid rgba(241, 108, 42, 0.2);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.ingredient-card:hover::after {
  opacity: 1;
}

.ingredient-image {
  width: 100%;
  max-width: 220px;
  aspect-ratio: 1/1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 0.5rem;
  background: linear-gradient(145deg, #f8fafc, #eef2f7);
  border-radius: 1.1rem;
  overflow: hidden;
}

.ingredient-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.35s ease;
}

.ingredient-card:hover .ingredient-image img {
  transform: scale(1.04);
}

.ingredient-card-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.3;
}

.ingredient-benefits {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
  width: 100%;
  max-width: 100%;
}

.ingredient-benefits li {
  margin: 0;
  font-size: 0.96rem;
  color: #334155;
  line-height: 1.65;
  padding-left: 1.1rem;
  text-align: left;
  position: relative;
  overflow-wrap: anywhere;
}

.ingredient-benefits li::before {
  content: '•';
  position: absolute;
  left: 0;
  top: 0;
  color: #ff6b35;
  font-weight: 700;
}

@keyframes ingredient-card-in {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 1024px) {
  .ingredients-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: min(100%, 760px);
  }
}

@media (max-width: 900px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .ingredients-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
    width: 100%;
  }

  .slides {
    max-width: 700px;
    width: 100%;
    aspect-ratio: 1920 / 868;
    margin: 0 auto;
  }
}

@media (max-width: 640px) {
  .product-page {
    padding: 1.25rem 0.75rem 2rem;
  }

  .content-card {
    padding: 1.25rem;
  }

  .ingredient-card {
    padding: 1.1rem 0.9rem 1.2rem;
  }

}
</style>
