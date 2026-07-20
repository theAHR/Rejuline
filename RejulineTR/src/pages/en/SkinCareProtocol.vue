<template>
  <article class="protocol-page">
    <div class="video-banner">
      <video class="protocol-video" autoplay muted loop preload="metadata" playsinline>
        <source src="/RejulineSkinCareProtocol.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>

    <div class="content-card">
      <header class="page-head">
        <h1>Rejuline Skin Care Protocol</h1>
        <p class="lead">
          The protocol consists of the daily use of Nodibet capsules plus Rejuline skin care oil which are being used by following the specific instruction as below:
        </p>
      </header>

      <section class="block">
        <h2>Morning</h2>
        <ol class="steps">
          <li>Take one Nodibet capsule before breakfast.</li>
          <li>Wash the skin and wait some minutes.</li>
          <li>Turn the cap to open the bottle.</li>
          <li>Keep the bottle head down.</li>
          <li>The oil drops on skin slowly.</li>
          <li>Some drops are enough!</li>
          <li>
            Dispense the oil on the area and rub the skin gently. For the face you could drop the oil onto fingers then dispense the product on your face and rub the area. To be sure about reaching the oil to all the points of the face especially on the eyelids, using a mirror is recommended.
          </li>
          <li>Hydrate the area after 10 minutes by using warm water. Cotton pad could be used for the purpose.</li>
          <li>Wait till the water be absorbed by the skin.</li>
        </ol>
      </section>

      <section class="block">
        <h2>Noon</h2>
        <ol class="steps">
          <li>Take one Nodibet capsule before lunch.</li>
        </ol>
      </section>

      <section class="block">
        <h2>Evening</h2>
        <ol class="steps">
          <li>Wash the skin and wait some minutes and follow the instruction of skin care oil as mentioned for the morning.</li>
        </ol>
      </section>

      <section class="block">
        <h2>Recommendations</h2>
        <ul class="bullets">
          <li>For the wrinkles, using the skin care oil more than 2 times per day is recommended. Rub the skin gently for 1 minute.</li>
          <li>Skin care oil is very effective on the nails too so using the product on the nails, especially on the root area, is recommended.</li>
          <li>In cold weather use the product more times daily.</li>
          <li>After shaving using the skin care oil on the area is highly recommended (for women and men). It soothes the skin and protects it from acne and local chronic inflammation.</li>
          <li>To be witness of the effects and benefits of the skin care oil, take some sharp photos from the face. After 1 week, 1 month and … take photos like first day and compare the skin features.</li>
        </ul>
      </section>
    </div>
  </article>
</template>

<script>
export default {
  name: 'EnSkinCareProtocol',
}
</script>

<style scoped>
.protocol-page {
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  padding: 1rem 0.75rem 3rem;
}

.video-banner {
  border-radius: 1.25rem;
  overflow: hidden;
  box-shadow: 0 22px 56px rgba(15, 23, 42, 0.1);
  margin-bottom: 1.75rem;
  border: 1px solid rgba(15, 23, 42, 0.06);
  background: #0b1220;
}

.protocol-video {
  display: block;
  width: 100%;
  height: auto;
  max-height: clamp(220px, 38vw, 480px);
  object-fit: cover;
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
  margin: 0 0 0.75rem;
  color: #0f172a;
  font-size: clamp(1.75rem, 2.8vw, 2.35rem);
  line-height: 1.15;
  font-weight: 800;
}

.lead {
  margin: 0;
  color: #64748b;
  line-height: 1.75;
  font-size: 1.02rem;
}

.block + .block {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
}

.block h2 {
  margin: 0 0 0.85rem;
  color: #f16c2a;
  font-size: clamp(1.15rem, 2vw, 1.35rem);
  line-height: 1.25;
}

.steps,
.bullets {
  margin: 0;
  padding-left: 1.15rem;
  color: #334155;
  line-height: 1.85;
  font-size: 1rem;
}

.steps li,
.bullets li {
  margin-bottom: 0.65rem;
}

.steps li:last-child,
.bullets li:last-child {
  margin-bottom: 0;
}

@media (max-width: 640px) {
  .protocol-page {
    padding: 0.75rem 0.35rem 2rem;
  }

  .video-banner {
    border-radius: 1rem;
    margin-bottom: 1.25rem;
  }

  .content-card {
    border-radius: 1.15rem;
    padding: 1rem;
  }
}
</style>
