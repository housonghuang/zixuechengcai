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

/* 旋转动画（basic / accel） */
const { speed: playbackSpeed } = usePlaybackSpeed()
const angle = ref(0)
const playing = ref(false)
let raf = 0
let last = 0
function stop() {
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
  angle.value = (angle.value + scalePlaybackDelta(dt * 1.6, playbackSpeed.value)) % (Math.PI * 2)
  raf = requestAnimationFrame(tick)
}
function toggle() {
  if (playing.value) {
    stop()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
onBeforeUnmount(stop)

/* basic */
const bR = ref(0.4)
const bOmega = ref(3)
const bV = computed(() => bOmega.value * bR.value)
const bT = computed(() => (2 * Math.PI) / bOmega.value)
const bN = computed(() => bOmega.value / (2 * Math.PI))
const bDot = computed(() => ({
  x: 220 + bR.value * 130 * Math.cos(angle.value),
  y: 110 - bR.value * 130 * Math.sin(angle.value)
}))
const bTan = computed(() => ({
  x: -Math.sin(angle.value),
  y: -Math.cos(angle.value)
}))

/* force: 圆锥摆 */
const fL = ref(0.8)
const fTheta = ref(37)
const fRad = computed(() => (fTheta.value * Math.PI) / 180)
const fR = computed(() => fL.value * Math.sin(fRad.value))
const fOmega = computed(() => Math.sqrt(g / (fL.value * Math.cos(fRad.value))))
const fT = computed(() => (2 * Math.PI) / fOmega.value)
const fV = computed(() => fOmega.value * fR.value)
const fBall = computed(() => ({ x: 280 + fR.value * 150, y: 40 + fL.value * 100 }))

/* accel */
const aV = ref(4)
const aR = ref(1.5)
const aA = computed(() => (aV.value * aV.value) / aR.value)
const aOmega = computed(() => aV.value / aR.value)
const aT = computed(() => (2 * Math.PI * aR.value) / aV.value)
const aDot = computed(() => ({
  x: 240 + aR.value * 55 * Math.cos(angle.value),
  y: 110 - aR.value * 55 * Math.sin(angle.value)
}))
const aVel = computed(() => ({ x: -Math.sin(angle.value), y: -Math.cos(angle.value) }))
const aAcc = computed(() => ({ x: -Math.cos(angle.value), y: Math.sin(angle.value) }))

/* applications */
const scene = ref<'bridge' | 'valley' | 'train' | 'vertical'>('bridge')
const appV = ref(10)
const appR = ref(40)
const appTheta = ref(10)
const appL = ref(0.5)
const appVtop = ref(3)
const appMass = 1000
const bridgeN = computed(() => appMass * (g - (appV.value * appV.value) / appR.value))
const valleyN = computed(() => appMass * (g + (appV.value * appV.value) / appR.value))
const trainV0 = computed(() => Math.sqrt(g * appR.value * Math.tan((appTheta.value * Math.PI) / 180)))
const trainState = computed(() => {
  const diff = appV.value - trainV0.value
  if (Math.abs(diff) < 0.5) return 'v = v₀：轮缘对内外轨均无侧向挤压'
  return diff > 0 ? 'v > v₀：外轨对轮缘有侧向压力' : 'v < v₀：内轨对轮缘有侧向压力'
})
const verticalModel = ref<'rope' | 'rod'>('rope')
const vertN = computed(() => {
  const m = 1
  const v2 = appVtop.value * appVtop.value
  if (verticalModel.value === 'rope') return m * (v2 / appL.value - g)
  return m * (g - v2 / appL.value)
})
const vertOk = computed(() => (verticalModel.value === 'rope' ? vertN.value >= -1e-9 : true))
const vertDesc = computed(() => {
  if (verticalModel.value === 'rope') {
    if (!vertOk.value) return 'v < √(gL)：轻绳无法提供支持力，小球不能通过最高点'
    return `绳拉力 T = ${vertN.value.toFixed(2)} N（方向向下）`
  }
  const n = vertN.value
  if (Math.abs(n) < 0.01) return 'v = √(gL)：杆对小球无作用力'
  return n > 0 ? `杆对球支持力 N = ${n.toFixed(2)} N（方向向上）` : `杆对球拉力 N = ${(-n).toFixed(2)} N（方向向下）`
})

/* critical */
const critType = ref<'disc' | 'drum'>('disc')
const critMu = ref(0.5)
const critR = ref(0.4)
const critOmega = computed(() =>
  critType.value === 'disc' ? Math.sqrt((critMu.value * g) / critR.value) : Math.sqrt(g / (critMu.value * critR.value))
)
const critV = computed(() => critOmega.value * critR.value)
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">圆周运动 · 动态演示</span>
      <span class="sub">拖动滑块改变半径、角速度、倾角等，观察各物理量与临界条件</span>
    </div>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <marker id="p2a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa"/></marker>
        <marker id="p2a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24"/></marker>
        <marker id="p2a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399"/></marker>
        <marker id="p2a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171"/></marker>
        <marker id="p2a-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker>
      </defs>
    </svg>
    <div class="p2-tabs">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="mode = m.key">
        {{ m.label }}
      </button>
    </div>

    <!-- basic -->
    <template v-if="mode === 'basic'">
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: playing }" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <svg viewBox="0 0 640 220" role="img" aria-label="圆周运动参量">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="220" cy="110" r="130" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
        <line x1="220" y1="110" :x2="bDot.x" :y2="bDot.y" class="p2-blue-s" stroke-width="2.5"/>
        <circle :cx="bDot.x" :cy="bDot.y" r="8" class="p2-ball"/>
        <line :x1="bDot.x" :y1="bDot.y" :x2="bDot.x + bTan.x * 55" :y2="bDot.y + bTan.y * 55" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="bDot.x + 10" :y="bDot.y - 10" class="p2-green" font-size="12">v</text>
        <text x="226" y="106" class="p2-blue" font-size="12">r = {{ bR.toFixed(1) }} m</text>
        <text x="420" y="72" class="p2-text" font-size="13">ω = {{ bOmega.toFixed(1) }} rad/s</text>
        <text x="420" y="98" class="p2-text" font-size="13">v = ωr = {{ bV.toFixed(2) }} m/s</text>
        <text x="420" y="124" class="p2-text" font-size="13">T = 2π/ω = {{ bT.toFixed(2) }} s</text>
        <text x="420" y="150" class="p2-text" font-size="13">n = ω/(2π) = {{ bN.toFixed(2) }} r/s</text>
      </svg>
      <div class="p2-sliders">
        <label><span>半径 r：{{ bR.toFixed(1) }} m</span><input v-model.number="bR" type="range" min="0.2" max="1" step="0.05" /></label>
        <label><span>角速度 ω：{{ bOmega.toFixed(1) }} rad/s</span><input v-model.number="bOmega" type="range" min="0.5" max="6" step="0.1" /></label>
      </div>
      <div class="p2-note">v = ωr = 2πr/T = 2πrn；同轴转动 ω 相同，皮带传动边缘 v 相同。</div>
    </template>

    <!-- force -->
    <template v-else-if="mode === 'force'">
      <svg viewBox="0 0 640 220" role="img" aria-label="圆锥摆向心力">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="140" y1="22" x2="420" y2="22" class="p2-axis" stroke-width="3"/>
        <circle cx="280" cy="22" r="6" class="p2-dot"/>
        <line x1="280" y1="22" :x2="fBall.x" :y2="fBall.y" class="p2-blue-s" stroke-width="2.5"/>
        <circle :cx="fBall.x" :cy="fBall.y" r="10" class="p2-ball"/>
        <ellipse cx="280" :cy="fBall.y" :rx="fR * 150" ry="20" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
        <line :x1="fBall.x" :y1="fBall.y" :x2="fBall.x" :y2="fBall.y + 62" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text :x="fBall.x + 8" :y="fBall.y + 56" class="p2-red" font-size="12">mg</text>
        <line :x1="fBall.x" :y1="fBall.y" :x2="fBall.x - fR * 150 * 0.45" :y2="fBall.y - (fBall.y - 22) * 0.45" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="fBall.x - 46" :y="fBall.y - 24" class="p2-green" font-size="12">T</text>
        <line :x1="fBall.x" :y1="fBall.y" :x2="280" :y2="fBall.y" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="286" :y="fBall.y - 8" class="p2-amber" font-size="12">F向 = mg tanθ</text>
        <line x1="280" y1="22" x2="280" :y2="fBall.y" class="p2-axis" stroke-dasharray="3 4"/>
        <text x="430" y="76" class="p2-text" font-size="13">r = L sinθ = {{ fR.toFixed(2) }} m</text>
        <text x="430" y="102" class="p2-text" font-size="13">ω = √(g/(L cosθ)) = {{ fOmega.toFixed(2) }} rad/s</text>
        <text x="430" y="128" class="p2-text" font-size="13">T = {{ fT.toFixed(2) }} s</text>
        <text x="430" y="154" class="p2-text" font-size="13">v = ωr = {{ fV.toFixed(2) }} m/s</text>
      </svg>
      <div class="p2-sliders">
        <label><span>绳长 L：{{ fL.toFixed(2) }} m</span><input v-model.number="fL" type="range" min="0.3" max="1.5" step="0.05" /></label>
        <label><span>绳与竖直方向夹角 θ：{{ fTheta }}°</span><input v-model.number="fTheta" type="range" min="15" max="70" step="1" /></label>
      </div>
      <div class="p2-note">圆锥摆：竖直方向 T cosθ = mg，水平方向 T sinθ = mω²r，半径 r = L sinθ（不是 L）。</div>
    </template>

    <!-- accel -->
    <template v-else-if="mode === 'accel'">
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: playing }" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <svg viewBox="0 0 640 220" role="img" aria-label="向心加速度方向">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="240" cy="110" :r="aR * 55" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
        <circle cx="240" cy="110" r="5" class="p2-dot"/>
        <line x1="240" y1="110" :x2="aDot.x" :y2="aDot.y" class="p2-blue-s" stroke-width="2"/>
        <circle :cx="aDot.x" :cy="aDot.y" r="8" class="p2-ball"/>
        <line :x1="aDot.x" :y1="aDot.y" :x2="aDot.x + aVel.x * 50" :y2="aDot.y + aVel.y * 50" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="aDot.x + aVel.x * 60" :y="aDot.y + aVel.y * 60" class="p2-green" font-size="12">v</text>
        <line :x1="aDot.x" :y1="aDot.y" :x2="aDot.x + aAcc.x * 50" :y2="aDot.y + aAcc.y * 50" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text :x="aDot.x + aAcc.x * 62" :y="aDot.y + aAcc.y * 62" class="p2-red" font-size="12">a</text>
        <text x="420" y="76" class="p2-text" font-size="13">a = v²/r = {{ aA.toFixed(2) }} m/s²</text>
        <text x="420" y="102" class="p2-text" font-size="13">ω = v/r = {{ aOmega.toFixed(2) }} rad/s</text>
        <text x="420" y="128" class="p2-text" font-size="13">T = 2πr/v = {{ aT.toFixed(2) }} s</text>
        <text x="420" y="154" class="p2-muted" font-size="12">a 始终指向圆心，与 v 垂直</text>
      </svg>
      <div class="p2-sliders">
        <label><span>线速度大小 v：{{ aV.toFixed(1) }} m/s</span><input v-model.number="aV" type="range" min="1" max="10" step="0.2" /></label>
        <label><span>半径 r：{{ aR.toFixed(2) }} m</span><input v-model.number="aR" type="range" min="0.5" max="3" step="0.1" /></label>
      </div>
      <div class="p2-note">向心加速度只改变速度方向；匀速圆周运动 a 大小不变、方向时刻改变，是变加速运动。</div>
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
        <svg viewBox="0 0 640 220" role="img" aria-label="拱形桥与凹形桥">
          <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
          <path v-if="scene === 'bridge'" d="M80,190 Q280,20 480,190" fill="none" class="p2-axis" stroke-width="4"/>
          <path v-else d="M80,30 Q280,200 480,30" fill="none" class="p2-axis" stroke-width="4"/>
          <rect x="240" :y="scene === 'bridge' ? 52 : 78" width="80" height="34" rx="8" class="p2-fill-blue"/>
          <line x1="280" :y1="scene === 'bridge' ? 52 : 112" x2="280" :y2="scene === 'bridge' ? 12 : 170" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
          <text x="290" :y="scene === 'bridge' ? 26 : 164" class="p2-green" font-size="12">N</text>
          <text x="500" y="86" class="p2-text" font-size="13">m = 1000 kg，r = {{ appR }} m</text>
          <text x="500" y="112" class="p2-text" font-size="13">v = {{ appV }} m/s</text>
          <text v-if="scene === 'bridge'" x="500" y="138" class="p2-amber" font-size="13">N = {{ bridgeN.toFixed(0) }} N（{{ bridgeN > 0 ? '失重' : '腾空' }}）</text>
          <text v-else x="500" y="138" class="p2-amber" font-size="13">N = {{ valleyN.toFixed(0) }} N（超重）</text>
        </svg>
        <div class="p2-sliders">
          <label><span>速度 v：{{ appV }} m/s</span><input v-model.number="appV" type="range" min="0" max="30" step="1" /></label>
          <label><span>桥面半径 r：{{ appR }} m</span><input v-model.number="appR" type="range" min="20" max="80" step="5" /></label>
        </div>
        <div class="p2-readout">
          <span v-if="scene === 'bridge'">mg − N = mv²/r；临界速度 v = √(gr) = {{ Math.sqrt(g * appR).toFixed(1) }} m/s</span>
          <span v-else>N − mg = mv²/r；速度越大压力越大</span>
        </div>
      </template>

      <template v-else-if="scene === 'train'">
        <svg viewBox="0 0 640 220" role="img" aria-label="火车转弯">
          <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
          <line x1="70" y1="170" x2="560" y2="170" class="p2-axis" stroke-width="2"/>
          <line x1="70" y1="170" x2="560" y2="170" class="p2-axis" stroke-width="2"/>
          <path d="M110,170 L420,80" class="p2-axis" stroke-width="3"/>
          <line x1="110" y1="170" x2="110" y2="60" class="p2-axis p2-dash"/>
          <rect x="240" y="98" width="70" height="34" rx="6" class="p2-fill-blue" transform="rotate(-14 275 115)"/>
          <text x="80" y="46" class="p2-text" font-size="13">r = {{ appR }} m，θ = {{ appTheta }}°</text>
          <text x="440" y="86" class="p2-text" font-size="13">v₀ = √(gr tanθ)</text>
          <text x="440" y="112" class="p2-green" font-size="13">= {{ trainV0.toFixed(1) }} m/s</text>
          <text x="440" y="138" class="p2-amber" font-size="12">{{ trainState }}</text>
        </svg>
        <div class="p2-sliders">
          <label><span>转弯半径 r：{{ appR }} m</span><input v-model.number="appR" type="range" min="100" max="400" step="10" /></label>
          <label><span>倾角 θ：{{ appTheta }}°</span><input v-model.number="appTheta" type="range" min="5" max="20" step="1" /></label>
          <label><span>火车速度 v：{{ appV }} m/s</span><input v-model.number="appV" type="range" min="0" max="50" step="1" /></label>
        </div>
        <div class="p2-readout"><span>规定速度 v₀ = {{ trainV0.toFixed(1) }} m/s（{{ (trainV0 * 3.6).toFixed(0) }} km/h）</span></div>
      </template>

      <template v-else>
        <svg viewBox="0 0 640 220" role="img" aria-label="竖直面圆周运动">
          <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
          <circle cx="260" cy="110" :r="appL * 120" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
          <circle cx="260" cy="110" r="5" class="p2-dot"/>
          <line x1="260" y1="110" x2="260" :y2="110 - appL * 120" class="p2-blue-s" :stroke-width="verticalModel === 'rope' ? 2.5 : 5"/>
          <circle cx="260" :cy="110 - appL * 120" r="10" class="p2-ball"/>
          <line x1="260" :y1="110 - appL * 120" x2="260" :y2="110 - appL * 120 + 52" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
          <text x="272" :y="110 - appL * 120 + 46" class="p2-red" font-size="12">mg</text>
          <text x="430" y="76" class="p2-text" font-size="13">L = {{ appL.toFixed(2) }} m，v = {{ appVtop.toFixed(1) }} m/s</text>
          <text x="430" y="102" class="p2-text" font-size="13">临界 √(gL) = {{ Math.sqrt(g * appL).toFixed(2) }} m/s</text>
          <text x="430" y="128" :class="vertOk ? 'p2-green' : 'p2-red'" font-size="12">{{ vertDesc }}</text>
        </svg>
        <div class="p2-controls">
          <button type="button" class="p2-btn" :class="{ on: verticalModel === 'rope' }" @click="verticalModel = 'rope'">轻绳模型</button>
          <button type="button" class="p2-btn" :class="{ on: verticalModel === 'rod' }" @click="verticalModel = 'rod'">轻杆模型</button>
        </div>
        <div class="p2-sliders">
          <label><span>半径（杆/绳长）L：{{ appL.toFixed(2) }} m</span><input v-model.number="appL" type="range" min="0.2" max="1" step="0.05" /></label>
          <label><span>最高点速度 v：{{ appVtop.toFixed(1) }} m/s</span><input v-model.number="appVtop" type="range" min="0" max="8" step="0.2" /></label>
        </div>
      </template>
    </template>

    <!-- critical -->
    <template v-else>
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: critType === 'disc' }" @click="critType = 'disc'">水平转盘</button>
        <button type="button" class="p2-btn" :class="{ on: critType === 'drum' }" @click="critType = 'drum'">竖直圆筒</button>
      </div>
      <svg viewBox="0 0 640 220" role="img" aria-label="水平面圆周临界">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <template v-if="critType === 'disc'">
          <ellipse cx="280" cy="110" rx="170" ry="62" fill="none" class="p2-axis" stroke-width="2"/>
          <ellipse cx="280" cy="110" rx="90" ry="34" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
          <rect x="350" y="96" width="36" height="28" rx="4" class="p2-fill-blue"/>
          <line x1="368" y1="110" x2="290" y2="110" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
          <text x="300" y="100" class="p2-amber" font-size="12">f = mω²r</text>
          <line x1="280" y1="110" x2="368" y2="110" class="p2-axis" stroke-dasharray="4 4"/>
          <text x="310" y="132" class="p2-muted" font-size="12">r</text>
          <text x="480" y="90" class="p2-text" font-size="13">f ≤ μmg</text>
          <text x="480" y="116" class="p2-green" font-size="13">ω_max = {{ critOmega.toFixed(2) }} rad/s</text>
          <text x="480" y="142" class="p2-text" font-size="12">v_max = {{ critV.toFixed(2) }} m/s</text>
        </template>
        <template v-else>
          <line x1="160" y1="34" x2="160" y2="190" class="p2-axis" stroke-width="3"/>
          <line x1="400" y1="34" x2="400" y2="190" class="p2-axis" stroke-width="3"/>
          <ellipse cx="280" cy="46" rx="120" ry="18" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
          <rect x="362" y="96" width="34" height="32" rx="4" class="p2-fill-blue"/>
          <line x1="362" y1="112" x2="290" y2="112" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
          <text x="296" y="102" class="p2-green" font-size="12">N = mω²r</text>
          <line x1="380" y1="128" x2="380" y2="172" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
          <text x="388" y="164" class="p2-red" font-size="12">mg</text>
          <line x1="380" y1="96" x2="380" y2="58" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
          <text x="388" y="70" class="p2-amber" font-size="12">f</text>
          <text x="450" y="100" class="p2-text" font-size="13">mg ≤ μN = μmω²r</text>
          <text x="450" y="126" class="p2-green" font-size="13">ω_min = {{ critOmega.toFixed(2) }} rad/s</text>
        </template>
      </svg>
      <div class="p2-sliders">
        <label><span>动摩擦因数 μ：{{ critMu.toFixed(2) }}</span><input v-model.number="critMu" type="range" min="0.1" max="0.8" step="0.05" /></label>
        <label><span>半径 r：{{ critR.toFixed(2) }} m</span><input v-model.number="critR" type="range" min="0.1" max="1" step="0.05" /></label>
      </div>
      <div class="p2-readout">
        <span v-if="critType === 'disc'">转盘：ω ≤ √(μg/r)，r 越大越容易先滑</span>
        <span v-else>圆筒：ω ≥ √(g/(μr))，角速度太小会滑下</span>
      </div>
    </template>
  </div>
</template>
