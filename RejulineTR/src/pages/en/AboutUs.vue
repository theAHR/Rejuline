<template>
  <article class="about-page">
    <div class="hero-banner">
      <img
        src="/lab.png"
        alt="Rejuline — modern laboratory and research environment"
        class="hero-img"
        width="1600"
        height="500"
        fetchpriority="high"
      />
    </div>

    <div class="content-card">
      <header class="page-head">
        <h1>About Rejuline</h1>
      </header>

      <section class="block">
        <p>
          The origin of the word Rejuline is “Rejuvenate” which means “being young again”.
        </p>
        <p>
          The purpose of the creation of the brand Rejuline® is creating a new line of protocols and products in the field of health for being young again.
        </p>
      </section>

      <section class="block">
        <h2>Our History</h2>
        <p>
          In 2015 a group of scientists who have researched on alternative methods for chronic diseases since 1990, funded the Rejuline® Corporation in Italy. The Rejuline® model is the fruit of their effort. Based on Rejuline model the biological process in cells of living organs has been analyzed with a different approach. The outcome of this approach is new methods for improving cell functions. In Rejuline model it is presumed that, a living cellule has consciousness and wisdom which controls all the reactions and functions of the cell, living organs and body. Although the hypothesis has been stated by different scientists around the world, there is no product based on it in the market to affect the cellular wisdom. Rejuline® has been innovating new products for chronic disease by caring for cellular wisdom.
        </p>
        <p>
          Also regarding natural products, Rejuline has new approaches by using its own formulas and latest technologies to reach the most valuable natural ingredients, providing new products for people who has not been satisfied by the routine medicines.
        </p>
      </section>
    </div>
  </article>
</template>

<script>
export default {
  name: 'EnAboutUs',
}
</script>

<style scoped>
.about-page {
  width: 100%;
  max-width: 920px;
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
  border-radius: 1.5rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.07);
}

.page-head {
  margin-bottom: 1.25rem;
}

.page-head h1 {
  margin: 0;
  color: #0f172a;
  font-size: clamp(1.75rem, 2.8vw, 2.35rem);
  line-height: 1.15;
  font-weight: 800;
}

.block + .block {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
}

.block h2 {
  margin: 0 0 0.85rem;
  color: #0f172a;
  font-size: clamp(1.15rem, 2vw, 1.35rem);
  line-height: 1.25;
}

.block p {
  margin: 0 0 1rem;
  color: #334155;
  line-height: 1.8;
  font-size: 1rem;
}

.block p:last-child {
  margin-bottom: 0;
}

@media (max-width: 640px) {
  .about-page {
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
    border-radius: 1.15rem;
    padding: 1rem;
  }
}
</style>
