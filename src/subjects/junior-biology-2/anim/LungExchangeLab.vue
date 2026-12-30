<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type GasKey = 'o2' | 'co2' | 'both'
type FeatureKey = 'many' | 'thin' | 'capillary' | 'elastic'

const timeline = [
  { name: '肺与外界', tip: '呼吸运动使外界空气进入肺、肺内气体排出体外，这叫肺通气；肺是呼吸系统的主要器官，位于胸腔内。' },
  { name: '肺泡特点', tip: '肺泡数量多、总面积大；肺泡壁和毛细血管壁都只由一层扁平上皮细胞构成；外包丰富毛细血管，利于气体交换。' },
  { name: 'O₂ 扩散入血', tip: '肺泡内 O₂ 浓度比血液高，O₂ 穿过肺泡壁和毛细血管壁扩散进入血液，与红细胞中的血红蛋白结合。' },
  { name: 'CO₂ 扩散入肺泡', tip: '血液中 CO₂ 浓度比肺泡高，CO₂ 由血液扩散进入肺泡，随后随呼气排出体外。气体交换靠扩散作用完成。' },
  { name: '血液变化', tip: '静脉血流经肺部毛细血管后变成含氧丰富的动脉血，由肺静脉流回左心房，再由左心室泵向全身。' }
]
const features: { key: FeatureKey; name: string; tip: string }[] = [
  { key: 'many', name: '数量多', tip: '肺泡数量极多，总表面积很大，增大了气体交换的面积。' },
  { key: 'thin', name: '壁仅一层细胞', tip: '肺泡壁与毛细血管壁都只由一层扁平上皮细胞构成，气体只需穿过很薄的距离。' },
  { key: 'capillary', name: '毛细血管丰富', tip: '肺泡外包绕着丰富的毛细血管，血液流经时与肺泡充分接触。' },
  { key: 'elastic', name: '弹性纤维', tip: '肺泡壁有弹性纤维，吸气时扩张、呼气时回缩，帮助肺通气。' }
]
const alveoli = [
  { cx: 78, cy: 124, r: 28 }, { cx: 138, cy: 112, r: 30 }, { cx: 200, cy: 126, r: 27 },
  { cx: 106, cy: 178, r: 29 }, { cx: 174, cy: 180, r: 29 }, { cx: 140, cy: 232, r: 26 }
]

const gas = ref<GasKey>('both')
const feature = ref<FeatureKey>('thin')
const playing = ref(false)
const progress = ref(0)
const elapsed = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 1900
const total = timeline.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => timeline[step.value])
const curFeature = computed(() => features.find((f) => f.key === feature.value)!)
const showO2 = computed(() => (gas.value === 'o2' || gas.value === 'both') && step.value !== 1 && step.value !== 3)
const showCo2 = computed(() => (gas.value === 'co2' || gas.value === 'both') && step.value !== 1 && step.value !== 2)
const o2Phase = computed(() => (elapsed.value * 0.6) % 1)
const co2Phase = computed(() => (elapsed.value * 0.5) % 1)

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
  gas.value = 'both'
  feature.value = 'thin'
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">发生在肺内的气体交换</span>
      <span class="sub">肺泡结构特点与 O₂、CO₂ 依靠扩散作用交换的过程</span>
    </div>

    <div class="picks">
      <button :class="{ on: gas === 'o2' }" @click="gas = 'o2'">只看 O₂ 扩散</button>
      <button :class="{ on: gas === 'co2' }" @click="gas = 'co2'">只看 CO₂ 扩散</button>
      <button :class="{ on: gas === 'both' }" @click="gas = 'both'">O₂ / CO₂ 同时显示</button>
    </div>
    <div class="picks">
      <button v-for="f in features" :key="f.key" :class="{ on: feature === f.key }" @click="feature = f.key">
        肺泡特点：{{ f.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="肺泡群、肺泡外包毛细血管以及氧气与二氧化碳扩散交换示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">肺泡与血液之间的气体交换靠扩散作用｜当前：{{ current.name }}</text>

      <!-- 左：肺泡群与毛细血管 -->
      <rect x="12" y="32" width="300" height="284" rx="12" class="panel" />
      <text x="26" y="52" class="acc" font-size="11.5">肺泡群 · 特点：{{ curFeature.name }}</text>
      <path d="M140 60 L140 88 M140 88 L100 104 M140 88 L182 104" class="bronchiole" />
      <path d="M36 150 Q90 88 152 92 T264 146 M36 196 Q104 248 166 236 T264 190" class="cap-net" :class="{ hi: feature === 'capillary' }" />
      <g v-for="(a, i) in alveoli" :key="i">
        <circle :cx="a.cx" :cy="a.cy" :r="a.r" class="alveolus"
          :class="{ hi: feature === 'many' || (feature === 'thin' && i === 1) }" />
        <circle v-if="feature === 'thin' && i === 1" :cx="a.cx" :cy="a.cy" :r="a.r - 4" class="thin-layer" />
        <path v-if="feature === 'elastic'" :d="`M${a.cx - a.r - 5} ${a.cy} q${a.r} -10 ${a.r * 2 + 10} 0`" class="elastic" />
      </g>
      <circle v-if="showO2" :cx="138" :cy="112" :r="4 + o2Phase * 3" class="o2-dot" />
      <circle v-if="showCo2" :cx="174" :cy="180" :r="4 + co2Phase * 3" class="co2-dot" />
      <text x="26" y="278" class="muted" font-size="9.5">肺泡数量多、壁薄、外包毛细血管，总面积大</text>
      <text x="26" y="302" class="acc" font-size="9.5">肺动脉（静脉血）→ 肺部毛细血管 → 肺静脉（动脉血）</text>

      <!-- 右：单个肺泡放大 -->
      <rect x="322" y="32" width="326" height="284" rx="12" class="panel" />
      <text x="338" y="52" class="acc" font-size="11.5">放大：一个肺泡与毛细血管</text>
      <circle cx="460" cy="138" r="62" class="alveolus big" :class="{ hi: feature === 'thin' }" />
      <circle v-if="feature === 'thin'" cx="460" cy="138" r="55" class="thin-layer" />
      <text x="460" y="134" text-anchor="middle" class="t" font-size="11" font-weight="700">肺泡</text>
      <text x="460" y="152" text-anchor="middle" class="muted" font-size="9.5">O₂ 浓度高 · CO₂ 浓度低</text>

      <rect x="356" y="222" width="258" height="48" rx="20" class="capillary-tube" :class="{ hi: feature === 'capillary' }" />
      <g v-for="i in 4" :key="i">
        <ellipse :cx="386 + i * 60" cy="246" rx="16" ry="11"
          :class="i < 2 ? 'rbc-venous' : 'rbc-arterial'" />
        <text :x="386 + i * 60" y="250" text-anchor="middle" class="rbc-txt" font-size="8.5">O₂</text>
      </g>
      <text x="356" y="214" class="venous-txt" font-size="9.5">静脉血（含氧少）</text>
      <text x="614" y="214" text-anchor="end" class="arterial-txt" font-size="9.5">动脉血（含氧多）</text>

      <g v-if="showO2">
        <line x1="430" y1="192" x2="412" y2="222" class="o2-arrow" />
        <polygon points="407,215 418,218 412,227" class="o2-arrow" />
        <circle :cx="430 - o2Phase * 18" :cy="192 + o2Phase * 30" r="4.5" class="o2-dot" />
        <text x="344" y="194" class="o2-txt" font-size="9.5">O₂ → 血液</text>
      </g>
      <g v-if="showCo2">
        <line x1="536" y1="222" x2="518" y2="192" class="co2-arrow" />
        <polygon points="513,199 524,196 518,187" class="co2-arrow" />
        <circle :cx="536 - co2Phase * 18" :cy="222 - co2Phase * 30" r="4.5" class="co2-dot" />
        <text x="548" y="194" class="co2-txt" font-size="9.5">CO₂ → 肺泡</text>
      </g>
      <text x="338" y="298" class="muted" font-size="9.5">O₂ 与红细胞中的血红蛋白结合；气体由浓度高处向浓度低处扩散</text>

      <!-- 底部时间轴 -->
      <rect x="12" y="326" width="636" height="82" rx="12" class="panel" />
      <g v-for="(t, i) in timeline" :key="t.name" class="step-chip" @click="jump(i)">
        <rect :x="22 + i * 123" y="334" width="117" height="24" rx="7" class="chip-bg" :class="{ on: step === i }" />
        <text :x="80 + i * 123" y="350" text-anchor="middle" :class="step === i ? 'acc' : 't'" font-size="9.5">{{ i + 1 }}. {{ t.name }}</text>
      </g>
      <text x="26" y="378" class="t" font-size="10">{{ current.tip.slice(0, 56) }}</text>
      <text x="26" y="396" class="muted" font-size="9.5">{{ current.tip.slice(56) }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="ctrl primary" @click="togglePlay">{{ playing ? '暂停' : '播放气体交换' }}</button>
      <button class="ctrl" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">第 {{ step + 1 }} / {{ total }} 阶段 · {{ current.name }}｜{{ curFeature.name }}：{{ curFeature.tip }}</span>
    </div>

    <div class="row">
      <b>当前阶段 · {{ current.name }}：</b>{{ current.tip }}
      <span class="readout">扩散方向：O₂ 肺泡→血液，CO₂ 血液→肺泡</span>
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
.t { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.acc { fill: var(--jb2-title); font-weight: 700; }
.step-chip { cursor: pointer; }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.bronchiole { fill: none; stroke: var(--jb2-cyan); stroke-width: 9; stroke-linecap: round; }
.cap-net { fill: none; stroke: var(--jb2-rose-deep); stroke-width: 5; stroke-linecap: round; opacity: 0.7; }
.cap-net.hi { stroke: var(--jb2-rose); stroke-width: 8; opacity: 1; }
.alveolus { fill: var(--jb2-organ); stroke: var(--jb2-organ-stroke); stroke-width: 1.6; opacity: 0.85; }
.alveolus.hi { stroke: var(--jb2-amber); stroke-width: 2.8; opacity: 1; }
.alveolus.big { fill: var(--jb2-organ-2); opacity: 0.9; }
.thin-layer { fill: none; stroke: var(--jb2-green); stroke-width: 1.6; stroke-dasharray: 4 3; }
.elastic { fill: none; stroke: var(--jb2-green); stroke-width: 1.6; stroke-dasharray: 3 2; }
.o2-dot { fill: var(--jb2-oxygen); stroke: var(--jb2-accent); stroke-width: 1.2; }
.co2-dot { fill: var(--jb2-co2); stroke: var(--jb2-amber-deep); stroke-width: 1.2; }
.capillary-tube { fill: var(--jb2-panel-alt); stroke: var(--jb2-rose-deep); stroke-width: 2; }
.capillary-tube.hi { stroke: var(--jb2-amber); stroke-width: 3; }
.rbc-venous { fill: var(--jb2-purple); stroke: var(--jb2-accent-strong); stroke-width: 1.2; }
.rbc-arterial { fill: var(--jb2-rose); stroke: var(--jb2-rose-deep); stroke-width: 1.2; }
.rbc-txt { fill: var(--jb2-white); font-weight: 700; }
.venous-txt { fill: var(--jb2-purple); }
.arterial-txt { fill: var(--jb2-rose); }
.o2-arrow { stroke: var(--jb2-oxygen); stroke-width: 2.4; fill: var(--jb2-oxygen); }
.co2-arrow { stroke: var(--jb2-co2); stroke-width: 2.4; fill: var(--jb2-co2); }
.o2-txt { fill: var(--jb2-oxygen); }
.co2-txt { fill: var(--jb2-co2); }
</style>
