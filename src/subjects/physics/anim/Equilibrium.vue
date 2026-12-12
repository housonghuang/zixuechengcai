<script setup lang="ts">
import { computed, ref } from 'vue'

const f1 = ref(6)
const f2 = ref(8)
const angle = ref(60)

const rad = computed(() => (angle.value * Math.PI) / 180)
const resultant = computed(() =>
  Math.sqrt(
    f1.value * f1.value +
      f2.value * f2.value +
      2 * f1.value * f2.value * Math.cos(rad.value)
  )
)

const OX = 150
const OY = 250
const SCALE = 15

const p1 = computed(() => ({ x: OX + f1.value * SCALE, y: OY }))
const p2 = computed(() => ({
  x: OX + f2.value * SCALE * Math.cos(rad.value),
  y: OY - f2.value * SCALE * Math.sin(rad.value)
}))
const sum = computed(() => ({
  x: p1.value.x + (p2.value.x - OX),
  y: p1.value.y + (p2.value.y - OY)
}))
const p3 = computed(() => ({
  x: OX - (sum.value.x - OX),
  y: OY - (sum.value.y - OY)
}))

const fmt = (n: number) => n.toFixed(1)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">共点力平衡 · 三力平衡</span>
      <span class="sub">F₁ + F₂ + F₃ = 0</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="三力平衡">
      <defs>
        <marker id="eb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" />
        </marker>
        <marker id="ep" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#f472b6" />
        </marker>
        <marker id="eg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#86efac" />
        </marker>
      </defs>

      <line :x1="OX" :y1="OY" :x2="p1.x" :y2="p1.y" stroke="#60a5fa" stroke-width="4" marker-end="url(#eb)" />
      <line :x1="OX" :y1="OY" :x2="p2.x" :y2="p2.y" stroke="#f472b6" stroke-width="4" marker-end="url(#ep)" />
      <line :x1="OX" :y1="OY" :x2="p3.x" :y2="p3.y" stroke="#86efac" stroke-width="4" marker-end="url(#eg)" />
      <line :x1="p1.x" :y1="p1.y" :x2="sum.x" :y2="sum.y" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" />
      <line :x1="p2.x" :y1="p2.y" :x2="sum.x" :y2="sum.y" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" />

      <text :x="(OX + p1.x) / 2" :y="OY + 20" text-anchor="middle" font-size="13" fill="#93c5fd">
        F₁ = {{ fmt(f1) }} N
      </text>
      <text :x="p2.x + 8" :y="p2.y - 8" font-size="13" fill="#f9a8d4">F₂ = {{ fmt(f2) }} N</text>
      <text :x="p3.x - 8" :y="p3.y - 8" text-anchor="end" font-size="13" fill="#86efac">
        F₃ = {{ fmt(resultant) }} N
      </text>
      <text x="320" y="304" text-anchor="middle" font-size="13" fill="#fbbf24">
        三个力的合力为零，物体处于平衡状态
      </text>
    </svg>

    <div class="sliders">
      <label>
        <span>F₁ = {{ fmt(f1) }} N</span>
        <input v-model.number="f1" type="range" min="2" max="10" step="0.5" />
      </label>
      <label>
        <span>F₂ = {{ fmt(f2) }} N</span>
        <input v-model.number="f2" type="range" min="2" max="10" step="0.5" />
      </label>
      <label>
        <span>夹角 θ = {{ angle }}°</span>
        <input v-model.number="angle" type="range" min="20" max="160" step="5" />
      </label>
    </div>

    <p class="note">
      三力平衡时，任意两个力的合力与第三个力等大反向。F₃ 由 F₁、F₂ 的合力自动计算。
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
