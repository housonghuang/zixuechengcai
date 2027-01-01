<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'elevator' | 'scale' | 'luggage' | 'slide' | 'critical' | 'vtIncline' | 'wedge'
const tab = ref<Tab>('elevator')
const { speed: playbackSpeed } = usePlaybackSpeed()

interface OptionItem {
  key: string
  text: string
}

/* ================= 例 1：电梯 a-t 图像（2024 福建三明模拟·多选） ================= */
const elevOptions: OptionItem[] = [
  { key: 'A', text: 't = 9 s 时电梯处于失重状态' },
  { key: 'B', text: '8~9 s 内电梯在做加速运动' },
  { key: 'C', text: '10~15 s 内电梯在上行' },
  { key: 'D', text: '16~17 s 内电梯在下行' }
]
const elevSel = ref<string[]>([])
const elevChecked = ref(false)
const elevOk = computed(() => [...elevSel.value].sort().join('') === 'BC')
function toggleElev(key: string) {
  const i = elevSel.value.indexOf(key)
  if (i >= 0) elevSel.value.splice(i, 1)
  else elevSel.value.push(key)
  elevChecked.value = false
}

const ELEV_TMAX = 25
const ELEV_DT = 0.05
const ELEV_A0 = 0.5
function elevA(t: number) {
  if (t > 4 && t < 9) return ELEV_A0 * Math.sin((Math.PI * (t - 4)) / 5)
  if (t > 16 && t < 21) return -ELEV_A0 * Math.sin((Math.PI * (t - 16)) / 5)
  return 0
}
interface ElevSample {
  t: number
  a: number
  v: number
  y: number
}
const elevSamples: ElevSample[] = []
{
  let v = 0
  let y = 0
  const n = Math.round(ELEV_TMAX / ELEV_DT)
  for (let i = 0; i <= n; i++) {
    const t = i * ELEV_DT
    const a = elevA(t)
    elevSamples.push({ t, a, v, y })
    v += a * ELEV_DT
    y += v * ELEV_DT
  }
}
const elevTotalY = elevSamples[elevSamples.length - 1].y
const elevT = ref(0)
const elevPlaying = ref(false)
let elevRaf = 0
let elevLast = 0
const elevSample = computed(
  () =>
    elevSamples[
      Math.max(0, Math.min(elevSamples.length - 1, Math.round(elevT.value / ELEV_DT)))
    ]
)
const elevScaleRead = computed(() => 50 * (10 + elevSample.value.a))
const elevRatio = computed(() => (elevTotalY > 0 ? elevSample.value.y / elevTotalY : 0))
const elevCarY = computed(() => 98 - elevRatio.value * 64)
const elevState = computed(() => {
  const a = elevSample.value.a
  if (a > 0.02) return '超重：加速度向上，视重 > 重力'
  if (a < -0.02) return '失重：加速度向下，视重 < 重力'
  return '平衡：a = 0，视重 = 重力'
})
const elevPhase = computed(() => {
  const t = elevT.value
  if (t < 4) return '0~4 s：静止，a = 0'
  if (t < 9) return '4~9 s：加速上升（a 向上，超重）'
  if (t < 16) return '9~16 s：匀速上升（a = 0，平衡）'
  if (t < 21) return '16~21 s：减速上升（a 向下，失重）'
  return '21~25 s：停止，a = 0'
})
const elevGX = (t: number) => 62 + (t / ELEV_TMAX) * 528
const elevGY = (a: number) => 118 - a * 110
const elevCurve = computed(() =>
  elevSamples.map((s) => `${elevGX(s.t).toFixed(1)},${elevGY(s.a).toFixed(1)}`).join(' ')
)
function elevAreaPath(t1: number, t2: number) {
  const seg = elevSamples.filter((s) => s.t >= t1 && s.t <= t2)
  const pts = seg.map((s) => `${elevGX(s.t).toFixed(1)} ${elevGY(s.a).toFixed(1)}`).join(' L ')
  return `M ${elevGX(t1)} ${elevGY(0)} L ${pts} L ${elevGX(t2)} ${elevGY(0)} Z`
}
const elevPosArea = elevAreaPath(4, 9)
const elevNegArea = elevAreaPath(16, 21)
function stopElev() {
  elevPlaying.value = false
  if (elevRaf) cancelAnimationFrame(elevRaf)
  elevRaf = 0
  elevLast = 0
}
function elevReset() {
  stopElev()
  elevT.value = 0
}
function elevTick(now: number) {
  if (!elevPlaying.value) return
  if (!elevLast) elevLast = now
  const dt = Math.min(0.06, (now - elevLast) / 1000)
  elevLast = now
  elevT.value += scalePlaybackDelta(dt * 2.2, playbackSpeed.value)
  if (elevT.value >= ELEV_TMAX) elevT.value = 0
  elevRaf = requestAnimationFrame(elevTick)
}
function elevToggle() {
  if (elevPlaying.value) {
    stopElev()
    return
  }
  elevPlaying.value = true
  elevLast = 0
  elevRaf = requestAnimationFrame(elevTick)
}
function elevPreset(t: number) {
  stopElev()
  elevT.value = t
}
const elevSteps = [
  '① 0~4 s：a = 0，电梯静止。',
  '② 4~9 s：a > 0 且方向竖直向上，电梯由静止开始加速上升，处于超重状态；8~9 s 内 a 虽在减小但方向仍向上，速度仍在增大，电梯做加速度减小的加速运动。',
  '③ 9~16 s：a = 0，电梯保持 9 s 末的向上速度做匀速上升运动，速度方向竖直向上。',
  '④ 16~21 s：a < 0 且方向竖直向下，电梯向上减速，速度方向仍向上，处于失重状态，21 s 末速度减为零；a-t 图线与时间轴围成的面积表示速度变化量，4~9 s 与 16~21 s 两段正、负面积大小相等，总速度变化量为 0，与 21 s 末速度为零一致。',
  '⑤ 逐项判断：t = 9 s 时 a = 0，A 错误；8~9 s 内仍在加速，B 正确；10~15 s 内匀速上升，C 正确；16~17 s 内向上减速、仍在上行，D 错误。答案：BC。'
]
const elevStep = ref(0)

/* ================= 例 2：台秤与斜面（变式 1） ================= */
const scaleOptions: OptionItem[] = [
  { key: 'A', text: '增大 4 N' },
  { key: 'B', text: '增大 3 N' },
  { key: 'C', text: '减小 1 N' },
  { key: 'D', text: '不变' }
]
const scaleSel = ref('')
const scaleChecked = ref(false)
const scaleOk = computed(() => scaleSel.value === 'C')
function pickScale(key: string) {
  scaleSel.value = key
  scaleChecked.value = false
}
const scaleTheta = ref(30)
const scaleRad = computed(() => (scaleTheta.value * Math.PI) / 180)
const scaleLoss = computed(() => 4 * Math.pow(Math.sin(scaleRad.value), 2))
const scaleAy = computed(() => 10 * Math.pow(Math.sin(scaleRad.value), 2))
const scaleCut = ref(false)
const scaleSlide = ref(0)
let scaleRaf = 0
const scaleBase = 320
const scaleA = { x: 120, y: 330 }
const scaleC = computed(() => ({
  x: 440,
  y: 330 - scaleBase * Math.tan(scaleRad.value)
}))
const scaleU = computed(() => 0.3 + scaleSlide.value * 0.48)
const scaleBlock = computed(() => ({
  x: scaleA.x + (scaleC.value.x - scaleA.x) * scaleU.value,
  y: scaleA.y + (scaleC.value.y - scaleA.y) * scaleU.value
}))
const scalePeg = computed(() => ({
  x: scaleA.x + (scaleC.value.x - scaleA.x) * 0.08,
  y: scaleA.y + (scaleC.value.y - scaleA.y) * 0.08
}))
function cutScale() {
  if (scaleCut.value) return
  scaleCut.value = true
  scaleSlide.value = 0
  if (scaleRaf) cancelAnimationFrame(scaleRaf)
  scaleRaf = 0
  let elapsed = 0
  let last = 0
  const dur = 1200
  const step = (now: number) => {
    if (!last) last = now
    elapsed += scalePlaybackDelta(Math.min(60, now - last), playbackSpeed.value)
    last = now
    const k = Math.min(1, elapsed / dur)
    scaleSlide.value = k * k
    if (k < 1) scaleRaf = requestAnimationFrame(step)
    else scaleRaf = 0
  }
  scaleRaf = requestAnimationFrame(step)
}
function resetScale() {
  if (scaleRaf) cancelAnimationFrame(scaleRaf)
  scaleRaf = 0
  scaleCut.value = false
  scaleSlide.value = 0
}
watch(scaleTheta, () => resetScale())
const scaleSteps = [
  '① 烧断细线后，物块沿光滑斜面下滑，加速度 a = g sin30° = 0.5g，方向沿斜面向下。',
  '② 把加速度分解：竖直向下分加速度 a_y = a sin30° = g sin²30° = 0.25g。',
  '③ 对物块与装置（含台秤）整体用系统牛顿第二定律：竖直方向 总重 − 台秤支持力 = m·a_y（装置静止）。',
  '④ 台秤支持力比静止时减小 ΔN = m·a_y = (G/g)·g sin²30° = G sin²30° = 4 × 0.25 = 1 N。',
  '⑤ 台秤读数减小 1 N，故选 C。'
]
const scaleStep = ref(0)

/* ================= 例 3：拉篮问题与最省力（2024 浙江嘉兴模拟） ================= */
const LUG_TOTAL = 2.6
const lugT = ref(0)
const lugPlaying = ref(false)
let lugRaf = 0
let lugLast = 0
const lugState = computed(() => {
  const t = lugT.value
  if (t <= 2) {
    return { x: 0.5 * 1 * t * t, v: t, a: 1, phase: '拉篮加速阶段（a₁ = 1 m/s²）' }
  }
  const s = Math.min(0.6, t - 2)
  return {
    x: 2 + 2 * s - 0.5 * (10 / 3) * s * s,
    v: Math.max(0, 2 - (10 / 3) * s),
    a: -10 / 3,
    phase: '松手减速阶段（a₂ = 10/3 m/s²）'
  }
})
const lugPx = computed(() => 70 + (lugState.value.x / LUG_TOTAL) * 340)
const lugVLen = computed(() => Math.max(10, lugState.value.v * 26))
function stopLug() {
  lugPlaying.value = false
  if (lugRaf) cancelAnimationFrame(lugRaf)
  lugRaf = 0
  lugLast = 0
}
function lugReset() {
  stopLug()
  lugT.value = 0
}
function lugTick(now: number) {
  if (!lugPlaying.value) return
  if (!lugLast) lugLast = now
  const dt = Math.min(0.05, (now - lugLast) / 1000)
  lugLast = now
  lugT.value += scalePlaybackDelta(dt, playbackSpeed.value)
  if (lugT.value >= LUG_TOTAL) {
    lugT.value = LUG_TOTAL
    stopLug()
    return
  }
  lugRaf = requestAnimationFrame(lugTick)
}
function lugToggle() {
  if (lugPlaying.value) {
    stopLug()
    return
  }
  if (lugT.value >= LUG_TOTAL - 0.001) lugT.value = 0
  lugPlaying.value = true
  lugLast = 0
  lugRaf = requestAnimationFrame(lugTick)
}
const lugBeta = ref(20)
const lugBetaRad = computed(() => (lugBeta.value * Math.PI) / 180)
const lugF = computed(
  () => 100 / (3 * Math.cos(lugBetaRad.value) + Math.sin(lugBetaRad.value))
)
const LUG_BMAX = 80
const LUG_FMAX = 70
const lugBX = (b: number) => 60 + (b / LUG_BMAX) * 540
const lugBY = (f: number) => 168 - (f / LUG_FMAX) * 140
const lugCurve = computed(() => {
  const pts: string[] = []
  for (let b = 0; b <= LUG_BMAX; b += 2) {
    const rad = (b * Math.PI) / 180
    const f = 100 / (3 * Math.cos(rad) + Math.sin(rad))
    pts.push(`${lugBX(b).toFixed(1)},${lugBY(f).toFixed(1)}`)
  }
  return pts.join(' ')
})
const LUG_BEST_B = (Math.atan(1 / 3) * 180) / Math.PI
const LUG_BEST_F = 100 / Math.sqrt(10)
const lugSteps = [
  '① 拉篮从静止开始做匀加速直线运动：x = ½a₁t² ⇒ 2 = ½a₁×2² ⇒ a₁ = 1 m/s²。',
  '② 对拉篮受力分析：水平 F cos53° − μ(mg − F sin53°) = ma₁，代入 50×0.6 − μ(100 − 50×0.8) = 10×1，解得 μ = 1/3。',
  '③ 松手时速度 v = a₁t = 2 m/s；松手后 a₂ = μg = 10/3 m/s²，由 v² = 2a₂x′ 得 x′ = 0.6 m。',
  '④ 设拉力与水平方向夹角为 β：F cosβ − μ(mg − F sinβ) ≥ 0 ⇒ F ≥ μmg/(cosβ + μ sinβ)。',
  '⑤ cosβ + μ sinβ 的最大值为 √(1 + μ²)，当 tanβ = μ = 1/3（β ≈ 18.4°）时取等号，F 最小，最省力。'
]
const lugStep = ref(0)

/* ================= 例 4：物流滑轨（2022 浙江 6 月选考） ================= */
const SL_L1 = 4
const SL_A1 = 2
const SL_V1 = 4
const SL_A2 = 20 / 9
const SL_STOP = 3.6
const slideL2 = ref(2.7)
const slideT = ref(0)
const slidePlaying = ref(false)
let slideRaf = 0
let slideLast = 0
const slideExitV = computed(() => {
  const l2 = slideL2.value
  if (l2 >= SL_STOP) return 0
  return Math.sqrt(Math.max(0, SL_V1 * SL_V1 - 2 * SL_A2 * l2))
})
const slideOK = computed(() => slideExitV.value <= 2 + 1e-9)
const slideT2 = computed(() => {
  const l2 = slideL2.value
  if (l2 <= 0) return 0
  if (l2 >= SL_STOP) return SL_V1 / SL_A2
  return (SL_V1 - Math.sqrt(Math.max(0, SL_V1 * SL_V1 - 2 * SL_A2 * l2))) / SL_A2
})
const slideTotalT = computed(() => 2 + slideT2.value)
const slideState = computed(() => {
  const t = slideT.value
  if (t <= 2) {
    return { phase: '斜面加速（a₁ = 2 m/s²）', s: 0.5 * SL_A1 * t * t, v: SL_A1 * t }
  }
  const s2 = Math.min(t - 2, slideT2.value)
  return {
    phase: '水平滑轨减速（a₂ = 20/9 m/s²）',
    s: 4 + SL_V1 * s2 - 0.5 * SL_A2 * s2 * s2,
    v: Math.max(0, SL_V1 - SL_A2 * s2)
  }
})
const slidePoint = computed(() => {
  const s = slideState.value.s
  if (s <= SL_L1) {
    const f = Math.max(0, Math.min(1, s / SL_L1))
    return { x: 70 + 198 * f, y: 82 + 88 * f, rot: 24 }
  }
  return { x: 268 + (s - SL_L1) * 55, y: 170, rot: 0 }
})
const slideEndX = computed(() => 268 + slideL2.value * 55)
function stopSlide() {
  slidePlaying.value = false
  if (slideRaf) cancelAnimationFrame(slideRaf)
  slideRaf = 0
  slideLast = 0
}
function slideReset() {
  stopSlide()
  slideT.value = 0
}
function slideTick(now: number) {
  if (!slidePlaying.value) return
  if (!slideLast) slideLast = now
  const dt = Math.min(0.05, (now - slideLast) / 1000)
  slideLast = now
  slideT.value += scalePlaybackDelta(dt, playbackSpeed.value)
  if (slideT.value >= slideTotalT.value) {
    slideT.value = slideTotalT.value
    stopSlide()
    return
  }
  slideRaf = requestAnimationFrame(slideTick)
}
function slideToggle() {
  if (slidePlaying.value) {
    stopSlide()
    return
  }
  if (slideT.value >= slideTotalT.value - 0.001) slideT.value = 0
  slidePlaying.value = true
  slideLast = 0
  slideRaf = requestAnimationFrame(slideTick)
}
watch(slideL2, () => slideReset())
const slideSteps = [
  '① 货物在倾斜滑轨上：a₁ = g(sin24° − μcos24°) = 10×(0.4 − 2/9×0.9) = 2 m/s²。',
  '② 由 v² = 2a₁l₁ 得货物到达倾斜滑轨末端的速度 v = √(2×2×4) = 4 m/s。',
  '③ 在水平滑轨上：a₂ = μg = 2/9×10 = 20/9 m/s²（方向与速度相反）。',
  '④ 要求滑离末端速度不超过 2 m/s：v末² = v² − 2a₂l₂ ≤ 2² ⇒ 16 − (40/9)l₂ ≤ 4。',
  '⑤ 解得 l₂ ≥ 2.7 m，所以水平滑轨的最短长度 l₂ = 2.7 m（此时 v末 = 2 m/s；若 l₂ ≥ 3.6 m 货物会提前停下）。'
]
const slideStep = ref(0)

/* ================= 例 5：临界问题（斜劈与小球） ================= */
const CRIT_M = 3
const CRIT_m = 1
const CRIT_RAD = (37 * Math.PI) / 180
const CRIT_SIN = 0.6
const CRIT_COS = 0.8
const CRIT_FC = 160 / 3
const critF = ref(0)
const critA = computed(() => critF.value / (CRIT_M + CRIT_m))
const critContact = computed(() => critF.value <= CRIT_FC + 1e-6)
const critN = computed(() =>
  critContact.value
    ? Math.max(0, CRIT_m * (10 * CRIT_COS - critA.value * CRIT_SIN))
    : 0
)
const critT = computed(() =>
  critContact.value
    ? CRIT_m * (critA.value * CRIT_COS + 10 * CRIT_SIN)
    : CRIT_m * Math.sqrt(critA.value * critA.value + 100)
)
const critPhi = computed(() =>
  critContact.value ? CRIT_RAD : Math.atan2(10, Math.max(critA.value, 1e-6))
)
const critNet = computed(() => CRIT_m * critA.value)
const critNearCritical = computed(() => Math.abs(critF.value - CRIT_FC) <= 0.05)
const critDetached = computed(() => !critContact.value)
const critNoNormal = computed(() => critN.value <= 1e-6)
const critState = computed(() => {
  if (critF.value < CRIT_FC - 0.05) return 'B 与斜面接触：支持力 N > 0，轻线张紧'
  if (critNearCritical.value) return '临界状态：N = 0，B 与斜面恰好无挤压，只受 mg 与 T'
  return 'B 离开斜面：N = 0，轻线张紧，拉力 T = m√(a²+g²)'
})
function critPreset(f: number) {
  critF.value = Math.max(0, Math.min(80, f))
}
function critGcd(a: number, b: number) {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    const t = a % b
    a = b
    b = t
  }
  return a || 1
}
function critFrac(x: number): string {
  if (!Number.isFinite(x) || Math.abs(x) < 1e-9) return '0'
  const sign = x < 0 ? '-' : ''
  const v = Math.abs(x)
  let h0 = 0
  let h1 = 1
  let k0 = 1
  let k1 = 0
  let b = v
  let bestN = Math.round(v)
  let bestD = 1
  let bestErr = Math.abs(v - bestN)
  for (let i = 0; i < 20; i++) {
    const a = Math.floor(b)
    const h2 = a * h1 + h0
    const k2 = a * k1 + k0
    if (k2 > 10000) break
    const err = Math.abs(v - h2 / k2)
    if (err < bestErr - 1e-12) {
      bestErr = err
      bestN = h2
      bestD = k2
    }
    if (err < 1e-10) break
    h0 = h1
    h1 = h2
    k0 = k1
    k1 = k2
    const frac = b - a
    if (frac < 1e-12) break
    b = 1 / frac
  }
  const g = critGcd(bestN, bestD)
  const n = bestN / g
  const d = bestD / g
  return d === 1 ? `${sign}${n}` : `${sign}${n}/${d}`
}
function critSqrtText(radicand: number, den: number): string {
  let r = Math.round(radicand)
  if (r <= 0) return '0'
  let k = 1
  for (let p = 2; p * p <= r; p++) {
    while (r % (p * p) === 0) {
      r /= p * p
      k *= p
    }
  }
  const g = critGcd(k, den)
  const kn = k / g
  const kd = den / g
  if (r === 1) {
    const coeff = kd === 1 ? `${kn}` : `${kn}/${kd}`
    return coeff
  }
  if (kd === 1) return `${kn === 1 ? '' : kn}√${r}`
  return `${kn === 1 ? '' : kn}√${r}/${kd}`
}
const critTText = computed(() =>
  critContact.value ? critFrac(critT.value) : critSqrtText(critF.value * critF.value + 1600, 4)
)
const critAngleText = computed(() => (critContact.value ? '37°' : 'φ（tanφ = g/a）'))
const CRIT_SCALE = 3.2
const CRIT_AX = 104
const CRIT_AY = 300
const CRIT_W = 230
const CRIT_H = CRIT_W * Math.tan(CRIT_RAD)
const CRIT_CX = CRIT_AX + CRIT_W
const CRIT_CY = CRIT_AY - CRIT_H
const CRIT_L = 140
const critBallRest = {
  x: CRIT_CX - CRIT_L * Math.cos(CRIT_RAD),
  y: CRIT_CY + CRIT_L * Math.sin(CRIT_RAD)
}
const critBall = computed(() => ({
  x: CRIT_CX - CRIT_L * Math.cos(critPhi.value),
  y: CRIT_CY + CRIT_L * Math.sin(critPhi.value)
}))
const critGravityTip = computed(() => ({
  x: critBall.value.x,
  y: critBall.value.y + 10 * CRIT_SCALE
}))
const critTTip = computed(() => ({
  x: critBall.value.x + Math.cos(critPhi.value) * critT.value * CRIT_SCALE,
  y: critBall.value.y - Math.sin(critPhi.value) * critT.value * CRIT_SCALE
}))
const critNTip = computed(() => ({
  x: critBall.value.x - Math.sin(CRIT_RAD) * critN.value * CRIT_SCALE,
  y: critBall.value.y - Math.cos(CRIT_RAD) * critN.value * CRIT_SCALE
}))
const critNetTip = computed(() => ({
  x: critBall.value.x + critNet.value * CRIT_SCALE,
  y: critBall.value.y
}))
const critAccelLen = computed(() => critA.value * 4.5)
const critSteps = [
  '① 临界条件：B 与 A 恰好无挤压 → N = 0。此时不能先由 F 求 a；应先隔离 B：它只受重力 mg（竖直向下）和轻线拉力 T（沿斜面向上，与水平成 37°）。',
  '② 隔离 B 求合力：B 随斜劈水平向右加速，竖直方向无加速度。竖直：T sin37° = mg → T = mg/sin37° = 50/3 N；水平合力：F合 = T cos37° = mg/tan37° = 40/3 N，方向水平向右。',
  '③ 求加速度，再整体求 F：a = F合/m = g/tan37° = 40/3 m/s²；再对 A、B 整体用牛顿第二定律：F = (M+m)a = 4×40/3 = 160/3 N。',
  '④ 当 F = 60 N > F临 时：整体 a = F/(M+m) = 15 m/s²，小球已离开斜面，N = 0。对 B：T sinφ = mg，T cosφ = ma，所以 T = m√(a²+g²) = 5√13 N，B 对斜面压力为 0。',
  '⑤ 方法提炼：临界问题先隔离临界物体、找临界条件（N = 0）→ 由合力求临界加速度 → 再整体求临界外力，不要一开始就把待求的 F 当成已知去算 a。F 超过临界值后接触消失，公式随之改变。'
]
const critStep = ref(0)
const CRIT_STEP_FS = [CRIT_FC, CRIT_FC, CRIT_FC, 60, 60]
function critGotoStep(s: number) {
  const next = Math.max(0, Math.min(critSteps.length - 1, s))
  critStep.value = next
  critPreset(CRIT_STEP_FS[next])
}

/* ================= 例 6：斜面 v-t 多过程（上滑撤力后下滑） ================= */
const VT_A1 = 6
const VT_AUP = 12
const VT_ADOWN = 4
const VT_T1 = 0.5
const VT_T2 = 0.75
const VT_TT = 1.5
const VT_SMAX = 1.125
interface VtSample {
  t: number
  v: number
  a: number
  s: number
  phase: string
  powered: boolean
}
function vtStateAt(tRaw: number): VtSample {
  const t = Math.max(0, Math.min(VT_TT, tRaw))
  if (t <= VT_T1) {
    return {
      t,
      v: VT_A1 * t,
      a: VT_A1,
      s: 0.5 * VT_A1 * t * t,
      phase: '有拉力：沿斜面向上匀加速（a₁ = 6 m/s²）',
      powered: true
    }
  }
  if (t <= VT_T2) {
    const tau = t - VT_T1
    return {
      t,
      v: 3 - VT_AUP * tau,
      a: -VT_AUP,
      s: 0.75 + 3 * tau - 0.5 * VT_AUP * tau * tau,
      phase: '撤去拉力：继续上滑，匀减速（12 m/s²）',
      powered: false
    }
  }
  const tau = t - VT_T2
  return {
    t,
    v: -VT_ADOWN * tau,
    a: -VT_ADOWN,
    s: VT_SMAX - 0.5 * VT_ADOWN * tau * tau,
    phase: '沿斜面下滑：匀加速（a₂ = 4 m/s²）',
    powered: false
  }
}
const vtT = ref(0)
const vtPlaying = ref(false)
let vtRaf = 0
let vtLast = 0
const vtSample = computed(() => vtStateAt(vtT.value))
function stopVt() {
  vtPlaying.value = false
  if (vtRaf) cancelAnimationFrame(vtRaf)
  vtRaf = 0
  vtLast = 0
}
function vtReset() {
  stopVt()
  vtT.value = 0
}
function vtTick(now: number) {
  if (!vtPlaying.value) return
  if (!vtLast) vtLast = now
  const dt = Math.min(0.05, (now - vtLast) / 1000)
  vtLast = now
  vtT.value += scalePlaybackDelta(dt * 0.85, playbackSpeed.value)
  if (vtT.value >= VT_TT) {
    vtT.value = VT_TT
    stopVt()
    return
  }
  vtRaf = requestAnimationFrame(vtTick)
}
function vtToggle() {
  if (vtPlaying.value) {
    stopVt()
    return
  }
  if (vtT.value >= VT_TT - 1e-4) vtT.value = 0
  vtPlaying.value = true
  vtLast = 0
  vtRaf = requestAnimationFrame(vtTick)
}
function vtPreset(t: number) {
  stopVt()
  vtT.value = Math.max(0, Math.min(VT_TT, t))
}
const VTG_X0 = 76
const VTG_Y0 = 146
const VTG_W = 500
const VTG_H = 32
const vtgX = (t: number) => VTG_X0 + (t / VT_TT) * VTG_W
const vtgY = (v: number) => VTG_Y0 - v * VTG_H
const vtgCurve = `M ${vtgX(0)} ${vtgY(0)} L ${vtgX(VT_T1)} ${vtgY(3)} L ${vtgX(VT_T2)} ${vtgY(0)} L ${vtgX(VT_TT)} ${vtgY(-3)}`
const vtgArea = `M ${vtgX(0)} ${vtgY(0)} L ${vtgX(VT_T1)} ${vtgY(3)} L ${vtgX(VT_T2)} ${vtgY(0)} Z`
const vtBlock = computed(() => {
  const u = Math.max(0, Math.min(1, vtSample.value.s / VT_SMAX))
  return { x: 104 + 120 * u, y: 204 - 160 * u }
})
const vtSteps = [
  '① v-t 图像斜率表示加速度：0~0.5 s 内 a₁ = Δv/Δt = 3/0.5 = 6 m/s²，方向沿斜面向上。',
  '② 0.5 s 末撤去拉力后先继续上滑减速，0.5~0.75 s 内斜率大小 = 3/0.25 = 12 m/s²；0.75 s 后速度反向，进入下滑阶段，0.75~1 s 内斜率大小 = 1/0.25 = 4 m/s²，所以下滑加速度 a₂ = 4 m/s²。',
  '③ 下滑时 mg sin53° − μmg cos53° = m a₂，即 16 − 12μ = 2×4，解得 μ = 2/3；上滑减速时 mg sin53° + μmg cos53° = 24 N = m×12，与图像一致。',
  '④ 加速上滑阶段：F − mg sin53° − μmg cos53° = m a₁，即 F − 16 − 8 = 2×6，解得 F = 36 N。',
  '⑤ 上滑最大距离等于 v-t 图线在 t 轴上方的面积：s = ½×0.5×3 + ½×0.25×3 = 1.125 m。下滑：s = ½ a₂ t₂²，所以 t₂ = √(2×1.125/4) = 0.75 s。'
]
const vtStep = ref(0)

/* ================= 例 7：斜劈与木块（水平推力范围） ================= */
const WD_M = 2
const WD_MB = 6
const WD_TOTAL = WD_M + WD_MB
const WD_MU = 0.8
const WD_SIN = 0.6
const WD_COS = 0.8
const WD_G = 10
const WD_F_LIMIT = 380
const WD_FMAX = 310
const WD_RAD = (37 * Math.PI) / 180
const WD_AX = 84
const WD_AY = 306
const WD_W = 300
const WD_H = WD_W * Math.tan(WD_RAD)
const WD_CX = WD_AX + WD_W
const WD_CY = WD_AY - WD_H
const WD_SLOPE_X = WD_AX + 0.42 * WD_W
const WD_SLOPE_Y = WD_AY - 0.42 * WD_H
const WD_BX = WD_SLOPE_X - WD_SIN * 12
const WD_BY = WD_SLOPE_Y - WD_COS * 12
const wdF = ref(0)
const wdPlaying = ref(false)
const wdShowDecomp = ref(false)
const wdShowFbd = ref(false)
let wdRaf = 0
let wdLast = 0
const wdA = computed(() => wdF.value / WD_TOTAL)
const wdN = computed(() => WD_M * (WD_G * WD_COS + wdA.value * WD_SIN))
const wdFrictionNeed = computed(() => WD_M * (WD_G * WD_SIN - wdA.value * WD_COS))
const wdFrictionMax = computed(() => WD_MU * wdN.value)
const wdOver = computed(
  () => Math.abs(wdFrictionNeed.value) > wdFrictionMax.value + 1e-6
)
const wdCritical = computed(
  () => Math.abs(Math.abs(wdFrictionNeed.value) - wdFrictionMax.value) <= 0.05
)
const wdZeroFric = computed(() => Math.abs(wdFrictionNeed.value) < 0.05)
const wdFriction = computed(() => {
  const need = wdFrictionNeed.value
  const mag = Math.min(Math.abs(need), wdFrictionMax.value)
  return need >= 0 ? mag : -mag
})
const wdStatus = computed(() => {
  if (wdF.value < 0.5)
    return 'F = 0：木块静止在斜面上，静摩擦力 12 N（沿斜面向上）≤ 最大静摩擦 12.8 N'
  if (wdOver.value) return '超过临界：所需静摩擦大于 μN，木块相对斜面向上滑动'
  if (wdCritical.value)
    return wdFrictionNeed.value > 0
      ? '临界：|f| = μN（沿斜面向上），恰好不相对滑动'
      : '临界：|f| = μN（沿斜面向下），恰好不相对滑动（F = 310 N 是上限）'
  if (wdZeroFric.value)
    return 'F = 60 N：所需静摩擦力恰好为 0，N 与 mg 的合力提供向左的加速度'
  return wdFrictionNeed.value > 0
    ? '相对静止：静摩擦力沿斜面向上，大小小于最大静摩擦'
    : '相对静止：静摩擦力沿斜面向下，大小小于最大静摩擦'
})
const wdNeedText = computed(() => {
  const v = wdFrictionNeed.value
  if (Math.abs(v) < 0.05) return '0'
  return `${Math.abs(v).toFixed(1)} N（${v > 0 ? '沿斜面向上' : '沿斜面向下'}）`
})
// 力的箭头统一使用固定比例，保证 mg 及其分力等恒力的箭头长度不随 F 变化
const WD_SCALE = 2.0
const wdGravityTip = { x: WD_BX, y: WD_BY + WD_M * WD_G * WD_SCALE }
const wdNTip = computed(() => ({
  x: WD_BX - WD_SIN * wdN.value * WD_SCALE,
  y: WD_BY - WD_COS * wdN.value * WD_SCALE
}))
const wdFTip = computed(() => ({
  x: WD_BX + WD_COS * wdFriction.value * WD_SCALE,
  y: WD_BY - WD_SIN * wdFriction.value * WD_SCALE
}))
// 合力 ma = m·a（水平向左，是 mg、N、f 的矢量和，不是额外受力）
const wdMa = computed(() => WD_M * wdA.value)
const wdMaTip = computed(() => ({
  x: WD_BX - wdMa.value * WD_SCALE,
  y: WD_BY
}))
// 重力按沿斜面 / 垂直斜面分解（仅显示，数值恒为 mg sin37°、mg cos37°）
const wdGravitySinTip = {
  x: WD_BX - WD_COS * WD_M * WD_G * WD_SIN * WD_SCALE,
  y: WD_BY + WD_SIN * WD_M * WD_G * WD_SIN * WD_SCALE
}
const wdGravityCosTip = {
  x: WD_BX + WD_SIN * WD_M * WD_G * WD_COS * WD_SCALE,
  y: WD_BY + WD_COS * WD_M * WD_G * WD_COS * WD_SCALE
}
// 合力 ma 的同轴分解：沿斜面向下 ma cos37°，垂直斜面向外（法线方向）ma sin37°
const wdMaCosTip = computed(() => ({
  x: WD_BX - WD_COS * wdMa.value * WD_COS * WD_SCALE,
  y: WD_BY + WD_SIN * wdMa.value * WD_COS * WD_SCALE
}))
const wdMaSinTip = computed(() => ({
  x: WD_BX - WD_SIN * wdMa.value * WD_SIN * WD_SCALE,
  y: WD_BY - WD_COS * wdMa.value * WD_SIN * WD_SCALE
}))
const wdFrictionValueText = computed(() => {
  if (Math.abs(wdFriction.value) < 0.05) return '0'
  return `${Math.abs(wdFriction.value).toFixed(1)} N（${wdFriction.value > 0 ? '沿斜面向上' : '沿斜面向下'}）`
})
// 隔离木块受力图（单独画布）的几何与各力端点
const FBD_AX = 96
const FBD_AY = 286
const FBD_DX = 288
const FBD_DY = 216
const FBD_SLOPE_X = FBD_AX + 0.45 * FBD_DX
const FBD_SLOPE_Y = FBD_AY - 0.45 * FBD_DY
const FBD_BX = FBD_SLOPE_X - WD_SIN * 12
const FBD_BY = FBD_SLOPE_Y - WD_COS * 12
const fbdGravityTip = { x: FBD_BX, y: FBD_BY + WD_M * WD_G * WD_SCALE }
const fbdNTip = computed(() => ({
  x: FBD_BX - WD_SIN * wdN.value * WD_SCALE,
  y: FBD_BY - WD_COS * wdN.value * WD_SCALE
}))
const fbdFTip = computed(() => ({
  x: FBD_BX + WD_COS * wdFriction.value * WD_SCALE,
  y: FBD_BY - WD_SIN * wdFriction.value * WD_SCALE
}))
const fbdGravitySinTip = {
  x: FBD_BX - WD_COS * WD_M * WD_G * WD_SIN * WD_SCALE,
  y: FBD_BY + WD_SIN * WD_M * WD_G * WD_SIN * WD_SCALE
}
const fbdGravityCosTip = {
  x: FBD_BX + WD_SIN * WD_M * WD_G * WD_COS * WD_SCALE,
  y: FBD_BY + WD_COS * WD_M * WD_G * WD_COS * WD_SCALE
}
const fbdMaTip = computed(() => ({
  x: FBD_BX - wdMa.value * WD_SCALE,
  y: FBD_BY
}))
const fbdMaCosTip = computed(() => ({
  x: FBD_BX - WD_COS * wdMa.value * WD_COS * WD_SCALE,
  y: FBD_BY + WD_SIN * wdMa.value * WD_COS * WD_SCALE
}))
const fbdMaSinTip = computed(() => ({
  x: FBD_BX - WD_SIN * wdMa.value * WD_SIN * WD_SCALE,
  y: FBD_BY - WD_COS * wdMa.value * WD_SIN * WD_SCALE
}))
function stopWedge() {
  wdPlaying.value = false
  if (wdRaf) cancelAnimationFrame(wdRaf)
  wdRaf = 0
  wdLast = 0
}
function wdReset() {
  stopWedge()
  wdF.value = 0
}
function wdTick(now: number) {
  if (!wdPlaying.value) return
  if (!wdLast) wdLast = now
  const dt = Math.min(0.05, (now - wdLast) / 1000)
  wdLast = now
  wdF.value = Math.min(
    WD_F_LIMIT,
    wdF.value + scalePlaybackDelta(dt * 85, playbackSpeed.value)
  )
  if (wdF.value >= WD_F_LIMIT - 1e-6) {
    wdF.value = WD_F_LIMIT
    stopWedge()
    return
  }
  wdRaf = requestAnimationFrame(wdTick)
}
function wdToggle() {
  if (wdPlaying.value) {
    stopWedge()
    return
  }
  if (wdF.value >= WD_F_LIMIT - 1e-3) wdF.value = 0
  wdPlaying.value = true
  wdLast = 0
  wdRaf = requestAnimationFrame(wdTick)
}
function wdPreset(f: number) {
  stopWedge()
  wdF.value = Math.max(0, Math.min(WD_F_LIMIT, f))
}
const wedgeSteps = [
  '① 隔离木块，先用符号列原始方程。木块与斜面体相对静止，共同加速度 a 水平向左。把 a 分解到斜面方向和垂直斜面方向：沿斜面向下的分加速度为 a cosθ，垂直斜面向外的分加速度为 a sinθ。取垂直斜面向外为正、沿斜面向上为正，木块受重力 mg、支持力 N、静摩擦力 f：\n　垂直斜面：N − mg cosθ = ma sinθ → N = m(g cosθ + a sinθ)\n　沿斜面：f − mg sinθ = −ma cosθ → f = m(g sinθ − a cosθ)',
  '② 不相对滑动的条件是 |f| ≤ μN。先把 N、f 的符号式代入：\n　|m(g sinθ − a cosθ)| ≤ μm(g cosθ + a sinθ)\n　两边约去 m（m > 0），得 |g sinθ − a cosθ| ≤ μ(g cosθ + a sinθ)。',
  '③ 去绝对值并完整移项，先符号求解 a：因 a ≥ 0，右边 μ(g cosθ + a sinθ) > 0。\n　由 f ≤ μN：g sinθ − a cosθ ≤ μ(g cosθ + a sinθ) → g(sinθ − μ cosθ) ≤ a(cosθ + μ sinθ) → a ≥ g(sinθ − μ cosθ)/(cosθ + μ sinθ)\n　由 f ≥ −μN：g sinθ − a cosθ ≥ −μ(g cosθ + a sinθ) → g(sinθ + μ cosθ) ≥ a(cosθ − μ sinθ) → a ≤ g(sinθ + μ cosθ)/(cosθ − μ sinθ)\n　再代入 g = 10 m/s²、sinθ = sin37° = 0.6、cosθ = cos37° = 0.8、μ = 0.8：\n　a ≥ 10×(0.6 − 0.8×0.8)/(0.8 + 0.8×0.6) = 10×(−0.04)/1.28 = −0.4/1.28 = −0.3125 m/s²\n　a ≤ 10×(0.6 + 0.8×0.8)/(0.8 − 0.8×0.6) = 10×1.24/0.32 = 12.4/0.32 = 38.75 m/s²\n　结合 a ≥ 0，得 0 ≤ a ≤ 38.75 m/s²，临界加速度 a = 38.75 m/s²。',
  '④ 用临界方程 f = −μN 验证：\n　m(g sinθ − a cosθ) = −μm(g cosθ + a sinθ) → g sinθ − a cosθ = −μg cosθ − μa sinθ → a(cosθ − μ sinθ) = g(sinθ + μ cosθ)\n　a = g(sinθ + μ cosθ)/(cosθ − μ sinθ) = 10×(0.6 + 0.8×0.8)/(0.8 − 0.8×0.6) = 12.4/0.32 = 38.75 m/s²。\n　此时 N = m(g cosθ + a sinθ) = 2×(10×0.8 + 38.75×0.6) = 62.5 N，f = m(g sinθ − a cosθ) = 2×(10×0.6 − 38.75×0.8) = −50 N（沿斜面向下），|f| = 50 N = μN，恰好达到最大静摩擦；a 再大木块就相对斜面向上滑动。',
  '⑤ 对整体用 F = (M+m)a 求范围：F = (M+m)a = (6 + 2)a = 8a。由 0 ≤ a ≤ 38.75 m/s² 得 0 ≤ F ≤ 8×38.75 = 310 N，临界推力 Fmax = 310 N。',
  '⑥ 检验下界：F = 0 时 a = 0，N = m g cosθ = 2×10×0.8 = 16 N，f = m g sinθ = 2×10×0.6 = 12 N ≤ μN = 12.8 N（等价于 μ = 0.8 > tanθ = 0.75），不施力时木块本身就能静止在斜面上；又因推力水平向左，F ≥ 0，所以 0 ≤ F ≤ 310 N。'
]
const wedgeStep = ref(0)

function stopAll() {
  stopElev()
  if (scaleRaf) {
    cancelAnimationFrame(scaleRaf)
    scaleRaf = 0
  }
  stopLug()
  stopSlide()
  stopVt()
  stopWedge()
}

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => narrationAudio('newton-second-applications', tab.value, 5))
const ELEV_NARRATION_TIMES = [2, 6.5, 12.5, 18.5, 23]
const LUG_NARRATION_TIMES = [1.2, 1.2, 2.5, 2.6, 2.6]
const SLIDE_NARRATION_TIMES = [1.2, 2, 2.4, 2.9, 2.9]
const CRIT_NARRATION_FS = CRIT_STEP_FS
const VT_NARRATION_TIMES = [0.25, 0.625, 0.9, 0.25, 1.5]
function onNarrationStart() {
  if (tab.value === 'elevator') {
    stopElev()
    elevStep.value = 0
    elevT.value = ELEV_NARRATION_TIMES[0]
  } else if (tab.value === 'scale') {
    scaleStep.value = 0
    resetScale()
    cutScale()
  } else if (tab.value === 'luggage') {
    stopLug()
    lugStep.value = 0
    lugT.value = LUG_NARRATION_TIMES[0]
    lugBeta.value = 20
  } else if (tab.value === 'slide') {
    stopSlide()
    slideStep.value = 0
    slideT.value = 1.2
  } else if (tab.value === 'critical') {
    critGotoStep(0)
  } else if (tab.value === 'vtIncline') {
    vtStep.value = 0
    vtPreset(VT_NARRATION_TIMES[0])
  }
}
function onNarrationStep(step: number) {
  const s = Math.min(step, 4)
  if (tab.value === 'elevator') {
    elevStep.value = s
    stopElev()
    elevT.value = ELEV_NARRATION_TIMES[s]
  } else if (tab.value === 'scale') {
    scaleStep.value = s
    if (!scaleCut.value) cutScale()
  } else if (tab.value === 'luggage') {
    lugStep.value = s
    stopLug()
    lugT.value = LUG_NARRATION_TIMES[s]
    lugBeta.value = s >= 4 ? 18 : 20
  } else if (tab.value === 'slide') {
    slideStep.value = s
    stopSlide()
    slideT.value = Math.min(SLIDE_NARRATION_TIMES[s], slideTotalT.value)
  } else if (tab.value === 'critical') {
    critGotoStep(s)
  } else if (tab.value === 'vtIncline') {
    vtStep.value = s
    vtPreset(VT_NARRATION_TIMES[s])
  }
}
watch(tab, () => {
  stopAll()
})
onBeforeUnmount(() => {
  stopAll()
})
</script>

<template>
  <div class="player coach">
    <div class="head">
      <span class="title">牛顿第二定律的应用 · 例题精讲</span>
      <span class="sub">两类动力学问题、超重失重、临界问题与图像多过程：动画和分步解析</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'elevator' }" @click="tab = 'elevator'">例 1 · 电梯 a-t 图像</button>
      <button :class="{ on: tab === 'scale' }" @click="tab = 'scale'">例 2 · 台秤与斜面</button>
      <button :class="{ on: tab === 'luggage' }" @click="tab = 'luggage'">例 3 · 拉篮与最省力</button>
      <button :class="{ on: tab === 'slide' }" @click="tab = 'slide'">例 4 · 物流滑轨</button>
      <button :class="{ on: tab === 'critical' }" @click="tab = 'critical'">例 5 · 临界：斜劈与小球</button>
      <button :class="{ on: tab === 'vtIncline' }" @click="tab = 'vtIncline'">例 6 · 斜面 v-t 多过程</button>
      <button :class="{ on: tab === 'wedge' }" @click="tab = 'wedge'">例 7 · 斜劈与木块</button>
    </div>

    <NarrationButton
      v-if="tab !== 'wedge'"
      :srcs="narrationSrcs"
      @start="onNarrationStart"
      @step="onNarrationStep"
    />

    <!-- ============ 例 1 ============ -->
    <template v-if="tab === 'elevator'">
      <div class="qbox">
        <div class="qtitle">
          例 1（2024 福建三明模拟·多选）小明用手机软件测量了电梯运行过程中的加速度，规定竖直向上为正方向，简化后的 a-t 图像如图所示。已知 t = 0 时电梯处于静止状态，则以下判断正确的是（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in elevOptions"
            :key="o.key"
            :class="{ on: elevSel.includes(o.key) }"
            @click="toggleElev(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!elevSel.length" @click="elevChecked = true">提交答案</button>
        </div>
        <div v-if="elevChecked" class="row" :class="elevOk ? 'ok' : 'bad'">
          <b>{{ elevOk ? '回答正确！答案 BC' : '再想一想：加速度方向决定超重还是失重' }}</b>
          <span>a 向上（a &gt; 0）超重，a 向下（a &lt; 0）失重；a 与 v 同向加速、反向减速，与 a 的正负无必然联系。</span>
        </div>
      </div>

      <div class="formula">a-t 图像：图线与 t 轴围成的面积 = 速度变化量 Δv</div>
      <svg viewBox="0 0 640 232" role="img" aria-label="电梯加速度时间图像">
        <defs>
          <marker id="nsa-arrow-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
          <marker id="nsa-arrow-elev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
          </marker>
        </defs>
        <line :x1="elevGX(0)" :y1="elevGY(0)" :x2="612" :y2="elevGY(0)" stroke="#94a3b8" stroke-width="2" marker-end="url(#nsa-arrow-g)" />
        <line :x1="elevGX(0)" y1="196" :x2="elevGX(0)" y2="34" stroke="#94a3b8" stroke-width="2" marker-end="url(#nsa-arrow-g)" />
        <text x="620" :y="elevGY(0) + 5" font-size="12" fill="#94a3b8" text-anchor="end">t/s</text>
        <text :x="elevGX(0) - 8" y="34" font-size="12" fill="#94a3b8" text-anchor="end">a/(m·s⁻²)</text>
        <text :x="elevGX(0) - 10" :y="elevGY(0) + 16" font-size="12" fill="#94a3b8">O</text>

        <g v-for="v in [5, 10, 15, 20, 25]" :key="'eg' + v">
          <line :x1="elevGX(v)" :y1="36" :x2="elevGX(v)" :y2="188" stroke="#334155" stroke-width="1" stroke-dasharray="3 5" />
          <text :x="elevGX(v)" y="212" text-anchor="middle" font-size="11" fill="#94a3b8">{{ v }}</text>
        </g>
        <line :x1="elevGX(0)" :y1="elevGY(0.5)" :x2="elevGX(ELEV_TMAX)" :y2="elevGY(0.5)" stroke="#334155" stroke-width="1" stroke-dasharray="3 5" />
        <line :x1="elevGX(0)" :y1="elevGY(-0.5)" :x2="elevGX(ELEV_TMAX)" :y2="elevGY(-0.5)" stroke="#334155" stroke-width="1" stroke-dasharray="3 5" />
        <text :x="elevGX(0) - 8" :y="elevGY(0.5) + 4" text-anchor="end" font-size="11" fill="#94a3b8">0.5</text>
        <text :x="elevGX(0) - 8" :y="elevGY(-0.5) + 4" text-anchor="end" font-size="11" fill="#94a3b8">−0.5</text>

        <path :d="elevPosArea" fill="#3b82f6" opacity="0.2" />
        <path :d="elevNegArea" fill="#f59e0b" opacity="0.22" />
        <polyline :points="elevCurve" fill="none" stroke="#60a5fa" stroke-width="3" />
        <text :x="elevGX(6.5)" :y="elevGY(0.5) - 10" text-anchor="middle" font-size="11" fill="#93c5fd">向上 a：超重 / 加速上升</text>
        <text :x="elevGX(18.5)" :y="elevGY(-0.5) + 20" text-anchor="middle" font-size="11" fill="#fbbf24">向下 a：失重 / 减速上升</text>

        <line :x1="elevGX(elevT)" y1="36" :x2="elevGX(elevT)" y2="194" stroke="#fbbf24" stroke-width="1.5" />
        <circle :cx="elevGX(elevT)" :cy="elevGY(elevSample.a)" r="5" fill="#fbbf24" />
        <text :x="Math.max(120, Math.min(580, elevGX(elevT)))" y="30" text-anchor="middle" font-size="11" fill="#fbbf24">t = {{ elevT.toFixed(1) }} s</text>
      </svg>

      <svg viewBox="0 0 640 190" role="img" aria-label="电梯动画">
        <!-- 电梯井 -->
        <rect x="228" y="12" width="184" height="162" rx="8" fill="none" stroke="#475569" stroke-width="2" />
        <line x1="228" y1="58" x2="412" y2="58" stroke="#334155" stroke-dasharray="4 5" />
        <line x1="228" y1="104" x2="412" y2="104" stroke="#334155" stroke-dasharray="4 5" />
        <line x1="228" y1="150" x2="412" y2="150" stroke="#334155" stroke-dasharray="4 5" />
        <text x="218" y="62" text-anchor="end" font-size="10" fill="#64748b">3F</text>
        <text x="218" y="108" text-anchor="end" font-size="10" fill="#64748b">2F</text>
        <text x="218" y="154" text-anchor="end" font-size="10" fill="#64748b">1F</text>
        <!-- 钢索 -->
        <line x1="320" y1="12" x2="320" :y2="elevCarY" stroke="#64748b" stroke-width="1.5" />
        <!-- 电梯轿厢 -->
        <g :transform="`translate(0, ${elevCarY - 98})`">
          <rect x="250" y="98" width="140" height="52" rx="6" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
          <!-- 人 + 体重计 -->
          <rect x="300" y="139" width="40" height="7" rx="3" fill="#475569" stroke="#e2e8f0" />
          <circle cx="320" cy="114" r="6" fill="#fbbf24" />
          <line x1="320" y1="120" x2="320" y2="132" stroke="#fbbf24" stroke-width="3" />
          <line x1="320" y1="124" x2="310" y2="130" stroke="#fbbf24" stroke-width="2" />
          <line x1="320" y1="124" x2="330" y2="130" stroke="#fbbf24" stroke-width="2" />
          <line x1="320" y1="132" x2="314" y2="139" stroke="#fbbf24" stroke-width="2" />
          <line x1="320" y1="132" x2="326" y2="139" stroke="#fbbf24" stroke-width="2" />
          <text x="256" y="114" font-size="11" fill="#ffffff">电梯</text>
          <text x="256" y="130" font-size="10" fill="#ffffff">50 kg</text>
        </g>
        <!-- 加速度箭头 -->
        <template v-if="elevSample.a > 0.02">
          <line x1="452" y1="100" x2="452" y2="62" stroke="#f97316" stroke-width="4" marker-end="url(#nsa-arrow-elev)" />
          <text x="464" y="84" font-size="12" font-weight="700" fill="#fb923c">a 向上</text>
        </template>
        <template v-else-if="elevSample.a < -0.02">
          <line x1="452" y1="62" x2="452" y2="100" stroke="#f97316" stroke-width="4" marker-end="url(#nsa-arrow-elev)" />
          <text x="464" y="84" font-size="12" font-weight="700" fill="#fb923c">a 向下</text>
        </template>
        <text v-else x="464" y="84" font-size="12" fill="#94a3b8">a = 0</text>
        <text x="452" y="118" font-size="11" fill="#93c5fd">v = {{ elevSample.v.toFixed(2) }} m/s</text>
      </svg>

      <div class="readout">
        <span>{{ elevPhase }}</span>
        <span>a = {{ elevSample.a.toFixed(2) }} m/s²</span>
        <span>v = {{ elevSample.v.toFixed(2) }} m/s</span>
        <span>视重 F_N = m(g+a) = {{ elevScaleRead.toFixed(0) }} N（mg = 500 N）</span>
        <span>{{ elevState }}</span>
      </div>
      <div class="picks">
        <button @click="elevToggle">{{ elevPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="elevReset">↺ 重置</button>
        <button :class="{ on: elevT >= 0 && elevT < 4 }" @click="elevPreset(2)">0~4 s 静止</button>
        <button :class="{ on: elevT >= 4 && elevT < 9 }" @click="elevPreset(6.5)">4~9 s 加速上升</button>
        <button :class="{ on: elevT >= 9 && elevT < 16 }" @click="elevPreset(12.5)">9~16 s 匀速上升</button>
        <button :class="{ on: elevT >= 16 && elevT < 21 }" @click="elevPreset(18.5)">16~21 s 减速上升</button>
        <button :class="{ on: elevT >= 21 }" @click="elevPreset(23)">21~25 s 停止</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>时间 t = {{ elevT.toFixed(2) }} s</span><input v-model.number="elevT" type="range" min="0" max="25" step="0.05" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>BC</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>先由 a-t 图按时间顺序判断运动过程（取竖直向上为正）：0~4 s 内 a = 0，电梯静止；4~9 s 内 a &gt; 0，加速度方向竖直向上，电梯由静止开始加速上升，处于超重状态，其中 8~9 s 内 a 虽在减小但方向仍向上，速度仍在增大，做加速度减小的加速运动；9~16 s 内 a = 0，电梯保持 9 s 末的向上速度匀速上升；16~21 s 内 a &lt; 0，加速度方向竖直向下，电梯向上减速，处于失重状态，速度方向仍向上，21 s 末速度减为零。4~9 s 与 16~21 s 的 a-t 图线与时间轴围成的正、负面积大小相等，总速度变化量为 0，与算出的 21 s 末速度为零一致。<br />再逐项判断：t = 9 s 时 a = 0，不处于失重状态，A 错误；8~9 s 内 a &gt; 0，仍在加速，B 正确；10~15 s 内电梯匀速上升，C 正确；16~17 s 内电梯向上减速、仍在上行，D 错误。答案 BC。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in elevSteps" :key="s" class="step" :class="{ active: i === elevStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="elevStep === 0" @click="elevStep--">上一步</button>
        <button :disabled="elevStep >= elevSteps.length - 1" @click="elevStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>超重、失重与运动方向无关，只看加速度方向（a 向上超重、a 向下失重）；a-t 图像与时间轴围成的面积表示速度变化量；判断加速还是减速看 a 与 v 的方向关系。</span>
      </div>
    </template>

    <!-- ============ 例 2 ============ -->
    <template v-else-if="tab === 'scale'">
      <div class="qbox">
        <div class="qtitle">
          例 2（台秤与斜面）如图，重力为 4 N 的物块用一平行于斜面的细线拴在斜面上端的小柱上，整个装置固定在台秤上并保持静止，斜面倾角为 30°。物块与斜面间无摩擦，烧断细线后物块下滑。与静止时比较，台秤的读数（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in scaleOptions"
            :key="o.key"
            :class="{ on: scaleSel === o.key }"
            @click="pickScale(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!scaleSel" @click="scaleChecked = true">提交答案</button>
          <button v-if="!scaleCut" @click="cutScale">✂ 烧断细线</button>
          <button v-else @click="resetScale">↺ 复原</button>
          <PlaybackSpeedControl v-model="playbackSpeed" />
        </div>
        <div v-if="scaleChecked" class="row" :class="scaleOk ? 'ok' : 'bad'">
          <b>{{ scaleOk ? '回答正确！答案 C' : '再想一想：物块下滑时有向下的分加速度' }}</b>
          <span>物块有竖直向下的分加速度，系统整体处于失重状态，台秤读数减小。</span>
        </div>
      </div>

      <div class="formula">物块下滑：a = g sinθ，竖直向下分加速度 a_y = g sin²θ</div>
      <svg viewBox="0 0 640 440" role="img" aria-label="台秤与斜面动画">
        <defs>
          <marker id="nsa-arrow-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
          </marker>
        </defs>
        <!-- 斜面 -->
        <polygon
          :points="`${scaleA.x},${scaleA.y} ${scaleC.x},${scaleC.y} ${scaleC.x},${scaleA.y}`"
          fill="#1e3a8a"
          opacity="0.35"
          stroke="#60a5fa"
          stroke-width="2"
        />
        <line :x1="scaleA.x" :y1="scaleA.y" :x2="scaleC.x" :y2="scaleC.y" stroke="#93c5fd" stroke-width="4" />
        <!-- 角度 -->
        <path
          :d="`M ${scaleA.x + 42} ${scaleA.y} A 42 42 0 0 0 ${scaleA.x + 42 * Math.cos(scaleRad)} ${scaleA.y - 42 * Math.sin(scaleRad)}`"
          fill="none"
          stroke="#fbbf24"
          stroke-width="2"
        />
        <text :x="scaleA.x + 56" :y="scaleA.y - 12" font-size="12" fill="#fbbf24">θ = {{ scaleTheta }}°</text>
        <!-- 小柱与细线 -->
        <circle :cx="scalePeg.x" :cy="scalePeg.y" r="4" fill="#fbbf24" />
        <line
          v-if="!scaleCut"
          :x1="scaleBlock.x"
          :y1="scaleBlock.y"
          :x2="scalePeg.x"
          :y2="scalePeg.y"
          stroke="#cbd5e1"
          stroke-width="2.5"
        />
        <text v-else x="100" y="40" font-size="12" fill="#f87171">✂ 细线已烧断</text>
        <!-- 物块 -->
        <g :transform="`translate(${scaleBlock.x}, ${scaleBlock.y}) rotate(${-scaleTheta})`">
          <rect x="-27" y="-16" width="54" height="32" rx="5" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
          <text x="0" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">4 N</text>
        </g>
        <!-- 下滑时加速度分解提示 -->
        <template v-if="scaleCut">
          <line :x1="548" y1="110" x2="548" y2="150" stroke="#f97316" stroke-width="3.5" marker-end="url(#nsa-arrow-s)" />
          <text x="560" y="128" font-size="12" font-weight="700" fill="#fb923c">a_y</text>
          <text x="560" y="146" font-size="11" fill="#fb923c">= {{ scaleAy.toFixed(2) }} m/s²</text>
        </template>
        <!-- 台秤 -->
        <rect x="84" y="332" width="472" height="16" rx="6" fill="#334155" stroke="#64748b" />
        <rect x="246" y="348" width="148" height="58" rx="10" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
        <circle cx="282" cy="377" r="18" fill="none" stroke="#ffffff" stroke-width="2" />
        <line
          x1="282"
          y1="377"
          :x2="282 + 12 * Math.sin(scaleLoss * 0.5)"
          :y2="377 - 12 * Math.cos(scaleLoss * 0.5)"
          stroke="#fbbf24"
          stroke-width="2.5"
        />
        <text x="320" y="374" font-size="11" fill="#ffffff">台秤示数</text>
        <text x="320" y="392" font-size="12" font-weight="700" fill="#ffffff">
          {{ scaleCut ? `减小 ${Number(scaleLoss.toFixed(2))} N` : '静止时' }}
        </text>
      </svg>

      <div class="readout">
        <span>倾角 θ = {{ scaleTheta }}°（原题 30°）</span>
        <span>a_y = g sin²θ = {{ scaleAy.toFixed(2) }} m/s²</span>
        <span>台秤读数比静止时减小 ΔN = G sin²θ = {{ Number(scaleLoss.toFixed(2)) }} N</span>
      </div>
      <div class="sliders">
        <label><span>斜面倾角 θ = {{ scaleTheta }}°</span><input v-model.number="scaleTheta" type="range" min="15" max="40" step="5" /></label>
      </div>
      <div class="row">
        <b>提示</b>
        <span>选项针对 θ = 30° 的原题；拖动滑块可以探索一般情况：θ = 30° 时 ΔN = 1 N，θ = 40° 时 ΔN ≈ {{ Number((4 * Math.pow(Math.sin((40 * Math.PI) / 180), 2)).toFixed(2)) }} N。</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>C</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>装置静止时，物块与装置都平衡，台秤读数等于装置重与 4 N 之和。烧断细线后，物块沿光滑斜面下滑，加速度 a = g sin30° = 0.5g，方向沿斜面向下；其竖直向下的分加速度 a_y = a sin30° = g sin²30° = 0.25g。对物块与装置（含台秤）整体，竖直方向有（M装置 + m物）g − N = m物·a_y，所以台秤支持力比静止时减小 ΔN = m物·a_y = (4 N / g)·0.25g = 1 N，即读数减小 1 N，选 C。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in scaleSteps" :key="s" class="step" :class="{ active: i === scaleStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="scaleStep === 0" @click="scaleStep--">上一步</button>
        <button :disabled="scaleStep >= scaleSteps.length - 1" @click="scaleStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>系统内一部分有加速度时，可以对整体列“系统牛顿第二定律”：竖直方向 支持力（或拉力）= 系统总重 − Σm_i a_y（a_y 为各部分竖直向下的加速度分量）。本题物块下滑有向下的 a_y，装置静止，所以视重减小 m a_y —— 这正是“局部失重”的台秤问题。</span>
      </div>
    </template>

    <!-- ============ 例 3 ============ -->
    <template v-else-if="tab === 'luggage'">
      <div class="qbox">
        <div class="qtitle">
          例 3（2024 浙江嘉兴模拟）某人用 F = 50 N 的力拉着质量 m = 10 kg 的超市拉篮沿水平地面运动，拉力 F 与水平方向的夹角 α = 53°，从静止开始经 t = 2 s 拉篮移动距离 x = 2 m，这时松开手，拉篮又滑行了一段距离后停下。拉篮可看成质点，空气阻力不计，g 取 10 m/s²，sin53° = 0.8，cos53° = 0.6。求：
          （1）拉篮与地面间的动摩擦因数；（2）松开手拉篮还能运动多远；（3）拉力 F 与水平地面的夹角 β 多大时最省力（结果用 β 角的正切函数值表示）。
        </div>
      </div>

      <div class="formula">{{ lugState.phase }}</div>
      <svg viewBox="0 0 640 232" role="img" aria-label="拉篮运动动画">
        <defs>
          <marker id="nsa-arrow-lf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="nsa-arrow-lv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
          <marker id="nsa-arrow-lfr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f87171" />
          </marker>
        </defs>
        <line x1="36" y1="180" x2="608" y2="180" stroke="#475569" stroke-width="4" />
        <text x="40" y="206" font-size="11" fill="#94a3b8">水平地面</text>
        <!-- 拉篮 -->
        <g :transform="`translate(${lugPx}, 0)`">
          <rect x="-32" y="112" width="64" height="44" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
          <line x1="-18" y1="112" x2="-18" y2="98" stroke="#93c5fd" stroke-width="2.5" />
          <line x1="18" y1="112" x2="18" y2="98" stroke="#93c5fd" stroke-width="2.5" />
          <line x1="-18" y1="98" x2="18" y2="98" stroke="#93c5fd" stroke-width="2.5" />
          <circle cx="-18" cy="160" r="8" fill="#0b1220" stroke="#94a3b8" stroke-width="2" />
          <circle cx="18" cy="160" r="8" fill="#0b1220" stroke="#94a3b8" stroke-width="2" />
          <text x="0" y="138" text-anchor="middle" font-size="11" fill="#ffffff">拉篮</text>
        </g>
        <!-- 拉力（加速阶段） -->
        <template v-if="lugT <= 2">
          <line :x1="lugPx + 54" :y1="96" :x2="lugPx + 54 + 48" :y2="96 - 64" stroke="#fbbf24" stroke-width="4" marker-end="url(#nsa-arrow-lf)" />
          <line :x1="lugPx + 54" :y1="96" :x2="lugPx + 54 + 58" :y2="96" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" />
          <text :x="lugPx + 54 + 2" :y="24" text-anchor="start" font-size="12" fill="#fbbf24">F = 50 N</text>
          <text :x="lugPx + 54 + 26" y="112" font-size="11" fill="#fbbf24">α = 53°</text>
        </template>
        <!-- 松手后摩擦力 -->
        <template v-else>
          <line :x1="lugPx - 34" y1="142" :x2="lugPx - 74" y2="142" stroke="#f87171" stroke-width="3.5" marker-end="url(#nsa-arrow-lfr)" />
          <text :x="lugPx - 56" y="132" text-anchor="middle" font-size="11" fill="#f87171">f = μmg</text>
        </template>
        <!-- 速度箭头 -->
        <line :x1="lugPx" y1="62" :x2="lugPx + lugVLen" y2="62" stroke="#38bdf8" stroke-width="3.5" marker-end="url(#nsa-arrow-lv)" />
        <text :x="lugPx + lugVLen / 2" y="50" text-anchor="middle" font-size="11" fill="#7dd3fc">v = {{ lugState.v.toFixed(2) }} m/s</text>
        <!-- 已行驶距离标注 -->
        <line x1="70" y1="192" :x2="lugPx" y2="192" stroke="#64748b" stroke-width="1.5" />
        <text x="70" y="206" font-size="10" fill="#64748b">0</text>
      </svg>

      <div class="readout">
        <span>t = {{ lugT.toFixed(2) }} s</span>
        <span>x = {{ lugState.x.toFixed(2) }} m</span>
        <span>v = {{ lugState.v.toFixed(2) }} m/s</span>
        <span>a = {{ lugState.a.toFixed(1) }} m/s²</span>
      </div>
      <div class="picks">
        <button @click="lugToggle">{{ lugPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="lugReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>时间 t = {{ lugT.toFixed(2) }} s</span><input v-model.number="lugT" type="range" min="0" max="2.6" step="0.05" /></label>
      </div>

      <div class="formula">最省力探索：F = μmg / (cosβ + μ sinβ)，μ = 1/3、mg = 100 N</div>
      <svg viewBox="0 0 640 210" role="img" aria-label="拉力与夹角关系图像">
        <line x1="60" y1="168" x2="618" y2="168" stroke="#94a3b8" stroke-width="2" />
        <line x1="60" y1="168" x2="60" y2="20" stroke="#94a3b8" stroke-width="2" />
        <text x="630" y="158" font-size="11" fill="#94a3b8" text-anchor="end">β/(°)</text>
        <text x="60" y="16" font-size="11" fill="#94a3b8">F/N</text>
        <g v-for="b in [0, 20, 40, 60, 80]" :key="'lb' + b">
          <line :x1="lugBX(b)" y1="168" :x2="lugBX(b)" y2="172" stroke="#64748b" />
          <text :x="lugBX(b)" y="186" text-anchor="middle" font-size="11" fill="#64748b">{{ b }}</text>
        </g>
        <g v-for="f in [30, 40, 50, 60, 70]" :key="'lf' + f">
          <line x1="56" :y1="lugBY(f)" x2="60" :y2="lugBY(f)" stroke="#64748b" />
          <text x="52" :y="lugBY(f) + 4" text-anchor="end" font-size="11" fill="#64748b">{{ f }}</text>
        </g>
        <polyline :points="lugCurve" fill="none" stroke="#60a5fa" stroke-width="3" />
        <circle :cx="lugBX(LUG_BEST_B)" :cy="lugBY(LUG_BEST_F)" r="5" fill="#22c55e" />
        <text :x="lugBX(LUG_BEST_B) + 10" :y="lugBY(LUG_BEST_F) - 8" font-size="11" fill="#86efac">最小 F ≈ 31.6 N（tanβ = 1/3）</text>
        <line :x1="lugBX(lugBeta)" y1="22" :x2="lugBX(lugBeta)" y2="168" stroke="#fbbf24" stroke-width="1.5" />
        <circle :cx="lugBX(lugBeta)" :cy="lugBY(lugF)" r="5" fill="#fbbf24" />
        <text :x="Math.min(600, lugBX(lugBeta))" y="34" text-anchor="middle" font-size="11" fill="#fbbf24">β = {{ lugBeta }}°，F = {{ lugF.toFixed(1) }} N</text>
      </svg>
      <div class="sliders">
        <label><span>夹角 β = {{ lugBeta }}°</span><input v-model.number="lugBeta" type="range" min="0" max="80" step="1" /></label>
      </div>
      <div class="readout">
        <span>β = {{ lugBeta }}°：所需最小拉力 F = {{ lugF.toFixed(2) }} N</span>
        <span>tanβ = {{ Math.tan(lugBetaRad).toFixed(2) }}，μ = 1/3 ≈ {{ (1 / 3).toFixed(2) }}</span>
        <span>理论最省力：tanβ = μ = 1/3（β ≈ {{ LUG_BEST_B.toFixed(1) }}°），F_min ≈ {{ LUG_BEST_F.toFixed(1) }} N</span>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）μ = 1/3；（2）还能运动 0.6 m；（3）tanβ = μ = 1/3（β ≈ 18.4°）时最省力。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          （1）拉篮从静止开始匀加速，由 x = ½a₁t² 得 a₁ = 2x/t² = 2×2/2² = 1 m/s²。对拉篮受力分析，水平方向 F cos53° − μ(mg − F sin53°) = ma₁，代入 50×0.6 − μ(10×10 − 50×0.8) = 10×1，即 30 − 60μ = 10，解得 μ = 1/3。
          （2）松手时拉篮速度 v = a₁t = 2 m/s；松手后只受摩擦力，a₂ = μg = 10/3 m/s²，由 v² = 2a₂x′ 得 x′ = v²/(2a₂) = 4/(20/3) = 0.6 m。
          （3）设拉力与水平方向夹角为 β，拉篮要在水平地面上运动：F cosβ − μ(mg − F sinβ) ≥ 0，解得 F ≥ μmg/(cosβ + μ sinβ)。由辅助角公式 cosβ + μ sinβ = √(1+μ²)·sin(β + φ)（tanφ = 1/μ），当 sin(β+φ) = 1 时分母最大，F 最小，此时 tanβ = μ = 1/3，即 β ≈ 18.4°，最省力。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in lugSteps" :key="s" class="step" :class="{ active: i === lugStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="lugStep === 0" @click="lugStep--">上一步</button>
        <button :disabled="lugStep >= lugSteps.length - 1" @click="lugStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>两类动力学问题以加速度为桥梁：由运动学公式求 a，再对物体受力分析列 F合 = ma。有斜向拉力时注意支持力 N = mg − F sinβ，摩擦力 f = μN 会随 F 的竖直分量变化；求极值可用辅助角公式（或求导），结论 tanβ = μ 时最省力。</span>
      </div>
    </template>

    <!-- ============ 例 5 ============ -->
    <template v-else-if="tab === 'critical'">
      <div class="qbox">
        <div class="qtitle">
          例 5 光滑水平地面上放着一个质量为 M = 3 kg、倾角 θ = 37° 的光滑斜劈 A，斜劈顶端钉有一枚钉子，一条与斜面平行的轻线一端系在钉子上，另一端拴着一个质量为 m = 1 kg 的小球 B，小球靠在斜面上。现用水平向右的恒力 F 拉斜劈，取 g = 10 m/s²，sin37° = 0.6，cos37° = 0.8。求：<br />
          （1）B 与 A 之间恰好无挤压时，拉力 F 的大小；<br />
          （2）若 F = 60 N，求此时轻线对 B 的拉力大小和 B 对斜面的压力大小。
        </div>
      </div>

      <div class="formula">{{ critState }}</div>
      <svg class="crit-main-svg" viewBox="0 0 640 392" role="img" aria-label="临界问题斜劈与小球动画及受力分析">
        <defs>
          <marker id="nsa-arrow-cg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f87171" />
          </marker>
          <marker id="nsa-arrow-cn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
          <marker id="nsa-arrow-ct" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
          <marker id="nsa-arrow-cf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
          </marker>
          <marker id="nsa-arrow-cr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#c084fc" />
          </marker>
          <marker id="nsa-arrow-ca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
        </defs>
        <!-- 右侧受力分析与计算面板 -->
        <rect class="crit-callout" x="394" y="24" width="234" height="352" rx="12" fill="#0f172a" stroke="#334155" />
        <!-- 光滑水平面 -->
        <line x1="54" y1="302" x2="386" y2="302" stroke="#475569" stroke-width="3" stroke-dasharray="6 4" />
        <text x="60" y="324" font-size="11" fill="#94a3b8">光滑水平面</text>
        <!-- 斜劈 -->
        <polygon
          :points="`${CRIT_AX},${CRIT_AY} ${CRIT_CX},${CRIT_AY} ${CRIT_CX},${CRIT_CY}`"
          fill="#1e3a8a"
          opacity="0.4"
          stroke="#60a5fa"
          stroke-width="1.5"
        />
        <line :x1="CRIT_AX" :y1="CRIT_AY" :x2="CRIT_CX" :y2="CRIT_CY" stroke="#93c5fd" stroke-width="4" />
        <text :x="CRIT_AX + 46" :y="CRIT_AY - 22" font-size="12" fill="#bfdbfe">斜劈 A（M = 3 kg）</text>
        <!-- 倾角 -->
        <path
          :d="`M ${CRIT_AX + 42} ${CRIT_AY} A 42 42 0 0 0 ${CRIT_AX + 42 * Math.cos(CRIT_RAD)} ${CRIT_AY - 42 * Math.sin(CRIT_RAD)}`"
          fill="none"
          stroke="#fbbf24"
          stroke-width="2"
        />
        <text :x="CRIT_AX + 48" :y="CRIT_AY - 10" font-size="11" fill="#fbbf24">θ = 37°</text>
        <!-- 钉子 -->
        <circle :cx="CRIT_CX" :cy="CRIT_CY" r="4" fill="#e2e8f0" />
        <text :x="CRIT_CX + 10" :y="CRIT_CY + 4" font-size="11" fill="#e2e8f0">钉子</text>
        <!-- 脱离前位置 -->
        <circle
          v-if="!critContact"
          :cx="critBallRest.x"
          :cy="critBallRest.y"
          r="11"
          fill="none"
          stroke="#64748b"
          stroke-width="1.5"
          stroke-dasharray="4 4"
        />
        <!-- 轻线 -->
        <line :x1="CRIT_CX" :y1="CRIT_CY" :x2="critBall.x" :y2="critBall.y" stroke="#fbbf24" stroke-width="2.5" />
        <!-- N = 0 时画平行四边形（mg + T = F合） -->
        <template v-if="critNoNormal && critNet > 0.05">
          <line :x1="critGravityTip.x" :y1="critGravityTip.y" :x2="critNetTip.x" :y2="critNetTip.y" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
          <line :x1="critTTip.x" :y1="critTTip.y" :x2="critNetTip.x" :y2="critNetTip.y" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        </template>

        <!-- 与水平方向的 37° 夹角 -->
        <template v-if="critContact && critT * CRIT_SCALE > 28">
          <path
            :d="`M ${critBall.x + 26} ${critBall.y} A 26 26 0 0 0 ${critBall.x + 26 * Math.cos(CRIT_RAD)} ${critBall.y - 26 * Math.sin(CRIT_RAD)}`"
            fill="none"
            stroke="#fbbf24"
            stroke-width="1.5"
          />
          <text :x="critBall.x + 31" :y="critBall.y - 7" font-size="10" fill="#fbbf24">37°</text>
        </template>

        <!-- 重力 -->
        <line :x1="critBall.x" :y1="critBall.y" :x2="critGravityTip.x" :y2="critGravityTip.y" stroke="#f87171" stroke-width="3" marker-end="url(#nsa-arrow-cg)" />
        <!-- 支持力 -->
        <template v-if="critN > 0.05">
          <line :x1="critBall.x" :y1="critBall.y" :x2="critNTip.x" :y2="critNTip.y" stroke="#38bdf8" stroke-width="3" marker-end="url(#nsa-arrow-cn)" />
        </template>
        <template v-else>
          <line
            :x1="critBall.x"
            :y1="critBall.y"
            :x2="critBall.x - CRIT_SIN * 30"
            :y2="critBall.y - CRIT_COS * 30"
            stroke="#64748b"
            stroke-width="1.5"
            stroke-dasharray="4 4"
          />
        </template>
        <!-- 轻线拉力 -->
        <line :x1="critBall.x" :y1="critBall.y" :x2="critTTip.x" :y2="critTTip.y" stroke="#34d399" stroke-width="3" marker-end="url(#nsa-arrow-ct)" />
        <!-- 合力 -->
        <template v-if="critNet > 0.05">
          <line :x1="critBall.x" :y1="critBall.y" :x2="critNetTip.x" :y2="critNetTip.y" stroke="#c084fc" stroke-width="3.5" marker-end="url(#nsa-arrow-cr)" />
        </template>

        <!-- 小球 B -->
        <circle :cx="critBall.x" :cy="critBall.y" r="11" fill="#fbbf24" stroke="#fde68a" stroke-width="2" />
        <text :x="critBall.x" :y="critBall.y + 4" text-anchor="middle" font-size="10" font-weight="700" fill="#0b1220">B</text>
        <text :x="critBall.x - 14" :y="critBall.y - 16" text-anchor="end" font-size="10" fill="#fde68a">m = 1 kg</text>

        <!-- 力的标注 -->
        <text :x="critBall.x + 7" :y="critGravityTip.y + 12" font-size="10" fill="#fca5a5">mg = 10 N</text>
        <template v-if="critN > 0.05">
          <text :x="critNTip.x - 6" :y="critNTip.y - 4" text-anchor="end" font-size="10" fill="#7dd3fc">N = {{ critFrac(critN) }} N</text>
        </template>
        <text v-else :x="critBall.x - CRIT_SIN * 30 - 6" :y="critBall.y - CRIT_COS * 30 - 2" text-anchor="end" font-size="10" fill="#94a3b8">
          {{ critNearCritical ? 'N = 0（临界）' : 'N = 0（脱离）' }}
        </text>
        <text :x="critTTip.x + 8" :y="critTTip.y - 4" font-size="10" fill="#86efac">T = {{ critTText }} N</text>
        <template v-if="critNet > 0.05">
          <text :x="critNetTip.x + 8" :y="critNetTip.y + 15" font-size="10" fill="#d8b4fe">F合 = ma = {{ critFrac(critNet) }} N</text>
        </template>
        <text v-else :x="critBall.x + 10" :y="critBall.y + 15" font-size="10" fill="#d8b4fe">F合 = 0</text>

        <!-- 拉斜劈的力 -->
        <line :x1="CRIT_CX + 8" y1="272" :x2="CRIT_CX + 50" y2="272" stroke="#f97316" stroke-width="4" marker-end="url(#nsa-arrow-cf)" />
        <text :x="CRIT_CX + 46" y="260" text-anchor="end" font-size="11" fill="#fb923c">F = {{ critFrac(critF) }} N</text>

        <!-- 加速度 -->
        <template v-if="critA > 0.05">
          <line x1="70" y1="370" :x2="70 + critAccelLen" y2="370" stroke="#fbbf24" stroke-width="3" marker-end="url(#nsa-arrow-ca)" />
        </template>
        <text x="70" y="354" font-size="10.5" fill="#fde68a">a = {{ critFrac(critA) }} m/s²（水平向右，由 F合 = ma 决定）</text>

        <!-- 右侧状态说明 -->
        <template v-if="critNearCritical">
          <text x="406" y="48" font-size="11.5" font-weight="700" fill="#fbbf24">临界状态：N = 0</text>
          <text x="406" y="74" font-size="11" fill="#cbd5e1">隔离 B：只受 mg 与 T</text>
          <text x="406" y="98" font-size="11" fill="#cbd5e1">竖直：T sin37° = mg</text>
          <text x="406" y="122" font-size="11" fill="#86efac">T = mg/sin37° = 50/3 N</text>
          <text x="406" y="146" font-size="11" fill="#cbd5e1">水平：F合 = T cos37°</text>
          <text x="406" y="170" font-size="11" fill="#d8b4fe">F合 = mg/tan37° = 40/3 N</text>
          <text x="406" y="194" font-size="11" fill="#fde68a">a = F合/m = 40/3 m/s²</text>
          <text x="406" y="218" font-size="11" fill="#bfdbfe">整体：F = (M+m)a</text>
          <text x="406" y="242" font-size="11" fill="#bfdbfe">= 4×40/3 = 160/3 N</text>
          <text x="406" y="272" font-size="10" fill="#94a3b8">先隔离 B 求 a，再整体求 F</text>
        </template>
        <template v-else-if="critContact">
          <text x="406" y="48" font-size="11.5" font-weight="700" fill="#38bdf8">接触状态：N &gt; 0</text>
          <text x="406" y="74" font-size="11" fill="#cbd5e1">隔离 B：受 mg、N、T 三力</text>
          <text x="406" y="98" font-size="11" fill="#cbd5e1">沿斜面：T − mg sin37° = ma cos37°</text>
          <text x="406" y="122" font-size="11" fill="#cbd5e1">垂直斜面：N = mg cos37° − ma sin37°</text>
          <text x="406" y="146" font-size="11" fill="#d8b4fe">F合 = ma = {{ critFrac(critNet) }} N</text>
          <text x="406" y="170" font-size="11" fill="#86efac">T = {{ critTText }} N</text>
          <text x="406" y="194" font-size="11" fill="#7dd3fc">N = {{ critFrac(critN) }} N</text>
          <text x="406" y="218" font-size="11" fill="#bfdbfe">整体：F = (M+m)a = {{ critFrac(critF) }} N</text>
          <text x="406" y="248" font-size="10" fill="#94a3b8">F合 = ma，方向水平向右</text>
        </template>
        <template v-else>
          <text x="406" y="48" font-size="11.5" font-weight="700" fill="#f87171">已脱离：N = 0</text>
          <text x="406" y="74" font-size="11" fill="#cbd5e1">隔离 B：只受 mg 与 T</text>
          <text x="406" y="98" font-size="11" fill="#cbd5e1">竖直：T sinφ = mg</text>
          <text x="406" y="122" font-size="11" fill="#cbd5e1">水平：T cosφ = ma = F合</text>
          <text x="406" y="146" font-size="11" fill="#bfdbfe">整体：a = F/(M+m)</text>
          <text x="406" y="170" font-size="11" fill="#fde68a">a = {{ critFrac(critA) }} m/s²</text>
          <text x="406" y="194" font-size="11" fill="#86efac">T = m√(a²+g²)</text>
          <text x="406" y="218" font-size="11" fill="#86efac">= {{ critTText }} N</text>
          <text x="406" y="248" font-size="10" fill="#94a3b8">φ 为轻线与水平方向夹角</text>
        </template>
      </svg>

      <div class="readout">
        <span>{{ critState }}</span>
        <span>F = {{ critFrac(critF) }} N</span>
        <span>a = {{ critFrac(critA) }} m/s²（水平向右）</span>
        <span>B 所受合力 F合 = ma = {{ critFrac(critNet) }} N</span>
        <span>支持力 N = {{ critFrac(critN) }} N</span>
        <span>轻线拉力 T = {{ critTText }} N</span>
        <span>轻线方向：{{ critAngleText }}</span>
      </div>
      <div class="picks">
        <button :class="{ on: critF === 0 }" @click="critPreset(0)">F = 0（静止）</button>
        <button :class="{ on: critNearCritical }" @click="critPreset(CRIT_FC)">F = 160/3 N（临界 N = 0）</button>
        <button :class="{ on: Math.abs(critF - 60) < 0.05 }" @click="critPreset(60)">F = 60 N（脱离）</button>
      </div>
      <div class="sliders">
        <label><span>水平拉力 F = {{ critFrac(critF) }} N</span><input v-model.number="critF" type="range" min="0" max="80" step="1" /></label>
      </div>

      <div class="analysis-head">受力分析与分步计算</div>
      <div class="crit-eq">
        <template v-if="critNearCritical">
          <span><b>① 临界条件</b>N = 0，B 只受 mg 与 T</span>
          <span><b>② 隔离 B（竖直）</b>T sin37° = mg → T = 50/3 N</span>
          <span><b>③ 隔离 B（水平）</b>F合 = T cos37° = mg/tan37° = 40/3 N</span>
          <span><b>④ 求加速度</b>a = F合/m = g/tan37° = 40/3 m/s²</span>
          <span><b>⑤ 再整体求 F</b>F = (M+m)a = 4×40/3 = 160/3 N</span>
        </template>
        <template v-else-if="critContact">
          <span><b>隔离 B（沿斜面）</b>T − mg sin37° = ma cos37°</span>
          <span><b>隔离 B（垂直斜面）</b>N = mg cos37° − ma sin37°</span>
          <span><b>合力</b>F合 = ma = {{ critFrac(critNet) }} N，方向水平向右</span>
          <span><b>联系整体</b>F = (M+m)a = {{ critFrac(critF) }} N</span>
        </template>
        <template v-else>
          <span><b>脱离后</b>N = 0，B 只受 mg 与 T</span>
          <span><b>竖直</b>T sinφ = mg；<b>水平</b>T cosφ = ma</span>
          <span><b>加速度</b>a = F/(M+m) = {{ critFrac(critA) }} m/s²</span>
          <span><b>拉力</b>T = m√(a²+g²) = {{ critTText }} N</span>
        </template>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）F = 160/3 N；（2）轻线拉力 T = 5√13 N，B 对斜面的压力为 0。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          （1）先隔离小球 B。恰好无挤压时 N = 0，B 只受重力 mg 和沿轻线方向的拉力 T（与水平成 37°）。B 随斜劈水平向右加速，竖直方向无加速度：竖直方向 T sin37° = mg，得 T = mg/sin37° = 50/3 N；水平方向 B 所受合力 F合 = T cos37° = mg/tan37° = 40/3 N，方向水平向右。由牛顿第二定律 a = F合/m = g/tan37° = 40/3 m/s²。再对 A、B 整体：F = (M+m)a = 4×40/3 = 160/3 N。<br />
          （2）F = 60 N 时整体 a = 60/4 = 15 m/s² &gt; 40/3 m/s²，小球已离开斜面，N = 0。对 B：T sinφ = mg，T cosφ = ma，所以 T = m√(a²+g²) = 5√13 N，B 对斜面的压力为 0。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in critSteps" :key="s" class="step" :class="{ active: i === critStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="critStep === 0" @click="critGotoStep(critStep - 1)">上一步</button>
        <button :disabled="critStep >= critSteps.length - 1" @click="critGotoStep(critStep + 1)">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>临界问题先抓临界条件（如“恰好无挤压”N = 0），隔离临界物体，由临界受力求出该物体的合力和临界加速度，再对整体用牛顿第二定律求临界外力；不要一开始就把待求的 F 当成已知去算 a = F/(M+m)。一般接触状态下隔离 B 可列：沿斜面 T − mg sinθ = ma cosθ，垂直斜面 N = mg cosθ − ma sinθ，令 N = 0 得到 a = g/tanθ。F 超过临界值后小球脱离斜面，公式随之改变。</span>
      </div>
    </template>

    <!-- ============ 例 6 ============ -->
    <template v-else-if="tab === 'vtIncline'">
      <div class="qbox">
        <div class="qtitle">
          例 6 质量 m = 2 kg 的物块在平行于斜面向上的拉力 F 作用下，从固定斜面底端由静止开始沿斜面向上运动，斜面倾角 θ = 53°，t = 0.5 s 时撤去拉力，物块最终滑回斜面底端。速度—时间图像中：取沿斜面向上为正方向，0~0.5 s 内图线为过原点的直线，0.5 s 时速度为 3 m/s；0.5~0.75 s 内图线为直线且速度减小到 0；0.75 s 后图线速度反向，0.75~1 s 内速度由 0 均匀变为 −1 m/s。已知 sin53° = 0.8，cos53° = 0.6，g 取 10 m/s²。求：<br />
          （1）0~0.5 s 内物块加速度 a₁ 的大小和物块沿斜面下滑的加速度 a₂ 的大小；<br />
          （2）物块与斜面间的动摩擦因数 μ 和拉力 F 的大小；<br />
          （3）物块沿斜面下滑所用的时间 t₂。
        </div>
      </div>

      <div class="formula">{{ vtSample.phase }}</div>
      <svg viewBox="0 0 640 292" role="img" aria-label="斜面多过程速度时间图像">
        <defs>
          <marker id="nsa-arrow-vtg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
        </defs>
        <line :x1="VTG_X0" :y1="VTG_Y0" :x2="620" :y2="VTG_Y0" stroke="#94a3b8" stroke-width="2" marker-end="url(#nsa-arrow-vtg)" />
        <line :x1="VTG_X0" y1="266" :x2="VTG_X0" y2="38" stroke="#94a3b8" stroke-width="2" marker-end="url(#nsa-arrow-vtg)" />
        <text x="626" :y="VTG_Y0 + 5" text-anchor="end" font-size="11" fill="#94a3b8">t/s</text>
        <text :x="VTG_X0 - 8" y="34" text-anchor="end" font-size="11" fill="#94a3b8">v/(m·s⁻¹)</text>
        <!-- 网格与刻度 -->
        <g v-for="v in [-3, -2, -1, 1, 2, 3]" :key="'vg' + v">
          <line :x1="VTG_X0" :y1="vtgY(v)" x2="612" :y2="vtgY(v)" stroke="#334155" stroke-width="1" stroke-dasharray="3 5" />
          <text :x="VTG_X0 - 8" :y="vtgY(v) + 4" text-anchor="end" font-size="11" fill="#64748b">{{ v }}</text>
        </g>
        <g v-for="tt in [0.25, 0.5, 0.75, 1, 1.25, 1.5]" :key="'vt' + tt">
          <line :x1="vtgX(tt)" :y1="VTG_Y0 - 4" :x2="vtgX(tt)" :y2="VTG_Y0 + 4" stroke="#64748b" />
          <text :x="vtgX(tt)" :y="VTG_Y0 + 18" text-anchor="middle" font-size="11" fill="#64748b">{{ tt }}</text>
        </g>
        <text :x="VTG_X0 - 8" :y="VTG_Y0 + 4" text-anchor="end" font-size="11" fill="#94a3b8">O</text>
        <!-- 上滑面积 -->
        <path :d="vtgArea" fill="#3b82f6" opacity="0.16" />
        <text :x="vtgX(0.36)" :y="vtgY(0.75)" text-anchor="middle" font-size="11" fill="#93c5fd">面积 = 上滑最大距离 1.125 m</text>
        <!-- 三段图线 -->
        <line :x1="vtgX(0)" :y1="vtgY(0)" :x2="vtgX(VT_T1)" :y2="vtgY(3)" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round" />
        <line :x1="vtgX(VT_T1)" :y1="vtgY(3)" :x2="vtgX(VT_T2)" :y2="vtgY(0)" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
        <line :x1="vtgX(VT_T2)" :y1="vtgY(0)" :x2="vtgX(VT_TT)" :y2="vtgY(-3)" stroke="#34d399" stroke-width="3.5" stroke-linecap="round" />
        <text :x="vtgX(0.17)" :y="vtgY(1.75) - 8" text-anchor="middle" font-size="11" fill="#93c5fd">a₁ = 6 m/s²</text>
        <text :x="vtgX(0.59)" :y="vtgY(2.25) - 8" text-anchor="middle" font-size="11" fill="#fbbf24">12 m/s²</text>
        <text :x="vtgX(1.18)" :y="vtgY(-1.25) + 4" text-anchor="middle" font-size="11" fill="#86efac">a₂ = 4 m/s²</text>
        <text :x="vtgX(0.75)" :y="vtgY(0) - 8" text-anchor="middle" font-size="10" fill="#fbbf24">0.75 s 最高点 v = 0</text>
        <!-- 探针 -->
        <line :x1="vtgX(vtSample.t)" y1="40" :x2="vtgX(vtSample.t)" y2="262" stroke="#fbbf24" stroke-width="1.5" />
        <circle :cx="vtgX(vtSample.t)" :cy="vtgY(vtSample.v)" r="5" fill="#fbbf24" />
        <text :x="Math.max(110, Math.min(590, vtgX(vtSample.t)))" y="30" text-anchor="middle" font-size="11" fill="#fbbf24">
          t = {{ vtSample.t.toFixed(2) }} s，v = {{ vtSample.v.toFixed(2) }} m/s
        </text>
      </svg>

      <svg viewBox="0 0 640 230" role="img" aria-label="物块沿斜面上滑与下滑动画">
        <defs>
          <marker id="nsa-arrow-vtf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="nsa-arrow-vtv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
        </defs>
        <line x1="50" y1="208" x2="592" y2="208" stroke="#475569" stroke-width="2" stroke-dasharray="6 5" />
        <!-- 斜面 -->
        <polygon points="104,204 224,44 224,204" fill="#1e3a8a" opacity="0.35" stroke="#60a5fa" stroke-width="1.5" />
        <line x1="104" y1="204" x2="224" y2="44" stroke="#93c5fd" stroke-width="4" />
        <text x="92" y="224" font-size="11" fill="#94a3b8">底端</text>
        <text x="232" y="46" font-size="11" fill="#94a3b8">最高点</text>
        <text x="150" y="192" font-size="11" fill="#fbbf24">θ = 53°</text>
        <!-- 物块 -->
        <g :transform="`translate(${vtBlock.x}, ${vtBlock.y}) rotate(-53)`">
          <rect x="-21" y="-14" width="42" height="28" rx="5" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
          <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">物块</text>
        </g>
        <!-- 拉力 -->
        <template v-if="vtSample.powered">
          <line :x1="vtBlock.x + 8" :y1="vtBlock.y - 27" :x2="vtBlock.x + 36" :y2="vtBlock.y - 64" stroke="#fbbf24" stroke-width="3.5" marker-end="url(#nsa-arrow-vtf)" />
          <text :x="vtBlock.x + 42" :y="vtBlock.y - 64" font-size="11" fill="#fbbf24">F = 36 N</text>
        </template>
        <!-- 速度箭头 -->
        <template v-if="Math.abs(vtSample.v) > 0.05">
          <line
            :x1="vtBlock.x - 10 - Math.sign(vtSample.v) * 6"
            :y1="vtBlock.y + 10 + Math.sign(vtSample.v) * 8"
            :x2="vtBlock.x - 10 + Math.sign(vtSample.v) * 0.6 * (vtSample.v * 13 + 10)"
            :y2="vtBlock.y + 10 - Math.sign(vtSample.v) * 0.8 * (vtSample.v * 13 + 10)"
            stroke="#38bdf8"
            stroke-width="3"
            marker-end="url(#nsa-arrow-vtv)"
          />
        </template>
        <text x="320" y="44" font-size="12" fill="#e2e8f0">t = {{ vtSample.t.toFixed(2) }} s　v = {{ vtSample.v.toFixed(2) }} m/s</text>
        <text x="320" y="66" font-size="12" fill="#94a3b8">沿斜面位移 s = {{ vtSample.s.toFixed(3) }} m</text>
        <text x="320" y="88" font-size="12" fill="#94a3b8">a = {{ vtSample.a.toFixed(1) }} m/s²（沿斜面向上为正）</text>
        <text x="320" y="110" font-size="12" fill="#94a3b8">t = 0.5 s 撤去拉力；t = 0.75 s 到达最高点；t = 1.5 s 回到斜面底端</text>
      </svg>

      <div class="readout">
        <span>{{ vtSample.phase }}</span>
        <span>t = {{ vtSample.t.toFixed(3) }} s</span>
        <span>v = {{ vtSample.v.toFixed(2) }} m/s</span>
        <span>a = {{ vtSample.a.toFixed(1) }} m/s²</span>
        <span>沿斜面位移 s = {{ vtSample.s.toFixed(3) }} m</span>
        <span v-if="vtT >= VT_TT - 1e-3">物块回到斜面底端（t₂ = 0.75 s）</span>
      </div>
      <div class="picks">
        <button @click="vtToggle">{{ vtPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="vtReset">↺ 重置</button>
        <button :class="{ on: Math.abs(vtT - 0.25) < 0.01 }" @click="vtPreset(0.25)">t = 0.25 s（加速上滑）</button>
        <button :class="{ on: Math.abs(vtT - 0.625) < 0.01 }" @click="vtPreset(0.625)">t = 0.625 s（撤力减速）</button>
        <button :class="{ on: Math.abs(vtT - 0.9) < 0.01 }" @click="vtPreset(0.9)">t = 0.9 s（下滑）</button>
        <button :class="{ on: Math.abs(vtT - 1.5) < 0.01 }" @click="vtPreset(1.5)">t = 1.5 s（回到底端）</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>时间 t = {{ vtSample.t.toFixed(3) }} s</span><input v-model.number="vtT" type="range" min="0" max="1.5" step="0.005" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）a₁ = 6 m/s²，a₂ = 4 m/s²（方向沿斜面向下）；（2）μ = 2/3，F = 36 N；（3）t₂ = 0.75 s。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          （1）0~0.5 s 上滑加速：a₁ = Δv/Δt = 3/0.5 = 6 m/s²。0.5 s 末撤去 F 后先继续上滑减速，0.5~0.75 s 图线斜率大小为 3/0.25 = 12 m/s²；0.75 s 后速度反向，沿斜面下滑，0.75~1 s 图线斜率大小为 1/0.25 = 4 m/s²，所以下滑加速度 a₂ = 4 m/s²，方向沿斜面向下。<br />
          （2）下滑时：mg sin53° − μmg cos53° = m a₂，即 16 − 12μ = 8，解得 μ = 2/3。上滑减速时：mg sin53° + μmg cos53° = 16 + 8 = 24 N = m×12，与图线相符。加速上滑时：F − mg sin53° − μmg cos53° = m a₁，即 F − 16 − 8 = 2×6，解得 F = 36 N。<br />
          （3）物块沿斜面上滑的最大距离等于 v-t 图线在 t 轴上方围成的面积：s = ½×0.5×3 + ½×0.25×3 = 1.125 m。下滑阶段由 s = ½ a₂ t₂² 得 t₂ = √(2×1.125/4) = 0.75 s。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in vtSteps" :key="s" class="step" :class="{ active: i === vtStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="vtStep === 0" @click="vtStep--">上一步</button>
        <button :disabled="vtStep >= vtSteps.length - 1" @click="vtStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>v-t 图像的斜率表示加速度、图线与 t 轴围成的面积表示位移；斜面上上滑减速与下滑加速时摩擦力方向相反，要分段列式。注意 t = 0.75 s 速度为零对应的是最高点，不是回到斜面底端。</span>
      </div>
    </template>

    <!-- ============ 例 7 ============ -->
    <template v-else-if="tab === 'wedge'">
      <div class="qbox">
        <div class="qtitle">
          例 7 如图所示，一块质量 m = 2 kg 的木块放置在质量 M = 6 kg、倾角 θ = 37° 的粗糙斜面体上，木块与斜面体间的动摩擦因数 μ = 0.8，二者静止在光滑水平面上。现对斜面体施加一个水平向左的作用力 F，若要保证木块和斜面体不发生相对滑动，求 F 的大小范围。（设最大静摩擦力等于滑动摩擦力，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8）
        </div>
      </div>

      <div class="formula">{{ wdStatus }}</div>
      <svg viewBox="0 0 820 356" role="img" aria-label="斜劈与木块水平推力范围受力分析">
        <defs>
          <marker id="nsa-arrow-wdg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f87171" />
          </marker>
          <marker id="nsa-arrow-wdn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
          <marker id="nsa-arrow-wdf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
          <marker id="nsa-arrow-wdF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
          </marker>
          <marker id="nsa-arrow-wda" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="nsa-arrow-wdgs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="nsa-arrow-wdgc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#c084fc" />
          </marker>
          <marker id="nsa-arrow-wdma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#d946ef" />
          </marker>
          <marker id="nsa-arrow-wdmac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#d946ef" />
          </marker>
        </defs>
        <!-- 光滑水平面 -->
        <line x1="36" y1="306" x2="494" y2="306" stroke="#475569" stroke-width="3" stroke-dasharray="6 4" />
        <text x="42" y="330" font-size="11" fill="#94a3b8">光滑水平面</text>
        <!-- 斜劈 -->
        <polygon
          :points="`${WD_AX},${WD_AY} ${WD_CX},${WD_AY} ${WD_CX},${WD_CY}`"
          fill="#1e3a8a"
          opacity="0.4"
          stroke="#60a5fa"
          stroke-width="1.5"
        />
        <line :x1="WD_AX" :y1="WD_AY" :x2="WD_CX" :y2="WD_CY" stroke="#93c5fd" stroke-width="4" />
        <text x="276" y="300" font-size="11" fill="#bfdbfe">斜面体 M = 6 kg</text>
        <path
          :d="`M ${WD_AX + 44} ${WD_AY} A 44 44 0 0 0 ${WD_AX + 44 * Math.cos(WD_RAD)} ${WD_AY - 44 * Math.sin(WD_RAD)}`"
          fill="none"
          stroke="#fbbf24"
          stroke-width="2"
        />
        <text :x="WD_AX + 52" :y="WD_AY - 10" font-size="11" fill="#fbbf24">θ = 37°</text>
        <!-- 木块 -->
        <g :transform="`translate(${WD_BX}, ${WD_BY}) rotate(-37)`">
          <rect x="-20" y="-10" width="40" height="20" rx="5" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
        </g>
        <text x="284" y="276" font-size="10.5" fill="#bfdbfe">木块 m = 2 kg</text>
        <!-- 水平推力 F（向左） -->
        <line x1="490" y1="246" x2="410" y2="246" stroke="#f97316" stroke-width="4" marker-end="url(#nsa-arrow-wdF)" />
        <text x="448" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#fb923c">
          F = {{ wdF.toFixed(0) }} N
        </text>
        <!-- 整体加速度方向 -->
        <line x1="206" y1="38" x2="122" y2="38" stroke="#fbbf24" stroke-width="3.5" marker-end="url(#nsa-arrow-wda)" />
        <text x="216" y="42" font-size="11.5" fill="#fde68a">
          共同 a = F/8 = {{ wdA.toFixed(2) }} m/s²（向左）
        </text>
        <!-- 木块受力：重力 -->
        <line
          :x1="WD_BX"
          :y1="WD_BY"
          :x2="wdGravityTip.x"
          :y2="wdGravityTip.y"
          stroke="#f87171"
          stroke-width="3"
          marker-end="url(#nsa-arrow-wdg)"
        />
        <!-- 木块受力：支持力 -->
        <line
          :x1="WD_BX"
          :y1="WD_BY"
          :x2="wdNTip.x"
          :y2="wdNTip.y"
          stroke="#38bdf8"
          stroke-width="3"
          marker-end="url(#nsa-arrow-wdn)"
        />
        <!-- 木块受力：静摩擦力 -->
        <template v-if="Math.abs(wdFriction) >= 0.5">
          <line
            :x1="WD_BX"
            :y1="WD_BY"
            :x2="wdFTip.x"
            :y2="wdFTip.y"
            stroke="#34d399"
            stroke-width="3"
            marker-end="url(#nsa-arrow-wdf)"
          />
        </template>
        <!-- 合力 ma（水平向左，mg、N、f 的矢量和） -->
        <template v-if="wdMa >= 0.5">
          <line
            :x1="WD_BX"
            :y1="WD_BY"
            :x2="wdMaTip.x"
            :y2="wdMaTip.y"
            stroke="#d946ef"
            stroke-width="3"
            marker-end="url(#nsa-arrow-wdma)"
          />
        </template>
        <!-- 重力 / 合力 ma 分解为沿斜面与垂直斜面两个分力（虚线） -->
        <template v-if="wdShowDecomp">
          <line
            :x1="wdGravitySinTip.x"
            :y1="wdGravitySinTip.y"
            :x2="wdGravityTip.x"
            :y2="wdGravityTip.y"
            stroke="#64748b"
            stroke-width="1.3"
            stroke-dasharray="4 4"
          />
          <line
            :x1="wdGravityCosTip.x"
            :y1="wdGravityCosTip.y"
            :x2="wdGravityTip.x"
            :y2="wdGravityTip.y"
            stroke="#64748b"
            stroke-width="1.3"
            stroke-dasharray="4 4"
          />
          <line
            :x1="WD_BX"
            :y1="WD_BY"
            :x2="wdGravitySinTip.x"
            :y2="wdGravitySinTip.y"
            stroke="#fbbf24"
            stroke-width="2.5"
            stroke-dasharray="6 4"
            marker-end="url(#nsa-arrow-wdgs)"
          />
          <line
            :x1="WD_BX"
            :y1="WD_BY"
            :x2="wdGravityCosTip.x"
            :y2="wdGravityCosTip.y"
            stroke="#c084fc"
            stroke-width="2.5"
            stroke-dasharray="6 4"
            marker-end="url(#nsa-arrow-wdgc)"
          />
          <template v-if="wdMa >= 0.5">
            <line
              :x1="wdMaCosTip.x"
              :y1="wdMaCosTip.y"
              :x2="wdMaTip.x"
              :y2="wdMaTip.y"
              stroke="#64748b"
              stroke-width="1.3"
              stroke-dasharray="4 4"
            />
            <line
              :x1="wdMaSinTip.x"
              :y1="wdMaSinTip.y"
              :x2="wdMaTip.x"
              :y2="wdMaTip.y"
              stroke="#64748b"
              stroke-width="1.3"
              stroke-dasharray="4 4"
            />
            <line
              :x1="WD_BX"
              :y1="WD_BY"
              :x2="wdMaCosTip.x"
              :y2="wdMaCosTip.y"
              stroke="#d946ef"
              stroke-width="2.2"
              stroke-dasharray="5 4"
              marker-end="url(#nsa-arrow-wdmac)"
            />
            <line
              :x1="WD_BX"
              :y1="WD_BY"
              :x2="wdMaSinTip.x"
              :y2="wdMaSinTip.y"
              stroke="#d946ef"
              stroke-width="2.2"
              stroke-dasharray="5 4"
              marker-end="url(#nsa-arrow-wdmac)"
            />
          </template>
        </template>
        <!-- 力的标注 -->
        <text :x="WD_BX + 8" :y="wdGravityTip.y + 8" font-size="10" fill="#fca5a5">mg = 20 N</text>
        <text :x="wdNTip.x - 6" :y="wdNTip.y - 4" text-anchor="end" font-size="10" fill="#7dd3fc">
          N = {{ wdN.toFixed(1) }} N
        </text>
        <template v-if="wdMa >= 0.5">
          <text
            :x="Math.max(wdMaTip.x + 6, 10)"
            :y="wdMa < 20 ? WD_BY - 34 : WD_BY - 12"
            font-size="10"
            fill="#e879f9"
          >
            合力 ma = {{ wdMa.toFixed(1) }} N
          </text>
        </template>
        <template v-if="Math.abs(wdFriction) >= 0.5">
          <text
            v-if="wdFriction > 0"
            :x="wdFTip.x + 8"
            :y="wdFTip.y + 12"
            text-anchor="start"
            font-size="10"
            fill="#86efac"
          >
            f = {{ Math.abs(wdFriction).toFixed(1) }} N（沿斜面向上）
          </text>
          <text
            v-else
            :x="Math.max(wdFTip.x - 8, 138)"
            :y="wdFTip.y + 14"
            text-anchor="end"
            font-size="10"
            fill="#86efac"
          >
            f = {{ Math.abs(wdFriction).toFixed(1) }} N（沿斜面向下）
          </text>
        </template>
        <text v-else :x="WD_BX + 34" :y="WD_BY + 6" font-size="10" fill="#86efac">f = 0</text>
        <template v-if="wdShowDecomp">
          <text :x="wdGravitySinTip.x - 8" :y="wdGravitySinTip.y - 6" text-anchor="end" font-size="10" fill="#fbbf24">
            mg sin37°
          </text>
          <text :x="wdGravityCosTip.x + 8" :y="wdGravityCosTip.y + 8" text-anchor="start" font-size="10" fill="#c084fc">
            mg cos37°
          </text>
          <template v-if="wdMa >= 0.5">
            <text
              :x="Math.max(wdMaSinTip.x - 8, 10)"
              :y="wdMaSinTip.y - 4"
              text-anchor="end"
              font-size="10"
              fill="#e879f9"
            >
              ma sin37°
            </text>
            <text
              :x="Math.max(wdMaCosTip.x - 8, 56)"
              :y="Math.min(wdMaCosTip.y + 14, 296)"
              text-anchor="end"
              font-size="10"
              fill="#e879f9"
            >
              ma cos37°
            </text>
          </template>
        </template>

        <!-- 右侧受力分析与计算面板 -->
        <rect class="wedge-callout" x="500" y="12" width="306" height="332" rx="12" fill="#0f172a" stroke="#334155" />
        <text x="512" y="34" font-size="11.5" font-weight="700" fill="#93c5fd">① 隔离木块（a 向左，沿斜面向上为正）</text>
        <text x="512" y="56" font-size="10.5" fill="#cbd5e1">垂直斜面：N − mg cosθ = ma sinθ</text>
        <text x="512" y="78" font-size="10.5" fill="#cbd5e1">沿斜面：f − mg sinθ = −ma cosθ</text>
        <text x="512" y="100" font-size="10.5" fill="#7dd3fc">→ N = m(g cosθ + a sinθ)</text>
        <text x="512" y="122" font-size="10.5" fill="#86efac">→ f = m(g sinθ − a cosθ)</text>
        <text x="512" y="146" font-size="11" font-weight="700" fill="#fbbf24">② 不滑动：|f| ≤ μN（临界 f = −μN）</text>
        <text x="512" y="168" font-size="10.5" fill="#fde68a">|g sinθ − a cosθ| ≤ μ(g cosθ + a sinθ)</text>
        <text x="512" y="190" font-size="10.5" fill="#cbd5e1">去绝对值、移项解出 a：</text>
        <text x="512" y="212" font-size="10.5" fill="#fde68a">a ≤ g(sinθ + μ cosθ)/(cosθ − μ sinθ)</text>
        <text x="512" y="234" font-size="10.5" fill="#fde68a">= 10×(0.6 + 0.8×0.8)/(0.8 − 0.8×0.6)</text>
        <text x="512" y="256" font-size="10.5" fill="#86efac">= 12.4/0.32 = 38.75 m/s²</text>
        <text x="512" y="282" font-size="11" font-weight="700" fill="#fde68a">③ 整体：F = (M+m)a = 8a</text>
        <text x="512" y="304" font-size="10.5" fill="#cbd5e1">Fmax = 8×38.75 = 310 N</text>
        <text x="512" y="326" font-size="10.5" fill="#94a3b8">当前 N = {{ wdN.toFixed(1) }} N，a = {{ wdA.toFixed(2) }} m/s²</text>
      </svg>

      <svg v-if="wdShowFbd" viewBox="0 0 760 328" role="img" aria-label="隔离木块 m 的受力分析图">
        <defs>
          <marker id="nsa-arrow-fbdg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f87171" />
          </marker>
          <marker id="nsa-arrow-fbdn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
          <marker id="nsa-arrow-fbdf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
          <marker id="nsa-arrow-fbdgs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="nsa-arrow-fbdgc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#c084fc" />
          </marker>
          <marker id="nsa-arrow-fbda" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="nsa-arrow-fbdma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#d946ef" />
          </marker>
          <marker id="nsa-arrow-fbdmac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#d946ef" />
          </marker>
        </defs>
        <!-- 斜面参考线 -->
        <line
          :x1="FBD_AX"
          :y1="FBD_AY"
          :x2="FBD_AX + FBD_DX"
          :y2="FBD_AY - FBD_DY"
          stroke="#64748b"
          stroke-width="2.5"
          stroke-dasharray="7 5"
        />
        <text :x="FBD_AX + FBD_DX - 14" :y="FBD_AY - FBD_DY - 12" text-anchor="end" font-size="10.5" fill="#94a3b8">
          斜面参考线
        </text>
        <path
          :d="`M ${FBD_AX + 44} ${FBD_AY} A 44 44 0 0 0 ${FBD_AX + 44 * Math.cos(WD_RAD)} ${FBD_AY - 44 * Math.sin(WD_RAD)}`"
          fill="none"
          stroke="#fbbf24"
          stroke-width="2"
        />
        <text :x="FBD_AX + 52" :y="FBD_AY - 10" font-size="11" fill="#fbbf24">θ = 37°</text>
        <!-- 隔离木块 -->
        <g :transform="`translate(${FBD_BX}, ${FBD_BY}) rotate(-37)`">
          <rect x="-20" y="-10" width="40" height="20" rx="5" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
        </g>
        <text :x="FBD_BX - 48" :y="FBD_BY - 56" text-anchor="end" font-size="11" fill="#bfdbfe">木块 m = 2 kg</text>
        <!-- 重力 -->
        <line
          :x1="FBD_BX"
          :y1="FBD_BY"
          :x2="fbdGravityTip.x"
          :y2="fbdGravityTip.y"
          stroke="#f87171"
          stroke-width="3"
          marker-end="url(#nsa-arrow-fbdg)"
        />
        <!-- 支持力 -->
        <line
          :x1="FBD_BX"
          :y1="FBD_BY"
          :x2="fbdNTip.x"
          :y2="fbdNTip.y"
          stroke="#38bdf8"
          stroke-width="3"
          marker-end="url(#nsa-arrow-fbdn)"
        />
        <!-- 摩擦力 -->
        <template v-if="Math.abs(wdFriction) >= 0.5">
          <line
            :x1="FBD_BX"
            :y1="FBD_BY"
            :x2="fbdFTip.x"
            :y2="fbdFTip.y"
            stroke="#34d399"
            stroke-width="3"
            marker-end="url(#nsa-arrow-fbdf)"
          />
        </template>
        <!-- 合力 ma（水平向左） -->
        <template v-if="wdMa >= 0.5">
          <line
            :x1="FBD_BX"
            :y1="FBD_BY"
            :x2="fbdMaTip.x"
            :y2="fbdMaTip.y"
            stroke="#d946ef"
            stroke-width="3"
            marker-end="url(#nsa-arrow-fbdma)"
          />
        </template>
        <!-- 重力 / 合力 ma 分解 -->
        <template v-if="wdShowDecomp">
          <line
            :x1="fbdGravitySinTip.x"
            :y1="fbdGravitySinTip.y"
            :x2="fbdGravityTip.x"
            :y2="fbdGravityTip.y"
            stroke="#64748b"
            stroke-width="1.3"
            stroke-dasharray="4 4"
          />
          <line
            :x1="fbdGravityCosTip.x"
            :y1="fbdGravityCosTip.y"
            :x2="fbdGravityTip.x"
            :y2="fbdGravityTip.y"
            stroke="#64748b"
            stroke-width="1.3"
            stroke-dasharray="4 4"
          />
          <line
            :x1="FBD_BX"
            :y1="FBD_BY"
            :x2="fbdGravitySinTip.x"
            :y2="fbdGravitySinTip.y"
            stroke="#fbbf24"
            stroke-width="2.5"
            stroke-dasharray="6 4"
            marker-end="url(#nsa-arrow-fbdgs)"
          />
          <line
            :x1="FBD_BX"
            :y1="FBD_BY"
            :x2="fbdGravityCosTip.x"
            :y2="fbdGravityCosTip.y"
            stroke="#c084fc"
            stroke-width="2.5"
            stroke-dasharray="6 4"
            marker-end="url(#nsa-arrow-fbdgc)"
          />
          <template v-if="wdMa >= 0.5">
            <line
              :x1="fbdMaCosTip.x"
              :y1="fbdMaCosTip.y"
              :x2="fbdMaTip.x"
              :y2="fbdMaTip.y"
              stroke="#64748b"
              stroke-width="1.3"
              stroke-dasharray="4 4"
            />
            <line
              :x1="fbdMaSinTip.x"
              :y1="fbdMaSinTip.y"
              :x2="fbdMaTip.x"
              :y2="fbdMaTip.y"
              stroke="#64748b"
              stroke-width="1.3"
              stroke-dasharray="4 4"
            />
            <line
              :x1="FBD_BX"
              :y1="FBD_BY"
              :x2="fbdMaCosTip.x"
              :y2="fbdMaCosTip.y"
              stroke="#d946ef"
              stroke-width="2.2"
              stroke-dasharray="5 4"
              marker-end="url(#nsa-arrow-fbdmac)"
            />
            <line
              :x1="FBD_BX"
              :y1="FBD_BY"
              :x2="fbdMaSinTip.x"
              :y2="fbdMaSinTip.y"
              stroke="#d946ef"
              stroke-width="2.2"
              stroke-dasharray="5 4"
              marker-end="url(#nsa-arrow-fbdmac)"
            />
          </template>
        </template>
        <!-- 力的标注 -->
        <text :x="FBD_BX + 8" :y="fbdGravityTip.y + 8" font-size="10" fill="#fca5a5">mg = 20 N</text>
        <text :x="fbdNTip.x - 6" :y="fbdNTip.y - 4" text-anchor="end" font-size="10" fill="#7dd3fc">
          N = {{ wdN.toFixed(1) }} N
        </text>
        <template v-if="wdMa >= 0.5">
          <text
            :x="Math.max(fbdMaTip.x + 6, 10)"
            :y="wdMa < 20 ? FBD_BY - 34 : FBD_BY - 12"
            font-size="10"
            fill="#e879f9"
          >
            合力 ma = {{ wdMa.toFixed(1) }} N
          </text>
        </template>
        <template v-if="Math.abs(wdFriction) >= 0.5">
          <text
            v-if="wdFriction > 0"
            :x="fbdFTip.x + 8"
            :y="fbdFTip.y + 12"
            text-anchor="start"
            font-size="10"
            fill="#86efac"
          >
            f = {{ Math.abs(wdFriction).toFixed(1) }} N（沿斜面向上）
          </text>
          <text
            v-else
            :x="Math.max(fbdFTip.x - 8, 140)"
            :y="fbdFTip.y + 14"
            text-anchor="end"
            font-size="10"
            fill="#86efac"
          >
            f = {{ Math.abs(wdFriction).toFixed(1) }} N（沿斜面向下）
          </text>
        </template>
        <text v-else :x="FBD_BX + 34" :y="FBD_BY + 6" font-size="10" fill="#86efac">f = 0</text>
        <template v-if="wdShowDecomp">
          <text
            :x="fbdGravitySinTip.x - 8"
            :y="fbdGravitySinTip.y - 6"
            text-anchor="end"
            font-size="10"
            fill="#fbbf24"
          >
            mg sin37°
          </text>
          <text
            :x="fbdGravityCosTip.x + 8"
            :y="fbdGravityCosTip.y + 8"
            text-anchor="start"
            font-size="10"
            fill="#c084fc"
          >
            mg cos37°
          </text>
          <template v-if="wdMa >= 0.5">
            <text
              :x="Math.max(fbdMaSinTip.x - 8, 10)"
              :y="fbdMaSinTip.y - 4"
              text-anchor="end"
              font-size="10"
              fill="#e879f9"
            >
              ma sin37°
            </text>
            <text
              :x="Math.max(fbdMaCosTip.x - 8, 60)"
              :y="fbdMaCosTip.y + 14"
              text-anchor="end"
              font-size="10"
              fill="#e879f9"
            >
              ma cos37°
            </text>
          </template>
        </template>
        <!-- 加速度方向 -->
        <line x1="190" y1="306" x2="124" y2="306" stroke="#fbbf24" stroke-width="3.5" marker-end="url(#nsa-arrow-fbda)" />
        <text x="200" y="310" font-size="10.5" fill="#fde68a">
          木块 a = F/8 = {{ wdA.toFixed(2) }} m/s²（水平向左）
        </text>
        <!-- 右侧受力说明 -->
        <rect class="wedge-callout" x="500" y="16" width="232" height="290" rx="12" fill="#0f172a" stroke="#334155" />
        <text x="512" y="40" font-size="11.5" font-weight="700" fill="#fbbf24">隔离木块 m = 2 kg（受力分析）</text>
        <text x="512" y="64" font-size="10.5" fill="#fca5a5">① 重力 mg = 20 N（竖直向下）</text>
        <text x="512" y="86" font-size="10.5" fill="#7dd3fc">② 支持力 N = {{ wdN.toFixed(1) }} N（垂直斜面向上）</text>
        <text x="512" y="108" font-size="10.5" fill="#86efac">③ 摩擦力 f = {{ wdFrictionValueText }}</text>
        <text x="512" y="134" font-size="10.5" font-weight="700" fill="#c084fc">分力（虚线，沿 / 垂直斜面分解）：</text>
        <text x="520" y="156" font-size="10.5" fill="#fbbf24">沿斜面 mg sinθ = 12 N（向下）</text>
        <text x="520" y="176" font-size="10.5" fill="#c084fc">垂直斜面 mg cosθ = 16 N（向下）</text>
        <text x="512" y="202" font-size="10.5" fill="#fde68a">木块加速度 a = {{ wdA.toFixed(2) }} m/s²（向左）</text>
        <text x="512" y="228" font-size="10.5" fill="#cbd5e1">沿斜面：f − mg sinθ = −ma cosθ</text>
        <text x="512" y="248" font-size="10.5" fill="#cbd5e1">垂直斜面：N − mg cosθ = ma sinθ</text>
        <text x="512" y="276" font-size="10.5" font-weight="700" :fill="wdOver ? '#f87171' : '#86efac'">
          {{ wdOver ? '|f需| > fmax：会相对滑动' : '|f需| ≤ fmax：相对静止' }}
        </text>
        <text x="512" y="296" font-size="10" fill="#94a3b8">合力 ma = N + mg + f（矢量和）</text>
      </svg>

      <div class="readout">
        <span>F = {{ wdF.toFixed(0) }} N</span>
        <span>a = {{ wdA.toFixed(2) }} m/s²（向左）</span>
        <span>N = {{ wdN.toFixed(1) }} N</span>
        <span>f需 = {{ wdNeedText }}</span>
        <span>fmax = μN = {{ wdFrictionMax.toFixed(1) }} N</span>
        <span :class="{ 'ok-text': !wdOver }">{{ wdOver ? '超过临界，会相对滑动' : '|f需| ≤ fmax，相对静止' }}</span>
        <span>合力 ma = {{ wdMa.toFixed(1) }} N（水平向左）</span>
        <span v-if="wdShowDecomp">重力分力：沿斜面向下 mg sin37° = 12 N，垂直斜面向下 mg cos37° = 16 N</span>
        <span v-if="wdShowDecomp">ma 分力：沿斜面向下 ma cos37° = {{ (wdMa * WD_COS).toFixed(1) }} N，垂直斜面向外 ma sin37° = {{ (wdMa * WD_SIN).toFixed(1) }} N</span>
      </div>
      <div class="picks">
        <button @click="wdToggle">{{ wdPlaying ? '⏸ 暂停' : '▶ 演示推力变化' }}</button>
        <button @click="wdReset">↺ 重置</button>
        <button :class="{ on: wdShowDecomp }" @click="wdShowDecomp = !wdShowDecomp">
          📐 受力分析（{{ wdShowDecomp ? '隐藏分力' : '显示分力' }}）
        </button>
        <button :class="{ on: wdShowFbd }" @click="wdShowFbd = !wdShowFbd">
          🧱 隔离木块 m（{{ wdShowFbd ? '隐藏受力图' : '显示受力图' }}）
        </button>
        <button :class="{ on: wdF < 0.5 }" @click="wdPreset(0)">F = 0</button>
        <button :class="{ on: Math.abs(wdF - 60) < 0.5 }" @click="wdPreset(60)">F = 60 N（f = 0）</button>
        <button :class="{ on: Math.abs(wdF - WD_FMAX) < 0.5 }" @click="wdPreset(WD_FMAX)">F = 310 N（临界）</button>
        <button :class="{ on: Math.abs(wdF - 360) < 0.5 }" @click="wdPreset(360)">F = 360 N（超限）</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>水平推力 F = {{ wdF.toFixed(0) }} N</span><input v-model.number="wdF" type="range" min="0" max="380" step="1" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>0 ≤ F ≤ 310 N。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          ① 先隔离木块，用符号列原始方程。木块与斜面体相对静止时具有共同的水平加速度 a（方向水平向左）。把 a 分解到斜面方向和垂直斜面方向：沿斜面向下的分加速度为 a cosθ，垂直斜面向外的分加速度为 a sinθ。取垂直斜面向外为正、沿斜面向上为正，木块受重力 mg（竖直向下）、支持力 N（垂直斜面向上偏左）和静摩擦力 f：<br />
          　垂直斜面方向：N − mg cosθ = ma sinθ ⇒ N = m(g cosθ + a sinθ)　…(1)<br />
          　沿斜面方向：f − mg sinθ = −ma cosθ ⇒ f = m(g sinθ − a cosθ)　…(2)<br />
          ② 列不滑动条件 |f| ≤ μN，先符号运算再代入求 a。把 (1)(2) 代入并约去 m：<br />
          　|m(g sinθ − a cosθ)| ≤ μm(g cosθ + a sinθ) ⇒ |g sinθ − a cosθ| ≤ μ(g cosθ + a sinθ)。<br />
          　因 a ≥ 0，右边 μ(g cosθ + a sinθ) &gt; 0，去绝对值得：−μ(g cosθ + a sinθ) ≤ g sinθ − a cosθ ≤ μ(g cosθ + a sinθ)。<br />
          　由 f ≤ μN：g sinθ − a cosθ ≤ μ(g cosθ + a sinθ) ⇒ g(sinθ − μ cosθ) ≤ a(cosθ + μ sinθ) ⇒ a ≥ g(sinθ − μ cosθ)/(cosθ + μ sinθ)；<br />
          　由 f ≥ −μN：g sinθ − a cosθ ≥ −μ(g cosθ + a sinθ) ⇒ g(sinθ + μ cosθ) ≥ a(cosθ − μ sinθ) ⇒ a ≤ g(sinθ + μ cosθ)/(cosθ − μ sinθ)。<br />
          　代入 g = 10 m/s²、sinθ = sin37° = 0.6、cosθ = cos37° = 0.8、μ = 0.8：<br />
          　a ≥ 10×(0.6 − 0.8×0.8)/(0.8 + 0.8×0.6) = 10×(−0.04)/1.28 = −0.4/1.28 = −0.3125 m/s²；<br />
          　a ≤ 10×(0.6 + 0.8×0.8)/(0.8 − 0.8×0.6) = 10×1.24/0.32 = 12.4/0.32 = 38.75 m/s²。<br />
          　结合 a ≥ 0，得 0 ≤ a ≤ 38.75 m/s²，临界加速度 a = 38.75 m/s²。<br />
          ③ 用临界方程 f = −μN 验证：由 (2) 式，m(g sinθ − a cosθ) = −μm(g cosθ + a sinθ)<br />
          　⇒ g sinθ − a cosθ = −μg cosθ − μa sinθ ⇒ a(cosθ − μ sinθ) = g(sinθ + μ cosθ)<br />
          　⇒ a = g(sinθ + μ cosθ)/(cosθ − μ sinθ) = 10×(0.6 + 0.8×0.8)/(0.8 − 0.8×0.6) = 12.4/0.32 = 38.75 m/s²。<br />
          　此时 N = m(g cosθ + a sinθ) = 2×(10×0.8 + 38.75×0.6) = 62.5 N，f = m(g sinθ − a cosθ) = 2×(10×0.6 − 38.75×0.8) = −50 N（沿斜面向下），|f| = 50 N = μN = 0.8×62.5 N，恰好达到最大静摩擦；a 再大木块就相对斜面向上滑动。<br />
          ④ 再对整体求 F：F = (M+m)a = (6 + 2)a = 8a，由 0 ≤ a ≤ 38.75 m/s² 得 0 ≤ F ≤ 8×38.75 = 310 N，其中临界推力 Fmax = 310 N。<br />
          　另外，由 (2) 式令 f = 0 可得 a = g tanθ = 7.5 m/s²，对应 F = 60 N，此时静摩擦力恰好为零；a 继续增大时 f 反向沿斜面向下增大，直到 a = 38.75 m/s² 时达到最大静摩擦。<br />
          ⑤ 检验下界：F = 0 时 a = 0，N = m g cosθ = 2×10×0.8 = 16 N，f = m g sinθ = 2×10×0.6 = 12 N ≤ μN = 12.8 N（等价于 μ = 0.8 &gt; tanθ = 0.75），木块本身就能静止在斜面上；又推力水平向左，F ≥ 0，故 0 ≤ F ≤ 310 N。
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in wedgeSteps" :key="s" class="step" :class="{ active: i === wedgeStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="wedgeStep === 0" @click="wedgeStep--">上一步</button>
        <button :disabled="wedgeStep >= wedgeSteps.length - 1" @click="wedgeStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>求外力范围时先隔离临界物体：斜面上物体随斜面体一起水平加速时，仍可沿斜面和垂直斜面两个方向分解加速度，但要注意垂直斜面方向的加速度分量并不为零。本题的原始符号方程是 N − mg cosθ = ma sinθ、f − mg sinθ = −ma cosθ，即 N = m(g cosθ + a sinθ)、f = m(g sinθ − a cosθ)；再由不相对滑动的条件 |f| ≤ μN 约去 m，得 |g sinθ − a cosθ| ≤ μ(g cosθ + a sinθ)，完整移项可解出 a 的上限 a ≤ g(sinθ + μ cosθ)/(cosθ − μ sinθ) 和下限 a ≥ g(sinθ − μ cosθ)/(cosθ + μ sinθ)。先保留符号运算、最后再代入 g、θ、μ 的数值，避免一开始就代入数字导致移项混乱；临界时的 a 也可由 f = −μN 列方程直接解出验证。求出 a 的范围后再对整体用 F = (M+m)a 求推力范围。注意图中画出的 ma 是合力（F合 = ma，等于 mg、N、f 的矢量和），不是额外受到的力；随 a 增大 f 先减小到零再反向增大；最后还要检查 F = 0 时物体能否静止（μ 与 tanθ 的大小关系）。</span>
      </div>
    </template>

    <!-- ============ 例 4 ============ -->
    <template v-else>
      <div class="qbox">
        <div class="qtitle">
          例 4（2022 浙江 6 月选考）物流公司通过滑轨把货物直接装运到卡车中，如图所示，倾斜滑轨与水平面成 24° 角，长度 l₁ = 4 m，水平滑轨长度可调，两滑轨间平滑连接。若货物从倾斜滑轨顶端由静止开始下滑，其与滑轨间的动摩擦因数均为 μ = 2/9，货物可视为质点（cos24° = 0.9，sin24° = 0.4，g 取 10 m/s²）。求：
          （1）货物在倾斜滑轨上滑行时加速度 a₁ 的大小；（2）货物在倾斜滑轨末端时速度 v 的大小；（3）若货物滑离水平滑轨末端时的速度不超过 2 m/s，求水平滑轨的最短长度 l₂。
        </div>
      </div>

      <div class="formula">{{ slideState.phase }}</div>
      <svg viewBox="0 0 640 240" role="img" aria-label="物流滑轨动画">
        <!-- 地面 -->
        <line x1="36" y1="204" x2="612" y2="204" stroke="#475569" stroke-width="2" stroke-dasharray="6 5" />
        <!-- 倾斜滑轨 -->
        <line x1="70" y1="82" x2="268" y2="170" stroke="#93c5fd" stroke-width="6" stroke-linecap="round" />
        <line x1="70" y1="82" x2="70" y2="204" stroke="#475569" stroke-width="2" />
        <line x1="268" y1="170" x2="268" y2="204" stroke="#475569" stroke-width="2" />
        <text x="88" y="104" font-size="12" fill="#fbbf24">24°</text>
        <text x="130" y="142" font-size="11" fill="#93c5fd">l₁ = 4 m</text>
        <!-- 水平滑轨 -->
        <line x1="268" y1="170" :x2="slideEndX" y2="170" stroke="#93c5fd" stroke-width="6" stroke-linecap="round" />
        <line :x1="slideEndX" y1="170" :x2="slideEndX" y2="204" stroke="#475569" stroke-width="2" />
        <line x1="268" y1="192" :x2="slideEndX" y2="192" stroke="#64748b" stroke-width="1.5" />
        <text :x="(268 + slideEndX) / 2" y="186" text-anchor="middle" font-size="11" fill="#fbbf24">l₂ = {{ slideL2.toFixed(1) }} m</text>
        <!-- 货物 -->
        <g :transform="`translate(${slidePoint.x}, ${slidePoint.y}) rotate(${slidePoint.rot})`">
          <rect x="-15" y="-28" width="30" height="26" rx="4" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
          <text x="0" y="-10" text-anchor="middle" font-size="10" fill="#ffffff">货</text>
        </g>
        <text :x="Math.min(600, slidePoint.x + 20)" :y="slidePoint.y - 22" font-size="12" font-weight="700" fill="#86efac">
          v = {{ slideState.v.toFixed(2) }} m/s
        </text>
        <!-- 终点速度提示 -->
        <text :x="Math.min(560, slideEndX)" y="228" text-anchor="middle" font-size="11" :fill="slideOK ? '#86efac' : '#fca5a5'">
          {{ slideL2 >= SL_STOP ? '货物在滑轨上停下' : `末端速度 ${slideExitV.toFixed(2)} m/s` }}
        </text>
      </svg>

      <div class="readout">
        <span>{{ slideState.phase }}</span>
        <span>t = {{ slideT.toFixed(2) }} s</span>
        <span>沿滑轨位移 s = {{ slideState.s.toFixed(2) }} m</span>
        <span>v = {{ slideState.v.toFixed(2) }} m/s</span>
        <span v-if="slideL2 >= SL_STOP">货物提前停下（v出口 = 0）</span>
        <span v-else :class="{ 'ok-text': slideOK }">滑轨末端速度 v出口 = {{ slideExitV.toFixed(2) }} m/s {{ slideOK ? '≤ 2 m/s，符合要求' : '> 2 m/s，超速' }}</span>
      </div>
      <div class="picks">
        <button @click="slideToggle">{{ slidePlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="slideReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>水平滑轨长度 l₂ = {{ slideL2.toFixed(1) }} m</span><input v-model.number="slideL2" type="range" min="0" max="6" step="0.1" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>（1）a₁ = 2 m/s²；（2）v = 4 m/s；（3）l₂ = 2.7 m。</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>
          （1）货物在倾斜滑轨上受重力、支持力和滑动摩擦力，沿斜面方向：mg sin24° − μmg cos24° = ma₁，得 a₁ = g(sin24° − μcos24°) = 10×(0.4 − 2/9×0.9) = 10×(0.4 − 0.2) = 2 m/s²。
          （2）由 v² = 2a₁l₁ 得 v = √(2×2×4) = 4 m/s。
          （3）货物在水平滑轨上只受滑动摩擦力，a₂ = μg = 2/9×10 = 20/9 m/s²（方向与速度相反）。设滑离末端速度为 v末，由 v末² = v² − 2a₂l₂，要求 v末 ≤ 2 m/s：16 − 2×(20/9)l₂ ≤ 4，即 (40/9)l₂ ≥ 12，解得 l₂ ≥ 2.7 m。所以水平滑轨的最短长度为 2.7 m。（若 l₂ ≥ 3.6 m，货物会在滑轨上提前停下。）
        </span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in slideSteps" :key="s" class="step" :class="{ active: i === slideStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="slideStep === 0" @click="slideStep--">上一步</button>
        <button :disabled="slideStep >= slideSteps.length - 1" @click="slideStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>多过程动力学问题先画情景图，按运动分段分析，以衔接点的速度（或加速度）为桥梁；斜面下滑 a = g(sinθ − μcosθ)，水平滑轨减速 a = μg；求“最短长度”用速度位移公式取临界速度列不等式，并注意检验货物是否会提前停下。</span>
      </div>
    </template>

    <p class="note">
      通用思路：两类动力学问题都以加速度为桥梁——已知力求运动，或已知运动求力；超重、失重只看加速度方向（向上超重、向下失重、a = g 向下完全失重），与速度方向无关；临界问题先找“支持力为零或绳恰好松弛”的临界条件；v-t 图像问题抓住斜率为加速度、面积为位移并注意分段。精讲例题：电梯 a-t 图像、台秤与斜面、拉篮与最省力、物流滑轨、临界（斜劈与小球）、斜面 v-t 多过程、斜劈与木块（水平推力范围）。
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
.crit-eq {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 8px;
  margin-top: 10px;
}
.crit-eq span {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.65;
  font-family: Consolas, 'Courier New', monospace;
}
.crit-eq b {
  color: #93c5fd;
  font-family: inherit;
  font-size: 12px;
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
  white-space: pre-line;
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
