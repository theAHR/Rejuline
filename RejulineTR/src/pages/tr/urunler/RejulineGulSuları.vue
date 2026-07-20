<template>
  <section class="product-page">
    <div class="hero-banner">
      <img
        src="/rose-water.png"
        alt="Rejuline Gül Suları — gül ve su temalı ürün görseli"
        class="hero-img"
        width="1600"
        height="500"
        fetchpriority="high"
      />
    </div>

    <article class="content-card">
      <h1>Rejuline Gül Suları</h1>
      <p class="coming-soon">Çok yakında…</p>
      <p class="description">
        Dünyadaki bilim insanlarının ve biyologların geliştirdiği yeni bir hipoteze göre, hücrelerin de bir aklı var ve bu aklın yitirilmesi ya da herhangi bozukluğa uğraması, hücrelerin işlevlerinde anomalilere sebep oluyor. Bu akıl elektromanyetik özelliklere sahip. Elektromanyetik özelliklerin, tıpkı bir bilgisayar programında olduğu gibi, hücrenin aklını oluşturan verilerin kaynağı olduğu varsayılıyor (su moleküllerinin elektromanyetik verileri kaydetme ve aktarma özelliğine sahip oldukları kanıtlanmıştır). Doğal bir su kaynağına girdiğinizde iyi hissetmenizin sebebi, bu kaynaktaki su moleküllerinin vücudunuzdaki hücrelere ait aklın emilmeden kendini iyi hissetmesini sağlaması, böylelikle ruh halinizdeki değişimleri hissedebiliyorsunuz ve birtakım fiziksel sorunlarınız tedavi ediliyor. Rejuline gül suları, birtakım doğal sağaltıcı suların ve gül çiçeklerinin distilasyon işleminden geçirilmesiyle hazırlanıyor; böylelikle bazı mineraller içeriyor. Ürün, çeşitli kronik hastalıkların ana sebebi olarak bilinen sinir sisteminin tonisitesini iyileştirmeye yardımcı doğal moleküller içeriyor. Rejuline ayrıca, ürünün hücrelerin elektromanyetik özellikleri üzerinde etkide bulunarak onların daha iyi performans göstermesini sağlayabileceğine inanıyor. Rejuline gül suları, sprey uçlu 20 ml’lik cam şişelerde sunuluyor. Rejuline, ürünü mükemmel ve en etkin biçimde kullanabilmeniz için Rejutech karıştırıcıyı ve fısfısı tasarladı. Kaynatılıp soğutulmuş suyu şişe içine koyup ürünü içine ekledikten sonra, Rejutech mikseri 4 dakika boyunca kullanın; sonuçta ortaya çıkan su çözeltisi içmeye veya Rejutech fısfısla sıkılmaya hazır hale gelir.
      </p>
    </article>
  </section>
</template>

<script>
export default {
  name: 'TrRejulineGulSuları',
}
</script>

<style scoped>
.product-page {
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

.content-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.75rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.08);
}

.content-card h1 {
  margin: 0 0 0.65rem;
  color: #0f172a;
  font-size: clamp(1.45rem, 2.2vw, 2rem);
  line-height: 1.2;
}

.coming-soon {
  margin: 0 0 1.1rem;
  color: #f16c2a;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: 0.02em;
}

.description {
  margin: 0;
  color: #334155;
  line-height: 1.85;
  font-size: 1rem;
}

@media (max-width: 640px) {
  .product-page {
    padding: 0.75rem 0.35rem 2rem;
  }

  .hero-banner {
    border-radius: 1rem;
    margin-bottom: 1.25rem;
  }

  .hero-img {
    height: clamp(140px, 38vw, 220px);
  }

  .content-card {
    border-radius: 1.2rem;
    padding: 1rem;
  }
}
</style>
