<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'meaning' | 'property' | 'solve' | 'direct' | 'inverse'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'meaning')

const a = ref(3)
const b = ref(4)
const c = ref(9)
const d = ref(12)
const solveX = computed(() => (a.value ? (b.value * c.value) / a.value : 0))
const k = ref(2)
const x = ref(3)
const invK = ref(12)

const left = computed(() => a.value / b.value)
const right = computed(() => c.value / d.value)
const isProportion = computed(() => Math.abs(left.value - right.value) < 1e-9)
const directY = computed(() => k.value * x.value)
const inverseY = computed(() => (x.value ? invK.value / x.value : 0))

const directPoints = computed(() =>
  Array.from({ length: 6 }, (_, i) => ({ x: i, y: k.value * i }))
)
const directScale = computed(() => 200 / Math.max(1, k.value * 5))
const inversePoints = computed(() =>
  Array.from({ length: 6 }, (_, i) => ({ x: i + 0.5, y: invK.value / (i + 0.5) }))
)
</script>

<template>
  <div class="player pm2-lab proportion-lab">
    <div class="head">
      <span class="title">比例</span>
      <span class="sub">两个比相等组成比例；正比例比值一定，反比例乘积一定</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'meaning' }" @click="tab = 'meaning'">比例的意义</button>
      <button :class="{ on: tab === 'property' }" @click="tab = 'property'">比例的基本性质</button>
      <button :class="{ on: tab === 'solve' }" @click="tab = 'solve'">解比例</button>
      <button :class="{ on: tab === 'direct' }" @click="tab = 'direct'">正比例</button>
      <button :class="{ on: tab === 'inverse' }" @click="tab = 'inverse'">反比例</button>
    </div>

    <svg v-if="tab === 'meaning' || tab === 'property'" class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="比例">
      <text x="320" y="60" text-anchor="middle" font-size="26" class="pm2-text-blue">{{ a }} : {{ b }} = {{ c }} : {{ d }}</text>
      <text x="320" y="115" text-anchor="middle" font-size="15" class="pm2-text-amber">
        {{ a }} × {{ d }} = {{ a * d }}　　{{ b }} × {{ c }} = {{ b * c }}
      </text>
      <text x="320" y="160" text-anchor="middle" font-size="18" :class="isProportion ? 'pm2-text-green' : 'pm2-text-red'">
        {{ isProportion ? '外项积 = 内项积，能组成比例' : '外项积 ≠ 内项积，不能组成比例' }}
      </text>
      <text x="320" y="210" text-anchor="middle" font-size="14" class="pm2-text-muted">
        外项：{{ a }} 和 {{ d }}；内项：{{ b }} 和 {{ c }}
      </text>
      <text x="320" y="245" text-anchor="middle" font-size="14" class="pm2-text-blue">
        {{ a }}/{{ b }} = {{ left.toFixed(2) }}，{{ c }}/{{ d }} = {{ right.toFixed(2) }}
      </text>
      <text v-if="tab === 'property'" x="320" y="275" text-anchor="middle" font-size="13" class="pm2-text-green">
        比例的基本性质：外项积 {{ a }} × {{ d }} = {{ a * d }}，内项积 {{ b }} × {{ c }} = {{ b * c }}
      </text>
    </svg>

    <svg v-else-if="tab === 'solve'" class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="解比例">
      <text x="320" y="54" text-anchor="middle" font-size="22" class="pm2-text-blue">{{ a }} : {{ b }} = {{ c }} : x</text>
      <rect x="150" y="86" width="340" height="54" rx="12" class="lab-panel" />
      <text x="320" y="119" text-anchor="middle" font-size="16" class="pm2-text-amber">
        交叉相乘：{{ a }}x = {{ b }} × {{ c }} = {{ b * c }}
      </text>
      <text x="320" y="178" text-anchor="middle" font-size="17" class="pm2-text-green">x = {{ b * c }} ÷ {{ a }} = {{ Number.isInteger(solveX) ? solveX : solveX.toFixed(2) }}</text>
      <text x="320" y="224" text-anchor="middle" font-size="13" class="pm2-text-muted">检验：{{ a }} : {{ b }} 与 {{ c }} : {{ Number.isInteger(solveX) ? solveX : solveX.toFixed(2) }} 的比值相等</text>
      <circle :cx="320" :cy="252" :r="4 + 3 * Math.abs(Math.sin(a + b + c))" class="lab-dot-amber" opacity="0.7" />
    </svg>

    <svg v-else-if="tab === 'direct'" class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="正比例">
      <line x1="60" y1="270" x2="600" y2="270" class="lab-axis" />
      <line x1="60" y1="40" x2="60" y2="270" class="lab-axis" />
      <polyline
        :points="directPoints.map((p) => `${60 + p.x * 80},${270 - p.y * directScale}`).join(' ')"
        class="lab-blue"
        stroke-width="3"
      />
      <circle
        v-for="p in directPoints"
        :key="'d' + p.x"
        :cx="60 + p.x * 80"
        :cy="270 - p.y * directScale"
        r="5"
        class="lab-dot-amber"
      />
      <text x="320" y="305" text-anchor="middle" font-size="15" class="pm2-text-amber">
        y = {{ k }}x，y ÷ x = {{ k }}（一定），图像是过原点的直线
      </text>
    </svg>

    <svg v-else class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="反比例">
      <line x1="60" y1="270" x2="600" y2="270" class="lab-axis" />
      <line x1="60" y1="40" x2="60" y2="270" class="lab-axis" />
      <polyline
        :points="inversePoints.map((p) => `${60 + p.x * 60},${270 - Math.min(200, p.y * 12)}`).join(' ')"
        class="lab-amber"
        stroke-width="3"
      />
      <text x="320" y="305" text-anchor="middle" font-size="15" class="pm2-text-amber">
        xy = {{ invK }}（一定），图像是一条曲线
      </text>
    </svg>

    <div class="formula">
      <template v-if="tab === 'meaning'">{{ a }} : {{ b }} 与 {{ c }} : {{ d }} {{ isProportion ? '能' : '不能' }}组成比例</template>
      <template v-else-if="tab === 'property'">外项积 {{ a }} × {{ d }} = {{ a * d }}，内项积 {{ b }} × {{ c }} = {{ b * c }}</template>
      <template v-else-if="tab === 'solve'">{{ a }} : {{ b }} = {{ c }} : x ⇒ {{ a }}x = {{ b * c }} ⇒ x = {{ Number.isInteger(solveX) ? solveX : solveX.toFixed(2) }}</template>
      <template v-else-if="tab === 'direct'">x = {{ x }}，y = {{ directY }}，y ÷ x = {{ k }}</template>
      <template v-else>x = {{ x }}，y = {{ inverseY.toFixed(2) }}，x × y = {{ invK }}</template>
    </div>

    <div class="sliders">
      <template v-if="tab === 'meaning' || tab === 'property'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="1" max="12" step="1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="1" max="12" step="1" /></label>
        <label><span>c = {{ c }}</span><input v-model.number="c" type="range" min="1" max="24" step="1" /></label>
        <label><span>d = {{ d }}</span><input v-model.number="d" type="range" min="1" max="24" step="1" /></label>
      </template>
      <template v-else-if="tab === 'solve'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="1" max="12" step="1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" min="1" max="12" step="1" /></label>
        <label><span>c = {{ c }}</span><input v-model.number="c" type="range" min="1" max="24" step="1" /></label>
      </template>
      <template v-else-if="tab === 'direct'">
        <label><span>比值 k = {{ k }}</span><input v-model.number="k" type="range" min="1" max="5" step="1" /></label>
        <label><span>x = {{ x }}</span><input v-model.number="x" type="range" min="1" max="5" step="1" /></label>
      </template>
      <template v-else>
        <label><span>乘积 k = {{ invK }}</span><input v-model.number="invK" type="range" min="4" max="24" step="2" /></label>
        <label><span>x = {{ x }}</span><input v-model.number="x" type="range" min="2" max="8" step="1" /></label>
      </template>
    </div>

    <p class="note">
      比例的基本性质：外项积等于内项积。正比例：y ÷ x = k（一定）；反比例：x × y = k（一定）。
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
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
