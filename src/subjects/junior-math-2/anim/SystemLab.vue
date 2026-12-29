<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'substitute' | 'eliminate' | 'application' | 'triple' | 'topic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '二元一次方程' },
  { value: 'substitute', label: '代入消元' },
  { value: 'eliminate', label: '加减消元' },
  { value: 'application', label: '实际问题' },
  { value: 'triple', label: '三元一次方程组' },
  { value: 'topic', label: '含参与整体' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '二元一次方程组实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})
const fmt = (n: number, d = 2) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}

/* ---------- 坐标图 ---------- */
const XMIN = -1
const XMAX = 6
const YMIN = -2
const YMAX = 6
const U = 34
const L = 201
const TOP = 14
const GX = (x: number) => L + (x - XMIN) * U
const GY = (y: number) => TOP + (YMAX - y) * U
const graphTabs: Tab[] = ['concept', 'substitute', 'eliminate', 'topic']

interface LineEq {
  a: number
  b: number
  c: number
  cls: string
  name: string
}
const k = ref(1.4)
const graphLines = computed<LineEq[]>(() => {
  if (tab.value === 'concept') return [{ a: 2, b: 1, c: 7, cls: 'lab-blue', name: '2x + y = 7' }]
  if (tab.value === 'substitute')
    return [
      { a: 2, b: -1, c: 1, cls: 'lab-blue', name: '2x − y = 1' },
      { a: 3, b: 2, c: 12, cls: 'lab-amber', name: '3x + 2y = 12' }
    ]
  if (tab.value === 'eliminate')
    return [
      { a: 2, b: 1, c: 5, cls: 'lab-blue', name: '2x + y = 5' },
      { a: 1, b: -1, c: 1, cls: 'lab-amber', name: 'x − y = 1' }
    ]
  return [
    { a: 2, b: 1, c: 5 * k.value, cls: 'lab-blue', name: `2x + y = ${fmt(5 * k.value, 1)}` },
    { a: 1, b: -1, c: 2, cls: 'lab-amber', name: 'x − y = 2' }
  ]
})
function linePath(e: LineEq): string {
  if (Math.abs(e.b) < 1e-9) return ''
  const pts: string[] = []
  for (let x = XMIN; x <= XMAX + 1e-6; x += 0.04) {
    const y = (e.c - e.a * x) / e.b
    if (y >= YMIN && y <= YMAX) pts.push(`${GX(x).toFixed(1)},${GY(y).toFixed(1)}`)
  }
  return pts.join(' ')
}
function intersect(e1: LineEq, e2: LineEq) {
  const det = e1.a * e2.b - e2.a * e1.b
  if (Math.abs(det) < 1e-9) return null
  return {
    x: (e1.c * e2.b - e2.c * e1.b) / det,
    y: (e1.a * e2.c - e2.a * e1.c) / det
  }
}
const inter = computed(() => {
  if (!graphTabs.includes(tab.value) || graphLines.value.length < 2) return null
  return intersect(graphLines.value[0], graphLines.value[1])
})

/* ---------- 各标签的动点 / 参数 ---------- */
const px = ref(2)
const sx = ref(3)
const ex = ref(2)
const conceptX = computed(() => (playing.value ? pingPong(t.value) * 4.5 : px.value))
const conceptY = computed(() => 7 - 2 * conceptX.value)
const substX = computed(() => (playing.value ? pingPong(t.value) * 4.2 : sx.value))
const substY = computed(() => 2 * substX.value - 1)
const substRes = computed(() => 3 * substX.value + 2 * substY.value - 12)
const elimX = computed(() => (playing.value ? 0.4 + pingPong(t.value) * 3 : ex.value))
const elimY = computed(() => 5 - 2 * elimX.value)
const elimRes = computed(() => elimX.value - elimY.value - 1)
const topicPoint = computed(() => inter.value)
const topicSum = computed(() => {
  const p = topicPoint.value
  return p ? p.x + p.y : NaN
})

/* ---------- 实际问题 ---------- */
const workerCount = ref(10)
const shownWorkers = computed(() => (playing.value ? Math.round(28 * pingPong(t.value)) : workerCount.value))
const bolts = computed(() => 12 * shownWorkers.value)
const nuts = computed(() => 18 * (28 - shownWorkers.value))
const needNuts = computed(() => 2 * bolts.value)
const matchedWorkers = computed(() => Math.abs(needNuts.value - nuts.value) < 1e-9)

/* ---------- 三元一次方程组 ---------- */
const triStep = ref(0)
const triSteps = ['三个方程并列', '消 z 得到二元方程组', '再消 y 得到一元一次方程', '回代求出 x、y、z']
const triShown = computed(() => (playing.value ? Math.floor(t.value * 4) % 4 : triStep.value))
const triVals = [1, 2, 3]
</script>

<template>
  <div class="player jm2-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">看图找交点、动手试消元：把“消元”与“建模”变成可操作的演示</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <div class="formula">
      <template v-if="tab === 'concept'">方程 2x + y = 7：取 x = {{ fmt(conceptX, 1) }}，得 y = {{ fmt(conceptY, 1) }}，每一组都是方程的解</template>
      <template v-else-if="tab === 'substitute'">把 y = 2x − 1 代入 3x + 2y = 12：3x + 2(2x − 1) = 12 ⇒ 7x = 14 ⇒ x = 2</template>
      <template v-else-if="tab === 'eliminate'">两式相加消去 y：(2x + y) + (x − y) = 5 + 1 ⇒ 3x = 6 ⇒ x = 2</template>
      <template v-else-if="tab === 'application'">配套条件：螺母数 = 2 × 螺栓数，即 18(28 − x) = 2 × 12x</template>
      <template v-else-if="tab === 'triple'">三元一次方程组：三元 → 消元 → 二元 → 消元 → 一元</template>
      <template v-else>含参方程组：2x + y = {{ fmt(5 * k, 1) }} 与 x − y = 2 的交点随 k 移动</template>
    </div>

    <!-- 坐标图：概念 / 代入 / 加减 / 含参 -->
    <template v-if="graphTabs.includes(tab)">
      <svg class="lab-svg" viewBox="0 0 640 302" role="img" aria-label="二元一次方程组图像动态演示">
        <g>
          <line v-for="x in 8" :key="'gx' + x" :x1="GX(x - 2)" :y1="GY(YMIN)" :x2="GX(x - 2)" :y2="GY(YMAX)" class="lab-grid" />
          <line v-for="y in 9" :key="'gy' + y" :x1="GX(XMIN)" :y1="GY(y - 3)" :x2="GX(XMAX)" :y2="GY(y - 3)" class="lab-grid" />
        </g>
        <line :x1="GX(XMIN) - 10" :y1="GY(0)" :x2="GX(XMAX) + 16" :y2="GY(0)" class="lab-axis" />
        <line :x1="GX(0)" :y1="GY(YMIN) + 10" :x2="GX(0)" :y2="GY(YMAX) - 16" class="lab-axis" />
        <text :x="GX(XMAX) + 12" :y="GY(0) - 8" font-size="11" class="lab-faint">x</text>
        <text :x="GX(0) + 8" :y="GY(YMAX) - 16" font-size="11" class="lab-faint">y</text>
        <text :x="GX(0) - 10" :y="GY(0) + 14" font-size="10" class="lab-faint">O</text>
        <g v-for="x in 7" :key="'lx' + x">
          <text :x="GX(x - 1)" :y="GY(0) + 15" text-anchor="middle" font-size="9" class="lab-faint">{{ x - 1 }}</text>
        </g>
        <g v-for="y in 7" :key="'ly' + y">
          <text :x="GX(0) - 8" :y="GY(y - 3) + 3" text-anchor="end" font-size="9" class="lab-faint">{{ y - 3 }}</text>
        </g>
        <g v-for="(ln, i) in graphLines" :key="ln.name">
          <polyline :points="linePath(ln)" :class="ln.cls" />
          <text :x="GX(XMAX) - 120" :y="GY(YMAX) + 18 + i * 16" :fill="i === 0 ? 'var(--j2-blue)' : 'var(--j2-amber)'" font-size="11">{{ ln.name }}</text>
        </g>

        <template v-if="tab === 'concept'">
          <line :x1="GX(conceptX)" :y1="GY(0)" :x2="GX(conceptX)" :y2="GY(conceptY)" class="lab-purple lab-dash" />
          <circle :cx="GX(conceptX)" :cy="GY(conceptY)" r="6" class="lab-dot-amber" />
          <text :x="GX(conceptX) + 10" :y="GY(conceptY) - 8" font-size="12" fill="var(--j2-amber)">({{ fmt(conceptX, 1) }}, {{ fmt(conceptY, 1) }})</text>
        </template>
        <template v-else-if="tab === 'substitute'">
          <circle :cx="GX(substX)" :cy="GY(substY)" r="6" :class="Math.abs(substRes) < 0.1 ? 'lab-dot-green' : 'lab-dot-amber'" />
          <line v-if="inter" :x1="GX(inter.x)" :y1="GY(YMIN)" :x2="GX(inter.x)" :y2="GY(YMAX)" class="lab-green lab-dash" />
          <circle v-if="inter" :cx="GX(inter.x)" :cy="GY(inter.y)" r="7" fill="none" stroke="var(--j2-green)" stroke-width="2.5" />
          <text v-if="inter" :x="GX(inter.x) + 12" :y="GY(inter.y) - 12" font-size="12" fill="var(--j2-green)">交点 ({{ fmt(inter.x) }}, {{ fmt(inter.y) }})</text>
        </template>
        <template v-else-if="tab === 'eliminate'">
          <circle :cx="GX(elimX)" :cy="GY(elimY)" r="6" :class="Math.abs(elimRes) < 0.1 ? 'lab-dot-green' : 'lab-dot-amber'" />
          <circle v-if="inter" :cx="GX(inter.x)" :cy="GY(inter.y)" r="7" fill="none" stroke="var(--j2-green)" stroke-width="2.5" />
          <text v-if="inter" :x="GX(inter.x) + 12" :y="GY(inter.y) - 12" font-size="12" fill="var(--j2-green)">交点 ({{ fmt(inter.x) }}, {{ fmt(inter.y) }})</text>
          <text x="30" y="24" font-size="11" class="lab-faint">两式相减也能消元：y 的系数互为相反数，直接相加</text>
        </template>
        <template v-else>
          <circle v-if="topicPoint" :cx="GX(topicPoint.x)" :cy="GY(topicPoint.y)" r="7" class="lab-dot-amber" />
          <text v-if="topicPoint" :x="GX(topicPoint.x) + 12" :y="GY(topicPoint.y) - 10" font-size="12" fill="var(--j2-amber)">
            ({{ fmt(topicPoint.x) }}, {{ fmt(topicPoint.y) }})，x + y = {{ fmt(topicSum) }}
          </text>
          <line v-if="Math.abs(topicSum - 4) < 0.25" :x1="GX(topicPoint!.x)" :y1="GY(YMIN)" :x2="GX(topicPoint!.x)" :y2="GY(YMAX)" class="lab-green lab-dash" />
        </template>
      </svg>
    </template>

    <!-- 实际问题：配套问题条形图 -->
    <template v-else-if="tab === 'application'">
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="配套问题动态演示">
        <text x="34" y="30" font-size="13">安排 {{ shownWorkers }} 人生产螺栓，{{ 28 - shownWorkers }} 人生产螺母</text>
        <text x="34" y="58" font-size="12" class="lab-faint">蓝色：螺栓数的 2 倍（需要的螺母数）；橙色：实际生产的螺母数</text>
        <rect x="120" y="100" :width="Math.min(470, needNuts * 1.1)" height="36" rx="8" class="lab-area" stroke="var(--j2-blue)" stroke-width="2" />
        <rect x="120" y="164" :width="Math.min(470, nuts * 1.1)" height="36" rx="8" class="lab-area-amber" stroke="var(--j2-amber)" stroke-width="2" />
        <text x="34" y="124" font-size="12" fill="var(--j2-blue)">2 × 螺栓</text>
        <text x="34" y="188" font-size="12" fill="var(--j2-amber)">螺母</text>
        <text :x="130 + Math.min(470, needNuts * 1.1)" y="124" font-size="12" fill="var(--j2-blue)">{{ needNuts }}</text>
        <text :x="130 + Math.min(470, nuts * 1.1)" y="188" font-size="12" fill="var(--j2-amber)">{{ nuts }}</text>
        <text x="320" y="238" text-anchor="middle" font-size="13" :fill="matchedWorkers ? 'var(--j2-green)' : 'var(--j2-red)'">
          {{ matchedWorkers ? '恰好配套！x = 12，螺栓 144 个，螺母 288 个' : needNuts > nuts ? '螺母不够，还需增加生产螺母的人数' : '螺母过多，可增加生产螺栓的人数' }}
        </text>
        <g v-for="w in 28" :key="'w' + w">
          <circle :cx="70 + (w - 1) * 18" cy="272" r="5" :class="w <= shownWorkers ? 'lab-dot-blue' : 'lab-dot-amber'" />
        </g>
      </svg>
      <div class="sliders">
        <label><span>生产螺栓的人数 x = {{ shownWorkers }}</span><input v-model.number="workerCount" type="range" min="0" max="28" step="1" /></label>
      </div>
      <div class="readout">
        <span>螺栓 12x = {{ bolts }}</span>
        <span>需要螺母 24x = {{ needNuts }}</span>
        <span>实际螺母 18(28−x) = {{ nuts }}</span>
        <span>{{ matchedWorkers ? '24x = 18(28−x)，x = 12' : '两数不相等' }}</span>
      </div>
      <p class="note">配套问题：先找“数量相等或成倍”的等量关系，再把人数关系 x + y = 28 与配套关系联立；注意倍数方向不要写反。</p>
    </template>

    <!-- 三元一次方程组：消元流程 -->
    <template v-else-if="tab === 'triple'">
      <div class="picks">
        <button v-for="(s, i) in triSteps" :key="s" type="button" :class="{ on: triShown === i }" @click="triStep = i">
          第 {{ i + 1 }} 步
        </button>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="三元一次方程组消元流程动态演示">
        <g v-for="(s, i) in triSteps" :key="'step' + i">
          <rect x="20" :y="16 + i * 58" width="600" height="44" rx="10" class="lab-panel" :stroke="triShown === i ? 'var(--j2-amber)' : 'var(--j2-border)'" :stroke-width="triShown === i ? 2.5 : 1" />
          <circle :cx="46" :cy="38 + i * 58" r="12" :class="triShown === i ? 'lab-dot-amber' : 'lab-dot-blue'" />
          <text :x="46" :y="42 + i * 58" text-anchor="middle" font-size="11" fill="#0b1220">{{ i + 1 }}</text>
          <text x="70" :y="43 + i * 58" font-size="12" :fill="triShown === i ? 'var(--j2-amber)' : 'var(--j2-text)'">{{ s }}</text>
        </g>
        <g>
          <rect x="110" y="176" :width="70" :height="triVals[0] * 14" rx="6" class="lab-area" stroke="var(--j2-blue)" stroke-width="2" />
          <rect x="260" y="176" :width="70" :height="triVals[1] * 14" rx="6" class="lab-area-amber" stroke="var(--j2-amber)" stroke-width="2" />
          <rect x="410" y="176" :width="70" :height="triVals[2] * 14" rx="6" class="lab-area-green" stroke="var(--j2-green)" stroke-width="2" />
          <text x="145" y="168" text-anchor="middle" font-size="12" fill="var(--j2-blue)">x = 1</text>
          <text x="295" y="168" text-anchor="middle" font-size="12" fill="var(--j2-amber)">y = 2</text>
          <text x="445" y="168" text-anchor="middle" font-size="12" fill="var(--j2-green)">z = 3</text>
        </g>
      </svg>
      <div class="row">
        <b>方程组</b>
        <span>x + y + z = 6；2x − y + z = 3；x + 2y − 3z = −4 ⇒ x = 1，y = 2，z = 3</span>
      </div>
      <p class="note">解三元一次方程组的关键是始终消去同一个未知数；代入或加减都可以，求出三个未知数后记得代回原方程组检验。</p>
    </template>

    <!-- 各标签读数与滑块 -->
    <template v-if="tab === 'concept'">
      <div class="sliders">
        <label><span>x = {{ fmt(conceptX, 1) }}</span><input v-model.number="px" type="range" min="0" max="4.5" step="0.1" /></label>
      </div>
      <div class="readout">
        <span>x = {{ fmt(conceptX, 1) }}</span>
        <span>y = 7 − 2x = {{ fmt(conceptY, 1) }}</span>
        <span>方程有无数个解</span>
      </div>
      <p class="note">每给定一个 x，就有唯一的 y 与之对应；二元一次方程的解有无数个，但方程组的解是几个方程的公共解。</p>
    </template>

    <template v-else-if="tab === 'substitute'">
      <div class="sliders">
        <label><span>动点横坐标 x = {{ fmt(substX, 1) }}</span><input v-model.number="sx" type="range" min="0" max="4.2" step="0.1" /></label>
      </div>
      <div class="readout">
        <span>y = 2x − 1 = {{ fmt(substY, 1) }}</span>
        <span>3x + 2y − 12 = {{ fmt(substRes, 1) }}</span>
        <span>{{ Math.abs(substRes) < 0.1 ? '两式同时成立：x = 2，y = 3' : '继续移动动点，寻找公共解' }}</span>
      </div>
      <div class="row">
        <b>代入步骤</b>
        <span>由 y = 2x − 1，代入 3x + 2y = 12 ⇒ 3x + 2(2x − 1) = 12 ⇒ 7x = 14 ⇒ x = 2，y = 3。</span>
      </div>
      <p class="note">代入消元法：把一个方程变形为 y = kx + b（或 x = ky + b），代入另一个方程，把二元转化为一元；代入多项式时要加括号。</p>
    </template>

    <template v-else-if="tab === 'eliminate'">
      <div class="sliders">
        <label><span>动点横坐标 x = {{ fmt(elimX, 1) }}</span><input v-model.number="ex" type="range" min="0.4" max="3.4" step="0.1" /></label>
      </div>
      <div class="readout">
        <span>y = 5 − 2x = {{ fmt(elimY, 1) }}</span>
        <span>x − y − 1 = {{ fmt(elimRes, 1) }}</span>
        <span>{{ Math.abs(elimRes) < 0.1 ? '公共解：x = 2，y = 1' : '移动动点找交点' }}</span>
      </div>
      <div class="row">
        <b>加减步骤</b>
        <span>2x + y = 5 ①，x − y = 1 ②；① + ② 得 3x = 6，x = 2；代入②得 y = 1。</span>
      </div>
      <p class="note">加减消元法：同一未知数系数相等时相减，互为相反数时相加；系数不同时先把系数化成绝对值相等。两式相减时每一项都要变号。</p>
    </template>

    <template v-else-if="tab === 'topic'">
      <div class="sliders">
        <label><span>参数 k = {{ fmt(k, 1) }}</span><input v-model.number="k" type="range" min="0.5" max="2.5" step="0.1" /></label>
      </div>
      <div class="readout">
        <span v-if="topicPoint">x = {{ fmt(topicPoint.x) }}</span>
        <span v-if="topicPoint">y = {{ fmt(topicPoint.y) }}</span>
        <span v-if="topicPoint">x + y = {{ fmt(topicSum) }}</span>
        <span>{{ topicPoint && Math.abs(topicSum - 4) < 0.1 ? '此时 x + y = 4' : '拖动 k 观察 x + y 的变化' }}</span>
      </div>
      <p class="note">含参方程组先解出 x、y 关于参数的表达式，再根据 x + y = 4 等附加条件列方程求参数；交点会随参数沿直线移动。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
