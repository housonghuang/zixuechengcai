<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ initialTab?: 'cylinder' | 'cone'; hideTabs?: boolean }>()
const tab = ref<'cylinder' | 'cone'>(props.initialTab ?? 'cylinder')
const r = ref(3)
const h = ref(5)
const pi = 3.14
const headTitle = computed(() => {
  if (!props.hideTabs) return '圆柱与圆锥'
  return tab.value === 'cylinder' ? '圆柱的认识' : '圆锥的认识'
})

const R = computed(() => 25 + r.value * 12)
const H = computed(() => 50 + h.value * 12)
const cx = 320
const top = 70
const bottom = computed(() => top + H.value)
const lateral = computed(() => 2 * pi * r.value * h.value)
const base = computed(() => pi * r.value * r.value)
const surface = computed(() => lateral.value + 2 * base.value)
const cylinderVolume = computed(() => base.value * h.value)
const coneVolume = computed(() => cylinderVolume.value / 3)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">认清底面、侧面和高，再选择正确的公式</span>
    </div>

    <div v-if="!hideTabs" class="tabs">
      <button :class="{ on: tab === 'cylinder' }" @click="tab = 'cylinder'">圆柱</button>
      <button :class="{ on: tab === 'cone' }" @click="tab = 'cone'">圆锥</button>
    </div>

    <svg viewBox="0 0 640 380" role="img" aria-label="圆柱与圆锥">
      <template v-if="tab === 'cylinder'">
        <ellipse :cx="cx" :cy="top" :rx="R" :ry="R * 0.28" fill="#1e3a8a" stroke="#3b82f6" stroke-width="2" />
        <path
          :d="`M ${cx - R} ${top} L ${cx - R} ${bottom} A ${R} ${R * 0.28} 0 0 0 ${cx + R} ${bottom} L ${cx + R} ${top}`"
          fill="rgba(59,130,246,0.18)"
          stroke="#3b82f6"
          stroke-width="2"
        />
        <ellipse :cx="cx" :cy="bottom" :rx="R" :ry="R * 0.28" fill="none" stroke="#3b82f6" stroke-width="2" />
        <line :x1="cx" :y1="top" :x2="cx + R" :y2="top" stroke="#fbbf24" stroke-width="2" />
        <text :x="cx + R / 2" :y="top - 8" text-anchor="middle" font-size="12" fill="#fbbf24">r = {{ r }}</text>
        <line :x1="cx + R + 20" :y1="top" :x2="cx + R + 20" :y2="bottom" stroke="#22d3ee" stroke-width="2" />
        <text :x="cx + R + 28" :y="(top + bottom) / 2" font-size="12" fill="#22d3ee">h = {{ h }}</text>
        <text x="320" y="350" text-anchor="middle" font-size="14" fill="#93c5fd">
          侧面积 {{ lateral.toFixed(2) }} · 表面积 {{ surface.toFixed(2) }} · 体积 {{ cylinderVolume.toFixed(2) }}
        </text>
      </template>

      <template v-else>
        <ellipse :cx="cx" :cy="bottom" :rx="R" :ry="R * 0.28" fill="#1e3a8a" stroke="#f59e0b" stroke-width="2" />
        <path :d="`M ${cx - R} ${bottom} L ${cx} ${top} L ${cx + R} ${bottom}`" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2" />
        <line :x1="cx" :y1="top" :x2="cx" :y2="bottom" stroke="#22d3ee" stroke-width="2" stroke-dasharray="4 4" />
        <line :x1="cx" :y1="bottom" :x2="cx + R" :y2="bottom" stroke="#fbbf24" stroke-width="2" />
        <text :x="cx + R / 2" :y="bottom - 8" text-anchor="middle" font-size="12" fill="#fbbf24">r = {{ r }}</text>
        <text :x="cx + 6" :y="(top + bottom) / 2" font-size="12" fill="#22d3ee">h = {{ h }}</text>
        <text x="320" y="350" text-anchor="middle" font-size="14" fill="#93c5fd">
          底面积 {{ base.toFixed(2) }} · 圆锥体积 {{ coneVolume.toFixed(2) }}
        </text>
      </template>
    </svg>

    <div class="readout">
      <span>底面半径 r = {{ r }}</span>
      <span>高 h = {{ h }}</span>
      <span>底面积 = {{ base.toFixed(2) }}</span>
      <span v-if="tab === 'cylinder'">体积 = {{ cylinderVolume.toFixed(2) }}</span>
      <span v-else>体积 = {{ coneVolume.toFixed(2) }}</span>
    </div>

    <div class="sliders">
      <label><span>半径 r = {{ r }}</span><input v-model.number="r" type="range" min="1" max="8" step="1" /></label>
      <label><span>高 h = {{ h }}</span><input v-model.number="h" type="range" min="2" max="10" step="1" /></label>
    </div>

    <div class="formula">
      <template v-if="tab === 'cylinder'">S侧 = 2πrh · S表 = 2πrh + 2πr² · V = πr²h</template>
      <template v-else>V锥 = 1/3 πr²h；等底等高时，圆柱体积是圆锥的 3 倍</template>
    </div>

    <p class="note">
      圆柱侧面展开是长方形，长等于底面周长，宽等于高；圆锥体积是等底等高圆柱体积的 1/3。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 120px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
