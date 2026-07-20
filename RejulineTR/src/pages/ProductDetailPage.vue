<template>
  <section class="page-section">
    <div class="page-header">
      <h1>{{ itemTitle }}</h1>
      <p>{{ description }}</p>
    </div>

    <div class="detail-card">
      <p>{{ detailText }}</p>
      <RouterLink :to="parentLink" class="back-link">{{ backText }}</RouterLink>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const englishDescriptions = {
  'skin-care-oil': 'A nourishing oil designed to restore radiance and moisture.',
  nodibet: 'Nodibet supports balanced wellness with a precise botanical blend.',
  linolife: 'Linolife is formulated to protect and hydrate your skin all day.',
  tensolin: 'Tensolin helps soothe and renew with targeted actives.',
  'rejuline-rose-water': 'Rejuline Rose Water refreshes and tones for healthy-looking skin.',
}

const turkishDescriptions = {
  'cilt-bakim-yagi': 'Nemlendiren ve canlandıran bir cilt bakım yağı.',
  nodibet: 'Nodibet, bitkisel bileşimle dengeli bir destek sunar.',
  linolife: 'Linolife, cildinizi bütün gün korumak ve nemlendirmek için formüle edilmiştir.',
  tensolin: 'Tensolin, hedefli aktiflerle yatıştırır ve yeniler.',
  'rejuline-gul-suları': 'Rejuline Gül Suları, cildinizi ferahlatıp tonlandırır.',
}

export default {
  name: 'ProductDetailPage',
  setup() {
    const route = useRoute()
    const slug = route.params.slug
    const lang = route.meta.language
    const itemTitle = computed(() => {
      return route.meta.items?.find((item) => item.slug === slug)?.title || ''
    })
    const description = computed(() => {
      return lang === 'tr'
        ? `Detaylı bilgi: ${itemTitle.value}`
        : `Product detail: ${itemTitle.value}`
    })
    const detailText = computed(() => {
      return lang === 'tr'
        ? turkishDescriptions[slug] || 'Bu ürün için açıklama mevcut değil.'
        : englishDescriptions[slug] || 'No description available for this product.'
    })
    const parentLink = computed(() =>
      lang === 'tr' ? '/tr/urunler/cilt-bakim-yagi' : '/en/products/skin-care-oil'
    )
    const backText = computed(() => (lang === 'tr' ? 'Ürünlere geri dön' : 'Back to products'))

    return {
      itemTitle,
      description,
      detailText,
      parentLink,
      backText,
    }
  }
}
</script>

<style scoped>
.page-section {
  width: 80%;
  max-width: 920px;
  margin: 2.5rem auto;
}

.page-header h1 {
  margin-bottom: 0.8rem;
  font-size: clamp(2rem, 2.5vw, 3rem);
}

.page-header p {
  margin: 0;
  color: #475569;
}

.detail-card {
  margin-top: 2rem;
  padding: 2rem;
  border-radius: 1.5rem;
  background: #ffffff;
  box-shadow: 0 20px 50px rgba(16, 42, 67, 0.08);
  color: #102a43;
}

.detail-card p {
  margin: 0 0 1.5rem 0;
  color: #334155;
}

.back-link {
  display: inline-block;
  color: #2468f2;
  font-weight: 600;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}
</style>
