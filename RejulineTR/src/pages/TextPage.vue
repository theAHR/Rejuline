<template>
  <section class="page-section">
    <div class="page-header">
      <h1>{{ title }}</h1>
      <p>{{ content }}</p>
    </div>
  </section>
</template>

<script>
import { useRoute } from 'vue-router'

export default {
  name: 'TextPage',
  setup() {
    const route = useRoute()
    return {
      title: route.meta.title || '',
      content: route.meta.content || '',
    }
  }
}
</script>

<style scoped>
.page-section {
  width: 100%;
  max-width: 960px;
  margin: 2.5rem auto;
  padding: 0 0.75rem;
}

.page-header h1 {
  margin-bottom: 0.9rem;
  font-size: clamp(2rem, 2.5vw, 3rem);
}

.page-header p {
  color: #475569;
  line-height: 1.75;
}

@media (max-width: 640px) {
  .page-section {
    margin: 1.5rem auto;
    padding: 0 0.35rem;
  }
}
</style>
