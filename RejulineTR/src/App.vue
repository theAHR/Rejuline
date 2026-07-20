<template>
  <div class="page-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand-box">
          <img src="/company-logo.png" alt="Rejuline" class="brand-logo" />
        </div>

        <button class="menu-toggle" @click="toggleMenu" aria-label="Toggle navigation">
          <span :class="{ active: menuOpen }"></span>
        </button>

        <nav :class="['nav-links', { open: menuOpen }]" @click.stop>
          <div v-for="(item, index) in menuItems" :key="item.path" class="nav-item">
            <div class="nav-item-header">
              <RouterLink
                :to="item.path"
                class="nav-link"
                active-class="active-link"
                @click="closeMenu"
              >
                {{ item.label }}
              </RouterLink>

              <button
                v-if="item.submenu"
                type="button"
                class="submenu-toggle"
                @click.stop="toggleSubmenu(index)"
                :aria-expanded="openSubmenuIndex === index"
                :aria-label="openSubmenuIndex === index ? 'Close submenu' : 'Open submenu'"
              >
                <span>{{ openSubmenuIndex === index ? '▾' : '▸' }}</span>
              </button>
            </div>

            <div v-if="item.submenu" :class="['submenu', { open: openSubmenuIndex === index }]">
              <RouterLink
                v-for="sub in item.submenu"
                :key="sub.path"
                :to="sub.path"
                class="submenu-link"
                active-class="active-link"
                @click="closeMenu"
              >
                {{ sub.label }}
              </RouterLink>
            </div>
          </div>
        </nav>

        <div class="lang-switcher">
          <button
            @click="switchLanguage('en')"
            :class="{ active: lang === 'en' }"
            type="button"
            aria-label="Switch to English"
          >
            <img src="/EN-FLAG.jpg" alt="" />
          </button>
          <button
            @click="switchLanguage('tr')"
            :class="{ active: lang === 'tr' }"
            type="button"
            aria-label="Türkçe sürüme geç"
          >
            <img src="/TR-FLAG.png" alt="" />
          </button>
        </div>
      </div>

      <div v-if="menuOpen" class="mobile-menu-backdrop" @click="closeMenu"></div>
    </header>

    <main class="content-shell">
      <router-view :key="$route.fullPath" />
    </main>

    <footer class="site-footer">
      <div class="footer-content">
        <div class="footer-brand">
          <img src="/company-logo.png" alt="Rejuline" class="footer-logo" />
        </div>

        <div class="footer-contact">
          <h3 class="footer-title">İLETİŞİM</h3>
          <p class="footer-line">Rejuline Sağlık Ürünleri Ltd. Şti.</p>
          <p class="footer-line">
            Kuştepe Mah. Leylak Sok. Nursanlar İş Mrk. K:1 D:6 Şişli, İstanbul / TURKEY
          </p>
          <p class="footer-line">
            Email:
            <a href="mailto:info@rejuline.com.tr" class="footer-link">info@rejuline.com.tr</a>
          </p>
          <p class="footer-line">
            Telefon:
            <a href="tel:+902123069811" class="footer-link">+90 212 306 98 11 (200 Hat) pbx</a>
          </p>
        </div>

        <div class="footer-social">
          <h3 class="footer-title">Sosyal Medya</h3>
          <a href="https://www.facebook.com/rejuline.turkey" target="_blank" rel="noopener" class="footer-link">
            Facebook
          </a>
          <a href="https://www.instagram.com/rejuline_turkey" target="_blank" rel="noopener" class="footer-link">
            Instagram
          </a>
          <a href="https://www.youtube.com/@Rejulineturkey" target="_blank" rel="noopener" class="footer-link">
            YouTube
          </a>
        </div>
      </div>
      <div class="footer-bottom">© 2026 Rejuline</div>
    </footer>
  </div>
</template>

<script>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const menuData = {
  en: [
    {
      path: '/en/products/skin-care-oil',
      label: 'Products',
      submenu: [
        { path: '/en/products/skin-care-oil', label: 'Skin Care Oil' },
        { path: '/en/products/nodibet', label: 'Nodibet' },
        { path: '/en/products/linolife', label: 'Linolife' },
        { path: '/en/products/tensolin', label: 'Tensolin' },
        { path: '/en/products/rejuline-rose-water', label: 'Rejuline Rose Water' },
      ],
    },
    { path: '/en/rejutech', label: 'Rejutech' },
    { path: '/en/skin-care-protocol', label: 'Skin Care Protocol' },
    { path: '/en/rejuline-innovation', label: 'Rejuline Innovation' },
    { path: '/en/blog', label: 'Blog' },
    { path: '/en/about-us', label: 'About Us' },
  ],
  tr: [
    {
      path: '/tr/urunler/cilt-bakim-yagi',
      label: 'Ürünler',
      submenu: [
        { path: '/tr/urunler/cilt-bakim-yagi', label: 'Cilt Bakım Yağı' },
        { path: '/tr/urunler/nodibet', label: 'Nodibet' },
        { path: '/tr/urunler/linolife', label: 'Linolife' },
        { path: '/tr/urunler/tensolin', label: 'Tensolin' },
        { path: '/tr/urunler/rejuline-gul-suları', label: 'Rejuline Gül Suları' },
      ],
    },
    { path: '/tr/rejutech', label: 'Rejutech' },
    { path: '/tr/rejuline-yenilikler', label: 'Rejuline Yenilikler' },
    { path: '/tr/blog', label: 'Blog' },
    { path: '/tr/hakkimizda', label: 'Hakkımızda' },
  ],
}

export default {
  name: 'App',
  setup() {
    const menuOpen = ref(false)
    const route = useRoute()
    const router = useRouter()

    const lang = computed(() => (route.path.startsWith('/tr') ? 'tr' : 'en'))
    const menuItems = computed(() => (lang.value === 'tr' ? menuData.tr : menuData.en))
    const switchLanguage = (selected) => {
      const target = selected === 'tr' ? '/tr/urunler/cilt-bakim-yagi' : '/en/products/skin-care-oil'
      menuOpen.value = false
      router.push(target)
    }

    const openSubmenuIndex = ref(null)

    const toggleMenu = () => {
      menuOpen.value = !menuOpen.value
      if (!menuOpen.value) {
        openSubmenuIndex.value = null
      }
    }

    const toggleSubmenu = (index) => {
      openSubmenuIndex.value = openSubmenuIndex.value === index ? null : index
    }

    const closeMenu = () => {
      menuOpen.value = false
      openSubmenuIndex.value = null
    }

    return {
      menuOpen,
      openSubmenuIndex,
      lang,
      menuItems,
      switchLanguage,
      toggleMenu,
      toggleSubmenu,
      closeMenu,
    }
  }
}
</script>

<style>
:root {
  color-scheme: light;
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  background: #f5f8ff;
  color: #0f172a;
}

* {
  box-sizing: border-box;
}

html,
body {
  overflow-x: hidden;
  width: 100%;
}

body {
  margin: 0;
}

.page-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  width: 100vw;
}

.topbar {
  background: rgba(255, 255, 255, 0.96);
  position: sticky;
  top: 0;
  z-index: 20;
  box-shadow: 0 1px 24px rgba(15, 23, 42, 0.08);
  width: 100%;
  margin: 0;
  border-radius: 0;
  padding: 1rem 0;
}

.topbar-inner {
  max-width: 70%;
  width: 100%;
  min-width: 0;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.lang-switcher,
.brand-box,
.menu-toggle {
  min-width: 0;
}

.brand-box {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  flex-shrink: 0;
}

.brand-logo {
  height: 1.4rem;
  width: auto;
  object-fit: contain;
}

.mobile-menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 25;
  background: rgba(15, 23, 42, 0.35);
  backdrop-filter: blur(10px);
}

.brand-mark {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 0.9rem;
  background: #2468f2;
  color: white;
  display: grid;
  place-items: center;
  font-weight: 800;
}

.brand-name {
  font-weight: 800;
  letter-spacing: 0.04em;
  display: none;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  flex: 1 1 auto;
}

.nav-item {
  position: relative;
}

.nav-item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.submenu-toggle {
  border: none;
  background: transparent;
  color: #0f172a;
  font-size: 1rem;
  cursor: pointer;
  padding: 0.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.submenu-toggle span {
  display: inline-block;
  transform: translateY(0.05em);
}

.nav-link {
  color: #0f172a;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease, transform 0.2s ease;
}

.submenu {
  position: absolute;
  top: 100%;
  left: 0;
  display: grid;
  gap: 0.3rem;
  padding: 0.9rem 0.75rem;
  margin-top: 0.75rem;
  min-width: 210px;
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 22px 45px rgba(15, 23, 42, 0.15);
  opacity: 0;
  visibility: hidden;
  transform: translateY(6px);
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease, max-height 0.25s ease;
  z-index: 999;
  overflow: hidden;
  max-height: 0;
}

.nav-item:hover .submenu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  max-height: 600px;
}

.submenu.open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  max-height: 600px;
}

.submenu-link {
  display: block;
  color: #0f172a;
  padding: 0.65rem 0.85rem;
  border-radius: 0.85rem;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.submenu-link:hover {
  background: #f1f5f9;
  color: #2468f2;
}

.nav-link:hover,
.active-link {
  color: #2468f2;
}

.lang-switcher {
  display: flex;
  gap: 0.5rem;
}

.lang-switcher button {
  width: 2.6rem;
  height: 2.6rem;
  border: 1px solid rgba(15, 23, 42, 0.14);
  border-radius: 0.9rem;
  background: white;
  cursor: pointer;
  padding: 0;
  overflow: hidden;
}

.lang-switcher button img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.lang-switcher button.active {
  border-color: #2468f2;
  box-shadow: 0 0 0 3px rgba(36, 104, 242, 0.12);
}

.content-shell {
  width: 100%;
  max-width: 1380px;
  margin: 0 auto;
  flex: 1;
  padding: 2rem 0.75rem 1.5rem;
}

.site-footer {
  width: 100%;
  margin: 0;
  padding: 2rem 0 1rem;
  border-top: 1px solid rgba(15, 23, 42, 0.08);
  background: #ffffff;
  color: #334155;
  border-radius: 0;
}

.footer-content {
  max-width: 85%;
  width: 100%;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.footer-brand {
  display: flex;
  align-items: flex-start;
}

.footer-logo {
  width: 170px;
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

.footer-contact,
.footer-social {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.footer-title {
  margin: 0 0 0.3rem;
  color: #0f172a;
  font-size: 1rem;
  letter-spacing: 0.02em;
}

.footer-line {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.55;
}

.footer-link {
  color: #1e4ed8;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: #0f172a;
}

.footer-bottom {
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: #64748b;
}

.menu-toggle {
  display: none;
  border: none;
  background: transparent;
  padding: 0.5rem;
  cursor: pointer;
}

.menu-toggle span,
.menu-toggle span::before,
.menu-toggle span::after {
  content: '';
  display: block;
  width: 1.2rem;
  height: 2px;
  background: #0f172a;
  transition: transform 0.25s ease, opacity 0.25s ease;
  position: relative;
}

.menu-toggle span::before {
  position: absolute;
  top: -6px;
}

.menu-toggle span::after {
  position: absolute;
  top: 6px;
}

.menu-toggle span.active {
  background: transparent;
}

.menu-toggle span.active::before {
  transform: translateY(6px) rotate(45deg);
}

.menu-toggle span.active::after {
  transform: translateY(-6px) rotate(-45deg);
}

@media (max-width: 960px) {
  .topbar-inner {
    max-width: 90%;
    width: 100%;
    min-width: 0;
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-areas: "lang logo menu";
    align-items: center;
    gap: 1rem;
    padding: 0 0.75rem;
    margin: 0 auto;
  }

  .brand-box {
    grid-area: logo;
    justify-self: center;
  }

  .lang-switcher {
    grid-area: lang;
    justify-self: start;
    gap: 0.35rem;
  }

  .lang-switcher button {
    width: 2rem;
    height: 2rem;
    border-radius: 0.65rem;
  }

  .menu-toggle {
    grid-area: menu;
    justify-self: end;
    display: inline-flex;
  }

  .nav-links {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
    padding: 1rem;
    background: white;
    border-radius: 0 0 1rem 1rem;
    box-shadow: 0 20px 45px rgba(15, 23, 42, 0.08);
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 50;
    width: 100%;
    max-height: 0;
    overflow: hidden;
    overflow-y: auto;
    transform: translateY(-10px);
    opacity: 0;
    visibility: hidden;
    transition: transform 0.3s ease, opacity 0.2s ease, max-height 0.3s ease;
    margin: 0;
  }

  .nav-links.open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
    max-height: calc(100vh - 88px);
  }

  .nav-links.open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
    max-height: calc(100vh - 88px);
  }

  .submenu {
    position: relative;
    top: 0;
    left: 0;
    width: 100%;
    margin-top: 0.5rem;
    background: transparent;
    box-shadow: none;
    padding: 0;
    min-width: 0;
    border-radius: 0;
    transition: max-height 0.25s ease, opacity 0.2s ease;
    max-height: 0;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
  }

  .nav-item:hover .submenu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
    max-height: none;
  }

  .submenu.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
    max-height: 800px;
  }

  .submenu-link {
    padding: 0.75rem 1rem;
    border-radius: 0.75rem;
    background: rgba(242, 245, 255, 0.9);
    margin: 0.15rem 0;
  }

  .content-shell,
  .footer-content {
    max-width: 100%;
    width: 100%;
    padding-left: 0.35rem;
    padding-right: 0.35rem;
  }

  .content-shell {
    overflow-x: hidden;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 1.1rem;
  }

  .footer-brand {
    justify-content: center;
  }

  .footer-contact,
  .footer-social {
    text-align: center;
  }
}
</style>
