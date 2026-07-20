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
            <img :src="src" :alt="`Nodibet slide ${index + 1}`" />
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

      <div class="content-grid">
        <article class="content-card" v-for="(card, index) in cards" :key="index">
          <span class="eyebrow">{{ card.eyebrow }}</span>

          <div class="card-body">
            <h2 v-if="card.heading">{{ card.heading }}</h2>

            <div class="card-content">
              <p class="card-description" v-html="card.previewHtml"></p>

              <ul class="benefit-list" v-if="card.descriptionBullets?.length || card.bullets?.length">
                <li v-for="(bullet, bulletIndex) in card.descriptionBullets" :key="`desc-${bulletIndex}`">
                  {{ bullet }}
                </li>
                <li v-for="(bullet, bulletIndex) in card.bullets" :key="`main-${bulletIndex}`">{{ bullet }}</li>
              </ul>

              <p v-if="card.extraText">{{ card.extraText }}</p>
            </div>
          </div>

          <button v-if="!card.disableReadMore" type="button" class="read-more-btn" @click="openDialog(card)">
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
          <p v-if="activeDialogCard.description" class="dialog-description" v-html="activeDialogCard.descriptionHtml"></p>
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
          <p v-if="activeDialogCard.extraText" class="dialog-description">{{ activeDialogCard.extraText }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { onMounted, onUnmounted, ref } from 'vue'

export default {
  name: 'EnNodibet',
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
      'Cold-Pressed Red Pepper Seed Oil',
      'Cold-Pressed Flaxseed Oil',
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
        description:
          'Premium Food Supplement\n\nNodibet® is a premium food supplement with an innovative formula containing propolis and exclusive cold-pressed seed oils. It is designed to complement a balanced lifestyle, a varied diet, and a regular wellness routine.\n\nThe ingredients in Nodibet® are selected for their natural origin and for their well-known nutritional profile, including naturally occurring antioxidants and unsaturated fatty acids. Nodibet® is not a medicine and is not intended to diagnose, treat, cure, or prevent any disease.',
      },
      {
        eyebrow: 'Description',
        description:
          'Nodibet® combines propolis with cold-pressed seed oils in capsule form. Propolis is a natural substance produced by bees and has a long history of traditional use. Cold-pressed seed oils are valued for their naturally occurring fatty acids and antioxidant components.\n\nThe propolis used in Nodibet® is supplied by Bnatural Italy Co., which has developed patented raw-material technology. The formula is designed for people who are looking for a premium food supplement based on carefully selected natural ingredients.',
      },
      {
        eyebrow: 'The Nutritional Benefits of Nodibet®',
        description:
          'Nodibet® offers a distinctive combination of natural propolis and cold-pressed seed oils. As part of a varied and balanced diet, its ingredients may help support general nutritional wellbeing through their natural content of unsaturated fatty acids and antioxidant compounds.\n\nThe product should be used as a food supplement and should not replace a balanced diet, prescribed treatment, or medical advice. People with a medical condition, people using medication, pregnant or breastfeeding women, and people with allergies to bee products should consult a healthcare professional before use.',
      },
      {
        eyebrow: 'How It Works as a Food Supplement',
        description:
          'Oxidative stress is widely discussed in nutrition and wellness because it is related to the balance between free radicals and antioxidant compounds in the body. Nutrients and natural compounds with antioxidant properties are commonly used in food supplements to support general wellbeing.\n\nNodibet® contains propolis and cold-pressed seed oils that naturally provide valuable nutritional components. This makes the formula a refined supplement choice for people interested in natural ingredients, antioxidant support, and daily wellness routines.\n\nThe formula includes cold-pressed red pepper seed oil and propolis in liquid form, together with cold-pressed flaxseed oil. These ingredients are selected for quality, natural origin, and nutritional value.',
      },
      {
        eyebrow: 'How to Use',
        description:
          'Take up to 4 capsules daily, before or after meals, unless otherwise advised by a healthcare professional. Do not exceed the recommended daily dose. Food supplements should not be used as a substitute for a varied and balanced diet and a healthy lifestyle. Keep out of reach of children.',
      },
      {
        eyebrow: 'The Formula',
        description:
          'Cold-Pressed Red Pepper Seed Oil\n\nExtracted from red pepper seeds by the cold-press method. A distinctive seed oil selected for its natural nutritional profile and valuable fatty-acid content.\n\nCold-Pressed Flaxseed Oil\n\nExtracted from flaxseeds by the cold-press method. A well-known plant oil valued for its naturally occurring unsaturated fatty acids.\n\nPropolis\n\nPrepared from honey bee hives. A natural bee-derived ingredient traditionally valued for its characteristic composition and antioxidant properties.',
      },
      {
        eyebrow: 'Important Notice',
        description:
          'Nodibet® is a food supplement, not a medicinal product. It is not intended for the diagnosis, treatment, cure, or prevention of any disease. Product information is for general wellness and nutritional purposes only. For health-related questions, please consult a qualified healthcare professional.',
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

@media (max-width: 900px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .slides {
    width: 100%;
    max-width: 700px;
    margin: 0 auto;
    aspect-ratio: 1920 / 868;
  }
}

@media (max-width: 640px) {
  .product-page {
    padding: 1.25rem 0.75rem 2rem;
  }

  .content-card {
    padding: 0.9rem;
  }
}
</style>
