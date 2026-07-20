<template>
  <section class="product-page">
    <div class="content-shell">
      <article class="content-card">
        <h1>Tensolin Capsules</h1>
        <p class="coming-soon">Coming soon….</p>
        <p class="description">
          Rejuline third product to improve the immune system function.

          Rejuline has innovatively used pomegranate seed oil by its own particular cold pressed technology to bring a product for people who has not been satisfied from current medication for the hypertension.

          Extracting super fine and pure oils from the seeds of chili as well as the tomato seeds without passing from any heating procedure would lead to feel a real difference in your body after first days of starting taking the capsules. By daily using propolis besides the other natural ingredient you would improve your immune system as parallel as caring to hypertension.

          Parallel using Tensolin and Nodibet® liquid capsules would lead you to control hypertension and cholesterol sugar and other risky agents in the body.
        </p>
      </article>

      <div class="image-card">
        <img src="/lino.jpg.webp" alt="Tensolin capsules" loading="lazy" />
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'EnTensolin',
}
</script>

<style scoped>
.product-page {
  width: 100%;
  max-width: 1380px;
  margin: 0 auto;
  padding: 1rem 0.5rem 3rem;
}

.content-shell {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  align-items: stretch;
}

.content-card,
.image-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.75rem;
  padding: 1.5rem;
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.08);
}

.content-card h1 {
  margin: 0 0 0.65rem;
  color: #0f172a;
  font-size: clamp(1.45rem, 2.2vw, 2rem);
  line-height: 1.2;
}

.coming-soon {
  margin: 0 0 1rem;
  color: #f16c2a;
  font-weight: 700;
  font-size: 1.05rem;
}

.description {
  margin: 0;
  color: #334155;
  line-height: 1.85;
  white-space: pre-line;
}

.image-card {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 420px;
  background: #ffffff;
}

.image-card img {
  width: 100%;
  max-width: 420px;
  height: auto;
  object-fit: contain;
  border-radius: 1rem;
}

@media (max-width: 900px) {
  .content-shell {
    grid-template-columns: 1fr;
  }

  .image-card {
    min-height: 320px;
  }
}

@media (max-width: 640px) {
  .product-page {
    padding: 1rem 0.15rem 1.5rem;
  }

  .content-shell {
    gap: 0.75rem;
  }

  .content-card,
  .image-card {
    padding: 0.9rem;
    border-radius: 1.2rem;
  }
}
</style>
