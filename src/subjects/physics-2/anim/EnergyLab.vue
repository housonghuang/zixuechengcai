<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const props = defineProps<{ initialMode?: string }>()

type Mode = 'work' | 'potential' | 'kinetic' | 'conservation' | 'experiment' | 'relation'
const modes: { key: Mode; label: string }[] = [
  { key: 'work', label: '功的计算' },
  { key: 'potential', label: '重力势能' },
  { key: 'kinetic', label: '动能定理' },
  { key: 'conservation', label: '机械能守恒' },
  { key: 'experiment', label: '验证机械能守恒' },
  { key: 'relation', label: '传送带能量' }
]
const mode = ref<Mode>(modes.some((m) => m.key === props.initialMode) ? (props.initialMode as Mode) : 'work')
watch(
  () => props.initialMode,
  (v) => {
    if (v && modes.some((m) => m.key === v)) mode.value = v as Mode
  }
)
const g = 10

/* ---------- 统一播放控制（所有模式均可播放、暂停、重置与倍速） ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const progress = ref(0)
const playing = ref(false)
let raf = 0
let last = 0

const animDuration = computed(() => {
  if (mode.value === 'work') return 2.6
  if (mode.value === 'potential') return 2.4
  if (mode.value === 'kinetic') return 2.8
  if (mode.value === 'conservation') return 2.6
  if (mode.value === 'experiment') return 2.8
  return 3.4
})
function stopAnim() {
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
  progress.value += scalePlaybackDelta(dt / animDuration.value, playbackSpeed.value)
  if (progress.value >= 1) {
    progress.value = 1
    stopAnim()
    return
  }
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    stopAnim()
    return
  }
  if (progress.value >= 1 - 1e-6) progress.value = 0
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function resetAnim() {
  stopAnim()
  progress.value = 0
}
watch(mode, resetAnim)
onBeforeUnmount(stopAnim)

/* ---------- 功的计算 ---------- */
const wF = ref(20)
const wAlpha = ref(60)
const wL = ref(4)
const wRad = computed(() => (wAlpha.value * Math.PI) / 180)
const wVal = computed(() => wF.value * wL.value * Math.cos(wRad.value))
const wCur = computed(() => wVal.value * progress.value)
const wType = computed(() => {
  if (wVal.value > 0.05) return { text: '正功（动力做功）', cls: 'p2-green' }
  if (wVal.value < -0.05) return { text: '负功（克服该力做功）', cls: 'p2-red' }
  return { text: '不做功（力与位移垂直）', cls: 'p2-amber' }
})
const wBlock = computed(() => ({ x: 92 + progress.value * wL.value * 26 }))
const wArrow = computed(() => {
  const len = 18 + wF.value * 1.1
  return {
    x1: wBlock.value.x + 35,
    y1: 136,
    x2: wBlock.value.x + 35 + len * Math.cos(wRad.value),
    y2: 136 - len * Math.sin(wRad.value)
  }
})

/* ---------- 重力势能 ---------- */
const pM = ref(2)
const pH = ref(5)
const pEp = computed(() => pM.value * g * pH.value)
const pHcur = computed(() => pH.value * progress.value)
const pEpCur = computed(() => pM.value * g * pHcur.value)
const pBlockBottom = computed(() => 190 - pHcur.value * 6)

/* ---------- 动能定理 ---------- */
const kM = ref(2)
const kV0 = ref(10)
const kMu = ref(0.2)
const kA = computed(() => kMu.value * g)
const kX = computed(() => (kV0.value * kV0.value) / (2 * kA.value))
const kWf = computed(() => -0.5 * kM.value * kV0.value ** 2)
const kT = computed(() => kV0.value / kA.value)
const kTime = computed(() => kT.value * progress.value)
const kXCur = computed(() => kV0.value * kTime.value - 0.5 * kA.value * kTime.value ** 2)
const kVCur = computed(() => Math.max(0, kV0.value - kA.value * kTime.value))
const kWfCur = computed(() => -kM.value * kA.value * kXCur.value)
const kScale = computed(() => 280 / Math.max(1, kX.value))
const kBlockX = computed(() => 100 + Math.max(0, kXCur.value) * kScale.value)

/* ---------- 机械能守恒 ---------- */
const cH = ref(3.2)
const cTfall = computed(() => Math.sqrt((2 * cH.value) / g))
const cCurT = computed(() => cTfall.value * progress.value)
const cHcur = computed(() => cH.value - 0.5 * g * cCurT.value ** 2)
const cV = computed(() => g * cCurT.value)
const cVend = computed(() => Math.sqrt(2 * g * cH.value))
const cEp = computed(() => cH.value * g)
const cEpCur = computed(() => cHcur.value * g)
const cEkCur = computed(() => 0.5 * cV.value ** 2)
const cBarPct = computed(() => Math.max(0, Math.min(100, (cHcur.value / cH.value) * 100)))
const cBallY = computed(() => 180 - cHcur.value * 22)

/* ---------- 验证机械能守恒 ---------- */
const eH = ref(0.25)
const eIdeal = computed(() => Math.sqrt(2 * g * eH.value))
const eMeasured = computed(() => eIdeal.value * 0.98)
const eGh = computed(() => g * eH.value)
const eHalfV2 = computed(() => 0.5 * eMeasured.value ** 2)
const eErr = computed(() => ((eGh.value - eHalfV2.value) / eGh.value) * 100)
const eFallT = computed(() => Math.sqrt((2 * eH.value) / g))
const eCurT = computed(() => eFallT.value * progress.value)
const eCurS = computed(() => 0.5 * g * eCurT.value ** 2)
const eDt = 0.02
const eDots = computed(() => {
  const dots: { t: number; s: number; y: number }[] = []
  for (let i = 0; i * eDt <= eFallT.value + 1e-9; i++) {
    const t = i * eDt
    const s = 0.5 * g * t * t
    dots.push({ t, s, y: 26 + (s / eH.value) * 152 })
  }
  return dots
})
const eBallY = computed(() => 26 + (Math.min(eH.value, eCurS.value) / eH.value) * 152)

/* ---------- 传送带能量 ---------- */
const rV = ref(3)
const rMu = ref(0.3)
const rM = ref(1)
const rA = computed(() => rMu.value * g)
const rT = computed(() => rV.value / rA.value)
const rTotalT = computed(() => 2 * rT.value)
const rTime = computed(() => rTotalT.value * progress.value)
const rXBeltTotal = computed(() => rV.value * rTotalT.value)
const rScale = computed(() => Math.min(120, 380 / Math.max(0.5, rXBeltTotal.value)))
const rF = computed(() => rMu.value * rM.value * g)
const rPhase = computed(() => {
  const t = rTime.value
  const t1 = rT.value
  if (t <= t1) {
    return {
      accel: true,
      vb: rA.value * t,
      xObj: 0.5 * rA.value * t * t,
      xBelt: rV.value * t,
      slip: rV.value * t - 0.5 * rA.value * t * t,
      f: rF.value
    }
  }
  const x1 = 0.5 * rA.value * t1 * t1
  const slipMax = 0.5 * rV.value * t1
  return {
    accel: false,
    vb: rV.value,
    xObj: x1 + rV.value * (t - t1),
    xBelt: rV.value * t,
    slip: slipMax,
    f: 0
  }
})
const rQCur = computed(() => rF.value * rPhase.value.slip)
const rEkCur = computed(() => 0.5 * rM.value * rPhase.value.vb ** 2)
const rEelecCur = computed(() => rEkCur.value + rQCur.value)
const rQTot = computed(() => 0.5 * rM.value * rV.value ** 2)
const rEelecTot = computed(() => 2 * rQTot.value)
const rBeltOffset = computed(() => rPhase.value.xBelt * rScale.value)
const rBlockX = computed(() => 100 + rPhase.value.xObj * rScale.value)

const timeLabel = computed(() => {
  if (mode.value === 'work') return `位移进度 s = ${(wL.value * progress.value).toFixed(1)} m / ${wL.value} m`
  if (mode.value === 'potential') return `上升高度 h = ${pHcur.value.toFixed(1)} m / ${pH.value} m`
  if (mode.value === 'kinetic') return `t = ${kTime.value.toFixed(2)} s / ${kT.value.toFixed(2)} s`
  if (mode.value === 'conservation') return `t = ${cCurT.value.toFixed(2)} s / ${cTfall.value.toFixed(2)} s`
  if (mode.value === 'experiment') return `t = ${eCurT.value.toFixed(2)} s / ${eFallT.value.toFixed(2)} s`
  return `t = ${rTime.value.toFixed(2)} s / ${rTotalT.value.toFixed(2)} s`
})
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">机械能 · 动态演示</span>
      <span class="sub">每个模式都可播放、暂停、重置并切换倍速（0.2× / 0.5× / 1× / 2×）</span>
    </div>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <marker id="p2a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa"/></marker>
        <marker id="p2a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24"/></marker>
        <marker id="p2a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399"/></marker>
        <marker id="p2a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171"/></marker>
        <marker id="p2a-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fb923c"/></marker>
        <marker id="p2a-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker>
      </defs>
    </svg>
    <div class="p2-tabs">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="mode = m.key">
        {{ m.label }}
      </button>
    </div>
    <div class="p2-controls">
      <button type="button" class="p2-btn" :class="{ on: playing }" @click="togglePlay">
        {{ playing ? '暂停' : '播放' }}
      </button>
      <button type="button" class="p2-btn" @click="resetAnim">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="p2-readout"><span>{{ timeLabel }}</span></span>
    </div>
    <!-- work -->
    <template v-if="mode === 'work'">
      <svg viewBox="0 0 640 220" role="img" aria-label="恒力做功动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="170" x2="520" y2="170" class="p2-axis" stroke-width="3"/>
        <line x1="92" y1="170" x2="92" y2="150" class="p2-green-s" stroke-width="2"/>
        <line :x1="wBlock.x" y1="170" :x2="wBlock.x" y2="150" class="p2-green-s" stroke-width="2"/>
        <line x1="92" y1="160" :x2="wBlock.x" y2="160" class="p2-green-s" stroke-width="2" marker-end="url(#p2a-green)"/>
        <text :x="(92 + wBlock.x) / 2 - 10" y="148" class="p2-green" font-size="11">s</text>
        <rect :x="wBlock.x - 34" y="106" width="68" height="64" rx="8" class="p2-fill-blue"/>
        <text :x="wBlock.x - 8" y="146" class="p2-text" font-size="12">m</text>
        <line :x1="wArrow.x1" :y1="wArrow.y1" :x2="wArrow.x2" :y2="wArrow.y2" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <line :x1="wArrow.x1" y1="136" :x2="wArrow.x1 + 58" y2="136" class="p2-axis p2-dash"/>
        <path
          :d="`M ${wArrow.x1 + 32} 136 A 32 32 0 0 0 ${wArrow.x1 + 32 * Math.cos(wRad)} ${136 - 32 * Math.sin(wRad)}`"
          fill="none"
          class="p2-amber-s"
          stroke-width="2"
        />
        <text :x="wArrow.x1 + 36" y="130" class="p2-amber" font-size="11">α = {{ wAlpha }}°</text>
        <text :x="wArrow.x2 - 6" :y="wArrow.y2 - 8" class="p2-red" font-size="12">F = {{ wF }} N</text>
        <line :x1="wBlock.x" y1="138" :x2="wBlock.x" y2="182" class="p2-axis" stroke-dasharray="3 3"/>
        <text x="370" y="54" class="p2-text" font-size="12">W = Fl cosα</text>
        <text x="370" y="80" class="p2-green" font-size="13">W = {{ wVal.toFixed(1) }} J</text>
        <text x="370" y="106" class="p2-text" font-size="12">当前已做功：{{ wCur.toFixed(1) }} J</text>
        <text x="370" y="132" :class="wType.cls" font-size="12">{{ wType.text }}</text>
        <text x="370" y="156" class="p2-muted" font-size="11">W 是过程量，对应一段位移</text>
      </svg>
      <div class="p2-sliders">
        <label><span>力 F：{{ wF }} N</span><input v-model.number="wF" type="range" min="5" max="50" step="5" /></label>
        <label><span>夹角 α：{{ wAlpha }}°</span><input v-model.number="wAlpha" type="range" min="0" max="180" step="5" /></label>
        <label><span>位移大小 l：{{ wL }} m</span><input v-model.number="wL" type="range" min="1" max="10" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>W = Fl cosα = {{ wF }}×{{ wL }}×cos{{ wAlpha }}° = {{ wVal.toFixed(1) }} J</span>
        <span :class="wType.cls">{{ wType.text }}</span>
        <span>{{ wAlpha < 90 ? 'α < 90°：正功' : wAlpha > 90 ? 'α > 90°：负功' : 'α = 90°：不做功' }}</span>
      </div>
      <div class="p2-note">恒力做功 W = Fl cosα，其中 α 是力与位移方向的夹角（力的作用点相对地面的位移）。α &lt; 90° 做正功，α = 90° 不做功，α &gt; 90° 做负功（也可以说克服该力做功 |W|）。播放时观察物块在力作用下移动，位移逐渐增大、做功累积。</div>
    </template>

    <!-- potential -->
    <template v-else-if="mode === 'potential'">
      <svg viewBox="0 0 640 220" role="img" aria-label="重力势能随高度变化动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="190" x2="520" y2="190" class="p2-axis" stroke-width="3"/>
        <line x1="90" y1="190" x2="90" y2="24" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <text x="96" y="34" class="p2-muted" font-size="11">h</text>
        <line x1="90" :y1="pBlockBottom" x2="190" :y2="pBlockBottom" class="p2-axis" stroke-dasharray="3 3"/>
        <rect x="120" :y="pBlockBottom - 34" width="52" height="34" rx="6" class="p2-fill-blue"/>
        <line x1="146" :y1="pBlockBottom - 34" :x2="146" :y2="pBlockBottom + 28" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="152" :y="pBlockBottom + 24" class="p2-green" font-size="11">F拉</text>
        <line x1="146" :y1="pBlockBottom - 34" :x2="146" :y2="pBlockBottom - 74" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="152" :y="pBlockBottom - 70" class="p2-red" font-size="11">mg</text>
        <line x1="232" y1="190" x2="232" :y2="pBlockBottom" class="p2-blue-s" stroke-width="2"/>
        <line x1="226" y1="190" x2="238" y2="190" class="p2-blue-s" stroke-width="2"/>
        <line x1="226" :y1="pBlockBottom" x2="238" :y2="pBlockBottom" class="p2-blue-s" stroke-width="2"/>
        <text x="240" :y="(190 + pBlockBottom) / 2 + 4" class="p2-blue" font-size="11">h = {{ pHcur.toFixed(1) }} m</text>
        <text x="350" y="54" class="p2-text" font-size="12">E_p = mgh</text>
        <text x="350" y="80" class="p2-green" font-size="13">E_p = {{ pEp.toFixed(0) }} J（h = {{ pH }} m）</text>
        <text x="350" y="106" class="p2-text" font-size="12">当前高度：{{ pHcur.toFixed(1) }} m</text>
        <text x="350" y="132" class="p2-text" font-size="12">当前重力势能：{{ pEpCur.toFixed(0) }} J</text>
        <text x="350" y="158" class="p2-muted" font-size="11">重力做负功 {{ (-pEpCur).toFixed(0) }} J，E_p 增加相同数值</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m：{{ pM }} kg</span><input v-model.number="pM" type="range" min="0.5" max="5" step="0.5" /></label>
        <label><span>高度 h：{{ pH }} m</span><input v-model.number="pH" type="range" min="1" max="10" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>E_p = mgh = {{ pM }}×10×{{ pH }} = {{ pEp.toFixed(0) }} J（取 g = 10 m/s²）</span>
        <span>重力势能具有相对性，与零势能面选取有关</span>
        <span>重力做功 W_G = −ΔE_p，与路径无关</span>
      </div>
      <div class="p2-note">重力势能 E_p = mgh 是物体与地球共有的能量，具有相对性（须先选零势能面）。物体上升时重力做负功，重力势能增加 mgh；下降时重力做正功，重力势能减少 mgh。重力做功只与初末位置的高度差有关，与路径无关。</div>
    </template>

    <!-- kinetic -->
    <template v-else-if="mode === 'kinetic'">
      <svg viewBox="0 0 640 220" role="img" aria-label="粗糙水平面动能定理动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="170" x2="520" y2="170" class="p2-axis" stroke-width="3"/>
        <line x1="60" y1="176" x2="520" y2="176" class="p2-grid" stroke-width="2" stroke-dasharray="8 4"/>
        <rect :x="kBlockX - 24" y="134" width="48" height="36" rx="6" class="p2-fill-blue"/>
        <text :x="kBlockX - 8" y="157" class="p2-text" font-size="12">m</text>
        <line :x1="kBlockX - 24" y1="152" :x2="kBlockX - 24" :y2="112" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="kBlockX - 20" y="108" class="p2-green" font-size="11">FN</text>
        <line :x1="kBlockX" y1="170" :x2="kBlockX" :y2="202" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text :x="kBlockX + 6" y="198" class="p2-red" font-size="11">mg</text>
        <line :x1="kBlockX + 24" y1="162" :x2="kBlockX + 24 + 42" y2="162" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text :x="kBlockX + 28" y="182" class="p2-amber" font-size="11">f = μmg</text>
        <line :x1="kBlockX" y1="132" :x2="kBlockX + kVCur * 5" y2="132" class="p2-arrow p2-blue-s" marker-end="url(#p2a-blue)"/>
        <text :x="kBlockX + Math.min(70, kVCur * 5) + 4" y="132" class="p2-blue" font-size="11">v</text>
        <line x1="100" y1="204" :x2="kBlockX" y2="204" class="p2-green-s" stroke-width="2"/>
        <text :x="(100 + kBlockX) / 2 - 8" y="214" class="p2-green" font-size="10">x</text>
        <text x="360" y="48" class="p2-text" font-size="12">−μmgx = 0 − ½mv₀²</text>
        <text x="360" y="74" class="p2-green" font-size="13">x = v₀²/(2μg) = {{ kX.toFixed(2) }} m</text>
        <text x="360" y="100" class="p2-text" font-size="12">t = v₀/(μg) = {{ kT.toFixed(2) }} s</text>
        <text x="360" y="126" class="p2-text" font-size="12">当前 v = {{ kVCur.toFixed(2) }} m/s</text>
        <text x="360" y="152" class="p2-text" font-size="12">当前 W_f = {{ kWfCur.toFixed(1) }} J</text>
        <text x="360" y="178" class="p2-muted" font-size="11">总 W_f = −½mv₀² = {{ kWf.toFixed(1) }} J</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m：{{ kM }} kg</span><input v-model.number="kM" type="range" min="0.5" max="5" step="0.5" /></label>
        <label><span>初速度 v₀：{{ kV0 }} m/s</span><input v-model.number="kV0" type="range" min="2" max="16" step="1" /></label>
        <label><span>动摩擦因数 μ：{{ kMu.toFixed(2) }}</span><input v-model.number="kMu" type="range" min="0.05" max="0.6" step="0.05" /></label>
      </div>
      <div class="p2-readout">
        <span>a = μg = {{ kA.toFixed(2) }} m/s²（方向与 v 相反）</span>
        <span>x = v₀²/(2μg) = {{ kX.toFixed(2) }} m</span>
        <span>W_f = −μmgx = −½mv₀² = {{ kWf.toFixed(1) }} J</span>
      </div>
      <div class="p2-note">动能定理：合外力做的总功等于动能变化量 W合 = ΔE_k = ½mv² − ½mv₀²。物块在粗糙水平面滑行，只有摩擦力做负功，W_f = −μmgx = 0 − ½mv₀²，解得滑行距离 x = v₀²/(2μg)。播放时观察物块减速直到停止。</div>
    </template>

    <!-- conservation -->
    <template v-else-if="mode === 'conservation'">
      <svg viewBox="0 0 640 220" role="img" aria-label="自由落体机械能守恒动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="70" y1="190" x2="340" y2="190" class="p2-axis" stroke-width="3"/>
        <line x1="150" y1="24" x2="150" y2="190" class="p2-axis" stroke-width="1.5" stroke-dasharray="4 4"/>
        <line x1="120" y1="26" x2="180" y2="26" class="p2-axis" stroke-width="2"/>
        <line x1="150" y1="26" x2="150" y2="26" class="p2-blue-s" stroke-width="2"/>
        <circle cx="150" :cy="cBallY" r="11" class="p2-ball"/>
        <line x1="150" :y1="cBallY" x2="150" :y2="cBallY + 38" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="158" :y="cBallY + 36" class="p2-red" font-size="11">mg</text>
        <line x1="150" :y1="cBallY" x2="150" :y2="Math.min(184, cBallY + cV * 9)" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="104" :y="cBallY + cV * 9 - 2" class="p2-green" font-size="11">v</text>
        <line x1="232" y1="190" :x2="232" :y2="cBallY" class="p2-blue-s" stroke-width="2"/>
        <line x1="226" y1="190" x2="238" y2="190" class="p2-blue-s" stroke-width="2"/>
        <line x1="226" :y1="cBallY" x2="238" :y2="cBallY" class="p2-blue-s" stroke-width="2"/>
        <text x="240" :y="(190 + cBallY) / 2" class="p2-blue" font-size="11">h = {{ cHcur.toFixed(2) }} m</text>
        <rect x="392" y="42" width="216" height="140" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="406" y="64" class="p2-text" font-size="11.5">E_p = {{ cEpCur.toFixed(1) }} J</text>
        <rect x="406" y="72" width="186" height="12" rx="4" class="p2-grid"/>
        <rect x="406" y="72" :width="(186 * cBarPct) / 100" height="12" rx="4" class="p2-blue"/>
        <text x="406" y="104" class="p2-text" font-size="11.5">E_k = {{ cEkCur.toFixed(1) }} J</text>
        <rect x="406" y="112" width="186" height="12" rx="4" class="p2-grid"/>
        <rect x="406" y="112" :width="(186 * (100 - cBarPct)) / 100" height="12" rx="4" class="p2-green"/>
        <text x="406" y="146" class="p2-green" font-size="12">E = E_p + E_k = {{ cEp.toFixed(1) }} J</text>
        <text x="406" y="168" class="p2-muted" font-size="10.5">当前 v = {{ cV.toFixed(2) }} m/s，t = {{ cCurT.toFixed(2) }} s</text>
      </svg>
      <div class="p2-sliders">
        <label><span>初始高度 h：{{ cH.toFixed(1) }} m</span><input v-model.number="cH" type="range" min="1" max="6" step="0.2" /></label>
      </div>
      <div class="p2-readout">
        <span>初始 E = mgh = 1×10×{{ cH.toFixed(1) }} = {{ cEp.toFixed(1) }} J（m = 1 kg）</span>
        <span>落地速度 v = √(2gh) = {{ cVend.toFixed(2) }} m/s</span>
        <span>下落过程 E_p 减少、E_k 增加，总量保持不变</span>
      </div>
      <div class="p2-note">在只有重力做功的自由落体运动中，重力势能转化为动能：mgh = ½mv²，机械能总量 E = E_p + E_k 保持不变（机械能守恒条件：只有重力或系统内弹力做功）。播放时观察蓝色势能条逐渐缩短、绿色动能条等量变长。</div>
    </template>

    <!-- experiment -->
    <template v-else-if="mode === 'experiment'">
      <svg viewBox="0 0 640 220" role="img" aria-label="验证机械能守恒实验动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="122" y="14" width="56" height="20" rx="4" class="p2-fill-panel"/>
        <line x1="150" y1="34" x2="150" y2="46" class="p2-axis" stroke-width="2"/>
        <line x1="150" y1="46" x2="150" y2="194" class="p2-axis" stroke-width="1.5" stroke-dasharray="4 4"/>
        <circle cx="150" :cy="eBallY" r="8" class="p2-ball"/>
        <circle
          v-for="(d, i) in eDots"
          :key="i"
          cx="150"
          :cy="d.y"
          r="3"
          :class="d.s <= eCurS + 1e-6 ? 'p2-amber' : 'p2-muted'"
        />
        <text x="170" y="60" class="p2-muted" font-size="11">相邻时间间隔 T = {{ eDt }} s</text>
        <text x="170" y="82" class="p2-muted" font-size="11">打点间距越来越大 → 加速下落</text>
        <rect x="330" y="34" width="278" height="154" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="344" y="58" class="p2-text" font-size="12">下落高度 h = {{ eH.toFixed(2) }} m</text>
        <text x="344" y="82" class="p2-green" font-size="12">理论：gh = {{ eGh.toFixed(2) }} m²/s²</text>
        <text x="344" y="106" class="p2-amber" font-size="12">实验：½v² = {{ eHalfV2.toFixed(2) }} m²/s²</text>
        <text x="344" y="130" class="p2-text" font-size="11.5">测量速度 v = {{ eMeasured.toFixed(2) }} m/s</text>
        <text x="344" y="154" class="p2-muted" font-size="11">相对误差 (gh − ½v²)/gh = {{ eErr.toFixed(1) }}%</text>
        <text x="344" y="176" class="p2-muted" font-size="10.5">阻力做负功，½v² 略小于 gh</text>
      </svg>
      <div class="p2-sliders">
        <label><span>下落高度 h：{{ eH.toFixed(2) }} m</span><input v-model.number="eH" type="range" min="0.1" max="0.5" step="0.05" /></label>
      </div>
      <div class="p2-readout">
        <span>gh = 10×{{ eH.toFixed(2) }} = {{ eGh.toFixed(2) }} m²/s²</span>
        <span>½v² = ½×{{ eMeasured.toFixed(2) }}² = {{ eHalfV2.toFixed(2) }} m²/s²</span>
        <span>误差 {{ eErr.toFixed(1) }}%（阻力、摩擦使动能增量略小于重力势能减少量）</span>
      </div>
      <div class="p2-note">验证机械能守恒：不需要测质量，比较 gh 与 ½v²。重物自由下落时打点计时器在纸带上打出一系列点，利用中间时刻速度等于该段平均速度求瞬时速度。由于空气阻力和摩擦阻力做负功，实验测得的重力势能减少量 gh 略大于动能增加量 ½v²。播放时观察纸带上的点由密变疏。</div>
    </template>

    <!-- relation: 传送带 -->
    <template v-else>
      <svg viewBox="0 0 640 220" role="img" aria-label="传送带能量关系动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="70" y="46" width="420" height="108" rx="44" fill="none" class="p2-axis" stroke-width="3"/>
        <circle cx="114" cy="100" r="24" class="p2-fill-panel"/>
        <circle cx="446" cy="100" r="24" class="p2-fill-panel"/>
        <circle cx="114" cy="100" r="5" class="p2-dot"/>
        <circle cx="446" cy="100" r="5" class="p2-dot"/>
        <line x1="114" y1="100" :x2="446" y2="100" class="p2-axis" stroke-dasharray="8 6" opacity="0.5"/>
        <g v-for="k in 15" :key="k">
          <line
            :x1="96 + ((((k * 32 - rBeltOffset) % 384) + 384) % 384)"
            y1="52"
            :x2="96 + ((((k * 32 - rBeltOffset) % 384) + 384) % 384)"
            y2="62"
            class="p2-amber-s"
            stroke-width="2"
          />
          <line
            :x1="96 + ((((k * 32 - rBeltOffset) % 384) + 384) % 384)"
            y1="140"
            :x2="96 + ((((k * 32 - rBeltOffset) % 384) + 384) % 384)"
            y2="150"
            class="p2-amber-s"
            stroke-width="2"
          />
        </g>
        <rect :x="rBlockX - 20" y="58" width="40" height="32" rx="6" class="p2-fill-blue"/>
        <text :x="rBlockX - 9" y="79" class="p2-text" font-size="11">m</text>
        <line
          v-if="rPhase.f"
          :x1="rBlockX + 20"
          y1="74"
          :x2="rBlockX + 20 + 44"
          y2="74"
          class="p2-arrow p2-green-s"
          marker-end="url(#p2a-green)"
        />
        <text v-if="rPhase.f" :x="rBlockX + 26" y="66" class="p2-green" font-size="10.5">f = μmg</text>
        <text x="70" y="176" class="p2-muted" font-size="11">
          传送带速度 v = {{ rV }} m/s，物块初速度为 0，μ = {{ rMu.toFixed(2) }}，m = {{ rM }} kg
        </text>
        <rect x="500" y="34" width="116" height="154" rx="10" class="p2-panel" opacity="0.75"/>
        <text x="510" y="56" class="p2-text" font-size="10.5">{{ rPhase.accel ? '相对滑动阶段' : '共速后一起运动' }}</text>
        <text x="510" y="80" class="p2-text" font-size="11">物块 v = {{ rPhase.vb.toFixed(2) }}</text>
        <text x="510" y="102" class="p2-green" font-size="11">ΔE_k = {{ rEkCur.toFixed(2) }} J</text>
        <text x="510" y="124" class="p2-red" font-size="11">Q = {{ rQCur.toFixed(2) }} J</text>
        <text x="510" y="146" class="p2-amber" font-size="11">ΔE电 = {{ rEelecCur.toFixed(2) }} J</text>
        <text x="510" y="170" class="p2-muted" font-size="10">相对位移 {{ rPhase.slip.toFixed(2) }} m</text>
      </svg>
      <div class="p2-sliders">
        <label><span>传送带速度 v：{{ rV }} m/s</span><input v-model.number="rV" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>动摩擦因数 μ：{{ rMu.toFixed(2) }}</span><input v-model.number="rMu" type="range" min="0.1" max="0.6" step="0.05" /></label>
        <label><span>物块质量 m：{{ rM }} kg</span><input v-model.number="rM" type="range" min="0.5" max="3" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>加速度 a = μg = {{ rA.toFixed(2) }} m/s²，加速时间 t₁ = v/(μg) = {{ rT.toFixed(2) }} s</span>
        <span>共速前：ΔE_k = ½mv² = {{ rQTot.toFixed(2) }} J，Q = f·Δx相对 = ½mv² = {{ rQTot.toFixed(2) }} J</span>
        <span>电动机多消耗电能 ΔE电 = ΔE_k + Q = mv² = {{ rEelecTot.toFixed(2) }} J</span>
      </div>
      <div class="p2-note">物块轻放到匀速传送带上：滑动阶段物块做匀加速运动 a = μg，加速到与带同速时间 t₁ = v/(μg)。此阶段物块位移 x物 = v²/(2μg)，传送带位移 x带 = v²/(μg) = 2x物，相对位移 Δx = x物 = v²/(2μg)，摩擦生热 Q = f·Δx = ½mv²，恰好等于物块动能增加量 ΔE_k；电动机多消耗的电能 ΔE电 = ΔE_k + Q = mv²。共速后不再有摩擦力和相对滑动，Q 不再增加。</div>
    </template>
  </div>
</template>
