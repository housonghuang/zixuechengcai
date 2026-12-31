<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { pingPong, round } from './useLabLoop'

const props = defineProps<{
  topic: string
  tab: number
  step?: number
  progress?: number
  playing?: boolean
}>()

const topic = computed(() => props.topic)
const tab = computed(() => props.tab)
const step = computed(() => props.step ?? 0)
const playing = computed(() => Boolean(props.playing))
const progress = computed(() => props.progress ?? 0)

/* ---------- 通用状态 ---------- */
const motionInterval = ref(0.1)
const motionT = ref(3)
const echoTime = ref(1.5)
const stopDelay = ref(0.2)

const soundFreq = ref(440)
const soundAmp = ref(0.65)
const soundAir = ref(100)
const echoDist = ref(255)
const noiseDb = ref(75)
const noisePath = ref<'source' | 'path' | 'ear'>('source')

const thermalTime = ref(8)
const thermalKind = ref<'crystal' | 'noncrystal'>('crystal')
const boilTime = ref(7)
const thermoDeg = ref(36.6)
const subHeat = ref(true)

const reflectInc = ref(45)
const mirrorDist = ref(90)
const refractInc = ref(45)
const refractMedium = ref<'water' | 'glass'>('water')
const bothInc = ref(45)

const lensF = ref(10)
const lensU = ref(30)
const lensExpU = ref(6)
const eyeType = ref<'normal' | 'myopia' | 'hyperopia'>('myopia')
const eyeCorrected = ref(true)

const balanceM = ref(172.4)
const balanceV = ref(60)
const liqM1 = ref(180)
const liqM2 = ref(120)
const liqV = ref(60)
const liqMethod = ref<'remaining' | 'empty'>('remaining')
const graphMat = ref<'aluminum' | 'iron' | 'water' | 'ice'>('aluminum')
const graphV = ref(60)
const ballM = ref(158)
const ballV = ref(40)

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI

watch(
  () => [props.topic, props.tab],
  () => {
    stopDelay.value = 0.2
    motionInterval.value = 0.1
    noisePath.value = 'source'
    subHeat.value = true
    eyeCorrected.value = true
    liqMethod.value = 'remaining'
  }
)

/* ---------- 第一章：机械运动 ---------- */
const strobeV = computed(() => 0.15 / motionInterval.value)
const motionTShown = computed(() => (playing.value ? 6 * progress.value : motionT.value))
const motionPosA = computed(() => 2 * motionTShown.value)
const motionPosB = computed(() => 1 * motionTShown.value)
const echoS = computed(() => (340 * echoTime.value) / 2)
const trueT = 5
const measuredT = computed(() => trueT + stopDelay.value)
const trueV = 0.9 / trueT
const measuredV = computed(() => 0.9 / measuredT.value)

/* ---------- 第二章：声现象 ---------- */
const wavePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 72; i++) {
    const x = 60 + i * 7.2
    const y = 112 - soundAmp.value * 62 * Math.sin((i / 72) * Math.PI * 2 * (soundFreq.value / 200) - progress.value * 6)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})
const echoT = computed(() => (2 * echoDist.value) / 340)
const noiseText = computed(() =>
  noisePath.value === 'source'
    ? '在声源处减弱：禁止鸣笛、安装消声器'
    : noisePath.value === 'path'
      ? '在传播过程中减弱：隔音墙、关闭门窗、植树'
      : '在人耳处减弱：戴耳塞、防噪声耳罩'
)

/* ---------- 第三章：物态变化 ---------- */
const meltTemp = computed(() => {
  const x = thermalTime.value
  if (thermalKind.value === 'crystal') {
    if (x <= 6) return 30 + 3 * x
    if (x <= 10) return 48
    return 48 + 4 * (x - 10)
  }
  return 30 + 5.2 * x
})
const meltCurve = computed(() => {
  const arr: string[] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i / 60) * 12
    const y = thermalKind.value === 'crystal' ? (x <= 6 ? 30 + 3 * x : x <= 10 ? 48 : 48 + 4 * (x - 10)) : 30 + 5.2 * x
    arr.push(`${(90 + (x / 12) * 440).toFixed(1)},${(190 - ((y - 20) / 90) * 150).toFixed(1)}`)
  }
  return arr.join(' ')
})
const meltState = computed(() => {
  if (thermalKind.value === 'noncrystal') return '非晶体：没有固定熔点，边吸热边升温'
  if (thermalTime.value < 6) return '固态：吸热升温'
  if (thermalTime.value <= 10) return '固液共存：继续吸热，温度 48 ℃ 不变'
  return '液态：吸热升温'
})
const boilTemp = computed(() => (boilTime.value <= 6 ? 20 + (80 / 6) * boilTime.value : 100))
const boiling = computed(() => boilTime.value >= 6)
const bubbles = computed(() =>
  Array.from({ length: 6 }, (_, i) => {
    const ph = ((progress.value * 0.8 + i / 6) % 1 + 1) % 1
    return {
      cx: 280 + (i % 2 === 0 ? -18 : 18) * (0.4 + ph),
      cy: 190 - ph * 88,
      r: boiling.value ? 4 + ph * 8 : 8 - ph * 4,
      opacity: 0.85 - ph * 0.3
    }
  })
)
const thermoTop = computed(() => 190 - ((thermoDeg.value + 10) / 50) * 120)

/* ---------- 第四章：光现象 ---------- */
const reflectGeom = computed(() => {
  const a = rad(reflectInc.value)
  const L = 125
  return { inX: 320 - Math.sin(a) * L, inY: 150 - Math.cos(a) * L, outX: 320 + Math.sin(a) * L, outY: 150 - Math.cos(a) * L }
})
const mirrorObjX = computed(() => 320 - mirrorDist.value)
const mirrorImgX = computed(() => 320 + mirrorDist.value)
const refractGeom = computed(() => {
  const n = refractMedium.value === 'water' ? 1.33 : 1.5
  const a = rad(refractInc.value)
  const r = Math.asin(Math.sin(a) / n)
  const L = 120
  return {
    inX: 320 - Math.sin(a) * L,
    inY: 140 - Math.cos(a) * L,
    outX: 320 + Math.sin(r) * L,
    outY: 140 + Math.cos(r) * L,
    rDeg: deg(r)
  }
})
const bothGeom = computed(() => {
  const a = rad(bothInc.value)
  const r = Math.asin(Math.sin(a) / 1.33)
  const L = 115
  return {
    inX: 320 - Math.sin(a) * L,
    inY: 140 - Math.cos(a) * L,
    refX: 320 + Math.sin(a) * L,
    refY: 140 - Math.cos(a) * L,
    outX: 320 + Math.sin(r) * L,
    outY: 140 + Math.cos(r) * L,
    rDeg: deg(r)
  }
})

/* ---------- 第五章：透镜 ---------- */
function imaging(u: number, f: number) {
  if (Math.abs(u - f) < 0.25) return { none: true, v: Infinity, real: false, mag: 0, nature: 'u = f，不成像' }
  const v = (u * f) / (u - f)
  const real = v > 0
  const mag = Math.abs(v / u)
  const nature = real
    ? mag > 1.02
      ? '倒立、放大的实像'
      : mag < 0.98
        ? '倒立、缩小的实像'
        : '倒立、等大的实像'
    : '正立、放大的虚像'
  return { none: false, v, real, mag, nature }
}
const lensUShown = computed(() =>
  playing.value && tab.value === 1 ? 5 + 55 * pingPong(progress.value) : lensU.value
)
const img = computed(() => imaging(lensUShown.value, lensF.value))
const expImg = computed(() => imaging(lensExpU.value, lensF.value))
const lensScale = 4.1
const lensObjX = computed(() => 320 - lensUShown.value * lensScale)
const lensImgX = computed(() => {
  if (img.value.none) return 320
  return img.value.v > 0 ? 320 + Math.min(img.value.v, 66) * lensScale : 320 - Math.min(Math.abs(img.value.v), 66) * lensScale
})
const lensIH = computed(() => (img.value.none ? 0 : Math.min(90, 36 * img.value.mag)))
const eyeFocusX = computed(() => {
  if (eyeType.value === 'normal') return 468
  if (eyeType.value === 'myopia') return eyeCorrected.value ? 468 : 415
  return eyeCorrected.value ? 468 : 516
})

/* ---------- 第六章：密度 ---------- */
const balanceRho = computed(() => balanceM.value / balanceV.value)
const liqRho = computed(() => (liqM1.value - liqM2.value) / liqV.value)
const liqErrRho = computed(() => (liqM1.value - liqM2.value) / Math.max(5, liqV.value - 5))
const graphRho = computed(() => ({ aluminum: 2.7, iron: 7.9, water: 1.0, ice: 0.9 }[graphMat.value]))
const graphM = computed(() => graphRho.value * graphV.value)
const gx = (v: number) => 90 + (v / 100) * 470
const gy = (m: number) => 188 - (m / 800) * 145
const ballSolidV = computed(() => ballM.value / 7.9)
const ballHollowV = computed(() => ballV.value - ballSolidV.value)

/* ---------- 读数与提示 ---------- */
const readout = computed(() => {
  if (topic.value === 'p8-motion-topic') {
    if (tab.value === 0) return `相邻像时间间隔 ${motionInterval.value} s，AB 段 15 cm：v = 0.15 ÷ ${motionInterval.value} = ${round(strobeV.value, 2)} m/s`
    if (tab.value === 1) return `t = ${round(motionTShown.value, 1)} s：甲 ${round(motionPosA.value, 1)} m，乙 ${round(motionPosB.value, 1)} m；图线为过原点倾斜直线，均为匀速直线运动`
    if (tab.value === 2) return `回声时间 t = ${echoTime.value} s：s = vt/2 = 340 × ${echoTime.value} ÷ 2 = ${round(echoS.value, 1)} m`
    return `真实时间 5 s，停表延迟 ${stopDelay.value} s：测量值 v′ = 0.9 ÷ ${round(measuredT.value, 1)} = ${round(measuredV.value, 3)} m/s（真实 ${round(trueV, 3)} m/s，测量值偏小）`
  }
  if (topic.value === 'p8-sound-topic') {
    if (tab.value === 0) return `频率 ${soundFreq.value} Hz 决定音调；振幅 ${round(soundAmp.value, 2)} 决定响度；波形越密音调越高，振幅越大响度越大`
    if (tab.value === 1) return `罩内空气 ${soundAir.value}%：${soundAir.value === 0 ? '真空不能传声，几乎听不到铃声' : soundAir.value < 50 ? '空气稀薄，铃声明显减弱' : '空气充足，铃声较响'}（实验 + 科学推理）`
    if (tab.value === 2) return `人离山崖 ${echoDist.value} m，回声时间 t = 2s/v = ${round(echoT.value, 2)} s；回声测距 s = vt/2`
    return `当前声级 ${noiseDb.value} dB；${noiseText.value}`
  }
  if (topic.value === 'p8-thermal-topic') {
    if (tab.value === 0) return `t = ${thermalTime.value} min，温度 ${round(meltTemp.value, 1)} ℃：${meltState.value}`
    if (tab.value === 1) return `t = ${boilTime.value} min，温度 ${round(boilTemp.value, 1)} ℃：${boiling.value ? '沸腾时，气泡上升变大，温度不变' : '沸腾前，气泡上升变小，吸热升温'}`
    if (tab.value === 2) return `体温计读数 ${thermoDeg.value.toFixed(1)} ℃：量程 35~42 ℃，分度值 0.1 ℃，有缩口，使用前要甩`
    return subHeat.value ? '加热：固态碘直接变成气态碘（升华，吸热）' : '冷却：气态碘直接变成固态碘（凝华，放热）'
  }
  if (topic.value === 'p8-optics-topic') {
    if (tab.value === 0) return `入射角 i = ${reflectInc.value}°，反射角 r = ${reflectInc.value}°：反射角等于入射角，反射光线与入射光线分居法线两侧`
    if (tab.value === 1) return `物距 u = ${mirrorDist.value} cm，像距 v = ${mirrorDist.value} cm：像与物关于镜面对称，等大、正立虚像`
    if (tab.value === 2) return `入射角 ${refractInc.value}°，折射角 ${round(refractGeom.value.rDeg, 1)}°：光从空气斜射入${refractMedium.value === 'water' ? '水' : '玻璃'}，折射角小于入射角`
    return `入射角 ${bothInc.value}°：反射角 ${bothInc.value}°，折射角 ${round(bothGeom.value.rDeg, 1)}°；反射与折射同时发生`
  }
  if (topic.value === 'p8-lens-topic') {
    if (tab.value === 0 || tab.value === 1) return `f = ${lensF.value} cm，u = ${round(lensUShown.value, 1)} cm：${img.value.none ? img.value.nature : `v = ${round(Math.abs(img.value.v), 1)} cm，${img.value.nature}`}`
    if (tab.value === 2) return lensExpU.value <= lensF.value ? `u = ${lensExpU.value} cm ≤ f：成虚像或不成像，光屏上承接不到` : `u = ${lensExpU.value} cm，光屏应放在像距 ${round(expImg.value.v, 1)} cm 处才能承接到清晰的像`
    return eyeType.value === 'normal'
      ? '正常眼：像成在视网膜上'
      : eyeType.value === 'myopia'
        ? eyeCorrected.value
          ? '近视眼戴凹透镜：光线先发散，像后移到视网膜上'
          : '近视眼：像成在视网膜前'
        : eyeCorrected.value
          ? '远视眼戴凸透镜：光线先会聚，像前移到视网膜上'
          : '远视眼：像成在视网膜后'
  }
  if (tab.value === 0) return `m = ${round(balanceM.value, 1)} g，V = ${balanceV.value} mL = ${balanceV.value} cm³：ρ = ${round(balanceRho.value, 2)} g/cm³`
  if (tab.value === 1) {
    return liqMethod.value === 'remaining'
      ? `剩余法：ρ = (${liqM1.value} − ${liqM2.value}) ÷ ${liqV.value} = ${round(liqRho.value, 2)} g/cm³`
      : `误差操作：残留使 V 偏小，测得 ρ ≈ ${round(liqErrRho.value, 2)} g/cm³，比真实值 ${round(liqRho.value, 2)} g/cm³ 偏大`
  }
  if (tab.value === 2) return `m-V 图线斜率表示密度：${graphMat.value === 'aluminum' ? '铝' : graphMat.value === 'iron' ? '铁' : graphMat.value === 'water' ? '水' : '冰'} ρ = ${graphRho.value} g/cm³；V = ${graphV.value} cm³ 时 m = ${round(graphM.value, 1)} g`
  return `铁球质量 ${ballM.value} g，实心体积 V铁 = m/ρ = ${round(ballSolidV.value, 1)} cm³；球体积 ${ballV.value} cm³：${ballHollowV.value > 0.5 ? `空心部分约 ${round(ballHollowV.value, 1)} cm³` : '可视为实心（或数据有误）'}`
})
</script>

<template>
  <div class="p8-topic-figure">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8t-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8t-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8t-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
      </defs>
    </svg>

    <!-- ================= 第一章 机械运动 ================= -->
    <template v-if="topic === 'p8-motion-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="频闪照片">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="70" y1="194" x2="580" y2="66" class="lab-axis" stroke-width="3" />
          <circle cx="150" cy="160" r="9" class="lab-blue-fill" />
          <circle cx="240" cy="142" r="9" class="lab-blue-fill" />
          <circle cx="370" cy="116" r="9" class="lab-blue-fill" />
          <circle cx="540" cy="82" r="9" class="lab-blue-fill" />
          <text x="150" y="186" text-anchor="middle" font-size="12" class="lab-blue">A</text>
          <text x="240" y="168" text-anchor="middle" font-size="12" class="lab-blue">B</text>
          <line x1="150" y1="54" x2="240" y2="54" class="lab-amber-stroke" marker-end="url(#p8t-amber)" />
          <text x="195" y="42" text-anchor="middle" font-size="12" class="lab-amber">AB = 15 cm</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">相邻像时间间隔越短，测得 AB 段平均速度越大；后段间距更大 → 加速</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="s-t图像">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="90" y1="186" x2="570" y2="186" class="lab-axis" stroke-width="2" />
          <line x1="90" y1="186" x2="90" y2="34" class="lab-axis" stroke-width="2" />
          <text x="556" y="210" font-size="11" class="lab-muted">t/s</text>
          <text x="62" y="40" font-size="11" class="lab-muted">s/m</text>
          <text x="504" y="208" font-size="10" class="lab-muted">6</text>
          <text x="62" y="46" font-size="10" class="lab-muted">12</text>
          <line x1="90" y1="186" x2="510" y2="38" class="lab-blue-stroke" stroke-width="3" />
          <line x1="90" y1="186" x2="510" y2="112" class="lab-amber-stroke" stroke-width="3" />
          <text x="520" y="42" font-size="12" class="lab-blue">甲 v=2 m/s</text>
          <text x="520" y="114" font-size="12" class="lab-amber">乙 v=1 m/s</text>
          <circle :cx="90 + (motionTShown / 6) * 420" :cy="186 - (motionPosA / 12) * 148" r="7" class="lab-blue-fill" />
          <circle :cx="90 + (motionTShown / 6) * 420" :cy="186 - (motionPosB / 12) * 148" r="7" class="lab-amber-fill" />
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">s-t 图线倾斜直线表示匀速，越陡速度越大；交点表示相遇</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="回声测距">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="50" y1="176" x2="590" y2="176" class="lab-axis" stroke-width="3" />
          <circle cx="120" cy="160" r="13" class="lab-blue-fill" />
          <text x="120" y="202" text-anchor="middle" font-size="12" class="lab-blue">发声</text>
          <path d="M520,188 L545,72 L580,188 Z" class="lab-green-fill" opacity="0.7" />
          <text x="548" y="202" text-anchor="middle" font-size="12" class="lab-green">山崖</text>
          <line x1="140" y1="126" x2="522" y2="126" class="lab-amber-stroke" marker-end="url(#p8t-amber)" />
          <line x1="522" y1="106" x2="140" y2="106" class="lab-green-stroke" marker-end="url(#p8t-green)" />
          <text x="330" y="90" text-anchor="middle" font-size="12" class="lab-amber">去程 s</text>
          <text x="330" y="150" text-anchor="middle" font-size="12" class="lab-green">回程 s</text>
          <text x="330" y="216" text-anchor="middle" font-size="13" class="lab-text">2s = vt = 340 × {{ echoTime }} = {{ round(340 * echoTime, 1) }} m → s = {{ round(echoS, 1) }} m</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="平均速度误差">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="70" y="52" width="500" height="44" rx="10" class="lab-panel-fill" stroke-width="2" />
          <text x="320" y="80" text-anchor="middle" font-size="13" class="lab-amber">真实：s = 0.9 m，t = 5 s，v = 0.18 m/s</text>
          <rect x="70" y="112" width="500" height="44" rx="10" class="lab-panel-fill" stroke-width="2" />
          <text x="320" y="140" text-anchor="middle" font-size="13" class="lab-red">测量：t′ = 5 + {{ stopDelay }} = {{ round(measuredT, 1) }} s，v′ = {{ round(measuredV, 3) }} m/s</text>
          <text x="320" y="190" text-anchor="middle" font-size="12" class="lab-text">停表偏晚 → 时间偏大 → 平均速度偏小；误差只能减小不能消除</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-muted">多次测量求平均值、选用精密计时仪器可减小误差</text>
        </svg>
      </div>
      <div class="sliders">
        <label v-if="tab === 0">曝光时间间隔（s）<input v-model.number="motionInterval" type="range" min="0.05" max="0.2" step="0.01" /></label>
        <label v-else-if="tab === 1">时刻 t（s）<input v-model.number="motionT" type="range" min="0" max="6" step="0.1" /></label>
        <label v-else-if="tab === 2">听到回声总时间 t（s）<input v-model.number="echoTime" type="range" min="0.5" max="3" step="0.1" /></label>
        <label v-else>停表延迟（s）<input v-model.number="stopDelay" type="range" min="0" max="1" step="0.05" /></label>
      </div>
    </template>

    <!-- ================= 第二章 声现象 ================= -->
    <template v-else-if="topic === 'p8-sound-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="波形图">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="50" y1="112" x2="590" y2="112" class="lab-axis" stroke-dasharray="4 4" />
          <polyline :points="wavePath" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <text x="320" y="34" text-anchor="middle" font-size="13" class="lab-amber">示波器波形：频率决定音调，振幅决定响度，波形形状反映音色</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lab-text">f = {{ soundFreq }} Hz，A = {{ round(soundAmp, 2) }}</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="真空罩实验">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="150" y="180" width="340" height="24" rx="8" class="lab-panel-fill" stroke-width="2" />
          <path d="M190,180 Q190,58 320,58 Q450,58 450,180" fill="none" class="lab-blue-stroke" stroke-width="5" />
          <circle cx="320" cy="120" r="26" class="lab-amber-fill" opacity="0.8" />
          <text x="320" y="125" text-anchor="middle" font-size="12" fill="#0b1220">铃</text>
          <g :opacity="soundAir / 100">
            <path d="M240,120 Q216,86 240,58" fill="none" class="lab-green-stroke" stroke-width="3" />
            <path d="M212,120 Q184,80 212,40" fill="none" class="lab-green-stroke" stroke-width="3" />
            <path d="M400,120 Q424,86 400,58" fill="none" class="lab-green-stroke" stroke-width="3" />
            <path d="M428,120 Q456,80 428,40" fill="none" class="lab-green-stroke" stroke-width="3" />
          </g>
          <text x="520" y="110" font-size="12" class="lab-muted">空气 {{ soundAir }}%</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">抽出空气 → 声音逐渐减弱 → 推理：真空不能传声（理想实验）</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="回声测距">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="50" y1="176" x2="590" y2="176" class="lab-axis" stroke-width="3" />
          <circle cx="120" cy="160" r="13" class="lab-blue-fill" />
          <text x="120" y="202" text-anchor="middle" font-size="12" class="lab-blue">人</text>
          <path d="M520,188 L545,72 L580,188 Z" class="lab-green-fill" opacity="0.7" />
          <text x="548" y="202" text-anchor="middle" font-size="12" class="lab-green">山崖</text>
          <line x1="140" y1="126" x2="522" y2="126" class="lab-amber-stroke" marker-end="url(#p8t-amber)" />
          <text x="330" y="100" text-anchor="middle" font-size="12" class="lab-amber">s = {{ echoDist }} m</text>
          <text x="330" y="216" text-anchor="middle" font-size="13" class="lab-text">听到回声需 t = 2s/v = {{ round(echoT, 2) }} s；t ≥ 0.1 s 才能区分回声</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="噪声控制">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="70" y="64" width="430" height="34" rx="10" class="lab-panel-fill" stroke-width="2" />
          <rect x="74" y="68" :width="Math.min(422, (noiseDb / 120) * 422)" height="26" rx="8" :class="noiseDb > 90 ? 'lab-red-fill' : noiseDb > 70 ? 'lab-amber-fill' : 'lab-green-fill'" />
          <text x="285" y="128" text-anchor="middle" font-size="13" class="lab-text">声级 {{ noiseDb }} dB</text>
          <text x="320" y="168" text-anchor="middle" font-size="12" class="lab-amber">{{ noiseText }}</text>
          <text x="320" y="202" text-anchor="middle" font-size="12" class="lab-muted">0 dB 刚刚能听到；30~40 dB 安静；70 dB 干扰；90 dB 以上损伤听力</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>频率 f（Hz）<input v-model.number="soundFreq" type="range" min="120" max="1000" step="10" /></label>
          <label>振幅 A<input v-model.number="soundAmp" type="range" min="0.15" max="1" step="0.01" /></label>
        </template>
        <label v-else-if="tab === 1">罩内空气（%）<input v-model.number="soundAir" type="range" min="0" max="100" step="1" /></label>
        <label v-else-if="tab === 2">离山崖距离 s（m）<input v-model.number="echoDist" type="range" min="20" max="500" step="5" /></label>
        <template v-else>
          <label>声级（dB）<input v-model.number="noiseDb" type="range" min="20" max="120" step="1" /></label>
          <div class="picks">
            <button type="button" :class="{ on: noisePath === 'source' }" @click="noisePath = 'source'">声源处</button>
            <button type="button" :class="{ on: noisePath === 'path' }" @click="noisePath = 'path'">传播过程中</button>
            <button type="button" :class="{ on: noisePath === 'ear' }" @click="noisePath = 'ear'">人耳处</button>
          </div>
        </template>
      </div>
    </template>

    <!-- ================= 第三章 物态变化 ================= -->
    <template v-else-if="topic === 'p8-thermal-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="熔化图像">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="80" y1="196" x2="570" y2="196" class="lab-axis" stroke-width="2" />
          <line x1="80" y1="196" x2="80" y2="36" class="lab-axis" stroke-width="2" />
          <text x="552" y="220" font-size="11" class="lab-muted">t/min</text>
          <text x="44" y="42" font-size="11" class="lab-muted">T/℃</text>
          <line x1="80" y1="144" x2="570" y2="144" class="lab-muted" stroke-dasharray="4 4" />
          <text x="44" y="148" font-size="10" class="lab-muted">48</text>
          <polyline :points="meltCurve" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <circle :cx="90 + (thermalTime / 12) * 440" :cy="190 - ((meltTemp - 20) / 90) * 150" r="7" class="lab-amber-fill" />
          <text x="430" y="60" font-size="12" class="lab-amber">{{ thermalKind === 'crystal' ? '晶体（海波）：有固定熔点' : '非晶体（石蜡）：无固定熔点' }}</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">晶体熔化：达到熔点 + 继续吸热，温度不变，固液共存</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="水沸腾图像">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="230" y="92" width="140" height="104" rx="8" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="234" y="134" width="132" height="58" rx="5" class="lab-blue-fill" opacity="0.28" />
          <circle v-for="(b, i) in bubbles" :key="i" :cx="b.cx" :cy="b.cy" :r="b.r" class="lab-amber-fill" :opacity="b.opacity" />
          <text x="420" y="74" font-size="12" :class="boiling ? 'lab-amber' : 'lab-muted'">{{ boiling ? '沸腾时：气泡上升变大' : '沸腾前：气泡上升变小' }}</text>
          <text x="420" y="106" font-size="13" class="lab-text">温度 {{ round(boilTemp, 1) }} ℃</text>
          <text x="420" y="138" font-size="12" class="lab-muted">{{ boiling ? '继续吸热，温度不变' : '吸热升温，未达沸点' }}</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">沸腾条件：达到沸点 + 继续吸热；沸点随气压升高而升高</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="体温计读数">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="270" y="30" width="34" height="140" rx="17" class="lab-panel-fill" stroke-width="3" />
          <circle cx="287" cy="190" r="20" class="lab-panel-fill" stroke-width="3" />
          <rect x="278" :y="thermoTop" width="18" :height="182 - thermoTop" rx="9" class="lab-red-fill" />
          <circle cx="287" cy="192" r="14" class="lab-red-fill" />
          <g class="lab-muted" font-size="11">
            <text v-for="v in [35, 36, 37, 38, 39, 40, 41, 42]" :key="v" x="322" :y="190 - ((v + 10) / 50) * 120 + 4">{{ v }}</text>
          </g>
          <text x="480" y="104" text-anchor="middle" font-size="28" class="lab-red">{{ thermoDeg.toFixed(1) }} ℃</text>
          <text x="480" y="140" text-anchor="middle" font-size="12" class="lab-muted">体温计：35~42 ℃，分度值 0.1 ℃</text>
          <text x="480" y="168" text-anchor="middle" font-size="12" class="lab-text">玻璃泡上方有缩口，可离开人体读数，用前要甩</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lab-muted">实验温度计读数时玻璃泡不能离开液体，视线与液柱上表面相平</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="碘升华凝华">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <path d="M220,44 Q220,28 236,28 L404,28 Q420,28 420,44 L420,178 Q420,196 402,196 L238,196 Q220,196 220,178 Z" fill="none" class="lab-blue-stroke" stroke-width="4" />
          <rect x="232" y="44" width="176" height="140" rx="10" class="lab-panel-fill" />
          <rect x="238" y="176" width="164" height="28" rx="6" class="lab-purple-fill" :opacity="subHeat ? 0.25 : 0.85" />
          <circle v-for="i in 9" :key="i" :cx="260 + (i % 3) * 52" :cy="74 + Math.floor((i - 1) / 3) * 28" :r="5" class="lab-purple-fill" :opacity="subHeat ? 0.85 : 0.15" />
          <text x="500" y="100" text-anchor="middle" font-size="13" class="lab-text">{{ subHeat ? '加热：升华吸热' : '冷却：凝华放热' }}</text>
          <text x="500" y="132" text-anchor="middle" font-size="12" class="lab-muted">固态碘 ⇄ 气态碘</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">升华吸热（干冰、樟脑丸、灯丝变细）；凝华放热（霜、雾凇、灯泡变黑）</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>加热时间（min）<input v-model.number="thermalTime" type="range" min="0" max="12" step="0.1" /></label>
          <div class="picks">
            <button type="button" :class="{ on: thermalKind === 'crystal' }" @click="thermalKind = 'crystal'">晶体</button>
            <button type="button" :class="{ on: thermalKind === 'noncrystal' }" @click="thermalKind = 'noncrystal'">非晶体</button>
          </div>
        </template>
        <label v-else-if="tab === 1">加热时间（min）<input v-model.number="boilTime" type="range" min="0" max="10" step="0.1" /></label>
        <label v-else-if="tab === 2">体温计读数（℃）<input v-model.number="thermoDeg" type="range" min="35" max="42" step="0.1" /></label>
        <div v-else class="picks">
          <button type="button" :class="{ on: subHeat }" @click="subHeat = true">加热（升华）</button>
          <button type="button" :class="{ on: !subHeat }" @click="subHeat = false">冷却（凝华）</button>
        </div>
      </div>
    </template>

    <!-- ================= 第四章 光现象 ================= -->
    <template v-else-if="topic === 'p8-optics-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="光的反射">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="70" y1="150" x2="570" y2="150" class="lab-axis" stroke-width="4" />
          <line x1="320" y1="150" x2="320" y2="26" class="lab-muted" stroke-dasharray="6 4" />
          <line :x1="reflectGeom.inX" :y1="reflectGeom.inY" x2="320" y2="150" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8t-amber)" />
          <line x1="320" y1="150" :x2="reflectGeom.outX" :y2="reflectGeom.outY" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8t-blue)" />
          <text x="236" y="128" font-size="12" class="lab-amber">i = {{ reflectInc }}°</text>
          <text x="344" y="128" font-size="12" class="lab-blue">r = {{ reflectInc }}°</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lab-text">反射定律：三线共面、法线两侧、反射角等于入射角</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="平面镜成像">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="313" y="34" width="14" height="164" rx="4" class="lab-muted-fill" />
          <line x1="60" y1="176" x2="580" y2="176" class="lab-axis" stroke-width="2" />
          <line :x1="mirrorObjX" y1="176" :x2="mirrorObjX" y2="108" class="lab-amber-stroke" stroke-width="5" marker-end="url(#p8t-amber)" />
          <line :x1="mirrorImgX" y1="176" :x2="mirrorImgX" y2="108" class="lab-blue-stroke" stroke-width="4" stroke-dasharray="6 4" />
          <text :x="mirrorObjX" y="202" text-anchor="middle" font-size="12" class="lab-amber">物</text>
          <text :x="mirrorImgX" y="202" text-anchor="middle" font-size="12" class="lab-blue">虚像</text>
          <line :x1="mirrorObjX" y1="108" :x2="mirrorImgX" y2="108" class="lab-green-stroke" stroke-dasharray="4 4" />
          <text x="320" y="62" text-anchor="middle" font-size="12" class="lab-green">u = v = {{ mirrorDist }} cm</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">像与物关于镜面对称：等大、等距、垂直、正立虚像</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="光的折射">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="0" y="140" width="640" height="90" class="lab-blue-fill" opacity="0.22" />
          <line x1="50" y1="140" x2="590" y2="140" class="lab-axis" stroke-width="3" />
          <line x1="320" y1="140" x2="320" y2="26" class="lab-muted" stroke-dasharray="6 4" />
          <line x1="320" y1="140" x2="320" y2="216" class="lab-muted" stroke-dasharray="6 4" />
          <line :x1="refractGeom.inX" :y1="refractGeom.inY" x2="320" y2="140" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8t-amber)" />
          <line x1="320" y1="140" :x2="refractGeom.outX" :y2="refractGeom.outY" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8t-blue)" />
          <text x="242" y="128" font-size="12" class="lab-amber">i = {{ refractInc }}°</text>
          <text x="340" y="170" font-size="12" class="lab-blue">r = {{ round(refractGeom.rDeg, 1) }}°</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">空气 → {{ refractMedium === 'water' ? '水' : '玻璃' }}：折射角小于入射角，折射光线靠近法线</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="反射与折射">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="0" y="140" width="640" height="90" class="lab-blue-fill" opacity="0.22" />
          <line x1="50" y1="140" x2="590" y2="140" class="lab-axis" stroke-width="3" />
          <line x1="320" y1="140" x2="320" y2="26" class="lab-muted" stroke-dasharray="6 4" />
          <line :x1="bothGeom.inX" :y1="bothGeom.inY" x2="320" y2="140" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8t-amber)" />
          <line x1="320" y1="140" :x2="bothGeom.refX" :y2="bothGeom.refY" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8t-green)" />
          <line x1="320" y1="140" :x2="bothGeom.outX" :y2="bothGeom.outY" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8t-blue)" />
          <text x="244" y="130" font-size="12" class="lab-amber">i = {{ bothInc }}°</text>
          <text x="344" y="130" font-size="12" class="lab-green">r = {{ bothInc }}°</text>
          <text x="338" y="174" font-size="12" class="lab-blue">r折 = {{ round(bothGeom.rDeg, 1) }}°</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">反射与折射同时发生：反射角等于入射角，折射角小于入射角</text>
        </svg>
      </div>
      <div class="sliders">
        <label v-if="tab === 0">入射角（°）<input v-model.number="reflectInc" type="range" min="5" max="75" step="5" /></label>
        <label v-else-if="tab === 1">物到镜面距离（cm）<input v-model.number="mirrorDist" type="range" min="30" max="150" step="5" /></label>
        <template v-else-if="tab === 2">
          <label>入射角（°）<input v-model.number="refractInc" type="range" min="0" max="70" step="5" /></label>
          <div class="picks">
            <button type="button" :class="{ on: refractMedium === 'water' }" @click="refractMedium = 'water'">空气→水</button>
            <button type="button" :class="{ on: refractMedium === 'glass' }" @click="refractMedium = 'glass'">空气→玻璃</button>
          </div>
        </template>
        <label v-else>入射角（°）<input v-model.number="bothInc" type="range" min="5" max="70" step="5" /></label>
      </div>
    </template>

    <!-- ================= 第五章 透镜及其应用 ================= -->
    <template v-else-if="topic === 'p8-lens-topic'">
      <div v-if="tab === 0 || tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="凸透镜成像">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="40" y1="126" x2="600" y2="126" class="lab-muted" stroke-dasharray="5 4" />
          <line x1="320" y1="38" x2="320" y2="196" class="lab-green-stroke" stroke-width="4" />
          <circle :cx="320 - lensF * lensScale" cy="126" r="4" class="lab-amber-fill" />
          <circle :cx="320 + lensF * lensScale" cy="126" r="4" class="lab-amber-fill" />
          <text :x="320 - lensF * lensScale" y="146" text-anchor="middle" font-size="10" class="lab-amber">F</text>
          <text :x="320 + lensF * lensScale" y="146" text-anchor="middle" font-size="10" class="lab-amber">F′</text>
          <line :x1="lensObjX" y1="126" :x2="lensObjX" y2="88" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8t-amber)" />
          <text :x="lensObjX" y="210" text-anchor="middle" font-size="11" class="lab-amber">物体 u={{ round(lensUShown, 1) }} cm</text>
          <template v-if="!img.none">
            <line :x1="lensImgX" y1="126" :x2="lensImgX" :y2="img.real ? 126 + lensIH : 126 - lensIH" :class="img.real ? 'lab-blue-stroke' : 'lab-purple-stroke'" stroke-width="4" :stroke-dasharray="img.real ? undefined : '6 4'" />
            <text :x="lensImgX" y="48" text-anchor="middle" font-size="11" :class="img.real ? 'lab-blue' : 'lab-purple'">{{ img.nature }}</text>
          </template>
          <text v-else x="450" y="72" font-size="12" class="lab-red">u = f，不成像</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lab-muted">一倍焦距分虚实，二倍焦距分大小；成实像时物近像远像变大</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="成像实验">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="40" y1="126" x2="600" y2="126" class="lab-muted" stroke-dasharray="5 4" />
          <line :x1="Math.max(40, 320 - lensExpU * lensScale)" y1="126" :x2="Math.max(40, 320 - lensExpU * lensScale)" y2="94" class="lab-amber-stroke" stroke-width="4" />
          <text :x="Math.max(60, 320 - lensExpU * lensScale)" y="212" text-anchor="middle" font-size="11" class="lab-amber">蜡烛 u={{ lensExpU }} cm</text>
          <line x1="320" y1="40" x2="320" y2="196" class="lab-green-stroke" stroke-width="4" />
          <text x="320" y="34" text-anchor="middle" font-size="11" class="lab-green">凸透镜 f={{ lensF }} cm</text>
          <line x1="510" y1="58" x2="510" y2="190" class="lab-panel-stroke" stroke-width="4" />
          <text x="510" y="214" text-anchor="middle" font-size="11" class="lab-muted">光屏</text>
          <template v-if="!expImg.none && expImg.real">
            <line :x1="Math.min(600, 320 + expImg.v * lensScale)" y1="126" :x2="Math.min(600, 320 + expImg.v * lensScale)" :y2="126 + Math.min(80, 32 * expImg.mag)" class="lab-blue-stroke" stroke-width="3" />
          </template>
          <text x="180" y="54" font-size="12" :class="lensExpU <= lensF ? 'lab-red' : 'lab-green'">{{ lensExpU <= lensF ? 'u ≤ f：光屏上承接不到像' : `像距 v ≈ ${round(expImg.v, 1)} cm，光屏放在此处像最清晰` }}</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lab-muted">三心大致等高；u = f 不成像；u &lt; f 成虚像，光屏承接不到</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="眼睛与眼镜">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <path d="M120,116 Q280,38 470,116 Q280,194 120,116 Z" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <path d="M470,116 Q440,58 470,58 Q500,58 470,116 Q440,174 470,174 Q500,174 470,116" fill="none" class="lab-red-stroke" stroke-width="4" />
          <ellipse cx="248" cy="116" rx="16" ry="38" class="lab-green-fill" opacity="0.55" />
          <g v-if="eyeType !== 'normal' && eyeCorrected">
            <ellipse cx="168" cy="116" rx="11" ry="34" fill="none" class="lab-amber-stroke" stroke-width="4" />
            <text x="168" y="166" text-anchor="middle" font-size="11" class="lab-amber">{{ eyeType === 'myopia' ? '凹透镜' : '凸透镜' }}</text>
          </g>
          <line x1="60" y1="72" x2="248" y2="112" class="lab-amber-stroke" stroke-width="2" />
          <line x1="60" y1="160" x2="248" y2="120" class="lab-amber-stroke" stroke-width="2" />
          <line x1="248" y1="112" x2="eyeFocusX" y2="116" class="lab-amber-stroke" stroke-width="2" />
          <line x1="248" y1="120" x2="eyeFocusX" y2="116" class="lab-amber-stroke" stroke-width="2" />
          <circle :cx="eyeFocusX" cy="116" r="5" class="lab-red-fill" />
          <text x="320" y="34" text-anchor="middle" font-size="13" class="lab-amber">{{ eyeType === 'normal' ? '正常眼' : eyeType === 'myopia' ? '近视眼' : '远视眼' }}</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lab-text">近视像在视网膜前，凹透镜矫正；远视像在视网膜后，凸透镜矫正</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0 || tab === 1">
          <label>焦距 f（cm）<input v-model.number="lensF" type="range" min="5" max="18" step="1" /></label>
          <label>物距 u（cm）<input v-model.number="lensU" type="range" min="5" max="60" step="1" /></label>
        </template>
        <label v-else-if="tab === 2">物距 u（cm）<input v-model.number="lensExpU" type="range" min="5" max="60" step="1" /></label>
        <div v-else class="picks">
          <button type="button" :class="{ on: eyeType === 'normal' }" @click="eyeType = 'normal'">正常眼</button>
          <button type="button" :class="{ on: eyeType === 'myopia' }" @click="eyeType = 'myopia'">近视眼</button>
          <button type="button" :class="{ on: eyeType === 'hyperopia' }" @click="eyeType = 'hyperopia'">远视眼</button>
          <button type="button" :class="{ on: eyeCorrected }" @click="eyeCorrected = !eyeCorrected">{{ eyeCorrected ? '戴眼镜' : '不戴眼镜' }}</button>
        </div>
      </div>
    </template>

    <!-- ================= 第六章 质量与密度 ================= -->
    <template v-else>
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="天平与量筒读数">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="60" y1="150" x2="290" y2="150" class="lab-axis" stroke-width="4" />
          <rect x="160" y="90" width="34" height="60" rx="6" class="lab-green-fill" opacity="0.55" />
          <text x="177" y="178" text-anchor="middle" font-size="12" class="lab-green">物体 m = {{ balanceM }} g</text>
          <text x="177" y="44" text-anchor="middle" font-size="12" class="lab-green">天平测质量</text>
          <path d="M380,54 L440,54 L440,192 L380,192 Z" fill="none" class="lab-amber-stroke" stroke-width="3" />
          <rect x="385" :y="192 - (balanceV / 150) * 110" width="50" :height="(balanceV / 150) * 110" rx="3" class="lab-amber-fill" opacity="0.45" />
          <text x="410" y="216" text-anchor="middle" font-size="12" class="lab-amber">量筒 V = {{ balanceV }} mL</text>
          <text x="540" y="104" text-anchor="middle" font-size="14" class="lab-blue">ρ = m/V</text>
          <text x="540" y="136" text-anchor="middle" font-size="14" class="lab-amber">= {{ round(balanceRho, 2) }} g/cm³</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lab-muted">1 mL = 1 cm³；读数时视线与凹液面最低处相平</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="液体密度误差">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <path d="M100,62 L200,62 L188,186 L112,186 Z" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="122" y="114" width="58" height="68" rx="4" class="lab-blue-fill" opacity="0.32" />
          <text x="150" y="210" text-anchor="middle" font-size="12" class="lab-blue">总质量 m₁ = {{ liqM1 }} g</text>
          <path d="M300,48 L360,48 L360,190 L300,190 Z" fill="none" class="lab-amber-stroke" stroke-width="3" />
          <rect x="305" :y="190 - (liqV / 150) * 112" width="50" :height="(liqV / 150) * 112" rx="3" class="lab-amber-fill" opacity="0.45" />
          <text x="330" y="212" text-anchor="middle" font-size="12" class="lab-amber">量筒 V = {{ liqV }} mL</text>
          <path d="M460,62 L560,62 L548,186 L472,186 Z" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="482" y="142" width="58" height="40" rx="4" class="lab-blue-fill" opacity="0.32" />
          <text x="510" y="210" text-anchor="middle" font-size="12" class="lab-blue">剩余 m₂ = {{ liqM2 }} g</text>
          <text x="320" y="34" text-anchor="middle" font-size="12" class="lab-amber">{{ liqMethod === 'remaining' ? '剩余法：ρ = (m₁−m₂)/V，准确' : '先测空烧杯再倒入量筒：残留使 V 偏小，ρ 偏大' }}</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="密度图像">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="90" y1="188" x2="570" y2="188" class="lab-axis" stroke-width="2" />
          <line x1="90" y1="188" x2="90" y2="36" class="lab-axis" stroke-width="2" />
          <text x="550" y="212" font-size="11" class="lab-muted">V/cm³</text>
          <text x="62" y="42" font-size="11" class="lab-muted">m/g</text>
          <text x="546" y="184" font-size="10" class="lab-muted">100</text>
          <text x="58" y="46" font-size="10" class="lab-muted">800</text>
          <polyline :points="`${gx(0)},${gy(0)} ${gx(100)},${gy(graphRho * 100)}`" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <circle :cx="gx(graphV)" :cy="gy(graphM)" r="7" class="lab-amber-fill" />
          <text x="450" y="58" font-size="13" class="lab-amber">{{ graphMat === 'aluminum' ? '铝' : graphMat === 'iron' ? '铁' : graphMat === 'water' ? '水' : '冰' }} ρ = {{ graphRho }} g/cm³</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lab-text">同种物质 m 与 V 成正比，图线过原点，斜率越大密度越大</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="空心球判断">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <circle cx="220" cy="116" r="72" fill="none" class="lab-blue-stroke" stroke-width="5" />
          <circle cx="220" cy="116" :r="Math.max(12, 72 * Math.cbrt(Math.min(1, ballSolidV / ballV)))" class="lab-amber-fill" opacity="0.65" />
          <text x="220" y="212" text-anchor="middle" font-size="12" class="lab-blue">铁球：m = {{ ballM }} g，V球 = {{ ballV }} cm³</text>
          <text x="460" y="82" text-anchor="middle" font-size="13" class="lab-amber">V铁 = m/ρ铁 = {{ round(ballSolidV, 1) }} cm³</text>
          <text x="460" y="114" text-anchor="middle" font-size="13" :class="ballHollowV > 0.5 ? 'lab-green' : 'lab-red'">{{ ballHollowV > 0.5 ? `空心部分 ≈ ${round(ballHollowV, 1)} cm³` : '实心（或数据不合理）' }}</text>
          <text x="460" y="146" text-anchor="middle" font-size="12" class="lab-muted">比较 V球 与 V铁：V球 &gt; V铁 → 空心</text>
          <text x="460" y="176" text-anchor="middle" font-size="12" class="lab-muted">ρ铁 = 7.9 g/cm³</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>质量 m（g）<input v-model.number="balanceM" type="range" min="20" max="400" step="1" /></label>
          <label>体积 V（mL）<input v-model.number="balanceV" type="range" min="10" max="150" step="5" /></label>
        </template>
        <template v-else-if="tab === 1">
          <label>总质量 m₁（g）<input v-model.number="liqM1" type="range" min="110" max="300" step="5" /></label>
          <label>剩余质量 m₂（g）<input v-model.number="liqM2" type="range" min="30" max="100" step="5" /></label>
          <label>体积 V（mL）<input v-model.number="liqV" type="range" min="20" max="150" step="5" /></label>
          <div class="picks">
            <button type="button" :class="{ on: liqMethod === 'remaining' }" @click="liqMethod = 'remaining'">剩余法</button>
            <button type="button" :class="{ on: liqMethod === 'empty' }" @click="liqMethod = 'empty'">先测空烧杯</button>
          </div>
        </template>
        <template v-else-if="tab === 2">
          <label>体积 V（cm³）<input v-model.number="graphV" type="range" min="0" max="100" step="1" /></label>
          <div class="picks">
            <button type="button" :class="{ on: graphMat === 'aluminum' }" @click="graphMat = 'aluminum'">铝</button>
            <button type="button" :class="{ on: graphMat === 'iron' }" @click="graphMat = 'iron'">铁</button>
            <button type="button" :class="{ on: graphMat === 'water' }" @click="graphMat = 'water'">水</button>
            <button type="button" :class="{ on: graphMat === 'ice' }" @click="graphMat = 'ice'">冰</button>
          </div>
        </template>
        <template v-else>
          <label>球质量 m（g）<input v-model.number="ballM" type="range" min="40" max="300" step="2" /></label>
          <label>球体积 V（cm³）<input v-model.number="ballV" type="range" min="20" max="100" step="1" /></label>
        </template>
      </div>
    </template>

    <div class="readout"><span>{{ readout }}</span></div>
    <div class="topic-hint">当前步骤：{{ step + 1 }}　{{ playing ? `演示进度 ${Math.round(progress * 100)}%` : '可拖动滑块探索不同情况' }}</div>
  </div>
</template>
