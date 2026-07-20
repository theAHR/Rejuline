import { createRouter, createWebHistory } from 'vue-router'
import EnRejutech from '../pages/en/Rejutech.vue'
import EnSkinCareProtocol from '../pages/en/SkinCareProtocol.vue'
import EnRejulineInnovation from '../pages/en/RejulineInnovation.vue'
import EnBlog from '../pages/en/Blog.vue'
import EnAboutUs from '../pages/en/AboutUs.vue'
import EnSkinCareOil from '../pages/en/products/SkinCareOil.vue'
import EnNodibet from '../pages/en/products/Nodibet.vue'
import EnLinolife from '../pages/en/products/Linolife.vue'
import EnTensolin from '../pages/en/products/Tensolin.vue'
import EnRejulineRoseWater from '../pages/en/products/RejulineRoseWater.vue'
import TrRejutech from '../pages/tr/Rejutech.vue'
import TrRejulineYenilikler from '../pages/tr/RejulineYenilikler.vue'
import TrBlog from '../pages/tr/Blog.vue'
import TrHakkimizda from '../pages/tr/Hakkimizda.vue'
import TrCiltBakimYagi from '../pages/tr/urunler/CiltBakimYagi.vue'
import TrNodibet from '../pages/tr/urunler/Nodibet.vue'
import TrLinolife from '../pages/tr/urunler/Linolife.vue'
import TrTensolin from '../pages/tr/urunler/Tensolin.vue'
import TrRejulineGulSuları from '../pages/tr/urunler/RejulineGulSuları.vue'

const routes = [
  { path: '/', redirect: '/tr/urunler/cilt-bakim-yagi' },
  { path: '/index.html', redirect: '/tr/urunler/cilt-bakim-yagi' },
  { path: '/en', redirect: '/en/products/skin-care-oil' },
  { path: '/tr', redirect: '/tr/urunler/cilt-bakim-yagi' },

  { path: '/en/products', redirect: '/en/products/skin-care-oil' },
  { path: '/en/products/skin-care-oil', component: EnSkinCareOil, meta: { language: 'en', title: 'Skin Care Oil', content: 'Rejuline® Skin Care Oil was created to help the skin return to a more balanced, supple, and healthy-looking state.' } },
  { path: '/en/products/nodibet', component: EnNodibet, meta: { language: 'en', title: 'Nodibet', content: 'Nodibet supports balanced wellness with a precise botanical formula designed for daily care.' } },
  { path: '/en/products/linolife', component: EnLinolife, meta: { language: 'en', title: 'Linolife', content: 'Linolife is formulated to protect and hydrate your skin all day with lightweight care.' } },
  { path: '/en/products/tensolin', component: EnTensolin, meta: { language: 'en', title: 'Tensolin', content: 'Tensolin helps soothe and renew skin with targeted active ingredients for a refreshed look.' } },
  { path: '/en/products/rejuline-rose-water', component: EnRejulineRoseWater, meta: { language: 'en', title: 'Rejuline Rose Water', content: 'Rejuline Rose Water refreshes and tones the skin, creating a balanced and luminous complexion.' } },
  { path: '/en/rejutech', component: EnRejutech, meta: { language: 'en', title: 'Rejutech', content: 'Learn more about Rejuline Rejutech and how innovation drives our products.' } },
  { path: '/en/skin-care-protocol', component: EnSkinCareProtocol, meta: { language: 'en', title: 'Skin Care Protocol', content: 'A complete skin care protocol designed to support youthful, vibrant skin.' } },
  { path: '/en/rejuline-innovation', component: EnRejulineInnovation, meta: { language: 'en', title: 'Rejuline Innovation', content: 'Discover the science and innovation behind Rejuline formulations.' } },
  { path: '/en/blog', component: EnBlog, meta: { language: 'en', title: 'Blog', content: 'Read Rejuline stories, news, and product updates.' } },
  { path: '/en/about-us', component: EnAboutUs, meta: { language: 'en', title: 'About Us', content: 'Meet the team and mission behind Rejuline.' } },

  { path: '/tr/urunler', redirect: '/tr/urunler/cilt-bakim-yagi' },
  { path: '/tr/urunler/cilt-bakim-yagi', component: TrCiltBakimYagi, meta: { language: 'tr', title: 'Cilt Bakım Yağı', content: 'Cilt Bakım Yağı, cildinizi nemlendirir ve yumuşaklık kazandırırken dengeli bir bitkisel karışım sunar.' } },
  { path: '/tr/urunler/nodibet', component: TrNodibet, meta: { language: 'tr', title: 'Nodibet', content: 'Nodibet, günlük bakım için özel bitkisel bir formülasyonla dengeli bir destek sağlar.' } },
  { path: '/tr/urunler/linolife', component: TrLinolife, meta: { language: 'tr', title: 'Linolife', content: 'Linolife, cildinizi hafif yapısıyla korumak ve nemlendirmek için tasarlanmıştır.' } },
  { path: '/tr/urunler/tensolin', component: TrTensolin, meta: { language: 'tr', title: 'Tensolin', content: 'Tensolin, taze ve yenilenmiş bir görünüm için hedeflenmiş aktiflerle cildi yatıştırır.' } },
  { path: '/tr/urunler/rejuline Gül Suları', redirect: '/tr/urunler/rejuline-gul-suları' },
  { path: '/tr/urunler/rejuline-gul-suları', component: TrRejulineGulSuları, meta: { language: 'tr', title: 'Rejuline Gül Suları', content: 'Rejuline Gül Suları, cildinizi ferahlatır ve doğal bir ton sağlar.' } },
  { path: '/tr/rejutech', component: TrRejutech, meta: { language: 'tr', title: 'Rejutech', content: 'Rejuline Rejutech hakkında daha fazla bilgi edinin ve inovasyonun ürünlerimizi nasıl yönlendirdiğini keşfedin.' } },
  { path: '/tr/rejuline-yenilikler', component: TrRejulineYenilikler, meta: { language: 'tr', title: 'Rejuline Yenilikler', content: 'Rejuline yenilikçi çözümlerimizi ve geliştirme süreçlerimizi inceleyin.' } },
  { path: '/tr/blog', component: TrBlog, meta: { language: 'tr', title: 'Blog', content: 'Rejuline hikayelerini, haberlerini ve ürün güncellemelerini okuyun.' } },
  { path: '/tr/hakkimizda', component: TrHakkimizda, meta: { language: 'tr', title: 'Hakkımızda', content: 'Rejuline ekibi ve misyonumuzla tanışın.' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
