<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'square' | 'cube' | 'real' | 'estimate'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'square', label: '平方根' },
  { value: 'cube', label: '立方根' },
  { value: 'real', label: '实数与数轴' },
  { value: 'estimate', label: '估算与大小' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'square')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '实数实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2))

/* ---------- 平方根 ---------- */
const nn = ref(9)
const shownN = computed(() => (playing.value ? 2 + Math.floor(pingPong(t.value) * 10) : nn.value))
const gridStep = computed(() => 210 / shownN.value)
const gridCells = computed(() => {
  const out: { x: number; y: number }[] = []
  for (let i = 0; i < shownN.value; i++) {
    for (let j = 0; j < shownN.value; j++) out.push({ x: 80 + i * gridStep.value, y: 70 + j * gridStep.value })
  }
  return out
})

/* ---------- 立方根 ---------- */
const cn = ref(3)
const shownC = computed(() => (playing.value ? -4 + Math.floor(pingPong(t.value) * 9) : cn.value))
const cubeSize = computed(() => 28 + Math.abs(shownC.value) * 12)
const cubeOrigin = { x: 270, y: 170 }
const cubeFaces = computed(() => {
  const s = cubeSize.value
  const dx = s * 0.45
  const dy = s * 0.3
  const o = cubeOrigin
  return {
    front: `${o.x},${o.y} ${o.x + s},${o.y} ${o.x + s},${o.y + s} ${o.x},${o.y + s}`,
    top: `${o.x},${o.y} ${o.x + dx},${o.y - dy} ${o.x + s + dx},${o.y - dy} ${o.x + s},${o.y}`,
    side: `${o.x + s},${o.y} ${o.x + s + dx},${o.y - dy} ${o.x + s + dx},${o.y + s - dy} ${o.x + s},${o.y + s}`
  }
})
const vol = computed(() => Math.pow(shownC.value, 3))

/* ---------- 实数与数轴 ---------- */
const xMin = -4
const xMax = 4
const L = 70
const R = 570
const Y = 170
const pxOf = (v: number) => L + ((v - xMin) / (xMax - xMin)) * (R - L)
const irrPoints = [
  { label: '−√2', value: -Math.SQRT2 },
  { label: '√2', value: Math.SQRT2 },
  { label: 'π', value: Math.PI }
]
const showSet = ref<'all' | 'rational' | 'irrational'>('all')
const probeX = computed(() => (playing.value ? xMin + (xMax - xMin) * pingPong(t.value) : -1.2))
const typeOf = (v: number) => {
  if (irrPoints.some((p) => Math.abs(p.value - v) < 1e-6)) return '无理数'
  return '有理数'
}

/* ---------- 估算 ---------- */
const en = ref(17)
const shownE = computed(() => (playing.value ? 2 + Math.floor(pingPong(t.value) * 28) : en.value))
const sqRoot = computed(() => Math.sqrt(shownE.value))
const eFloor = computed(() => Math.floor(sqRoot.value))
const eCeil = computed(() => {
  const f = eFloor.value
  return f * f === shownE.value ? f : f + 1
})
const eDec = computed(() => sqRoot.value - eFloor.value)
const ePos = computed(() => pxOf(sqRoot.value))

/* ---------- 点击有理/无理示例点 ---------- */
const picked = ref<{ label: string; value: number } | null>(null)
function pickIrr(p: { label: string; value: number }) {
  picked.value = p
}
</script>

<template>
  <div class="player jm2-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">看得见的开方、无理数与估算：拖动滑块，观察数与形的对应</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <!-- 平方根 -->
    <template v-if="tab === 'square'">
      <div class="formula">正方形面积 = {{ shownN }}² = {{ shownN * shownN }}；平方根 = ±{{ shownN }}，算术平方根 = {{ shownN }}</div>
      <svg class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="平方根正方形面积动态演示">
        <text x="80" y="46" font-size="13">边长为 {{ shownN }} 的正方形，面积为 {{ shownN * shownN }}</text>
        <rect :x="80" y="70" width="210" height="210" fill="none" stroke="var(--j2-blue)" stroke-width="2.5" />
        <g v-for="(c, i) in gridCells" :key="i">
          <rect :x="c.x" :y="c.y" :width="gridStep" :height="gridStep" fill="none" stroke="var(--j2-border)" stroke-width="0.8" />
        </g>
        <text x="185" y="300" text-anchor="middle" font-size="12" class="lab-faint">边长 {{ shownN }}</text>
        <text x="392" y="96" font-size="13" fill="var(--j2-amber)">x² = {{ shownN * shownN }}</text>
        <text x="392" y="128" font-size="12">x = ±√{{ shownN * shownN }} = ±{{ shownN }}</text>
        <text x="392" y="158" font-size="12">正平方根：√{{ shownN * shownN }} = {{ shownN }}</text>
        <text x="392" y="188" font-size="12" class="lab-faint">0 的平方根是 0</text>
        <text x="392" y="218" font-size="12" class="lab-faint">负数没有平方根</text>
        <circle v-if="Math.abs(pxOf(0) - 0) >= 0" cx="392" cy="70" r="0" />
      </svg>
      <div class="sliders">
        <label><span>正方形边长 n = {{ shownN }}</span><input v-model.number="nn" type="range" min="2" max="12" step="1" /></label>
      </div>
      <div class="readout">
        <span>n² = {{ shownN * shownN }}</span>
        <span>平方根 ±{{ shownN }}</span>
        <span>算术平方根 {{ shownN }}</span>
      </div>
      <p class="note">开平方与平方互为逆运算：求一个正数的平方根时不能漏掉负根，求算术平方根只取非负的一个。</p>
    </template>

    <!-- 立方根 -->
    <template v-else-if="tab === 'cube'">
      <div class="formula">正方体体积 = ({{ shownC }})³ = {{ vol }}；立方根 ∛{{ vol }} = {{ shownC }}</div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="立方根动态演示">
        <polygon :points="cubeFaces.front" :fill="shownC >= 0 ? 'var(--j2-blue)' : 'var(--j2-red)'" fill-opacity="0.22" stroke="var(--j2-blue)" stroke-width="2.5" />
        <polygon :points="cubeFaces.top" fill="var(--j2-amber)" fill-opacity="0.18" stroke="var(--j2-amber)" stroke-width="2" />
        <polygon :points="cubeFaces.side" fill="var(--j2-green)" fill-opacity="0.16" stroke="var(--j2-green)" stroke-width="2" />
        <text x="500" y="96" font-size="13" fill="var(--j2-amber)">体积 = {{ vol }}</text>
        <text x="500" y="128" font-size="12">棱长 = {{ shownC }}</text>
        <text x="500" y="160" font-size="12">∛{{ vol }} = {{ shownC }}</text>
        <text x="500" y="192" font-size="12" class="lab-faint">{{ shownC < 0 ? '负数的立方根是负数' : shownC > 0 ? '正数的立方根是正数' : '0 的立方根是 0' }}</text>
      </svg>
      <div class="sliders">
        <label><span>棱长（整数）n = {{ shownC }}</span><input v-model.number="cn" type="range" min="-5" max="5" step="1" /></label>
      </div>
      <div class="readout">
        <span>n³ = {{ vol }}</span>
        <span>∛({{ vol }}) = {{ shownC }}</span>
        <span>立方根只有一个</span>
      </div>
      <p class="note">立方根与平方根不同：任何实数都有且只有一个立方根，正数的立方根为正，负数的立方根为负。</p>
    </template>

    <!-- 实数与数轴 -->
    <template v-else-if="tab === 'real'">
      <div class="picks">
        <button type="button" :class="{ on: showSet === 'all' }" @click="showSet = 'all'">全部实数</button>
        <button type="button" :class="{ on: showSet === 'rational' }" @click="showSet = 'rational'">有理数</button>
        <button type="button" :class="{ on: showSet === 'irrational' }" @click="showSet = 'irrational'">无理数</button>
        <button v-for="p in irrPoints" :key="p.label" type="button" @click="pickIrr(p)">看 {{ p.label }}</button>
      </div>
      <div class="formula">实数与数轴上的点一一对应：有理数和无理数统称实数</div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="实数与数轴动态演示">
        <line :x1="L - 30" :y1="Y" :x2="R + 30" :y2="Y" class="lab-axis" />
        <polygon :points="`${R + 30},${Y} ${R + 16},${Y - 6} ${R + 16},${Y + 6}`" fill="var(--j2-muted)" />
        <g v-for="v in 9" :key="v">
          <line :x1="pxOf(v - 5)" :y1="Y - 8" :x2="pxOf(v - 5)" :y2="Y + 8" class="lab-axis" />
          <text :x="pxOf(v - 5)" :y="Y + 28" text-anchor="middle" font-size="11" class="lab-faint">{{ v - 5 }}</text>
        </g>
        <g v-if="showSet !== 'irrational'">
          <circle v-for="v in [-3, -2, -1, 0, 1, 2, 3]" :key="v" :cx="pxOf(v)" :cy="Y" r="4" class="lab-dot-blue" />
          <text x="80" y="60" font-size="12" fill="var(--j2-blue)">整数 / 有限小数 / 循环小数 → 有理数</text>
        </g>
        <g v-if="showSet !== 'rational'">
          <g v-for="p in irrPoints" :key="p.label">
            <circle :cx="pxOf(p.value)" :cy="Y" r="6" class="lab-dot-amber" />
            <line :x1="pxOf(p.value)" :y1="Y" :x2="pxOf(p.value)" :y2="Y - 46" class="lab-amber lab-dash" />
            <text :x="pxOf(p.value)" :y="Y - 54" text-anchor="middle" font-size="12" fill="var(--j2-amber)">{{ p.label }}</text>
          </g>
          <text x="80" y="92" font-size="12" fill="var(--j2-amber)">π、√2、−√2 等无限不循环小数 → 无理数</text>
        </g>
        <g v-if="picked">
          <line :x1="pxOf(picked.value)" :y1="Y" :x2="pxOf(picked.value)" :y2="Y + 70" class="lab-purple" />
          <circle :cx="pxOf(picked.value)" :cy="Y + 70" r="5" class="lab-dot-green" />
          <text :x="pxOf(picked.value)" :y="Y + 92" text-anchor="middle" font-size="12">{{ picked.label }} ≈ {{ picked.value.toFixed(3) }}（{{ typeOf(picked.value) }}）</text>
        </g>
        <line :x1="pxOf(probeX)" :y1="Y - 22" :x2="pxOf(probeX)" :y2="Y + 22" class="lab-green" />
        <text :x="pxOf(probeX)" :y="Y - 30" text-anchor="middle" font-size="11" fill="var(--j2-green)">扫描点 x = {{ probeX.toFixed(2) }}</text>
      </svg>
      <div class="legend">
        <span><i style="background: #3b82f6"></i>有理数</span>
        <span><i style="background: #f59e0b"></i>无理数</span>
        <span><i style="background: #34d399"></i>动点扫描</span>
      </div>
      <p class="note">每一个实数都可以用数轴上的一个点表示，数轴上的每一个点都表示一个实数；实数可以比较大小、求相反数和绝对值。</p>
    </template>

    <!-- 估算与大小 -->
    <template v-else>
      <div class="formula">√{{ shownE }} ≈ {{ sqRoot.toFixed(3) }}，整数部分 {{ eFloor }}，小数部分 √{{ shownE }} − {{ eFloor }}</div>
      <svg class="lab-svg" viewBox="0 0 640 310" role="img" aria-label="无理数估算动态演示">
        <line :x1="L - 30" :y1="Y" :x2="R + 30" :y2="Y" class="lab-axis" />
        <g v-for="v in 9" :key="v">
          <line :x1="pxOf(v - 5)" :y1="Y - 8" :x2="pxOf(v - 5)" :y2="Y + 8" class="lab-axis" />
          <text :x="pxOf(v - 5)" :y="Y + 28" text-anchor="middle" font-size="11" class="lab-faint">{{ v - 5 }}</text>
        </g>
        <rect :x="pxOf(eFloor)" :y="Y - 46" :width="Math.max(4, pxOf(eCeil) - pxOf(eFloor))" height="62" class="lab-area-amber" />
        <circle :cx="pxOf(eFloor)" :cy="Y" r="4" class="lab-dot-blue" />
        <circle :cx="pxOf(eCeil)" :cy="Y" r="4" class="lab-dot-blue" />
        <circle :cx="ePos" :cy="Y" r="7" class="lab-dot-amber" />
        <text :x="ePos" :y="Y - 56" text-anchor="middle" font-size="12" fill="var(--j2-amber)">√{{ shownE }} ≈ {{ sqRoot.toFixed(3) }}</text>
        <text :x="(pxOf(eFloor) + pxOf(eCeil)) / 2" :y="Y + 58" text-anchor="middle" font-size="12">{{ eFloor }} &lt; √{{ shownE }} &lt; {{ eCeil }}</text>
        <text x="90" y="54" font-size="12">{{ eFloor }}² = {{ eFloor * eFloor }}，{{ eCeil }}² = {{ eCeil * eCeil }}，且 {{ eFloor * eFloor }} &lt; {{ shownE }} &lt; {{ eCeil * eCeil }}</text>
        <text x="90" y="82" font-size="12" class="lab-faint">找被开方数两侧最接近的完全平方数，就能确定范围</text>
      </svg>
      <div class="sliders">
        <label><span>被开方数 n = {{ shownE }}</span><input v-model.number="en" type="range" min="1" max="30" step="1" /></label>
      </div>
      <div class="readout">
        <span>√{{ shownE }} ≈ {{ sqRoot.toFixed(3) }}</span>
        <span>范围：{{ eFloor }} &lt; √{{ shownE }} &lt; {{ eCeil }}</span>
        <span>整数部分：{{ eFloor }}，小数部分约为 {{ eDec.toFixed(3) }}</span>
      </div>
      <p class="note">估算无理数先找相邻完全平方数；比较正数大小可用平方法，比较负数时绝对值大的反而小。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
