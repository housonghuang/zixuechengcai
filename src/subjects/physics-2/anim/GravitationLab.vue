<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const props = defineProps<{ initialMode?: string }>()

type Mode = 'planets' | 'law' | 'achievements' | 'spaceflight' | 'relativity' | 'binary'
const modes: { key: Mode; label: string }[] = [
  { key: 'planets', label: '开普勒行星运动' },
  { key: 'law', label: '万有引力定律' },
  { key: 'achievements', label: '天体质量与密度' },
  { key: 'spaceflight', label: '卫星运行规律' },
  { key: 'relativity', label: '相对论时空观' },
  { key: 'binary', label: '双星模型' }
]
const mode = ref<Mode>(modes.some((m) => m.key === props.initialMode) ? (props.initialMode as Mode) : 'planets')
watch(
  () => props.initialMode,
  (v) => {
    if (v && modes.some((m) => m.key === v)) mode.value = v as Mode
  }
)
watch(mode, () => stop())

const G = 6.67e-11
const GM_EARTH = 3.986e14
const R_EARTH = 6.4e6

/* planets: 开普勒第二定律动画 */
const { speed: playbackSpeed } = usePlaybackSpeed()
const nu = ref(0.4)
const playing = ref(false)
let raf = 0
let last = 0
const KEP_A = 150
const KEP_E = 0.5
const KEP_SUN = { x: 230, y: 110 }
const kepR = computed(() => (KEP_A * (1 - KEP_E ** 2)) / (1 + KEP_E * Math.cos(nu.value)))
const kepPlanet = computed(() => ({
  x: KEP_SUN.x + kepR.value * Math.cos(nu.value),
  y: KEP_SUN.y - kepR.value * Math.sin(nu.value)
}))
const kepEllipse = computed(() => ({
  cx: KEP_SUN.x + KEP_A * KEP_E,
  cy: KEP_SUN.y,
  rx: KEP_A,
  ry: KEP_A * Math.sqrt(1 - KEP_E ** 2)
}))
const kepRatio = computed(() => kepR.value / (KEP_A * (1 - KEP_E)))
const kepSpeedRatio = computed(() => (KEP_A * (1 - KEP_E)) / kepR.value)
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
  const scale = kepR.value / KEP_A
  nu.value = (nu.value + scalePlaybackDelta((dt * 0.9) / (scale * scale), playbackSpeed.value)) % (Math.PI * 2)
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

/* law */
const lawM1 = ref(4)
const lawM2 = ref(2)
const lawR = ref(3)
const lawF = computed(() => (G * lawM1.value * lawM2.value) / (lawR.value * lawR.value))

/* achievements */
const achR = ref(2)
const achT = ref(6)
const achM = computed(() => {
  const r = achR.value * R_EARTH
  const T = achT.value * 3600
  return (4 * Math.PI ** 2 * r ** 3) / (G * T ** 2)
})
const achRho = computed(() => {
  const vol = (4 / 3) * Math.PI * R_EARTH ** 3
  return achM.value / vol
})

/* spaceflight */
const spR = ref(2)
const spV = computed(() => Math.sqrt(GM_EARTH / (spR.value * R_EARTH)) / 1000)
const spT = computed(() => {
  const r = spR.value * R_EARTH
  return (2 * Math.PI * Math.sqrt(r ** 3 / GM_EARTH)) / 60
})

/* relativity */
const relBeta = ref(0.6)
const relGamma = computed(() => 1 / Math.sqrt(1 - relBeta.value ** 2))
const relL = computed(() => 1 / relGamma.value)
const relDt = computed(() => relGamma.value)

/* binary */
const binM1 = ref(3)
const binM2 = ref(1)
const binL = ref(6)
const binR1 = computed(() => (binM2.value / (binM1.value + binM2.value)) * binL.value)
const binR2 = computed(() => (binM1.value / (binM1.value + binM2.value)) * binL.value)
const binT = computed(() => 2 * Math.PI * Math.sqrt(binL.value ** 3 / (binM1.value + binM2.value)))
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">万有引力与航天 · 动态演示</span>
      <span class="sub">调节轨道半径、质量、速度等，观察规律与数量变化</span>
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

    <!-- planets -->
    <template v-if="mode === 'planets'">
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: playing }" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <svg viewBox="0 0 640 220" role="img" aria-label="开普勒行星运动">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <ellipse :cx="kepEllipse.cx" :cy="kepEllipse.cy" :rx="kepEllipse.rx" :ry="kepEllipse.ry" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
        <circle :cx="KEP_SUN.x" :cy="KEP_SUN.y" r="18" class="p2-amber"/>
        <text :x="KEP_SUN.x - 20" :y="KEP_SUN.y + 36" class="p2-amber" font-size="12">太阳（焦点）</text>
        <line :x1="KEP_SUN.x" :y1="KEP_SUN.y" :x2="kepPlanet.x" :y2="kepPlanet.y" class="p2-blue-s" stroke-width="2" stroke-dasharray="4 4"/>
        <circle :cx="kepPlanet.x" :cy="kepPlanet.y" r="8" class="p2-ball"/>
        <text x="420" y="70" class="p2-text" font-size="13">r / r近 = {{ kepRatio.toFixed(2) }}</text>
        <text x="420" y="96" class="p2-text" font-size="13">v / v近 = {{ kepSpeedRatio.toFixed(2) }}</text>
        <text x="420" y="122" class="p2-muted" font-size="12">相等时间扫过相等面积</text>
        <text x="420" y="148" class="p2-muted" font-size="12">近日点 v 最大，远日点 v 最小</text>
      </svg>
      <div class="p2-note">开普勒第二定律（面积定律）：行星与太阳连线在相等时间内扫过相等面积，所以近日点速率大、远日点速率小。</div>
    </template>

    <!-- law -->
    <template v-else-if="mode === 'law'">
      <svg viewBox="0 0 640 220" role="img" aria-label="万有引力定律">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="190" cy="110" :r="18 + lawM1 * 2.5" class="p2-fill-blue"/>
        <text x="176" y="114" class="p2-text" font-size="12">m₁</text>
        <circle cx="470" cy="110" :r="14 + lawM2 * 2.5" class="p2-fill-blue"/>
        <text x="458" y="114" class="p2-text" font-size="12">m₂</text>
        <line x1="230" y1="110" x2="290" y2="110" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <line x1="430" y1="110" x2="370" y2="110" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <line x1="230" y1="150" x2="430" y2="150" class="p2-axis p2-dash"/>
        <text x="300" y="170" class="p2-muted" font-size="12">r = {{ lawR }}（相对单位）</text>
        <text x="300" y="50" class="p2-text" font-size="13">F = G m₁m₂ / r²</text>
        <text x="300" y="76" class="p2-green" font-size="13">F = {{ lawF.toExponential(2) }} N</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m₁：{{ lawM1 }} kg</span><input v-model.number="lawM1" type="range" min="1" max="10" step="1" /></label>
        <label><span>质量 m₂：{{ lawM2 }} kg</span><input v-model.number="lawM2" type="range" min="1" max="10" step="1" /></label>
        <label><span>距离 r：{{ lawR }} m</span><input v-model.number="lawR" type="range" min="1" max="10" step="0.5" /></label>
      </div>
      <div class="p2-note">F 与两质量乘积成正比，与距离平方成反比；r 是两球心间距离，不是半径。</div>
    </template>

    <!-- achievements -->
    <template v-else-if="mode === 'achievements'">
      <svg viewBox="0 0 640 220" role="img" aria-label="天体质量与密度">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="260" cy="110" r="46" class="p2-fill-blue"/>
        <text x="236" y="114" class="p2-text" font-size="12">中心天体</text>
        <circle cx="260" cy="110" :r="46 + (achR - 1) * 16" fill="none" class="p2-green-s" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle :cx="260 + 46 + (achR - 1) * 16" cy="110" r="8" class="p2-ball"/>
        <line x1="260" y1="110" :x2="260 + 46 + (achR - 1) * 16" y2="110" class="p2-amber-s" stroke-width="2"/>
        <text x="300" y="100" class="p2-amber" font-size="12">r = {{ achR }}R</text>
        <text x="420" y="76" class="p2-text" font-size="13">M = 4π²r³/(GT²)</text>
        <text x="420" y="102" class="p2-green" font-size="13">M = {{ (achM / 1e24).toFixed(2) }}×10²⁴ kg</text>
        <text x="420" y="128" class="p2-text" font-size="13">ρ = {{ (achRho / 1000).toFixed(2) }}×10³ kg/m³</text>
      </svg>
      <div class="p2-sliders">
        <label><span>轨道半径 r：{{ achR }} R地</span><input v-model.number="achR" type="range" min="1" max="8" step="0.5" /></label>
        <label><span>周期 T：{{ achT }} h</span><input v-model.number="achT" type="range" min="1" max="24" step="1" /></label>
      </div>
      <div class="p2-note">环绕法求中心天体质量 M = 4π²r³/(GT²)；密度 ρ = M/[(4/3)πR³]；r ≈ R（近地卫星）时 ρ = 3π/(GT²)。</div>
    </template>

    <!-- spaceflight -->
    <template v-else-if="mode === 'spaceflight'">
      <svg viewBox="0 0 640 220" role="img" aria-label="卫星运行规律">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="250" cy="110" r="40" class="p2-fill-blue"/>
        <text x="226" y="114" class="p2-text" font-size="12">地球</text>
        <circle cx="250" cy="110" :r="40 * spR" fill="none" class="p2-green-s" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="250" cy="110" r="40" fill="none" class="p2-amber-s" stroke-width="1.5" stroke-dasharray="3 4"/>
        <circle :cx="250 + 40 * spR" cy="110" r="8" class="p2-ball"/>
        <line x1="250" y1="110" :x2="250 + 40 * spR" y2="110" class="p2-amber-s" stroke-width="2"/>
        <text x="270" y="100" class="p2-amber" font-size="12">r = {{ spR }}R</text>
        <text x="420" y="70" class="p2-text" font-size="13">v = √(GM/r) = {{ spV.toFixed(2) }} km/s</text>
        <text x="420" y="96" class="p2-text" font-size="13">T = 2π√(r³/GM) = {{ spT.toFixed(1) }} min</text>
        <text x="420" y="122" class="p2-green" font-size="13">v₁ = 7.9 km/s（r = R 时）</text>
        <text x="420" y="148" class="p2-muted" font-size="12">高轨低速大周期</text>
      </svg>
      <div class="p2-sliders">
        <label><span>轨道半径 r：{{ spR }} R地</span><input v-model.number="spR" type="range" min="1" max="7" step="0.1" /></label>
      </div>
      <div class="p2-readout">
        <span>v = {{ spV.toFixed(2) }} km/s</span>
        <span>T = {{ spT.toFixed(1) }} min</span>
        <span>{{ spR === 1 ? '近地卫星（第一宇宙速度）' : spR > 6 ? '高轨：低速、大周期' : '轨道越高，v 越小、T 越大' }}</span>
      </div>
    </template>

    <!-- relativity -->
    <template v-else-if="mode === 'relativity'">
      <svg viewBox="0 0 640 220" role="img" aria-label="相对论长度收缩与时间延缓">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="110" y="54" width="260" height="28" rx="8" class="p2-fill-panel"/>
        <text x="180" y="74" class="p2-muted" font-size="12">静止长度 l₀ = 1 m</text>
        <rect x="110" y="104" :width="260 * relL" height="28" rx="8" class="p2-fill-blue"/>
        <text :x="120 + 260 * relL" y="124" class="p2-green" font-size="12">运动长度 l = {{ relL.toFixed(3) }} m</text>
        <line x1="110" y1="170" x2="330" y2="170" class="p2-arrow p2-amber-s" stroke-width="3" marker-end="url(#p2a-amber)"/>
        <text x="340" y="174" class="p2-amber" font-size="13">v = {{ relBeta.toFixed(2) }} c</text>
        <text x="430" y="70" class="p2-text" font-size="13">γ = 1/√(1−v²/c²)</text>
        <text x="430" y="96" class="p2-green" font-size="13">γ = {{ relGamma.toFixed(3) }}</text>
        <text x="430" y="122" class="p2-text" font-size="13">l = l₀/γ = {{ relL.toFixed(3) }} m</text>
        <text x="430" y="148" class="p2-text" font-size="13">Δt = γΔt₀ = {{ relDt.toFixed(3) }} s</text>
      </svg>
      <div class="p2-sliders">
        <label><span>飞船速度 v / c：{{ relBeta.toFixed(2) }}</span><input v-model.number="relBeta" type="range" min="0" max="0.99" step="0.01" /></label>
      </div>
      <div class="p2-note">v 越接近光速，γ 越大：沿运动方向长度收缩越明显，运动的时钟走得越慢；低速时 γ ≈ 1，回到牛顿力学。</div>
    </template>

    <!-- binary -->
    <template v-else>
      <svg viewBox="0 0 640 220" role="img" aria-label="双星模型">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="80" y1="110" x2="560" y2="110" class="p2-axis" stroke-width="2"/>
        <circle :cx="280 - (binR1 / binL) * 170" cy="110" :r="10 + binM1 * 2" class="p2-amber"/>
        <text :x="280 - (binR1 / binL) * 170 - 10" y="80" class="p2-amber" font-size="12">m₁</text>
        <circle :cx="280 + (binR2 / binL) * 170" cy="110" :r="8 + binM2 * 2" class="p2-blue"/>
        <text :x="280 + (binR2 / binL) * 170 - 6" y="80" class="p2-blue" font-size="12">m₂</text>
        <circle cx="280" cy="110" r="5" class="p2-dot"/>
        <text x="286" y="132" class="p2-muted" font-size="12">O</text>
        <line :x1="280 - (binR1 / binL) * 170" y1="146" x2="280" y2="146" class="p2-amber-s" stroke-width="2"/>
        <text :x="280 - (binR1 / binL) * 85 - 8" y="164" class="p2-amber" font-size="12">r₁</text>
        <line x1="280" y1="146" :x2="280 + (binR2 / binL) * 170" y2="146" class="p2-blue-s" stroke-width="2"/>
        <text :x="280 + (binR2 / binL) * 85 - 8" y="164" class="p2-blue" font-size="12">r₂</text>
        <text x="420" y="60" class="p2-text" font-size="13">r₁ = {{ binR1.toFixed(2) }}，r₂ = {{ binR2.toFixed(2) }}</text>
        <text x="420" y="86" class="p2-text" font-size="13">r₁ + r₂ = L = {{ binL }}</text>
        <text x="420" y="112" class="p2-green" font-size="13">T = 2π√(L³/(G(m₁+m₂)))</text>
        <text x="420" y="138" class="p2-muted" font-size="12">质量大的半径小，ω、T 相同</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m₁：{{ binM1 }}（相对单位）</span><input v-model.number="binM1" type="range" min="1" max="5" step="0.5" /></label>
        <label><span>质量 m₂：{{ binM2 }}（相对单位）</span><input v-model.number="binM2" type="range" min="1" max="5" step="0.5" /></label>
        <label><span>两星间距 L：{{ binL }}</span><input v-model.number="binL" type="range" min="2" max="10" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>r₁ : r₂ = m₂ : m₁ = {{ (binR1 / binR2).toFixed(2) }}</span>
        <span>周期 T = {{ binT.toFixed(2) }}（相对单位）</span>
      </div>
    </template>
  </div>
</template>
