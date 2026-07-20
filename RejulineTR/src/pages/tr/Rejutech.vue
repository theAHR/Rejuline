<template>
  <section class="rejutech-page">
    <div class="hero-banner">
      <img
        src="/Rejutech.png"
        alt="Rejutech — gül suyu temalı ürün görseli"
        class="hero-img"
        width="1600"
        height="500"
        fetchpriority="high"
      />
    </div>

    <article class="intro-card">
      <h3>Rejutech:</h3>
      <p class="intro-text">
        Özellikle Rejuline gül suyu ürünlerinin kullanımı için yenilikçi bir yaklaşımla tasarlanmış cihazlar serisi. Rejutech serisi aşağıdaki ürünleri içerir:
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
          <p class="coming-soon">Çok yakında…</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
const products = [
  {
    image: '/Rejutech-product.jpg.webp',
    title: 'Rejutech Su Püskürteci',
    description:
      'Modern teknoloji ürünü bu püskürtücü, benzersiz ve güzel tasarımıyla, mikser tarafından hazırlanmış su partiküllerini akıllı moleküllerin (dozu artırılmış su partikülleri) özelliklerinde herhangi bir değişim olmayacak şekilde püskürtür; bu su partiküllerinin vücudunuzla ilk temasında, organlarınızdaki hücre aklı üzerindeki etkilerine bizzat tanık olursunuz. Bu cihaz Android kablo aracılığıyla bataryayla şarj edilebilir ve transparan su haznesine sahiptir.',
  },
  {
    image: '/Rejutech-product1.jpg.webp',
    title: 'Rejutech Mikser',
    description:
      '(Özel elektromanyetik özelliklere sahip) Akıllı su moleküllerinin Rejuline şişesi içine belirlenen hacimde dağıtımı için tasarlanmış yenilikçi cihaz. Mikserin merkez ekseninden su partiküllerine doğru mavi bir ışık yayılır. Başlat butonuna bastıktan sonra mikser çalışmaya başlar ve tanımlanan süre dolunca çalışmayı durdurur.',
  },
  {
    image: '/Rejutech-product2.jpg.webp',
    title: 'Rejutech Kablo, Adaptör ve AAA Pil (3,7 V)',
    description:
      'Rejutech Su Püskürtecinin özel şarj edilebilir pillerle daha yüksek performans ve maksimum kullanım ömrü sağlaması için yenilikçi bir yaklaşımla teknik olarak geliştirilmiş ve tasarlanmıştır. Kablo, içindeki LED gösterge ile kullanıcı dostu bir tasarıma sahiptir.',
  },
  {
    image: '/Rejutech-product3.jpg.webp',
    title: 'Rejutech Şişe',
    description:
      'Bu hazne Rejutech Mikserin içine sığacağı ve üzerine takılacağı şekilde tasarlanmıştır. Kaynatılıp soğumuş suyu işaretli çizgiye kadar dökün; ardından Rejuline gül suyunu ekleyin. Rejutech Mikseri takıp başlatın, karıştırma süresinin sonunda, dozu artırılmış suyunuz hazır olacaktır.',
  },
]

export default {
  name: 'TrRejutech',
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
