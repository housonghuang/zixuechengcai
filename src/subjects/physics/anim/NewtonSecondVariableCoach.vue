<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import NarrationButton from '../../../core/components/NarrationButton.vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'spring' | 'bungee' | 'blocks'
const tab = ref<Tab>('spring')
const { speed: playbackSpeed } = usePlaybackSpeed()
function slowText(base: number): string {
  const rate = Number((base * playbackSpeed.value).toFixed(3))
  if (rate < 1) return `慢放 ${rate}×`
  if (rate === 1) return '实时 1×'
  return `快放 ${rate}×`
}
const springSlowText = computed(() => slowText(0.2))
const bungeeSlowText = computed(() => slowText(0.55))
const blkSlowText = computed(() => slowText(0.5))

interface OptionItem {
  key: string
  text: string
}

/* ================= 例 5：竖直弹簧与小球（变力分析） ================= */
const springOptions: OptionItem[] = [
  { key: 'A', text: '速度先增大后减小' },
  { key: 'B', text: '加速度一直减小' },
  { key: 'C', text: '所受弹力一直增大' },
  { key: 'D', text: '在最低点时受力平衡' }
]
const springSel = ref<string[]>([])
const springChecked = ref(false)
const springOk = computed(() => [...springSel.value].sort().join('') === 'AC')
function toggleSpring(key: string) {
  const i = springSel.value.indexOf(key)
  if (i >= 0) springSel.value.splice(i, 1)
  else springSel.value.push(key)
  springChecked.value = false
}

const SPR_M = 1
const SPR_G = 10
const SPR_K = 200
const SPR_H = 0.2
const SPR_U0 = (SPR_M * SPR_G) / SPR_K

interface SpringSample {
  t: number
  x: number
  v: number
  a: number
  f: number
}
function springAccel(x: number) {
  return SPR_G - (SPR_K / SPR_M) * Math.max(0, x - SPR_H)
}
function buildSpringSamples() {
  const samples: SpringSample[] = []
  const dt = 0.0002
  const step = 0.004
  let t = 0
  let x = 0
  let v = 0
  let a = springAccel(x)
  samples.push({ t, x, v, a, f: 0 })
  let nextRecord = step
  for (let i = 0; i < 20000; i++) {
    const aOld = a
    x += v * dt + 0.5 * aOld * dt * dt
    a = springAccel(x)
    v += 0.5 * (aOld + a) * dt
    t += dt
    const u = Math.max(0, x - SPR_H)
    if (t >= nextRecord) {
      samples.push({ t, x, v, a, f: SPR_K * u })
      nextRecord += step
    }
    if (u > 0.02 && v <= 0) {
      samples.push({ t, x, v, a, f: SPR_K * u })
      break
    }
  }
  return samples
}
const springSamples = buildSpringSamples()
const SPR_T_LOW = springSamples[springSamples.length - 1].t
const SPR_T_CONTACT = Math.sqrt((2 * SPR_H) / SPR_G)
const SPR_T_EQ_REAL = (() => {
  const idx = springSamples.findIndex((s) => s.x >= SPR_H + SPR_U0)
  if (idx <= 0) return SPR_T_LOW
  const a = springSamples[idx - 1]
  const b = springSamples[idx]
  const k = (SPR_H + SPR_U0 - a.x) / Math.max(1e-9, b.x - a.x)
  return Math.max(SPR_T_CONTACT, a.t + (b.t - a.t) * k)
})()
function springSampleAt(t: number): SpringSample {
  const clamped = Math.max(0, Math.min(SPR_T_LOW, t))
  let i = 0
  while (i < springSamples.length - 2 && springSamples[i + 1].t < clamped) i++
  const a = springSamples[i]
  const b = springSamples[Math.min(springSamples.length - 1, i + 1)]
  const k = b.t > a.t ? Math.max(0, Math.min(1, (clamped - a.t) / (b.t - a.t))) : 0
  const x = a.x + (b.x - a.x) * k
  const v = a.v + (b.v - a.v) * k
  const u = Math.max(0, x - SPR_H)
  return { t: clamped, x, v, a: springAccel(x), f: SPR_K * u }
}

const springT = ref(0)
const springPlaying = ref(false)
let springRaf = 0
let springLast = 0
const springSample = computed(() => springSampleAt(springT.value))
const springU = computed(() => Math.max(0, springSample.value.x - SPR_H))
const springPhase = computed(() => {
  const s = springSample.value
  if (s.x < SPR_H - 0.002) return '自由落体：只受重力，a = g，速度增大'
  if (s.v <= 0.02 && s.x > SPR_H + 0.02) return '最低点：速度为零，弹力大于重力，加速度向上且最大'
  if (s.f < SPR_M * SPR_G - 0.8) return '接触弹簧后：弹力小于重力，a 向下且减小，速度继续增大'
  if (Math.abs(s.f - SPR_M * SPR_G) <= 0.8) return '平衡位置：弹力 = 重力，a = 0，速度最大'
  return '越过平衡位置：弹力大于重力，a 向上且增大，速度减小'
})
function stopSpring() {
  springPlaying.value = false
  if (springRaf) cancelAnimationFrame(springRaf)
  springRaf = 0
  springLast = 0
}
function springReset() {
  stopSpring()
  springT.value = 0
}
function springTick(now: number) {
  if (!springPlaying.value) return
  if (!springLast) springLast = now
  const dt = Math.min(0.05, (now - springLast) / 1000)
  springLast = now
  springT.value += scalePlaybackDelta(dt * 0.2, playbackSpeed.value)
  if (springT.value >= SPR_T_LOW) {
    springT.value = SPR_T_LOW
    stopSpring()
    return
  }
  springRaf = requestAnimationFrame(springTick)
}
function springToggle() {
  if (springPlaying.value) {
    stopSpring()
    return
  }
  if (springT.value >= SPR_T_LOW - 1e-4) springT.value = 0
  springPlaying.value = true
  springLast = 0
  springRaf = requestAnimationFrame(springTick)
}
function springPreset(t: number) {
  stopSpring()
  springT.value = Math.max(0, Math.min(SPR_T_LOW, t))
}
const SPR_BALL_R = 13
const SPR_SCALE = 260
const SPR_TOP_Y = 153
const SPR_GROUND_Y = 278
const SPR_BALL_Y0 = SPR_TOP_Y - SPR_H * SPR_SCALE - SPR_BALL_R
function verticalSpringPath(x: number, y1: number, y2: number, width = 14, coils = 5) {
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
const springBallY = computed(() => SPR_BALL_Y0 + springSample.value.x * SPR_SCALE)
const springTopY = computed(() => SPR_TOP_Y + springU.value * SPR_SCALE)
const springCoil = computed(() => verticalSpringPath(320, springTopY.value, SPR_GROUND_Y, 14, 5))
const springFArrow = computed(() => Math.min(52, springSample.value.f * 1.2))
const springSteps = [
  '① 接触弹簧前：小球只受重力，做自由落体运动，加速度 a = g，速度不断增大。',
  '② 接触弹簧后：开始 mg > F弹，合力向下，a 向下但随压缩量增大而减小，速度继续增大；当 F弹 = mg 时 a = 0，速度达到最大。',
  '③ 继续向下：F弹 > mg，合力向上且增大，a 向上且增大，速度减小；最低点 v = 0，但 a 向上最大、受力不平衡，故 B、D 错误。',
  '④ 整个压缩过程中弹簧形变量一直增大，弹力一直增大，故 C 正确；速度先增大后减小，故 A 正确。答案：AC。'
]
const springStep = ref(0)

/* ================= 例 6：蹦极（变力分析） ================= */
const bungeeOptions: OptionItem[] = [
  { key: 'A', text: '下落过程中人到 A 点时速度最大' },
  { key: 'B', text: '从 A 到 B 过程中人先加速后减速' },
  { key: 'C', text: '从 A 到 B 过程中人的加速度先减小后增大' },
  { key: 'D', text: '人运动至 B 点时所受的弹力大于重力' }
]
const bungeeSel = ref<string[]>([])
const bungeeChecked = ref(false)
const bungeeOk = computed(() => [...bungeeSel.value].sort().join('') === 'BCD')
function toggleBungee(key: string) {
  const i = bungeeSel.value.indexOf(key)
  if (i >= 0) bungeeSel.value.splice(i, 1)
  else bungeeSel.value.push(key)
  bungeeChecked.value = false
}

const BUN_M = 60
const BUN_G = 10
const BUN_K = 300
const BUN_L = 10
const BUN_V_A = Math.sqrt(2 * BUN_G * BUN_L)
const BUN_T_A = Math.sqrt((2 * BUN_L) / BUN_G)
const BUN_OMEGA = Math.sqrt(BUN_K / BUN_M)
const BUN_U0 = (BUN_M * BUN_G) / BUN_K
const BUN_TAU_B = (Math.PI - Math.atan(BUN_V_A / (BUN_U0 * BUN_OMEGA))) / BUN_OMEGA
const BUN_TAU_EQ = Math.atan((BUN_U0 * BUN_OMEGA) / BUN_V_A) / BUN_OMEGA
const BUN_T_B = BUN_T_A + BUN_TAU_B
const BUN_T_EQ = BUN_T_A + BUN_TAU_EQ
function bungeeStateAt(t: number) {
  const tt = Math.max(0, Math.min(BUN_T_B, t))
  if (tt <= BUN_T_A) {
    return { t: tt, x: 0.5 * BUN_G * tt * tt, v: BUN_G * tt, a: BUN_G, f: 0 }
  }
  const tau = tt - BUN_T_A
  const u = BUN_U0 + (BUN_V_A / BUN_OMEGA) * Math.sin(BUN_OMEGA * tau) - BUN_U0 * Math.cos(BUN_OMEGA * tau)
  const v = BUN_V_A * Math.cos(BUN_OMEGA * tau) + BUN_U0 * BUN_OMEGA * Math.sin(BUN_OMEGA * tau)
  const a = BUN_G - (BUN_K / BUN_M) * u
  return { t: tt, x: BUN_L + u, v: Math.max(0, v), a, f: BUN_K * u }
}
const bungeeT = ref(0)
const bungeePlaying = ref(false)
let bungeeRaf = 0
let bungeeLast = 0
const bungeeSample = computed(() => bungeeStateAt(bungeeT.value))
const bungeePhase = computed(() => {
  const s = bungeeSample.value
  if (s.t <= BUN_T_A) return 'O→A：绳未拉直，自由落体，a = g，速度增大'
  if (s.f < BUN_M * BUN_G - 25) return 'A→平衡位置：弹力小于重力，a 向下且减小，速度继续增大'
  if (Math.abs(s.f - BUN_M * BUN_G) <= 25) return '平衡位置：弹力 = 重力，a = 0，速度最大'
  if (s.v <= 0.05 && s.t > BUN_T_EQ + 0.05) return '最低点 B：速度为零，弹力大于重力，a 向上最大'
  return '平衡位置→B：弹力大于重力，a 向上且增大，速度减小'
})
function stopBungee() {
  bungeePlaying.value = false
  if (bungeeRaf) cancelAnimationFrame(bungeeRaf)
  bungeeRaf = 0
  bungeeLast = 0
}
function bungeeReset() {
  stopBungee()
  bungeeT.value = 0
}
function bungeeTick(now: number) {
  if (!bungeePlaying.value) return
  if (!bungeeLast) bungeeLast = now
  const dt = Math.min(0.05, (now - bungeeLast) / 1000)
  bungeeLast = now
  bungeeT.value += scalePlaybackDelta(dt * 0.55, playbackSpeed.value)
  if (bungeeT.value >= BUN_T_B) {
    bungeeT.value = BUN_T_B
    stopBungee()
    return
  }
  bungeeRaf = requestAnimationFrame(bungeeTick)
}
function bungeeToggle() {
  if (bungeePlaying.value) {
    stopBungee()
    return
  }
  if (bungeeT.value >= BUN_T_B - 1e-4) bungeeT.value = 0
  bungeePlaying.value = true
  bungeeLast = 0
  bungeeRaf = requestAnimationFrame(bungeeTick)
}
function bungeePreset(t: number) {
  stopBungee()
  bungeeT.value = Math.max(0, Math.min(BUN_T_B, t))
}
const BUN_O_Y = 66
const BUN_SCALE = 10
const bungeePersonY = computed(() => BUN_O_Y + 12 + bungeeSample.value.x * BUN_SCALE)
const bungeeTaut = computed(() => bungeeSample.value.x >= BUN_L - 1e-6)
const bungeeRopePath = computed(() => {
  const y = bungeePersonY.value
  if (bungeeTaut.value) return `M 300 ${BUN_O_Y} L 300 ${y}`
  const bulge = 42
  return `M 300 ${BUN_O_Y} C ${300 + bulge} ${BUN_O_Y + (y - BUN_O_Y) * 0.3}, ${300 + bulge} ${BUN_O_Y + (y - BUN_O_Y) * 0.7}, 300 ${y}`
})
const bungeeFElasticLen = computed(() => Math.min(86, bungeeSample.value.f * 0.03))
const bungeeSteps = [
  '① O→A：弹性绳尚未拉直，人做自由落体运动，a = g，速度不断增大。到 A 点时弹力为零，a 仍为 g，速度不是最大，故 A 错误。',
  '② A→平衡位置：绳开始伸长，弹力小于重力，合力向下但减小，a 向下且减小，人继续加速；当弹力 = 重力时 a = 0，速度达到最大。',
  '③ 平衡位置→B：弹力大于重力，合力向上且增大，a 向上且增大，人减速；B 点 v = 0，但弹力大于重力、a 向上最大，不是受力平衡。',
  '④ 从 A 到 B 人先加速后减速，a 先减小后增大；B 点弹力大于重力。答案：B、C、D。'
]
const bungeeStep = ref(0)

/* ================= 例 7：双滑块与弹簧（变力分析） ================= */
const BLK_M = 1
const BLK_V0 = 4
const BLK_K = 20
const BLK_L0 = 1.2
const BLK_OMEGA = Math.sqrt((2 * BLK_K) / BLK_M)
const BLK_AMP = BLK_V0 / BLK_OMEGA
const BLK_T_COMP = Math.PI / (2 * BLK_OMEGA)
const BLK_T_NAT1 = Math.PI / BLK_OMEGA
const BLK_T_STRETCH = (3 * Math.PI) / (2 * BLK_OMEGA)
const BLK_T_NAT2 = (2 * Math.PI) / BLK_OMEGA
const blkMode = ref<1 | 2>(1)
const blkT = ref(0)
const blkPlaying = ref(false)
let blkRaf = 0
let blkLast = 0
const blkLimit = computed(() => (blkMode.value === 1 ? BLK_T_NAT1 : BLK_T_NAT2))
const blkSample = computed(() => {
  const t = Math.max(0, Math.min(blkLimit.value, blkT.value))
  const ph = BLK_OMEGA * t
  const vCom = BLK_V0 / 2
  const xCom = 1.6 + vCom * t
  const d = BLK_L0 - BLK_AMP * Math.sin(ph)
  const xA = xCom - d / 2
  const xB = xCom + d / 2
  const vA = vCom + (BLK_V0 / 2) * Math.cos(ph)
  const vB = vCom - (BLK_V0 / 2) * Math.cos(ph)
  const forceA = BLK_K * (d - BLK_L0)
  const stretch = d - BLK_L0
  return {
    t,
    xA,
    xB,
    d,
    vA,
    vB,
    stretch,
    forceA,
    aMag: Math.abs(forceA) / BLK_M
  }
})
const blkPhase = computed(() => {
  const s = blkSample.value
  const eps = 0.006
  if (s.t < BLK_T_COMP - eps) return '压缩阶段：压缩量增大，弹力增大；A 减速、B 加速，加速度都增大'
  if (Math.abs(s.t - BLK_T_COMP) <= eps) return '最大压缩：两滑块速度相等，压缩量最大、弹力最大'
  if (s.t < BLK_T_NAT1 - eps) return '恢复阶段：压缩量减小，弹力减小；A 继续减速、B 继续加速，加速度都减小'
  if (Math.abs(s.t - BLK_T_NAT1) <= eps) return '第一次恢复原长：弹力 = 0，B 速度最大，A 速度最小'
  if (blkMode.value === 1) return '弹簧恢复原长，A、B 分离（不再相互作用）'
  if (s.t < BLK_T_STRETCH - eps) return '伸长阶段：伸长量增大，弹力增大；A 加速、B 减速，加速度都增大'
  if (Math.abs(s.t - BLK_T_STRETCH) <= eps) return '最大伸长：两滑块速度再次相等，伸长量最大、弹力最大'
  if (s.t < BLK_T_NAT2 - eps) return '收缩阶段：伸长量减小，弹力减小；A 继续加速、B 继续减速，加速度都减小'
  return '第二次恢复原长：弹力再次为 0'
})
function stopBlocks() {
  blkPlaying.value = false
  if (blkRaf) cancelAnimationFrame(blkRaf)
  blkRaf = 0
  blkLast = 0
}
function blkReset() {
  stopBlocks()
  blkT.value = 0
}
function blkTick(now: number) {
  if (!blkPlaying.value) return
  if (!blkLast) blkLast = now
  const dt = Math.min(0.05, (now - blkLast) / 1000)
  blkLast = now
  blkT.value += scalePlaybackDelta(dt * 0.5, playbackSpeed.value)
  if (blkT.value >= blkLimit.value) {
    blkT.value = blkLimit.value
    stopBlocks()
    return
  }
  blkRaf = requestAnimationFrame(blkTick)
}
function blkToggle() {
  if (blkPlaying.value) {
    stopBlocks()
    return
  }
  if (blkT.value >= blkLimit.value - 1e-4) blkT.value = 0
  blkPlaying.value = true
  blkLast = 0
  blkRaf = requestAnimationFrame(blkTick)
}
function blkPreset(t: number, forceMode?: 1 | 2) {
  stopBlocks()
  if (forceMode) blkMode.value = forceMode
  blkT.value = Math.max(0, Math.min(blkLimit.value, t))
}
watch(blkMode, () => {
  if (blkT.value > blkLimit.value) blkT.value = blkLimit.value
  stopBlocks()
})
const BLK_X_MIN = 0.4
const BLK_PX_SCALE = 127
const blkX = (x: number) => 64 + (x - BLK_X_MIN) * BLK_PX_SCALE
const BLK_WORLD_HALF = 0.16
const blkAY = 174
const blkB = computed(() => {
  const s = blkSample.value
  return {
    ax: blkX(s.xA - BLK_WORLD_HALF),
    aw: (2 * BLK_WORLD_HALF) * BLK_PX_SCALE,
    bx: blkX(s.xB - BLK_WORLD_HALF),
    springX1: blkX(s.xA + BLK_WORLD_HALF),
    springX2: blkX(s.xB - BLK_WORLD_HALF)
  }
})
const blkSpringColor = computed(() => {
  const st = blkSample.value.stretch
  if (st < -0.005) return '#60a5fa'
  if (st > 0.005) return '#fb923c'
  return '#94a3b8'
})
function horizontalSpringPath(x1: number, x2: number, y: number, amp = 9, coils = 6) {
  const pts: string[] = [`M ${x1.toFixed(1)} ${y}`]
  const total = coils * 2
  const seg = (x2 - x1) / total
  for (let i = 0; i < total; i++) {
    const xx = x1 + seg * (i + 1)
    const yy = i === total - 1 ? y : y + (i % 2 === 0 ? -amp : amp)
    pts.push(`L ${xx.toFixed(1)} ${yy.toFixed(1)}`)
  }
  return pts.join(' ')
}
const blkSpringPath = computed(() =>
  horizontalSpringPath(blkB.value.springX1, blkB.value.springX2, blkAY + 18, 9, 6)
)
const blkSteps = [
  '① 压缩阶段：弹簧压缩量增大，弹力增大；A 受向左弹力做加速度增大的减速运动，B 受向右弹力做加速度增大的加速运动。',
  '② 恢复阶段至第一次原长：压缩量减小，弹力减小但仍向左推 A、向右推 B；A 继续减速、B 继续加速，二者加速度都减小；恢复原长时弹力为 0，B 速度最大、A 速度最小。',
  '③ 第（2）问：第一次原长后 B 比 A 快，弹簧被拉伸，伸长量先增大后减小；弹簧向右拉 A、向左拉 B，A 做加速度先增大后减小的加速运动，B 做加速度先增大后减小的减速运动。',
  '④ 弹簧第二次恢复原长时弹力再次为 0。方法：变力问题先看弹力方向与大小随形变量的变化，再判断 a 的方向与大小变化，最后由 a 与 v 同向或反向判断加速、减速。'
]
const blkStep = ref(0)

function stopAll() {
  stopSpring()
  stopBungee()
  stopBlocks()
}

/* ================= 语音讲解与动画联动 ================= */
function narrationAudio(coach: string, name: string, count: number) {
  return Array.from({ length: count }, (_, i) => `audio/${coach}/${name}-${i}.mp3`)
}
const narrationSrcs = computed(() => narrationAudio('newton-second-variable', tab.value, 4))
function onNarrationStart() {
  if (tab.value === 'spring') {
    springStep.value = 0
    springReset()
  } else if (tab.value === 'bungee') {
    bungeeStep.value = 0
    bungeeReset()
  } else {
    blkStep.value = 0
    blkMode.value = 1
    blkReset()
  }
}
function onNarrationStep(step: number) {
  if (tab.value === 'spring') {
    const s = Math.min(step, springSteps.length - 1)
    springStep.value = s
    const times = [SPR_T_CONTACT * 0.55, SPR_T_EQ_REAL, SPR_T_LOW, SPR_T_LOW]
    springPreset(times[s])
  } else if (tab.value === 'bungee') {
    const s = Math.min(step, bungeeSteps.length - 1)
    bungeeStep.value = s
    const times = [BUN_T_A * 0.55, BUN_T_EQ, BUN_T_B, BUN_T_B]
    bungeePreset(times[s])
  } else {
    const s = Math.min(step, blkSteps.length - 1)
    blkStep.value = s
    const presets: Array<[number, 1 | 2]> = [
      [BLK_T_COMP, 1],
      [BLK_T_NAT1, 1],
      [BLK_T_STRETCH, 2],
      [BLK_T_NAT2, 2]
    ]
    blkPreset(presets[s][0], presets[s][1])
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
      <span class="title">牛顿第二定律 · 变力分析精讲</span>
      <span class="sub">弹簧、蹦极与双滑块：加速度和速度的变化规律</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'spring' }" @click="tab = 'spring'">例 5 · 竖直弹簧</button>
      <button :class="{ on: tab === 'bungee' }" @click="tab = 'bungee'">例 6 · 蹦极</button>
      <button :class="{ on: tab === 'blocks' }" @click="tab = 'blocks'">例 7 · 双滑块弹簧</button>
    </div>

    <NarrationButton :srcs="narrationSrcs" @start="onNarrationStart" @step="onNarrationStep" />

    <!-- ============ 例 5：竖直弹簧 ============ -->
    <template v-if="tab === 'spring'">
      <div class="qbox">
        <div class="qtitle">
          例 5（多选）如图所示，一轻弹簧竖直固定在水平面上。一小球从某高处自由落下，从小球接触弹簧到运动至最低点的过程中（不计空气阻力），下列关于小球的说法正确的是（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in springOptions"
            :key="o.key"
            :class="{ on: springSel.includes(o.key) }"
            @click="toggleSpring(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!springSel.length" @click="springChecked = true">提交答案</button>
        </div>
        <div v-if="springChecked" class="row" :class="springOk ? 'ok' : 'bad'">
          <b>{{ springOk ? '回答正确！答案 AC' : '再想一想：弹力等于重力时速度最大，最低点速度为零但加速度不为零' }}</b>
          <span>A 对：速度先增大后减小；B 错：加速度先向下减小到零，再向上增大；C 对：压缩量一直增大，弹力一直增大；D 错：最低点弹力大于重力，受力不平衡。</span>
        </div>
      </div>

      <div class="formula">取竖直向下为正：a = g − (k/m)·x压（接触弹簧后）</div>
      <svg viewBox="0 0 640 300" role="img" aria-label="小球压缩竖直弹簧动画">
        <defs>
          <marker id="nsv-arrow-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f87171" />
          </marker>
          <marker id="nsv-arrow-fs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
          <marker id="nsv-arrow-vs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
          <marker id="nsv-arrow-as" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
        </defs>
        <!-- 地面 -->
        <line x1="150" y1="282" x2="490" y2="282" stroke="#475569" stroke-width="4" />
        <g stroke="#64748b" stroke-width="1.5">
          <line x1="170" y1="286" x2="154" y2="298" />
          <line x1="220" y1="286" x2="204" y2="298" />
          <line x1="270" y1="286" x2="254" y2="298" />
          <line x1="320" y1="286" x2="304" y2="298" />
          <line x1="370" y1="286" x2="354" y2="298" />
          <line x1="420" y1="286" x2="404" y2="298" />
          <line x1="470" y1="286" x2="454" y2="298" />
        </g>
        <!-- 弹簧原长位置 -->
        <line x1="210" :y1="SPR_TOP_Y" x2="430" :y2="SPR_TOP_Y" stroke="#64748b" stroke-width="1" stroke-dasharray="5 5" />
        <text x="438" :y="SPR_TOP_Y + 4" font-size="10" fill="#94a3b8">原长位置</text>
        <!-- 弹簧 -->
        <path :d="springCoil" fill="none" :stroke="springU > 0.001 ? '#34d399' : '#94a3b8'" stroke-width="3" stroke-linejoin="round" />
        <line x1="292" y1="282" x2="348" y2="282" stroke="#94a3b8" stroke-width="4" />
        <!-- 小球 -->
        <circle cx="320" :cy="springBallY" :r="SPR_BALL_R" fill="#fbbf24" stroke="#fde68a" stroke-width="2" />
        <text x="320" :y="springBallY + 4" text-anchor="middle" font-size="10" font-weight="700" fill="#0b1220">球</text>
        <!-- 重力箭头 -->
        <line x1="286" :y1="springBallY - 4" x2="286" :y2="springBallY + 28" stroke="#f87171" stroke-width="3.5" marker-end="url(#nsv-arrow-g)" />
        <text x="274" :y="springBallY + 26" text-anchor="end" font-size="11" fill="#fca5a5">mg</text>
        <!-- 弹力箭头 -->
        <template v-if="springFArrow > 2">
          <line x1="354" :y1="springBallY + 6" :x2="354" :y2="springBallY + 6 - springFArrow" stroke="#34d399" stroke-width="3.5" marker-end="url(#nsv-arrow-fs)" />
          <text x="364" :y="springBallY - 4" font-size="11" fill="#86efac">F弹 = {{ springSample.f.toFixed(1) }} N</text>
        </template>
        <!-- 速度箭头 -->
        <line
          x1="430"
          :y1="springBallY - springSample.v * 13"
          x2="430"
          :y2="springBallY + springSample.v * 13"
          stroke="#38bdf8"
          stroke-width="3"
          marker-end="url(#nsv-arrow-vs)"
        />
        <text x="442" :y="springBallY - Math.max(14, springSample.v * 13) + 4" font-size="11" fill="#7dd3fc">v = {{ springSample.v.toFixed(2) }} m/s</text>
        <!-- 加速度箭头 / 标注 -->
        <template v-if="Math.abs(springSample.a) > 0.6">
          <line
            x1="200"
            :y1="springBallY"
            :x2="200"
            :y2="springBallY + Math.sign(springSample.a) * Math.min(50, Math.abs(springSample.a) * 2.6)"
            stroke="#fbbf24"
            stroke-width="3"
            marker-end="url(#nsv-arrow-as)"
          />
        </template>
        <text x="188" :y="springBallY + 4" text-anchor="end" font-size="11" fill="#fbbf24">a = {{ springSample.a.toFixed(1) }} m/s²</text>
        <!-- 阶段标注 -->
        <text x="28" y="28" font-size="12" font-weight="700" fill="#fbbf24">{{ springSlowText }}</text>
      </svg>

      <div class="readout">
        <span>{{ springPhase }}</span>
        <span>物理时间 t = {{ springSample.t.toFixed(2) }} s</span>
        <span>下落 x = {{ springSample.x.toFixed(3) }} m</span>
        <span>压缩量 = {{ springU.toFixed(3) }} m</span>
        <span>v = {{ springSample.v.toFixed(2) }} m/s</span>
        <span>a = {{ springSample.a.toFixed(1) }} m/s²</span>
        <span>F弹 = {{ springSample.f.toFixed(1) }} N（mg = 10 N）</span>
      </div>
      <div class="picks">
        <button @click="springToggle">{{ springPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="springReset">↺ 重置</button>
        <button :class="{ on: Math.abs(springT - SPR_T_CONTACT) < 0.02 }" @click="springPreset(SPR_T_CONTACT)">刚接触弹簧</button>
        <button :class="{ on: Math.abs(springT - SPR_T_EQ_REAL) < 0.02 }" @click="springPreset(SPR_T_EQ_REAL)">平衡位置（v 最大）</button>
        <button :class="{ on: springT >= SPR_T_LOW - 1e-3 }" @click="springPreset(SPR_T_LOW)">最低点</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>时间 t = {{ springSample.t.toFixed(2) }} s（慢放）</span><input v-model.number="springT" type="range" min="0" :max="SPR_T_LOW" step="0.005" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>AC</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>小球接触弹簧后，开始时重力大于弹力，合力向下，加速度向下，速度继续增大；随着弹簧压缩量增大，弹力增大，合力减小，加速度减小。当弹力等于重力时，合力为零、加速度为零，速度达到最大。继续向下运动，弹力大于重力，合力向上且逐渐增大，加速度向上且逐渐增大，速度减小；到最低点时速度为零，但弹力大于重力、合力向上，加速度不为零，并非受力平衡。整个压缩过程中弹簧形变量一直增大，弹力一直增大。故 A、C 正确，B、D 错误。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in springSteps" :key="s" class="step" :class="{ active: i === springStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="springStep === 0" @click="springStep--">上一步</button>
        <button :disabled="springStep >= springSteps.length - 1" @click="springStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>变力问题先找“平衡位置”（弹力 = 重力，a = 0，速度最大），以它为界分段：平衡位置上方弹力 &lt; 重力，向下加速；下方弹力 &gt; 重力，向上减速。最低点速度为零，但加速度最大，不是受力平衡。</span>
      </div>
    </template>

    <!-- ============ 例 6：蹦极 ============ -->
    <template v-else-if="tab === 'bungee'">
      <div class="qbox">
        <div class="qtitle">
          例 6（多选）蹦极时，跳跃者把一端固定的长弹性绳绑在踝关节等处，从几十米高处跳下，在弹性绳作用下反复下落、弹起。某次下落过程中，O 点为弹性绳固定点，也是人的起跳点，A 点是弹性绳刚被拉直时人的位置，B 点是下落到达的最低点。不计空气阻力，下列说法正确的是（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in bungeeOptions"
            :key="o.key"
            :class="{ on: bungeeSel.includes(o.key) }"
            @click="toggleBungee(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button :disabled="!bungeeSel.length" @click="bungeeChecked = true">提交答案</button>
        </div>
        <div v-if="bungeeChecked" class="row" :class="bungeeOk ? 'ok' : 'bad'">
          <b>{{ bungeeOk ? '回答正确！答案 BCD' : '再想一想：A 点绳子刚拉直，弹力为零，速度还没达到最大' }}</b>
          <span>A 错：速度最大点在 A 点下方的平衡位置；B 对：A→B 先加速后减速；C 对：a 先减小到零再反向增大；D 对：B 点弹力大于重力。</span>
        </div>
      </div>

      <div class="formula">O→A 自由落体；A 后弹力 F = kx 从 0 逐渐增大，平衡位置 F = mg</div>
      <svg viewBox="0 0 640 300" role="img" aria-label="蹦极下落过程动画">
        <defs>
          <marker id="nsv-arrow-bg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f87171" />
          </marker>
          <marker id="nsv-arrow-be" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
        </defs>
        <!-- 固定平台 -->
        <rect x="238" y="42" width="124" height="12" rx="3" fill="#334155" stroke="#64748b" />
        <rect x="286" y="54" width="28" height="12" rx="2" fill="#475569" />
        <circle cx="300" cy="66" r="4" fill="#fbbf24" />
        <text x="372" y="58" font-size="12" fill="#fbbf24">O 起跳点</text>
        <!-- 关键位置虚线 -->
        <line x1="120" y1="168" x2="480" y2="168" stroke="#fbbf24" stroke-width="1" stroke-dasharray="5 5" />
        <text x="490" y="172" font-size="11" fill="#fbbf24">A：绳刚拉直（x = 10 m）</text>
        <line x1="120" y1="188" x2="480" y2="188" stroke="#34d399" stroke-width="1" stroke-dasharray="3 5" />
        <text x="490" y="192" font-size="11" fill="#86efac">平衡位置（F = mg）</text>
        <line x1="120" y1="252" x2="480" y2="252" stroke="#f87171" stroke-width="1" stroke-dasharray="5 5" />
        <text x="490" y="256" font-size="11" fill="#fca5a5">B：最低点</text>
        <!-- 弹性绳 -->
        <path
          :d="bungeeRopePath"
          fill="none"
          :stroke="bungeeTaut ? '#34d399' : '#94a3b8'"
          stroke-width="2.5"
          :stroke-dasharray="bungeeTaut ? undefined : '4 4'"
        />
        <!-- 人 -->
        <g :transform="`translate(0, ${bungeePersonY - 150})`">
          <circle cx="300" cy="138" r="7" fill="#fbbf24" stroke="#fde68a" stroke-width="2" />
          <line x1="300" y1="145" x2="300" y2="162" stroke="#fbbf24" stroke-width="3" />
          <line x1="300" y1="150" x2="286" y2="143" stroke="#fbbf24" stroke-width="2.5" />
          <line x1="300" y1="150" x2="314" y2="143" stroke="#fbbf24" stroke-width="2.5" />
          <line x1="300" y1="162" x2="290" y2="176" stroke="#fbbf24" stroke-width="2.5" />
          <line x1="300" y1="162" x2="310" y2="176" stroke="#fbbf24" stroke-width="2.5" />
          <text x="300" y="192" text-anchor="middle" font-size="10" fill="#94a3b8">60 kg</text>
        </g>
        <!-- 重力 -->
        <line x1="246" :y1="bungeePersonY - 6" x2="246" :y2="bungeePersonY - 6 + 20" stroke="#f87171" stroke-width="3.5" marker-end="url(#nsv-arrow-bg)" />
        <text x="234" :y="bungeePersonY + 8" text-anchor="end" font-size="11" fill="#fca5a5">mg = 600 N</text>
        <!-- 弹力 -->
        <template v-if="bungeeFElasticLen > 1.5">
          <line x1="354" :y1="bungeePersonY - 2" :x2="354" :y2="bungeePersonY - 2 - bungeeFElasticLen" stroke="#34d399" stroke-width="3.5" marker-end="url(#nsv-arrow-be)" />
          <text x="364" :y="bungeePersonY - 4" font-size="11" fill="#86efac">弹力 {{ bungeeSample.f.toFixed(0) }} N</text>
        </template>
        <text x="28" y="28" font-size="12" font-weight="700" fill="#fbbf24">{{ bungeeSlowText }}</text>
        <text x="28" y="48" font-size="11" fill="#94a3b8">x = {{ bungeeSample.x.toFixed(2) }} m</text>
      </svg>

      <div class="readout">
        <span>{{ bungeePhase }}</span>
        <span>时间 t = {{ bungeeSample.t.toFixed(2) }} s</span>
        <span>下落 x = {{ bungeeSample.x.toFixed(2) }} m</span>
        <span>v = {{ bungeeSample.v.toFixed(2) }} m/s</span>
        <span>a = {{ bungeeSample.a.toFixed(1) }} m/s²（向下为正，负号表示向上）</span>
        <span>弹力 = {{ bungeeSample.f.toFixed(0) }} N</span>
      </div>
      <div class="picks">
        <button @click="bungeeToggle">{{ bungeePlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="bungeeReset">↺ 重置</button>
        <button :class="{ on: Math.abs(bungeeT - BUN_T_A) < 0.02 }" @click="bungeePreset(BUN_T_A)">A：绳刚拉直</button>
        <button :class="{ on: Math.abs(bungeeT - BUN_T_EQ) < 0.02 }" @click="bungeePreset(BUN_T_EQ)">平衡位置（v 最大）</button>
        <button :class="{ on: bungeeT >= BUN_T_B - 1e-3 }" @click="bungeePreset(BUN_T_B)">B：最低点</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>时间 t = {{ bungeeSample.t.toFixed(2) }} s（慢放）</span><input v-model.number="bungeeT" type="range" min="0" :max="BUN_T_B" step="0.005" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>BCD</span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>O 到 A 过程弹性绳未拉直，人做自由落体运动；到 A 点时弹力为零，加速度为 g，速度仍在增大，故 A 错误。A 到 B 过程中，弹性绳伸长量先增大：开始弹力小于重力，合力向下，加速度向下且逐渐减小，人继续加速；当弹力等于重力时加速度为零，速度最大；之后弹力大于重力，合力向上且逐渐增大，加速度向上且逐渐增大，人减速直到 B 点速度为零，故 B、C 正确。B 点为最低点，速度为零但加速度方向向上，弹力大于重力，故 D 正确。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in bungeeSteps" :key="s" class="step" :class="{ active: i === bungeeStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="bungeeStep === 0" @click="bungeeStep--">上一步</button>
        <button :disabled="bungeeStep >= bungeeSteps.length - 1" @click="bungeeStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>蹦极与竖直弹簧模型本质相同：平衡位置（弹力 = 重力）速度最大、加速度为零；从绳刚拉直处到平衡位置加速，从平衡位置到最低点减速；最低点速度为零但加速度最大，不能把“速度为零”当成“受力平衡”。</span>
      </div>
    </template>

    <!-- ============ 例 7：双滑块弹簧 ============ -->
    <template v-else>
      <div class="qbox">
        <div class="qtitle">
          例 7 滑块 A、B 位于光滑水平面上，滑块 B 的左侧连有轻弹簧。现使滑块 A 以某一速度向右运动，与弹簧发生相互作用（设 A 的质量不小于 B 的质量）。求：<br />
          （1）从最开始到弹簧第一次恢复原长的过程中，A 和 B 分别做什么运动？<br />
          （2）若 A 接触弹簧后与弹簧连接在一起，则从弹簧第一次恢复原长后到第二次恢复原长前，A 和 B 分别做什么运动？
        </div>
        <div class="row">
          <b>说明</b>
          <span>动画以质量相等（各 1 kg）、初速度 4 m/s、劲度系数 20 N/m 为例演示，只影响速度是否为零，不影响加速度方向及“先增大后减小”的规律。</span>
        </div>
      </div>

      <div class="formula">弹力 F = k·Δx，方向总是指向弹簧恢复原长的方向；a = F/m</div>
      <div class="picks">
        <button :class="{ on: blkMode === 1 }" @click="blkMode = 1">第（1）问：不连接</button>
        <button :class="{ on: blkMode === 2 }" @click="blkMode = 2">第（2）问：A 与弹簧连接</button>
      </div>
      <svg viewBox="0 0 640 250" role="img" aria-label="双滑块与弹簧相互作用动画">
        <defs>
          <marker id="nsv-arrow-bv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
          <marker id="nsv-arrow-bf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
        </defs>
        <!-- 光滑水平面 -->
        <line x1="44" y1="212" x2="612" y2="212" stroke="#475569" stroke-width="4" />
        <text x="50" y="234" font-size="11" fill="#94a3b8">光滑水平面</text>
        <!-- 弹簧 -->
        <path :d="blkSpringPath" fill="none" :stroke="blkSpringColor" stroke-width="3" stroke-linejoin="round" />
        <!-- 滑块 A -->
        <rect :x="blkB.ax" :y="blkAY" :width="blkB.aw" height="36" rx="6" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
        <text :x="blkB.ax + blkB.aw / 2" :y="blkAY + 23" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">A</text>
        <!-- 滑块 B -->
        <rect :x="blkB.bx" :y="blkAY" :width="blkB.aw" height="36" rx="6" fill="#0f766e" stroke="#5eead4" stroke-width="2" />
        <text :x="blkB.bx + blkB.aw / 2" :y="blkAY + 23" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">B</text>
        <!-- A 速度箭头 -->
        <template v-if="Math.abs(blkSample.vA) > 0.05">
          <line
            :x1="blkB.ax + blkB.aw / 2 - Math.sign(blkSample.vA) * 8"
            y1="152"
            :x2="blkB.ax + blkB.aw / 2 + Math.sign(blkSample.vA) * (blkSample.vA * 12 + 8)"
            y2="152"
            stroke="#38bdf8"
            stroke-width="3"
            marker-end="url(#nsv-arrow-bv)"
          />
        </template>
        <text :x="blkB.ax + blkB.aw / 2" y="140" text-anchor="middle" font-size="11" fill="#7dd3fc">vA = {{ blkSample.vA.toFixed(1) }} m/s</text>
        <!-- B 速度箭头 -->
        <template v-if="Math.abs(blkSample.vB) > 0.05">
          <line
            :x1="blkB.bx + blkB.aw / 2 - (blkSample.vB >= 0 ? 8 : -8)"
            y1="152"
            :x2="blkB.bx + blkB.aw / 2 + (blkSample.vB >= 0 ? blkSample.vB * 12 + 8 : -(blkSample.vB * 12 + 8))"
            y2="152"
            stroke="#38bdf8"
            stroke-width="3"
            marker-end="url(#nsv-arrow-bv)"
          />
        </template>
        <text :x="blkB.bx + blkB.aw / 2" y="140" text-anchor="middle" font-size="11" fill="#7dd3fc">vB = {{ blkSample.vB.toFixed(1) }} m/s</text>
        <!-- 弹力箭头（压缩时 A 受左、B 受右；拉伸时 A 受右、B 受左） -->
        <template v-if="Math.abs(blkSample.forceA) > 0.15">
          <line
            :x1="blkB.ax + blkB.aw / 2"
            y1="192"
            :x2="blkB.ax + blkB.aw / 2 + Math.sign(blkSample.forceA) * Math.min(42, Math.abs(blkSample.forceA) * 4.5 + 8)"
            y2="192"
            stroke="#fbbf24"
            stroke-width="3"
            marker-end="url(#nsv-arrow-bf)"
          />
          <line
            :x1="blkB.bx + blkB.aw / 2"
            y1="192"
            :x2="blkB.bx + blkB.aw / 2 - Math.sign(blkSample.forceA) * Math.min(42, Math.abs(blkSample.forceA) * 4.5 + 8)"
            y2="192"
            stroke="#fbbf24"
            stroke-width="3"
            marker-end="url(#nsv-arrow-bf)"
          />
        </template>
        <text x="320" y="26" text-anchor="middle" font-size="12" font-weight="700" :fill="blkSpringColor">
          {{ blkSample.stretch < -0.005 ? '弹簧压缩' : blkSample.stretch > 0.005 ? '弹簧拉伸' : '弹簧原长' }}
        </text>
        <text x="28" y="28" font-size="11" fill="#fbbf24">{{ blkSlowText }}</text>
      </svg>

      <div class="readout">
        <span>{{ blkPhase }}</span>
        <span>时间 t = {{ blkSample.t.toFixed(3) }} s</span>
        <span>vA = {{ blkSample.vA.toFixed(2) }} m/s</span>
        <span>vB = {{ blkSample.vB.toFixed(2) }} m/s</span>
        <span>形变量 Δx = {{ blkSample.stretch.toFixed(3) }} m（负为压缩，正为伸长）</span>
        <span>弹力大小 = {{ Math.abs(blkSample.forceA).toFixed(2) }} N</span>
        <span>加速度大小 = {{ blkSample.aMag.toFixed(2) }} m/s²</span>
      </div>
      <div class="picks">
        <button @click="blkToggle">{{ blkPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="blkReset">↺ 重置</button>
        <button :class="{ on: Math.abs(blkT - BLK_T_COMP) < 0.01 }" @click="blkPreset(BLK_T_COMP, 1)">最大压缩</button>
        <button :class="{ on: Math.abs(blkT - BLK_T_NAT1) < 0.01 }" @click="blkPreset(BLK_T_NAT1, 1)">第一次原长</button>
        <button :class="{ on: blkMode === 2 && Math.abs(blkT - BLK_T_STRETCH) < 0.01 }" @click="blkPreset(BLK_T_STRETCH, 2)">最大伸长</button>
        <button :class="{ on: blkMode === 2 && Math.abs(blkT - BLK_T_NAT2) < 0.01 }" @click="blkPreset(BLK_T_NAT2, 2)">第二次原长</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label><span>时间 t = {{ blkSample.t.toFixed(3) }} s（慢放）</span><input v-model.number="blkT" type="range" min="0" :max="blkLimit" step="0.005" /></label>
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row">
        <b>答案</b>
        <span>
          （1）A 受到向左的弹力，向右做减速运动，加速度先增大后减小；B 受到向右的弹力，向右做加速运动，加速度先增大后减小。弹簧第一次恢复原长时弹力为零，B 的速度最大，A 的速度最小。<br />
          （2）A 受到向右的弹力，向右做加速运动，加速度先增大后减小；B 受到向左的弹力，向右做减速运动，加速度先增大后减小。弹簧第二次恢复原长时弹力再次为零。
        </span>
      </div>
      <div class="row">
        <b>解析</b>
        <span>（1）弹簧被压缩过程中，压缩量先增大后减小，弹力先增大后减小但方向不变：对 A 向左、对 B 向右。A 减速、B 加速，二者加速度大小都先增大后减小；压缩量最大时 A、B 速度相等；第一次恢复原长时弹力为零，B 的速度最大、A 的速度最小。<br />（2）A 与弹簧连接后，第一次恢复原长后 B 的速度大于 A 的速度，弹簧被拉伸，伸长量先增大后减小，弹力方向仍为 A 受向右、B 受向左，A 加速、B 减速，二者加速度大小都先增大后减小；第二次恢复原长时弹力为零。</span>
      </div>
      <div class="steps">
        <div v-for="(s, i) in blkSteps" :key="s" class="step" :class="{ active: i === blkStep }">{{ s }}</div>
      </div>
      <div class="picks">
        <button :disabled="blkStep === 0" @click="blkStep--">上一步</button>
        <button :disabled="blkStep >= blkSteps.length - 1" @click="blkStep++">下一步</button>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>变力问题先看弹力方向，再看弹力大小随形变量如何变化，从而判断加速度的方向和大小变化；最后根据加速度与速度同向还是反向判断加速或减速。弹簧恢复原长时弹力为零，但速度不一定为零。</span>
      </div>
    </template>

    <p class="note">
      通用思路：变力作用下，先找“弹力 = 重力（或两物体速度相等）”的转折点，再分段判断加速度和速度；速度为零的位置不一定是平衡位置。精讲例题来源：竖直弹簧模型、蹦极模型、双滑块弹簧模型。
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
