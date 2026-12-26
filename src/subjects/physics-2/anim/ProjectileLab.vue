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

/* ---------- 曲线运动 ---------- */
const curveAngle = ref(60)
const curveSpeedChange = computed(() => {
  const a = curveAngle.value
  if (a < 89) return { text: '夹角为锐角：速率增大', cls: 'p2-green' }
  if (a > 91) return { text: '夹角为钝角：速率减小', cls: 'p2-red' }
  return { text: '夹角为直角：速率不变', cls: 'p2-amber' }
})
const curveF = computed(() => {
  const rad = (curveAngle.value * Math.PI) / 180
  return { x: 260 + 100 * Math.cos(rad), y: 110 - 100 * Math.sin(rad) }
})

/* ---------- 小船渡河 ---------- */
const boatV = ref(4)
const riverV = ref(3)
const riverD = 120
const boatShortTime = computed(() => riverD / boatV.value)
const boatCanCross = computed(() => boatV.value > riverV.value)
const boatMinDisp = computed(() => (boatCanCross.value ? riverD : (riverD * riverV.value) / boatV.value))
const boatMinDispTime = computed(() => {
  if (boatCanCross.value) return riverD / Math.sqrt(boatV.value ** 2 - riverV.value ** 2)
  return (riverD * riverV.value) / (boatV.value * Math.sqrt(riverV.value ** 2 - boatV.value ** 2))
})
const boatDrift = computed(() => riverV.value * boatShortTime.value)

/* ---------- 平抛实验 ---------- */
const expV0 = ref(2)
const expPoints = computed(() => {
  const pts: { t: number; x: number; y: number }[] = []
  for (let i = 0; i <= 5; i++) {
    const t = i * 0.1
    pts.push({ t, x: expV0.value * t, y: 0.5 * g * t * t })
  }
  return pts
})
const expScaleX = (x: number) => 90 + x * 70
const expScaleY = (y: number) => 30 + y * 120

/* ---------- 平抛运动（可播放） ---------- */
const projV0 = ref(15)
const projH = ref(20)
const projT = computed(() => Math.sqrt((2 * projH.value) / g))
const projX = computed(() => projV0.value * projT.value)
const projVy = computed(() => g * projT.value)
const projVland = computed(() => Math.sqrt(projV0.value ** 2 + projVy.value ** 2))
const projScaleX = computed(() => 520 / Math.max(1, projX.value))
const projScaleY = computed(() => 140 / Math.max(1, projH.value))
const { speed: playbackSpeed } = usePlaybackSpeed()
const projTcur = ref(0)
const projPlaying = ref(false)
let projRaf = 0
let projLast = 0
function stopProj() {
  projPlaying.value = false
  if (projRaf) cancelAnimationFrame(projRaf)
  projRaf = 0
  projLast = 0
}
function projTick(now: number) {
  if (!projPlaying.value) return
  if (!projLast) projLast = now
  const dt = Math.min(0.05, (now - projLast) / 1000)
  projLast = now
  projTcur.value += scalePlaybackDelta(dt * 0.8, playbackSpeed.value)
  if (projTcur.value >= projT.value) {
    projTcur.value = projT.value
    stopProj()
    return
  }
  projRaf = requestAnimationFrame(projTick)
}
function toggleProj() {
  if (projPlaying.value) {
    stopProj()
    return
  }
  if (projTcur.value >= projT.value - 1e-6) projTcur.value = 0
  projPlaying.value = true
  projLast = 0
  projRaf = requestAnimationFrame(projTick)
}
function resetProj() {
  stopProj()
  projTcur.value = 0
}
const projBall = computed(() => ({
  x: 70 + projV0.value * projTcur.value * projScaleX.value,
  y: 40 + 0.5 * g * projTcur.value ** 2 * projScaleY.value
}))
const projPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = (projT.value * i) / 40
    pts.push(`${(70 + projV0.value * t * projScaleX.value).toFixed(1)},${(40 + 0.5 * g * t * t * projScaleY.value).toFixed(1)}`)
  }
  return pts.join(' ')
})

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
const incTipX = 120
const incTipY = 180
const incEndX = 540
const incEndY = computed(() => incTipY - (incEndX - incTipX) * Math.tan(incRad.value))
const incCurve = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 30; i++) {
    const t = (incT.value * i) / 30
    const x = incV0.value * t
    const y = 0.5 * g * t * t
    pts.push(`${(incTipX + x * 14).toFixed(1)},${(incTipY - y * 14).toFixed(1)}`)
  }
  return pts.join(' ')
})

onBeforeUnmount(stopProj)
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">抛体运动 · 动态演示</span>
      <span class="sub">拖动滑块改变条件，观察轨迹、速度与临界变化</span>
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

    <!-- 曲线运动 -->
    <template v-if="mode === 'curve'">
      <svg viewBox="0 0 640 220" role="img" aria-label="曲线运动条件">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M70,170 Q300,20 560,80" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="260" cy="110" r="8" class="p2-dot"/>
        <line x1="260" y1="110" x2="390" y2="72" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="396" y="68" class="p2-green" font-size="12">v（切线方向）</text>
        <line x1="260" y1="110" :x2="curveF.x" :y2="curveF.y" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text :x="curveF.x + 6" :y="curveF.y" class="p2-amber" font-size="12">F合</text>
        <path :d="`M 260 110 A 100 100 0 0 0 ${260 + 100 * Math.cos((curveAngle * Math.PI) / 180)} ${110 - 100 * Math.sin((curveAngle * Math.PI) / 180)}`" fill="none" class="p2-muted" stroke-width="1.5"/>
        <text x="340" y="150" class="p2-text" font-size="12">α = {{ curveAngle }}°</text>
        <text x="70" y="30" class="p2-muted" font-size="12">轨迹弯曲方向：合力指向凹侧</text>
      </svg>
      <div class="p2-sliders">
        <label><span>合力与速度夹角 α：{{ curveAngle }}°</span><input v-model.number="curveAngle" type="range" min="0" max="180" step="5" /></label>
      </div>
      <div class="p2-readout">
        <span :class="curveSpeedChange.cls">{{ curveSpeedChange.text }}</span>
        <span>轨迹：{{ curveAngle === 0 || curveAngle === 180 ? '直线（共线）' : '曲线（不共线）' }}</span>
      </div>
      <div class="p2-note">合力与速度不共线时物体做曲线运动；夹角锐角加速、钝角减速、直角速率不变。</div>
    </template>

    <!-- 小船渡河 -->
    <template v-else-if="mode === 'compose'">
      <svg viewBox="0 0 640 220" role="img" aria-label="小船渡河">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="40" y1="45" x2="600" y2="45" class="p2-axis" stroke-width="2"/>
        <line x1="40" y1="185" x2="600" y2="185" class="p2-axis" stroke-width="2"/>
        <text x="48" y="36" class="p2-muted" font-size="12">对岸</text>
        <text x="48" y="206" class="p2-muted" font-size="12">出发岸</text>
        <rect x="128" y="136" width="30" height="14" rx="4" class="p2-fill-blue"/>
        <line x1="150" y1="140" :x2="150 + riverV * 22" y2="140" class="p2-arrow p2-orange-s" marker-end="url(#p2a-orange)"/>
        <text :x="156 + riverV * 22" y="134" class="p2-orange" font-size="12">v水 = {{ riverV }} m/s</text>
        <line x1="143" y1="136" x2="143" :y2="136 - boatV * 22" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="78" :y="128 - boatV * 18" class="p2-green" font-size="12">v船 = {{ boatV }} m/s</text>
        <line x1="143" y1="136" :x2="150 + riverV * 22" :y2="136 - boatV * 22" class="p2-arrow p2-blue-s" stroke-dasharray="5 4" marker-end="url(#p2a-blue)"/>
        <line x1="520" y1="45" x2="520" y2="185" class="p2-axis p2-dash" stroke-width="1.5"/>
        <text x="528" y="120" class="p2-text" font-size="12">d = {{ riverD }} m</text>
        <text x="330" y="100" class="p2-text" font-size="12">最短时间：t = d/v船 = {{ boatShortTime.toFixed(1) }} s</text>
        <text x="330" y="126" class="p2-muted" font-size="12">此时沿河漂移 x = v水t = {{ boatDrift.toFixed(1) }} m</text>
      </svg>
      <div class="p2-sliders">
        <label><span>船在静水中速度 v船：{{ boatV }} m/s</span><input v-model.number="boatV" type="range" min="1" max="8" step="0.5" /></label>
        <label><span>水流速度 v水：{{ riverV }} m/s</span><input v-model.number="riverV" type="range" min="1" max="8" step="0.5" /></label>
      </div>
      <div class="p2-readout">
        <span>最短时间：{{ boatShortTime.toFixed(1) }} s</span>
        <span>最短位移：{{ boatMinDisp.toFixed(1) }} m</span>
        <span>最短位移渡河时间：{{ boatMinDispTime.toFixed(1) }} s</span>
        <span>{{ boatCanCross ? 'v船 > v水：可垂直河岸渡河' : 'v船 < v水：合速度不能垂直河岸' }}</span>
      </div>
      <div class="p2-note">最短时间时船头垂直河岸；最短位移要先比较 v船 与 v水：v船 > v水 时 s_min = d，否则 s_min = d·v水/v船。</div>
    </template>

    <!-- 平抛实验 -->
    <template v-else-if="mode === 'experiment'">
      <svg viewBox="0 0 640 220" role="img" aria-label="平抛实验描迹">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="30" x2="90" y2="200" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="90" y1="30" x2="600" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="76" y="26" class="p2-muted" font-size="12">O</text>
        <text x="68" y="196" class="p2-muted" font-size="12">y</text>
        <text x="580" y="24" class="p2-muted" font-size="12">x</text>
        <polyline :points="expPoints.map((p) => expScaleX(p.x) + ',' + expScaleY(p.y)).join(' ')" fill="none" class="p2-blue-s" stroke-width="2" stroke-dasharray="5 4"/>
        <g v-for="(p, i) in expPoints" :key="i">
          <circle :cx="expScaleX(p.x)" :cy="expScaleY(p.y)" r="5" class="p2-dot"/>
          <text :x="expScaleX(p.x) + 8" :y="expScaleY(p.y) - 6" class="p2-muted" font-size="10">{{ (p.t).toFixed(1) }}s</text>
        </g>
        <text x="330" y="70" class="p2-text" font-size="12">相邻像点时间间隔 T = 0.1 s</text>
        <text x="330" y="94" class="p2-text" font-size="12">水平间距相等：x = v₀T</text>
        <text x="330" y="118" class="p2-text" font-size="12">竖直间距差：Δy = gT² = 0.10 m</text>
      </svg>
      <div class="p2-sliders">
        <label><span>初速度 v₀：{{ expV0.toFixed(1) }} m/s</span><input v-model.number="expV0" type="range" min="1" max="4" step="0.1" /></label>
      </div>
      <div class="p2-readout">
        <span>每 0.1 s 水平位移：{{ (expV0 * 0.1).toFixed(2) }} m</span>
        <span>每 0.1 s 竖直位移差：0.10 m</span>
        <span>v₀ = x/T</span>
      </div>
      <div class="p2-note">频闪照片上相邻像点时间间隔相等：水平间距相等说明水平方向匀速，竖直间距差恒定（Δy = gT²）说明竖直方向匀加速。</div>
    </template>

    <!-- 平抛运动规律 -->
    <template v-else-if="mode === 'projectile'">
      <div class="p2-controls">
        <button type="button" class="p2-btn" :class="{ on: projPlaying }" @click="toggleProj">
          {{ projPlaying ? '暂停' : '播放' }}
        </button>
        <button type="button" class="p2-btn" @click="resetProj">重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <svg viewBox="0 0 640 220" role="img" aria-label="平抛运动动画">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="70" y1="40" x2="70" y2="200" class="p2-axis" stroke-width="2"/>
        <line x1="70" y1="180" x2="620" y2="180" class="p2-axis" stroke-width="2"/>
        <polyline :points="projPath" fill="none" class="p2-blue-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle :cx="projBall.x" :cy="projBall.y" r="8" class="p2-ball"/>
        <line :x1="projBall.x" :y1="projBall.y" :x2="projBall.x + projV0 * 3 * projScaleX" :y2="projBall.y" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <line :x1="projBall.x" :y1="projBall.y" :x2="projBall.x" :y2="projBall.y + g * projTcur * 3 * projScaleY" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="80" y="34" class="p2-muted" font-size="12">O</text>
        <text x="80" y="200" class="p2-muted" font-size="12">v₀ 水平，竖直自由落体</text>
        <text x="420" y="36" class="p2-text" font-size="12">t = {{ projTcur.toFixed(2) }} s / {{ projT.toFixed(2) }} s</text>
      </svg>
      <div class="p2-sliders">
        <label><span>初速度 v₀：{{ projV0 }} m/s</span><input v-model.number="projV0" type="range" min="5" max="30" step="1" /></label>
        <label><span>抛出高度 h：{{ projH }} m</span><input v-model.number="projH" type="range" min="5" max="45" step="1" /></label>
      </div>
      <div class="p2-readout">
        <span>飞行时间 t = √(2h/g) = {{ projT.toFixed(2) }} s</span>
        <span>水平射程 x = {{ projX.toFixed(1) }} m</span>
        <span>落地竖直分速度 v_y = {{ projVy.toFixed(1) }} m/s</span>
        <span>落地速度 v = {{ projVland.toFixed(1) }} m/s</span>
        <span>tanθ = v_y/v₀ = {{ (projVy / projV0).toFixed(2) }}</span>
      </div>
      <div class="p2-note">飞行时间只由高度决定；速度偏角 tanθ = gt/v₀ = 2tanα（位移偏角）；落地速度由 v₀ 和 h 共同决定。</div>
    </template>

    <!-- 平抛与斜面 -->
    <template v-else>
      <svg viewBox="0 0 640 220" role="img" aria-label="平抛与斜面">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="80" y1="190" x2="600" y2="190" class="p2-axis" stroke-width="2"/>
        <line :x1="incTipX" :y1="incTipY" :x2="incEndX" :y2="incEndY" class="p2-axis" stroke-width="2.5"/>
        <text x="150" y="180" class="p2-muted" font-size="12">θ = {{ incTheta }}°</text>
        <circle :cx="incTipX" :cy="incTipY" r="7" class="p2-ball"/>
        <line :x1="incTipX" :y1="incTipY" :x2="incTipX + 70" :y2="incTipY" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="incTipX + 20" :y="incTipY + 18" class="p2-green" font-size="12">v₀ = {{ incV0 }} m/s</text>
        <polyline :points="incCurve" fill="none" class="p2-blue-s" stroke-width="3"/>
        <text x="360" y="40" class="p2-text" font-size="12">{{ incHit === 'land' ? '落回斜面：位移偏角 = θ' : '垂直撞斜面：速度偏角与 θ 互余' }}</text>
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
      <div class="p2-note">落回斜面看位移偏角，垂直撞斜面看速度偏角；两者方程不同，不能混用。</div>
    </template>
  </div>
</template>
