<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'solid' | 'line' | 'angle' | 'complement'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'solid')

interface SolidInfo {
  name: string
  faces: string
  edges: string
  vertices: string
  net: string
}
const solids: SolidInfo[] = [
  { name: '正方体', faces: '6', edges: '12', vertices: '8', net: '展开图有 11 种，隔一相对' },
  { name: '三棱柱', faces: '5', edges: '9', vertices: '6', net: '侧面展开图是长方形' },
  { name: '圆柱', faces: '3', edges: '—', vertices: '0', net: '侧面展开图是长方形' },
  { name: '圆锥', faces: '2', edges: '—', vertices: '1', net: '侧面展开图是扇形' },
  { name: '四棱锥', faces: '5', edges: '8', vertices: '5', net: '侧面展开图是三角形' },
  { name: '球', faces: '1', edges: '—', vertices: '0', net: '表面是曲面，无平面展开图' }
]
const solidIdx = ref(0)
const solid = computed(() => solids[solidIdx.value])

const cPos = ref(8)
const midPoint = 6
const ac = computed(() => cPos.value)
const cb = computed(() => Math.abs(12 - cPos.value))
const cOnSegment = computed(() => cPos.value <= 12)
const cIsMid = computed(() => cPos.value === midPoint)
const segX = (v: number) => 80 + v * 40
const cX = computed(() => Math.min(620, segX(cPos.value)))

const theta = ref(60)
const O = { x: 320, y: 220 }
const RAD = 230
function ray(deg: number, len: number) {
  const rad = (deg * Math.PI) / 180
  return { x: O.x + len * Math.cos(rad), y: O.y - len * Math.sin(rad) }
}
const ptA = ray(0, RAD)
const ptB = computed(() => ray(theta.value, RAD))
const ptC = computed(() => ray(theta.value / 2, RAD * 0.86))
const arcR = 72
const arcEnd = computed(() => ray(theta.value, arcR))
const thetaType = computed(() => {
  if (theta.value < 90) return '锐角'
  if (theta.value === 90) return '直角'
  return '钝角'
})
const halfTheta = computed(() => theta.value / 2)

const compMode = ref<'yu' | 'bu'>('yu')
const alpha = ref(35)
const total = computed(() => (compMode.value === 'yu' ? 90 : 180))
const beta = computed(() => total.value - alpha.value)
const coA = ray(0, 200)
const coB = computed(() => ray(alpha.value, 200))
const coC = computed(() => ray(total.value, 200))

function fmt(n: number) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">几何图形实验室</span>
      <span class="sub">立体图形与展开图、线段中点、角的度量与余角补角</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'solid' }" @click="tab = 'solid'">立体图形</button>
      <button :class="{ on: tab === 'line' }" @click="tab = 'line'">线段</button>
      <button :class="{ on: tab === 'angle' }" @click="tab = 'angle'">角与平分线</button>
      <button :class="{ on: tab === 'complement' }" @click="tab = 'complement'">余角与补角</button>
    </div>

    <template v-if="tab === 'solid'">
      <div class="picks">
        <button v-for="(s, i) in solids" :key="s.name" :class="{ on: solidIdx === i }" @click="solidIdx = i">
          {{ s.name }}
        </button>
      </div>
      <svg viewBox="0 0 640 240" role="img" aria-label="立体图形">
        <g v-if="solid.name === '正方体'" stroke="#3b82f6" stroke-width="2.5" fill="none">
          <rect x="240" y="70" width="130" height="130" fill="#1e3a8a" />
          <rect x="310" y="35" width="130" height="130" fill="#172554" />
          <line x1="240" y1="70" x2="310" y2="35" />
          <line x1="370" y1="70" x2="440" y2="35" />
          <line x1="370" y1="200" x2="440" y2="165" />
          <line x1="240" y1="200" x2="310" y2="165" />
        </g>
        <g v-else-if="solid.name === '三棱柱'" stroke="#22c55e" stroke-width="2.5" fill="none">
          <polygon points="220,190 330,190 275,70" fill="#14532d" />
          <polygon points="370,160 480,160 425,40" fill="#166534" />
          <line x1="220" y1="190" x2="370" y2="160" />
          <line x1="330" y1="190" x2="480" y2="160" />
          <line x1="275" y1="70" x2="425" y2="40" />
        </g>
        <g v-else-if="solid.name === '圆柱'" stroke="#38bdf8" stroke-width="2.5" fill="none">
          <ellipse cx="320" cy="75" rx="95" ry="32" fill="#0c4a6e" />
          <path d="M225 75 V 185 A 95 32 0 0 0 415 185 V 75" fill="#075985" />
          <ellipse cx="320" cy="75" rx="95" ry="32" fill="#0c4a6e" />
        </g>
        <g v-else-if="solid.name === '圆锥'" stroke="#f59e0b" stroke-width="2.5" fill="none">
          <path d="M320 45 L 420 185 A 100 30 0 0 1 220 185 Z" fill="#78350f" />
          <ellipse cx="320" cy="185" rx="100" ry="30" fill="#92400e" />
        </g>
        <g v-else-if="solid.name === '四棱锥'" stroke="#a78bfa" stroke-width="2.5" fill="none">
          <polygon points="210,190 400,190 470,150 280,150" fill="#3b0764" />
          <polygon points="210,190 400,190 340,55" fill="#4c1d95" />
          <polygon points="400,190 470,150 340,55" fill="#5b21b6" />
        </g>
        <g v-else stroke="#f472b6" stroke-width="2.5" fill="#831843">
          <circle cx="320" cy="120" r="80" />
          <ellipse cx="320" cy="120" rx="80" ry="26" fill="none" />
          <ellipse cx="320" cy="120" rx="32" ry="80" fill="none" />
        </g>
      </svg>
      <div class="formula">{{ solid.name }}</div>
      <div class="readout">
        <span>面数：{{ solid.faces }}</span>
        <span>棱数：{{ solid.edges }}</span>
        <span>顶点数：{{ solid.vertices }}</span>
      </div>
      <div class="row"><b>展开图</b><span>{{ solid.net }}</span></div>
      <div class="row">
        <b>点线面体</b>
        <span>点动成线，线动成面，面动成体；体由面围成，面与面相交成线，线与面相交成点。</span>
      </div>
    </template>

    <template v-else-if="tab === 'line'">
      <svg viewBox="0 0 640 260" role="img" aria-label="线段">
        <line x1="40" y1="160" x2="620" y2="160" stroke="#475569" stroke-width="1.5" stroke-dasharray="6 6" />
        <line :x1="segX(0)" y1="160" :x2="segX(12)" y2="160" stroke="#3b82f6" stroke-width="4" />
        <circle :cx="segX(0)" cy="160" r="7" fill="#3b82f6" />
        <circle :cx="segX(12)" cy="160" r="7" fill="#3b82f6" />
        <text :x="segX(0)" y="196" text-anchor="middle" font-size="14" fill="#93c5fd">A</text>
        <text :x="segX(12)" y="196" text-anchor="middle" font-size="14" fill="#93c5fd">B</text>
        <circle :cx="segX(6)" cy="160" r="5" fill="#22c55e" />
        <text :x="segX(6)" y="128" text-anchor="middle" font-size="13" fill="#22c55e">M（中点）</text>
        <circle :cx="cX" cy="160" r="7" fill="#f59e0b" />
        <text :x="cX" y="104" text-anchor="middle" font-size="14" fill="#fbbf24">C</text>
        <line :x1="segX(0)" y1="222" :x2="cX" y2="222" stroke="#f59e0b" stroke-width="2" />
        <text :x="(segX(0) + cX) / 2" y="242" text-anchor="middle" font-size="13" fill="#fbbf24">AC = {{ ac }}</text>
      </svg>
      <div class="formula">AB = 12，AC = {{ ac }}，CB = {{ cb }}</div>
      <div class="row">
        <b>位置关系</b>
        <span v-if="cIsMid">C 与 M 重合，C 是 AB 的中点，AC = CB = 6 = AB ÷ 2。</span>
        <span v-else-if="cOnSegment">点 C 在线段 AB 上，AC + CB = AB，所以 CB = AB − AC。</span>
        <span v-else>点 C 在 AB 的延长线上，AC = AB + BC，所以 CB = AC − AB。</span>
      </div>
      <div class="readout">
        <span>AM = MB = 6</span>
        <span>AC = {{ ac }}</span>
        <span>CB = {{ cb }}</span>
      </div>
      <div class="sliders">
        <label><span>C 到 A 的距离 = {{ cPos }}</span><input v-model.number="cPos" type="range" min="0" max="16" step="1" /></label>
      </div>
      <p class="note">两点之间线段最短；连接两点间的线段的长度叫做这两点间的距离。没有图形时，点可能在线段上或延长线上，需要分类讨论。</p>
    </template>

    <template v-else-if="tab === 'angle'">
      <svg viewBox="0 0 640 280" role="img" aria-label="角与角平分线">
        <line :x1="O.x" :y1="O.y" :x2="ptA.x" :y2="ptA.y" stroke="#3b82f6" stroke-width="3" />
        <line :x1="O.x" :y1="O.y" :x2="ptB.x" :y2="ptB.y" stroke="#f59e0b" stroke-width="3" />
        <line :x1="O.x" :y1="O.y" :x2="ptC.x" :y2="ptC.y" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="7 5" />
        <path
          :d="`M ${O.x + arcR} ${O.y} A ${arcR} ${arcR} 0 0 0 ${arcEnd.x} ${arcEnd.y}`"
          fill="none"
          stroke="#fbbf24"
          stroke-width="2"
        />
        <circle :cx="O.x" :cy="O.y" r="6" fill="#fbbf24" />
        <text :x="O.x - 14" :y="O.y + 22" font-size="15" fill="#fbbf24">O</text>
        <text :x="ptA.x - 4" :y="ptA.y + 22" font-size="15" fill="#93c5fd">A</text>
        <text :x="ptB.x" :y="ptB.y - 10" text-anchor="middle" font-size="15" fill="#fbbf24">B</text>
        <text :x="ptC.x" :y="ptC.y - 8" text-anchor="middle" font-size="14" fill="#22c55e">C</text>
        <text x="320" y="34" text-anchor="middle" font-size="15" fill="#cbd5e1">∠AOB = {{ theta }}°，OC 平分 ∠AOB</text>
      </svg>
      <div class="formula">∠AOB = {{ theta }}°（{{ thetaType }}），∠AOC = ∠BOC = {{ fmt(halfTheta) }}°</div>
      <div class="readout">
        <span>余角 = {{ fmt(90 - theta) }}°{{ theta > 90 ? '（不存在）' : '' }}</span>
        <span>补角 = {{ fmt(180 - theta) }}°</span>
        <span>OC 是 ∠AOB 的平分线</span>
      </div>
      <div class="row">
        <b>角平分线</b>
        <span>从一个角的顶点出发，把这个角分成两个相等的角的射线，叫做这个角的平分线：∠AOC = ∠BOC = 1/2 ∠AOB。</span>
      </div>
      <div class="sliders">
        <label><span>∠AOB = {{ theta }}°</span><input v-model.number="theta" type="range" min="10" max="170" step="5" /></label>
      </div>
      <p class="note">1° = 60′，1′ = 60″，度分秒是六十进制；用三个大写字母表示角时，顶点字母必须写在中间。</p>
    </template>

    <template v-else>
      <div class="picks">
        <button :class="{ on: compMode === 'yu' }" @click="compMode = 'yu'">互余（和为 90°）</button>
        <button :class="{ on: compMode === 'bu' }" @click="compMode = 'bu'">互补（和为 180°）</button>
      </div>
      <svg viewBox="0 0 640 280" role="img" aria-label="余角和补角">
        <line :x1="O.x" :y1="O.y" :x2="coA.x" :y2="coA.y" stroke="#3b82f6" stroke-width="3" />
        <line :x1="O.x" :y1="O.y" :x2="coB.x" :y2="coB.y" stroke="#f59e0b" stroke-width="3" />
        <line :x1="O.x" :y1="O.y" :x2="coC.x" :y2="coC.y" stroke="#22c55e" stroke-width="3" />
        <circle :cx="O.x" :cy="O.y" r="6" fill="#fbbf24" />
        <text :x="O.x - 14" :y="O.y + 22" font-size="15" fill="#fbbf24">O</text>
        <text :x="coA.x + 8" :y="coA.y + 20" font-size="15" fill="#93c5fd">A</text>
        <text :x="coB.x - 6" :y="coB.y - 10" text-anchor="end" font-size="15" fill="#fbbf24">B</text>
        <text :x="coC.x - 4" :y="coC.y - 10" text-anchor="middle" font-size="15" fill="#22c55e">C</text>
        <text x="320" y="34" text-anchor="middle" font-size="15" fill="#cbd5e1">
          ∠AOB = {{ alpha }}°，∠BOC = {{ beta }}°，∠AOB + ∠BOC = {{ total }}°
        </text>
      </svg>
      <div class="formula">∠α = {{ alpha }}°，∠β = {{ beta }}°，∠α + ∠β = {{ total }}°</div>
      <div class="readout">
        <span>{{ compMode === 'yu' ? '∠α 与 ∠β 互为余角' : '∠α 与 ∠β 互为补角' }}</span>
        <span>∠α 的余角 = {{ fmt(90 - alpha) }}°</span>
        <span>∠α 的补角 = {{ fmt(180 - alpha) }}°</span>
        <span>补角 − 余角 = 90°</span>
      </div>
      <div class="row">
        <b>性质</b>
        <span>同角或等角的余角相等；同角或等角的补角相等；一个角的补角比它的余角大 90°。</span>
      </div>
      <div class="sliders">
        <label><span>∠α = {{ alpha }}°</span><input v-model.number="alpha" type="range" min="10" max="80" step="5" /></label>
      </div>
      <p class="note">方向角通常以正北或正南方向为基准，如“北偏东 30°”表示从正北方向向东旋转 30°。互余、互补是两个角之间的关系。</p>
    </template>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; margin-top: 8px; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 16px; color: #fbbf24; line-height: 1.6; }
.row { display: flex; gap: 8px; flex-wrap: wrap; align-items: baseline; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.6; }
.row b { color: #93c5fd; flex-shrink: 0; }
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 160px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
@media (max-width: 560px) {
  .sliders label { grid-template-columns: 1fr; gap: 4px; }
  .tabs button { padding: 4px 10px; font-size: 11.5px; }
}
</style>
