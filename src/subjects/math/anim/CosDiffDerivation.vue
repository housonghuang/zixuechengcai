<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { fmtPi } from './graphTicks'

/* ============ 画布几何参数（单位圆） ============ */
const CX = 200
const CY = 200
const R = 125

function rad(deg: number) {
  return (deg * Math.PI) / 180
}
function pt(angleDeg: number, radius = R) {
  const a = rad(angleDeg)
  return { x: CX + radius * Math.cos(a), y: CY - radius * Math.sin(a) }
}
function arcPath(fromDeg: number, toDeg: number, radius: number) {
  if (toDeg - fromDeg <= 0.001) return ''
  const a = pt(fromDeg, radius)
  const b = pt(toDeg, radius)
  const large = toDeg - fromDeg > 180 ? 1 : 0
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${radius} ${radius} 0 ${large} 0 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`
}
function labelPos(angleDeg: number) {
  const a = rad(angleDeg)
  const x = CX + (R + 18) * Math.cos(a)
  const y = CY - (R + 18) * Math.sin(a) + 4
  const c = Math.cos(a)
  const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'
  return { x, y, anchor }
}
function fmtN(v: number) {
  return (Math.abs(v) < 5e-5 ? 0 : v).toFixed(4)
}

/* ============ 参数与推导步骤 ============ */
const alphaDeg = ref(75)
const betaDeg = ref(30)
const step = ref(0)
const rot = ref(0)
const playing = ref(false)

interface StepMeta {
  title: string
  desc: string
  formulas: string[]
}
const STEPS: StepMeta[] = [
  {
    title: '① 单位圆上取点',
    desc: '在单位圆上取 P₁(cosα, sinα)、P₂(cosβ, sinβ)，两条半径的夹角 ∠P₁OP₂ = α − β。',
    formulas: ['P₁(cosα, sinα)，P₂(cosβ, sinβ)', '圆心角 ∠P₁OP₂ = α − β']
  },
  {
    title: '② 用坐标算 |P₁P₂|²',
    desc: '由两点间距离公式，把坐标差平方展开：',
    formulas: [
      '|P₁P₂|² = (cosα − cosβ)² + (sinα − sinβ)²',
      '= cos²α − 2cosαcosβ + cos²β + sin²α − 2sinαsinβ + sin²β',
      '= 2 − 2(cosαcosβ + sinαsinβ)'
    ]
  },
  {
    title: '③ 绕 O 顺时针旋转 β',
    desc: '把整个图形绕原点 O 顺时针旋转 β：P₂ 落到 A(1, 0)，P₁ 落到 P(cos(α−β), sin(α−β))；旋转不改变两点间距离，|P₁P₂| = |AP|。',
    formulas: ['P₂ → A(1, 0)', 'P₁ → P(cos(α−β), sin(α−β))', '旋转保距：|P₁P₂| = |AP|']
  },
  {
    title: '④ 用坐标算 |AP|²',
    desc: '在旋转后的位置再用一次两点间距离公式：',
    formulas: [
      '|AP|² = (cos(α−β) − 1)² + (sin(α−β) − 0)²',
      '= cos²(α−β) − 2cos(α−β) + 1 + sin²(α−β)',
      '= 2 − 2cos(α−β)'
    ]
  },
  {
    title: '⑤ 距离相等，消去 2',
    desc: '两种方法算的是同一段弦长，所以距离平方相等，两边消去 2 再除以 −2：',
    formulas: [
      '2 − 2(cosαcosβ + sinαsinβ) = 2 − 2cos(α−β)',
      '⇒ cos(α−β) = cosαcosβ + sinαsinβ'
    ]
  },
  {
    title: '⑥ 推广：和角与正弦、正切',
    desc: '以 −β 替换 β 得两角和的余弦；再由诱导公式 sinθ = cos(π/2 − θ) 与 tanθ = sinθ/cosθ，可继续推出正弦、正切的和差角公式。',
    formulas: [
      'C(α±β)：cos(α±β) = cosαcosβ ∓ sinαsinβ',
      'S(α±β)：sin(α±β) = sinαcosβ ± cosαsinβ',
      'T(α±β)：tan(α±β) = (tanα ± tanβ) / (1 ∓ tanαtanβ)'
    ]
  }
]

const alpha = computed(() => rad(alphaDeg.value))
const beta = computed(() => rad(betaDeg.value))
const diffDeg = computed(() => alphaDeg.value - betaDeg.value)
const diffRad = computed(() => rad(diffDeg.value))

const cA = computed(() => Math.cos(alpha.value))
const sA = computed(() => Math.sin(alpha.value))
const cB = computed(() => Math.cos(beta.value))
const sB = computed(() => Math.sin(beta.value))
const cosDiff = computed(() => Math.cos(diffRad.value))
const sinDiff = computed(() => Math.sin(diffRad.value))

const distOrig2 = computed(
  () => (cA.value - cB.value) ** 2 + (sA.value - sB.value) ** 2
)
const distRot2 = computed(
  () => (cosDiff.value - 1) ** 2 + sinDiff.value ** 2
)
const rhs = computed(() => cA.value * cB.value + sA.value * sB.value)

const current = computed(() => STEPS[step.value])

/* 保持 α − β ≥ 15°，避免两点重合或顺序颠倒 */
watch(alphaDeg, (a) => {
  if (betaDeg.value > a - 15) betaDeg.value = a - 15
})

/* ============ 旋转动画 ============ */
let raf = 0
let rotFrom = 0
let rotTo = 0
let rotStart = 0
const ROT_DURATION = 900

function cancelRotAnim() {
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
}
function animateRotTo(target: number) {
  cancelRotAnim()
  const from = rot.value
  if (Math.abs(from - target) < 0.01) {
    rot.value = target
    return
  }
  rotFrom = from
  rotTo = target
  rotStart = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - rotStart) / ROT_DURATION)
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
    rot.value = rotFrom + (rotTo - rotFrom) * ease
    if (t < 1) {
      raf = requestAnimationFrame(tick)
    } else {
      raf = 0
      rot.value = rotTo
    }
  }
  raf = requestAnimationFrame(tick)
}

watch(step, (s, prev) => {
  if (s >= 2 && (prev === undefined || prev < 2)) animateRotTo(-betaDeg.value)
  else if (s < 2 && prev !== undefined && prev >= 2) animateRotTo(0)
})
watch(betaDeg, (b) => {
  cancelRotAnim()
  rot.value = step.value >= 2 ? -b : 0
})

const rotated = computed(() => step.value >= 2)
const p1Angle = computed(() => alphaDeg.value + rot.value)
const p2Angle = computed(() => betaDeg.value + rot.value)
const p1 = computed(() => pt(p1Angle.value))
const p2 = computed(() => pt(p2Angle.value))
const p1Label = computed(() => labelPos(p1Angle.value))
const p2Label = computed(() => labelPos(p2Angle.value))

const arcAlpha = computed(() =>
  rotated.value ? '' : arcPath(0, alphaDeg.value, R * 0.46)
)
const arcBeta = computed(() =>
  rotated.value ? '' : arcPath(0, betaDeg.value, R * 0.28)
)
const arcDiff = computed(() =>
  arcPath(p2Angle.value, p1Angle.value, R * 0.72)
)
const alphaArcLabel = computed(() => pt(alphaDeg.value / 2, R * 0.46 + 14))
const betaArcLabel = computed(() => pt(betaDeg.value / 2, R * 0.28 + 14))
const diffArcLabel = computed(() => pt((p1Angle.value + p2Angle.value) / 2, R * 0.72 + 15))

const ghostP1 = computed(() => pt(alphaDeg.value))
const ghostP2 = computed(() => pt(betaDeg.value))

/* ============ 自动演示与步骤切换 ============ */
let playTimer: number | undefined

function stopPlay() {
  playing.value = false
  if (playTimer) {
    window.clearTimeout(playTimer)
    playTimer = undefined
  }
}
function goTo(i: number) {
  stopPlay()
  step.value = Math.max(0, Math.min(STEPS.length - 1, i))
}
function scheduleNext() {
  if (playTimer) window.clearTimeout(playTimer)
  playTimer = window.setTimeout(() => {
    if (!playing.value) return
    if (step.value >= STEPS.length - 1) {
      playing.value = false
      return
    }
    step.value += 1
    scheduleNext()
  }, 2600)
}
function togglePlay() {
  if (playing.value) {
    stopPlay()
    return
  }
  if (step.value >= STEPS.length - 1) step.value = 0
  playing.value = true
  scheduleNext()
}
function resetAll() {
  stopPlay()
  cancelRotAnim()
  step.value = 0
  alphaDeg.value = 75
  betaDeg.value = 30
  rot.value = 0
}

onBeforeUnmount(() => {
  stopPlay()
  cancelRotAnim()
})

const numericLines = computed(() => {
  switch (step.value) {
    case 0:
      return [`α = ${alphaDeg.value}°，β = ${betaDeg.value}°，α − β = ${diffDeg.value}°`]
    case 1:
      return [
        `≈ (${fmtN(cA.value)} − ${fmtN(cB.value)})² + (${fmtN(sA.value)} − ${fmtN(sB.value)})² = ${fmtN(distOrig2.value)}`
      ]
    case 2:
      return [
        `旋转后 A(${fmtN(1)}, 0)，P(${fmtN(cosDiff.value)}, ${fmtN(sinDiff.value)})`
      ]
    case 3:
      return [
        `≈ (${fmtN(cosDiff.value)} − 1)² + (${fmtN(sinDiff.value)})² = ${fmtN(distRot2.value)}`
      ]
    case 4:
      return [
        `左边 cosαcosβ + sinαsinβ ≈ ${fmtN(rhs.value)}；右边 cos(α−β) ≈ ${fmtN(cosDiff.value)}`
      ]
    default:
      return []
  }
})
</script>

<template>
  <div class="player cosdiff">
    <div class="head">
      <span class="title">两角差余弦公式推导 · cos(α−β)</span>
      <span class="sub">单位圆 + 两点间距离（旋转保距）</span>
    </div>

    <div class="qbox">
      <div class="qtitle">目标：用单位圆和两点间距离推出 cos(α−β) = cosαcosβ + sinαsinβ</div>
    </div>

    <div class="stage">
      <div class="canvas">
        <svg viewBox="0 0 420 392" role="img" aria-label="两角差余弦公式的单位圆推导动画">
          <!-- 坐标轴与单位圆 -->
          <line :x1="CX - R - 26" :y1="CY" :x2="CX + R + 26" :y2="CY" stroke="#94a3b8" stroke-width="1.6" />
          <line :x1="CX" :y1="CY + R + 26" :x2="CX" :y2="CY - R - 26" stroke="#94a3b8" stroke-width="1.6" />
          <text :x="CX + R + 32" :y="CY + 4" font-size="11" fill="#94a3b8" class="axis-t">x</text>
          <text :x="CX + 6" :y="CY - R - 30" font-size="11" fill="#94a3b8" class="axis-t">y</text>
          <text :x="CX - 13" :y="CY + 15" font-size="11" fill="#94a3b8" class="axis-t">O</text>
          <circle :cx="CX" :cy="CY" :r="R" fill="none" stroke="#64748b" stroke-width="1.7" />
          <circle :cx="CX + R" :cy="CY" r="2.6" fill="#94a3b8" />
          <circle :cx="CX - R" :cy="CY" r="2.6" fill="#94a3b8" />
          <circle :cx="CX" :cy="CY - R" r="2.6" fill="#94a3b8" />
          <circle :cx="CX" :cy="CY + R" r="2.6" fill="#94a3b8" />

          <!-- 角弧 -->
          <path v-if="arcAlpha" :d="arcAlpha" fill="none" stroke="#60a5fa" stroke-width="2.4" />
          <path v-if="arcBeta" :d="arcBeta" fill="none" stroke="#f472b6" stroke-width="2.4" />
          <path v-if="arcDiff" :d="arcDiff" class="arc-diff" fill="none" stroke="#fbbf24" stroke-width="2.6" />

          <text v-if="!rotated" :x="alphaArcLabel.x" :y="alphaArcLabel.y" text-anchor="middle" font-size="12" font-weight="700" fill="#93c5fd" class="lbl-alpha">α</text>
          <text v-if="!rotated" :x="betaArcLabel.x" :y="betaArcLabel.y" text-anchor="middle" font-size="12" font-weight="700" fill="#fbcfe8" class="lbl-beta">β</text>
          <text :x="diffArcLabel.x" :y="diffArcLabel.y" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24" class="lbl-diff">α−β</text>

          <!-- 旋转前的虚影（提示旋转来源） -->
          <g v-if="rotated" opacity="0.28">
            <line :x1="CX" :y1="CY" :x2="ghostP1.x" :y2="ghostP1.y" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="4 4" />
            <line :x1="CX" :y1="CY" :x2="ghostP2.x" :y2="ghostP2.y" stroke="#f472b6" stroke-width="1.8" stroke-dasharray="4 4" />
            <circle :cx="ghostP1.x" :cy="ghostP1.y" r="3.5" fill="#60a5fa" />
            <circle :cx="ghostP2.x" :cy="ghostP2.y" r="3.5" fill="#f472b6" />
          </g>

          <!-- 半径、弦 -->
          <line :x1="CX" :y1="CY" :x2="p1.x" :y2="p1.y" stroke="#60a5fa" stroke-width="2.4" />
          <line :x1="CX" :y1="CY" :x2="p2.x" :y2="p2.y" stroke="#f472b6" stroke-width="2.4" />
          <line
            :x1="p1.x"
            :y1="p1.y"
            :x2="p2.x"
            :y2="p2.y"
            class="chord-line"
            stroke="#fbbf24"
            stroke-width="2.8"
          />

          <!-- 点 -->
          <circle :cx="CX" :cy="CY" r="3.2" fill="#94a3b8" />
          <circle :cx="p1.x" :cy="p1.y" r="5.6" class="pt-a" fill="#60a5fa" />
          <circle :cx="p2.x" :cy="p2.y" r="5.6" class="pt-b" fill="#f472b6" />
          <text :x="p1Label.x" :y="p1Label.y" :text-anchor="p1Label.anchor" font-size="11.5" font-weight="700" fill="#bfdbfe" class="lbl-p1">
            {{ rotated ? 'P' : 'P₁' }}
          </text>
          <text :x="p2Label.x" :y="p2Label.y" :text-anchor="p2Label.anchor" font-size="11.5" font-weight="700" fill="#fbcfe8" class="lbl-p2">
            {{ rotated ? 'A(1,0)' : 'P₂' }}
          </text>

          <!-- 旋转提示 -->
          <text v-if="rotated" x="210" y="373" text-anchor="middle" font-size="11" fill="#94a3b8" class="cap-t">
            绕 O 顺时针旋转 β（点与弦一起旋转，距离不变）
          </text>
          <text v-else x="210" y="373" text-anchor="middle" font-size="11" fill="#94a3b8" class="cap-t">
            蓝色是 α 的终边交点 P₁，粉色是 β 的终边交点 P₂
          </text>
        </svg>

        <div class="sliders">
          <label>
            <span>α = {{ alphaDeg }}°（{{ fmtPi(alpha) }}）</span>
            <input v-model.number="alphaDeg" type="range" min="45" max="150" step="1" @input="stopPlay" />
          </label>
          <label>
            <span>β = {{ betaDeg }}°（{{ fmtPi(beta) }}）</span>
            <input
              v-model.number="betaDeg"
              type="range"
              min="15"
              :max="Math.max(15, alphaDeg - 15)"
              step="1"
              @input="stopPlay"
            />
          </label>
        </div>
      </div>

      <div class="explain">
        <div class="step-head">{{ step + 1 }} / {{ STEPS.length }} · {{ current.title }}</div>
        <div class="step-desc">{{ current.desc }}</div>
        <div class="formulas">
          <div v-for="f in current.formulas" :key="f" class="f-line">{{ f }}</div>
          <div v-for="f in numericLines" :key="f" class="f-line num">{{ f }}</div>
        </div>
      </div>
    </div>

    <div class="steps">
      <div
        v-for="(s, i) in STEPS"
        :key="s.title"
        class="step"
        :class="{ active: i === step, done: i < step }"
        @click="goTo(i)"
      >
        {{ s.title }}
      </div>
    </div>

    <div class="picks">
      <button :disabled="step === 0" @click="goTo(step - 1)">上一步</button>
      <button :disabled="step >= STEPS.length - 1" @click="goTo(step + 1)">下一步</button>
      <button v-if="playing" class="on" @click="stopPlay">暂停自动演示</button>
      <button v-else @click="togglePlay">
        {{ step >= STEPS.length - 1 ? '从头自动演示' : '自动演示' }}
      </button>
      <button @click="resetAll">重置</button>
    </div>

    <div class="readout">
      <span>α = {{ alphaDeg }}° = {{ fmtPi(alpha) }}</span>
      <span>β = {{ betaDeg }}° = {{ fmtPi(beta) }}</span>
      <span>α − β = {{ diffDeg }}° = {{ fmtPi(diffRad) }}</span>
      <span>P₁({{ fmtN(cA) }}, {{ fmtN(sA) }})</span>
      <span>P₂({{ fmtN(cB) }}, {{ fmtN(sB) }})</span>
      <span>|P₁P₂|² ≈ {{ fmtN(distOrig2) }}</span>
      <span>|AP|² ≈ {{ fmtN(distRot2) }}</span>
      <span class="ok-text">cos(α−β) ≈ {{ fmtN(cosDiff) }}</span>
    </div>

    <div class="row">
      <b>推导思路</b>
      <span>
        同一段弦长用两种坐标表示：先在原位置用 P₁、P₂ 的坐标算 |P₁P₂|²；再绕 O 顺时针旋转 β，
        把 P₂ 转到 A(1,0)、P₁ 转到 P(cos(α−β), sin(α−β))。旋转保持距离不变，所以两次算出的距离平方相等，
        消去 2 并除以 −2 得 cos(α−β) = cosαcosβ + sinαsinβ。
      </span>
    </div>

    <p class="note">
      弦长公式对任意角 α、β 都成立；把 β 换成 −β 得到两角和的余弦公式。推导中只用到两点间距离公式和
      sin²θ + cos²θ = 1，是「以形助数」的典型例子。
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
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.7;
  color: #e2e8f0;
}
.stage {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 12px;
  align-items: start;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.explain {
  display: grid;
  gap: 8px;
}
.step-head {
  font-size: 13px;
  font-weight: 700;
  color: #93c5fd;
  line-height: 1.6;
}
.step-desc {
  font-size: 12.5px;
  line-height: 1.75;
  color: #cbd5e1;
}
.formulas {
  display: grid;
  gap: 6px;
  padding: 9px 11px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.f-line {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 12.5px;
  color: #fbbf24;
  line-height: 1.65;
  word-break: break-word;
}
.f-line.num {
  color: #86efac;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.steps {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 7px 10px;
  border-radius: 8px;
  background: #0f172a;
  border: 1px solid #334155;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.6;
  cursor: pointer;
}
.step.active {
  border-color: #f59e0b;
  color: #fde68a;
  background: #1e293b;
  font-weight: 700;
}
.step.done {
  color: #cbd5e1;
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
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.readout span {
  font-size: 11.5px;
  color: #cbd5e1;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 4px 8px;
  font-family: Consolas, 'Courier New', monospace;
}
.readout span.ok-text {
  border-color: #22c55e;
  color: #86efac;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 10px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
.note {
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
@media (max-width: 760px) {
  .stage {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .sliders label {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
