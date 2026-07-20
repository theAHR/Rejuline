<template>
  <section class="product-page">
    <div class="hero-banner">
      <img
        src="/rose-water.png"
        alt="Rejuline Rose Water — rose and water themed product visual"
        class="hero-img"
        width="1600"
        height="500"
        fetchpriority="high"
      />
    </div>

    <article class="content-card">
      <h1>Rejuline Rose Water</h1>
      <p class="coming-soon">Coming soon….</p>
      <p class="description">
        A new hypothesis has been raised among scientists and biologists all over the world which is states that cells have wisdom and losing this wisdom or any disorder in it would lead to anomalies in cells’ functions This wisdom has electromagnetic characteristics It is presumed that the electromagnetic characteristics is the source of the data which forms the cell’s wisdom similar to what is happening in a computer program (it has been proved that water molecules has the capability of recording and transferring electromagnetic data).The reason you feel well when you get into some springs in nature is that the water molecules of those springs affect the cell wisdom of your body without being absorbed so you feel changes in your mood and some of your physical problems are being healed. Rejuline rose waters is being prepared by using some natural healing spring waters in distillation process and rose flowers so it has some minerals inside. The product contains natural molecules which help to improve tonicity of nervous system that has been known as the basic reason of various chronic diseases. Also Rejuline believes that the product could affect electromagnetic properties of cells to make them perform better. Rejuline rose waters are presented in 20ml glass bottles with dispenser. To use the products perfectly and with most efficiency, Rejuline has designed Rejutech mixer and water atomizer. By using cooled boiled water in specific bottle and adding the product inside and then use Rejutech Mixer after 4 minutes the final water solution will be ready to drink as well as spraying by Rejutech water atomizer. The user will be surprised because of the feeling which is being experienced for the first time!
      </p>
    </article>
  </section>
</template>

<script>
export default {
  name: 'EnRejulineRoseWater',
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
