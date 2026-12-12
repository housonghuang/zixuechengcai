<script setup lang="ts">
import { computed, ref } from 'vue'

const applied = ref(4)
const mu = ref(0.3)
const mass = ref(2)

const g = 10
const normal = computed(() => mass.value * g)
const maxStatic = computed(() => mu.value * normal.value)
const sliding = computed(() => applied.value > maxStatic.value)
const friction = computed(() => (sliding.value ? maxStatic.value : applied.value))
const net = computed(() => (sliding.value ? applied.value - friction.value : 0))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">摩擦力</span>
      <span class="sub">静摩擦 ≤ μN，滑动摩擦 = μN</span>
    </div>

    <svg viewBox="0 0 640 280" role="img" aria-label="摩擦力">
      <line x1="60" y1="220" x2="580" y2="220" stroke="#475569" stroke-width="4" />
      <g :transform="sliding ? 'translate(70,0)' : 'translate(0,0)'" style="transition: transform 0.8s">
        <rect x="160" y="170" width="90" height="50" rx="6" fill="#334155" stroke="#93c5fd" stroke-width="2" />
        <text x="205" y="200" text-anchor="middle" font-size="13" fill="#e2e8f0">物块</text>
      </g>

      <!-- 拉力 -->
      <line x1="205" y1="195" :x2="205 + applied * 12" y2="195" stroke="#fbbf24" stroke-width="4" marker-end="url(#fa)" />
      <!-- 摩擦力 -->
      <line x1="205" y1="215" :x2="205 - friction * 12" y2="215" stroke="#f472b6" stroke-width="4" marker-end="url(#ff)" />
      <defs>
        <marker id="fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
        </marker>
        <marker id="ff" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#f472b6" />
        </marker>
      </defs>

      <text :x="205 + applied * 6" y="184" text-anchor="middle" font-size="11" fill="#fbbf24">
        F = {{ applied.toFixed(1) }} N
      </text>
      <text :x="205 - friction * 6" y="234" text-anchor="middle" font-size="11" fill="#f472b6">
        f = {{ friction.toFixed(1) }} N
      </text>

      <text x="320" y="266" text-anchor="middle" font-size="13" font-weight="700" :fill="sliding ? '#fca5a5' : '#86efac'">
        {{ sliding ? '滑动摩擦' : '静摩擦' }}：fmax = {{ maxStatic.toFixed(1) }} N，合力 = {{ net.toFixed(1) }} N
      </text>
    </svg>

    <div class="sliders">
      <label>
        <span>拉力 F = {{ applied.toFixed(1) }} N</span>
        <input v-model.number="applied" type="range" min="0" max="20" step="0.5" />
      </label>
      <label>
        <span>动摩擦因数 μ = {{ mu.toFixed(1) }}</span>
        <input v-model.number="mu" type="range" min="0" max="0.8" step="0.1" />
      </label>
      <label>
        <span>质量 m = {{ mass }} kg</span>
        <input v-model.number="mass" type="range" min="1" max="10" step="1" />
      </label>
    </div>

    <p class="note">
      F 不超过最大静摩擦力时，物块静止，静摩擦力等于拉力；超过后开始滑动，摩擦力为 μN。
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
  grid-template-columns: 180px 1fr;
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
