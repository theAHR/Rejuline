<template>
  <section class="page-section">
    <div class="page-header">
      <h1>{{ pageTitle }}</h1>
      <p>{{ pageContent }}</p>
    </div>

    <div class="product-grid">
      <RouterLink
        v-for="item in items"
        :key="item.slug"
        :to="productLink(item.slug)"
        class="product-card"
      >
        <div class="product-title">{{ item.title }}</div>
        <div class="product-meta">{{ subTitle }}</div>
      </RouterLink>
    </div>
  </section>
</template>

<script>
import { useRoute } from 'vue-router'

export default {
  name: 'ProductsPage',
  setup() {
    const route = useRoute()
    const meta = route.meta
    const pageTitle = meta.title || ''
    const pageContent = meta.content || ''
    const items = meta.items || []
    const subTitle = route.meta.language === 'tr' ? 'Ürüne göz atın' : 'View product details'

    const productLink = (slug) => {
      if (route.meta.language === 'tr') {
        return `/tr/urunler/${slug}`
      }
      return `/en/products/${slug}`
    }

    return {
      pageTitle,
      pageContent,
      items,
      subTitle,
      productLink,
    }
  }
}
</script>

<style scoped>
.page-section {
  width: 100%;
  max-width: 1100px;
  margin: 2.5rem auto;
  padding: 0 0.75rem;
}

.page-header h1 {
  margin-bottom: 0.8rem;
  font-size: clamp(2rem, 2.5vw, 3rem);
}

.page-header p {
  margin: 0;
  color: #475569;
}

.product-grid {
  display: grid;
  gap: 1rem;
  margin-top: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.product-card {
  display: block;
  padding: 1.5rem;
  border-radius: 1.25rem;
  background: #ffffff;
  box-shadow: 0 18px 40px rgba(16, 42, 67, 0.08);
  color: #102a43;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
}

.product-title {
  font-size: 1.15rem;
  font-weight: 700;
}

.product-meta {
  margin-top: 0.75rem;
  color: #64748b;
}

@media (max-width: 640px) {
  .page-section {
    margin: 1.5rem auto;
    padding: 0 0.35rem;
  }
}
</style>
