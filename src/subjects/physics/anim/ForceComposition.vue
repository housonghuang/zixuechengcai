<script setup lang="ts">
import { computed, ref } from 'vue'

const f1 = ref(6)
const f2 = ref(8)
const angle = ref(60)

const rad = computed(() => (angle.value * Math.PI) / 180)

const result = computed(() =>
  Math.sqrt(
    f1.value * f1.value +
      f2.value * f2.value +
      2 * f1.value * f2.value * Math.cos(rad.value)
  )
)

const OX = 140
const OY = 250
const SCALE = 16

const p1 = computed(() => ({ x: OX + f1.value * SCALE, y: OY }))
const p2 = computed(() => ({
  x: OX + f2.value * SCALE * Math.cos(rad.value),
  y: OY - f2.value * SCALE * Math.sin(rad.value)
}))
const pSum = computed(() => ({ x: p1.value.x + (p2.value.x - OX), y: p1.value.y + (p2.value.y - OY) }))

const fmt = (n: number) => n.toFixed(1)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">力的合成 · 平行四边形定则</span>
      <span class="sub">F合 = √(F₁² + F₂² + 2F₁F₂cosθ)</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="力的合成">
      <defs>
        <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" />
        </marker>
        <marker id="arrP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#f472b6" />
        </marker>
        <marker id="arrY" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
        </marker>
      </defs>

      <line :x1="OX" :y1="OY" :x2="p1.x" :y2="p1.y" stroke="#60a5fa" stroke-width="4" marker-end="url(#arrB)" />
      <line :x1="OX" :y1="OY" :x2="p2.x" :y2="p2.y" stroke="#f472b6" stroke-width="4" marker-end="url(#arrP)" />
      <line :x1="p1.x" :y1="p1.y" :x2="pSum.x" :y2="pSum.y" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" />
      <line :x1="p2.x" :y1="p2.y" :x2="pSum.x" :y2="pSum.y" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" />
      <line :x1="OX" :y1="OY" :x2="pSum.x" :y2="pSum.y" stroke="#fbbf24" stroke-width="5" marker-end="url(#arrY)" />

      <text :x="(OX + p1.x) / 2" :y="OY + 20" text-anchor="middle" font-size="13" fill="#93c5fd">F₁ = {{ fmt(f1) }} N</text>
      <text :x="p2.x + 8" :y="p2.y - 8" font-size="13" fill="#f9a8d4">F₂ = {{ fmt(f2) }} N</text>
      <text :x="pSum.x + 8" :y="pSum.y + 4" font-size="13" fill="#fbbf24">F合 = {{ fmt(result) }} N</text>
      <text :x="OX + 40" :y="OY - 18" font-size="12" fill="#94a3b8">θ = {{ angle }}°</text>
    </svg>

    <div class="sliders">
      <label>
        <span>F₁ = {{ fmt(f1) }} N</span>
        <input v-model.number="f1" type="range" min="1" max="10" step="0.5" />
      </label>
      <label>
        <span>F₂ = {{ fmt(f2) }} N</span>
        <input v-model.number="f2" type="range" min="1" max="10" step="0.5" />
      </label>
      <label>
        <span>夹角 θ = {{ angle }}°</span>
        <input v-model.number="angle" type="range" min="0" max="180" step="5" />
      </label>
    </div>

    <p class="note">
      合力范围：|F₁ − F₂| ≤ F合 ≤ F₁ + F₂。θ = 0° 时最大，θ = 180° 时最小。
    </p>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
  font-family: Consolas, 'Courier New', monospace;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
