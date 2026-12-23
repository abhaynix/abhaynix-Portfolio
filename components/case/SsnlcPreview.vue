<!-- Recreation of the live ssnlc.in home page using its real navigation, headline and programmes. -->
<template>
  <div ref="root" class="sp" role="img" :aria-label="locale === 'fr' ? 'Aperçu de la page d’accueil de ssnlc.in' : 'Preview of the ssnlc.in home page'">
    <div class="sp-bar"><i /><i /><i /><span>ssnlc.in</span></div>
    <div class="sp-view" aria-hidden="true">
      <div class="sp-page">
        <div class="sp-nav">
          <b>SSNLC LAW COLLEGE</b>
          <span>Courses</span><span>Faculty</span><span>Admissions</span><span>Notice Board</span><span>Contact</span>
        </div>
        <div class="sp-hero">
          <p class="sp-title">Shaping Legal Minds, Advancing Justice</p>
          <p class="sp-sub">Affiliated with Savitribai Phule Pune University · Approved by the Bar Council of India</p>
          <p class="sp-btns"><span class="is-primary">Apply for Admission</span><span>Explore Programs</span></p>
        </div>
        <div class="sp-cards">
          <span><b>LL.B.</b>3 Years</span>
          <span><b>LL.M.</b>2 Years</span>
          <span><b>Cyber Law</b>Diploma</span>
          <span><b>Notice Board</b>Admissions</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useGsapContext } from '~/composables/useScrollReveal'
import type { Locale } from '~/data/types'

defineProps<{ locale: Locale }>()
const root = ref<HTMLElement | null>(null)

useGsapContext(root, ({ gsap }, el) => {
  gsap.fromTo('.sp-page', { y: 14 }, {
    y: -14,
    ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
  })
})
</script>

<style scoped>
.sp { overflow: hidden; }
.sp-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--color-border-glass, #ffffff14); background: #151515; }
.sp-bar i { width: 9px; height: 9px; border-radius: 50%; background: #ffffff2e; }
.sp-bar span { flex: 1; max-width: 320px; margin: 0 auto; border-radius: 6px; background: #ffffff0d; font: 11px/22px var(--font-geist-mono, monospace); text-align: center; }
.sp-view { overflow: hidden; }
.sp-page { padding: 14px clamp(12px, 3vw, 32px) 30px; background: linear-gradient(180deg, #14202f, #0d1016 60%, #0b0b0b); }
.sp-nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 16px; font-size: 11px; }
.sp-nav b { margin-right: auto; color: var(--color-text-primary, #fafafa); letter-spacing: 0.04em; }
.sp-hero { padding: clamp(28px, 5vw, 56px) 0 28px; text-align: center; }
.sp-title { margin: 0; color: var(--color-text-primary, #fafafa); font: 600 clamp(20px, 3.4vw, 36px)/1.15 var(--font-display, sans-serif); letter-spacing: -0.02em; }
.sp-sub { margin: 10px 0 18px; font-size: 12px; }
.sp-btns { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0; font-size: 12px; }
.sp-btns span { padding: 7px 14px; border: 1px solid #ffffff24; border-radius: 8px; color: var(--color-text-primary, #fafafa); }
.sp-btns .is-primary { border-color: transparent; background: var(--color-accent, #78beff); color: #07121f; font-weight: 600; }
.sp-cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; max-width: 700px; margin: 0 auto; }
.sp-cards span { padding: 12px; border: 1px solid var(--color-border-glass, #ffffff14); border-radius: 10px; background: #ffffff08; font-size: 11px; }
.sp-cards b { display: block; color: var(--color-text-primary, #fafafa); font-size: 13px; }
@media (max-width: 560px) {
  .sp-nav span { display: none; }
  .sp-nav b { margin-right: 0; }
  .sp-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
