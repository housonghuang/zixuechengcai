<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'calc' | 'dilute' | 'prep' | 'reading'
type Mode = 'level' | 'down' | 'up'
const views: { id: View; label: string }[] = [
  { id: 'calc', label: '溶质质量分数' },
  { id: 'dilute', label: '加水稀释' },
  { id: 'prep', label: '配制氯化钠溶液' },
  { id: 'reading', label: '量筒读数误差' }
]
const modes: { id: Mode; label: string }[] = [
  { id: 'level', label: '平视' },
  { id: 'down', label: '俯视' },
  { id: 'up', label: '仰视' }
]
interface Step {
  name: string
  glyph: string
  line1: string
  line2: string
  tip: string
}
const steps: Step[] = [
  { name: '计算', glyph: '3 g / 47 mL', line1: '配制 50 g 溶质质量分数为 6% 的氯化钠溶液', line2: '需 NaCl：50 g × 6% = 3 g；需水：50 g − 3 g = 47 g', tip: '水的密度约为 1 g/mL，47 g 水即 47 mL' },
  { name: '称量', glyph: '3 g NaCl', line1: '用托盘天平称取 3 g 氯化钠', line2: '左物右码，两盘各放一张大小相同的称量纸', tip: '称量完毕，砝码放回盒中，游码归零' },
  { name: '量取', glyph: '47 mL 水', line1: '用量筒量取 47 mL 水，倒入盛有 NaCl 的烧杯中', line2: '接近刻度时改用胶头滴管滴加，视线与凹液面最低处平齐', tip: '量筒不能加热，也不能作反应容器' },
  { name: '溶解', glyph: '玻璃棒搅拌', line1: '将称好的氯化钠加入盛水的烧杯中', line2: '用玻璃棒搅拌，加快溶解，直至固体完全溶解', tip: '玻璃棒的作用：搅拌，加速溶解' },
  { name: '装瓶', glyph: '6% NaCl', line1: '把配好的溶液装入细口瓶，盖好瓶塞', line2: '贴上标签，注明溶液名称和溶质质量分数（6%）', tip: '溶液配好后应放入试剂瓶保存' }
]
const READ = 47

const view = ref<View>('calc')
const soluteMass = ref(10)
const waterMass = ref(90)
const diluteAdd = ref(0)
const manualStep = ref(0)
const mode = ref<Mode>('level')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 8000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const solutionMass = computed(() => soluteMass.value + waterMass.value)
const omega = computed(() => (soluteMass.value / solutionMass.value) * 100)
const soluteRatio = computed(() => soluteMass.value / solutionMass.value)
const barW = computed(() => 300 * (0.4 + 0.6 * p.value))
const diluteOmega = computed(() => (20 / (100 + diluteAdd.value)) * 100)
const diluteMass = computed(() => 100 + diluteAdd.value)
const diluteHeight = computed(() => Math.min(148, 100 + diluteAdd.value * 0.16))
const activeStep = computed(() => (playing.value && view.value === 'prep' ? Math.min(4, Math.floor(p.value * 5)) : manualStep.value))
const curStep = computed(() => steps[activeStep.value])

function yFor(v: number) {
  return 272 - v * 3.4
}
const actualVol = computed(() => (mode.value === 'down' ? 45 : mode.value === 'up' ? 49 : 47))
const yAct = computed(() => yFor(actualVol.value))
const yRead = computed(() => yFor(READ))
const eyeY = computed(() => {
  if (mode.value === 'level') return yAct.value
  return Math.max(90, Math.min(140, (yRead.value - 0.5614 * yAct.value) / 0.4386))
})
const yFar = computed(() => yAct.value + (yAct.value - eyeY.value) * ((232 - 190) / (190 - 76)))
const prepOmega = computed(() => (3 / (3 + actualVol.value)) * 100)
const readingVerdict = computed(() => {
  if (mode.value === 'level') return { text: '读数准确，水量 47 mL，ω = 6.0%', cls: 'jc-good' }
  if (mode.value === 'down') return { text: '实际水量偏少，ω 偏大（6.3%）', cls: 'jc-bad' }
  return { text: '实际水量偏多，ω 偏小（5.8%）', cls: 'jc-warn' }
})
const summary = computed(() => {
  if (view.value === 'calc') {
    return {
      a: `ω = 溶质质量 / 溶液质量 × 100% = ${soluteMass.value} / ${solutionMass.value} × 100% = ${omega.value.toFixed(1)}%`,
      b: `含义：每 100 g 该溶液中含有 ${omega.value.toFixed(1)} g 溶质；溶质质量分数是溶质与溶液的质量之比。`
    }
  }
  if (view.value === 'dilute') {
    return {
      a: `稀释前后溶质质量不变：20 g = (100 g + ${diluteAdd.value} g) × ${diluteOmega.value.toFixed(1)}%`,
      b: `向 100 g 20% 的氯化钠溶液中加入 ${diluteAdd.value} g 水，溶质仍为 20 g，溶液变为 ${diluteMass.value} g，溶质质量分数变为 ${diluteOmega.value.toFixed(1)}%。`
    }
  }
  if (view.value === 'prep') {
    return {
      a: `第 ${activeStep.value + 1} 步 ${curStep.value.name}：${curStep.value.line1}`,
      b: `配制 50 g 6% 氯化钠溶液：需 NaCl 3 g、水 47 mL；用托盘天平、量筒、烧杯、玻璃棒等。`
    }
  }
  return {
    a: `读数 47 mL，实际 ${actualVol.value} mL：${readingVerdict.value.text}`,
    b: `俯视读数偏大、实际水量偏少，ω 偏大；仰视读数偏小、实际水量偏多，ω 偏小；读数时视线与凹液面最低处平齐。`
  }
})

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  if (view.value === 'prep') progress.value = (manualStep.value / 5) * 100
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function setView(v: View) {
  view.value = v
  progress.value = 0
  if (v === 'prep') manualStep.value = 0
}
function pickStep(i: number) {
  playing.value = false
  stopRaf()
  view.value = 'prep'
  manualStep.value = i
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'calc'
  soluteMass.value = 10
  waterMass.value = 90
  diluteAdd.value = 0
  manualStep.value = 0
  mode.value = 'level'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9d-lab">
    <div class="head">
      <span class="title">溶质的质量分数：配制与稀释</span>
      <span class="sub">调节溶质、溶剂质量计算质量分数，加水稀释，按步骤配制溶液，并演示量筒仰视、俯视误差</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.id" type="button" :class="{ on: view === v.id }" @click="setView(v.id)">{{ v.label }}</button>
    </div>
    <div v-if="view === 'prep'" class="picks">
      <button v-for="(s, i) in steps" :key="s.name" type="button" :class="{ on: activeStep === i }" @click="pickStep(i)">{{ i + 1 }}. {{ s.name }}</button>
    </div>
    <div v-if="view === 'reading'" class="picks">
      <button v-for="m in modes" :key="m.id" type="button" :class="{ on: mode === m.id }" @click="mode = m.id">{{ m.label }}</button>
    </div>

    <div v-if="view === 'calc'" class="sliders">
      <label>
        <span>溶质质量 / g</span>
        <input v-model.number="soluteMass" type="range" min="1" max="40" step="1" />
        <span class="val">{{ soluteMass }} g</span>
      </label>
      <label>
        <span>溶剂（水）质量 / g</span>
        <input v-model.number="waterMass" type="range" min="10" max="200" step="5" />
        <span class="val">{{ waterMass }} g</span>
      </label>
    </div>
    <div v-if="view === 'dilute'" class="sliders">
      <label>
        <span>加入水的质量 / g</span>
        <input v-model.number="diluteAdd" type="range" min="0" max="300" step="10" />
        <span class="val">{{ diluteAdd }} g</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="溶质质量分数计算、加水稀释、配制氯化钠溶液步骤与量筒读数误差交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">溶质的质量分数：{{ views.find((v) => v.id === view)!.label }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">{{ view === 'calc' ? `ω = ${omega.toFixed(1)}%` : view === 'dilute' ? `稀释后 ω = ${diluteOmega.toFixed(1)}%` : view === 'prep' ? `第 ${activeStep + 1} / 5 步` : `实际 ${actualVol} mL · 读数 47 mL` }}</text>

      <g v-if="view === 'calc'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">把 {{ soluteMass }} g 溶质完全溶于 {{ waterMass }} g 水中</text>
        <text x="220" y="142" text-anchor="middle" class="jc-warn" font-size="26" font-weight="700">ω = {{ omega.toFixed(1) }}%</text>
        <text x="70" y="168" class="jc-title" font-size="10">溶质 {{ soluteMass }} g</text>
        <text x="370" y="168" text-anchor="end" class="jc-accent" font-size="10">水 {{ waterMass }} g</text>
        <rect x="70" y="180" :width="barW * soluteRatio" height="34" rx="4" class="jc-fill-warn" />
        <rect :x="70 + barW * soluteRatio" y="180" :width="barW * (1 - soluteRatio)" height="34" rx="4" class="jc-water" />
        <text x="220" y="228" text-anchor="middle" class="jc-txt" font-size="10.5">溶质质量分数 = 溶质质量 / 溶液质量 × 100%</text>
        <text x="220" y="250" text-anchor="middle" class="jc-txt" font-size="10.5">= {{ soluteMass }} g / ({{ soluteMass }} g + {{ waterMass }} g) × 100%</text>
        <text x="220" y="274" text-anchor="middle" class="jc-warn" font-size="11" font-weight="700">= {{ soluteMass }} / {{ solutionMass }} × 100% = {{ omega.toFixed(1) }}%</text>
        <text x="220" y="302" text-anchor="middle" class="jc-muted" font-size="9.5">每 100 g 该溶液中含有 {{ omega.toFixed(1) }} g 溶质</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">数据与公式</text>
        <text x="460" y="116" class="jc-txt" font-size="10">溶质质量：{{ soluteMass }} g</text>
        <text x="460" y="134" class="jc-txt" font-size="10">溶剂质量：{{ waterMass }} g</text>
        <text x="460" y="152" class="jc-txt" font-size="10">溶液质量：{{ solutionMass }} g</text>
        <text x="460" y="170" class="jc-warn" font-size="11" font-weight="700">ω = {{ omega.toFixed(1) }}%</text>
        <rect x="458" y="186" width="176" height="122" rx="8" class="jc-callout" />
        <text x="468" y="204" class="jc-accent" font-size="10">变形公式</text>
        <text x="468" y="222" class="jc-muted" font-size="9">m溶质 = m溶液 × ω</text>
        <text x="468" y="238" class="jc-muted" font-size="9">m溶液 = m溶质 ÷ ω</text>
        <text x="468" y="254" class="jc-muted" font-size="9">m溶剂 = m溶液 − m溶质</text>
        <text x="468" y="276" class="jc-title" font-size="9.5">注意</text>
        <text x="468" y="292" class="jc-muted" font-size="9">ω 是溶质与溶液的质量比，不是与溶剂之比</text>
      </g>

      <g v-else-if="view === 'dilute'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">向 100 g 20% 的氯化钠溶液中加水稀释：溶质质量不变</text>

        <rect x="46" y="120" width="112" height="150" rx="8" class="jc-glass" />
        <rect x="50" y="150" width="104" height="116" rx="5" class="jc-water" />
        <circle v-for="i in 10" :key="'a' + i" :cx="58 + ((i * 31) % 84)" :cy="256 - ((i * 19) % 92)" r="2.6" class="jc-dot-warn" />
        <text x="102" y="112" text-anchor="middle" class="jc-title" font-size="10">稀释前 100 g</text>
        <text x="102" y="290" text-anchor="middle" class="jc-accent" font-size="10">ω = 20%</text>

        <line x1="176" y1="190" x2="234" y2="190" class="jc-line-accent" />
        <polygon points="234,184 248,190 234,196" class="jc-arrow-warn" />
        <text x="206" y="172" text-anchor="middle" class="jc-warn" font-size="9.5">加水</text>
        <text x="206" y="212" text-anchor="middle" class="jc-txt" font-size="10">+{{ diluteAdd }} g</text>

        <rect x="250" y="110" width="140" height="160" rx="8" class="jc-glass" />
        <rect x="254" :y="266 - diluteHeight" width="132" :height="diluteHeight" rx="5" class="jc-water" />
        <circle v-for="i in 16" :key="'b' + i" :cx="264 + ((i * 37) % 112)" :cy="258 - ((i * 23) % Math.max(20, diluteHeight - 14))" r="2.4" class="jc-dot-warn" />
        <text x="320" y="102" text-anchor="middle" class="jc-title" font-size="10">稀释后 {{ diluteMass }} g</text>
        <text x="320" y="290" text-anchor="middle" class="jc-accent" font-size="10">ω = {{ diluteOmega.toFixed(1) }}%</text>
        <g v-if="diluteAdd > 0">
          <circle v-for="i in 4" :key="'d' + i" :cx="300 + i * 12" :cy="82 + ((p + i * 0.25) % 1) * 26" r="3" class="jc-dot-accent" />
        </g>
        <text x="28" y="312" class="jc-muted" font-size="9.5">溶质：20 g（不变）；水：80 g + {{ diluteAdd }} g；溶液：{{ diluteMass }} g</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">加水稀释计算</text>
        <text x="460" y="116" class="jc-title" font-size="10">稀释前</text>
        <text x="460" y="132" class="jc-txt" font-size="9.5">溶液 100 g，ω = 20%</text>
        <text x="460" y="148" class="jc-txt" font-size="9.5">溶质 20 g，溶剂水 80 g</text>
        <text x="460" y="170" class="jc-title" font-size="10">加水</text>
        <text x="460" y="186" class="jc-txt" font-size="9.5">加入水 {{ diluteAdd }} g</text>
        <text x="460" y="208" class="jc-title" font-size="10">稀释后</text>
        <text x="460" y="224" class="jc-txt" font-size="9.5">溶液 {{ diluteMass }} g，溶质 20 g</text>
        <text x="460" y="242" class="jc-warn" font-size="11" font-weight="700">ω = 20 / {{ diluteMass }} × 100% = {{ diluteOmega.toFixed(1) }}%</text>
        <rect x="458" y="256" width="176" height="54" rx="8" class="jc-callout" />
        <text x="468" y="274" class="jc-accent" font-size="9.5">依据</text>
        <text x="468" y="290" class="jc-muted" font-size="9">m浓 × ω浓 = m稀 × ω稀</text>
        <text x="468" y="304" class="jc-muted" font-size="9">稀释时溶质质量保持不变</text>
      </g>

      <g v-else-if="view === 'prep'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">配制 50 g 溶质质量分数为 6% 的氯化钠溶液（点击步骤或播放自动演示）</text>

        <g v-for="(s, i) in steps" :key="s.name">
          <rect :x="20 + i * 80" y="102" width="74" height="86" rx="9" :class="activeStep === i ? 'jc-chip on' : 'jc-chip'" />
          <text :x="57 + i * 80" y="124" text-anchor="middle" :class="activeStep === i ? 'jc-title' : 'jc-muted'" font-size="10" font-weight="700">{{ i + 1 }}. {{ s.name }}</text>
          <text :x="57 + i * 80" y="152" text-anchor="middle" :class="activeStep === i ? 'jc-warn' : 'jc-txt'" font-size="9.5">{{ s.glyph }}</text>
          <text :x="57 + i * 80" y="176" text-anchor="middle" :class="i < activeStep ? 'jc-good' : 'jc-muted'" font-size="10">{{ i < activeStep ? '已完成' : i === activeStep ? '进行中' : '待操作' }}</text>
        </g>

        <rect x="20" y="200" width="394" height="104" rx="9" class="jc-panel" />
        <text x="36" y="222" class="jc-accent" font-size="11" font-weight="700">第 {{ activeStep + 1 }} 步：{{ curStep.name }}</text>
        <text x="36" y="244" class="jc-txt" font-size="10">{{ curStep.line1 }}</text>
        <text x="36" y="264" class="jc-txt" font-size="10">{{ curStep.line2 }}</text>
        <text x="36" y="288" class="jc-muted" font-size="9.5">提示：{{ curStep.tip }}</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">仪器与数据</text>
        <text x="460" y="116" class="jc-title" font-size="10">主要仪器</text>
        <text x="460" y="132" class="jc-muted" font-size="9">托盘天平、药匙、量筒、胶头滴管、</text>
        <text x="460" y="147" class="jc-muted" font-size="9">烧杯、玻璃棒、细口瓶</text>
        <text x="460" y="170" class="jc-title" font-size="10">计算</text>
        <text x="460" y="186" class="jc-txt" font-size="9.5">NaCl：50 g × 6% = 3 g</text>
        <text x="460" y="202" class="jc-txt" font-size="9.5">水：50 g − 3 g = 47 g（47 mL）</text>
        <text x="460" y="224" class="jc-title" font-size="10">误差分析</text>
        <rect x="458" y="234" width="176" height="76" rx="8" class="jc-callout" />
        <text x="468" y="252" class="jc-muted" font-size="9">量水仰视：水偏多 → ω 偏小</text>
        <text x="468" y="268" class="jc-muted" font-size="9">量水俯视：水偏少 → ω 偏大</text>
        <text x="468" y="284" class="jc-muted" font-size="9">NaCl 不纯、洒落 → ω 偏小</text>
        <text x="468" y="300" class="jc-muted" font-size="9">烧杯内壁有水 → ω 偏小</text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">量取 47 mL 水：视线与凹液面最低处保持水平才准确</text>

        <rect x="134" y="276" width="102" height="8" rx="3" class="jc-chip" />
        <rect x="140" y="98" width="90" height="180" rx="8" class="jc-glass" />
        <rect x="144" :y="yAct" width="82" :height="272 - yAct" rx="4" class="jc-water" />
        <ellipse cx="185" :cy="yAct" rx="41" ry="3.5" class="jc-water" />
        <line x1="140" :y1="yRead" x2="230" :y2="yRead" class="jc-dash" />
        <g v-for="v in [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50]" :key="v">
          <line x1="230" :y1="yFor(v)" :x2="v % 10 === 0 ? 240 : 236" :y2="yFor(v)" class="jc-line-muted" />
          <text v-if="v % 10 === 0" x="244" :y="yFor(v) + 3" class="jc-muted" font-size="8">{{ v }}</text>
        </g>
        <text x="244" y="284" class="jc-muted" font-size="8">mL</text>

        <line x1="76" :y1="eyeY" x2="190" :y2="yAct" class="jc-line-accent" />
        <line x1="190" :y1="yAct" x2="232" :y2="yFar" class="jc-dash" />
        <circle cx="140" :cy="yRead" r="4.5" class="jc-dot-warn" />
        <ellipse cx="64" :cy="eyeY" rx="14" ry="8" class="jc-fill-accent" />
        <circle cx="66" :cy="eyeY" r="3.5" class="jc-dot-bad" />
        <text x="64" :y="eyeY - 16" text-anchor="middle" class="jc-warn" font-size="10" font-weight="700">{{ modes.find((m) => m.id === mode)!.label }}</text>
        <text x="150" :y="yRead - 7" class="jc-warn" font-size="9">读数 47 mL</text>

        <text x="262" y="122" class="jc-title" font-size="11">{{ modes.find((m) => m.id === mode)!.label }}读数</text>
        <text x="262" y="148" class="jc-accent" font-size="13" font-weight="700">读数：{{ READ }} mL</text>
        <text x="262" y="172" class="jc-txt" font-size="11">实际体积：{{ actualVol }} mL</text>
        <text x="262" y="196" :class="readingVerdict.cls" font-size="10" font-weight="700">{{ mode === 'level' ? '视线水平，读数准确' : mode === 'down' ? '读数偏大，实际水量偏少' : '读数偏小，实际水量偏多' }}</text>
        <text x="262" y="220" class="jc-txt" font-size="10">配得溶液 ω = 3 / (3 + {{ actualVol }}) = {{ prepOmega.toFixed(1) }}%</text>
        <text x="262" y="242" :class="mode === 'down' ? 'jc-bad' : mode === 'up' ? 'jc-warn' : 'jc-good'" font-size="10">比较目标 6.0%：{{ mode === 'down' ? '偏大' : mode === 'up' ? '偏小' : '相同' }}</text>
        <text x="262" y="272" class="jc-muted" font-size="9">俯视：视线从上方斜向下，读数偏大</text>
        <text x="262" y="288" class="jc-muted" font-size="9">仰视：视线从下方斜向上，读数偏小</text>
        <text x="262" y="304" class="jc-muted" font-size="9">读数时不能把量筒举高，也不能俯身低头</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">量筒读数误差</text>
        <text x="460" y="116" class="jc-title" font-size="10">正确操作</text>
        <text x="460" y="133" class="jc-muted" font-size="9">量筒放平，视线与凹液面最低处平齐</text>
        <text x="460" y="150" class="jc-muted" font-size="9">读数应读到 1 mL（如 47 mL）</text>
        <text x="460" y="174" class="jc-title" font-size="10">三种情况</text>
        <text x="460" y="192" class="jc-good" font-size="9.5">平视：读数 = 实际体积</text>
        <text x="460" y="210" class="jc-bad" font-size="9.5">俯视：读数偏大，实际偏小</text>
        <text x="460" y="228" class="jc-warn" font-size="9.5">仰视：读数偏小，实际偏大</text>
        <rect x="458" y="244" width="176" height="66" rx="8" class="jc-callout" />
        <text x="468" y="262" class="jc-accent" font-size="9.5">对溶质质量分数的影响</text>
        <text x="468" y="280" class="jc-muted" font-size="9">若按读数 47 mL 计算 ω = 6.0%：</text>
        <text x="468" y="296" :class="readingVerdict.cls" font-size="9">{{ readingVerdict.text }}</text>
      </g>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">{{ summary.a }}</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">{{ summary.b }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ views.find((v) => v.id === view)!.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="view === 'reading' && mode === 'down' ? 'bad' : view === 'reading' && mode === 'up' ? 'warn' : 'ok'">
      <b>{{ views.find((v) => v.id === view)!.label }}：</b>
      <span>{{ summary.a }}</span>
    </div>
    <div class="note">
      溶质质量分数 = 溶质质量 / 溶液质量 × 100%，是溶质质量与溶液质量之比。加水稀释前后溶质质量不变。配制一定溶质质量分数的溶液步骤：计算 → 称量（托盘天平称溶质）→ 量取（量筒量水，接近刻度用胶头滴管）→ 溶解（烧杯中用玻璃棒搅拌）→ 装瓶贴标签。量取水时俯视读数偏大、实际水偏少，所配溶液溶质质量分数偏大；仰视则相反。
    </div>
  </div>
</template>
