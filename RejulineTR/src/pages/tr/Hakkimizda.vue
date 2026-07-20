<template>
  <article class="about-page">
    <div class="hero-banner">
      <img
        src="/lab.png"
        alt="Rejuline — modern laboratuvar ve araştırma ortamı"
        class="hero-img"
        width="1600"
        height="500"
        fetchpriority="high"
      />
    </div>

    <div class="content-card">
      <header class="page-head">
        <h1>Rejuline Hakkında</h1>
      </header>

      <section class="block">
        <p>
          Rejuline sözcüğü, “yeniden gençleşmek” anlamına gelen “rejuvenate” kelimesinden türemiştir.
        </p>
        <p>
          Rejuline® markasının kuruluşundaki amaç, yeniden gençleşmeniz için sağlık alanında yeni protokoller ve ürünler serisi yaratmaktır.
        </p>
      </section>

      <section class="block">
        <h2>Tarihçe</h2>
        <p>
          1990’dan bu yana kronik hastalıkların tedavisinde alternatif yöntemler üzerinde çalışan bir grup bilim insanı, 2015 yılında İtalya’da Rejuline® Şirketini kurmuştur. Rejuline® modeli onların çabalarının meyvesidir. Rejuline® modelinde, yaşayan organların hücrelerindeki biyolojik süreçler farklı bir yaklaşımla analiz edilmiştir. Bu yaklaşımın sonucunda, hücre fonksiyonlarını iyileştirmek adına yeni yöntemler ortaya çıkmıştır. Rejuline® modelinde, yaşayan bir hücrenin, kendisinin, canlı organların ve vücudun tüm reaksiyonlarını ve işlevlerini kontrol eden bir bilince ve akla sahip olduğu varsayılmıştır. Hipotez tüm dünyadaki farklı bilim insanlarınca ortaya konmuş olsa da, piyasada hücre bilgeliğine etki edecek nitelikte bir ürün yoktur. Rejuline® hücre bilgeliğini dikkate alarak, kronik hastalıklara yönelik yeni ürünler geliştirmektedir.
        </p>
        <p>
          Rejuline doğal ürünler konusunda da, en değerli doğal içeriklere ulaşmak adına kendi formüllerini ve en son teknolojiyi kullanarak yeni yaklaşımlar geliştirmiş, bunun sonucunda rutin ilaçlarla çare bulamayan kişiler için yeni ürünler ortaya çıkarmıştır.
        </p>
      </section>
    </div>
  </article>
</template>

<script>
export default {
  name: 'TrHakkimizda',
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
