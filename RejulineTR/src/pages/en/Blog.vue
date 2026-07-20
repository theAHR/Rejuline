<template>
  <section class="blog-page">
    <div class="post-grid">
      <article v-for="post in posts" :key="post.id" class="post-card">
        <div class="post-thumb">
          <img :src="post.image" :alt="post.title" loading="lazy" />
        </div>
        <div class="post-body">
          <h2>{{ post.title }}</h2>
          <p class="excerpt">{{ post.excerpt }}</p>
          <button type="button" class="read-more" @click="openPost(post)">
            Read more »
          </button>
        </div>
      </article>
    </div>

    <div
      v-if="activePost"
      class="dialog-backdrop"
      role="presentation"
      @click.self="closePost"
    >
      <div
        class="dialog-panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="dialogTitleId"
      >
        <button type="button" class="dialog-close" aria-label="Close" @click="closePost">
          ×
        </button>
        <div class="dialog-layout">
          <main class="dialog-main">
            <div class="dialog-thumb">
              <img :src="activePost.image" :alt="activePost.title" />
            </div>
            <h2 :id="dialogTitleId" class="dialog-title">{{ activePost.title }}</h2>
            <div class="dialog-content">
              <template v-for="(block, i) in activePost.blocks" :key="i">
                <p v-if="block.type === 'p'" class="dialog-p">{{ block.text }}</p>
                <h3 v-else-if="block.type === 'h3'" class="dialog-h3">{{ block.text }}</h3>
                <ul v-else-if="block.type === 'ul'" class="dialog-ul">
                  <li v-for="(item, j) in block.items" :key="j">{{ item }}</li>
                </ul>
              </template>
            </div>
          </main>

          <aside class="dialog-aside" aria-label="Other posts">
            <div class="aside-head">
              <div class="aside-title">Other posts</div>
              <div class="aside-sub">Select an article to jump quickly</div>
            </div>

            <div class="aside-list">
              <button
                v-for="post in sidebarPosts"
                :key="post.id"
                type="button"
                class="aside-item"
                @click="openPost(post)"
              >
                <img :src="post.image" :alt="post.title" class="aside-thumb" loading="lazy" />
                <div class="aside-text">
                  <div class="aside-item-title">{{ post.title }}</div>
                  <div class="aside-item-excerpt">{{ post.excerpt }}</div>
                </div>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

const posts = [
  {
    id: 'watermelon-seed-oil',
    image: '/blog1.webp',
    title: 'Watermelon Seed Oil and Skin',
    excerpt:
      'Watermelon seed oil (also known as Ootanga oil and Kalahari oil) is a lightweight, nourishing oil rich in Omega-6 and Omega-9.',
    blocks: [
      {
        type: 'p',
        text:
          'Watermelon seed oil is also known as Ootanga oil and Kalahari oil. In Africa, watermelon seeds are valued for the exceptionally nourishing oil they contain.',
      },
      {
        type: 'p',
        text:
          'Traditionally, the seeds are separated from the fruit and sun-dried outdoors. After drying, they are pressed to extract the beneficial oil. Watermelon seed oil is exceptionally rich in essential fatty acids such as Omega-6 and Omega-9, which makes it highly nourishing. It is also considered very restorative and may help support the repair of damaged or irritated skin. Because it is light and tends to absorb quickly, it can be a good fit for oilier skin types as well.',
      },
      { type: 'h3', text: 'Helps reduce the look of dark circles' },
      {
        type: 'p',
        text:
          'Watermelon seed oil can be very effective in helping reduce the appearance of dark circles and discoloration around the eyes. It contains significant amounts of vitamin E, which is considered important for this concern.',
      },
      {
        type: 'p',
        text:
          'Vitamin E is a powerful antioxidant. By helping fight free-radical damage and supporting circulation in the area, it can contribute to a brighter-looking under-eye appearance.',
      },
      { type: 'h3', text: 'Detox-supportive' },
      {
        type: 'p',
        text:
          'Some sources suggest that topical or internal use of this oil may support skin detoxification by helping clear pores and supporting liver function. Watermelon is widely associated with detox routines, so it is reasonable that its seed oil is also linked with similar benefits. When applied to the skin, it can help lift impurities and support a cleaner-looking complexion.',
      },
      { type: 'h3', text: 'Anti-aging support' },
      {
        type: 'p',
        text:
          'With antioxidant compounds such as phenolics, lycopene, and carotenoids, this oil may help reduce the appearance of wrinkles and the look of uneven pigmentation.',
      },
      {
        type: 'p',
        text:
          'Because it is rich in omega fatty acids, watermelon seed oil is often considered a supportive ingredient for a more youthful-looking glow. With regular nighttime use, it may help soften the appearance of fine lines while absorbing well for a smoother-looking finish.',
      },
      { type: 'h3', text: 'Anti-inflammatory support' },
      {
        type: 'p',
        text:
          'Applying watermelon seed oil to inflamed-looking areas—such as those prone to psoriasis, rosacea, eczema, or acne marks—may help soothe irritation and support skin comfort.',
      },
    ],
  },
  {
    id: 'plum-kernel-oil',
    image: '/blog2.webp',
    title: 'Plum Kernel Oil and Skin',
    excerpt:
      'A pure oil cold-pressed from the kernels of French Ente plum—silky feel, strong antioxidants, and quick absorption.',
    blocks: [
      {
        type: 'p',
        text:
          'Plum oil, also known as plum kernel oil, is a pure oil extracted by cold-pressing the kernels (seeds) of the French Ente plum.',
      },
      {
        type: 'p',
        text:
          'This rich oil moisturizes the skin while leaving a non-sticky, silky feel. It absorbs beautifully and does not leave an uncomfortable tacky residue. Because it contains essential fatty acids that act as powerful antioxidants—helping protect the skin from free-radical damage—it is highly nourishing. It may also help support repair and a more youthful, radiant appearance.',
      },
      {
        type: 'p',
        text:
          'When used topically, the emollient nature of plum kernel oil can help reduce flaking, support moisture retention, and improve the look of dry patches. It is also often mentioned in the context of inflammatory skin concerns such as rosacea, psoriasis, and eczema.',
      },
      {
        type: 'p',
        text:
          'Plum kernel oil absorbs quickly and has a very fine texture that can suit oilier skin types as well. Thanks to its texture and antioxidant profile, it is often considered ideal for maintaining a youthful-looking, luminous complexion.',
      },
      {
        type: 'p',
        text:
          'Rich in Omega-6 and oleic acid, plum kernel oil supports hydration and nourishment. Vitamins A and E naturally present in the oil may help support skin renewal and collagen-related processes, helping soften the appearance of fine lines and wrinkles over time.',
      },
      {
        type: 'p',
        text:
          'Oxidation is a chemical reaction that can release free radicals and trigger chain reactions that may damage skin cells. Antioxidants such as tocopherols (vitamin E) can help stop these chain reactions.',
      },
    ],
  },
  {
    id: 'coconut-oil',
    image: '/blog3.webp',
    title: 'Coconut Oil and Skin',
    excerpt:
      'Deep moisturising, antibacterial support, and collagen-related benefits—traditional island use meets modern skincare.',
    blocks: [
      {
        type: 'p',
        text:
          'Until relatively recently, the benefits of coconut oil were mostly known to people living in regions where coconuts grow.',
      },
      {
        type: 'p',
        text:
          'It was like a well-kept secret. People in those regions used it for cooking as well as for skin and hair care—often out of necessity. The remarkable health and longevity associated with island communities that used coconut oil has become widely known.',
      },
      { type: 'h3', text: 'Coconut oil is an excellent skin moisturiser' },
      {
        type: 'p',
        text:
          'It can penetrate skin pores easily and leave little residue, supporting deep, comprehensive moisturising. Some studies on dry skin suggest coconut oil may help increase skin moisture and reduce eczema symptoms. Even if you have oily skin, you may still benefit from hydration—excess sebum production can sometimes be related to insufficient hydration. However, too much sebum can contribute to clogged pores and acne, especially when dry, flaky skin creates keratin plugs in follicles.',
      },
      { type: 'h3', text: 'Antibacterial and antimicrobial support' },
      {
        type: 'p',
        text:
          'The antibacterial properties of coconut oil may help protect the skin from potential pathogens and reduce the risk of bacterial infections that can worsen acne. Its antimicrobial effect is also often mentioned for supporting protection against fungal concerns on the skin.',
      },
      {
        type: 'p',
        text:
          'Coconut oil can help the face look smoother. Collagen—an important structural protein in deeper layers of the skin—helps maintain elasticity and smoothness, but it can be affected by UV exposure, pollution, smoking, and physical injury. Supporting timely repair is important. Coconut oil has been found to penetrate deeper layers, and its triglycerides may help attract protein molecules, supporting repair processes in the collagen layer.',
      },
      {
        type: 'p',
        text:
          'Premature aging is often linked to oxidative stress from UV exposure, environmental pollution, and skin damage caused by harsh chemicals or rough handling. Coconut oil may help reduce the impact of early aging in multiple ways. It can act as a gentle moisturiser that supports the skin without abrasive shedding.',
      },
    ],
  },
  {
    id: 'skin-and-liver-function',
    image: '/blog4.webp',
    title: 'Skin and Liver Function',
    excerpt:
      'Skin reflects internal health; the liver plays a central role in detoxification and lipid metabolism.',
    blocks: [
      {
        type: 'p',
        text:
          'People can cover unwanted facial concerns—such as spots—with makeup or powder; however, most people would prefer naturally bright, fresh-looking skin with minimal cosmetics.',
      },
      {
        type: 'p',
        text:
          'Skin often reflects the body’s internal state. If underlying causes—especially liver-related issues—are not addressed, even expensive products and modern treatments such as microdermabrasion may fail to provide lasting results. In fact, the liver is considered key for skin health.',
      },
      { type: 'h3', text: 'What makes liver function special?' },
      {
        type: 'p',
        text:
          'The liver is one of the body’s most important detoxifying organs. The body is exposed to many toxins from air, water, and food. If these toxins are not eliminated, disease can arise. The liver essentially purifies nutrients and separates them from harmful substances.',
      },
      {
        type: 'p',
        text:
          'A healthy liver separates toxic substances from nourishing ones so the body can eliminate them via urine and sweating. When the liver does not function well, skin issues such as acne, comedones, pimples, and macules may appear. Another major liver function is breaking down lipids and converting them into other components. The liver is the largest gland in the body. Its best-known role is acting like a waste collector in a toxin-filled world. The right supplements can not only optimise overall liver function but also support the organ’s own metabolism.',
      },
    ],
  },
  {
    id: 'skin-structure-and-function',
    image: '/blog5.webp',
    title: 'Skin Structure and Function',
    excerpt:
      'Epidermis, dermis, the protective barrier, and the skin’s core roles—its building blocks and daily work.',
    blocks: [
      {
        type: 'p',
        text:
          'Skin is the largest organ in the body and protects it from harmful external factors. The skin is generally composed of two main layers.',
      },
      { type: 'h3', text: 'Epidermis' },
      {
        type: 'p',
        text:
          'This is the upper layer of the skin with multiple sub-layers. The outermost layer contains tightly packed dead cells called the stratum corneum, often referred to as the “tough layer” of the epidermis.',
      },
      {
        type: 'p',
        text:
          'Cells in the stratum corneum act like a physical barrier that protects the body against the entry of harmful chemicals and microbes.',
      },
      { type: 'h3', text: 'Dermis' },
      {
        type: 'p',
        text:
          'This layer sits beneath the epidermis. Its function is to give the skin firmness and elasticity.',
      },
      { type: 'p', text: 'The dermis layer includes:' },
      {
        type: 'ul',
        items: [
          'Collagen protein fibers that strengthen the skin as key structural components.',
          'Elastin protein fibers that give the skin its elasticity.',
          'A gel-like substance (matrix gel) that helps retain water in the skin. The matrix is rich in polysaccharides. With age, “collagen biosynthesis” may be adversely affected, which can reduce the matrix gel and disrupt the skin’s specific structure. Together, these changes can cause thinning, laxity, and sagging—leading to the appearance of wrinkles.',
        ],
      },
      { type: 'h3', text: 'Functions of the skin' },
      {
        type: 'p',
        text:
          'Many sources describe skin functions under two categories: sensation and protection. However, Rejuline believes there is another important area in which the skin plays a leading role: characterisation and beauty. Skin color and type help us distinguish individuals.',
      },
      { type: 'p', text: 'Fingerprints are also part of the skin.' },
      { type: 'p', text: 'Some functions are listed below in more detail:' },
      {
        type: 'ul',
        items: [
          'Prevents dehydration',
          'Helps prevent infection',
          'Acts as a physical barrier against injury',
          'Protects against ultraviolet radiation injury',
          'Thermoregulation',
          'Metabolism: The skin has its own metabolic function. Approximately 20% of energy output can be allocated to metabolic changes.',
        ],
      },
    ],
  },
  {
    id: 'metabolism-and-skin',
    image: '/blog6.webp',
    title: 'Metabolism and Skin',
    excerpt:
      'Catabolism and anabolism; metabolic rate with age; skin metabolism and a care recommendation.',
    blocks: [
      {
        type: 'p',
        text:
          'The word metabolism comes from the Greek “μεταβολή” and roughly means “change.”',
      },
      {
        type: 'p',
        text:
          'In the definition of metabolism, “change” refers to the life-sustaining chemical transformations that take place in the cells of all living organisms.',
      },
      {
        type: 'p',
        text:
          'Your body metabolism consists of two parts carefully regulated by the body so they work in harmony:',
      },
      {
        type: 'p',
        text:
          'Catabolism: the breakdown of food components into simpler forms used to produce energy and provide basic building blocks for growth and repair.',
      },
      {
        type: 'p',
        text:
          'Anabolism: the repair and rebuilding process; anabolism requires energy from the food and supplements we take.',
      },
      { type: 'p', text: 'When these processes slow down, negative outcomes can be felt.' },
      {
        type: 'p',
        text:
          'Research suggests that in adults, metabolic rate may be about 5% lower than in younger adults. The exact cause is not fully known, but researchers propose it may be due to the loss of metabolically active organ tissue or a reduced metabolic rate in muscle tissue. The steepest decline is observed in men over 40 and women over 50.',
      },
      { type: 'h3', text: 'Skin metabolism' },
      {
        type: 'p',
        text:
          'When metabolism works efficiently, skin cells communicate well and respond to each other’s signals. Practically, this means your skin’s metabolic rate supports natural shedding, partial repair of UV-related damage, and collagen production. Like everything else, metabolic rate slows down with age.',
      },
      {
        type: 'p',
        text:
          'Smoking, sun exposure, and external stressors such as sugar can also contribute to a decline in skin metabolic rate.',
      },
      {
        type: 'p',
        text:
          'Slower skin metabolism can contribute to fine lines and wrinkles, uneven pigmentation, dryness, and dullness.',
      },
      { type: 'h3', text: 'To support skin metabolism' },
      {
        type: 'p',
        text:
          'We believe a comprehensive skincare protocol supported by the right supplements can be one of the best things you can do for your skin and body.',
      },
    ],
  },
]

export default {
  name: 'EnBlog',
  setup() {
    const activePost = ref(null)

    const dialogTitleId = computed(() =>
      activePost.value ? `blog-dialog-title-${activePost.value.id}` : 'blog-dialog-title'
    )

    const openPost = (post) => {
      activePost.value = post
    }

    const closePost = () => {
      activePost.value = null
    }

    const sidebarPosts = computed(() => {
      if (!activePost.value) return posts
      return posts.filter((p) => p.id !== activePost.value.id)
    })

    const onKeydown = (e) => {
      if (e.key === 'Escape') closePost()
    }

    watch(activePost, (v) => {
      document.body.style.overflow = v ? 'hidden' : ''
    })

    onMounted(() => window.addEventListener('keydown', onKeydown))
    onUnmounted(() => {
      window.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    })

    return {
      posts,
      activePost,
      openPost,
      closePost,
      dialogTitleId,
      sidebarPosts,
    }
  },
}
</script>

<style scoped>
.blog-page {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.25rem 0.75rem 3rem;
}

.page-head {
  margin-bottom: 1.75rem;
  max-width: 42rem;
}

.page-head h1 {
  margin: 0 0 0.5rem;
  color: #0f172a;
  font-size: clamp(1.75rem, 2.8vw, 2.35rem);
  font-weight: 800;
}

.page-lead {
  margin: 0;
  color: #64748b;
  line-height: 1.65;
  font-size: 1.05rem;
}

.post-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.post-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 1.35rem;
  overflow: hidden;
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 52px rgba(15, 23, 42, 0.12);
}

.post-thumb {
  aspect-ratio: 16 / 10;
  background: #f1f5f9;
}

.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.post-body {
  padding: 1.1rem 1.2rem 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.post-body h2 {
  margin: 0 0 0.55rem;
  font-size: 1.08rem;
  color: #0f172a;
  line-height: 1.35;
}

.excerpt {
  margin: 0 0 1rem;
  flex: 1;
  color: #475569;
  font-size: 0.95rem;
  line-height: 1.65;
}

.read-more {
  align-self: flex-start;
  margin: 0;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-weight: 700;
  color: #2468f2;
  cursor: pointer;
  text-decoration: none;
}

.read-more:hover {
  text-decoration: underline;
}

.dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 1.25rem;
  overflow-y: auto;
}

.dialog-panel {
  position: relative;
  width: min(100%, 980px);
  margin: auto;
  background: #ffffff;
  border-radius: 1.25rem;
  padding: 1.35rem 1.45rem 1.6rem;
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.22);
  border: 1px solid rgba(15, 23, 42, 0.06);
  max-height: 88vh;
  height: min(88vh, 760px);
  overflow: hidden;
}

.dialog-close {
  position: absolute;
  top: 0.65rem;
  right: 0.75rem;
  width: 2.25rem;
  height: 2.25rem;
  border: none;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.06);
  color: #0f172a;
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.dialog-close:hover {
  background: rgba(15, 23, 42, 0.11);
}

.dialog-thumb {
  border-radius: 0.85rem;
  overflow: hidden;
  margin-bottom: 1rem;
  aspect-ratio: 16 / 9;
  background: #f8fafc;
}

.dialog-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.dialog-title {
  margin: 0 2rem 1rem 0;
  font-size: 1.25rem;
  color: #0f172a;
  line-height: 1.3;
}

.dialog-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 1.1rem;
  height: 100%;
}

.dialog-main {
  overflow: auto;
  padding-right: 0.25rem;
}

.dialog-aside {
  overflow: auto;
  padding-left: 0.25rem;
  border-left: 1px solid rgba(15, 23, 42, 0.08);
}

.aside-head {
  position: sticky;
  top: 0;
  background: #ffffff;
  padding: 0.2rem 0 0.8rem;
  z-index: 2;
}

.aside-title {
  font-weight: 800;
  color: #0f172a;
  letter-spacing: 0.01em;
}

.aside-sub {
  margin-top: 0.2rem;
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.45;
}

.aside-list {
  display: grid;
  gap: 0.65rem;
  padding-bottom: 0.25rem;
}

.aside-item {
  text-align: left;
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: 0.75rem;
  align-items: center;
  padding: 0.65rem 0.7rem;
  border-radius: 1rem;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
}

.aside-item:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.1);
  border-color: rgba(36, 104, 242, 0.25);
}

.aside-item:focus-visible {
  outline: 3px solid rgba(36, 104, 242, 0.35);
  outline-offset: 2px;
}

.aside-thumb {
  width: 64px;
  height: 48px;
  border-radius: 0.7rem;
  object-fit: cover;
  background: #f1f5f9;
}

.aside-text {
  min-width: 0;
  display: grid;
  gap: 0.2rem;
}

.aside-item-title {
  font-weight: 800;
  color: #0f172a;
  font-size: 0.95rem;
  line-height: 1.25;
}

.aside-item-excerpt {
  color: #64748b;
  font-size: 0.85rem;
  line-height: 1.35;
  line-clamp: 2;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dialog-content {
  max-height: none;
}

.dialog-p {
  margin: 0 0 0.85rem;
  color: #334155;
  line-height: 1.8;
  font-size: 0.98rem;
}

.dialog-h3 {
  margin: 1.15rem 0 0.55rem;
  font-size: 1.05rem;
  color: #0f172a;
}

.dialog-h3:first-of-type {
  margin-top: 0.35rem;
}

.dialog-ul {
  margin: 0 0 0.85rem 1.1rem;
  padding: 0;
  color: #334155;
  line-height: 1.75;
}

.dialog-ul li {
  margin-bottom: 0.45rem;
}

.dialog-ul li:last-child {
  margin-bottom: 0;
}

@media (max-width: 900px) {
  .post-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .blog-page {
    padding: 1rem 0.4rem 2rem;
  }

  .post-grid {
    grid-template-columns: 1fr;
  }

  .dialog-panel {
    padding: 1.1rem 1rem 1.35rem;
  }

  .dialog-layout {
    grid-template-columns: 1fr;
  }

  .dialog-aside {
    display: none;
  }
}
</style>
