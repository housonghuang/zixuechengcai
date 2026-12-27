<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const props = defineProps<{ initialMode?: string }>()

type Mode = 'curve' | 'compose' | 'experiment' | 'projectile' | 'incline'
const modes: { key: Mode; label: string }[] = [
  { key: 'curve', label: '曲线运动条件' },
  { key: 'compose', label: '小船渡河' },
  { key: 'experiment', label: '平抛实验描迹' },
  { key: 'projectile', label: '平抛运动规律' },
  { key: 'incline', label: '平抛与斜面' }
]
const mode = ref<Mode>(modes.some((m) => m.key === props.initialMode) ? (props.initialMode as Mode) : 'curve')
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
  if (mode.value === 'curve') return 3.6
  if (mode.value === 'compose') return 4.2
  if (mode.value === 'experiment') return 2.8
  if (mode.value === 'projectile') return Math.max(2, projT.value)
  return Math.max(1.6, incT.value)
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
watch(mode, () => resetAnim())
onBeforeUnmount(stopAnim)

/* ---------- 曲线运动 ---------- */
const curveAngle = ref(60)
const curveRad = computed(() => (curveAngle.value * Math.PI) / 180)
const curveBend = computed(() => Math.sin(curveRad.value))
const curveSpeedChange = computed(() => {
  const a = curveAngle.value
  if (a < 89) return { text: '夹角为锐角：速率增大', cls: 'p2-green' }
  if (a > 91) return { text: '夹角为钝角：速率减小', cls: 'p2-red' }
  return { text: '夹角为直角：速率不变', cls: 'p2-amber' }
})
const curveP0 = { x: 70, y: 140 }
const curveP1 = computed(() => ({ x: 320, y: 140 - 110 * curveBend.value }))
const curveP2 = computed(() => ({ x: 570, y: 140 + 90 * curveBend.value }))
const curvePathD = computed(
  () => `M ${curveP0.x} ${curveP0.y} Q ${curveP1.value.x} ${curveP1.value.y} ${curveP2.value.x} ${curveP2.value.y}`
)
function quadPoint(s: number) {
  const u = 1 - s
  return {
    x: u * u * curveP0.x + 2 * u * s * curveP1.value.x + s * s * curveP2.value.x,
    y: u * u * curveP0.y + 2 * u * s * curveP1.value.y + s * s * curveP2.value.y
  }
}
function quadTangent(s: number) {
  const dx = 2 * (1 - s) * (curveP1.value.x - curveP0.x) + 2 * s * (curveP2.value.x - curveP1.value.x)
  const dy = 2 * (1 - s) * (curveP1.value.y - curveP0.y) + 2 * s * (curveP2.value.y - curveP1.value.y)
  const len = Math.hypot(dx, dy) || 1
  return { x: dx / len, y: dy / len }
}
const curveS = computed(() => {
  const c = Math.cos(curveRad.value)
  if (c > 0.02) return Math.pow(progress.value, 1 + 0.6 * c)
  if (c < -0.02) return 1 - Math.pow(1 - progress.value, 1 + 0.6 * -c)
  return progress.value
})
const curveDot = computed(() => quadPoint(curveS.value))
const curveTan = computed(() => quadTangent(curveS.value))
const curveFVec = computed(() => {
  const t = curveTan.value
  const a = curveRad.value
  return {
    x: t.x * Math.cos(a) - t.y * Math.sin(a),
    y: t.x * Math.sin(a) + t.y * Math.cos(a)
  }
})
const curveVArrow = computed(() => ({
  x2: curveDot.value.x + curveTan.value.x * 66,
  y2: curveDot.value.y + curveTan.value.y * 66
}))
const curveFArrow = computed(() => ({
  x2: curveDot.value.x + curveFVec.value.x * 68,
  y2: curveDot.value.y + curveFVec.value.y * 68
}))

/* ---------- 小船渡河 ---------- */
const boatMode = ref<'time' | 'disp'>('time')
const boatV = ref(4)
const riverV = ref(3)
const riverD = 120
const boatTime = computed(() => riverD / boatV.value)
const boatCanCross = computed(() => boatV.value > riverV.value + 1e-9)
const boatEqual = computed(() => Math.abs(boatV.value - riverV.value) < 1e-9)
const boatMinDisp = computed(() => (boatCanCross.value ? riverD : (riverD * riverV.value) / boatV.value))
const boatMinDispTime = computed(() => {
  if (boatCanCross.value) return riverD / Math.sqrt(boatV.value ** 2 - riverV.value ** 2)
  if (boatEqual.value) return Number.POSITIVE_INFINITY
  return (riverD * riverV.value) / (boatV.value * Math.sqrt(riverV.value ** 2 - boatV.value ** 2))
})
const boatDrift = computed(() => riverV.value * boatTime.value)
const boatVec = computed(() => {
  const vb = boatV.value
  const vr = riverV.value
  if (boatMode.value === 'time') {
    return {
      time: riverD / vb,
      heading: { x: 0, y: vb },
      resultant: { x: vr, y: vb },
      drift: vr * (riverD / vb)
    }
  }
  if (boatEqual.value) {
    return {
      time: Number.POSITIVE_INFINITY,
      heading: { x: -vb, y: 0 },
      resultant: { x: 0, y: 0 },
      drift: 0
    }
  }
  if (vb > vr) {
    const vy = Math.sqrt(vb * vb - vr * vr)
    return {
      time: riverD / vy,
      heading: { x: -vr, y: vy },
      resultant: { x: 0, y: vy },
      drift: 0
    }
  }
  const hx = -(vb * vb) / vr
  const hy = Math.sqrt(Math.max(0, vb * vb - hx * hx))
  const rx = (vr * vr - vb * vb) / vr
  return {
    time: riverD / hy,
    heading: { x: hx, y: hy },
    resultant: { x: rx, y: hy },
    drift: rx * (riverD / hy)
  }
})
const BOAT_X = 150
const BOAT_BOTTOM = 184
const BOAT_TOP = 52
const boatScaleX = computed(() => Math.min(1, 380 / Math.max(1, Math.abs(boatVec.value.drift))))
const boatStart = { x: BOAT_X, y: BOAT_BOTTOM }
const boatEnd = computed(() => ({
  x: BOAT_X + boatVec.value.drift * boatScaleX.value,
  y: BOAT_TOP
}))
const boatNow = computed(() => {
  const p = boatEqual.value && boatMode.value === 'disp' ? 0 : progress.value
  return {
    x: boatStart.x + (boatEnd.value.x - boatStart.x) * p,
    y: boatStart.y + (boatEnd.value.y - boatStart.y) * p
  }
})
const boatVScale = 8
const boatHeadingArrow = computed(() => ({
  x2: boatNow.value.x + boatVec.value.heading.x * boatVScale,
  y2: boatNow.value.y - boatVec.value.heading.y * boatVScale
}))
const boatRiverArrow = computed(() => ({
  x2: boatNow.value.x + riverV.value * boatVScale,
  y2: boatNow.value.y
}))
const boatResultArrow = computed(() => ({
  x2: boatNow.value.x + boatVec.value.resultant.x * boatVScale,
  y2: boatNow.value.y - boatVec.value.resultant.y * boatVScale
}))
const boatCurTime = computed(() =>
  Number.isFinite(boatVec.value.time) ? boatVec.value.time * progress.value : 0
)

/* ---------- 平抛实验 ---------- */
const expV0 = ref(2)
const EXP_T = 0.5
const EXP_DT = 0.1
const expPoints = computed(() => {
  const pts: { t: number; x: number; y: number }[] = []
  for (let i = 0; i <= 5; i++) {
    const t = i * EXP_DT
    pts.push({ t, x: expV0.value * t, y: 0.5 * g * t * t })
  }
  return pts
})
const expScaleX = (x: number) => 90 + x * 200
const expScaleY = (y: number) => 45 + y * 110
const expCurT = computed(() => progress.value * EXP_T)
const expBall = computed(() => ({
  x: expScaleX(expV0.value * expCurT.value),
  y: expScaleY(0.5 * g * expCurT.value * expCurT.value)
}))
const expFullPath = computed(() =>
  expPoints.value.map((p) => `${expScaleX(p.x)},${expScaleY(p.y)}`).join(' ')
)
const expTrailPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 20; i++) {
    const t = (expCurT.value * i) / 20
    pts.push(`${expScaleX(expV0.value * t)},${expScaleY(0.5 * g * t * t)}`)
  }
  return pts.join(' ')
})
const expVisible = (t: number) => t <= expCurT.value + 1e-6

/* ---------- 平抛运动 ---------- */
const projV0 = ref(15)
const projH = ref(20)
const projT = computed(() => Math.sqrt((2 * projH.value) / g))
const projX = computed(() => projV0.value * projT.value)
const projVy = computed(() => g * projT.value)
const projVland = computed(() => Math.sqrt(projV0.value ** 2 + projVy.value ** 2))
const PROJ_X0 = 70
const PROJ_Y0 = 40
const PROJ_X1 = 550
const PROJ_Y1 = 170
const projScaleX = computed(() => (PROJ_X1 - PROJ_X0) / Math.max(1e-6, projX.value))
const projScaleY = computed(() => (PROJ_Y1 - PROJ_Y0) / Math.max(1e-6, projH.value))
const projScaleV = computed(() => Math.min(4, 45 / Math.max(projV0.value, projVy.value, 1)))
const projTcur = computed(() => progress.value * projT.value)
const projBall = computed(() => ({
  x: PROJ_X0 + projV0.value * projTcur.value * projScaleX.value,
  y: PROJ_Y0 + 0.5 * g * projTcur.value ** 2 * projScaleY.value
}))
const projPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = (projT.value * i) / 40
    pts.push(
      `${(PROJ_X0 + projV0.value * t * projScaleX.value).toFixed(1)},${(PROJ_Y0 + 0.5 * g * t * t * projScaleY.value).toFixed(1)}`
    )
  }
  return pts.join(' ')
})
const projStrobe = computed(() =>
  Array.from({ length: 5 }, (_, i) => {
    const t = (projT.value * (i + 1)) / 5
    return {
      x: PROJ_X0 + projV0.value * t * projScaleX.value,
      y: PROJ_Y0 + 0.5 * g * t * t * projScaleY.value
    }
  })
)
const projVelArrow = computed(() => ({
  vx: projV0.value * projScaleV.value,
  vy: g * projTcur.value * projScaleV.value
}))
const projCurVy = computed(() => g * projTcur.value)
const projCurV = computed(() => Math.sqrt(projV0.value ** 2 + projCurVy.value ** 2))
const projCurAngle = computed(() => (Math.atan2(projCurVy.value, projV0.value) * 180) / Math.PI)

/* ---------- 平抛与斜面 ---------- */
const incV0 = ref(8)
const incTheta = ref(37)
const incHit = ref<'land' | 'perp'>('land')
const incRad = computed(() => (incTheta.value * Math.PI) / 180)
const incT = computed(() =>
  incHit.value === 'land'
    ? (2 * incV0.value * Math.tan(incRad.value)) / g
    : incV0.value / (g * Math.tan(incRad.value))
)
const incL = computed(() => {
  const x = incV0.value * incT.value
  if (incHit.value === 'land') return x / Math.cos(incRad.value)
  const y = 0.5 * g * incT.value ** 2
  return Math.sqrt(x * x + y * y)
})
const incCurT = computed(() => progress.value * incT.value)
const incGeometry = computed(() => {
  const t = incT.value
  const xDisp = incV0.value * t
  const yDisp = 0.5 * g * t * t
  if (incHit.value === 'land') {
    const q = { x: 120, y: 55 }
    const s = Math.min(470 / Math.max(1e-6, xDisp), 120 / Math.max(1e-6, yDisp))
    const p = { x: q.x + xDisp * s, y: q.y + yDisp * s }
    return {
      kind: 'land' as const,
      q,
      p,
      s,
      slope: { x1: q.x, y1: q.y, x2: p.x, y2: p.y },
      polygon: `${q.x},${q.y} ${p.x},${p.y} ${p.x},195 ${q.x},195`,
      angleBase: q
    }
  }
  const p = { x: 430, y: 160 }
  const s = Math.min((p.x - 80) / Math.max(1e-6, xDisp), (p.y - 35) / Math.max(1e-6, yDisp))
  const q = { x: p.x - xDisp * s, y: p.y - yDisp * s }
  const tan = Math.tan(incRad.value)
  const baseX = p.x - (195 - p.y) / tan
  const endX = Math.min(600, baseX + (195 - 30) / tan)
  const endY = 195 - (endX - baseX) * tan
  return {
    kind: 'perp' as const,
    q,
    p,
    s,
    slope: { x1: baseX, y1: 195, x2: endX, y2: endY },
    polygon: `${baseX},195 ${endX},${endY} ${endX},195`,
    angleBase: { x: baseX, y: 195 }
  }
})
const incBall = computed(() => {
  const geo = incGeometry.value
  const t = incCurT.value
  return {
    x: geo.q.x + incV0.value * t * geo.s,
    y: geo.q.y + 0.5 * g * t * t * geo.s
  }
})
const incPath = computed(() => {
  const geo = incGeometry.value
  const pts: string[] = []
  for (let i = 0; i <= 36; i++) {
    const t = (incT.value * i) / 36
    pts.push(
      `${(geo.q.x + incV0.value * t * geo.s).toFixed(1)},${(geo.q.y + 0.5 * g * t * t * geo.s).toFixed(1)}`
    )
  }
  return pts.join(' ')
})
const incScaleV = computed(() => Math.min(5, 48 / Math.max(incV0.value, g * incT.value, 1)))
const incVelEnd = computed(() => ({
  x: incBall.value.x + incV0.value * incScaleV.value,
  y: incBall.value.y + g * incCurT.value * incScaleV.value
}))

const timeLabel = computed(() => {
  if (mode.value === 'curve') return `演示进度 ${Math.round(progress.value * 100)}%`
  if (mode.value === 'compose') {
    if (!Number.isFinite(boatVec.value.time)) return '当前条件无法有限时间渡河'
    return `t = ${boatCurTime.value.toFixed(1)} s / ${boatVec.value.time.toFixed(1)} s`
  }
  if (mode.value === 'experiment') return `t = ${expCurT.value.toFixed(2)} s / ${EXP_T.toFixed(1)} s`
  if (mode.value === 'projectile') return `t = ${projTcur.value.toFixed(2)} s / ${projT.value.toFixed(2)} s`
  return `t = ${incCurT.value.toFixed(2)} s / ${incT.value.toFixed(2)} s`
})
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">抛体运动 · 动态演示</span>
      <span class="sub">每个模式都可播放、暂停、重置并切换倍速（0.2× / 0.5× / 1× / 2×）</span>
    </div>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <marker id="p2a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa"/></marker>
        <marker id="p2a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24"/></marker>
        <marker id="p2a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399"/></marker>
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

    <!-- 曲线运动 -->
    <template v-if="mode === 'curve'">
      <svg viewBox="0 0 640 220" role="img" aria-label="曲线运动条件动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path :d="curvePathD" fill="none" class="p2-blue-s" stroke-width="3" stroke-dasharray="7 5"/>
        <path
          :d="curvePathD"
          fill="none"
          class="p2-blue-s"
          stroke-width="3"
          :stroke-dasharray="`${curveS * 560} 9999`"
        />
        <circle :cx="curveDot.x" :cy="curveDot.y" r="8" class="p2-ball"/>
        <line
          :x1="curveDot.x"
          :y1="curveDot.y"
          :x2="curveVArrow.x2"
          :y2="curveVArrow.y2"
          class="p2-arrow p2-green-s"
          marker-end="url(#p2a-green)"
        />
        <text :x="curveVArrow.x2 + 4" :y="curveVArrow.y2 + 4" class="p2-green" font-size="12">v</text>
        <line
          :x1="curveDot.x"
          :y1="curveDot.y"
          :x2="curveFArrow.x2"
          :y2="curveFArrow.y2"
          class="p2-arrow p2-amber-s"
          marker-end="url(#p2a-amber)"
        />
        <text :x="curveFArrow.x2 + 4" :y="curveFArrow.y2" class="p2-amber" font-size="12">F合</text>
        <text x="70" y="28" class="p2-muted" font-size="12">轨迹凹侧在合力所指的一侧；α = {{ curveAngle }}°</text>
        <text x="460" y="206" class="p2-muted" font-size="11">α = 0° / 180° 时轨迹为直线</text>
      </svg>
      <div class="p2-sliders">
        <label><span>合力与速度夹角 α：{{ curveAngle }}°</span><input v-model.number="curveAngle" type="range" min="0" max="180" step="5" /></label>
      </div>
      <div class="p2-readout">
        <span :class="curveSpeedChange.cls">{{ curveSpeedChange.text }}</span>
        <span>轨迹：{{ curveAngle === 0 || curveAngle === 180 ? '直线（共线）' : '曲线（不共线）' }}</span>
        <span>沿轨迹切线：v 方向；合力：指向凹侧</span>
      </div>
      <div class="p2-note">合力与速度不共线时物体做曲线运动，轨迹夹在速度方向与合力方向之间；夹角锐角速率增大、钝角速率减小、直角速率不变（动画中质点快慢随夹角变化）。</div>
    </template>

    <!-- 小船渡河 -->
    <template v-else-if="mode === 'compose'">
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: boatMode === 'time' }" @click="boatMode = 'time'">最短时间</button>
        <button type="button" class="p2-btn" :class="{ on: boatMode === 'disp' }" @click="boatMode = 'disp'">最短位移</button>
      </div>
      <svg viewBox="0 0 640 220" role="img" aria-label="小船渡河动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="40" y1="45" x2="600" y2="45" class="p2-axis" stroke-width="2"/>
        <line x1="40" y1="190" x2="600" y2="190" class="p2-axis" stroke-width="2"/>
        <text x="48" y="36" class="p2-muted" font-size="12">对岸</text>
        <text x="48" y="208" class="p2-muted" font-size="12">出发岸</text>
        <line x1="100" y1="108" x2="340" y2="108" class="p2-orange-s" stroke-width="1.5" stroke-dasharray="8 6" opacity="0.5"/>
        <line x1="280" y1="140" x2="520" y2="140" class="p2-orange-s" stroke-width="1.5" stroke-dasharray="8 6" opacity="0.5"/>
        <text x="535" y="150" class="p2-orange" font-size="12">水流 →</text>
        <line
          :x1="boatStart.x"
          :y1="boatStart.y"
          :x2="boatEnd.x"
          :y2="boatEnd.y"
          class="p2-blue-s"
          stroke-width="2"
          stroke-dasharray="5 4"
          opacity="0.6"
        />
        <line
          :x1="boatStart.x"
          :y1="boatStart.y"
          :x2="boatNow.x"
          :y2="boatNow.y"
          class="p2-blue-s"
          stroke-width="3"
        />
        <g :transform="`translate(${boatNow.x} ${boatNow.y})`">
          <polygon points="-13,-5 13,-5 18,6 -18,6" class="p2-fill-blue" />
        </g>
        <line
          :x1="boatNow.x"
          :y1="boatNow.y"
          :x2="boatRiverArrow.x2"
          :y2="boatRiverArrow.y2"
          class="p2-arrow p2-orange-s"
          marker-end="url(#p2a-orange)"
        />
        <text :x="boatNow.x + 8" y="166" class="p2-orange" font-size="11">v水</text>
        <line
          v-if="!boatEqual || boatMode === 'time'"
          :x1="boatNow.x"
          :y1="boatNow.y"
          :x2="boatHeadingArrow.x2"
          :y2="boatHeadingArrow.y2"
          class="p2-arrow p2-green-s"
          marker-end="url(#p2a-green)"
        />
        <text
          v-if="!boatEqual || boatMode === 'time'"
          :x="boatHeadingArrow.x2 - 12"
          :y="boatHeadingArrow.y2 - 6"
          class="p2-green"
          font-size="11"
        >v船</text>
        <line
          v-if="boatResultArrow.x2 !== boatNow.x || boatResultArrow.y2 !== boatNow.y"
          :x1="boatNow.x"
          :y1="boatNow.y"
          :x2="boatResultArrow.x2"
          :y2="boatResultArrow.y2"
          class="p2-arrow p2-blue-s"
          stroke-dasharray="5 3"
          marker-end="url(#p2a-blue)"
        />
        <text :x="boatNow.x + 10" :y="boatNow.y - 12" class="p2-blue" font-size="11">v合</text>
        <line x1="560" y1="52" x2="560" y2="184" class="p2-axis p2-dash" stroke-width="1.5"/>
        <text x="566" y="122" class="p2-text" font-size="12">d = {{ riverD }} m</text>
        <text x="330" y="72" class="p2-text" font-size="12">
          {{ boatMode === 'time' ? '最短时间：船头垂直河岸' : boatEqual ? 'v船 = v水：无法有限时间垂直过河' : boatCanCross ? '最短位移：船头偏向上游，v合 垂直河岸' : '最短位移：v合 与 v船 垂直' }}
        </text>
        <text v-if="Number.isFinite(boatVec.time)" x="330" y="94" class="p2-muted" font-size="12">
          t = {{ boatVec.time.toFixed(1) }} s，沿河漂移 x = {{ boatVec.drift.toFixed(1) }} m
        </text>
      </svg>
      <div class="p2-sliders">
        <label><span>船在静水中速度 v船：{{ boatV }} m/s</span><input v-model.number="boatV" type="range" min="1" max="8" step="0.5" /></label>
        <label><span>水流速度 v水：{{ riverV }} m/s</span><input v-model.number="riverV" type="range" min="1" max="8" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>最短时间：t = d/v船 = {{ boatTime.toFixed(1) }} s</span>
        <span>最短位移：{{ boatMinDisp.toFixed(1) }} m</span>
        <span>对应时间：{{ Number.isFinite(boatMinDispTime) ? boatMinDispTime.toFixed(1) + ' s' : '不存在（v船 = v水）' }}</span>
        <span>{{ boatCanCross ? 'v船 > v水：可垂直河岸渡河' : boatEqual ? 'v船 = v水：临界' : 'v船 < v水：合速度不能垂直河岸' }}</span>
      </div>
      <div class="p2-note">最短时间时船头垂直河岸，t = d/v船，漂移 x = v水t；最短位移先比较 v船 与 v水：v船 > v水 时 s_min = d，否则 s_min = d·v水/v船，注意此时合位移与河岸不垂直。</div>
    </template>

    <!-- 平抛实验 -->
    <template v-else-if="mode === 'experiment'">
      <svg viewBox="0 0 640 220" role="img" aria-label="平抛实验描迹动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="28" x2="90" y2="198" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="90" y1="28" x2="600" y2="28" class="p2-axis" stroke-width="2"/>
        <text x="76" y="24" class="p2-muted" font-size="12">O</text>
        <text x="74" y="194" class="p2-muted" font-size="12">y</text>
        <text x="580" y="22" class="p2-muted" font-size="12">x</text>
        <polyline :points="expFullPath" fill="none" class="p2-blue-s" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.55"/>
        <polyline :points="expTrailPath" fill="none" class="p2-blue-s" stroke-width="3"/>
        <g v-for="(p, i) in expPoints" :key="i">
          <template v-if="expVisible(p.t)">
            <circle :cx="expScaleX(p.x)" :cy="expScaleY(p.y)" r="5" class="p2-dot"/>
            <text :x="expScaleX(p.x) + 8" :y="expScaleY(p.y) - 6" class="p2-muted" font-size="10">{{ p.t.toFixed(1) }}s</text>
          </template>
        </g>
        <circle :cx="expBall.x" :cy="expBall.y" r="7" class="p2-ball"/>
        <text x="330" y="72" class="p2-text" font-size="12">相邻像点时间间隔 T = 0.1 s</text>
        <text x="330" y="96" class="p2-text" font-size="12">水平间距相等：x = v₀T = {{ (expV0 * EXP_DT).toFixed(2) }} m</text>
        <text x="330" y="120" class="p2-text" font-size="12">竖直间距差：Δy = gT² = {{ (g * EXP_DT * EXP_DT).toFixed(2) }} m</text>
        <text x="330" y="144" class="p2-muted" font-size="12">t = {{ expCurT.toFixed(2) }} s，已记录 {{ Math.floor(expCurT / EXP_DT + 1e-6) + 1 }} 个点</text>
      </svg>
      <div class="p2-sliders">
        <label><span>初速度 v₀：{{ expV0.toFixed(1) }} m/s</span><input v-model.number="expV0" type="range" min="1" max="4" step="0.1" /></label>
      </div>
      <div class="p2-readout">
        <span>每 0.1 s 水平位移：{{ (expV0 * 0.1).toFixed(2) }} m</span>
        <span>每 0.1 s 竖直位移差：{{ (g * 0.1 * 0.1).toFixed(2) }} m</span>
        <span>v₀ = x/T</span>
      </div>
      <div class="p2-note">频闪照片上相邻像点时间间隔相等：水平间距相等说明水平方向匀速，竖直间距差恒定（Δy = gT²）说明竖直方向匀加速；播放时像点逐个出现。</div>
    </template>

    <!-- 平抛运动规律 -->
    <template v-else-if="mode === 'projectile'">
      <svg viewBox="0 0 640 220" role="img" aria-label="平抛运动动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line :x1="PROJ_X0" y1="26" :x2="PROJ_X0" y2="196" class="p2-axis" stroke-width="2"/>
        <line :x1="PROJ_X0" :y1="PROJ_Y1" x2="610" :y2="PROJ_Y1" class="p2-axis" stroke-width="2"/>
        <polyline :points="projPath" fill="none" class="p2-blue-s" stroke-width="2.2" stroke-dasharray="6 4"/>
        <circle v-for="(p, i) in projStrobe" :key="i" :cx="p.x" :cy="p.y" r="3.2" class="p2-blue" opacity="0.55"/>
        <circle :cx="projBall.x" :cy="projBall.y" r="8" class="p2-ball"/>
        <line
          :x1="projBall.x"
          :y1="projBall.y"
          :x2="projBall.x + projVelArrow.vx"
          :y2="projBall.y"
          class="p2-arrow p2-green-s"
          marker-end="url(#p2a-green)"
        />
        <text :x="projBall.x + projVelArrow.vx - 20" :y="projBall.y - 8" class="p2-green" font-size="11">vₓ = v₀</text>
        <line
          v-if="projVelArrow.vy > 1"
          :x1="projBall.x"
          :y1="projBall.y"
          :x2="projBall.x"
          :y2="projBall.y + projVelArrow.vy"
          class="p2-arrow p2-amber-s"
          marker-end="url(#p2a-amber)"
        />
        <text
          v-if="projVelArrow.vy > 1"
          :x="projBall.x + 6"
          :y="projBall.y + projVelArrow.vy"
          class="p2-amber"
          font-size="11"
        >v_y</text>
        <line
          :x1="projBall.x"
          :y1="projBall.y"
          :x2="projBall.x + projVelArrow.vx"
          :y2="projBall.y + projVelArrow.vy"
          class="p2-arrow p2-blue-s"
          stroke-dasharray="4 3"
          marker-end="url(#p2a-blue)"
        />
        <text x="80" y="22" class="p2-muted" font-size="12">O（v₀ 水平）</text>
        <text x="420" y="26" class="p2-text" font-size="12">t = {{ projTcur.toFixed(2) }} s / {{ projT.toFixed(2) }} s</text>
        <text x="420" y="48" class="p2-muted" font-size="11">浅色点为等时间间隔位置</text>
      </svg>
      <div class="p2-sliders">
        <label><span>初速度 v₀：{{ projV0 }} m/s</span><input v-model.number="projV0" type="range" min="5" max="30" step="1" /></label>
        <label><span>抛出高度 h：{{ projH }} m</span><input v-model.number="projH" type="range" min="5" max="45" step="1" /></label>
      </div>
      <div class="p2-readout">
        <span>飞行时间 t = √(2h/g) = {{ projT.toFixed(2) }} s</span>
        <span>水平射程 x = {{ projX.toFixed(1) }} m</span>
        <span>当前 v = {{ projCurV.toFixed(1) }} m/s，偏角 {{ projCurAngle.toFixed(0) }}°</span>
        <span>落地竖直分速度 v_y = {{ projVy.toFixed(1) }} m/s</span>
        <span>落地速度 v = {{ projVland.toFixed(1) }} m/s</span>
        <span>tanθ = v_y/v₀ = {{ (projVy / projV0).toFixed(2) }}</span>
      </div>
      <div class="p2-note">飞行时间只由高度决定；水平方向匀速、竖直方向自由落体；速度偏角 tanθ = gt/v₀，位移偏角 tanα = gt/(2v₀)，故 tanθ = 2tanα；落地速度由 v₀ 和 h 共同决定。</div>
    </template>

    <!-- 平抛与斜面 -->
    <template v-else>
      <svg viewBox="0 0 640 220" role="img" aria-label="平抛与斜面动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="195" x2="610" y2="195" class="p2-axis" stroke-width="2"/>
        <polygon :points="incGeometry.polygon" class="p2-fill-panel" opacity="0.9"/>
        <line
          :x1="incGeometry.slope.x1"
          :y1="incGeometry.slope.y1"
          :x2="incGeometry.slope.x2"
          :y2="incGeometry.slope.y2"
          class="p2-axis"
          stroke-width="3"
        />
        <polyline :points="incPath" fill="none" class="p2-blue-s" stroke-width="2.2" stroke-dasharray="6 4"/>
        <circle :cx="incGeometry.q.x" :cy="incGeometry.q.y" r="5" class="p2-dot"/>
        <line
          :x1="incGeometry.q.x"
          :y1="incGeometry.q.y"
          :x2="incGeometry.q.x + 46"
          :y2="incGeometry.q.y"
          class="p2-arrow p2-green-s"
          marker-end="url(#p2a-green)"
        />
        <text :x="incGeometry.q.x + 8" :y="incGeometry.q.y - 8" class="p2-green" font-size="11">v₀ = {{ incV0 }} m/s</text>
        <circle :cx="incBall.x" :cy="incBall.y" r="8" class="p2-ball"/>
        <line
          :x1="incBall.x"
          :y1="incBall.y"
          :x2="incVelEnd.x"
          :y2="incVelEnd.y"
          class="p2-arrow p2-blue-s"
          marker-end="url(#p2a-blue)"
        />
        <text :x="incVelEnd.x - 8" :y="incVelEnd.y + 12" class="p2-blue" font-size="11">v</text>
        <path
          v-if="incGeometry.kind === 'land'"
          :d="`M ${incGeometry.angleBase.x + 58} ${incGeometry.angleBase.y} A 58 58 0 0 1 ${incGeometry.angleBase.x + 46.4} ${incGeometry.angleBase.y + 34.9}`"
          fill="none"
          class="p2-muted"
          stroke-width="1.5"
        />
        <text
          v-if="incGeometry.kind === 'land'"
          :x="incGeometry.angleBase.x + 52"
          :y="incGeometry.angleBase.y + 56"
          class="p2-muted"
          font-size="11"
        >θ = {{ incTheta }}°</text>
        <path
          v-else
          :d="`M ${incGeometry.slope.x1 + 56} ${incGeometry.slope.y1} A 56 56 0 0 0 ${incGeometry.slope.x1 + 56 * Math.cos(incRad)} ${incGeometry.slope.y1 - 56 * Math.sin(incRad)}`"
          fill="none"
          class="p2-muted"
          stroke-width="1.5"
        />
        <text
          v-if="incGeometry.kind === 'perp'"
          :x="incGeometry.slope.x1 + 62"
          :y="incGeometry.slope.y1 - 6"
          class="p2-muted"
          font-size="11"
        >θ = {{ incTheta }}°</text>
        <text x="350" y="34" class="p2-text" font-size="12">
          {{ incHit === 'land' ? '落回斜面：位移偏角 = θ' : '垂直撞斜面：速度方向垂直斜面' }}
        </text>
        <text x="350" y="56" class="p2-muted" font-size="11">
          {{ incHit === 'land' ? 'tanθ = y/x = gt/(2v₀)' : 'tanθ = v₀/(gt)' }}
        </text>
        <circle :cx="incGeometry.p.x" :cy="incGeometry.p.y" r="4" class="p2-amber"/>
      </svg>
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: incHit === 'land' }" @click="incHit = 'land'">落回斜面</button>
        <button type="button" class="p2-btn" :class="{ on: incHit === 'perp' }" @click="incHit = 'perp'">垂直撞斜面</button>
      </div>
      <div class="p2-sliders">
        <label><span>初速度 v₀：{{ incV0 }} m/s</span><input v-model.number="incV0" type="range" min="2" max="15" step="0.5" /></label>
        <label><span>斜面倾角 θ：{{ incTheta }}°</span><input v-model.number="incTheta" type="range" min="15" max="70" step="1" /></label>
      </div>
      <div class="p2-readout">
        <span>运动时间 t = {{ incT.toFixed(2) }} s</span>
        <span>{{ incHit === 'land' ? '落点到抛出点距离 L' : '撞击点到抛出点距离 L' }} = {{ incL.toFixed(2) }} m</span>
        <span>{{ incHit === 'land' ? 'tanθ = gt/(2v₀)' : 'tanθ = v₀/(gt)' }}</span>
      </div>
      <div class="p2-note">两种几何不同：落回斜面时从斜面顶端水平抛出，位移方向沿斜面向下，位移偏角等于 θ；垂直撞斜面时速度方向垂直斜面，需用速度偏角关系，不能混用。图中合力/速度方向按实际轨迹实时绘制。</div>
    </template>
  </div>
</template>
