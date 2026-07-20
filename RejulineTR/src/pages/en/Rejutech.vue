<template>
  <section class="rejutech-page">
    <div class="hero-banner">
      <img
        src="/Rejutech.png"
        alt="Rejutech — rose water themed product visual"
        class="hero-img"
        width="1600"
        height="500"
        fetchpriority="high"
      />
    </div>

    <article class="intro-card">
      <h3>Rejutech:</h3>
      <p class="intro-text">
        Series of the devices which have been designed innovatively to be used especially for Rejuline Rose water products. Now Rejutech contains the following items:
      </p>
    </article>

    <div class="products-grid">
      <article v-for="(item, index) in products" :key="index" class="product-card">
        <div class="product-image-wrap">
          <img :src="item.image" :alt="item.title" class="product-img" loading="lazy" />
        </div>
        <div class="product-body">
          <h2>{{ item.title }}</h2>
          <p class="product-desc">{{ item.description }}</p>
          <p class="coming-soon">Coming Soon...</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
const products = [
  {
    image: '/Rejutech-product.jpg.webp',
    title: 'Rejutech Water Atomizer',
    description:
      'With its unique and beautiful design and using modern technology, it atomizes water particles that is prepared by the mixer in a way that no conversion can occur in the properties of this intelligent water molecules (potentiated water particles) and after the first contact of this water particles with your body, you witness their effect on the cell wisdom of your body organs. This device is battery chargeable with android cable and has a transparent water container.',
  },
  {
    image: '/Rejutech-product1.jpg.webp',
    title: 'Rejutech Mixer',
    description:
      'Innovative device for distributing intelligent water molecules (with particular electro-magnetic properties) into specific volume of water in Rejuline bottle. A blue light is emitted from central axis of the mixer to water particles. After pressing start button mixer begins to work and after the time that defined for it elapsed. it stops working.',
  },
  {
    image: '/Rejutech-product2.jpg.webp',
    title: 'Rejutech Cable, Adapter and AAA Battery (3.7 V)',
    description:
      'Technically has been developed and designed innovatively for users to charge the Rejutech Water Atomizer with better performance and maximum lifetime for the particular rechargeable batteries. The cable has been designed user friendly with a built-in LED indicator.',
  },
  {
    image: '/Rejutech-product3.jpg.webp',
    title: 'Rejutech Bottle',
    description:
      'This container is designed in a way that Rejutech Mixer can be fixed and attached on it. Pour cooled boiled water to the marked line then dispense Rejuline rose water. Fix Rejutech Mixer and turn it on, after mixing time elapsed. the potentiated water is ready.',
  },
]

export default {
  name: 'EnRejutech',
  setup() {
    return { products }
  },
}
</script>

<style scoped>
.rejutech-page {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 0.75rem 3rem;
}

.hero-banner {
  border-radius: 1.25rem;
  overflow: hidden;
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.1);
  margin-bottom: 1.75rem;
  border: 1px solid rgba(15, 23, 42, 0.06);
}

.hero-img {
  display: block;
  width: 100%;
  height: clamp(160px, 28vw, 360px);
  object-fit: cover;
  object-position: center;
}

.intro-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.75rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.08);
  margin-bottom: 1.75rem;
}

.intro-card h3 {
  margin: 0 0 0.85rem;
  color: #f16c2a;
  font-size: 24px;
  line-height: 1.2;
}

.intro-text {
  margin: 0;
  color: #334155;
  line-height: 1.75;
  font-size: 1.02rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.08);
}

.product-image-wrap {
  background: linear-gradient(180deg, #ffffff 0%, #fff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  padding: 1rem;
}

.product-img {
  width: 100%;
  max-height: 220px;
  object-fit: contain;
}

.product-body {
  padding: 1.15rem 1.25rem 1.35rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-body h2 {
  margin: 0 0 0.65rem;
  color: #0f172a;
  font-size: clamp(1.05rem, 1.8vw, 1.2rem);
  line-height: 1.3;
}

.product-desc {
  margin: 0 0 0.85rem;
  color: #334155;
  line-height: 1.72;
  font-size: 0.95rem;
  flex: 1;
}

.coming-soon {
  margin: 0;
  color: #f16c2a;
  font-weight: 700;
  font-size: 0.98rem;
  letter-spacing: 0.02em;
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: 1fr;
  }

  .product-image-wrap {
    min-height: 180px;
  }
}

@media (max-width: 640px) {
  .rejutech-page {
    padding: 0.75rem 0.35rem 2rem;
  }

  .hero-banner {
    border-radius: 1rem;
    margin-bottom: 1.25rem;
  }

  .hero-img {
    height: clamp(140px, 38vw, 220px);
  }

  .intro-card {
    border-radius: 1.2rem;
    padding: 1rem;
  }

  .product-card {
    border-radius: 1.2rem;
  }

  .product-body {
    padding: 1rem;
  }
}
</style>
