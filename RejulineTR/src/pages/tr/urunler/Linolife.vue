<template>
  <section class="product-page">
    <div class="content-shell">
      <article class="content-card">
        <h1>Linolife Kapsüller</h1>
        <p class="coming-soon">Çok yakında…</p>
        <p class="description">
          Rejuline’dan bağışıklık sistemini güçlendiren ikinci ürün.

          Biri size “çok hafif hissediyorum” dediğinde yaşınız aklınıza gelebilir! Linolife dünyadaki en değerli doğal bileşenler olan çörek otu tohumu, acı biber ve propolis yağından oluşan süper saf ve ince tohum yağları bakımından zengindir. Vücudunuzu böylesine özel maddelerle beslemek bağışıklık sisteminizi güçlendirir ve her gün böyle hissetmenizi sağlar.

          Yaşınızı unutun!

          Ve 50 yaşından büyükseniz ya da fazla kilolarınızla birlikte hipertansiyon probleminiz varsa, ya da diyabetten veya kronik ağrılardan mustaripseniz, Rejuline Akışkan Kapsülleri her gün kullanmaya devam edin. Nodibet, Tensolin ve Linolife akışkan kapsülleri her gün kullanmanız önerilir. Vücut performansınızdaki değişimlere 2-3 gün içinde tanık olacaksınız.
        </p>
      </article>

      <div class="image-card">
        <img src="/lino.jpg.webp" alt="Linolife kapsüller" loading="lazy" />
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'TrLinolife',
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
