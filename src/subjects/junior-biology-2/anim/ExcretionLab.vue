<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type PathwayKey = 'urine' | 'skin' | 'lung'
type StageKey = 'filter' | 'reabsorb' | 'path'

const timeline = [
  { name: '排泄三途径', tip: '人体代谢废物排出有三条途径：泌尿系统排尿（主要，排出大部分水、无机盐和尿素）、皮肤排汗（水、无机盐、少量尿素）、呼吸系统呼出 CO₂ 和少量水。' },
  { name: '肾单位', tip: '肾脏是形成尿液的器官，肾单位是肾脏结构和功能的基本单位，由肾小球、肾小囊和肾小管组成。' },
  { name: '肾小球过滤', tip: '血液流经肾小球时，除血细胞和大分子蛋白质外，水、无机盐、葡萄糖、尿素等被过滤到肾小囊中，形成原尿（每天约 180 L）。' },
  { name: '肾小管重吸收', tip: '原尿流经肾小管时，全部葡萄糖、大部分水和部分无机盐被重新吸收回毛细血管，剩下的水、无机盐、尿素等形成尿液（每天约 1.5 L）。' },
  { name: '尿液排出', tip: '肾小球 → 肾小囊 → 肾小管 → 收集管 → 输尿管 → 膀胱（暂时贮存）→ 尿道排出体外。' },
  { name: '成分对比', tip: '原尿与血液相比不含血细胞和大分子蛋白质；尿液与原尿相比不含葡萄糖，尿素浓度升高。排便（排遗）不是排泄。' }
]
const pathways: { key: PathwayKey; name: string; out: string }[] = [
  { key: 'urine', name: '泌尿系统（主要）', out: '尿液：大部分水、无机盐、尿素' },
  { key: 'skin', name: '皮肤排汗', out: '汗液：水、无机盐、少量尿素' },
  { key: 'lung', name: '呼吸系统', out: '气体：CO₂ 和少量水' }
]
const stages: { key: StageKey; name: string; step: number }[] = [
  { key: 'filter', name: '肾小球过滤', step: 2 },
  { key: 'reabsorb', name: '肾小管重吸收', step: 3 },
  { key: 'path', name: '尿液排出路径', step: 4 }
]

const pathway = ref<PathwayKey>('urine')
const playing = ref(false)
const progress = ref(0)
const elapsed = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 2000
const total = timeline.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => timeline[step.value])
const curPathway = computed(() => pathways.find((p) => p.key === pathway.value)!)
const filterPhase = computed(() => (elapsed.value * 0.55) % 1)
const reabsorbPhase = computed(() => (elapsed.value * 0.55) % 1)
const urinePhase = computed(() => (elapsed.value * 0.4) % 1)
const showFilter = computed(() => step.value >= 2)
const showReabsorb = computed(() => step.value >= 3)
const showUrine = computed(() => step.value >= 4)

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
  pathway.value = 'urine'
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">人体内废物的排出与尿的形成</span>
      <span class="sub">排泄三途径、肾单位结构、肾小球过滤与肾小管重吸收</span>
    </div>

    <div class="picks">
      <button v-for="p in pathways" :key="p.key" :class="{ on: pathway === p.key }" @click="pathway = p.key">
        {{ p.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="s in stages" :key="s.key" :class="{ on: step === s.step }" @click="jump(s.step)">
        {{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="人体排泄三条途径及肾小球过滤、肾小管重吸收形成尿液示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">排泄 ≠ 排遗｜当前：{{ current.name }}｜聚焦途径：{{ curPathway.name }}</text>

      <!-- 左：排泄三途径 -->
      <rect x="12" y="32" width="178" height="284" rx="12" class="panel" />
      <text x="26" y="52" class="acc" font-size="11">排泄的三条途径</text>
      <circle cx="101" cy="82" r="13" class="body" />
      <path d="M88 98 L114 98 L124 168 L118 196 L112 196 L108 156 L104 196 L98 196 L94 156 L90 196 L84 196 L78 168 Z" class="body" />
      <path d="M88 106 L66 158 M114 106 L136 158" class="body-line" />
      <g :class="{ on: pathway === 'lung' }" @click="pathway = 'lung'">
        <ellipse cx="93" cy="122" rx="7" ry="12" class="lung-mini" />
        <ellipse cx="109" cy="122" rx="7" ry="12" class="lung-mini" />
        <text x="101" y="112" text-anchor="middle" class="mini-txt" font-size="8">肺</text>
      </g>
      <g :class="{ on: pathway === 'skin' }" @click="pathway = 'skin'">
        <circle cx="72" cy="140" r="3" class="sweat" />
        <circle cx="130" cy="140" r="3" class="sweat" />
        <circle cx="76" cy="156" r="3" class="sweat" />
        <circle cx="126" cy="158" r="3" class="sweat" />
      </g>
      <g :class="{ on: pathway === 'urine' }" @click="pathway = 'urine'">
        <ellipse cx="93" cy="152" rx="5" ry="8" class="kidney-mini" />
        <ellipse cx="109" cy="152" rx="5" ry="8" class="kidney-mini" />
      </g>
      <g v-for="(p, i) in pathways" :key="p.key" class="path-item" @click="pathway = p.key">
        <rect x="22" :y="212 + i * 32" width="158" height="27" rx="7" class="path-bg" :class="{ on: pathway === p.key }" />
        <text x="30" :y="229 + i * 32" :class="pathway === p.key ? 'acc' : 't'" font-size="9.5">{{ p.name }}</text>
      </g>
      <text x="26" y="310" class="muted" font-size="9">{{ curPathway.out }}</text>

      <!-- 右：肾单位放大 -->
      <rect x="200" y="32" width="448" height="284" rx="12" class="panel" />
      <text x="214" y="52" class="acc" font-size="11.5">肾单位：肾小球 + 肾小囊 + 肾小管</text>

      <polyline points="214,92 258,92 278,110" class="artery" />
      <text x="214" y="82" class="arterial-txt" font-size="9.5">入球小动脉</text>
      <circle cx="298" cy="132" r="38" class="capsule" :class="{ on: step === 2 }" />
      <path d="M274 132 q8 -22 22 -8 q14 -16 24 2 q10 14 -4 22 q-14 12 -26 -2 q-12 -6 -16 -14 Z" class="glomerulus" :class="{ on: step === 2 }" />
      <text x="298" y="84" text-anchor="middle" class="acc" font-size="10">肾小球 / 肾小囊</text>
      <text x="298" y="184" text-anchor="middle" class="muted" font-size="9">过滤：形成原尿</text>

      <path d="M334 146 Q362 152 362 178 Q362 202 392 202 Q422 202 422 226 Q422 250 454 250 Q486 250 486 226 Q486 202 518 202 Q550 202 550 228 L550 254"
        class="tubule" :class="{ on: step === 3 }" />
      <path d="M334 126 Q390 118 418 152 Q448 186 480 166 Q520 146 546 172 Q570 190 570 226 L570 254"
        class="cap-around" :class="{ on: step === 3 }" />
      <text x="410" y="276" text-anchor="middle" class="acc" font-size="9.5">肾小管（重吸收）</text>
      <text x="524" y="140" text-anchor="middle" class="muted" font-size="9">肾小管外毛细血管</text>

      <rect x="538" y="250" width="32" height="48" rx="8" class="collect" :class="{ on: step === 4 }" />
      <text x="596" y="276" class="acc" font-size="9.5">收集管</text>
      <text x="596" y="292" class="muted" font-size="9">→ 输尿管</text>

      <g v-if="showFilter">
        <circle v-for="i in 3" :key="'f' + i" :cx="298 + (filterPhase + i * 0.28) % 1 * 30"
          :cy="132 + (filterPhase + i * 0.28) % 1 * 24" r="3.8" class="filter-dot" />
      </g>
      <g v-if="showReabsorb">
        <circle v-for="i in 3" :key="'r' + i" :cx="440 + ((reabsorbPhase + i * 0.3) % 1) * 18"
          :cy="238 - ((reabsorbPhase + i * 0.3) % 1) * 48" r="4" class="reabsorb-dot" />
        <text x="446" y="186" class="green-txt" font-size="9">全部葡萄糖、大部分水回血液</text>
      </g>
      <g v-if="showUrine">
        <circle v-for="i in 2" :key="'u' + i" cx="554" :cy="252 + ((urinePhase + i * 0.5) % 1) * 42" r="4" class="urine-dot" />
      </g>
      <text x="214" y="308" class="muted" font-size="9.5">原尿：无血细胞和大分子蛋白质　｜　尿液：无葡萄糖，尿素浓度升高</text>

      <!-- 底部时间轴 -->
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
      <button class="ctrl primary" @click="togglePlay">{{ playing ? '暂停' : '播放尿的形成' }}</button>
      <button class="ctrl" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">第 {{ step + 1 }} / {{ total }} 阶段 · {{ current.name }}｜{{ curPathway.name }}：{{ curPathway.out }}</span>
    </div>

    <div class="row">
      <b>当前阶段 · {{ current.name }}：</b>{{ current.tip }}
      <span class="readout">肾单位 = 肾小球 + 肾小囊 + 肾小管</span>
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
.step-chip, .path-item { cursor: pointer; }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.path-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.path-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.body { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.6; }
.body-line { fill: none; stroke: var(--jb2-border); stroke-width: 4; stroke-linecap: round; }
.lung-mini { fill: var(--jb2-cyan); opacity: 0.65; }
.kidney-mini { fill: var(--jb2-rose-deep); }
.sweat { fill: var(--jb2-water); }
.mini-txt { fill: var(--jb2-text); }
.artery { fill: none; stroke: var(--jb2-rose); stroke-width: 5; stroke-linecap: round; }
.arterial-txt { fill: var(--jb2-rose); }
.capsule { fill: var(--jb2-panel-alt); stroke: var(--jb2-accent); stroke-width: 3; }
.capsule.on { stroke: var(--jb2-amber); stroke-width: 4; }
.glomerulus { fill: var(--jb2-rose-deep); stroke: var(--jb2-rose); stroke-width: 1.6; }
.glomerulus.on { stroke: var(--jb2-amber); stroke-width: 2.6; }
.tubule { fill: none; stroke: var(--jb2-amber); stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; opacity: 0.7; }
.tubule.on { stroke: var(--jb2-amber); stroke-width: 12; opacity: 1; }
.cap-around { fill: none; stroke: var(--jb2-purple); stroke-width: 4; stroke-linecap: round; }
.cap-around.on { stroke: var(--jb2-accent); stroke-width: 5; }
.collect { fill: var(--jb2-amber-deep); stroke: var(--jb2-amber); stroke-width: 1.4; }
.collect.on { stroke: var(--jb2-accent); stroke-width: 2.8; }
.filter-dot { fill: var(--jb2-co2); stroke: var(--jb2-amber-deep); stroke-width: 1; }
.reabsorb-dot { fill: var(--jb2-green); stroke: var(--jb2-green-deep); stroke-width: 1; }
.urine-dot { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); stroke-width: 1; }
.green-txt { fill: var(--jb2-green); }
</style>
