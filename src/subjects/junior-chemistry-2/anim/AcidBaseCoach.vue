<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import CoachFigure from './CoachFigure.vue'
import { coachTabs } from './coachData'

const props = defineProps<{ lessonId?: string; title?: string }>()

const tabs = computed(() => coachTabs[props.lessonId || 'jc9d-acid-base'] ?? [])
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

/* ---------- 专属 1：pH 轴与指示剂变色 ---------- */
interface Liquid {
  name: string
  ph: number
}
const liquids: Liquid[] = [
  { name: '稀盐酸', ph: 1 },
  { name: '白醋', ph: 3 },
  { name: '酸雨', ph: 5 },
  { name: '蒸馏水', ph: 7 },
  { name: '肥皂水', ph: 10 },
  { name: '石灰水', ph: 12 },
  { name: 'NaOH 溶液', ph: 13 }
]
const ph = ref(7)
const phClamped = computed(() => Math.max(0, Math.min(14, Math.round(Number(ph.value) || 0))))
const phKind = computed<'acid' | 'neutral' | 'base'>(() =>
  phClamped.value < 7 ? 'acid' : phClamped.value === 7 ? 'neutral' : 'base'
)
const phKindText = computed(() => (phKind.value === 'acid' ? '酸性' : phKind.value === 'neutral' ? '中性' : '碱性'))
const phWord = computed(() => (phKind.value === 'acid' ? '酸' : phKind.value === 'neutral' ? '中' : '碱'))
const isAcidRain = computed(() => phClamped.value < 5.6)
const litmusShort = computed(() => (phKind.value === 'acid' ? '变红' : phKind.value === 'neutral' ? '仍为紫色' : '变蓝'))
const litmusLong = computed(() =>
  phKind.value === 'acid'
    ? '紫色石蕊试液变红'
    : phKind.value === 'neutral'
      ? '紫色石蕊试液仍为紫色（不变色）'
      : '紫色石蕊试液变蓝'
)
const phthOn = computed(() => phKind.value === 'base')
const phthLong = computed(() => (phthOn.value ? '无色酚酞试液变红' : '无色酚酞试液不变色（仍无色）'))

/* pH 轴几何（viewBox 640 × 250） */
const AXIS_X0 = 46
const AXIS_W = 548
const AXIS_Y = 72
const AXIS_H = 26
const SEG_W = AXIS_W / 14
const phX = computed(() => AXIS_X0 + (phClamped.value / 14) * AXIS_W)
const rainX = 46 + (5.6 / 14) * 548
const phSegments = computed(() =>
  Array.from({ length: 14 }, (_, i) => ({
    i,
    x: AXIS_X0 + i * SEG_W,
    cls: i < 7 ? 'ab-seg-acid' : 'ab-seg-base'
  }))
)
const neutralBandX = AXIS_X0 + 7 * SEG_W - SEG_W / 2
const phTicks = computed(() =>
  Array.from({ length: 15 }, (_, i) => ({ i, x: AXIS_X0 + i * SEG_W }))
)

/* ---------- 专属 2：酸／碱通性网络 ---------- */
type NetMode = 'acid' | 'base'
interface PropRoute {
  key: string
  name: string
  point: string
  phenomenon: string
  eq: string
}
const acidRoutes: PropRoute[] = [
  {
    key: 'ind',
    name: '指示剂',
    point: '紫色石蕊试液、无色酚酞试液',
    phenomenon: '紫色石蕊变红，无色酚酞不变色',
    eq: '酸溶液 pH < 7：H⁺ 使紫色石蕊变红（指示剂变色，无新物质生成）'
  },
  {
    key: 'metal',
    name: '活泼金属',
    point: 'Zn + 稀盐酸（或稀硫酸）',
    phenomenon: '锌逐渐溶解，表面产生大量气泡（H₂）；铁生成浅绿色 FeCl₂ 溶液',
    eq: 'Zn + 2HCl = ZnCl₂ + H₂↑；Fe + 2HCl = FeCl₂ + H₂↑'
  },
  {
    key: 'oxide',
    name: '金属氧化物',
    point: 'Fe₂O₃ + 稀盐酸',
    phenomenon: '红棕色氧化铁逐渐溶解，溶液由无色变为黄色',
    eq: 'Fe₂O₃ + 6HCl = 2FeCl₃ + 3H₂O'
  },
  {
    key: 'base',
    name: '碱',
    point: 'NaOH 溶液 + 稀盐酸',
    phenomenon: '无明显现象（放出热量），需借助酚酞或温度计判断',
    eq: 'HCl + NaOH = NaCl + H₂O（中和反应：H⁺ + OH⁻ = H₂O）'
  },
  {
    key: 'salt',
    name: '某些盐',
    point: 'CaCO₃（大理石）+ 稀盐酸',
    phenomenon: '固体逐渐溶解，产生大量气泡（CO₂），能使澄清石灰水变浑浊',
    eq: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑'
  }
]
const baseRoutes: PropRoute[] = [
  {
    key: 'ind',
    name: '指示剂',
    point: '紫色石蕊试液、无色酚酞试液',
    phenomenon: '紫色石蕊变蓝，无色酚酞变红',
    eq: '碱溶液 pH > 7：OH⁻ 使紫色石蕊变蓝、无色酚酞变红'
  },
  {
    key: 'nonmetal',
    name: '非金属氧化物',
    point: 'CO₂ 通入 NaOH 溶液（或石灰水）',
    phenomenon: 'NaOH 溶液无明显现象；石灰水变浑浊（生成白色 CaCO₃ 沉淀）',
    eq: '2NaOH + CO₂ = Na₂CO₃ + H₂O；Ca(OH)₂ + CO₂ = CaCO₃↓ + H₂O'
  },
  {
    key: 'acid',
    name: '酸',
    point: 'NaOH 溶液 + 稀盐酸',
    phenomenon: '无明显现象（放出热量），恰好中和后溶液呈中性',
    eq: 'HCl + NaOH = NaCl + H₂O（中和反应：H⁺ + OH⁻ = H₂O）'
  },
  {
    key: 'salt',
    name: '某些盐',
    point: 'CuSO₄ 溶液 + NaOH 溶液',
    phenomenon: '产生蓝色絮状沉淀 Cu(OH)₂；若为 FeCl₃ 则生成红褐色沉淀',
    eq: '2NaOH + CuSO₄ = Cu(OH)₂↓ + Na₂SO₄；3NaOH + FeCl₃ = Fe(OH)₃↓ + 3NaCl'
  }
]
const netMode = ref<NetMode>('acid')
const netRoutes = computed(() => (netMode.value === 'acid' ? acidRoutes : baseRoutes))
const netCenter = computed(() =>
  netMode.value === 'acid'
    ? { title: '酸的通性', sub: 'H⁺', tip: '5 条通性' }
    : { title: '碱的通性', sub: 'OH⁻', tip: '4 条通性' }
)
const routeIdx = ref(0)
const activeRoute = computed(
  () => netRoutes.value[Math.min(routeIdx.value, netRoutes.value.length - 1)] ?? netRoutes.value[0]
)

/* 网络节点坐标（viewBox 640 × 300） */
const NET_CX = 320
const NET_CY = 140
const NET_RX = 232
const NET_RY = 96
const netNodes = computed(() => {
  const list = netRoutes.value
  const n = Math.max(1, list.length)
  const start = n === 5 ? -90 : n === 4 ? -45 : -90
  return list.map((r, i) => {
    const rad = ((start + (360 / n) * i) * Math.PI) / 180
    return {
      ...r,
      i,
      x: NET_CX + NET_RX * Math.cos(rad),
      y: NET_CY + NET_RY * Math.sin(rad),
      d: `M ${NET_CX} ${NET_CY} L ${(NET_CX + NET_RX * Math.cos(rad)).toFixed(1)} ${(NET_CY + NET_RY * Math.sin(rad)).toFixed(1)}`
    }
  })
})

function setNetMode(mode: NetMode) {
  if (netMode.value === mode) return
  stopPlayback()
  netMode.value = mode
  routeIdx.value = 0
  stepProgress.value = 0
}

function pickRoute(i: number) {
  stopPlayback()
  routeIdx.value = Math.max(0, Math.min(netRoutes.value.length - 1, i))
}

watch(
  () => step.value,
  (v) => {
    const len = netRoutes.value.length
    if (len) routeIdx.value = v % len
  }
)

/* ---------- 专属 3：浓硫酸稀释安全 + 中和反应计算 ---------- */
type CalcMode = 'dilute' | 'calc'
const calcMode = ref<CalcMode>('dilute')
type DiluteKey = 'acid-to-water' | 'water-to-acid'
const dilutePick = ref<DiluteKey>('acid-to-water')
const diluteCases: Array<{
  key: DiluteKey
  label: string
  ok: boolean
  detail: string
  result: string
}> = [
  {
    key: 'acid-to-water',
    label: '酸入水（正确操作）',
    ok: true,
    detail: '把浓硫酸沿器壁缓慢倒入水中，并用玻璃棒不断搅拌，及时扩散热量。',
    result: '安全：水在上层吸收热量，不会造成液滴飞溅。'
  },
  {
    key: 'water-to-acid',
    label: '水入酸（错误操作）',
    ok: false,
    detail: '把水直接倒入浓硫酸中：水的密度小，浮在浓硫酸上层，局部剧烈放热使水立刻沸腾。',
    result: '危险：酸液飞溅伤人，绝不能这样操作。'
  }
]
const curDilute = computed(() => diluteCases.find((c) => c.key === dilutePick.value) ?? diluteCases[0])

const naohMass = ref(40)
const naohPct = ref(10)
const HCL_PCT = 7.3
const mNaoh = computed(() => (naohMass.value * naohPct.value) / 100)
const mHcl = computed(() => (mNaoh.value * 36.5) / 40)
const mHclSol = computed(() => (mHcl.value / HCL_PCT) * 100)
const mNacl = computed(() => (mNaoh.value * 58.5) / 40)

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
  ph.value = 7
  netMode.value = 'acid'
  routeIdx.value = 0
  calcMode.value = 'dilute'
  dilutePick.value = 'acid-to-water'
  naohMass.value = 40
  naohPct.value = 10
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
  <div class="player coach lesson-coach jc9d-coach acid-base-coach">
    <div class="head">
      <span class="title">{{ title || '常见的酸和碱' }} · 中考常考题型精讲</span>
      <span class="sub">pH 与指示剂 → 酸的通性 → 碱的通性 → 中和反应与计算</span>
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

      <!-- 专属 1：pH 轴 + 石蕊／酚酞变色 + 酸雨判定 -->
      <div class="ab-panel">
        <div class="ab-panel-head">
          <b>交互 1 · pH 轴与指示剂变色</b>
          <span>拖动滑块或点选待测液，试纸只能读整数，且不能先用水湿润</span>
        </div>
        <div class="picks ab-liquids">
          <button
            v-for="l in liquids"
            :key="l.name"
            type="button"
            :class="{ on: phClamped === l.ph }"
            @click="ph = l.ph"
          >
            {{ l.name }} pH {{ l.ph }}
          </button>
        </div>
        <div class="lc-diagram-body">
          <svg class="ab-svg" viewBox="0 0 640 250" role="img" aria-label="pH 轴与指示剂变色动态图">
            <rect x="0" y="0" width="640" height="250" class="ab-svg-bg" />
            <text x="20" y="22" class="ab-svg-title" font-size="12" font-weight="700">
              pH 轴（0 ~ 14）：酸性 pH&lt;7 · 中性 pH=7 · 碱性 pH&gt;7
            </text>

            <!-- 三区文字 -->
            <text x="183" y="56" text-anchor="middle" class="ab-t-acid" font-size="11" font-weight="700">酸性 pH&lt;7</text>
            <text x="320" y="56" text-anchor="middle" class="ab-t-neutral" font-size="11" font-weight="700">中性 pH=7</text>
            <text x="459" y="56" text-anchor="middle" class="ab-t-base" font-size="11" font-weight="700">碱性 pH&gt;7</text>

            <!-- 14 段色条 -->
            <g v-for="s in phSegments" :key="s.i">
              <rect
                :x="s.x"
                :y="AXIS_Y"
                :width="SEG_W + 0.4"
                :height="AXIS_H"
                :class="s.cls"
                :data-ph="s.i"
              />
            </g>
            <!-- 中性带：以 pH=7 刻度为中心 -->
            <rect
              :x="neutralBandX"
              :y="AXIS_Y"
              :width="SEG_W"
              :height="AXIS_H"
              class="ab-seg-neutral"
              data-ph="7"
            />
            <rect :x="AXIS_X0" :y="AXIS_Y" :width="AXIS_W" :height="AXIS_H" rx="6" class="ab-axis-frame" />

            <!-- 刻度与数字 -->
            <g v-for="t in phTicks" :key="t.i">
              <line :x1="t.x" :y1="AXIS_Y + AXIS_H" :x2="t.x" :y2="AXIS_Y + AXIS_H + 6" class="ab-tick" />
              <text :x="t.x" :y="AXIS_Y + AXIS_H + 18" text-anchor="middle" class="ab-t-muted" font-size="9.5">
                {{ t.i }}
              </text>
            </g>

            <!-- 酸雨界线 pH 5.6 -->
            <line :x1="rainX" y1="60" :x2="rainX" :y2="AXIS_Y + AXIS_H + 4" class="ab-rain-line" />
            <text :x="rainX" y="232" text-anchor="middle" class="ab-t-rain" font-size="10">
              酸雨界线 pH 5.6
            </text>

            <!-- 当前 pH 游标 -->
            <polygon
              :points="`${phX - 8},${AXIS_Y - 8} ${phX + 8},${AXIS_Y - 8} ${phX},${AXIS_Y}`"
              class="ab-marker"
            />
            <circle :cx="phX" :cy="AXIS_Y + AXIS_H / 2" r="9" class="ab-marker-ring" />
            <circle :cx="phX" :cy="AXIS_Y + AXIS_H / 2" r="5" class="ab-marker-dot" />
            <text :x="phX" y="36" text-anchor="middle" class="ab-t-amber" font-size="13" font-weight="700">
              pH = {{ phClamped }}
            </text>

            <!-- 指示剂卡片 -->
            <rect x="46" y="164" width="258" height="62" rx="10" class="ab-ind-card" />
            <circle
              cx="76"
              cy="195"
              r="13"
              :class="
                phKind === 'acid'
                  ? 'ab-lit-acid'
                  : phKind === 'neutral'
                    ? 'ab-lit-neutral'
                    : 'ab-lit-base'
              "
            />
            <text x="100" y="190" class="ab-t-muted" font-size="11">紫色石蕊试液</text>
            <text
              x="100"
              y="210"
              :class="
                phKind === 'acid' ? 'ab-t-acid' : phKind === 'neutral' ? 'ab-t-muted' : 'ab-t-base'
              "
              font-size="12.5"
              font-weight="700"
            >
              {{ litmusShort }}
            </text>

            <rect x="332" y="164" width="262" height="62" rx="10" class="ab-ind-card" />
            <circle cx="362" cy="195" r="13" :class="phthOn ? 'ab-phth-on' : 'ab-phth-off'" />
            <text x="386" y="190" class="ab-t-muted" font-size="11">无色酚酞试液</text>
            <text
              x="386"
              y="210"
              :class="phthOn ? 'ab-t-acid' : 'ab-t-muted'"
              font-size="12.5"
              font-weight="700"
            >
              {{ phthOn ? '变红' : '不变色' }}
            </text>
          </svg>
        </div>
        <div class="sliders ab-sliders">
          <label>
            <span>溶液 pH = {{ phClamped }}（整数，{{ phKindText }}）</span>
            <input v-model.number="ph" type="range" min="0" max="14" step="1" aria-label="溶液 pH" />
          </label>
        </div>
        <div class="row readout">
          <b>实时读数</b>
          <span>
            pH = {{ phClamped }} → 溶液显{{ phWord }}性；{{ litmusLong }}；{{ phthLong }}；酸雨判定：{{
              isAcidRain ? 'pH < 5.6，属于酸雨' : 'pH ≥ 5.6，不属于酸雨'
            }}
          </span>
        </div>
        <div class="formula">
          pH 试纸的使用：用玻璃棒蘸取待测液滴在试纸上，与标准比色卡对照；试纸不能先用水湿润（会稀释溶液使结果不准），读数只能取整数。
        </div>
      </div>

      <!-- 专属 2：酸／碱通性反应网络 -->
      <div class="ab-panel">
        <div class="ab-panel-head">
          <b>交互 2 · 酸的通性 / 碱的通性网络</b>
          <span>切换酸或碱，高亮当前通性路线并显示现象与方程式</span>
        </div>
        <div class="picks ab-net-modes">
          <button type="button" :class="{ on: netMode === 'acid' }" @click="setNetMode('acid')">
            酸的通性（5 条）
          </button>
          <button type="button" :class="{ on: netMode === 'base' }" @click="setNetMode('base')">
            碱的通性（4 条）
          </button>
        </div>
        <div class="lc-diagram-body" :class="{ playing }">
          <svg class="ab-svg" viewBox="0 0 640 300" role="img" aria-label="酸碱通性反应网络动态图">
            <rect x="0" y="0" width="640" height="300" class="ab-svg-bg" />

            <!-- 连线 -->
            <g v-for="n in netNodes" :key="'e-' + n.key">
              <path
                :id="'ab-net-' + netMode + '-' + n.key"
                :d="n.d"
                fill="none"
                class="ab-edge"
                :class="{ 'ab-edge-on': n.i === routeIdx }"
              />
              <circle
                v-if="n.i === routeIdx"
                :cx="(NET_CX + n.x) / 2"
                :cy="(NET_CY + n.y) / 2"
                r="4.5"
                class="ab-flow"
                :class="{ 'ab-flow-play': playing }"
              >
                <animateMotion v-if="playing" dur="1.6s" repeatCount="indefinite">
                  <mpath :href="'#ab-net-' + netMode + '-' + n.key" />
                </animateMotion>
              </circle>
            </g>

            <!-- 中心节点 -->
            <g class="ab-net-center">
              <rect :x="NET_CX - 66" :y="NET_CY - 27" width="132" height="54" rx="14" class="ab-center-box" />
              <text :x="NET_CX" :y="NET_CY - 3" text-anchor="middle" class="ab-svg-title" font-size="15" font-weight="700">
                {{ netCenter.title }}
              </text>
              <text :x="NET_CX" :y="NET_CY + 17" text-anchor="middle" class="ab-t-amber" font-size="12">
                {{ netCenter.sub }} · {{ netCenter.tip }}
              </text>
            </g>

            <!-- 通性节点 -->
            <g
              v-for="n in netNodes"
              :key="'n-' + n.key"
              class="ab-node"
              @click="pickRoute(n.i)"
            >
              <rect
                :x="n.x - 59"
                :y="n.y - 21"
                width="118"
                height="42"
                rx="11"
                class="ab-node-box"
                :class="{ 'ab-node-on': n.i === routeIdx }"
              />
              <text
                :x="n.x"
                :y="n.y + 4"
                text-anchor="middle"
                class="ab-node-text"
                :class="{ 'ab-node-text-on': n.i === routeIdx }"
                font-size="12.5"
                font-weight="700"
              >
                {{ n.i + 1 }}. {{ n.name }}
              </text>
            </g>

            <!-- 中和反应本质 -->
            <rect x="16" y="266" width="608" height="26" rx="8" class="ab-net-foot" />
            <text x="320" y="283" text-anchor="middle" class="ab-t-accent" font-size="11">
              中和反应本质：H⁺ + OH⁻ = H₂O（酸 + 碱 → 盐 + 水）
            </text>
          </svg>
        </div>
        <div class="picks ab-routes">
          <button
            v-for="(r, i) in netRoutes"
            :key="r.key"
            type="button"
            :class="{ on: i === routeIdx }"
            @click="pickRoute(i)"
          >
            {{ i + 1 }}. {{ r.name }}
          </button>
        </div>
        <div v-if="activeRoute" class="row readout">
          <b>{{ activeRoute.name }}（{{ activeRoute.point }}）</b>
          <span>现象：{{ activeRoute.phenomenon }}</span>
        </div>
        <div v-if="activeRoute" class="formula">{{ activeRoute.eq }}</div>
      </div>

      <!-- 专属 3：浓硫酸稀释安全 / 中和反应溶质质量分数计算 -->
      <div class="ab-panel">
        <div class="ab-panel-head">
          <b>交互 3 · 浓硫酸稀释安全与中和反应计算</b>
          <span>浓硫酸稀释：酸入水，沿器壁缓慢倒入并搅拌</span>
        </div>
        <div class="picks ab-calc-modes">
          <button type="button" :class="{ on: calcMode === 'dilute' }" @click="calcMode = 'dilute'">
            浓硫酸稀释对比
          </button>
          <button type="button" :class="{ on: calcMode === 'calc' }" @click="calcMode = 'calc'">
            中和反应计算（滑块）
          </button>
        </div>

        <template v-if="calcMode === 'dilute'">
          <div class="picks ab-dilute">
            <button
              v-for="d in diluteCases"
              :key="d.key"
              type="button"
              :class="{ on: dilutePick === d.key }"
              @click="dilutePick = d.key"
            >
              {{ d.label }}
            </button>
          </div>
          <div class="row readout" :class="curDilute.ok ? 'ok' : 'bad'">
            <b>{{ curDilute.ok ? '正确 ✓' : '错误 ✗' }}</b>
            <span>{{ curDilute.detail }} {{ curDilute.result }}</span>
          </div>
          <div class="formula">
            稀释浓硫酸：酸入水，沿器壁缓慢倒入并不断搅拌；切不可将水倒入浓硫酸中，也不要把水直接倒进酸里。
          </div>
        </template>

        <template v-else>
          <div class="sliders ab-sliders">
            <label>
              <span>NaOH 溶液质量 = {{ naohMass }} g</span>
              <input v-model.number="naohMass" type="range" min="20" max="100" step="10" aria-label="NaOH 溶液质量" />
            </label>
            <label>
              <span>NaOH 溶质质量分数 = {{ naohPct }}%</span>
              <input v-model.number="naohPct" type="range" min="4" max="20" step="4" aria-label="NaOH 溶质质量分数" />
            </label>
          </div>
          <div class="row readout">
            <b>联动读数</b>
            <span>
              NaOH 溶质 = {{ naohMass }} × {{ naohPct }}% = {{ mNaoh.toFixed(1) }} g；恰好完全反应需 HCl
              {{ mHcl.toFixed(2) }} g，即 7.3% 稀盐酸 {{ mHclSol.toFixed(1) }} g；生成 NaCl
              {{ mNacl.toFixed(2) }} g
            </span>
          </div>
          <div class="formula">
            NaOH + HCl = NaCl + H₂O（相对质量比 40 : 36.5 : 58.5）；恰好完全反应时溶液中的溶质只有 NaCl。
          </div>
        </template>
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

      <div class="picks ab-controls">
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
          {{ netCenter.title }} · {{ activeRoute?.name }}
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
.acid-base-coach {
  --ab-acid: var(--jc9d-red);
  --ab-neutral: var(--jc9d-good);
  --ab-base: var(--jc9d-blue);
}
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
.ab-controls {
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
.ab-panel {
  margin-top: 10px;
  padding: 10px 12px;
  background: var(--jc9d-bg);
  border: 1px solid var(--jc9d-border);
  border-radius: 12px;
}
.ab-panel-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}
.ab-panel-head b {
  font-size: 13px;
  color: var(--jc9d-accent);
}
.ab-panel-head span {
  font-size: 11.5px;
  color: var(--jc9d-muted);
  line-height: 1.6;
}
.ab-svg {
  width: 100%;
  height: auto;
  display: block;
}
.ab-svg text {
  font-family: system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', sans-serif;
  fill: var(--jc9d-text);
}
.ab-svg-bg {
  fill: var(--jc9d-bg);
}
.ab-svg-title {
  fill: var(--jc9d-accent);
}
.ab-t-muted {
  fill: var(--jc9d-muted);
}
.ab-t-accent {
  fill: var(--jc9d-accent);
}
.ab-t-amber {
  fill: var(--jc9d-amber-text);
}
.ab-t-acid,
.ab-t-rain {
  fill: var(--jc9d-red);
}
.ab-t-neutral {
  fill: var(--jc9d-green-text);
}
.ab-t-base {
  fill: var(--jc9d-accent);
}
.ab-sliders {
  margin-top: 8px;
}
.ab-sliders label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--jc9d-text);
  min-width: 220px;
}
.ab-sliders input[type='range'] {
  width: 100%;
  accent-color: var(--jc9d-accent);
}

/* pH 轴 */
.ab-seg-acid {
  fill: var(--jc9d-red);
  fill-opacity: 0.55;
}
.ab-seg-neutral {
  fill: var(--jc9d-good);
  fill-opacity: 0.85;
}
.ab-seg-base {
  fill: var(--jc9d-blue);
  fill-opacity: 0.65;
}
.ab-axis-frame {
  fill: none;
  stroke: var(--jc9d-border);
  stroke-width: 1.5;
}
.ab-tick {
  stroke: var(--jc9d-muted);
  stroke-width: 1;
}
.ab-rain-line {
  stroke: var(--jc9d-amber-text);
  stroke-width: 1.4;
  stroke-dasharray: 4 3;
}
.ab-marker {
  fill: var(--jc9d-amber);
}
.ab-marker-ring {
  fill: none;
  stroke: var(--jc9d-amber);
  stroke-width: 2;
  opacity: 0.75;
}
.ab-marker-dot {
  fill: var(--jc9d-amber);
  transition: cx 0.18s ease, cy 0.18s ease;
}
.ab-ind-card {
  fill: var(--jc9d-panel);
  stroke: var(--jc9d-border);
  stroke-width: 1.2;
}
.ab-lit-acid {
  fill: var(--jc9d-red);
  stroke: var(--jc9d-red);
}
.ab-lit-neutral {
  fill: var(--jc9d-panel-alt);
  stroke: var(--jc9d-accent);
  stroke-width: 1.6;
}
.ab-lit-base {
  fill: var(--jc9d-blue);
  stroke: var(--jc9d-blue);
}
.ab-phth-off {
  fill: var(--jc9d-bg);
  stroke: var(--jc9d-muted);
  stroke-width: 1.6;
  stroke-dasharray: 3 2;
}
.ab-phth-on {
  fill: var(--jc9d-red);
  stroke: var(--jc9d-red);
}

/* 通性网络 */
.ab-node {
  cursor: pointer;
}
.ab-edge {
  stroke: var(--jc9d-border);
  stroke-width: 2;
  stroke-dasharray: 5 4;
  transition: stroke 0.2s;
}
.ab-edge-on {
  stroke: var(--jc9d-amber);
  stroke-width: 3;
  animation: ab-flow 1.2s linear infinite;
}
.ab-flow {
  fill: var(--jc9d-amber);
}
.ab-flow-play {
  filter: drop-shadow(0 0 4px var(--jc9d-amber));
}
.ab-center-box {
  fill: var(--jc9d-panel-on);
  stroke: var(--jc9d-amber);
  stroke-width: 2;
}
.ab-node-box {
  fill: var(--jc9d-panel);
  stroke: var(--jc9d-blue);
  stroke-width: 1.6;
  transition: stroke 0.2s, fill 0.2s;
}
.ab-node-on {
  fill: var(--jc9d-panel-on);
  stroke: var(--jc9d-amber);
  stroke-width: 2.6;
}
.ab-node-text {
  fill: var(--jc9d-text);
}
.ab-node-text-on {
  fill: var(--jc9d-amber-text);
}
.ab-net-foot {
  fill: var(--jc9d-panel);
  stroke: var(--jc9d-border);
  stroke-width: 1;
}
@keyframes ab-flow {
  to {
    stroke-dashoffset: -18;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ab-edge-on {
    animation: none;
  }
}
</style>
