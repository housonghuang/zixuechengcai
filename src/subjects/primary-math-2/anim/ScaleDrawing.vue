<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ initialTab?: 'scale' | 'zoom' }>()
const tab = ref<'scale' | 'zoom'>(props.initialTab ?? 'scale')
const actual = ref(2000)
const denom = ref(50000)
const length = ref(6)
const width = ref(4)
const factor = ref(2)

const mapCm = computed(() => (actual.value * 100) / denom.value)
const newLength = computed(() => length.value * factor.value)
const newWidth = computed(() => width.value * factor.value)
const areaRatio = computed(() => factor.value * factor.value)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">比例尺与图形放大缩小</span>
      <span class="sub">比例尺是图上距离与实际距离的比</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'scale' }" @click="tab = 'scale'">比例尺</button>
      <button :class="{ on: tab === 'zoom' }" @click="tab = 'zoom'">放大与缩小</button>
    </div>

    <svg v-if="tab === 'scale'" viewBox="0 0 640 300" role="img" aria-label="比例尺">
      <text x="70" y="40" font-size="14" fill="#94a3b8">
        实际距离 {{ actual }} 米，比例尺 1:{{ denom }}
      </text>
      <text x="70" y="80" font-size="14" fill="#93c5fd">
        {{ actual }} 米 = {{ actual * 100 }} 厘米
      </text>
      <text x="70" y="120" font-size="16" fill="#fbbf24">
        图上距离 = {{ actual * 100 }} × 1/{{ denom }} = {{ mapCm.toFixed(2) }} 厘米
      </text>
      <line x1="70" y1="180" x2="570" y2="180" stroke="#64748b" stroke-width="2" />
      <line x1="70" y1="170" x2="70" y2="190" stroke="#fbbf24" stroke-width="2" />
      <line :x1="70 + Math.min(500, mapCm * 10)" y1="170" :x2="70 + Math.min(500, mapCm * 10)" y2="190" stroke="#fbbf24" stroke-width="2" />
      <text :x="70 + Math.min(500, mapCm * 10)" y="215" text-anchor="middle" font-size="13" fill="#fbbf24">{{ mapCm.toFixed(2) }} 厘米</text>
      <text x="70" y="255" font-size="13" fill="#94a3b8">注意：先统一单位，再计算。</text>
    </svg>

    <svg v-else viewBox="0 0 640 300" role="img" aria-label="图形放大缩小">
      <rect x="80" y="80" :width="length * 10" :height="width * 10" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="2" />
      <text x="80" y="65" font-size="13" fill="#93c5fd">原图 {{ length }} × {{ width }}</text>
      <rect x="360" y="70" :width="newLength * 10" :height="newWidth * 10" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="2" />
      <text x="360" y="55" font-size="13" fill="#fbbf24">放大后 {{ newLength }} × {{ newWidth }}</text>
      <text x="70" y="260" font-size="15" fill="#93c5fd">
        按 {{ factor }} : 1 放大，各边变为原来的 {{ factor }} 倍，面积变为原来的 {{ areaRatio }} 倍
      </text>
    </svg>

    <div class="formula">
      <template v-if="tab === 'scale'">图上距离 = 实际距离 × 比例尺</template>
      <template v-else>面积比 = 边长比 × 边长比 = {{ factor }}² = {{ areaRatio }}</template>
    </div>

    <div class="sliders">
      <template v-if="tab === 'scale'">
        <label><span>实际距离 = {{ actual }} 米</span><input v-model.number="actual" type="range" min="500" max="5000" step="500" /></label>
        <label><span>比例尺分母 = {{ denom }}</span><input v-model.number="denom" type="range" min="10000" max="100000" step="10000" /></label>
      </template>
      <template v-else>
        <label><span>长 = {{ length }} 厘米</span><input v-model.number="length" type="range" min="2" max="8" step="1" /></label>
        <label><span>宽 = {{ width }} 厘米</span><input v-model.number="width" type="range" min="2" max="6" step="1" /></label>
        <label><span>放大倍数 = {{ factor }}</span><input v-model.number="factor" type="range" min="1" max="3" step="0.5" /></label>
      </template>
    </div>

    <p class="note">
      比例尺 = 图上距离 : 实际距离；图形放大或缩小时，各边按同一比变化，形状不变，面积比是边长比的平方。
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
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 15px; color: #fbbf24; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 160px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
