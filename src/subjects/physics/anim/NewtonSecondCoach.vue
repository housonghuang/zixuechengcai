<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'motion' | 'fa' | 'instant' | 'models'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'motion')
const { speed: playbackSpeed } = usePlaybackSpeed()

/* ================= 例 1：力和运动的关系 ================= */
interface OptionItem {
  key: string
  text: string
}
const motionOptions: OptionItem[] = [
  { key: 'A', text: '物体所受合外力越大，速度越大' },
  { key: 'B', text: '物体所受合外力方向与速度方向同向时，物体做加速运动' },
  { key: 'C', text: '物体所受合外力为零时，速度一定为零' },
  { key: 'D', text: '物体做曲线运动时，所受合外力一定不为零' }
]
const motionSel = ref<string[]>([])
const motionChecked = ref(false)
const motionOk = computed(() => [...motionSel.value].sort().join('') === 'BD')
function toggleMotion(key: string) {
  const i = motionSel.value.indexOf(key)
  if (i >= 0) motionSel.value.splice(i, 1)
  else motionSel.value.push(key)
  motionChecked.value = false
}

type DirMode = 'same' | 'opp' | 'zero'
const dirMode = ref<DirMode>('same')
const demoM = ref(2)
const demoF = ref(4)
const demoV0 = ref(4)
const demoTime = ref(0)
const demoPlaying = ref(false)
let demoRaf = 0
let demoLast = 0
const TRACK = 12

const demoA = computed(() => (dirMode.value === 'zero' ? 0 : demoF.value / demoM.value))
const demoEffF = computed(() => (dirMode.value === 'zero' ? 0 : demoF.value))
const demoV = computed(() =>
  dirMode.value === 'opp'
    ? Math.max(0, demoV0.value - demoA.value * demoTime.value)
    : demoV0.value + demoA.value * demoTime.value
)
const demoX = computed(() => {
  const t = demoTime.value
  if (dirMode.value === 'opp') {
    const ts = demoA.value > 0 ? Math.min(t, demoV0.value / demoA.value) : t
    return Math.max(0, demoV0.value * ts - 0.5 * demoA.value * ts * ts)
  }
  return Math.min(TRACK, demoV0.value * t + 0.5 * demoA.value * t * t)
})
const demoCycle = computed(() => {
  if (dirMode.value === 'opp') {
    return demoA.value > 0 ? demoV0.value / demoA.value : TRACK / demoV0.value
  }
  if (demoA.value <= 0) return TRACK / demoV0.value
  const v0 = demoV0.value
  return (-v0 + Math.sqrt(v0 * v0 + 2 * demoA.value * TRACK)) / demoA.value
})
const demoPx = computed(() => 64 + (demoX.value / TRACK) * 436)
const demoVLen = computed(() => Math.max(16, Math.min(112, demoV.value * 11)))
const demoFLen = computed(() => Math.max(16, Math.min(112, demoEffF.value * 11)))
const demoArrowDir = computed(() => (dirMode.value === 'opp' ? -1 : 1))
const demoForceX1 = computed(() => demoPx.value + 34)
const demoForceX2 = computed(() => demoForceX1.value + demoArrowDir.value * demoFLen.value)
const demoConclusion = computed(() => {
  if (dirMode.value === 'zero') return 'F合 = 0 → a = 0，速度保持不变，物体做匀速直线运动'
  if (dirMode.value === 'same') return 'F合 与 v 同向 → a 与 v 同向，物体做加速直线运动'
  return 'F合 与 v 反向 → a 与 v 反向，物体做减速直线运动（速度减为 0 后若合力仍反向，将反向加速）'
})

function stopDemo() {
  demoPlaying.value = false
  if (demoRaf) cancelAnimationFrame(demoRaf)
  demoRaf = 0
  demoLast = 0
}
function demoReset() {
  stopDemo()
  demoTime.value = 0
}
function demoStep(now: number) {
  if (!demoPlaying.value) return
  if (!demoLast) demoLast = now
  const dt = Math.min(0.05, (now - demoLast) / 1000)
  demoLast = now
  demoTime.value += scalePlaybackDelta(dt, playbackSpeed.value)
  if (demoTime.value >= demoCycle.value) demoTime.value = 0
  demoRaf = requestAnimationFrame(demoStep)
}
function demoToggle() {
  if (demoPlaying.value) {
    stopDemo()
    return
  }
  if (demoCycle.value <= 0) return
  demoPlaying.value = true
  demoLast = 0
  demoRaf = requestAnimationFrame(demoStep)
}
function setDir(mode: DirMode) {
  dirMode.value = mode
  demoTime.value = 0
}
watch([demoM, demoF, demoV0], () => {
  demoTime.value = 0
})

/* ================= 例 2：2023 全国甲卷 F-a 图像 ================= */
const faOptions: OptionItem[] = [
  { key: 'A', text: 'm甲 < m乙' },
  { key: 'B', text: 'm甲 > m乙' },
  { key: 'C', text: 'μ甲 < μ乙' },
  { key: 'D', text: 'μ甲 > μ乙' }
]
const faSel = ref<string[]>([])
const faChecked = ref(false)
const faOk = computed(() => [...faSel.value].sort().join('') === 'BC')
function toggleFa(key: string) {
  const i = faSel.value.indexOf(key)
  if (i >= 0) faSel.value.splice(i, 1)
  else faSel.value.push(key)
  faChecked.value = false
}

const FA_MAX_A = 6
const FA_MAX_F = 18
const FA_MA = 2
const FA_MB = 1
const FA_B0 = 5
const GX0 = 78
const GY0 = 294
const GW = 480
const GH = 232
const ax = (a: number) => GX0 + (a / FA_MAX_A) * GW
const fy = (f: number) => GY0 - (f / FA_MAX_F) * GH
const faP = { x: ax(0), y: fy(FA_B0) }
const faEndA = { x: ax(FA_MAX_A), y: fy(FA_B0 + FA_MA * FA_MAX_A) }
const faEndB = { x: ax(FA_MAX_A), y: fy(FA_B0 + FA_MB * FA_MAX_A) }
const faProgress = ref(1)
let faRaf = 0
let faElapsed = 0
let faLast = 0
function lerp(p: { x: number; y: number }, q: { x: number; y: number }, k: number) {
  return { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k }
}
const faStrokeA = computed(() => lerp(faP, faEndA, faProgress.value))
const faStrokeB = computed(() => lerp(faP, faEndB, faProgress.value))
function playFa() {
  if (faRaf) cancelAnimationFrame(faRaf)
  faRaf = 0
  faProgress.value = 0
  faElapsed = 0
  faLast = 0
  const dur = 900
  const step = (now: number) => {
    if (!faLast) faLast = now
    faElapsed += scalePlaybackDelta(Math.min(60, now - faLast), playbackSpeed.value)
    faLast = now
    const k = Math.min(1, faElapsed / dur)
    faProgress.value = 1 - Math.pow(1 - k, 3)
    if (k < 1) faRaf = requestAnimationFrame(step)
    else faRaf = 0
  }
  faRaf = requestAnimationFrame(step)
}
const showSlope = ref(false)
const showIntercept = ref(false)
const probeA = ref(3)
const probeFa = computed(() => FA_B0 + FA_MA * probeA.value)
const probeFb = computed(() => FA_B0 + FA_MB * probeA.value)
const faTicksA = [1, 2, 3, 4, 5, 6]
const faTicksF = [5, 10, 15]
const faLinesReady = computed(() => faProgress.value > 0.95)
const faSteps = [
  '① 受力分析：水平方向受拉力 F 和滑动摩擦力 f = μmg，竖直方向重力与支持力平衡。',
  '② 由牛顿第二定律：F − μmg = ma。',
  '③ 整理成图像对应的函数关系：F = ma + μmg。',
  '④ 对照 F-a 图像：斜率 k = m，纵截距 b = μmg。甲图线更陡 ⇒ m甲 > m乙，所以 B 正确、A 错误。',
  '⑤ 两图线纵截距相同 ⇒ μ甲m甲g = μ乙m乙g；又 m甲 > m乙，所以 μ甲 < μ乙，C 正确、D 错误。答案：BC。'
]
const faStep = ref(0)

/* ================= 例 3：2024 湖南卷 剪断细线瞬间 ================= */
const instantOptions: OptionItem[] = [
  { key: 'A', text: 'g，1.5g' },
  { key: 'B', text: '2g，1.5g' },
  { key: 'C', text: '2g，0.5g' },
  { key: 'D', text: 'g，0.5g' }
]
const instantSel = ref('')
const instantChecked = ref(false)
const instantOk = computed(() => instantSel.value === 'A')
function pickInstant(key: string) {
  instantSel.value = key
  instantChecked.value = false
}
const cut = ref(false)
const showInstantForce = ref(false)
const instantStep = ref(0)
const instantSteps = [
  '① 剪断前，对 B、C、D 整体分析：弹簧 A-B 的拉力 F_AB = (3m + 2m + m)g = 6mg。',
  '② 对小球 D 分析：弹簧 C-D 的拉力 F_CD = mg；对 C、D 整体可知细线 B-C 的拉力 T = (2m + m)g = 3mg。',
  '③ 剪断瞬间：细线 B-C 的拉力立即突变为 0；弹簧形变来不及改变，F_AB = 6mg、F_CD = mg 保持不变。',
  '④ 对 B：F_AB − 3mg = 3m·a_B ⇒ 3m·a_B = 3mg ⇒ a_B = g，方向竖直向上。',
  '⑤ 对 C：F_CD + 2mg = 2m·a_C ⇒ 2m·a_C = 3mg ⇒ a_C = 1.5g，方向竖直向下。故选 A。'
]
function doCut() {
  cut.value = true
  if (instantStep.value < 2) instantStep.value = 2
}
function resetCut() {
  cut.value = false
}
function springPath(x: number, y1: number, y2: number, width = 12, coils = 5) {
  const pts: string[] = [`M ${x} ${y1}`]
  const total = coils * 2
  const seg = (y2 - y1) / total
  for (let i = 0; i < total; i++) {
    const yy = y1 + seg * (i + 1)
    const xx = i === total - 1 ? x : x + (i % 2 === 0 ? width : -width)
    pts.push(`L ${xx.toFixed(1)} ${yy.toFixed(1)}`)
  }
  return pts.join(' ')
}
const instantSpringAB = springPath(320, 117, 161, 12, 4)
const instantSpringCD = springPath(320, 271, 329, 12, 4)

/* ================= 例 4：轻绳与轻弹簧模型对比 ================= */
const modelsCut = ref(false)
const showModelForce = ref(false)
const modelSpring = springPath(470, 101, 147, 10, 4)

function stopAll() {
  stopDemo()
  if (faRaf) {
    cancelAnimationFrame(faRaf)
    faRaf = 0
  }
}

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => {
  if (tab.value === 'motion') return narrationAudio('newton-second', 'motion', 4)
  if (tab.value === 'fa') return narrationAudio('newton-second', 'fa', 5)
  if (tab.value === 'instant') return narrationAudio('newton-second', 'instant', 5)
  return narrationAudio('newton-second', 'models', 5)
})
function onNarrationStart() {
  if (tab.value === 'motion') {
    dirMode.value = 'zero'
    demoReset()
    if (!demoPlaying.value) demoToggle()
  } else if (tab.value === 'fa') {
    showSlope.value = false
    showIntercept.value = false
    faStep.value = 0
    playFa()
  } else if (tab.value === 'instant') {
    showInstantForce.value = true
    cut.value = false
    instantStep.value = 0
  } else {
    showModelForce.value = true
    modelsCut.value = false
  }
}
function onNarrationStep(step: number) {
  if (tab.value === 'motion') {
    const modes: DirMode[] = ['zero', 'same', 'opp', 'opp']
    dirMode.value = modes[step] ?? 'same'
    demoTime.value = 0
    if (!demoPlaying.value) demoToggle()
  } else if (tab.value === 'fa') {
    faStep.value = Math.min(step, faSteps.length - 1)
    showSlope.value = step >= 3
    showIntercept.value = step >= 4
  } else if (tab.value === 'instant') {
    const s = Math.min(step, instantSteps.length - 1)
    instantStep.value = s
    showInstantForce.value = true
    cut.value = s >= 2
  } else {
    showModelForce.value = true
    modelsCut.value = step >= 1
  }
}
function onNarrationEnd() {
  if (tab.value === 'motion') stopDemo()
}
function onNarrationPause() {
  if (tab.value === 'motion') stopDemo()
}
function onNarrationResume() {
  if (tab.value === 'motion' && !demoPlaying.value) demoToggle()
}
watch(tab, (t) => {
  if (t !== 'motion') stopDemo()
  if (t === 'fa') playFa()
})
onMounted(() => {
  if (tab.value === 'fa') playFa()
})
onBeforeUnmount(() => {
  stopAll()
})
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">牛顿第二定律 · 例题精讲</span>
      <span class="sub">图像、受力分析与动画演示，逐步拆解典型例题</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'motion' }" @click="tab = 'motion'">例 1 · 力与运动</button>
      <button :class="{ on: tab === 'fa' }" @click="tab = 'fa'">例 2 · F-a 图像</button>
      <button :class="{ on: tab === 'instant' }" @click="tab = 'instant'">例 3 · 剪线瞬时</button>
      <button :class="{ on: tab === 'models' }" @click="tab = 'models'">例 4 · 模型对比</button>
    </div>

    <NarrationButton
      :srcs="narrationSrcs"
      @start="onNarrationStart"
      @step="onNarrationStep"
      @end="onNarrationEnd"
      @stop="onNarrationEnd"
      @pause="onNarrationPause"
      @resume="onNarrationResume"
    />

    <!-- ============ 例 1 ============ -->
    <template v-if="tab === 'motion'">
      <div class="qbox">
        <div class="qtitle">例 1（多选）关于力和运动的关系，下列说法正确的是（　）</div>
        <div class="picks opts">
          <button
            v-for="o in motionOptions"
            :key="o.key"
            :class="{ on: motionSel.includes(o.key) }"
            @click="toggleMotion(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!motionSel.length" @click="motionChecked = true">提交答案</button>
        </div>
        <div v-if="motionChecked" class="row" :class="motionOk ? 'ok' : 'bad'">
          <b>{{ motionOk ? '回答正确！答案 BD' : '再想一想（提示：力与速度没有因果关系）' }}</b>
          <span>
            A 错：合外力越大，加速度越大，但速度不一定越大；B 对：F合 与 v 同向时加速；C 错：F合 = 0 时物体静止或做匀速直线运动，速度不一定为零；D 对：曲线运动的速度方向时刻改变，合外力一定不为零且与速度不共线。
          </span>
        </div>
      </div>

      <div class="formula">方向实验室：F合 的方向与 v 的方向决定物体加速还是减速</div>
      <div class="picks">
        <button :class="{ on: dirMode === 'same' }" @click="setDir('same')">F合 与 v 同向</button>
        <button :class="{ on: dirMode === 'opp' }" @click="setDir('opp')">F合 与 v 反向</button>
        <button :class="{ on: dirMode === 'zero' }" @click="setDir('zero')">F合 = 0</button>
      </div>
      <svg viewBox="0 0 640 224" role="img" aria-label="力和运动方向演示">
        <defs>
          <marker id="ns-arrow-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
          <marker id="ns-arrow-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
        </defs>
        <line x1="48" y1="164" x2="590" y2="164" stroke="#475569" stroke-width="4" />
        <text x="50" y="190" font-size="11" fill="#94a3b8">光滑水平面（示意）</text>
        <g :transform="`translate(${demoPx - 32}, 0)`">
          <rect x="0" y="112" width="64" height="48" rx="9" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
          <text x="32" y="141" text-anchor="middle" font-size="12" fill="#ffffff">物块</text>
        </g>
        <!-- 速度箭头 -->
        <line
          :x1="demoPx"
          y1="86"
          :x2="demoPx + demoVLen"
          y2="86"
          stroke="#38bdf8"
          stroke-width="4"
          marker-end="url(#ns-arrow-v)"
        />
        <text :x="demoPx + demoVLen / 2" y="74" text-anchor="middle" font-size="12" fill="#7dd3fc">
          v = {{ demoV.toFixed(1) }} m/s
        </text>
        <!-- 合力箭头 -->
        <template v-if="dirMode !== 'zero'">
          <line
            :x1="demoForceX1"
            y1="48"
            :x2="demoForceX2"
            y2="48"
            stroke="#fbbf24"
            stroke-width="4"
            marker-end="url(#ns-arrow-f)"
          />
          <text
            :x="(demoForceX1 + demoForceX2) / 2"
            y="36"
            text-anchor="middle"
            font-size="12"
            fill="#fbbf24"
          >
            F合 = {{ demoEffF }} N
          </text>
        </template>
        <text v-else :x="demoPx" y="44" text-anchor="middle" font-size="12" fill="#fbbf24">F合 = 0</text>
        <text x="320" y="214" text-anchor="middle" font-size="13" fill="#86efac">
          {{ demoConclusion }}
        </text>
      </svg>
      <div class="readout">
        <span>m = {{ demoM }} kg</span>
        <span>F合 = {{ demoEffF }} N</span>
        <span>a = F合 / m = {{ demoA.toFixed(2) }} m/s²</span>
        <span>v = {{ demoV.toFixed(1) }} m/s</span>
      </div>
      <div class="sliders">
        <label><span>质量 m = {{ demoM }} kg</span><input v-model.number="demoM" type="range" min="1" max="4" step="1" /></label>
        <label><span>合外力大小 F = {{ demoF }} N</span><input v-model.number="demoF" type="range" min="1" max="8" step="1" /></label>
        <label><span>初速度 v₀ = {{ demoV0 }} m/s</span><input v-model.number="demoV0" type="range" min="2" max="8" step="1" /></label>
      </div>
      <div class="picks">
        <button @click="demoToggle">{{ demoPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="demoReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>BD</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>合外力越大，加速度越大，但速度不一定越大，A 错；合外力与速度同向时物体加速，B 对；合外力为零时物体静止或做匀速直线运动，速度不一定为零，C 错；曲线运动的速度方向时刻改变，合外力一定不为零且与速度不共线，D 对。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>速度与加速度没有必然联系：速度很大时加速度可以为零；速度为零时加速度可以不为零（如竖直上抛到达最高点）。力与速度无因果关系，力是产生加速度的原因。</span>
      </div>
    </template>

    <!-- ============ 例 2 ============ -->
    <template v-else-if="tab === 'fa'">
      <div class="qbox">
        <div class="qtitle">
          例 2（2023 全国甲卷·多选）用水平拉力使质量分别为 m甲、m乙 的甲、乙两物体在水平桌面上由静止开始沿直线运动，两物体与桌面间的动摩擦因数分别为 μ甲 和 μ乙。甲、乙两物体运动后，所受拉力 F 与其加速度 a 的关系图线如图所示。由图可知（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in faOptions"
            :key="o.key"
            :class="{ on: faSel.includes(o.key) }"
            @click="toggleFa(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!faSel.length" @click="faChecked = true">提交答案</button>
        </div>
        <div v-if="faChecked" class="row" :class="faOk ? 'ok' : 'bad'">
          <b>{{ faOk ? '回答正确！答案 BC' : '再想一想：先列出 F 与 a 的关系式' }}</b>
          <span>由 F − μmg = ma 得 F = ma + μmg，斜率是质量 m，纵截距是 μmg。</span>
        </div>
      </div>

      <div class="formula">F − μmg = ma　⇒　F = ma + μmg</div>
      <svg viewBox="0 0 640 352" role="img" aria-label="F-a 图像">
        <defs>
          <marker id="ns-arrow-fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
        </defs>
        <line :x1="GX0" :y1="GY0" :x2="GX0 + GW + 22" :y2="GY0" stroke="#94a3b8" stroke-width="2" marker-end="url(#ns-arrow-fa)" />
        <line :x1="GX0" :y1="GY0" :x2="GX0" y2="44" stroke="#94a3b8" stroke-width="2" marker-end="url(#ns-arrow-fa)" />
        <text :x="GX0 + GW + 26" :y="GY0 + 5" font-size="12" fill="#94a3b8">a/(m·s⁻²)</text>
        <text :x="GX0 - 8" y="40" font-size="12" fill="#94a3b8" text-anchor="end">F/N</text>
        <text :x="GX0 - 10" :y="GY0 + 16" font-size="12" fill="#94a3b8">O</text>

        <g v-for="a in faTicksA" :key="'ta' + a">
          <line :x1="ax(a)" :y1="GY0" :x2="ax(a)" :y2="GY0 + 5" stroke="#64748b" />
          <text :x="ax(a)" :y="GY0 + 18" text-anchor="middle" font-size="11" fill="#64748b">{{ a }}</text>
        </g>
        <g v-for="f in faTicksF" :key="'tf' + f">
          <line :x1="GX0 - 5" :y1="fy(f)" :x2="GX0" :y2="fy(f)" stroke="#64748b" />
          <text :x="GX0 - 9" :y="fy(f) + 4" text-anchor="end" font-size="11" fill="#64748b">{{ f }}</text>
        </g>

        <!-- 纵截距辅助线 -->
        <template v-if="showIntercept && faLinesReady">
          <circle :cx="faP.x" :cy="faP.y" r="5" fill="#f59e0b" />
          <line :x1="faP.x" :y1="faP.y" :x2="ax(1.5)" :y2="faP.y" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5 4" />
          <text :x="ax(0.25)" :y="faP.y + 30" font-size="12" fill="#fbbf24">纵截距 b = μmg（两线相同）</text>
        </template>

        <!-- 两条图线 -->
        <line :x1="faP.x" :y1="faP.y" :x2="faStrokeA.x" :y2="faStrokeA.y" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round" />
        <line :x1="faP.x" :y1="faP.y" :x2="faStrokeB.x" :y2="faStrokeB.y" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
        <template v-if="faLinesReady">
          <text :x="faEndA.x - 16" :y="faEndA.y - 10" font-size="14" font-weight="700" fill="#93c5fd">甲</text>
          <text :x="faEndB.x - 16" :y="faEndB.y + 20" font-size="14" font-weight="700" fill="#fbbf24">乙</text>
        </template>

        <!-- 斜率三角形 -->
        <template v-if="showSlope && faLinesReady">
          <polyline
            :points="`${ax(2)},${fy(FA_B0 + FA_MA * 2)} ${ax(4)},${fy(FA_B0 + FA_MA * 2)} ${ax(4)},${fy(FA_B0 + FA_MA * 4)}`"
            fill="none"
            stroke="#34d399"
            stroke-width="2"
            stroke-dasharray="5 4"
          />
        </template>

        <!-- 探针：同一加速度下比较拉力 -->
        <template v-if="faLinesReady">
          <line :x1="ax(probeA)" :y1="GY0" :x2="ax(probeA)" :y2="fy(probeFa)" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" />
          <circle :cx="ax(probeA)" :cy="fy(probeFa)" r="4.5" fill="#60a5fa" />
          <circle :cx="ax(probeA)" :cy="fy(probeFb)" r="4.5" fill="#fbbf24" />
        </template>
      </svg>

      <div class="readout">
        <span>示意图取值：m甲 = 2 kg，m乙 = 1 kg，共同纵截距 b = 5 N</span>
        <span>a = {{ probeA }} m/s² 时：F甲 = {{ probeFa }} N，F乙 = {{ probeFb }} N</span>
        <span v-if="showSlope">斜率 = ΔF/Δa = 4 N ÷ 2 m/s² = 2 kg = m甲</span>
        <span v-if="showSlope">乙图线较缓 ⇒ 斜率较小 ⇒ m乙 < m甲</span>
        <span v-if="showIntercept">纵截距 b = 5 N = μ甲m甲g = μ乙m乙g</span>
      </div>
      <div class="picks">
        <button :class="{ on: showSlope }" @click="showSlope = !showSlope">显示斜率 = m</button>
        <button :class="{ on: showIntercept }" @click="showIntercept = !showIntercept">显示纵截距 = μmg</button>
        <button @click="playFa">▶ 重播图像</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>加速度 a = {{ probeA }} m/s²</span><input v-model.number="probeA" type="range" min="0" max="6" step="0.5" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>BC</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>由牛顿第二定律 F − μmg = ma，整理得 F = ma + μmg。F-a 图像的斜率为 m、纵截距为 μmg：甲图线较陡，所以 m甲 > m乙；两图线纵截距相同，即 μ甲m甲g = μ乙m乙g，结合 m甲 > m乙 得 μ甲 < μ乙。故选 BC。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in faSteps" :key="s" class="step" :class="{ active: i === faStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="faStep === 0" @click="faStep--">上一步</button>
        <button :disabled="faStep >= faSteps.length - 1" @click="faStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>看到图像，马上想到列相应方程，然后与图像结合，找到斜率和截距的物理意义。</span>
      </div>
    </template>

    <!-- ============ 例 3 ============ -->
    <template v-else-if="tab === 'instant'">
      <div class="qbox">
        <div class="qtitle">
          例 3（2024 湖南卷）如图所示，质量分别为 4m、3m、2m、m 的四个小球 A、B、C、D，通过细线或轻弹簧互相连接，悬挂于 O 点，处于静止状态，重力加速度为 g。若将 B、C 间的细线剪断，则剪断瞬间 B 和 C 的加速度大小分别为（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in instantOptions"
            :key="o.key"
            :class="{ on: instantSel === o.key }"
            @click="pickInstant(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!instantSel" @click="instantChecked = true">提交答案</button>
          <button v-if="!cut" @click="doCut">✂ 剪断 B、C 间细线</button>
          <button v-else @click="resetCut">↺ 复原</button>
          <button
            :class="{ on: showInstantForce }"
            :aria-pressed="showInstantForce"
            @click="showInstantForce = !showInstantForce"
          >
            {{ showInstantForce ? '隐藏受力分析' : '受力分析' }}
          </button>
        </div>
        <div v-if="instantChecked" class="row" :class="instantOk ? 'ok' : 'bad'">
          <b>{{ instantOk ? '回答正确！答案 A' : '再想一想：剪断瞬间哪些力突变、哪些力不变？' }}</b>
          <span>细线拉力突变为 0，弹簧弹力 F_AB = 6mg、F_CD = mg 保持不变，分别对 B、C 列 F合 = ma。</span>
        </div>
      </div>

      <svg viewBox="0 0 640 430" role="img" aria-label="剪断细线瞬时加速度与受力">
        <defs>
          <marker id="ns3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" />
          </marker>
          <marker id="ns3-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
          <marker id="ns3-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="ns3-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#c4b5fd" />
          </marker>
          <marker id="ns3-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
          </marker>
        </defs>

        <!-- 顶部状态标题 -->
        <text x="462" y="42" text-anchor="middle" font-size="12.5" font-weight="700" :fill="cut ? '#fb923c' : '#86efac'">
          {{
            showInstantForce
              ? cut
                ? '剪断瞬间：细线拉力 T = 0，弹簧弹力不变'
                : '初始状态（剪断前）：静止平衡，合力为 0'
              : cut
                ? '剪断瞬间'
                : '初始状态（剪断前）：静止平衡'
          }}
        </text>

        <!-- 悬挂系统 -->
        <line x1="210" y1="22" x2="430" y2="22" stroke="#94a3b8" stroke-width="3" />
        <g stroke="#64748b" stroke-width="1.5">
          <line v-for="i in 12" :key="'hatch' + i" :x1="204 + i * 18" y1="22" :x2="196 + i * 18" y2="34" />
        </g>
        <text x="320" y="16" text-anchor="middle" font-size="11" fill="#94a3b8">天花板</text>
        <circle cx="320" cy="44" r="4" fill="#fbbf24" />
        <text x="302" y="48" font-size="12" fill="#fbbf24">O</text>
        <line x1="320" y1="48" x2="320" y2="82" stroke="#cbd5e1" stroke-width="2.5" />
        <circle cx="320" cy="100" r="17" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
        <text x="320" y="105" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">A</text>
        <text x="346" y="105" font-size="12" fill="#93c5fd">4m</text>
        <path :d="instantSpringAB" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linejoin="round" />
        <text x="338" y="140" font-size="11" fill="#c4b5fd">弹簧</text>
        <circle cx="320" cy="178" r="17" fill="#0f766e" stroke="#5eead4" stroke-width="2" />
        <text x="320" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">B</text>
        <text x="346" y="183" font-size="12" fill="#5eead4">3m</text>
        <line v-if="!cut" x1="320" y1="195" x2="320" y2="237" stroke="#cbd5e1" stroke-width="2.5" />
        <template v-else>
          <line x1="320" y1="195" x2="320" y2="203" stroke="#f87171" stroke-width="2.5" stroke-dasharray="3 5" />
          <line x1="320" y1="237" x2="320" y2="229" stroke="#f87171" stroke-width="2.5" stroke-dasharray="3 5" />
          <text x="334" y="220" font-size="12" fill="#f87171">✂ 细线剪断</text>
        </template>
        <circle cx="320" cy="254" r="17" fill="#b45309" stroke="#fcd34d" stroke-width="2" />
        <text x="320" y="259" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">C</text>
        <text x="346" y="259" font-size="12" fill="#fcd34d">2m</text>
        <path :d="instantSpringCD" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linejoin="round" />
        <text x="338" y="304" font-size="11" fill="#c4b5fd">弹簧</text>
        <circle cx="320" cy="346" r="17" fill="#7e22ce" stroke="#d8b4fe" stroke-width="2" />
        <text x="320" y="351" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">D</text>
        <text x="346" y="351" font-size="12" fill="#d8b4fe">m</text>

        <template v-if="showInstantForce">
        <!-- 直接标在 B 上的受力 -->
        <line x1="272" y1="172" x2="272" y2="112" stroke="#60a5fa" stroke-width="3" marker-end="url(#ns3-blue)" />
        <text x="264" y="132" text-anchor="end" font-size="11" fill="#93c5fd">{{ cut ? 'F_AB = 6mg（不变）' : 'F_AB = 6mg' }}</text>
        <template v-if="!cut">
          <line x1="240" y1="190" x2="240" y2="222" stroke="#94a3b8" stroke-width="3" marker-end="url(#ns3-gray)" />
          <text x="232" y="210" text-anchor="end" font-size="11" fill="#cbd5e1">重力 3mg</text>
          <line x1="266" y1="190" x2="266" y2="222" stroke="#fbbf24" stroke-width="3" marker-end="url(#ns3-amber)" />
          <text x="258" y="232" text-anchor="end" font-size="11" fill="#fbbf24">T = 3mg</text>
        </template>
        <template v-else>
          <line x1="246" y1="190" x2="246" y2="222" stroke="#94a3b8" stroke-width="3" marker-end="url(#ns3-gray)" />
          <text x="238" y="210" text-anchor="end" font-size="11" fill="#cbd5e1">重力 3mg</text>
          <text x="258" y="232" text-anchor="end" font-size="11" fill="#f87171">T = 0</text>
        </template>

        <!-- 直接标在 C 上的受力 -->
        <template v-if="!cut">
          <line x1="280" y1="248" x2="280" y2="218" stroke="#fbbf24" stroke-width="3" marker-end="url(#ns3-amber)" />
          <text x="272" y="250" text-anchor="end" font-size="11" fill="#fbbf24">T = 3mg</text>
        </template>
        <text v-else x="272" y="250" text-anchor="end" font-size="11" fill="#f87171">T = 0</text>
        <line x1="240" y1="270" x2="240" y2="296" stroke="#94a3b8" stroke-width="3" marker-end="url(#ns3-gray)" />
        <text x="232" y="288" text-anchor="end" font-size="11" fill="#cbd5e1">重力 2mg</text>
        <line x1="266" y1="270" x2="266" y2="284" stroke="#c4b5fd" stroke-width="3" marker-end="url(#ns3-purple)" />
        <text x="258" y="306" text-anchor="end" font-size="11" fill="#c4b5fd">{{ cut ? 'F_CD = mg（不变）' : 'F_CD = mg' }}</text>
        </template>

        <!-- 剪断瞬间的加速度（保留显示） -->
        <template v-if="cut">
          <line x1="386" y1="170" x2="386" y2="128" stroke="#f97316" stroke-width="3.5" marker-end="url(#ns3-orange)" />
          <text x="396" y="146" font-size="13" font-weight="700" fill="#fb923c">a_B = g ↑</text>
          <text v-if="showInstantForce" x="396" y="162" font-size="10.5" fill="#fb923c">F合 = 3mg ↑</text>
          <line x1="386" y1="262" x2="386" y2="304" stroke="#f97316" stroke-width="3.5" marker-end="url(#ns3-orange)" />
          <text x="396" y="280" font-size="13" font-weight="700" fill="#fb923c">a_C = 1.5g ↓</text>
          <text v-if="showInstantForce" x="396" y="296" font-size="10.5" fill="#fb923c">F合 = 3mg ↓</text>
        </template>
        <template v-else-if="showInstantForce">
          <text x="396" y="168" font-size="12" fill="#86efac">B：合力 0，静止</text>
          <text x="396" y="270" font-size="12" fill="#86efac">C：合力 0，静止</text>
        </template>

        <text v-if="showInstantForce" x="320" y="402" text-anchor="middle" font-size="10" fill="#94a3b8">蓝/紫：弹簧弹力（剪断瞬间不变）　黄：细线拉力（可突变）　灰：重力</text>
        <text x="320" y="420" text-anchor="middle" font-size="10.5" :fill="cut ? '#fbbf24' : '#86efac'">
          {{
            cut
              ? showInstantForce
                ? '剪断瞬间：B 向上加速，C 向下加速（弹簧形变来不及改变）'
                : '剪断瞬间：B 向上加速，C 向下加速'
              : showInstantForce
                ? '点击「✂ 剪断 B、C 间细线」查看剪断瞬间的受力与加速度'
                : '点击「受力分析」查看受力情况，点击「✂ 剪断 B、C 间细线」查看剪断瞬间'
          }}
        </text>
      </svg>

      <div class="row">
        <b>两种模型</b>
        <span>
          <b>弹力能突变</b>：轻绳、轻杆、接触面——不发生明显形变就能产生弹力，剪断或脱离后弹力立即消失或改变；
          <b>弹力不能突变</b>：弹簧、橡皮条——发生明显形变，恢复需要时间，瞬时问题中弹力大小保持不变（若剪断弹簧本身，弹力立即消失）。
        </span>
      </div>

      <div class="readout">
        <span>{{ cut ? (showInstantForce ? '剪断瞬间：B 合力 3mg ↑，C 合力 3mg ↓' : '剪断瞬间：细线剪断') : '剪断前：系统静止平衡' }}</span>
        <span v-if="cut">a_B = g（向上）</span>
        <span v-if="cut">a_C = 1.5g（向下）</span>
      </div>

      <div v-if="showInstantForce" class="row">
        <b>{{ cut ? '剪断瞬间受力（T = 0，弹簧弹力不变）' : '初始状态受力（剪断前）' }}</b>
        <span v-if="!cut">B：弹簧 A-B 拉力 F_AB = 6mg ↑，重力 3mg ↓，细线 B-C 拉力 T = 3mg ↓，合力为 0；C：细线 B-C 拉力 T = 3mg ↑，重力 2mg ↓，弹簧 C-D 拉力 F_CD = mg ↓，合力为 0。</span>
        <span v-else>B：细线拉力突变为 0，F_AB = 6mg ↑ 不变，重力 3mg ↓ → 合力 3mg ↑，a_B = 3mg / 3m = g（向上）；C：细线拉力突变为 0，重力 2mg ↓，F_CD = mg ↓ 不变 → 合力 3mg ↓，a_C = 3mg / 2m = 1.5g（向下）。</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>A</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>剪断前对 B、C、D 整体分析得 F_AB = (3m + 2m + m)g = 6mg，对小球 D 分析得 F_CD = mg；细线 B、C 间拉力为 3mg。剪断瞬间细线拉力突变为 0，弹簧弹力不变：对 B 有 F_AB − 3mg = 3m·a_B，得 a_B = g，方向竖直向上；对 C 有 F_CD + 2mg = 2m·a_C，得 a_C = 1.5g，方向竖直向下。故选 A。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in instantSteps" :key="s" class="step" :class="{ active: i === instantStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="instantStep === 0" @click="instantStep--">上一步</button>
        <button :disabled="instantStep >= instantSteps.length - 1" @click="instantStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>瞬时问题先分清“谁被剪断、谁被撤去”：细线、轻杆、接触面的弹力可以突变；弹簧、橡皮条的弹力在瞬间不变。先求剪断前的弹力（整体法/隔离法），再对剪断瞬间的物体重新受力分析，列 F合 = ma。</span>
      </div>
    </template>

    <!-- ============ 例 4 ============ -->
    <template v-else>
      <div class="qbox">
        <div class="qtitle">
          例 4（模型对比）质量均为 m 的 A、B 两球，A 用细线悬挂于 O 点，A、B 间分别用（甲）轻绳或（乙）轻弹簧连接，系统静止。剪断 O、A 间细线的瞬间，求两种情况下 A、B 的加速度。
        </div>
        <div class="picks">
          <button v-if="!modelsCut" @click="modelsCut = true">✂ 剪断 O、A 间细线</button>
          <button v-else @click="modelsCut = false">↺ 复原</button>
          <button
            :class="{ on: showModelForce }"
            :aria-pressed="showModelForce"
            @click="showModelForce = !showModelForce"
          >
            {{ showModelForce ? '隐藏受力分析' : '受力分析' }}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 640 342" role="img" aria-label="轻绳与轻弹簧模型对比受力图">
        <defs>
          <marker id="ns4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" />
          </marker>
          <marker id="ns4-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
          <marker id="ns4-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="ns4-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#c4b5fd" />
          </marker>
          <marker id="ns4-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
          </marker>
        </defs>

        <!-- ===== 甲 · 轻绳连接 ===== -->
        <line x1="112" y1="22" x2="228" y2="22" stroke="#94a3b8" stroke-width="3" />
        <g stroke="#64748b" stroke-width="1.5">
          <line v-for="i in 7" :key="'hl' + i" :x1="108 + i * 17" y1="22" :x2="100 + i * 17" y2="34" />
        </g>
        <text x="170" y="16" text-anchor="middle" font-size="11" fill="#94a3b8">O</text>
        <line v-if="!modelsCut" x1="170" y1="24" x2="170" y2="66" stroke="#cbd5e1" stroke-width="2.5" />
        <circle cx="170" cy="84" r="17" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
        <text x="170" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">A</text>
        <text x="192" y="74" font-size="10.5" fill="#93c5fd">m</text>
        <line x1="170" y1="101" x2="170" y2="147" :stroke="modelsCut ? '#64748b' : '#cbd5e1'" stroke-width="2.5" :stroke-dasharray="modelsCut ? '4 5' : undefined" />
        <circle cx="170" cy="164" r="17" fill="#0f766e" stroke="#5eead4" stroke-width="2" />
        <text x="170" y="169" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">B</text>
        <text x="192" y="154" font-size="10.5" fill="#5eead4">m</text>
        <template v-if="showModelForce">
        <!-- 甲：直接标在 A 上的受力 -->
        <template v-if="!modelsCut">
          <line x1="136" y1="78" x2="136" y2="38" stroke="#60a5fa" stroke-width="3" marker-end="url(#ns4-blue)" />
          <text x="128" y="58" text-anchor="end" font-size="10.5" fill="#93c5fd">2mg</text>
          <line x1="204" y1="94" x2="204" y2="114" stroke="#fbbf24" stroke-width="3" marker-end="url(#ns4-amber)" />
          <text x="212" y="110" font-size="10.5" fill="#fbbf24">mg</text>
        </template>
        <template v-else>
          <text x="128" y="58" text-anchor="end" font-size="10.5" fill="#f87171">0</text>
          <text x="212" y="110" font-size="10.5" fill="#f87171">0</text>
        </template>
        <line x1="136" y1="94" x2="136" y2="114" stroke="#94a3b8" stroke-width="3" marker-end="url(#ns4-gray)" />
        <text x="128" y="110" text-anchor="end" font-size="10.5" fill="#cbd5e1">mg</text>
        </template>
        <template v-if="showModelForce">
        <!-- 甲：直接标在 B 上的受力 -->
        <template v-if="!modelsCut">
          <line x1="136" y1="158" x2="136" y2="140" stroke="#fbbf24" stroke-width="3" marker-end="url(#ns4-amber)" />
          <text x="128" y="154" text-anchor="end" font-size="10.5" fill="#fbbf24">mg</text>
        </template>
        <text v-else x="128" y="154" text-anchor="end" font-size="10.5" fill="#f87171">0</text>
        <line x1="136" y1="172" x2="136" y2="192" stroke="#94a3b8" stroke-width="3" marker-end="url(#ns4-gray)" />
        <text x="128" y="188" text-anchor="end" font-size="10.5" fill="#cbd5e1">mg</text>
        </template>
        <!-- 甲：剪断瞬间的加速度 -->
        <template v-if="modelsCut">
          <line x1="236" y1="74" x2="236" y2="114" stroke="#f97316" stroke-width="3.5" marker-end="url(#ns4-orange)" />
          <text x="246" y="96" font-size="12" font-weight="700" fill="#fb923c">a_A = g ↓</text>
          <line x1="236" y1="154" x2="236" y2="194" stroke="#f97316" stroke-width="3.5" marker-end="url(#ns4-orange)" />
          <text x="246" y="176" font-size="12" font-weight="700" fill="#fb923c">a_B = g ↓</text>
        </template>

        <!-- ===== 乙 · 轻弹簧连接 ===== -->
        <line x1="412" y1="22" x2="528" y2="22" stroke="#94a3b8" stroke-width="3" />
        <g stroke="#64748b" stroke-width="1.5">
          <line v-for="i in 7" :key="'hr' + i" :x1="408 + i * 17" y1="22" :x2="400 + i * 17" y2="34" />
        </g>
        <text x="470" y="16" text-anchor="middle" font-size="11" fill="#94a3b8">O</text>
        <line v-if="!modelsCut" x1="470" y1="24" x2="470" y2="66" stroke="#cbd5e1" stroke-width="2.5" />
        <circle cx="470" cy="84" r="17" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
        <text x="470" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">A</text>
        <text x="492" y="74" font-size="10.5" fill="#93c5fd">m</text>
        <path :d="modelSpring" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linejoin="round" />
        <text x="484" y="130" font-size="10" fill="#c4b5fd">弹簧</text>
        <circle cx="470" cy="164" r="17" fill="#0f766e" stroke="#5eead4" stroke-width="2" />
        <text x="470" y="169" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">B</text>
        <text x="492" y="154" font-size="10.5" fill="#5eead4">m</text>
        <template v-if="showModelForce">
        <!-- 乙：直接标在 A 上的受力 -->
        <template v-if="!modelsCut">
          <line x1="436" y1="78" x2="436" y2="38" stroke="#60a5fa" stroke-width="3" marker-end="url(#ns4-blue)" />
          <text x="428" y="58" text-anchor="end" font-size="10.5" fill="#93c5fd">2mg</text>
        </template>
        <text v-else x="428" y="58" text-anchor="end" font-size="10.5" fill="#f87171">0</text>
        <line x1="436" y1="94" x2="436" y2="114" stroke="#94a3b8" stroke-width="3" marker-end="url(#ns4-gray)" />
        <text x="428" y="110" text-anchor="end" font-size="10.5" fill="#cbd5e1">mg</text>
        <line x1="504" y1="94" x2="504" y2="114" stroke="#c4b5fd" stroke-width="3" marker-end="url(#ns4-purple)" />
        <text x="512" y="110" font-size="10.5" fill="#c4b5fd">mg</text>
        </template>
        <template v-if="showModelForce">
        <!-- 乙：直接标在 B 上的受力（弹簧弹力始终不变） -->
        <line x1="436" y1="158" x2="436" y2="140" stroke="#c4b5fd" stroke-width="3" marker-end="url(#ns4-purple)" />
        <text x="428" y="154" text-anchor="end" font-size="10.5" fill="#c4b5fd">mg</text>
        <line x1="436" y1="172" x2="436" y2="192" stroke="#94a3b8" stroke-width="3" marker-end="url(#ns4-gray)" />
        <text x="428" y="188" text-anchor="end" font-size="10.5" fill="#cbd5e1">mg</text>
        </template>
        <!-- 乙：剪断瞬间的加速度 -->
        <template v-if="modelsCut">
          <line x1="536" y1="74" x2="536" y2="114" stroke="#f97316" stroke-width="3.5" marker-end="url(#ns4-orange)" />
          <text x="546" y="96" font-size="12" font-weight="700" fill="#fb923c">a_A = 2g ↓</text>
          <text x="546" y="170" font-size="12" font-weight="700" fill="#fb923c">a_B = 0</text>
        </template>

        <!-- 状态与合力说明 -->
        <line x1="320" y1="204" x2="320" y2="306" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 5" />
        <text x="170" y="222" text-anchor="middle" font-size="12.5" font-weight="700" fill="#93c5fd">甲 · 轻绳连接</text>
        <text x="170" y="240" text-anchor="middle" font-size="11" font-weight="700" :fill="modelsCut ? '#fb923c' : '#86efac'">
          {{ showModelForce ? (modelsCut ? '剪断瞬间：轻绳张力突变为 0' : '初始状态：静止平衡') : modelsCut ? '剪断瞬间' : '初始状态：静止平衡' }}
        </text>
        <text x="470" y="222" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fbbf24">乙 · 轻弹簧连接</text>
        <text x="470" y="240" text-anchor="middle" font-size="11" font-weight="700" :fill="modelsCut ? '#fb923c' : '#86efac'">
          {{ showModelForce ? (modelsCut ? '剪断瞬间：弹簧弹力 F = mg 不变' : '初始状态：静止平衡') : modelsCut ? '剪断瞬间' : '初始状态：静止平衡' }}
        </text>

        <template v-if="showModelForce">
        <template v-if="!modelsCut">
          <text x="170" y="274" text-anchor="middle" font-size="10.5" fill="#cbd5e1">A：2mg ↑ = mg ↓ + mg ↓</text>
          <text x="170" y="290" text-anchor="middle" font-size="10.5" fill="#cbd5e1">B：mg ↑ = mg ↓</text>
          <text x="470" y="274" text-anchor="middle" font-size="10.5" fill="#cbd5e1">A：2mg ↑ = mg ↓ + mg ↓</text>
          <text x="470" y="290" text-anchor="middle" font-size="10.5" fill="#cbd5e1">B：mg ↑ = mg ↓</text>
        </template>
        <template v-else>
          <text x="170" y="274" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fb923c">A：mg ↓ → a_A = g ↓</text>
          <text x="170" y="290" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fb923c">B：mg ↓ → a_B = g ↓</text>
          <text x="470" y="274" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fb923c">A：mg ↓ + mg ↓ → a_A = 2g ↓</text>
          <text x="470" y="290" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fb923c">B：mg ↑ = mg ↓ → a_B = 0</text>
        </template>
        </template>

        <text v-if="showModelForce" x="320" y="326" text-anchor="middle" font-size="10" fill="#94a3b8">
          蓝：绳 OA 拉力　灰：重力　黄：轻绳 A-B 张力　紫：弹簧 A-B 弹力（剪断瞬间：绳张力可突变，弹簧弹力不变）
        </text>
      </svg>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>甲：a_A = a_B = g，方向竖直向下；乙：a_A = 2g，方向竖直向下，a_B = 0。</span>
      </div>
      <div class="row" :class="{ ok: modelsCut }">
        <b>甲 · 初始状态 → 剪断瞬间</b>
        <span>
          初始状态：O-A 间细线拉力为 2mg，A、B 间轻绳张力 T = mg；A 受向上 2mg、向下 mg（重力）和 mg（绳 AB 张力），B 受向上 mg（绳 AB 张力）和向下 mg（重力），均平衡。剪断 O、A 间细线的瞬间，轻绳张力可以突变，O-A 拉力突变为 0，A、B 间张力立即变为 0，A、B 都只受重力：
          a_A = a_B = g，方向竖直向下。
        </span>
      </div>
      <div class="row" :class="{ ok: modelsCut }">
        <b>乙 · 初始状态 → 剪断瞬间</b>
        <span>
          初始状态：O-A 间细线拉力为 2mg，A、B 间弹簧弹力 F = mg；A 受向上 2mg、向下 mg（重力）和 mg（弹簧弹力），B 受向上 mg（弹簧弹力）和向下 mg（重力），均平衡。剪断 O、A 间细线的瞬间，O-A 拉力突变为 0，但弹簧弹力不能突变，仍为 F = mg：
          对 A：mg + F = m·a_A ⇒ a_A = 2g，方向竖直向下；对 B：F − mg = m·a_B ⇒ a_B = 0。
        </span>
      </div>

      <div class="readout">
        <span>轻绳：弹力能突变 → a_A = g，a_B = g</span>
        <span>轻弹簧：弹力不突变 → a_A = 2g，a_B = 0</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>剪断瞬间先看 A、B 之间是“能突变”的轻绳/接触面，还是“不能突变”的弹簧/橡皮条；这是解决瞬时加速度问题的突破口。</span>
      </div>
    </template>

    <p class="note">
      通用思路：先受力分析求合外力，再由 F合 = ma 求加速度；图像题先列方程，再找斜率和截距的物理意义；瞬时题先分清轻绳/轻杆/接触面（弹力可突变）与弹簧/橡皮条（弹力不突变）。典例来源：2023 全国甲卷、2024 湖南卷相关高考真题考点。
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
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: #e2e8f0;
  margin-bottom: 8px;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 16px;
  color: #fbbf24;
  line-height: 1.6;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid #f59e0b;
  font-size: 13.5px;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.5px;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.7;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
.row.ok {
  border-color: #22c55e;
  background: #052e16;
  color: #bbf7d0;
}
.row.ok b {
  color: #86efac;
}
.row.bad {
  border-color: #ef4444;
  background: #450a0a;
  color: #fecaca;
}
.row.bad b {
  color: #fca5a5;
}
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.readout span {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.picks button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.picks.opts {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
}
.picks.opts button {
  text-align: left;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: normal;
}
.picks.opts button b {
  color: #93c5fd;
}
.picks.opts button.on b {
  color: #dbeafe;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 8px;
}
.step {
  padding: 7px 10px;
  border-radius: 8px;
  background: #0f172a;
  border: 1px solid #334155;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
.step.active {
  border-color: #f59e0b;
  color: #fde68a;
  background: #1e293b;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  margin-top: 8px;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 170px 1fr;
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
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
@media (max-width: 560px) {
  .tabs button {
    padding: 4px 10px;
    font-size: 11.5px;
  }
  .sliders label {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .row {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
