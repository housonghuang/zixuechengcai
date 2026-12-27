<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const props = defineProps<{ initialMode?: string }>()

type Mode = 'basic' | 'force' | 'accel' | 'applications' | 'critical'
const modes: { key: Mode; label: string }[] = [
  { key: 'basic', label: '圆周运动参量' },
  { key: 'force', label: '向心力来源' },
  { key: 'accel', label: '向心加速度' },
  { key: 'applications', label: '生活中的圆周' },
  { key: 'critical', label: '水平面临界' }
]
const mode = ref<Mode>(modes.some((m) => m.key === props.initialMode) ? (props.initialMode as Mode) : 'basic')
watch(
  () => props.initialMode,
  (v) => {
    if (v && modes.some((m) => m.key === v)) mode.value = v as Mode
  }
)
const g = 10
const TAU = Math.PI * 2

/* ---------- 统一播放控制（所有模式均可播放、暂停、重置与倍速） ---------- */
const { speed: playbackSpeed } = usePlaybackSpeed()
const angle = ref(0)
const elapsed = ref(0)
const playing = ref(false)
const slip = ref(0)
const slipDrum = ref(0)
let raf = 0
let last = 0

function stopAll() {
  playing.value = false
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function updateSlip(sd: number) {
  if (mode.value !== 'critical') return
  if (critType.value === 'disc') {
    if (critDiscOk.value) slip.value = Math.max(0, slip.value - sd * 1.2)
    else slip.value = Math.min(0.45, slip.value + sd * 0.35)
  } else {
    if (critDrumOk.value) slipDrum.value = Math.max(0, slipDrum.value - sd * 0.6)
    else slipDrum.value = Math.min(0.55, slipDrum.value + sd * 0.22)
  }
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  const sd = scalePlaybackDelta(dt, playbackSpeed.value)
  elapsed.value += sd
  angle.value = (angle.value + sd * visualRate.value) % TAU
  updateSlip(sd)
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    stopAll()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function resetAnim() {
  stopAll()
  angle.value = 0
  elapsed.value = 0
  slip.value = 0
  slipDrum.value = 0
}
watch(mode, resetAnim)
onBeforeUnmount(stopAll)

/* ---------- 基本参量 ---------- */
const bR = ref(0.6)
const bOmega = ref(3)
const bV = computed(() => bOmega.value * bR.value)
const bT = computed(() => TAU / bOmega.value)
const bN = computed(() => bOmega.value / TAU)
const bRpx = computed(() => bR.value * 130)
const bDot = computed(() => ({
  x: 210 + bRpx.value * Math.cos(angle.value),
  y: 110 - bRpx.value * Math.sin(angle.value)
}))
const bTan = computed(() => ({ x: -Math.sin(angle.value), y: -Math.cos(angle.value) }))
const bDeg = computed(() => ((angle.value * 180) / Math.PI) % 360)

/* ---------- 圆锥摆（向心力来源） ---------- */
const fL = ref(0.8)
const fTheta = ref(37)
const fRad = computed(() => (fTheta.value * Math.PI) / 180)
const fR = computed(() => fL.value * Math.sin(fRad.value))
const fOmega = computed(() => Math.sqrt(g / (fL.value * Math.cos(fRad.value))))
const fT = computed(() => TAU / fOmega.value)
const fV = computed(() => fOmega.value * fR.value)
const fPivot = { x: 270, y: 30 }
const fOrbit = computed(() => {
  const rx = fR.value * 120
  const drop = fL.value * Math.cos(fRad.value) * 105
  return { cx: fPivot.x, cy: fPivot.y + drop, rx, ry: Math.max(8, rx * 0.24) }
})
const fBall = computed(() => ({
  x: fOrbit.value.cx + fOrbit.value.rx * Math.cos(angle.value),
  y: fOrbit.value.cy + fOrbit.value.ry * Math.sin(angle.value)
}))
const fTension = computed(() => (1 * g) / Math.cos(fRad.value))
const fNet = computed(() => g * Math.tan(fRad.value))
const fString = computed(() => {
  const dx = fPivot.x - fBall.value.x
  const dy = fPivot.y - fBall.value.y
  const len = Math.hypot(dx, dy) || 1
  return { x: dx / len, y: dy / len }
})
const fCenterDir = computed(() => {
  const dx = fOrbit.value.cx - fBall.value.x
  const dy = fOrbit.value.cy - fBall.value.y
  const len = Math.hypot(dx, dy) || 1
  return { x: dx / len, y: dy / len }
})

/* ---------- 向心加速度 ---------- */
const aV = ref(4)
const aR = ref(1.5)
const aA = computed(() => (aV.value * aV.value) / aR.value)
const aOmega = computed(() => aV.value / aR.value)
const aT = computed(() => (TAU * aR.value) / aV.value)
const aRpx = computed(() => 30 + aR.value * 30)
const aDot = computed(() => ({
  x: 235 + aRpx.value * Math.cos(angle.value),
  y: 112 - aRpx.value * Math.sin(angle.value)
}))
const aVel = computed(() => ({ x: -Math.sin(angle.value), y: -Math.cos(angle.value) }))
const aAcc = computed(() => ({ x: -Math.cos(angle.value), y: Math.sin(angle.value) }))

/* ---------- 生活中的圆周运动 ---------- */
const scene = ref<'bridge' | 'valley' | 'train' | 'vertical'>('bridge')
const appV = ref(10)
const appR = ref(40)
const appTheta = ref(10)
const appL = ref(0.5)
const appVtop = ref(3)
const appMass = 1000
const vMass = 1
const bridgeN = computed(() => appMass * (g - (appV.value * appV.value) / appR.value))
const valleyN = computed(() => appMass * (g + (appV.value * appV.value) / appR.value))
const bridgeCrit = computed(() => Math.sqrt(g * appR.value))
const carPhase = computed(() => (elapsed.value * 0.95) % TAU)
const carU = computed(() => -0.75 + 1.5 * (0.5 - 0.5 * Math.cos(carPhase.value)))
const carScene = computed(() => {
  const u = carU.value
  if (scene.value === 'bridge') {
    const R = 190
    const cx = 280
    const cy = 250
    const px = cx + R * Math.sin(u)
    const py = cy - R * Math.cos(u)
    const nx = Math.sin(u)
    const ny = -Math.cos(u)
    return { x: px + nx * 18, y: py + ny * 18, rot: (u * 180) / Math.PI, nx, ny }
  }
  const R = 190
  const cx = 280
  const cy = -40
  const px = cx + R * Math.sin(u)
  const py = cy + R * Math.cos(u)
  const nx = -Math.sin(u)
  const ny = -Math.cos(u)
  return { x: px + nx * 18, y: py + ny * 18, rot: (-u * 180) / Math.PI, nx, ny }
})
const carN = computed(() => {
  const u = carU.value
  if (scene.value === 'bridge') return appMass * (g * Math.cos(u) - (appV.value * appV.value) / appR.value)
  return appMass * (g * Math.cos(u) + (appV.value * appV.value) / appR.value)
})
const carNLines = computed(() => Math.max(0, Math.min(70, (carN.value / (appMass * g)) * 42)))

const trainV0 = computed(() => Math.sqrt(g * appR.value * Math.tan((appTheta.value * Math.PI) / 180)))
const trainState = computed(() => {
  const diff = appV.value - trainV0.value
  if (Math.abs(diff) < 0.5) return 'v ≈ v₀：轮缘对内外轨均无侧向挤压'
  return diff > 0 ? 'v > v₀：外轨对轮缘有侧向压力' : 'v < v₀：内轨对轮缘有侧向压力'
})
const trainRx = computed(() => 118 + ((appR.value - 100) / 300) * 38)
const trainRy = 48
const trainPhase = computed(() => (elapsed.value * 0.9) % TAU)
const trainScene = computed(() => {
  const cx = 245
  const cy = 112
  const rx = trainRx.value
  const ry = trainRy
  const p = trainPhase.value
  const x = cx + rx * Math.cos(p)
  const y = cy + ry * Math.sin(p)
  const dx = -rx * Math.sin(p)
  const dy = ry * Math.cos(p)
  const rot = (Math.atan2(dy, dx) * 180) / Math.PI
  const ix = cx - x
  const iy = cy - y
  const il = Math.hypot(ix, iy) || 1
  return { x, y, rot, inX: ix / il, inY: iy / il }
})
const trainVectors = computed(() => {
  const tan = Math.tan((appTheta.value * Math.PI) / 180)
  const s = trainScene.value
  const up = 30
  const horiz = up * tan
  const req = (appV.value * appV.value) / appR.value
  const ideal = g * tan
  const lat = Math.max(-42, Math.min(42, (req - ideal) * 2.2))
  return {
    nx: s.inX * horiz,
    ny: -up + s.inY * horiz,
    latX: s.inX * lat,
    latY: s.inY * lat,
    lat
  }
})

const verticalModel = ref<'rope' | 'rod'>('rope')
const vertRpx = computed(() => 55 + appL.value * 55)
const vertOk = computed(() => (verticalModel.value === 'rope' ? appVtop.value * appVtop.value >= g * appL.value - 1e-9 : true))
const vertBall = computed(() => {
  const a = verticalModel.value === 'rope' && !vertOk.value ? 0 : angle.value
  const R = vertRpx.value
  return {
    x: 235 + R * Math.sin(a),
    y: 112 - R * Math.cos(a),
    angle: a,
    inX: -Math.sin(a),
    inY: Math.cos(a)
  }
})
const vertCur = computed(() => {
  const a = vertBall.value.angle
  const v2 = appVtop.value * appVtop.value + 2 * g * appL.value * (1 - Math.cos(a))
  const v = Math.sqrt(Math.max(0, v2))
  const signed = vMass * (v2 / appL.value - g * Math.cos(a))
  return { v, signed, mag: Math.abs(signed) }
})
const vertDesc = computed(() => {
  if (verticalModel.value === 'rope') {
    if (!vertOk.value) return 'v < √(gL)：轻绳无法提供支持力，小球不能通过最高点'
    const t = vMass * ((appVtop.value * appVtop.value) / appL.value - g)
    return `最高点绳拉力 T = ${t.toFixed(2)} N（方向向下）`
  }
  const n0 = vMass * (g - (appVtop.value * appVtop.value) / appL.value)
  if (Math.abs(n0) < 0.01) return '最高点 v = √(gL)：杆对小球无作用力'
  return n0 > 0
    ? `最高点杆支持力 N = ${n0.toFixed(2)} N（方向向上）`
    : `最高点杆拉力 N = ${(-n0).toFixed(2)} N（方向向下）`
})

/* ---------- 水平面 / 圆筒临界 ---------- */
const critType = ref<'disc' | 'drum'>('disc')
const critMu = ref(0.5)
const critR = ref(0.4)
const omegaNow = ref(2.5)
const critOmega = computed(() =>
  critType.value === 'disc'
    ? Math.sqrt((critMu.value * g) / critR.value)
    : Math.sqrt(g / (critMu.value * critR.value))
)
const critV = computed(() => critOmega.value * critR.value)
const critDiscOk = computed(() => omegaNow.value <= critOmega.value + 1e-9)
const critDrumOk = computed(() => omegaNow.value >= critOmega.value - 1e-9)
const discRVis = computed(() => Math.min(1.08, critR.value + slip.value))
const discBlock = computed(() => ({
  x: 250 + discRVis.value * 150 * Math.cos(angle.value),
  y: 112 + discRVis.value * 150 * 0.3875 * Math.sin(angle.value)
}))
const discFricLen = computed(() => Math.max(10, Math.min(62, omegaNow.value * omegaNow.value * critR.value * 1.6)))
const discFmax = computed(() => critMu.value * g)
const drumBlockY = computed(() => 96 + slipDrum.value * 120)
const drumN = computed(() => omegaNow.value * omegaNow.value * critR.value)
const drumStatic = computed(() => critMu.value * drumN.value)
const drumFricLen = computed(() => (critDrumOk.value ? 30 : Math.min(30, (drumStatic.value / g) * 30)))

const visualRate = computed(() => {
  if (mode.value === 'basic') return Math.max(0.4, bOmega.value * 0.55)
  if (mode.value === 'force') return Math.max(0.4, Math.min(3.2, fOmega.value * 0.35))
  if (mode.value === 'accel') return Math.max(0.4, Math.min(3.5, 0.4 + aOmega.value * 0.16))
  if (mode.value === 'applications') return scene.value === 'vertical' ? 1.3 : 1.1
  return critType.value === 'disc' ? Math.max(0.4, Math.min(3.2, omegaNow.value * 0.45)) : Math.max(0.4, Math.min(3, omegaNow.value * 0.3))
})

watch([scene, critType, verticalModel], () => {
  angle.value = 0
  elapsed.value = 0
  slip.value = 0
  slipDrum.value = 0
})
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">圆周运动 · 动态演示</span>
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
      <span class="p2-readout"><span>{{ playing ? '播放中' : '已暂停' }} · 进度角 {{ ((angle * 180) / Math.PI).toFixed(0) }}°</span></span>
    </div>
    <!-- basic -->
    <template v-if="mode === 'basic'">
      <svg viewBox="0 0 640 220" role="img" aria-label="圆周运动参量动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="210" cy="110" r="130" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
        <line x1="210" y1="110" :x2="bDot.x" :y2="bDot.y" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="210" cy="110" r="4" class="p2-dot"/>
        <text x="214" y="126" class="p2-muted" font-size="11">O</text>
        <circle :cx="bDot.x" :cy="bDot.y" r="8" class="p2-ball"/>
        <line :x1="bDot.x" :y1="bDot.y" :x2="bDot.x + bTan.x * 55" :y2="bDot.y + bTan.y * 55" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="bDot.x + bTan.x * 66" :y="bDot.y + bTan.y * 66" class="p2-green" font-size="12">v</text>
        <text x="108" y="102" class="p2-blue" font-size="12">r = {{ bR.toFixed(2) }} m</text>
        <text x="380" y="64" class="p2-text" font-size="13">ω = {{ bOmega.toFixed(1) }} rad/s</text>
        <text x="380" y="90" class="p2-text" font-size="13">v = ωr = {{ bV.toFixed(2) }} m/s</text>
        <text x="380" y="116" class="p2-text" font-size="13">T = 2π/ω = {{ bT.toFixed(2) }} s</text>
        <text x="380" y="142" class="p2-text" font-size="13">n = ω/(2π) = {{ bN.toFixed(2) }} r/s</text>
        <text x="380" y="168" class="p2-muted" font-size="12">已转过角度 θ = {{ bDeg.toFixed(0) }}°</text>
      </svg>
      <div class="p2-sliders">
        <label><span>半径 r：{{ bR.toFixed(2) }} m</span><input v-model.number="bR" type="range" min="0.2" max="1" step="0.05" /></label>
        <label><span>角速度 ω：{{ bOmega.toFixed(1) }} rad/s</span><input v-model.number="bOmega" type="range" min="0.5" max="6" step="0.1" /></label>
      </div>
      <div class="p2-readout">
        <span>v = ωr = {{ bV.toFixed(2) }} m/s</span>
        <span>T = 2π/ω = {{ bT.toFixed(2) }} s</span>
        <span>n = ω/(2π) = {{ bN.toFixed(2) }} r/s</span>
      </div>
      <div class="p2-note">v = ωr = 2πr/T = 2πrn；同轴转动 ω 相同，皮带/齿轮边缘传动 v 相同。播放时观察质点绕圆心匀速转动、线速度始终沿切线方向。</div>
    </template>

    <!-- force: 圆锥摆 -->
    <template v-else-if="mode === 'force'">
      <svg viewBox="0 0 640 220" role="img" aria-label="圆锥摆向心力动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="150" y1="22" x2="390" y2="22" class="p2-axis" stroke-width="3"/>
        <circle cx="270" cy="22" r="5" class="p2-dot"/>
        <ellipse :cx="fOrbit.cx" :cy="fOrbit.cy" :rx="fOrbit.rx" :ry="fOrbit.ry" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
        <line x1="270" y1="22" x2="270" :y2="fOrbit.cy" class="p2-axis p2-dash"/>
        <line :x1="270" y1="22" :x2="fBall.x" :y2="fBall.y" class="p2-blue-s" stroke-width="2.5"/>
        <circle :cx="fBall.x" :cy="fBall.y" r="10" class="p2-ball"/>
        <line :x1="fBall.x" :y1="fBall.y" :x2="fBall.x" :y2="fBall.y + 48" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text :x="fBall.x + 7" :y="fBall.y + 46" class="p2-red" font-size="12">mg</text>
        <line :x1="fBall.x" :y1="fBall.y" :x2="fBall.x + fString.x * 58" :y2="fBall.y + fString.y * 58" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="fBall.x + fString.x * 44 + 6" :y="fBall.y + fString.y * 44 - 4" class="p2-green" font-size="11">T绳</text>
        <line :x1="fBall.x" :y1="fBall.y" :x2="fBall.x + fCenterDir.x * 56" :y2="fBall.y + fCenterDir.y * 56" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text :x="fBall.x + fCenterDir.x * 62 - 20" :y="fBall.y + fCenterDir.y * 62 + 14" class="p2-amber" font-size="11">F向 = mg tanθ</text>
        <text x="410" y="64" class="p2-text" font-size="13">r = L sinθ = {{ fR.toFixed(2) }} m</text>
        <text x="410" y="90" class="p2-text" font-size="13">ω = √(g/(L cosθ)) = {{ fOmega.toFixed(2) }} rad/s</text>
        <text x="410" y="116" class="p2-text" font-size="13">T = {{ fT.toFixed(2) }} s，v = ωr = {{ fV.toFixed(2) }} m/s</text>
        <text x="410" y="142" class="p2-muted" font-size="12">绳张力 T绳 = mg/cosθ = {{ fTension.toFixed(1) }} N（m = 1 kg）</text>
        <text x="410" y="168" class="p2-muted" font-size="12">向心力 F向 = mg tanθ = {{ fNet.toFixed(1) }} N</text>
      </svg>
      <div class="p2-sliders">
        <label><span>绳长 L：{{ fL.toFixed(2) }} m</span><input v-model.number="fL" type="range" min="0.3" max="1.5" step="0.05" /></label>
        <label><span>绳与竖直方向夹角 θ：{{ fTheta }}°</span><input v-model.number="fTheta" type="range" min="15" max="70" step="1" /></label>
      </div>
      <div class="p2-readout">
        <span>竖直：T cosθ = mg</span>
        <span>水平：T sinθ = mω²r</span>
        <span>r = L sinθ（不是 L）</span>
      </div>
      <div class="p2-note">圆锥摆：小球在水平面内做匀速圆周运动，重力与绳张力的合力水平指向圆心，提供向心力 F向 = mg tanθ；ω = √(g/(L cosθ))，与小球质量无关。</div>
    </template>

    <!-- accel -->
    <template v-else-if="mode === 'accel'">
      <svg viewBox="0 0 640 220" role="img" aria-label="向心加速度方向动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="235" cy="112" :r="aRpx" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
        <circle cx="235" cy="112" r="5" class="p2-dot"/>
        <line x1="235" y1="112" :x2="aDot.x" :y2="aDot.y" class="p2-blue-s" stroke-width="2"/>
        <circle :cx="aDot.x" :cy="aDot.y" r="8" class="p2-ball"/>
        <line :x1="aDot.x" :y1="aDot.y" :x2="aDot.x + aVel.x * 50" :y2="aDot.y + aVel.y * 50" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="aDot.x + aVel.x * 62" :y="aDot.y + aVel.y * 62" class="p2-green" font-size="12">v</text>
        <line :x1="aDot.x" :y1="aDot.y" :x2="aDot.x + aAcc.x * 50" :y2="aDot.y + aAcc.y * 50" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text :x="aDot.x + aAcc.x * 64 - 4" :y="aDot.y + aAcc.y * 64 + 4" class="p2-red" font-size="12">a</text>
        <text x="390" y="70" class="p2-text" font-size="13">a = v²/r = {{ aA.toFixed(2) }} m/s²</text>
        <text x="390" y="96" class="p2-text" font-size="13">ω = v/r = {{ aOmega.toFixed(2) }} rad/s</text>
        <text x="390" y="122" class="p2-text" font-size="13">T = 2πr/v = {{ aT.toFixed(2) }} s</text>
        <text x="390" y="148" class="p2-muted" font-size="12">a 始终指向圆心，与 v 垂直</text>
        <text x="390" y="174" class="p2-muted" font-size="12">只改变速度方向，不改变速度大小</text>
      </svg>
      <div class="p2-sliders">
        <label><span>线速度大小 v：{{ aV.toFixed(1) }} m/s</span><input v-model.number="aV" type="range" min="1" max="10" step="0.2" /></label>
        <label><span>半径 r：{{ aR.toFixed(2) }} m</span><input v-model.number="aR" type="range" min="0.5" max="3" step="0.1" /></label>
      </div>
      <div class="p2-readout">
        <span>a = v²/r = {{ aA.toFixed(2) }} m/s²</span>
        <span>a = ω²r，方向时刻指向圆心</span>
        <span>匀速圆周运动是变加速运动</span>
      </div>
      <div class="p2-note">向心加速度只改变速度方向；匀速圆周运动 a 大小不变、方向时刻改变，是变加速运动。播放时观察 v 沿切线、a 始终指向圆心，两者始终垂直。</div>
    </template>
    <!-- applications -->
    <template v-else-if="mode === 'applications'">
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: scene === 'bridge' }" @click="scene = 'bridge'">拱形桥</button>
        <button type="button" class="p2-btn" :class="{ on: scene === 'valley' }" @click="scene = 'valley'">凹形桥</button>
        <button type="button" class="p2-btn" :class="{ on: scene === 'train' }" @click="scene = 'train'">火车转弯</button>
        <button type="button" class="p2-btn" :class="{ on: scene === 'vertical' }" @click="scene = 'vertical'">竖直面圆周</button>
      </div>

      <template v-if="scene === 'bridge' || scene === 'valley'">
        <svg viewBox="0 0 640 220" role="img" aria-label="拱形桥与凹形桥动画">
          <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
          <path
            :d="scene === 'bridge' ? 'M150.4 110.4 A190 190 0 0 1 409.6 110.4' : 'M150.4 99.6 A190 190 0 0 0 409.6 99.6'"
            fill="none"
            class="p2-axis"
            stroke-width="4"
          />
          <line x1="100" y1="112" x2="150" y2="112" class="p2-axis" stroke-width="4"/>
          <line x1="410" y1="112" x2="460" y2="112" class="p2-axis" stroke-width="4"/>
          <text x="132" y="128" class="p2-muted" font-size="11">桥面</text>
          <g :transform="`translate(${carScene.x} ${carScene.y}) rotate(${carScene.rot})`">
            <rect x="-30" y="-18" width="60" height="30" rx="7" class="p2-fill-blue"/>
            <rect x="-18" y="-28" width="34" height="14" rx="4" class="p2-fill-blue"/>
            <circle cx="-16" cy="14" r="5" class="p2-panel" stroke-width="2"/>
            <circle cx="16" cy="14" r="5" class="p2-panel" stroke-width="2"/>
          </g>
          <line :x1="carScene.x" :y1="carScene.y" :x2="carScene.x" :y2="carScene.y + 34" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
          <text :x="carScene.x + 6" :y="carScene.y + 32" class="p2-red" font-size="11">mg</text>
          <template v-if="carN > 0">
            <line
              :x1="carScene.x"
              :y1="carScene.y"
              :x2="carScene.x + carScene.nx * carNLines"
              :y2="carScene.y + carScene.ny * carNLines"
              class="p2-arrow p2-green-s"
              marker-end="url(#p2a-green)"
            />
            <text
              :x="carScene.x + carScene.nx * (carNLines + 8) - 4"
              :y="carScene.y + carScene.ny * (carNLines + 8)"
              class="p2-green"
              font-size="11"
            >N</text>
          </template>
          <text x="440" y="66" class="p2-text" font-size="12">m = {{ appMass }} kg，r = {{ appR }} m</text>
          <text x="440" y="90" class="p2-text" font-size="12">v = {{ appV }} m/s</text>
          <text v-if="scene === 'bridge'" x="440" y="116" :class="bridgeN > 0 ? 'p2-amber' : 'p2-red'" font-size="12">
            {{ bridgeN > 0 ? '最高点 N = ' + bridgeN.toFixed(0) + ' N（失重）' : 'v ≥ √(gr)：已腾空（完全失重）' }}
          </text>
          <text v-else x="440" y="116" class="p2-amber" font-size="12">
            最低点 N = {{ valleyN.toFixed(0) }} N（超重）
          </text>
          <text x="440" y="142" class="p2-muted" font-size="11">
            当前位置 N = {{ Math.max(0, carN).toFixed(0) }} N
          </text>
          <text x="440" y="164" class="p2-muted" font-size="11">
            {{ scene === 'bridge' ? 'mg − N = mv²/r' : 'N − mg = mv²/r' }}
          </text>
        </svg>
        <div class="p2-sliders">
          <label><span>速度 v：{{ appV }} m/s</span><input v-model.number="appV" type="range" min="0" max="30" step="1" /></label>
          <label><span>桥面半径 r：{{ appR }} m</span><input v-model.number="appR" type="range" min="20" max="80" step="5" /></label>
        </div>
        <div class="p2-readout">
          <span v-if="scene === 'bridge'">最高点：mg − N = mv²/r，N = {{ Math.max(0, bridgeN).toFixed(0) }} N；临界 v = √(gr) = {{ bridgeCrit.toFixed(1) }} m/s</span>
          <span v-else>最低点：N − mg = mv²/r，N = {{ valleyN.toFixed(0) }} N；速度越大压力越大（超重）</span>
          <span>动画中车沿桥面运动，N 随位置变化（N = m(g cosα ± v²/r)）</span>
        </div>
        <div class="p2-note">拱形桥最高点：重力与支持力合力提供向心力，mg − N = mv²/r，处于失重状态；v ≥ √(gr) 时 N = 0，汽车腾空（完全失重）。凹形桥最低点：N − mg = mv²/r，处于超重状态。</div>
      </template>

      <template v-else-if="scene === 'train'">
        <svg viewBox="0 0 640 220" role="img" aria-label="火车转弯动画">
          <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
          <ellipse cx="245" cy="112" :rx="trainRx" :ry="trainRy" fill="none" class="p2-axis" stroke-width="3" stroke-dasharray="8 6"/>
          <ellipse cx="245" cy="112" :rx="trainRx" :ry="trainRy" fill="none" class="p2-muted" stroke-width="1" opacity="0.35"/>
          <line x1="245" y1="112" :x2="trainScene.x" :y2="trainScene.y" class="p2-axis p2-dash"/>
          <g :transform="`translate(${trainScene.x} ${trainScene.y}) rotate(${trainScene.rot})`">
            <rect x="-26" y="-9" width="52" height="18" rx="5" class="p2-fill-blue"/>
            <rect x="-12" y="-14" width="24" height="8" rx="3" class="p2-fill-blue"/>
          </g>
          <line :x1="trainScene.x" :y1="trainScene.y" :x2="trainScene.x" :y2="trainScene.y + 32" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
          <text :x="trainScene.x + 5" :y="trainScene.y + 34" class="p2-red" font-size="10">mg</text>
          <line
            :x1="trainScene.x"
            :y1="trainScene.y"
            :x2="trainScene.x + trainVectors.nx"
            :y2="trainScene.y + trainVectors.ny"
            class="p2-arrow p2-green-s"
            marker-end="url(#p2a-green)"
          />
          <text :x="trainScene.x + trainVectors.nx - 12" :y="trainScene.y + trainVectors.ny - 4" class="p2-green" font-size="10">N</text>
          <line
            v-if="Math.abs(trainVectors.lat) > 2"
            :x1="trainScene.x"
            :y1="trainScene.y"
            :x2="trainScene.x + trainVectors.latX"
            :y2="trainScene.y + trainVectors.latY"
            class="p2-arrow p2-orange-s"
            marker-end="url(#p2a-orange)"
          />
          <text
            v-if="Math.abs(trainVectors.lat) > 2"
            :x="trainScene.x + trainVectors.latX + (trainVectors.lat > 0 ? 4 : -34)"
            :y="trainScene.y + trainVectors.latY + 12"
            class="p2-orange"
            font-size="10"
          >{{ trainVectors.lat > 0 ? '外轨压力' : '内轨压力' }}</text>
          <text x="410" y="70" class="p2-text" font-size="12">r = {{ appR }} m，θ = {{ appTheta }}°</text>
          <text x="410" y="96" class="p2-text" font-size="12">v₀ = √(gr tanθ) = {{ trainV0.toFixed(1) }} m/s</text>
          <text x="410" y="122" class="p2-muted" font-size="11">= {{ (trainV0 * 3.6).toFixed(0) }} km/h</text>
          <text x="410" y="148" class="p2-text" font-size="12">N 水平分量提供向心力</text>
          <text x="410" y="172" class="p2-muted" font-size="11">重力和支持力的合力 mg tanθ</text>
        </svg>
        <div class="p2-sliders">
          <label><span>转弯半径 r：{{ appR }} m</span><input v-model.number="appR" type="range" min="100" max="400" step="10" /></label>
          <label><span>倾角 θ：{{ appTheta }}°</span><input v-model.number="appTheta" type="range" min="5" max="20" step="1" /></label>
          <label><span>火车速度 v：{{ appV }} m/s</span><input v-model.number="appV" type="range" min="0" max="50" step="1" /></label>
        </div>
        <div class="p2-readout">
          <span>规定速度 v₀ = {{ trainV0.toFixed(1) }} m/s（{{ (trainV0 * 3.6).toFixed(0) }} km/h）</span>
          <span>当前 v = {{ appV }} m/s</span>
          <span :class="Math.abs(appV - trainV0) < 0.5 ? 'p2-green' : 'p2-amber'">{{ trainState }}</span>
        </div>
        <div class="p2-note">火车以规定速度 v₀ = √(gr tanθ) 转弯时，重力和支持力的合力恰好提供向心力，轮缘对内外轨均无侧向挤压；v &gt; v₀ 时外轨受侧向压力，v &lt; v₀ 时内轨受侧向压力。</div>
      </template>

      <template v-else>
        <svg viewBox="0 0 640 220" role="img" aria-label="竖直面圆周运动动画">
          <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
          <circle cx="235" cy="112" :r="vertRpx" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
          <circle cx="235" cy="112" r="5" class="p2-dot"/>
          <line x1="235" y1="112" x2="235" :y2="112 - vertRpx" class="p2-axis p2-dash"/>
          <line
            x1="235"
            y1="112"
            :x2="vertBall.x"
            :y2="vertBall.y"
            class="p2-blue-s"
            :stroke-width="verticalModel === 'rope' ? 2.5 : 5"
          />
          <circle :cx="vertBall.x" :cy="vertBall.y" r="10" class="p2-ball"/>
          <line :x1="vertBall.x" :y1="vertBall.y" :x2="vertBall.x" :y2="vertBall.y + 34" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
          <text :x="vertBall.x + 6" :y="vertBall.y + 32" class="p2-red" font-size="11">mg</text>
          <template v-if="vertOk && vertCur.mag > 0.01">
            <line
              v-if="vertCur.signed >= 0"
              :x1="vertBall.x"
              :y1="vertBall.y"
              :x2="vertBall.x + vertBall.inX * Math.min(70, vertCur.mag * 22)"
              :y2="vertBall.y + vertBall.inY * Math.min(70, vertCur.mag * 22)"
              class="p2-arrow p2-green-s"
              marker-end="url(#p2a-green)"
            />
            <line
              v-else
              :x1="vertBall.x"
              :y1="vertBall.y"
              :x2="vertBall.x - vertBall.inX * Math.min(70, vertCur.mag * 22)"
              :y2="vertBall.y - vertBall.inY * Math.min(70, vertCur.mag * 22)"
              class="p2-arrow p2-amber-s"
              marker-end="url(#p2a-amber)"
            />
            <text
              :x="vertBall.x + vertBall.inX * 82 - 8"
              :y="vertBall.y + vertBall.inY * 82 + 4"
              :class="vertCur.signed >= 0 ? 'p2-green' : 'p2-amber'"
              font-size="11"
            >{{ vertCur.signed >= 0 ? (verticalModel === 'rope' ? 'T' : '拉') : '支持' }}</text>
          </template>
          <rect x="400" y="48" width="220" height="128" rx="10" class="p2-panel" opacity="0.75"/>
          <text x="414" y="72" class="p2-text" font-size="12">L = {{ appL.toFixed(2) }} m，m = 1 kg</text>
          <text x="414" y="96" class="p2-text" font-size="12">最高点 v = {{ appVtop.toFixed(1) }} m/s</text>
          <text x="414" y="120" class="p2-muted" font-size="11">临界 √(gL) = {{ Math.sqrt(g * appL).toFixed(2) }} m/s</text>
          <text x="414" y="144" class="p2-text" font-size="11">当前位置 v = {{ vertCur.v.toFixed(2) }} m/s</text>
          <text x="414" y="164" :class="vertOk ? 'p2-green' : 'p2-red'" font-size="10.5">
            {{ verticalModel === 'rope' ? (vertOk ? '绳拉力/重力提供向心力' : '绳不能提供支持力，不能过最高点') : '杆可提供支持力或拉力' }}
          </text>
        </svg>
        <div class="p2-controls">
          <button type="button" class="p2-btn" :class="{ on: verticalModel === 'rope' }" @click="verticalModel = 'rope'">轻绳模型</button>
          <button type="button" class="p2-btn" :class="{ on: verticalModel === 'rod' }" @click="verticalModel = 'rod'">轻杆模型</button>
        </div>
        <div class="p2-sliders">
          <label><span>半径（杆/绳长）L：{{ appL.toFixed(2) }} m</span><input v-model.number="appL" type="range" min="0.2" max="1" step="0.05" /></label>
          <label><span>最高点速度 v：{{ appVtop.toFixed(1) }} m/s</span><input v-model.number="appVtop" type="range" min="0" max="8" step="0.2" /></label>
        </div>
        <div class="p2-readout">
          <span :class="vertOk ? 'p2-green' : 'p2-red'">{{ vertDesc }}</span>
          <span v-if="vertOk">当前位置杆/绳作用力：{{ vertCur.signed >= 0 ? '指向圆心 ' : '背离圆心 ' }}{{ vertCur.mag.toFixed(2) }} N</span>
          <span v-else>轻绳松弛，小球不能通过最高点</span>
          <span>轻绳最高点：v ≥ √(gL)；轻杆最高点：v ≥ 0</span>
        </div>
        <div class="p2-note">竖直面圆周：轻绳最高点最小速度 v = √(gL)（绳拉力恰好为 0）；轻杆最高点最小速度可以为 0（杆可提供向上的支持力）。动画中按机械能守恒计算各位置的速率与作用力，播放时观察小球过最高点和最低点时作用力的变化。</div>
      </template>
    </template>
    <!-- critical -->
    <template v-else>
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: critType === 'disc' }" @click="critType = 'disc'">水平转盘</button>
        <button type="button" class="p2-btn" :class="{ on: critType === 'drum' }" @click="critType = 'drum'">竖直圆筒</button>
      </div>
      <svg viewBox="0 0 640 220" role="img" aria-label="水平面圆周临界动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <template v-if="critType === 'disc'">
          <ellipse cx="250" cy="112" rx="162" ry="64" class="p2-fill-panel"/>
          <ellipse cx="250" cy="112" rx="162" ry="64" fill="none" class="p2-axis" stroke-width="2"/>
          <line
            v-for="k in 6"
            :key="'spoke' + k"
            x1="250"
            y1="112"
            :x2="250 + 158 * Math.cos(angle + (k * Math.PI) / 3)"
            :y2="112 + 62 * Math.sin(angle + (k * Math.PI) / 3)"
            class="p2-grid"
            stroke-width="1.5"
          />
          <ellipse cx="250" cy="112" :rx="critR * 150" :ry="critR * 150 * 0.3875" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
          <line x1="250" y1="112" :x2="discBlock.x" :y2="discBlock.y" class="p2-axis p2-dash"/>
          <rect
            :x="discBlock.x - 17"
            :y="discBlock.y - 13"
            width="34"
            height="26"
            rx="5"
            :class="slip > 0.02 ? 'p2-fill-red' : 'p2-fill-blue'"
          />
          <line
            :x1="discBlock.x"
            :y1="discBlock.y"
            :x2="discBlock.x + ((250 - discBlock.x) / Math.hypot(250 - discBlock.x, 112 - discBlock.y || 1)) * discFricLen"
            :y2="discBlock.y + ((112 - discBlock.y) / Math.hypot(250 - discBlock.x, 112 - discBlock.y || 1)) * discFricLen"
            class="p2-arrow p2-amber-s"
            marker-end="url(#p2a-amber)"
          />
          <text :x="discBlock.x - 30" :y="discBlock.y - 20" class="p2-amber" font-size="11">f = mω²r</text>
          <text x="430" y="58" class="p2-text" font-size="12">f ≤ μmg → ω ≤ √(μg/r)</text>
          <text x="430" y="84" class="p2-green" font-size="13">ω_max = {{ critOmega.toFixed(2) }} rad/s</text>
          <text x="430" y="110" class="p2-text" font-size="12">当前 ω = {{ omegaNow.toFixed(1) }} rad/s</text>
          <text x="430" y="136" class="p2-text" font-size="12">v_max = ω_max·r = {{ critV.toFixed(2) }} m/s</text>
          <text x="430" y="162" :class="critDiscOk ? 'p2-green' : 'p2-red'" font-size="12">
            {{ critDiscOk ? '静摩擦力足够：随盘一起转动' : '超过临界：物块向外滑动' }}
          </text>
        </template>
        <template v-else>
          <line x1="170" y1="34" x2="170" y2="190" class="p2-axis" stroke-width="3"/>
          <line x1="410" y1="34" x2="410" y2="190" class="p2-axis" stroke-width="3"/>
          <ellipse cx="290" cy="34" rx="120" ry="18" fill="none" class="p2-axis" stroke-width="2"/>
          <ellipse cx="290" cy="190" rx="120" ry="18" fill="none" class="p2-axis" stroke-width="2"/>
          <line x1="170" y1="190" x2="170" y2="210" class="p2-axis" stroke-width="1" opacity="0.25"/>
          <circle
            v-for="k in 4"
            :key="'rim' + k"
            :cx="290 + 120 * Math.cos(angle + ((k - 1) * Math.PI) / 2)"
            :cy="34 + 18 * Math.sin(angle + ((k - 1) * Math.PI) / 2)"
            r="3"
            class="p2-blue"
          />
          <circle
            v-for="k in 4"
            :key="'rimb' + k"
            :cx="290 + 120 * Math.cos(angle + ((k - 1) * Math.PI) / 2)"
            :cy="190 + 18 * Math.sin(angle + ((k - 1) * Math.PI) / 2)"
            r="3"
            class="p2-blue"
          />
          <rect x="382" :y="drumBlockY - 14" width="28" height="28" rx="5" class="p2-fill-blue"/>
          <line :x1="382" :y1="drumBlockY" x2="330" :y2="drumBlockY" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
          <text x="336" :y="drumBlockY - 8" class="p2-green" font-size="11">N = mω²r</text>
          <line x1="396" :y1="drumBlockY" x2="396" :y2="drumBlockY + 30" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
          <text x="404" :y="drumBlockY + 28" class="p2-red" font-size="11">mg</text>
          <line x1="382" :y1="drumBlockY" x2="382" :y2="drumBlockY - drumFricLen" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
          <text x="330" :y="drumBlockY - 24" class="p2-amber" font-size="11">f</text>
          <text x="438" y="58" class="p2-text" font-size="12">mg ≤ μN = μmω²r</text>
          <text x="438" y="84" class="p2-green" font-size="13">ω_min = {{ critOmega.toFixed(2) }} rad/s</text>
          <text x="438" y="110" class="p2-text" font-size="12">当前 ω = {{ omegaNow.toFixed(1) }} rad/s</text>
          <text x="438" y="136" class="p2-text" font-size="12">最大静摩擦 f_max = μN = {{ drumStatic.toFixed(1) }} N</text>
          <text x="438" y="162" :class="critDrumOk ? 'p2-green' : 'p2-red'" font-size="12">
            {{ critDrumOk ? '不滑下：随筒一起转动' : 'ω 太小：物块沿筒壁下滑' }}
          </text>
        </template>
      </svg>
      <div class="p2-sliders">
        <label><span>动摩擦因数 μ：{{ critMu.toFixed(2) }}</span><input v-model.number="critMu" type="range" min="0.1" max="0.8" step="0.05" /></label>
        <label><span>半径 r：{{ critR.toFixed(2) }} m</span><input v-model.number="critR" type="range" min="0.1" max="1" step="0.05" /></label>
        <label><span>当前角速度 ω：{{ omegaNow.toFixed(1) }} rad/s</span><input v-model.number="omegaNow" type="range" min="0" max="10" step="0.1" /></label>
      </div>
      <div class="p2-readout">
        <span v-if="critType === 'disc'">转盘：f = mω²r ≤ μmg → ω ≤ √(μg/r)，r 越大越容易先滑</span>
        <span v-else>圆筒：N = mω²r，mg ≤ μN → ω ≥ √(g/(μr))，角速度太小会滑下</span>
        <span v-if="critType === 'disc'">临界角速度 ω_max = {{ critOmega.toFixed(2) }} rad/s</span>
        <span v-else>临界角速度 ω_min = {{ critOmega.toFixed(2) }} rad/s</span>
      </div>
      <div class="p2-note">水平转盘：物块随盘转动所需向心力由静摩擦力提供，f = mω²r ≤ μmg，临界 ω = √(μg/r)。竖直圆筒：筒壁支持力 N = mω²r，物块不滑下需 mg ≤ μN，即 ω ≥ √(g/(μr))。播放时调节 ω 观察“一起转动”和“滑动/下滑”的分界。</div>
    </template>
  </div>
</template>
