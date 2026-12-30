<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type ChamberKey = 'ra' | 'rv' | 'la' | 'lv'

const timeline = [
  { name: '心脏四腔', tip: '心脏有左心房、左心室、右心房、右心室四个腔；左右心房之间、左右心室之间互不相通，左心室壁最厚。' },
  { name: '瓣膜单向开放', tip: '心房与心室之间有房室瓣，心室与动脉之间有动脉瓣，都只能朝一个方向开放，保证血液按心房→心室→动脉单向流动，防止倒流。' },
  { name: '肺循环', tip: '右心室 → 肺动脉 → 肺部毛细血管（与肺泡交换气体，静脉血变动脉血）→ 肺静脉 → 左心房；起点是右心室。' },
  { name: '体循环', tip: '左心室 → 主动脉 → 全身各级动脉 → 全身毛细血管（动脉血变静脉血）→ 上、下腔静脉 → 右心房；起点是左心室。' },
  { name: '血流总规律', tip: '心室 → 动脉 → 毛细血管 → 静脉 → 心房；体循环和肺循环同时进行，在心脏处连通成完整循环途径。' },
  { name: '循环的意义', tip: '体循环把 O₂ 和养料送给组织细胞，并带走 CO₂ 和尿素等废物；肺循环把 CO₂ 送到肺泡排出、把 O₂ 带入血液。' }
]
const chambers: { key: ChamberKey; name: string; blood: string; vessel: string; wall: string }[] = [
  { key: 'ra', name: '右心房', blood: '静脉血', vessel: '连接上、下腔静脉', wall: '心房壁较薄' },
  { key: 'rv', name: '右心室', blood: '静脉血', vessel: '连接肺动脉（肺循环起点）', wall: '心室壁较厚' },
  { key: 'la', name: '左心房', blood: '动脉血', vessel: '连接肺静脉', wall: '心房壁较薄' },
  { key: 'lv', name: '左心室', blood: '动脉血', vessel: '连接主动脉（体循环起点）', wall: '心壁最厚，收缩力最强' }
]
const pulmPath: [number, number][] = [[270, 196], [270, 110], [160, 110], [160, 96], [112, 66], [212, 82], [380, 82], [380, 130]]
const sysPath: [number, number][] = [[380, 196], [380, 110], [548, 110], [548, 96], [596, 66], [448, 48], [280, 48], [280, 130]]

const chamber = ref<ChamberKey>('lv')
const playing = ref(false)
const progress = ref(0)
const elapsed = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 2100
const total = timeline.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => timeline[step.value])
const curChamber = computed(() => chambers.find((c) => c.key === chamber.value)!)
const circuit = computed(() => (step.value === 2 ? 'pulm' : step.value === 3 ? 'sys' : 'both'))
const pulmFocus = computed(() => circuit.value !== 'sys')
const sysFocus = computed(() => circuit.value !== 'pulm')

function along(points: [number, number][], t: number): { x: number; y: number; fraction: number } {
  const lens = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  const totalLen = lens.reduce((a, b) => a + b, 0)
  let dist = t * totalLen
  for (let i = 0; i < lens.length; i++) {
    if (dist <= lens[i] || i === lens.length - 1) {
      const f = lens[i] ? Math.min(1, dist / lens[i]) : 0
      return {
        x: points[i][0] + (points[i + 1][0] - points[i][0]) * f,
        y: points[i][1] + (points[i + 1][1] - points[i][1]) * f,
        fraction: t
      }
    }
    dist -= lens[i]
  }
  return { x: points[0][0], y: points[0][1], fraction: t }
}

const pulmDots = computed(() => [0, 1, 2].map((i) => along(pulmPath, (elapsed.value * 0.16 + i / 3) % 1)))
const sysDots = computed(() => [0, 1, 2].map((i) => along(sysPath, (elapsed.value * 0.16 + i / 3) % 1)))

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  const scaled = scalePlaybackDelta(dt, playbackSpeed.value)
  progress.value += scaled / STEP_MS
  elapsed.value += scaled / 1000
  if (progress.value >= total) progress.value -= total
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function jump(i: number) {
  progress.value = i
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
  elapsed.value = 0
  chamber.value = 'lv'
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">心脏结构与体循环、肺循环</span>
      <span class="sub">四腔与瓣膜、体循环和肺循环的路径及血液性质变化</span>
    </div>

    <div class="picks">
      <button :class="{ on: step === 0 || step === 1 }" @click="jump(0)">四腔与瓣膜</button>
      <button :class="{ on: step === 2 }" @click="jump(2)">肺循环（右心室起步）</button>
      <button :class="{ on: step === 3 }" @click="jump(3)">体循环（左心室起步）</button>
    </div>
    <div class="picks">
      <button v-for="c in chambers" :key="c.key" :class="{ on: chamber === c.key }" @click="chamber = c.key">
        {{ c.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="心脏四腔、房室瓣与动脉瓣，以及体循环和肺循环血流方向示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">心脏是输送血液的泵｜当前：{{ current.name }}｜心室 → 动脉 → 毛细血管 → 静脉 → 心房</text>

      <!-- 肺部毛细血管与全身毛细血管 -->
      <rect x="12" y="36" width="200" height="60" rx="12" class="panel" :class="{ hi: pulmFocus }" />
      <text x="112" y="62" text-anchor="middle" class="acc" font-size="11">肺部毛细血管</text>
      <text x="112" y="82" text-anchor="middle" class="muted" font-size="9.5">静脉血 → 动脉血（获得 O₂）</text>
      <rect x="448" y="36" width="200" height="60" rx="12" class="panel" :class="{ hi: sysFocus }" />
      <text x="548" y="62" text-anchor="middle" class="acc" font-size="11">全身毛细血管</text>
      <text x="548" y="82" text-anchor="middle" class="muted" font-size="9.5">动脉血 → 静脉血（送出 O₂）</text>

      <!-- 血管通路 -->
      <g :opacity="pulmFocus ? 1 : 0.32">
        <polyline points="270,196 270,110 160,110 160,96" class="vessel-venous" />
        <polygon points="154,100 166,100 160,90" class="arrow-venous" />
        <text x="188" y="128" class="venous-txt" font-size="9.5">肺动脉</text>
        <polyline points="212,82 380,82 380,130" class="vessel-arterial" />
        <polygon points="374,124 386,124 380,134" class="arrow-arterial" />
        <text x="300" y="76" class="arterial-txt" font-size="9.5">肺静脉</text>
        <circle v-for="(d, i) in pulmDots" :key="'p' + i" :cx="d.x" :cy="d.y" r="5"
          :class="d.fraction < 0.52 ? 'dot-venous' : 'dot-arterial'" />
      </g>
      <g :opacity="sysFocus ? 1 : 0.32">
        <polyline points="380,196 380,110 548,110 548,96" class="vessel-arterial" />
        <polygon points="542,100 554,100 548,90" class="arrow-arterial" />
        <text x="456" y="128" class="arterial-txt" font-size="9.5">主动脉</text>
        <polyline points="448,48 280,48 280,130" class="vessel-venous" />
        <polygon points="274,124 286,124 280,134" class="arrow-venous" />
        <text x="320" y="42" class="venous-txt" font-size="9.5">上、下腔静脉</text>
        <circle v-for="(d, i) in sysDots" :key="'s' + i" :cx="d.x" :cy="d.y" r="5"
          :class="d.fraction < 0.52 ? 'dot-arterial' : 'dot-venous'" />
      </g>

      <!-- 心脏四腔（图示左右与人体左右相反：图左为右心） -->
      <rect x="232" y="130" width="196" height="154" rx="22" class="heart-shell" />
      <rect x="242" y="136" width="76" height="56" rx="10" class="chamber-venous" :class="{ on: chamber === 'ra' }" @click="chamber = 'ra'" />
      <rect x="342" y="136" width="76" height="56" rx="10" class="chamber-arterial" :class="{ on: chamber === 'la' }" @click="chamber = 'la'" />
      <rect x="242" y="200" width="76" height="76" rx="12" class="chamber-venous" :class="{ on: chamber === 'rv' }" @click="chamber = 'rv'" />
      <rect x="342" y="200" width="76" height="76" rx="12" class="chamber-arterial thick" :class="{ on: chamber === 'lv' }" @click="chamber = 'lv'" />
      <text x="280" y="160" text-anchor="middle" class="chamber-txt" font-size="10.5">右心房</text>
      <text x="280" y="178" text-anchor="middle" class="chamber-sub" font-size="8.5">静脉血</text>
      <text x="380" y="160" text-anchor="middle" class="chamber-txt" font-size="10.5">左心房</text>
      <text x="380" y="178" text-anchor="middle" class="chamber-sub" font-size="8.5">动脉血</text>
      <text x="280" y="234" text-anchor="middle" class="chamber-txt" font-size="10.5">右心室</text>
      <text x="280" y="252" text-anchor="middle" class="chamber-sub" font-size="8.5">肺循环起点</text>
      <text x="380" y="234" text-anchor="middle" class="chamber-txt" font-size="10.5">左心室</text>
      <text x="380" y="252" text-anchor="middle" class="chamber-sub" font-size="8.5">壁最厚·体循环起点</text>
      <polygon points="276,192 284,192 280,200" class="valve" />
      <polygon points="376,192 384,192 380,200" class="valve" />
      <text x="330" y="306" text-anchor="middle" class="muted" font-size="9.5">△ 房室瓣（只向心室开）　左右两侧不相通</text>

      <!-- 底部：图例与时间轴 -->
      <rect x="12" y="326" width="636" height="82" rx="12" class="panel" />
      <g v-for="(t, i) in timeline" :key="t.name" class="step-chip" @click="jump(i)">
        <rect :x="22 + i * 103" y="334" width="97" height="24" rx="7" class="chip-bg" :class="{ on: step === i }" />
        <text :x="70 + i * 103" y="350" text-anchor="middle" :class="step === i ? 'acc' : 't'" font-size="9.5">{{ i + 1 }}. {{ t.name }}</text>
      </g>
      <text x="26" y="378" class="t" font-size="10">{{ current.tip.slice(0, 56) }}</text>
      <text x="26" y="396" class="muted" font-size="9.5">{{ current.tip.slice(56) }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="ctrl primary" @click="togglePlay">{{ playing ? '暂停' : '播放血液循环' }}</button>
      <button class="ctrl" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">第 {{ step + 1 }} / {{ total }} 阶段 · {{ current.name }}｜{{ curChamber.name }}：{{ curChamber.wall }}</span>
    </div>

    <div class="row">
      <b>{{ curChamber.name }}：</b>{{ curChamber.blood }}，{{ curChamber.vessel }}，{{ curChamber.wall }}。
      <span class="readout">{{ current.tip }}</span>
    </div>
  </div>
</template>

<style scoped>
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.ctrl { background: var(--jb2-bg); border: 1px solid var(--jb2-border); color: var(--jb2-text); border-radius: 9px; padding: 7px 12px; font-size: 12px; cursor: pointer; }
.ctrl.primary { background: var(--jb2-accent-strong); border-color: var(--jb2-accent-strong); color: var(--jb2-white); font-weight: 700; }
.readout { font-size: 11.5px; color: var(--jb2-muted); }
.bg { fill: var(--jb2-bg); }
.panel { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.panel.hi { stroke: var(--jb2-accent-strong); stroke-width: 2.2; }
.t { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.acc { fill: var(--jb2-title); font-weight: 700; }
.step-chip { cursor: pointer; }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.vessel-venous { fill: none; stroke: var(--jb2-purple); stroke-width: 5; stroke-linejoin: round; }
.vessel-arterial { fill: none; stroke: var(--jb2-rose); stroke-width: 5; stroke-linejoin: round; }
.arrow-venous { fill: var(--jb2-purple); }
.arrow-arterial { fill: var(--jb2-rose); }
.venous-txt { fill: var(--jb2-purple); }
.arterial-txt { fill: var(--jb2-rose); }
.dot-venous { fill: var(--jb2-purple); stroke: var(--jb2-white); stroke-width: 1.2; }
.dot-arterial { fill: var(--jb2-rose); stroke: var(--jb2-white); stroke-width: 1.2; }
.heart-shell { fill: var(--jb2-panel-alt); stroke: var(--jb2-organ-stroke); stroke-width: 3; }
.chamber-venous { fill: var(--jb2-purple); stroke: var(--jb2-accent-strong); stroke-width: 1.6; opacity: 0.75; cursor: pointer; }
.chamber-arterial { fill: var(--jb2-rose); stroke: var(--jb2-rose-deep); stroke-width: 1.6; opacity: 0.75; cursor: pointer; }
.chamber-arterial.thick { stroke-width: 3.2; }
.chamber-venous.on, .chamber-arterial.on { opacity: 1; stroke: var(--jb2-amber); stroke-width: 3; }
.chamber-txt { fill: var(--jb2-white); font-weight: 700; }
.chamber-sub { fill: var(--jb2-on-text); }
.valve { fill: var(--jb2-amber); }
</style>
