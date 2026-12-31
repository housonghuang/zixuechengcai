<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import CoachFigure from './CoachFigure.vue'
import { coachTabs } from './coachData'

const props = defineProps<{ lessonId?: string; title?: string }>()

const tabs = computed(() => coachTabs[props.lessonId || 'jc9d-salt'] ?? [])
const activeKey = ref('')
const active = computed(() => tabs.value.find((t) => t.key === activeKey.value) ?? tabs.value[0])

/* ---------- 自测作答 ---------- */
const sel = ref<string[]>([])
const checked = ref(false)

function pick(key: string) {
  if (active.value?.multiple) {
    const i = sel.value.indexOf(key)
    if (i >= 0) sel.value.splice(i, 1)
    else sel.value.push(key)
  } else {
    sel.value = [key]
  }
  checked.value = false
}

const sortedSel = computed(() => [...sel.value].sort().join(''))
const sortedAnswer = computed(() => [...(active.value?.answer ?? '')].sort().join(''))
const ok = computed(() => sortedSel.value === sortedAnswer.value)

/* ---------- 案例切换 ---------- */
const caseIdx = ref(0)
const activeCase = computed(() => active.value?.cases?.[caseIdx.value])

/* ---------- 分步播放（rAF + 统一倍速） ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const playing = ref(false)
const step = ref(0)
const stepProgress = ref(0)
const STEP_MS = 2200
let raf = 0
let last = 0

const steps = computed(() => active.value?.steps ?? [])
const stepLabel = computed(() => `步骤 ${step.value + 1} / ${Math.max(1, steps.value.length)}`)
const progressPct = computed(() => Math.max(0, Math.min(100, stepProgress.value * 100)))

function stopPlayback() {
  playing.value = false
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  const sd = scalePlaybackDelta(dt, playbackSpeed.value)
  stepProgress.value += (sd * 1000) / STEP_MS
  const total = steps.value.length
  if (stepProgress.value >= 1) {
    if (step.value < total - 1) {
      step.value += 1
      stepProgress.value = 0
    } else {
      stepProgress.value = 1
      stopPlayback()
      return
    }
  }
  raf = requestAnimationFrame(tick)
}

function togglePlay() {
  const total = steps.value.length
  if (!total) return
  if (playing.value) {
    stopPlayback()
    return
  }
  if (step.value >= total - 1 && stepProgress.value >= 1 - 1e-6) {
    step.value = 0
    stepProgress.value = 0
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

/* ---------- 专属 1：酸碱盐转化网络 ---------- */
interface SaltNode {
  key: string
  name: string
  sub: string
  x: number
  y: number
}
const saltNodes: SaltNode[] = [
  { key: 'caoh2', name: 'Ca(OH)₂', sub: '熟石灰', x: 100, y: 66 },
  { key: 'na2co3', name: 'Na₂CO₃', sub: '纯碱', x: 320, y: 46 },
  { key: 'nahco3', name: 'NaHCO₃', sub: '小苏打', x: 540, y: 66 },
  { key: 'caco3', name: 'CaCO₃', sub: '大理石', x: 100, y: 208 },
  { key: 'hcl', name: 'HCl', sub: '盐酸', x: 320, y: 226 },
  { key: 'nacl', name: 'NaCl', sub: '食盐', x: 540, y: 208 }
]

type RouteKind = '沉淀' | '气体' | '水'
interface SaltRoute {
  key: string
  label: string
  from: string
  to: string
  products: string[]
  kind: RouteKind
  phenomenon: string
  eq: string
}
const saltRoutes: SaltRoute[] = [
  {
    key: 'r1',
    label: '制烧碱',
    from: 'caoh2',
    to: 'na2co3',
    products: ['caco3'],
    kind: '沉淀',
    phenomenon: '产生白色沉淀 CaCO₃（工业制烧碱，也可用于检验 Na₂CO₃）',
    eq: 'Ca(OH)₂ + Na₂CO₃ = CaCO₃↓ + 2NaOH'
  },
  {
    key: 'r2',
    label: '纯碱 + 盐酸',
    from: 'na2co3',
    to: 'hcl',
    products: ['nacl'],
    kind: '气体',
    phenomenon: '剧烈产生大量气泡（CO₂），固体逐渐溶解',
    eq: 'Na₂CO₃ + 2HCl = 2NaCl + H₂O + CO₂↑'
  },
  {
    key: 'r3',
    label: '小苏打 + 盐酸',
    from: 'nahco3',
    to: 'hcl',
    products: ['nacl'],
    kind: '气体',
    phenomenon: '迅速产生大量气泡，反应速率比 Na₂CO₃ 与盐酸更快',
    eq: 'NaHCO₃ + HCl = NaCl + H₂O + CO₂↑'
  },
  {
    key: 'r4',
    label: '大理石 + 盐酸',
    from: 'caco3',
    to: 'hcl',
    products: [],
    kind: '气体',
    phenomenon: '固体逐渐溶解，产生气泡（实验室制 CO₂；不能用稀硫酸，因为生成微溶的 CaSO₄ 覆盖表面）',
    eq: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑'
  },
  {
    key: 'r5',
    label: '中和反应',
    from: 'caoh2',
    to: 'hcl',
    products: [],
    kind: '水',
    phenomenon: '无明显现象，放出热量；酸与碱生成盐和水',
    eq: 'Ca(OH)₂ + 2HCl = CaCl₂ + 2H₂O'
  }
]
const routeIdx = ref(0)
const activeRoute = computed(
  () => saltRoutes[Math.min(routeIdx.value, saltRoutes.length - 1)] ?? saltRoutes[0]
)
const nodeMap = computed(() => Object.fromEntries(saltNodes.map((n) => [n.key, n])))
const edgeGeom = computed(() =>
  saltRoutes.map((r) => {
    const a = nodeMap.value[r.from] ?? saltNodes[0]
    const b = nodeMap.value[r.to] ?? saltNodes[1]
    const mx = (a.x + b.x) / 2
    const my = (a.y + b.y) / 2
    return { key: r.key, d: `M ${a.x} ${a.y} L ${b.x} ${b.y}`, mx, my }
  })
)
const activeGeom = computed(() => edgeGeom.value[routeIdx.value] ?? edgeGeom.value[0])

function nodeClass(key: string) {
  const r = activeRoute.value
  if (!r) return ''
  if (r.from === key || r.to === key) return 'sn-node-on'
  if (r.products.includes(key)) return 'sn-node-prod'
  return ''
}

function pickRoute(i: number) {
  stopPlayback()
  routeIdx.value = Math.max(0, Math.min(saltRoutes.length - 1, i))
}

function focusNode(key: string) {
  const i =
    saltRoutes.findIndex((r) => r.from === key || r.to === key) >= 0
      ? saltRoutes.findIndex((r) => r.from === key || r.to === key)
      : saltRoutes.findIndex((r) => r.products.includes(key))
  if (i >= 0) pickRoute(i)
}

const bubbles = [
  { x: -14, y: 4, r: 4.5, delay: 0 },
  { x: 0, y: -2, r: 3.5, delay: 0.3 },
  { x: 12, y: 6, r: 5, delay: 0.6 },
  { x: 4, y: 12, r: 3, delay: 0.9 }
]
const precipDots = [
  { x: -14, y: 0, r: 3.5 },
  { x: -4, y: 6, r: 4.5 },
  { x: 8, y: 2, r: 3.5 },
  { x: 16, y: 8, r: 3 }
]

watch(
  () => step.value,
  (v) => {
    if (saltRoutes.length) routeIdx.value = v % saltRoutes.length
  }
)

/* ---------- 专属 2：复分解反应条件判定 ---------- */
type PairKind = '沉淀' | '气体' | '水' | '不反应'
type PcpColor = 'white' | 'blue' | 'brown' | 'none'
interface PairItem {
  key: string
  label: string
  reacts: boolean
  kind: PairKind
  product: string
  color: PcpColor
  phenomenon: string
  eq: string
  reason: string
}
const pairs: PairItem[] = [
  {
    key: 'p1',
    label: 'NaOH + HCl',
    reacts: true,
    kind: '水',
    product: 'H₂O',
    color: 'none',
    phenomenon: '无明显现象，放出热量（可借助酚酞或温度计判断反应发生）',
    eq: 'NaOH + HCl = NaCl + H₂O',
    reason: '酸与碱发生中和反应生成水，能发生复分解反应'
  },
  {
    key: 'p2',
    label: 'Na₂CO₃ + HCl',
    reacts: true,
    kind: '气体',
    product: 'CO₂',
    color: 'none',
    phenomenon: '产生大量气泡，气体能使澄清石灰水变浑浊',
    eq: 'Na₂CO₃ + 2HCl = 2NaCl + H₂O + CO₂↑',
    reason: '生成水，同时放出 CO₂ 气体，能发生复分解反应'
  },
  {
    key: 'p3',
    label: '(NH₄)₂SO₄ + Ca(OH)₂',
    reacts: true,
    kind: '气体',
    product: 'NH₃',
    color: 'none',
    phenomenon: '产生有刺激性气味的气体 NH₃（能使湿润的红色石蕊试纸变蓝）',
    eq: '(NH₄)₂SO₄ + Ca(OH)₂ = CaSO₄ + 2NH₃↑ + 2H₂O',
    reason: '铵态氮肥与碱性物质反应放出氨气，所以铵态氮肥不能与碱性物质混用'
  },
  {
    key: 'p4',
    label: 'Na₂CO₃ + Ca(OH)₂',
    reacts: true,
    kind: '沉淀',
    product: 'CaCO₃',
    color: 'white',
    phenomenon: '产生白色沉淀 CaCO₃',
    eq: 'Na₂CO₃ + Ca(OH)₂ = CaCO₃↓ + 2NaOH',
    reason: '生成难溶的 CaCO₃ 白色沉淀，能发生复分解反应'
  },
  {
    key: 'p5',
    label: 'CuSO₄ + NaOH',
    reacts: true,
    kind: '沉淀',
    product: 'Cu(OH)₂',
    color: 'blue',
    phenomenon: '产生蓝色絮状沉淀 Cu(OH)₂',
    eq: 'CuSO₄ + 2NaOH = Cu(OH)₂↓ + Na₂SO₄',
    reason: '生成难溶的 Cu(OH)₂ 蓝色沉淀，能发生复分解反应'
  },
  {
    key: 'p6',
    label: 'FeCl₃ + NaOH',
    reacts: true,
    kind: '沉淀',
    product: 'Fe(OH)₃',
    color: 'brown',
    phenomenon: '产生红褐色沉淀 Fe(OH)₃',
    eq: 'FeCl₃ + 3NaOH = Fe(OH)₃↓ + 3NaCl',
    reason: '生成难溶的 Fe(OH)₃ 红褐色沉淀，能发生复分解反应'
  },
  {
    key: 'p7',
    label: 'BaCl₂ + H₂SO₄',
    reacts: true,
    kind: '沉淀',
    product: 'BaSO₄',
    color: 'white',
    phenomenon: '产生白色沉淀 BaSO₄（不溶于稀硝酸）',
    eq: 'BaCl₂ + H₂SO₄ = BaSO₄↓ + 2HCl',
    reason: '生成难溶的 BaSO₄ 白色沉淀，能发生复分解反应'
  },
  {
    key: 'p8',
    label: 'AgNO₃ + HCl',
    reacts: true,
    kind: '沉淀',
    product: 'AgCl',
    color: 'white',
    phenomenon: '产生白色沉淀 AgCl（不溶于稀硝酸，可用于检验 Cl⁻）',
    eq: 'AgNO₃ + HCl = AgCl↓ + HNO₃',
    reason: '生成难溶的 AgCl 白色沉淀，能发生复分解反应'
  },
  {
    key: 'p9',
    label: 'NaCl + KNO₃',
    reacts: false,
    kind: '不反应',
    product: '',
    color: 'none',
    phenomenon: '无明显现象，溶液混合后无变化',
    eq: 'NaCl + KNO₃ → 不反应',
    reason: '交换成分后仍是可溶的 NaNO₃ 和 KCl，没有沉淀、气体或水生成'
  },
  {
    key: 'p10',
    label: 'CaCO₃ + NaOH',
    reacts: false,
    kind: '不反应',
    product: '',
    color: 'none',
    phenomenon: '无明显现象（CaCO₃ 难溶于水，混合后不反应）',
    eq: 'CaCO₃ + NaOH → 不反应',
    reason: '没有沉淀、气体或水生成；CaCO₃ 难溶于水，反应物条件也不满足'
  },
  {
    key: 'p11',
    label: 'KNO₃ + NaOH',
    reacts: false,
    kind: '不反应',
    product: '',
    color: 'none',
    phenomenon: '无明显现象，无变化',
    eq: 'KNO₃ + NaOH → 不反应',
    reason: '交换成分得到的 KOH、NaNO₃ 都可溶，没有沉淀、气体或水生成'
  }
]
const pairPick = ref('p1')
const curPair = computed(() => pairs.find((p) => p.key === pairPick.value) ?? pairs[0])
const pairVerdict = computed(() => (curPair.value.reacts ? '能反应 ✓' : '不反应 ✗'))
const pairProductText = computed(() => {
  const p = curPair.value
  if (!p.reacts) return '无沉淀、气体或水生成'
  if (p.kind === '沉淀') {
    const cname = p.color === 'blue' ? '蓝色' : p.color === 'brown' ? '红褐色' : '白色'
    return `生成沉淀 ${p.product}↓（${cname}）`
  }
  if (p.kind === '气体') return `生成气体 ${p.product}↑`
  return '生成水 H₂O（中和反应）'
})
const pcpClass = computed(() => {
  const p = curPair.value
  if (p.kind !== '沉淀') return ''
  return p.color === 'blue' ? 'sn-pcp-blue' : p.color === 'brown' ? 'sn-pcp-brown' : 'sn-pcp-white'
})
const pcpDots = [
  { x: 158, y: 196, r: 4 },
  { x: 172, y: 200, r: 5 },
  { x: 188, y: 196, r: 4 },
  { x: 202, y: 200, r: 3 }
]
const beakerBubbles = [
  { x: 164, y: 190, r: 5, delay: 0 },
  { x: 182, y: 184, r: 4, delay: 0.35 },
  { x: 198, y: 192, r: 6, delay: 0.7 }
]

/* ---------- 专属 3：粗盐提纯 溶解 → 过滤 → 蒸发 ---------- */
type PurifyKey = 'dissolve' | 'filter' | 'evaporate'
interface PurifyStep {
  key: PurifyKey
  label: string
  rod: string
  detail: string
}
const purifySteps: PurifyStep[] = [
  {
    key: 'dissolve',
    label: '① 溶解',
    rod: '玻璃棒：搅拌，加快粗盐溶解',
    detail: '将粗盐逐渐加入盛有适量水的烧杯中，边加边用玻璃棒搅拌，直到不再溶解为止（水不能一次加入过多）。'
  },
  {
    key: 'filter',
    label: '② 过滤',
    rod: '玻璃棒：引流，防止液体溅出',
    detail: '“一贴二低三靠”：滤纸紧贴漏斗内壁；滤纸边缘低于漏斗口、液面低于滤纸边缘；烧杯尖嘴紧靠玻璃棒、玻璃棒下端紧靠三层滤纸处、漏斗下端紧靠烧杯内壁。'
  },
  {
    key: 'evaporate',
    label: '③ 蒸发',
    rod: '玻璃棒：搅拌，防止局部温度过高造成液滴飞溅',
    detail: '把滤液倒入蒸发皿中加热，边加热边用玻璃棒搅拌；当蒸发皿中出现较多固体时停止加热，利用余热蒸干。'
  }
]
const purifyStage = ref<PurifyKey>('dissolve')
const curPurify = computed(() => purifySteps.find((s) => s.key === purifyStage.value) ?? purifySteps[0])
const crudeSalt = ref(5)
const refinedSalt = ref(4)
const refinedClamped = computed(() => {
  const c = Math.max(1, Number(crudeSalt.value) || 1)
  return Math.max(0, Math.min(c, Number(refinedSalt.value) || 0))
})
const yieldPct = computed(() => {
  const c = Math.max(1, Number(crudeSalt.value) || 1)
  return (refinedClamped.value / c) * 100
})

/* ---------- 步骤控制与整体重置 ---------- */
function setStep(i: number) {
  stopPlayback()
  step.value = Math.max(0, Math.min(Math.max(0, steps.value.length - 1), i))
  stepProgress.value = 0
}

function resetAll() {
  stopPlayback()
  sel.value = []
  checked.value = false
  caseIdx.value = 0
  step.value = 0
  stepProgress.value = 0
  routeIdx.value = 0
  pairPick.value = 'p1'
  purifyStage.value = 'dissolve'
  crudeSalt.value = 5
  refinedSalt.value = 4
}

function setTab(key: string) {
  activeKey.value = key
}

function initTab() {
  const list = tabs.value
  if (!list.length) {
    activeKey.value = ''
    return
  }
  if (!list.some((t) => t.key === activeKey.value)) activeKey.value = list[0].key
}

watch(
  () => [props.lessonId, tabs.value.length],
  () => {
    initTab()
    resetAll()
  },
  { immediate: true }
)

watch(activeKey, () => {
  resetAll()
})

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div class="player coach lesson-coach jc9d-coach salt-network-coach">
    <div class="head">
      <span class="title">{{ title || '常见的盐' }} · 中考常考题型精讲</span>
      <span class="sub">酸碱盐转化网络 → 复分解反应条件 → 粗盐提纯</span>
    </div>

    <div v-if="tabs.length" class="tabs">
      <button
        v-for="t in tabs"
        :key="t.key"
        type="button"
        :class="{ on: t.key === activeKey }"
        @click="setTab(t.key)"
      >
        {{ t.label }}
      </button>
    </div>

    <template v-if="active">
      <div class="qbox">
        <div class="qtitle"><b>{{ active.title }}</b> {{ active.quizTitle }}</div>
        <div class="picks opts">
          <button
            v-for="o in active.options"
            :key="o.key"
            type="button"
            :class="{ on: sel.includes(o.key) }"
            @click="pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button type="button" :disabled="!sel.length" @click="checked = true">提交答案</button>
          <span v-if="checked" class="verdict" :class="ok ? 'ok' : 'bad'">
            {{
              ok
                ? '回答正确：' + active.answer
                : '再想一想：' + (active.wrongTip || '对照教材知识再分析一次')
            }}
          </span>
        </div>
      </div>

      <!-- 专属 1：酸碱盐转化网络 -->
      <div class="sn-panel">
        <div class="sn-panel-head">
          <b>交互 1 · 酸碱盐转化网络</b>
          <span>点选节点或路线，高亮转化并显示现象与方程式；播放时随步骤自动切换</span>
        </div>
        <div class="lc-diagram-body" :class="{ playing }">
          <svg class="sn-svg" viewBox="0 0 640 304" role="img" aria-label="酸碱盐转化网络动态图">
            <rect x="0" y="0" width="640" height="304" class="sn-svg-bg" />
            <text x="14" y="20" class="sn-t-muted" font-size="11">
              点选节点或路线 → 高亮转化并显示方程式
            </text>

            <!-- 转化路线 -->
            <g v-for="(e, i) in edgeGeom" :key="'e-' + e.key">
              <path
                :id="'sn-edge-' + e.key"
                :d="e.d"
                fill="none"
                class="sn-edge"
                :class="{ 'sn-edge-on': i === routeIdx }"
              />
              <circle
                v-if="i === routeIdx"
                :cx="e.mx"
                :cy="e.my"
                r="5"
                class="sn-flow"
                :class="{ 'sn-flow-play': playing }"
              >
                <animateMotion v-if="playing" dur="1.6s" repeatCount="indefinite">
                  <mpath :href="'#sn-edge-' + e.key" />
                </animateMotion>
              </circle>
            </g>

            <!-- 当前路线的气泡 / 沉淀 / 水滴动画 -->
            <g v-if="activeRoute && activeGeom" :key="'fx-' + activeRoute.key" class="sn-fx">
              <template v-if="activeRoute.kind === '气体'">
                <circle
                  v-for="(b, bi) in bubbles"
                  :key="'b' + bi"
                  :cx="activeGeom.mx + b.x"
                  :cy="activeGeom.my + b.y"
                  :r="b.r"
                  class="sn-bubble"
                  :style="{ animationDelay: b.delay + 's' }"
                />
              </template>
              <template v-else-if="activeRoute.kind === '沉淀'">
                <circle
                  v-for="(d, di) in precipDots"
                  :key="'p' + di"
                  :cx="activeGeom.mx + d.x"
                  :cy="activeGeom.my + d.y"
                  :r="d.r"
                  class="sn-precip"
                  :style="{ animationDelay: di * 0.2 + 's' }"
                />
              </template>
              <template v-else>
                <circle :cx="activeGeom.mx" :cy="activeGeom.my" r="13" class="sn-drop-pulse" />
                <circle :cx="activeGeom.mx" :cy="activeGeom.my" r="6" class="sn-flow" />
              </template>
            </g>

            <!-- 物质节点 -->
            <g
              v-for="n in saltNodes"
              :key="n.key"
              class="sn-node"
              @click="focusNode(n.key)"
            >
              <rect
                :x="n.x - 60"
                :y="n.y - 22"
                width="120"
                height="44"
                rx="12"
                class="sn-node-box"
                :class="nodeClass(n.key)"
              />
              <text
                :x="n.x"
                :y="n.y - 3"
                text-anchor="middle"
                class="sn-node-name"
                :class="{ 'sn-node-name-on': nodeClass(n.key) !== '' }"
                font-size="14"
                font-weight="700"
              >
                {{ n.name }}
              </text>
              <text :x="n.x" :y="n.y + 13" text-anchor="middle" class="sn-t-muted" font-size="9.5">
                {{ n.sub }}
              </text>
            </g>

            <!-- 底部规律 -->
            <rect x="16" y="270" width="608" height="26" rx="8" class="sn-foot" />
            <text x="320" y="287" text-anchor="middle" class="sn-t-accent" font-size="11">
              复分解反应：AB + CD = AD + CB（交换成分，化合价不变；生成物中有沉淀、气体或水）
            </text>
          </svg>
        </div>
        <div class="picks sn-routes">
          <button
            v-for="(r, i) in saltRoutes"
            :key="r.key"
            type="button"
            :class="{ on: i === routeIdx }"
            @click="pickRoute(i)"
          >
            {{ i + 1 }}. {{ r.label }}（{{ r.kind }}）
          </button>
        </div>
        <div v-if="activeRoute" class="row readout">
          <b>{{ activeRoute.kind }}反应</b>
          <span>现象：{{ activeRoute.phenomenon }}</span>
        </div>
        <div v-if="activeRoute" class="formula">{{ activeRoute.eq }}</div>
      </div>

      <!-- 专属 2：复分解反应条件判定 -->
      <div class="sn-panel">
        <div class="sn-panel-head">
          <b>交互 2 · 复分解反应条件判定</b>
          <span>选择反应物组合，实时判断是否生成沉淀、气体或水</span>
        </div>
        <div class="picks sn-pairs">
          <button
            v-for="p in pairs"
            :key="p.key"
            type="button"
            :class="{ on: pairPick === p.key }"
            @click="pairPick = p.key"
          >
            {{ p.label }}
          </button>
        </div>
        <div class="lc-diagram-body">
          <svg class="sn-svg" viewBox="0 0 640 226" role="img" aria-label="复分解反应条件判定动态图">
            <rect x="0" y="0" width="640" height="226" class="sn-svg-bg" />

            <!-- 试管中的液体 -->
            <path d="M 140 34 L 140 184 Q 140 208 164 208 L 196 208 Q 220 208 220 184 L 220 34" class="sn-tube" />
            <rect
              x="145"
              y="112"
              width="70"
              height="88"
              rx="10"
              :class="curPair.reacts ? 'sn-liquid' : 'sn-liquid-off'"
            />

            <!-- 生成沉淀 -->
            <template v-if="curPair.kind === '沉淀'">
              <ellipse cx="180" cy="197" rx="33" ry="9" :class="pcpClass" />
              <circle
                v-for="(d, di) in pcpDots"
                :key="'pd' + di"
                :cx="d.x"
                :cy="d.y"
                :r="d.r"
                :class="pcpClass"
                class="sn-pcp-dot"
                :style="{ animationDelay: di * 0.18 + 's' }"
              />
            </template>

            <!-- 生成气体 -->
            <template v-else-if="curPair.kind === '气体'">
              <circle
                v-for="(b, bi) in beakerBubbles"
                :key="'bb' + bi"
                :cx="b.x"
                :cy="b.y"
                :r="b.r"
                class="sn-bubble sn-bubble-tube"
                :style="{ animationDelay: b.delay + 's' }"
              />
            </template>

            <!-- 生成水 -->
            <template v-else-if="curPair.kind === '水'">
              <path d="M 180 158 Q 198 182 180 196 Q 162 182 180 158 Z" class="sn-drop" />
              <circle cx="180" cy="184" r="20" class="sn-drop-ring" />
            </template>

            <!-- 不反应 -->
            <template v-else>
              <text x="180" y="160" text-anchor="middle" class="sn-t-muted" font-size="11.5">无明显现象</text>
            </template>

            <!-- 右侧判定结果 -->
            <text x="276" y="66" class="sn-verdict-text" :class="curPair.reacts ? 'sn-t-good' : 'sn-t-bad'" font-size="18" font-weight="700">
              {{ pairVerdict }}
            </text>
            <text x="276" y="98" class="sn-t-amber" font-size="13" font-weight="700">
              {{ pairProductText }}
            </text>
            <text x="276" y="128" class="sn-t-muted" font-size="11.5">
              判断依据：生成物中是否有 沉淀 ∨ 气体 ∨ 水
            </text>
            <text x="276" y="152" class="sn-t-muted" font-size="11.5">
              交换成分：AB + CD = AD + CB（化合价不变）
            </text>
            <text x="276" y="182" class="sn-t-accent" font-size="12">
              {{ curPair.label }} → {{ curPair.kind === '不反应' ? '不反应' : '能反应' }}
            </text>
          </svg>
        </div>
        <div class="row readout" :class="curPair.reacts ? 'ok' : 'bad'">
          <b>{{ curPair.reacts ? '生成' + curPair.kind + ' → 能反应' : '无沉淀、气体或水 → 不反应' }}</b>
          <span>现象：{{ curPair.phenomenon }}；依据：{{ curPair.reason }}</span>
        </div>
        <div class="formula">
          {{ curPair.eq }}
复分解反应发生条件：生成沉淀、气体或水（三者至少满足其一）。
        </div>
      </div>

      <!-- 专属 3：粗盐提纯 溶解 → 过滤 → 蒸发 -->
      <div class="sn-panel">
        <div class="sn-panel-head">
          <b>交互 3 · 粗盐提纯（溶解 → 过滤 → 蒸发）</b>
          <span>对比玻璃棒在三个步骤中的作用</span>
        </div>
        <div class="picks sn-purify">
          <button
            v-for="s in purifySteps"
            :key="s.key"
            type="button"
            :class="{ on: purifyStage === s.key }"
            @click="purifyStage = s.key"
          >
            {{ s.label }}
          </button>
        </div>
        <div class="lc-diagram-body">
          <svg class="sn-svg" viewBox="0 0 640 214" role="img" aria-label="粗盐提纯三步骤动态图">
            <rect x="0" y="0" width="640" height="214" class="sn-svg-bg" />

            <!-- ① 溶解 -->
            <g class="sn-stage" :class="{ 'sn-stage-on': purifyStage === 'dissolve' }">
              <path d="M 70 72 L 70 150 Q 70 162 82 162 L 138 162 Q 150 162 150 150 L 150 72" class="sn-glass" />
              <rect x="74" y="100" width="72" height="56" rx="6" class="sn-liquid" />
              <ellipse cx="110" cy="154" rx="26" ry="6" class="sn-salt" />
              <circle cx="98" cy="150" r="4" class="sn-salt" />
              <circle cx="116" cy="147" r="5" class="sn-salt" />
              <circle cx="128" cy="152" r="3.5" class="sn-salt" />
              <line x1="132" y1="46" x2="112" y2="140" class="sn-rod" />
              <path d="M 92 110 Q 100 104 108 110 T 124 110" class="sn-stir" />
              <text x="110" y="200" text-anchor="middle" class="sn-stage-label" font-size="12">① 溶解</text>
            </g>

            <text x="212" y="128" text-anchor="middle" class="sn-t-muted" font-size="18">→</text>

            <!-- ② 过滤 -->
            <g class="sn-stage" :class="{ 'sn-stage-on': purifyStage === 'filter' }">
              <line x1="270" y1="40" x2="300" y2="90" class="sn-rod" />
              <path d="M 288 86 L 352 86 L 328 118 L 328 142 L 312 142 L 312 118 Z" class="sn-glass" />
              <path d="M 293 89 L 347 89 L 322 116 L 318 116 Z" class="sn-filter" />
              <circle cx="320" cy="124" r="3.5" class="sn-drip" />
              <path d="M 290 150 L 290 174 Q 290 180 296 180 L 344 180 Q 350 180 350 174 L 350 150" class="sn-glass" />
              <rect x="294" y="164" width="52" height="14" rx="3" class="sn-liquid" />
              <text x="320" y="200" text-anchor="middle" class="sn-stage-label" font-size="12">② 过滤</text>
            </g>

            <text x="418" y="128" text-anchor="middle" class="sn-t-muted" font-size="18">→</text>

            <!-- ③ 蒸发 -->
            <g class="sn-stage" :class="{ 'sn-stage-on': purifyStage === 'evaporate' }">
              <line x1="566" y1="52" x2="530" y2="132" class="sn-rod" />
              <path d="M 470 120 Q 482 158 530 158 Q 578 158 590 120 Z" class="sn-glass" />
              <path d="M 482 128 Q 494 150 530 150 Q 566 150 578 128 Z" class="sn-liquid" />
              <path d="M 506 110 Q 500 98 508 88" class="sn-steam" />
              <path d="M 530 112 Q 524 98 532 86" class="sn-steam" />
              <path d="M 554 110 Q 548 98 556 88" class="sn-steam" />
              <circle cx="510" cy="140" r="3" class="sn-bubble-tube" />
              <circle cx="530" cy="136" r="4" class="sn-bubble-tube" />
              <circle cx="550" cy="141" r="3" class="sn-bubble-tube" />
              <text x="530" y="200" text-anchor="middle" class="sn-stage-label" font-size="12">③ 蒸发</text>
            </g>
          </svg>
        </div>
        <div class="row readout">
          <b>{{ curPurify.label }} · {{ curPurify.rod }}</b>
          <span>{{ curPurify.detail }}</span>
        </div>
        <div class="sliders sn-sliders">
          <label>
            <span>粗盐质量 = {{ crudeSalt }} g</span>
            <input v-model.number="crudeSalt" type="range" min="2" max="10" step="1" aria-label="粗盐质量" />
          </label>
          <label>
            <span>精盐质量 = {{ refinedSalt }} g</span>
            <input v-model.number="refinedSalt" type="range" min="1" max="10" step="0.5" aria-label="精盐质量" />
          </label>
        </div>
        <div class="row readout">
          <b>产率读数</b>
          <span>
            精盐产率 = 精盐质量 ÷ 粗盐质量 × 100% = {{ refinedClamped }} ÷ {{ crudeSalt }} × 100% =
            {{ yieldPct.toFixed(1) }}%（精盐仍含可溶性杂质，属于混合物）
          </span>
        </div>
        <div class="formula">
          粗盐提纯只除去难溶性杂质（泥沙），所得精盐仍含可溶性杂质，属于混合物；过滤时“一贴二低三靠”，蒸发时出现较多固体即停止加热。
        </div>
      </div>

      <!-- 数据案例切换 -->
      <div v-if="active.cases?.length" class="picks cc-cases">
        <button
          v-for="(c, i) in active.cases"
          :key="c.label"
          type="button"
          :class="{ on: caseIdx === i }"
          @click="caseIdx = i"
        >
          {{ c.label }}
        </button>
      </div>
      <div v-if="activeCase" class="row cc-case-detail">
        <b>情境</b>
        <span>
          {{ activeCase.detail }}
          <template v-if="activeCase.note"> {{ activeCase.note }}</template>
        </span>
      </div>
      <div v-if="activeCase?.formula || active.formula" class="formula">
        {{ activeCase?.formula || active.formula }}
      </div>

      <div v-if="active.diagram?.length" class="lc-diagram">
        <div class="lc-diagram-body" :class="{ playing }">
          <CoachFigure :lines="active.diagram" :step="step" :playing="playing" />
        </div>
      </div>

      <div class="steps">
        <div
          v-for="(s, i) in steps"
          :key="i"
          class="step"
          :class="{ active: i === step, done: i < step }"
          @click="setStep(i)"
        >
          {{ s }}
        </div>
      </div>

      <div class="picks sn-controls">
        <button type="button" :class="{ on: playing }" @click="togglePlay">
          {{ playing ? '⏸ 暂停' : '▶ 播放' }}
        </button>
        <button type="button" @click="resetAll">↺ 重置</button>
        <button type="button" :disabled="step === 0" @click="setStep(step - 1)">上一步</button>
        <button type="button" :disabled="step >= steps.length - 1" @click="setStep(step + 1)">
          下一步
        </button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="lc-step-readout">
          {{ playing ? '播放中' : '已暂停' }} · {{ stepLabel }} · {{ progressPct.toFixed(0) }}% ·
          {{ activeRoute?.label }}
        </span>
      </div>
      <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="checked ? (ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>{{ active.answerText }}</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>{{ active.analysis }}</span>
      </div>
      <div class="row method readout">
        <b>方法提炼</b>
        <span>{{ active.method }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: var(--jc9d-panel);
  border: 1px solid var(--jc9d-border);
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
  color: var(--jc9d-text);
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
  color: var(--jc9d-accent);
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: var(--jc9d-muted);
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  color: var(--jc9d-muted);
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: var(--jc9d-panel-on);
  border-color: var(--jc9d-blue);
  color: var(--jc9d-on-text);
  font-weight: 700;
}
.tabs button:hover {
  border-color: var(--jc9d-blue);
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: var(--jc9d-text);
  margin-bottom: 8px;
}
.qtitle b {
  color: var(--jc9d-accent);
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13px;
  color: var(--jc9d-amber-text);
  line-height: 1.7;
  white-space: pre-line;
  padding: 8px 10px;
  border: 1px solid var(--jc9d-border);
  border-radius: 10px;
  background: var(--jc9d-bg);
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 8px;
}
.picks button {
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  color: var(--jc9d-muted);
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.picks button:hover,
.picks button.on {
  border-color: var(--jc9d-blue);
  color: var(--jc9d-on-text);
  background: var(--jc9d-panel-on);
  font-weight: 700;
}
.picks button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.picks.opts button {
  border-radius: 10px;
  text-align: left;
  line-height: 1.6;
  padding: 6px 12px;
  font-weight: 400;
}
.picks.opts button b {
  color: var(--jc9d-accent);
  margin-right: 4px;
}
.verdict {
  font-size: 12px;
  color: var(--jc9d-muted);
  line-height: 1.6;
}
.verdict.ok {
  color: var(--jc9d-green-text);
}
.verdict.bad {
  color: var(--jc9d-red-text);
}
.cc-case-detail {
  margin-top: 8px;
}
.lc-diagram {
  margin-top: 10px;
}
.lc-diagram-body {
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  border-radius: 12px;
  overflow: hidden;
}
.lc-diagram-body svg {
  width: 100%;
  height: auto;
  display: block;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 7px 10px;
  border: 1px solid var(--jc9d-border);
  border-radius: 10px;
  background: var(--jc9d-bg);
  font-size: 12.5px;
  color: var(--jc9d-text);
  line-height: 1.65;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.step.active {
  border-color: var(--jc9d-amber);
  background: var(--jc9d-panel-on);
  color: var(--jc9d-amber-text);
}
.step.done {
  opacity: 0.78;
}
.sn-controls {
  margin-top: 10px;
}
.lc-step-readout {
  font-size: 12px;
  color: var(--jc9d-muted);
  padding: 4px 10px;
  border: 1px solid var(--jc9d-border);
  border-radius: 999px;
  background: var(--jc9d-bg);
}
.lc-progress {
  height: 6px;
  border-radius: 999px;
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  margin-top: 8px;
  overflow: hidden;
}
.lc-progress i {
  display: block;
  height: 100%;
  background: var(--jc9d-blue);
  transition: width 0.08s linear;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid var(--jc9d-amber);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--jc9d-amber-text);
  letter-spacing: 0.5px;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  border-radius: 10px;
  font-size: 12.5px;
  color: var(--jc9d-text);
  line-height: 1.7;
}
.row b {
  color: var(--jc9d-accent);
  flex-shrink: 0;
}
.row.ok {
  border-color: var(--jc9d-good);
  color: var(--jc9d-green-text);
}
.row.bad {
  border-color: var(--jc9d-bad);
  color: var(--jc9d-red-text);
}
.row.method {
  color: var(--jc9d-on-text);
}
.readout {
  font-size: 12.5px;
}

/* ---------- 专属交互面板 ---------- */
.sn-panel {
  margin-top: 10px;
  padding: 10px 12px;
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  border-radius: 12px;
}
.sn-panel-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}
.sn-panel-head b {
  font-size: 13px;
  color: var(--jc9d-accent);
}
.sn-panel-head span {
  font-size: 11.5px;
  color: var(--jc9d-muted);
  line-height: 1.6;
}
.sn-svg {
  width: 100%;
  height: auto;
  display: block;
}
.sn-svg text {
  font-family: system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', sans-serif;
  fill: var(--jc9d-text);
}
.sn-svg-bg {
  fill: var(--jc9d-bg);
}
.sn-t-muted {
  fill: var(--jc9d-muted);
}
.sn-t-accent {
  fill: var(--jc9d-accent);
}
.sn-t-amber {
  fill: var(--jc9d-amber-text);
}
.sn-t-good {
  fill: var(--jc9d-good);
}
.sn-t-bad {
  fill: var(--jc9d-bad);
}
.sn-sliders {
  margin-top: 8px;
}
.sn-sliders label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--jc9d-text);
  min-width: 220px;
}
.sn-sliders input[type='range'] {
  width: 100%;
  accent-color: var(--jc9d-accent);
}

/* 转化网络 */
.sn-node {
  cursor: pointer;
}
.sn-edge {
  stroke: var(--jc9d-border);
  stroke-width: 2;
  stroke-dasharray: 5 4;
  transition: stroke 0.2s;
}
.sn-edge-on {
  stroke: var(--jc9d-amber);
  stroke-width: 3;
  animation: sn-flow-dash 1.2s linear infinite;
}
.sn-flow {
  fill: var(--jc9d-amber);
}
.sn-flow-play {
  filter: drop-shadow(0 0 4px var(--jc9d-amber));
}
.sn-node-box {
  fill: var(--jc9d-panel);
  stroke: var(--jc9d-blue);
  stroke-width: 1.6;
  transition: stroke 0.2s, fill 0.2s;
}
.sn-node-on {
  fill: var(--jc9d-panel-on);
  stroke: var(--jc9d-amber);
  stroke-width: 2.8;
}
.sn-node-prod {
  fill: var(--jc9d-panel-on);
  stroke: var(--jc9d-good);
  stroke-width: 2.4;
  stroke-dasharray: 5 3;
}
.sn-node-name {
  fill: var(--jc9d-text);
}
.sn-node-name-on {
  fill: var(--jc9d-amber-text);
}
.sn-foot {
  fill: var(--jc9d-panel);
  stroke: var(--jc9d-border);
  stroke-width: 1;
}
.sn-bubble {
  fill: var(--jc9d-accent);
  fill-opacity: 0.35;
  stroke: var(--jc9d-accent);
  stroke-width: 1;
  transform-box: fill-box;
  transform-origin: center;
  animation: sn-rise 1.5s ease-in infinite;
}
.sn-bubble-tube {
  fill: var(--jc9d-accent);
  fill-opacity: 0.5;
  stroke: var(--jc9d-accent);
  stroke-width: 1.2;
  transform-box: fill-box;
  transform-origin: center;
  animation: sn-rise 1.5s ease-in infinite;
}
.sn-precip {
  fill: var(--jc9d-muted);
  fill-opacity: 0.7;
  transform-box: fill-box;
  transform-origin: center;
  animation: sn-settle 1.6s ease-in-out infinite;
}
.sn-drop-pulse {
  fill: var(--jc9d-accent);
  fill-opacity: 0.18;
  stroke: var(--jc9d-accent);
  stroke-width: 1.2;
  transform-box: fill-box;
  transform-origin: center;
  animation: sn-pulse 1.4s ease-in-out infinite;
}

/* 复分解判定 */
.sn-tube {
  fill: none;
  stroke: var(--jc9d-border);
  stroke-width: 2.4;
  stroke-linecap: round;
}
.sn-liquid {
  fill: var(--jc9d-blue);
  fill-opacity: 0.22;
  stroke: var(--jc9d-blue);
  stroke-width: 1.2;
}
.sn-liquid-off {
  fill: none;
  stroke: var(--jc9d-muted);
  stroke-width: 1.2;
  stroke-dasharray: 4 3;
}
.sn-pcp-white {
  fill: var(--jc9d-text);
  fill-opacity: 0.85;
  stroke: var(--jc9d-muted);
  stroke-width: 1;
}
.sn-pcp-blue {
  fill: var(--jc9d-accent);
  stroke: var(--jc9d-accent);
  stroke-width: 1;
}
.sn-pcp-brown {
  fill: var(--jc9d-amber);
  stroke: var(--jc9d-amber);
  stroke-width: 1;
}
.sn-pcp-dot {
  animation: sn-pulse 1.6s ease-in-out infinite;
}
.sn-drop {
  fill: var(--jc9d-accent);
  fill-opacity: 0.5;
  stroke: var(--jc9d-accent);
  stroke-width: 1.4;
}
.sn-drop-ring {
  fill: none;
  stroke: var(--jc9d-accent);
  stroke-width: 1.4;
  stroke-dasharray: 4 3;
  transform-box: fill-box;
  transform-origin: center;
  animation: sn-pulse 1.4s ease-in-out infinite;
}

/* 粗盐提纯 */
.sn-stage {
  opacity: 0.45;
  transition: opacity 0.2s;
}
.sn-stage-on {
  opacity: 1;
}
.sn-glass {
  fill: none;
  stroke: var(--jc9d-muted);
  stroke-width: 2;
  transition: stroke 0.2s;
}
.sn-stage-on .sn-glass {
  stroke: var(--jc9d-amber);
  stroke-width: 2.6;
}
.sn-filter {
  fill: var(--jc9d-panel);
  stroke: var(--jc9d-muted);
  stroke-width: 1.2;
}
.sn-rod {
  stroke: var(--jc9d-amber-text);
  stroke-width: 3.2;
  stroke-linecap: round;
}
.sn-stage-label {
  fill: var(--jc9d-muted);
  font-weight: 700;
}
.sn-stage-on .sn-stage-label {
  fill: var(--jc9d-amber-text);
}
.sn-salt {
  fill: var(--jc9d-text);
  fill-opacity: 0.75;
  stroke: var(--jc9d-muted);
  stroke-width: 0.8;
}
.sn-stir {
  fill: none;
  stroke: var(--jc9d-accent);
  stroke-width: 1.4;
  stroke-dasharray: 4 3;
  opacity: 0.5;
}
.sn-stage-on .sn-stir {
  opacity: 1;
  animation: sn-flow-dash 1.2s linear infinite;
}
.sn-drip {
  fill: var(--jc9d-accent);
  opacity: 0.4;
}
.sn-stage-on .sn-drip {
  animation: sn-rise 1.1s linear infinite;
}
.sn-steam {
  fill: none;
  stroke: var(--jc9d-muted);
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.4;
}
.sn-stage-on .sn-steam {
  stroke: var(--jc9d-accent);
  opacity: 0.9;
  animation: sn-pulse 1.6s ease-in-out infinite;
}
.sn-stage-on .sn-bubble-tube {
  animation: sn-rise 1.5s ease-in infinite;
}

@keyframes sn-flow-dash {
  to {
    stroke-dashoffset: -18;
  }
}
@keyframes sn-rise {
  0% {
    transform: translateY(8px);
    opacity: 0.25;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateY(-16px);
    opacity: 0.1;
  }
}
@keyframes sn-settle {
  0% {
    transform: translateY(-6px);
    opacity: 0.3;
  }
  60% {
    transform: translateY(5px);
    opacity: 1;
  }
  100% {
    transform: translateY(9px);
    opacity: 0.4;
  }
}
@keyframes sn-pulse {
  0%,
  100% {
    opacity: 0.35;
    transform: scale(0.88);
  }
  50% {
    opacity: 1;
    transform: scale(1.06);
  }
}
@media (prefers-reduced-motion: reduce) {
  .sn-edge-on,
  .sn-bubble,
  .sn-bubble-tube,
  .sn-precip,
  .sn-drop-pulse,
  .sn-drop-ring,
  .sn-pcp-dot,
  .sn-stir,
  .sn-drip,
  .sn-steam {
    animation: none;
  }
}
</style>
