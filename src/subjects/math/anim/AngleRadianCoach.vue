<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'

type Tab = 'sector' | 'angles'
const tab = ref<Tab>('sector')

interface OptionItem {
  key: string
  text: string
}

/* ================= 例 1：扇形周长、面积与弓形 ================= */
const SEC_OX = 200
const SEC_OY = 244
const SEC_R = 148
const SEC_ALPHA = (2 * Math.PI) / 3
const secDraw = ref(1)
const secPlaying = ref(false)
const secStep = ref(0)
let secRaf = 0
const secAngle = computed(() => SEC_ALPHA * secDraw.value)
const secA = { x: SEC_OX + SEC_R, y: SEC_OY }
const secB = computed(() => ({
  x: SEC_OX + SEC_R * Math.cos(secAngle.value),
  y: SEC_OY - SEC_R * Math.sin(secAngle.value)
}))
const secLarge = computed(() => (secAngle.value > Math.PI ? 1 : 0))
const secArcPath = computed(
  () =>
    `M ${secA.x} ${secA.y} A ${SEC_R} ${SEC_R} 0 ${secLarge.value} 0 ${secB.value.x.toFixed(1)} ${secB.value.y.toFixed(1)}`
)
const secSectorPath = computed(
  () =>
    `M ${SEC_OX} ${SEC_OY} L ${secA.x} ${secA.y} A ${SEC_R} ${SEC_R} 0 ${secLarge.value} 0 ${secB.value.x.toFixed(1)} ${secB.value.y.toFixed(1)} Z`
)
const secTriPath = computed(
  () =>
    `M ${SEC_OX} ${SEC_OY} L ${secA.x} ${secA.y} L ${secB.value.x.toFixed(1)} ${secB.value.y.toFixed(1)} Z`
)
const secBowPath = computed(
  () =>
    `M ${secA.x} ${secA.y} A ${SEC_R} ${SEC_R} 0 ${secLarge.value} 0 ${secB.value.x.toFixed(1)} ${secB.value.y.toFixed(1)} Z`
)
const secBLabel = { x: SEC_OX + SEC_R * Math.cos(SEC_ALPHA), y: SEC_OY - SEC_R * Math.sin(SEC_ALPHA) }
const secArcMid = { x: SEC_OX + (SEC_R + 26) * Math.cos(SEC_ALPHA / 2), y: SEC_OY - (SEC_R + 26) * Math.sin(SEC_ALPHA / 2) }
function stopSec() {
  secPlaying.value = false
  if (secRaf) cancelAnimationFrame(secRaf)
  secRaf = 0
}
function playSec() {
  stopSec()
  secDraw.value = 0
  secPlaying.value = true
  const start = performance.now()
  const dur = 850
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / dur)
    secDraw.value = 1 - Math.pow(1 - k, 3)
    if (k < 1) secRaf = requestAnimationFrame(step)
    else {
      secDraw.value = 1
      secPlaying.value = false
      secRaf = 0
    }
  }
  secRaf = requestAnimationFrame(step)
}
function secReset() {
  stopSec()
  secDraw.value = 1
  secStep.value = 0
}
const secSteps = [
  '① 扇形周长 = 弧长 + 2×半径，所以 l = (4π/3 + 4) − 2×2 = 4π/3 dm。',
  '② 圆心角 α = l/r = (4π/3)/2 = 2π/3 rad = 120°。',
  '③ 扇形面积 S扇 = ½lr = ½×(4π/3)×2 = 4π/3 dm²。',
  '④ 三角形 OAB 的面积 S△ = ½r²sinα = ½×2²×sin120° = √3 dm²。',
  '⑤ 弓形面积 S弓 = S扇 − S△ = (4π/3 − √3) dm²。方法：圆心角小于 π 时，弓形 = 扇形 − 等腰三角形。'
]
function setSecStep(i: number) {
  secStep.value = Math.max(0, Math.min(secSteps.length - 1, i))
  stopSec()
  secDraw.value = 1
}

/* ================= 例 2：终边相同角、象限与对称 ================= */
const angOptions: OptionItem[] = [
  { key: 'A', text: '−7π/6 是第二象限角' },
  { key: 'B', text: '与 −2024° 角终边相同的最小正角是 136°' },
  { key: 'C', text: '终边在直线 y = −x 上的角 α 的取值集合可表示为 {α | α = k·360° − 45°，k∈Z}' },
  { key: 'D', text: '若 α 和 β 的终边关于 y 轴对称，则 α 和 β 的关系可以表示为 α + β = (2k + 1)·180°（k∈Z）' }
]
const angSel = ref<string[]>([])
const angChecked = ref(false)
const angOk = computed(() => [...angSel.value].sort().join('') === 'ABD')
function toggleAng(key: string) {
  const i = angSel.value.indexOf(key)
  if (i >= 0) angSel.value.splice(i, 1)
  else angSel.value.push(key)
  angChecked.value = false
}
type AngCase = 'A' | 'B' | 'C' | 'D'
const ANG_CASES: AngCase[] = ['A', 'B', 'C', 'D']
const ANG_CASE_BY_STEP: AngCase[] = ['A', 'B', 'C', 'D', 'D']
const angCase = ref<AngCase>('A')
const angStep = ref(0)
const symDeg = ref(30)
function setAngStep(i: number) {
  const s = Math.max(0, Math.min(angSteps.length - 1, i))
  angStep.value = s
  angCase.value = ANG_CASE_BY_STEP[s]
}
const angSteps = [
  '① A：−7π/6 = −210°，加上 360° 得 150°，终边在第二象限，A 正确。',
  '② B：−2024° + 6×360° = 136°，在 0°~360° 内且终边相同，最小正角是 136°，B 正确。',
  '③ C：直线 y = −x 包含两条射线，对应 135° 和 315°（−45°）；{k·360° − 45°} 只表示 −45° 一条射线，漏掉 135°，C 错误。',
  '④ D：关于 y 轴对称的两终边对应角满足 β = 180° − α + 2k·360°，所以 α + β = (2k + 1)·180°（k∈Z），D 正确。',
  '⑤ 答案 ABD。方法：终边相同的角相差 360° 的整数倍；一条直线包含两条射线，周期为 180°；关于 y 轴对称的两角和为 180° 的奇数倍。'
]
const ANG_CX = 218
const ANG_CY = 180
const ANG_R = 116
function angPt(deg: number, r = ANG_R) {
  const rad = (deg * Math.PI) / 180
  return { x: ANG_CX + r * Math.cos(rad), y: ANG_CY - r * Math.sin(rad) }
}
function arcPath(deg: number, r: number) {
  if (Math.abs(deg) < 0.01) return ''
  const p = angPt(deg, r)
  const large = Math.abs(deg) > 180 ? 1 : 0
  const sweep = deg >= 0 ? 0 : 1
  return `M ${ANG_CX + r} ${ANG_CY} A ${r} ${r} 0 ${large} ${sweep} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
}
const angRay = computed(() => {
  if (angCase.value === 'A') return { deg: 150, label: '150°（与 −210° 同终边）' }
  if (angCase.value === 'B') return { deg: 136, label: '136°' }
  if (angCase.value === 'D') return { deg: symDeg.value, label: `α = ${symDeg.value}°` }
  return { deg: -45, label: '−45°' }
})
const angArrow = computed(() => angPt(angRay.value.deg, ANG_R))
const angArc = computed(() => arcPath(angRay.value.deg, 36))
const symBetaPt = computed(() => angPt(180 - symDeg.value, ANG_R))
const symAlphaPt = computed(() => angPt(symDeg.value, ANG_R))
const symBetaArc = computed(() => arcPath(180 - symDeg.value, 52))
const angReadout = computed(() => {
  if (angCase.value === 'A') {
    return ['−7π/6 = −210°，与 150° 终边相同', '150° 在第二象限', 'A 正确 ✓']
  }
  if (angCase.value === 'B') {
    return ['−2024° + 6×360° = 136°', '136° 在第二象限，是终边相同的最小正角', 'B 正确 ✓']
  }
  if (angCase.value === 'C') {
    return ['直线 y = −x 含有两条射线：135° 与 315°（−45°）', 'k·360° − 45° 只表示 315° 这一条射线', '漏掉 135°，C 错误 ✗']
  }
  return [
    `α = ${symDeg.value}°，β = 180° − α = ${180 - symDeg.value}°`,
    'α + β = 180° = (2k + 1)·180°（k = 0）',
    'D 正确 ✓'
  ]
})

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => narrationAudio('angle-radian-coach', tab.value, 5))
function onNarrationStart() {
  if (tab.value === 'sector') {
    secReset()
  } else {
    setAngStep(0)
    angSel.value = []
    angChecked.value = false
  }
}
function onNarrationStep(step: number) {
  const s = Math.min(step, 4)
  if (tab.value === 'sector') setSecStep(s)
  else setAngStep(s)
}
watch(tab, () => {
  stopSec()
})
onBeforeUnmount(() => {
  stopSec()
})
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">任意角与弧度制 · 例题精讲</span>
      <span class="sub">扇形与弓形计算、终边相同角与对称：动画、分步解析与语音讲解</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'sector' }" @click="tab = 'sector'">例 1 · 扇形与弓形</button>
      <button :class="{ on: tab === 'angles' }" @click="tab = 'angles'">例 2 · 终边与对称</button>
    </div>

    <NarrationButton :srcs="narrationSrcs" @start="onNarrationStart" @step="onNarrationStep" />

    <!-- ============ 例 1：扇形与弓形 ============ -->
    <template v-if="tab === 'sector'">
      <div class="qbox">
        <div class="qtitle">
          例 1 一个半径为 2 dm 的扇形，它的周长是 (4π/3 + 4) dm，则这个扇形所含弓形的面积是____dm²。
        </div>
      </div>

      <div class="formula">扇形周长 = l + 2r；弓形面积 = S扇 − S△OAB</div>
      <svg viewBox="0 0 640 310" role="img" aria-label="扇形与弓形面积动画">
        <!-- 扇形底色 -->
        <path :d="secSectorPath" fill="#3b82f6" :opacity="secStep === 2 ? 0.36 : 0.14" />
        <!-- 弓形高亮 -->
        <path v-if="secDraw > 0.99" :d="secBowPath" fill="#22c55e" :opacity="secStep === 4 ? 0.7 : 0.22" stroke="#22c55e" :stroke-width="secStep === 4 ? 3 : 1" />
        <!-- 三角形高亮 -->
        <path v-if="secDraw > 0.99" :d="secTriPath" fill="#f59e0b" :opacity="secStep === 3 ? 0.55 : 0.16" />
        <!-- 半径 -->
        <line :x1="SEC_OX" :y1="SEC_OY" :x2="secA.x" :y2="secA.y" stroke="#93c5fd" stroke-width="2.5" />
        <line :x1="SEC_OX" :y1="SEC_OY" :x2="secB.x" :y2="secB.y" stroke="#93c5fd" stroke-width="2.5" />
        <!-- 弧 -->
        <path :d="secArcPath" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" />
        <!-- 弦 AB -->
        <line v-if="secDraw > 0.99" :x1="secA.x" :y1="secA.y" :x2="secBLabel.x" :y2="secBLabel.y" stroke="#f87171" stroke-width="2.5" stroke-dasharray="6 4" />
        <!-- 角度弧 -->
        <path
          v-if="secDraw > 0.05"
          :d="`M ${SEC_OX + 38} ${SEC_OY} A 38 38 0 0 0 ${SEC_OX + 38 * Math.cos(secAngle)} ${SEC_OY - 38 * Math.sin(secAngle)}`"
          fill="none"
          stroke="#fbbf24"
          stroke-width="2"
        />
        <text :x="SEC_OX + 46" :y="SEC_OY - 14" font-size="12" fill="#fbbf24">α = {{ secDraw > 0.99 ? '120°' : Math.round((secAngle * 180) / Math.PI) + '°' }}</text>
        <!-- 顶点标注 -->
        <circle :cx="SEC_OX" :cy="SEC_OY" r="4" fill="#e2e8f0" />
        <text :x="SEC_OX - 14" :y="SEC_OY + 16" font-size="12" fill="#e2e8f0">O</text>
        <circle :cx="secA.x" :cy="secA.y" r="4" fill="#e2e8f0" />
        <text :x="secA.x + 6" :y="secA.y + 18" font-size="12" fill="#e2e8f0">A</text>
        <circle v-if="secDraw > 0.99" :cx="secBLabel.x" :cy="secBLabel.y" r="4" fill="#e2e8f0" />
        <text v-if="secDraw > 0.99" :x="secBLabel.x - 18" :y="secBLabel.y - 8" font-size="12" fill="#e2e8f0">B</text>
        <text v-if="secDraw > 0.99" :x="(SEC_OX + secA.x) / 2" :y="SEC_OY + 20" text-anchor="middle" font-size="11" fill="#bfdbfe">r = 2 dm</text>
        <text v-if="secDraw > 0.99" :x="(SEC_OX + secBLabel.x) / 2 - 24" :y="(SEC_OY + secBLabel.y) / 2 + 4" text-anchor="end" font-size="11" fill="#bfdbfe">r = 2 dm</text>
        <text v-if="secDraw > 0.99" :x="secArcMid.x" :y="secArcMid.y" text-anchor="middle" font-size="12" font-weight="700" fill="#fbbf24">弧长 l = 4π/3 dm</text>
        <!-- 右侧信息 -->
        <text x="420" y="58" font-size="12" fill="#93c5fd">扇形面积</text>
        <text x="420" y="82" font-size="14" font-weight="700" fill="#60a5fa">S扇 = ½lr = 4π/3 dm²</text>
        <text x="420" y="126" font-size="12" fill="#fbbf24">三角形 OAB</text>
        <text x="420" y="150" font-size="14" font-weight="700" fill="#fbbf24">S△ = ½r²sin120° = √3 dm²</text>
        <text x="420" y="198" font-size="12" fill="#86efac">弓形（弧 AB 与弦 AB 围成）</text>
        <text x="420" y="224" font-size="15" font-weight="700" fill="#86efac">S弓 = 4π/3 − √3 dm²</text>
        <text x="420" y="270" font-size="11" fill="#94a3b8">阴影：扇形（蓝）/ 三角形（橙）/ 弓形（绿）</text>
      </svg>

      <div class="readout">
        <span :class="{ 'ok-text': secStep === 0 }">l = 周长 − 2r = 4π/3 dm</span>
        <span :class="{ 'ok-text': secStep === 1 }">α = l/r = 2π/3 rad = 120°</span>
        <span :class="{ 'ok-text': secStep === 2 }">S扇 = ½lr = 4π/3 dm²</span>
        <span :class="{ 'ok-text': secStep === 3 }">S△ = ½r²sinα = √3 dm²</span>
        <span :class="{ 'ok-text': secStep === 4 }">S弓 = 4π/3 − √3 dm²</span>
      </div>
      <div class="picks">
        <button @click="playSec" :disabled="secPlaying">{{ secPlaying ? '绘制中…' : '▶ 重播扇形绘制' }}</button>
        <button @click="secReset">↺ 重置</button>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>4π/3 − √3</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          扇形周长 = 弧长 + 2×半径，所以 l = (4π/3 + 4) − 2×2 = 4π/3 dm；圆心角 α = l/r = (4π/3)/2 = 2π/3 rad = 120°。扇形面积 S扇 = ½lr = ½×(4π/3)×2 = 4π/3 dm²；三角形 OAB 的面积 S△ = ½r²sinα = ½×2²×sin120° = √3 dm²。弓形面积 S弓 = S扇 − S△ = 4π/3 − √3 dm²。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in secSteps" :key="s" class="step" :class="{ active: i === secStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="secStep === 0" @click="setSecStep(secStep - 1)">上一步</button>
        <button :disabled="secStep >= secSteps.length - 1" @click="setSecStep(secStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>扇形问题先找三个量 r、l、α（α 必须用弧度），“知二求一”：l = |α|r，S = ½lr = ½|α|r²。弓形由弧和弦围成：圆心角小于 π 时 S弓 = S扇 − S△；弓形面积与扇形、三角形的面积差就是扇形高亮区域去掉橙色三角形后剩下的绿色部分。</span>
      </div>
    </template>

    <!-- ============ 例 2：终边与对称 ============ -->
    <template v-else>
      <div class="qbox">
        <div class="qtitle">
          例 2（多选）下列结论正确的是（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in angOptions"
            :key="o.key"
            :class="{ on: angSel.includes(o.key) }"
            @click="toggleAng(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!angSel.length" @click="angChecked = true">提交答案</button>
        </div>
        <div v-if="angChecked" class="row" :class="angOk ? 'ok' : 'bad'">
          <b>{{ angOk ? '回答正确！答案 ABD' : '再想一想：C 选项漏掉了直线 y = −x 的另一条射线' }}</b>
          <span>终边相同的角相差 360° 的整数倍；直线 y = −x 含 135° 和 −45° 两条射线；关于 y 轴对称的两终边对应角之和为 180° 的奇数倍。</span>
        </div>
      </div>

      <div class="formula">{{ angReadout[0] }}</div>
      <div class="picks">
        <button v-for="c in ANG_CASES" :key="c" :class="{ on: angCase === c }" @click="angCase = c">
          选项 {{ c }}
        </button>
      </div>
      <svg viewBox="0 0 640 330" role="img" aria-label="任意角终边与对称动画">
        <defs>
          <marker id="arc-arrow-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" />
          </marker>
          <marker id="arc-arrow-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
          <marker id="arc-arrow-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f472b6" />
          </marker>
        </defs>
        <!-- 象限底色 -->
        <path v-if="angCase === 'A' || angCase === 'B'" :d="`M ${ANG_CX} ${ANG_CY} L ${ANG_CX} ${ANG_CY - ANG_R} A ${ANG_R} ${ANG_R} 0 0 0 ${ANG_CX - ANG_R} ${ANG_CY} Z`" fill="#f59e0b" opacity="0.16" />
        <path v-if="angCase === 'D'" :d="`M ${ANG_CX} ${ANG_CY} L ${ANG_CX} ${ANG_CY - ANG_R} A ${ANG_R} ${ANG_R} 0 0 0 ${ANG_CX - ANG_R} ${ANG_CY} Z`" fill="#f472b6" opacity="0.14" />
        <path v-if="angCase === 'D'" :d="`M ${ANG_CX} ${ANG_CY} L ${ANG_CX} ${ANG_CY - ANG_R} A ${ANG_R} ${ANG_R} 0 0 1 ${ANG_CX + ANG_R} ${ANG_CY} Z`" fill="#34d399" opacity="0.1" />
        <!-- 坐标轴与单位圆 -->
        <line :x1="ANG_CX - ANG_R - 26" :y1="ANG_CY" :x2="ANG_CX + ANG_R + 34" :y2="ANG_CY" stroke="#94a3b8" stroke-width="1.8" />
        <line :x1="ANG_CX" :y1="ANG_CY + ANG_R + 24" :x2="ANG_CX" :y2="ANG_CY - ANG_R - 26" stroke="#94a3b8" stroke-width="1.8" />
        <text :x="ANG_CX + ANG_R + 38" :y="ANG_CY + 5" font-size="12" fill="#94a3b8">x</text>
        <text :x="ANG_CX + 6" :y="ANG_CY - ANG_R - 28" font-size="12" fill="#94a3b8">y</text>
        <text :x="ANG_CX - 12" :y="ANG_CY + 16" font-size="11" fill="#94a3b8">O</text>
        <circle :cx="ANG_CX" :cy="ANG_CY" :r="ANG_R" fill="none" stroke="#64748b" stroke-width="1.8" />
        <text :x="ANG_CX + 46" :y="ANG_CY - 46" font-size="10" fill="#64748b">第一象限</text>
        <text :x="ANG_CX - 74" :y="ANG_CY - 46" font-size="10" fill="#64748b">第二象限</text>
        <text :x="ANG_CX - 74" :y="ANG_CY + 58" font-size="10" fill="#64748b">第三象限</text>
        <text :x="ANG_CX + 46" :y="ANG_CY + 58" font-size="10" fill="#64748b">第四象限</text>

        <!-- A / B：单终边 -->
        <template v-if="angCase === 'A' || angCase === 'B'">
          <path :d="angArc" fill="none" stroke="#60a5fa" stroke-width="2.5" />
          <line :x1="ANG_CX" :y1="ANG_CY" :x2="angArrow.x" :y2="angArrow.y" stroke="#60a5fa" stroke-width="3.5" marker-end="url(#arc-arrow-b)" />
          <circle :cx="angArrow.x" :cy="angArrow.y" r="6" fill="#60a5fa" />
          <text :x="angArrow.x - 14" :y="angArrow.y - 16" text-anchor="end" font-size="12" font-weight="700" fill="#93c5fd">{{ angRay.label }}</text>
        </template>

        <!-- C：直线 y = −x 的两条射线 -->
        <template v-if="angCase === 'C'">
          <line :x1="ANG_CX - ANG_R / Math.SQRT2" :y1="ANG_CY - ANG_R / Math.SQRT2" :x2="ANG_CX + ANG_R / Math.SQRT2" :y2="ANG_CY + ANG_R / Math.SQRT2" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4" />
          <!-- 被集合覆盖的 −45° 射线 -->
          <line :x1="ANG_CX" :y1="ANG_CY" :x2="ANG_CX + ANG_R / Math.SQRT2" :y2="ANG_CY + ANG_R / Math.SQRT2" stroke="#34d399" stroke-width="3.5" marker-end="url(#arc-arrow-g)" />
          <circle :cx="ANG_CX + ANG_R / Math.SQRT2" :cy="ANG_CY + ANG_R / Math.SQRT2" r="6" fill="#34d399" />
          <text :x="ANG_CX + 88" :y="ANG_CY + 72" font-size="11" fill="#86efac">−45° 射线：k·360° − 45° 包含 ✓</text>
          <!-- 漏掉的 135° 射线 -->
          <line :x1="ANG_CX" :y1="ANG_CY" :x2="ANG_CX - ANG_R / Math.SQRT2" :y2="ANG_CY - ANG_R / Math.SQRT2" stroke="#f87171" stroke-width="3.5" stroke-dasharray="7 5" />
          <circle :cx="ANG_CX - ANG_R / Math.SQRT2" :cy="ANG_CY - ANG_R / Math.SQRT2" r="6" fill="#f87171" />
          <text :x="ANG_CX - 96" :y="ANG_CY - 86" text-anchor="middle" font-size="11" fill="#fca5a5">135° 射线：漏掉 ✗</text>
        </template>

        <!-- D：关于 y 轴对称 -->
        <template v-if="angCase === 'D'">
          <line :x1="ANG_CX" :y1="ANG_CY + ANG_R + 10" :x2="ANG_CX" :y2="ANG_CY - ANG_R - 10" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 4" />
          <path :d="arcPath(symDeg, 38)" fill="none" stroke="#34d399" stroke-width="2.5" />
          <path :d="symBetaArc" fill="none" stroke="#f472b6" stroke-width="2.5" />
          <line :x1="ANG_CX" :y1="ANG_CY" :x2="symAlphaPt.x" :y2="symAlphaPt.y" stroke="#34d399" stroke-width="3.5" marker-end="url(#arc-arrow-g)" />
          <line :x1="ANG_CX" :y1="ANG_CY" :x2="symBetaPt.x" :y2="symBetaPt.y" stroke="#f472b6" stroke-width="3.5" marker-end="url(#arc-arrow-p)" />
          <circle :cx="symAlphaPt.x" :cy="symAlphaPt.y" r="6" fill="#34d399" />
          <circle :cx="symBetaPt.x" :cy="symBetaPt.y" r="6" fill="#f472b6" />
          <text :x="symAlphaPt.x + 12" :y="symAlphaPt.y - 8" font-size="12" font-weight="700" fill="#86efac">α = {{ symDeg }}°</text>
          <text :x="symBetaPt.x - 12" :y="symBetaPt.y - 8" text-anchor="end" font-size="12" font-weight="700" fill="#fbcfe8">β = {{ 180 - symDeg }}°</text>
          <text :x="ANG_CX" :y="ANG_CY + 40" text-anchor="middle" font-size="12" fill="#fbbf24">α + β = 180°</text>
        </template>

        <!-- 右侧信息 -->
        <text x="372" y="64" font-size="12" fill="#93c5fd">当前选项 {{ angCase }}</text>
        <text x="372" y="96" font-size="12" fill="#e2e8f0">{{ angReadout[0] }}</text>
        <text x="372" y="126" font-size="12" fill="#cbd5e1">{{ angReadout[1] }}</text>
        <text x="372" y="162" font-size="13" font-weight="700" :fill="angCase === 'C' ? '#fca5a5' : '#86efac'">{{ angReadout[2] }}</text>
        <text x="372" y="210" font-size="11" fill="#94a3b8">终边相同的角：α + k·360°（k∈Z）</text>
        <text x="372" y="232" font-size="11" fill="#94a3b8">直线 y = −x：135° + k·180°</text>
        <text x="372" y="254" font-size="11" fill="#94a3b8">关于 y 轴对称：β = 180° − α + 2k·360°</text>
      </svg>
      <div v-if="angCase === 'D'" class="sliders">
        <label><span>α = {{ symDeg }}°</span><input v-model.number="symDeg" type="range" min="15" max="75" step="5" /></label>
      </div>

      <div class="readout">
        <span v-for="r in angReadout" :key="r" :class="{ 'ok-text': !r.includes('✗') && !r.includes('漏') && !r.includes('只表示') }">{{ r }}</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>ABD</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          A：−7π/6 = −210°，加上 360° 得 150°，终边在第二象限，正确。<br />
          B：−2024° + 6×360° = 136°，在 0°~360° 内且与 −2024° 终边相同，最小正角是 136°，正确。<br />
          C：直线 y = −x 包含两条射线，终边对应 135° 和 −45°（315°）；{α | α = k·360° − 45°，k∈Z} 只表示 −45° 这一条射线，漏掉了 135°，错误。<br />
          D：终边关于 y 轴对称，则 β = 180° − α + 2k·360°，所以 α + β = 180° + 2k·360° = (2k + 1)·180°（k∈Z），正确。故选 ABD。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in angSteps" :key="s" class="step" :class="{ active: i === angStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="angStep === 0" @click="setAngStep(angStep - 1)">上一步</button>
        <button :disabled="angStep >= angSteps.length - 1" @click="setAngStep(angStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>终边相同的角相差 360° 的整数倍，求最小正角时把角化到 [0°, 360°)；一条直线由两条射线组成（相差 180°），集合写成 k·180° + 基准角才不重不漏；关于 y 轴对称的两终边，对应角之和为 180° 的奇数倍。</span>
      </div>
    </template>

    <p class="note">
      通用思路：弧度制下 l = |α|r、S = ½lr；任意角问题画单位圆，先找终边所在射线或象限，再把角化到 0°~360° 或 −π~π 内判断；注意“直线”包含两条射线，“射线”只有一条。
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
  font-size: 15px;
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
.readout span.ok-text {
  border-color: #22c55e;
  color: #86efac;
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
