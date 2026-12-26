<template>
  <div class="kp">
    <div class="kp-map">
      <ClientOnly>
        <KisanPoolTopology3D :locale="locale" />
      </ClientOnly>
      <p class="kp-chip is-top"><b>{{ t.route }}</b> <span>● {{ t.pooled }}</span></p>
      <p class="kp-chip is-bottom"><b>Kopargaon</b>{{ t.match }}<br>{{ t.split }}</p>
      <span class="kp-note">{{ t.illustrative }}</span>
    </div>
    <div class="kp-side">
      <div class="kp-phone">
        <p class="kp-app"><b>KisanPool</b><span>● {{ t.live }}</span></p>
        <div class="kp-card">
          <p class="kp-card-title">{{ t.split }}</p>
          <div class="kp-split" aria-hidden="true"><i /><i /></div>
          <p class="kp-row"><span>60%</span><span>40%</span></p>
          <p class="kp-row"><span>{{ t.payment }}</span><span>Razorpay</span></p>
          <p class="kp-row"><span>{{ t.vehicle }}</span><span>{{ t.verified }}</span></p>
          <p class="kp-row"><span>{{ t.trip }}</span><span>{{ t.tracked }}</span></p>
          <p class="kp-row"><span>{{ t.payout }}</span><span>{{ t.onDelivery }}</span></p>
        </div>
      </div>
      <p class="kp-badge">BEST SOLUTION · SMART KOPARGAON 2026</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import KisanPoolTopology3D from '~/components/three/cases/KisanPoolTopology3D.vue'
import type { Locale } from '~/data/types'

const props = defineProps<{ locale: Locale }>()
const t = computed(() => props.locale === 'fr'
  ? { illustrative: 'Réseau illustratif', route: 'Trajet partagé', pooled: 'Mutualisé', match: 'Véhicules vérifiés à proximité', live: 'En direct', split: 'Partage des coûts 60/40', payment: 'Paiement', vehicle: 'Véhicule', verified: 'Vérifié (KYC)', trip: 'Trajet', tracked: 'Suivi en direct', payout: 'Versement', onDelivery: 'À la livraison' }
  : { illustrative: 'Illustrative network', route: 'Shared route', pooled: 'Pooled', match: 'Nearby verified vehicles', live: 'Live', split: '60/40 cost split', payment: 'Payment', vehicle: 'Vehicle', verified: 'KYC verified', trip: 'Trip', tracked: 'Tracked live', payout: 'Payout', onDelivery: 'On delivery' })
</script>

<style scoped>
.kp { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); }
.kp-map { position: relative; height: 420px; border-right: var(--hairline); }
.kp-chip { position: absolute; z-index: 1; left: 14px; max-width: calc(100% - 28px); margin: 0; padding: 8px 12px; border: var(--hairline); border-radius: 10px; background: var(--color-bg-glass); -webkit-backdrop-filter: var(--glass-filter); backdrop-filter: var(--glass-filter); color: var(--color-text-body); font-size: 12px; line-height: 1.55; pointer-events: none; }
.kp-chip b { color: var(--color-text-primary); }
.kp-chip.is-top { top: 14px; }
.kp-chip.is-top span { color: var(--color-status-success); }
.kp-chip.is-bottom { bottom: 30px; }
.kp-chip.is-bottom b { display: block; }
@media (max-width: 480px) {
  .kp-chip.is-top { padding: 6px 10px; font-size: 11px; }
  .kp-chip.is-bottom { display: none; }
}
@media (prefers-reduced-transparency: reduce) {
  .kp-chip { -webkit-backdrop-filter: none; backdrop-filter: none; background: var(--color-surface); }
}
.kp-note { position: absolute; bottom: 10px; left: 14px; font: 10px var(--font-geist-mono); color: var(--color-text-dim); }
.kp-side { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 20px 16px; }
.kp-phone { width: min(100%, 250px); padding: 16px 12px 14px; border: 5px solid var(--color-surface-raised-top); border-radius: 28px; background: var(--color-surface-2); box-shadow: var(--bevel), 0 12px 28px var(--color-shadow-light); font-size: 11px; }
.kp-app { display: flex; justify-content: space-between; margin: 0 4px 10px; color: var(--color-text-primary); }
.kp-app span { color: var(--color-status-success); }
.kp-card { padding: 12px; border: var(--hairline); border-radius: 14px; background: var(--color-surface-card); }
.kp-card-title { margin: 0 0 10px; color: var(--color-text-primary); font-weight: 600; }
.kp-split { display: flex; gap: 2px; height: 8px; overflow: hidden; border-radius: 999px; }
.kp-split i:first-child { flex: 6; background: var(--color-accent); }
.kp-split i:last-child { flex: 4; background: var(--color-status-success); }
.kp-row { display: flex; justify-content: space-between; gap: 8px; margin: 0; padding: 6px 0; border-bottom: 1px solid var(--color-border-glass-faint); color: var(--color-text-body); font-variant-numeric: tabular-nums; }
.kp-row span:last-child { color: var(--color-text-primary); }
.kp-badge { margin: 0; padding: 6px 10px; border: 1px solid var(--color-status-success-border); border-radius: 8px; background: var(--color-status-success-bg); color: var(--color-status-success); font: 10px var(--font-geist-mono); text-align: center; }
@media (max-width: 800px) {
  .kp { grid-template-columns: minmax(0, 1fr); }
  .kp-map { height: 280px; border-right: 0; border-bottom: var(--hairline); }
  .kp-side { padding: 16px 12px; }
}
@media (max-width: 480px) {
  .kp-map { height: 240px; }
}
</style>
