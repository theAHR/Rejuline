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
            <img :src="src" :alt="`Skin Care Oil slide ${index + 1}`" />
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
              :aria-label="`Slide ${idx + 1}`"
            />
          </div>
        </div>
      </div>

      <a
        href="https://www.trendyol.com/rejuline/skin-care-oil-100-dogal-italyan-inovasyonu-35-ml-p-37159221?boutiqueId=61&merchantId=142244&filterOverPriceListings=false&sav=true"
        target="_blank"
        rel="noopener noreferrer"
        class="trendyol-banner"
      >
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
                <li v-for="(bullet, bulletIndex) in card.descriptionBullets" :key="`desc-${bulletIndex}`">
                  {{ bullet }}
                </li>
                <li v-for="(bullet, bulletIndex) in card.bullets" :key="`main-${bulletIndex}`">{{ bullet }}</li>
              </ul>

              <p v-if="card.extraText" class="card-extra">{{ card.extraText }}</p>
            </div>
          </div>

          <button
            type="button"
            class="read-more-btn"
            @click="openDialog(card)"
          >
            Read more
          </button>
        </article>
      </div>

      <div v-if="activeDialogCard" class="dialog-backdrop" @click.self="closeDialog">
        <div
          class="dialog-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="activeDialogCard.heading || 'Details'"
        >
          <button type="button" class="dialog-close" aria-label="Close" @click="closeDialog">×</button>
          <span v-if="activeDialogCard.eyebrow" class="eyebrow dialog-eyebrow">{{ activeDialogCard.eyebrow }}</span>
          <h2 v-if="activeDialogCard.heading" class="dialog-title">{{ activeDialogCard.heading }}</h2>
          <p v-if="activeDialogCard.description" class="dialog-description">{{ activeDialogCard.description }}</p>
          <ul
            v-if="activeDialogCard.descriptionBullets?.length || activeDialogCard.bullets?.length"
            class="benefit-list dialog-list"
          >
            <li v-for="(bullet, bulletIndex) in activeDialogCard.descriptionBullets" :key="`dialog-desc-${bulletIndex}`">
              {{ bullet }}
            </li>
            <li v-for="(bullet, bulletIndex) in activeDialogCard.bullets" :key="`dialog-main-${bulletIndex}`">
              {{ bullet }}
            </li>
          </ul>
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
          <p v-if="activeDialogCard.extraText" class="dialog-description">{{ activeDialogCard.extraText }}</p>
        </div>
      </div>

      <div class="magaza-section">
        <h2 class="magaza-title">Our Products</h2>
        <div class="magaza-grid">
          <div class="magaza-card">
            <div class="magaza-image">
              <img src="/product1.webp" alt="Skin Care Protocol Package" />
            </div>
            <h3>Skin Care Protocol Package</h3>
            <router-link to="/en/products/skin-care-oil" class="magaza-btn">Read more</router-link>
          </div>

          <div class="magaza-card">
            <div class="magaza-image">
              <img src="/product3.png" alt="Skin Care Oil" />
            </div>
            <h3>Skin Care Oil</h3>
            <router-link to="/en/products/skin-care-oil" class="magaza-btn">Read more</router-link>
          </div>

          <div class="magaza-card">
            <div class="magaza-image">
              <img src="/product2.webp" alt="Nodibet" />
            </div>
            <h3>Nodibet</h3>
            <router-link to="/en/products/nodibet" class="magaza-btn">Read more</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { computed, onMounted, onUnmounted, ref } from 'vue'

export default {
  name: 'EnSkinCareOil',
  setup() {
    const activeSlide = ref(0)
    const viewportWidth = ref(window.innerWidth)
    const isMobile = computed(() => viewportWidth.value <= 900)

    const desktopSlides = [
      '/EnglishL1.png',
      '/EnglishL2.png',
    ]

    const mobileSlides = [
      '/English1.png',
      '/English2.png'
    ]

    const PREVIEW_MAX_LENGTH = 240

    const buildPreview = (text) => {
      if (!text) return ''
      if (text.length <= PREVIEW_MAX_LENGTH) return text
      return `${text.slice(0, PREVIEW_MAX_LENGTH).trimEnd()}...`
    }

    const parseBullets = (text) => {
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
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
        heading: 'Reawaken Your Skin’s Natural Balance',
        description:
          'Beautiful-looking skin needs more than surface hydration. What helps skin look soft, radiant, smooth, and youthful is a balanced care routine that supports both comfort and appearance.\n\nRejuline Skin Care Oil was created with this philosophy in mind: a distinctive, high-quality cosmetic oil crafted with pure, virgin, and precious ingredients to help the skin look more balanced, supple, and luminous.',
        extraText: 'With regular cosmetic use, the skin may gradually appear:',
        bullets: [
          'softer and smoother',
          'less dry-looking and less tight-feeling',
          'fresher and more even-looking',
          'less marked by the appearance of fine lines and wrinkles',
        ],
      },
      {
        eyebrow: 'The Skin Needs a Balance of Water and Lipids',
        description:
          'The visible quality of the skin is influenced by both water-loving components and lipid-loving components. For skin to look supple, smooth, and well cared for, both aspects of this balance should be supported as part of a regular skincare routine. Rejuline Skin Care Oil is designed to support the lipid-loving part of the skin’s cosmetic care.',
        extraText:
          'To complete this ritual, apply a small amount of water to the skin around 30 minutes after using the oil. This helps create a simple two-step routine: first a precious oil, then a light touch of clean water.',
      },
      {
        eyebrow: 'More Than Just an Ordinary Oil',
        description:
          'Rejuline Skin Care Oil is not a simple everyday oil. It is made with carefully selected natural, virgin, and distinctive oils chosen to enhance the feeling of softness, smoothness, and cosmetic balance without weighing the skin down.\n\nWhat makes Rejuline Skin Care Oil different is not only its ingredients, but also the philosophy behind the formula itself: skincare through simplicity, purity, and harmony with the skin’s natural cosmetic needs.',
      },
      {
        eyebrow: 'The Weak Point of Creams and Lotions',
        description:
          'Most creams and lotions combine water and oils. To keep this blend stable and maintain texture, additional supporting agents and stabilising ingredients are often required. With Rejuline Skin Care Oil, the approach is different: the oils are used in their pure form, without unnecessary complexity.\n\nIn this routine, the skin receives the oil-based cosmetic elements first, while water is delivered separately in the next step. This creates a lighter, more refined, and purer skincare experience.',
      },
      {
        eyebrow: 'Signs That Your Skin May Need More Cosmetic Comfort',
        description: 'If you feel that your skin:',
        extraText:
          'then it may be time to support your skin with a simple, nourishing, oil-based cosmetic routine.',
        bullets: [
          'looks dry',
          'feels rough and has lost some of its softness',
          'feels less comfortable due to dryness',
          'looks tight or tired',
          'shows fine lines and wrinkles more visibly',
        ],
      },
      {
        type: 'ingredients',
        eyebrow: 'Key Ingredients',
        ingredients: [
          {
            id: 'watermelon',
            title: 'Cold-Pressed Watermelon Seed Kernel Oil',
            shortText:
              'An exceptionally lightweight, fast-absorbing oil that helps preserve the skin’s feeling of softness and suppleness. It leaves the skin feeling comfortable and looking smoother, without a heavy finish.',
            longText:
              'This oil has long been valued, especially in certain regions of Africa such as the Kalahari Desert, for skincare in harsh climates. The cold-pressed extraction method helps preserve its naturally occurring fatty acids and valuable components. Authentic, high-quality versions of this oil — truly virgin, fresh, and cold-pressed — are limited and highly prized.',
          },
          {
            id: 'black-plum',
            title: 'Cold-Pressed Black Plum Kernel Oil',
            shortText:
              'A rich and precious oil that helps improve the feeling of skin suppleness, allowing the skin to look softer, smoother, and more youthful.',
            longText:
              'In recent years, this oil has earned a special place among luxurious skincare ingredients. Its naturally occurring vitamin E, polyphenols, and fatty acids make it valuable in supporting the appearance of the skin. With regular cosmetic use, it can help reduce the look of fine lines and support a more refined-looking complexion.',
          },
          {
            id: 'coconut',
            title: 'Cold-Pressed Coconut Oil',
            shortText:
              'A nourishing, well-known oil that helps reduce the appearance of dryness and roughness while bringing a greater sense of comfort to the skin.',
            longText:
              'Coconut oil is one of the oldest oils traditionally used in skincare in tropical regions. Its rich texture helps the skin feel less dry and less tight, while enhancing softness and comfort. A pure, natural, cold-pressed coconut oil differs greatly in quality from ordinary commercial grades.',
          },
          {
            id: 'iris',
            title: 'Natural Iris Essence',
            shortText:
              'A refined, rare, and precious ingredient that gives Rejuline Skin Care Oil a luxurious and distinctive identity, while enhancing the freshness and harmony of the skin’s appearance.',
            longText:
              'Iris has long held a distinguished place in classic European beauty and perfumery. Its aroma and essence symbolise elegance, authenticity, and quality. Natural iris essence brings an elevated and sophisticated character to the formula.',
          },
        ],
      },
      {
        eyebrow: 'The Cosmetic Benefits of Rejuline Skin Care Oil',
        description: 'With regular cosmetic use of Rejuline Skin Care Oil, the skin may:',
        bullets: [
          'feel softer',
          'feel less dry',
          'feel less tight',
          'appear fresher and more balanced',
          'show fine lines and wrinkles less prominently',
          'look more radiant and better toned, especially on the face',
        ],
        extraText:
          'These effects come from a targeted, minimal approach to skincare — without weighing the skin down and without overloading the routine with unnecessary, complicated ingredients.',
      },
      {
        eyebrow: 'How to Use',
        description:
          'Cleanse the skin. Apply a few drops of the oil to the skin. Massage gently until absorbed. Around 30 minutes later, lightly moisten the skin with a small amount of mineral water or cooled boiled water. For this step, you may use cotton or the Rejutech Water Atomizer. For best cosmetic results, use regularly twice a day.',
      },
      {
        eyebrow: 'What Can You Expect with Regular Use?',
        description: 'With consistent use of Rejuline Skin Care Oil, the skin may gradually:',
        bullets: [
          'feel softer',
          'develop a smoother, more delicate appearance',
          'look fresher and more luminous',
          'appear less dry and less tired',
          'show fine lines less noticeably',
        ],
      },
      {
        eyebrow: 'Suggestion for Seeing Results More Clearly',
        description:
          'Before starting, take photos of your skin from several angles in consistent lighting. After one week of regular use, take new photos under the same conditions and compare them. Gradual cosmetic changes are sometimes easier to recognise when seen in photographs.',
      },
      {
        eyebrow: 'The Rejuline Promise',
        description: 'Regular use of Rejuline Skin Care Oil may help the skin appear:',
        bullets: [
          'softer and smoother',
          'less marked by the look of wrinkles',
          'more even in texture',
          'fresher and more radiant',
        ],
        extraText:
          'Visible cosmetic concerns such as dryness, uneven tone, tightness, or a tired-looking complexion are often better managed when the skin is supported with a simple and harmonious care routine. Rejuline Skin Care Oil was created with this vision in mind: to restore the feeling of balance, softness, and natural beauty to the skin.',
      },
      {
        eyebrow: 'Why Rejuline Skin Care Oil?',
        description: 'Because skincare becomes more valuable when:',
        bullets: [
          'the formula is simple, yet intelligent',
          'the ingredients are pure and carefully selected',
          'the result is visible in the skin’s natural appearance',
          'the product conveys the feeling of truly luxurious, authentic care',
        ],
        extraText:
          'Rejuline Skin Care Oil is for those who want more than softness from a skincare product; those who seek balance, quality, and lasting beauty.',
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

.ingredient-preview-text {
  margin: 0;
  color: #334155;
  line-height: 1.7;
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
  aspect-ratio: 1440 / 670;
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
  margin: 0 0 0.5rem;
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
