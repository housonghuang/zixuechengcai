<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type NutrientKey = 'starch' | 'protein' | 'fat'

const timeline = [
  { name: '口腔', tip: '牙齿咀嚼、舌搅拌属于物理性消化；唾液淀粉酶把淀粉初步分解为麦芽糖。蛋白质、脂肪不在口腔消化。' },
  { name: '咽、食道', tip: '食物经咽进入食道，靠管壁肌肉蠕动向下推送，这一段基本不进行化学性消化。' },
  { name: '胃', tip: '胃液含胃蛋白酶，蛋白质在胃开始被初步消化；胃壁肌肉蠕动搅拌食物，形成食糜。' },
  { name: '小肠消化', tip: '肠液、胰液和胆汁汇入小肠：淀粉→葡萄糖，蛋白质→氨基酸，脂肪→甘油和脂肪酸；肝脏分泌的胆汁不含消化酶，能乳化脂肪。' },
  { name: '小肠吸收', tip: '小肠长 5～6 米，有皱襞和小肠绒毛、壁仅一层上皮细胞，是消化和吸收的主要场所，营养物质进入血液和淋巴。' },
  { name: '大肠', tip: '大肠吸收少量水、无机盐和部分维生素，剩余残渣形成粪便，经肛门排出（排遗，不属于排泄）。' }
]
const nutrientNames: { key: NutrientKey; name: string; start: string; end: string; color: string }[] = [
  { key: 'starch', name: '淀粉', start: '口腔开始', end: '葡萄糖', color: 'var(--jb2-amber)' },
  { key: 'protein', name: '蛋白质', start: '胃开始', end: '氨基酸', color: 'var(--jb2-rose)' },
  { key: 'fat', name: '脂肪', start: '小肠开始', end: '甘油、脂肪酸', color: 'var(--jb2-cyan)' }
]
const waypoints: [number, number][] = [
  [70, 66], [70, 112], [106, 168], [158, 246], [220, 246], [244, 282]
]

const nutrient = ref<NutrientKey>('starch')
const playing = ref(false)
const progress = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 2000
const total = timeline.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const phase = computed(() => progress.value - Math.floor(progress.value))
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => timeline[step.value])
const curNutrient = computed(() => nutrientNames.find((n) => n.key === nutrient.value)!)
const bolus = computed(() => {
  const a = waypoints[step.value]
  const b = waypoints[Math.min(step.value + 1, total - 1)]
  const p = step.value === total - 1 ? 0 : phase.value
  return { x: a[0] + (b[0] - a[0]) * p, y: a[1] + (b[1] - a[1]) * p }
})
const organBand = computed(() => {
  if (step.value === 0) return 392
  if (step.value === 2) return 462
  if (step.value === 3 || step.value === 4) return 534
  return -1
})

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / STEP_MS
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
  nutrient.value = 'starch'
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">消化和吸收：消化道与消化腺</span>
      <span class="sub">食物沿消化道移动，三大营养物质的消化起点与终产物</span>
    </div>

    <div class="picks">
      <button :class="{ on: step === 0 }" @click="jump(0)">口腔</button>
      <button :class="{ on: step === 2 }" @click="jump(2)">胃</button>
      <button :class="{ on: step === 3 || step === 4 }" @click="jump(3)">小肠</button>
      <button :class="{ on: step === 5 }" @click="jump(5)">大肠</button>
    </div>
    <div class="picks">
      <button v-for="n in nutrientNames" :key="n.key" :class="{ on: nutrient === n.key }" @click="nutrient = n.key">
        追踪：{{ n.name }}（{{ n.start }}）
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="食物经过口腔、食道、胃、小肠、大肠的消化吸收过程及三大营养物质分解示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">消化道：口腔 → 咽 → 食道 → 胃 → 小肠 → 大肠 → 肛门｜当前：{{ current.name }}</text>

      <!-- 左：消化道与消化腺 -->
      <rect x="12" y="32" width="308" height="288" rx="12" class="panel" />
      <circle cx="112" cy="62" r="10" class="gland" :class="{ on: step === 0 }" />
      <text x="126" y="66" class="muted" font-size="9.5">唾液腺</text>
      <rect x="38" y="54" width="64" height="24" rx="10" class="organ" :class="{ on: step === 0 }" />
      <text x="70" y="70" text-anchor="middle" class="organ-txt" font-size="10">口腔</text>
      <path d="M70 78 L70 136" class="tract" :class="{ on: step === 1 }" />
      <text x="80" y="112" class="muted" font-size="9.5">食道</text>
      <path d="M70 136 Q62 196 118 196 Q158 196 148 148 Q136 132 104 138 Z" class="organ" :class="{ on: step === 2 }" />
      <text x="112" y="172" text-anchor="middle" class="organ-txt" font-size="11">胃</text>
      <ellipse cx="212" cy="130" rx="52" ry="22" class="liver" />
      <text x="212" y="134" text-anchor="middle" class="organ-txt" font-size="9.5">肝脏（分泌胆汁）</text>
      <circle cx="180" cy="158" r="7" class="gland" />
      <ellipse cx="196" cy="198" rx="32" ry="12" class="gland" />
      <text x="196" y="202" text-anchor="middle" class="organ-txt" font-size="9">胰腺</text>
      <path d="M46 206 L268 206 L268 286 Q268 294 258 294 L56 294 Q46 294 46 286 Z" class="large-int" :class="{ on: step === 5 }" />
      <path d="M76 222 Q110 212 140 224 T204 224 Q236 224 236 240 Q236 256 206 256 T140 256 Q100 256 94 268 Q130 278 180 270 T240 270" class="small-int" :class="{ on: step === 3 || step === 4 }" />
      <text x="160" y="310" text-anchor="middle" class="muted" font-size="9.5">小肠（消化吸收）　大肠（吸收少量水、无机盐）</text>
      <circle :cx="bolus.x" :cy="bolus.y" r="8" class="bolus" />
      <text :x="bolus.x + 12" :y="bolus.y - 10" class="bolus-txt" font-size="9">食糜</text>

      <!-- 右：三大营养物质消化追踪 -->
      <rect x="330" y="32" width="318" height="288" rx="12" class="panel" />
      <text x="344" y="52" class="acc" font-size="11.5">营养物质分解（高亮：{{ curNutrient.name }}）</text>
      <text x="426" y="76" text-anchor="middle" class="muted" font-size="10">口腔</text>
      <text x="496" y="76" text-anchor="middle" class="muted" font-size="10">胃</text>
      <text x="583" y="76" text-anchor="middle" class="muted" font-size="10">小肠</text>
      <rect v-if="organBand >= 0" :x="organBand" y="82" :width="organBand === 534 ? 100 : 68" height="176" rx="6" class="band" />

      <g v-for="(row, i) in [
        { key: 'starch' as NutrientKey, name: '淀粉', segs: [{ x: 392, w: 68, txt: '麦芽糖', cls: 'seg-amber' }, { x: 534, w: 100, txt: '葡萄糖', cls: 'seg-amber-deep' }] },
        { key: 'protein' as NutrientKey, name: '蛋白质', segs: [{ x: 462, w: 68, txt: '多肽', cls: 'seg-rose' }, { x: 534, w: 100, txt: '氨基酸', cls: 'seg-rose-deep' }] },
        { key: 'fat' as NutrientKey, name: '脂肪', segs: [{ x: 534, w: 100, txt: '乳化→甘油、脂肪酸', cls: 'seg-cyan' }] }
      ]" :key="row.key">
        <rect x="340" :y="90 + i * 56" width="296" height="48" rx="8" class="track" :class="{ on: nutrient === row.key }" />
        <text x="350" :y="118 + i * 56" :class="nutrient === row.key ? 'acc' : 't'" font-size="10.5" font-weight="700">{{ row.name }}</text>
        <rect x="392" :y="100 + i * 56" width="242" height="28" rx="6" class="track-bg" />
        <g v-for="(s, j) in row.segs" :key="j">
          <rect :x="s.x" :y="100 + i * 56" :width="s.w" height="28" rx="6" :class="s.cls" />
          <text :x="s.x + s.w / 2" :y="118 + i * 56" text-anchor="middle" class="seg-txt"
            :class="{ 'on-deep': s.cls === 'seg-amber-deep' || s.cls === 'seg-rose-deep' }" font-size="9">{{ s.txt }}</text>
        </g>
      </g>
      <text x="344" y="270" class="muted" font-size="9.5">肝脏分泌胆汁不含消化酶，但能乳化脂肪成微小颗粒</text>
      <text x="344" y="290" class="acc" font-size="9.5">小肠是消化和吸收的主要场所（长 5～6 m、有绒毛、壁薄）</text>

      <!-- 底部时间轴 -->
      <rect x="12" y="330" width="636" height="78" rx="12" class="panel" />
      <g v-for="(t, i) in timeline" :key="t.name" class="step-chip" @click="jump(i)">
        <rect :x="22 + i * 103" y="338" width="97" height="26" rx="7" class="chip-bg" :class="{ on: step === i }" />
        <text :x="70 + i * 103" y="355" text-anchor="middle" :class="step === i ? 'acc' : 't'" font-size="9.5">{{ i + 1 }}. {{ t.name }}</text>
      </g>
      <text x="26" y="388" class="t" font-size="10">{{ current.tip.slice(0, 56) }}</text>
      <text x="26" y="402" class="muted" font-size="9.5">{{ current.tip.slice(56) }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="ctrl primary" @click="togglePlay">{{ playing ? '暂停' : '播放消化过程' }}</button>
      <button class="ctrl" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">第 {{ step + 1 }} / {{ total }} 阶段 · {{ current.name }}｜追踪 {{ curNutrient.name }}（{{ curNutrient.start }} → {{ curNutrient.end }}）</span>
    </div>

    <div class="row">
      <b>当前阶段 · {{ current.name }}：</b>{{ current.tip }}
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
.organ, .liver, .gland, .large-int, .small-int { stroke: var(--jb2-organ-stroke); stroke-width: 1.8; }
.organ { fill: var(--jb2-organ); }
.organ.on, .large-int.on, .small-int.on { fill: var(--jb2-organ-2); stroke: var(--jb2-amber); stroke-width: 2.8; }
.liver { fill: var(--jb2-amber-deep); opacity: 0.75; }
.gland { fill: var(--jb2-amber); opacity: 0.8; }
.gland.on { stroke: var(--jb2-amber); stroke-width: 2.4; }
.organ-txt { fill: var(--jb2-ink); font-weight: 700; }
.tract { stroke: var(--jb2-organ-stroke); stroke-width: 8; stroke-linecap: round; fill: none; }
.tract.on { stroke: var(--jb2-amber); stroke-width: 10; }
.large-int { fill: none; stroke-width: 12; }
.small-int { fill: none; stroke-width: 7; }
.bolus { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); stroke-width: 2; }
.bolus-txt { fill: var(--jb2-amber); }
.band { fill: var(--jb2-on); opacity: 0.6; stroke: var(--jb2-accent-strong); stroke-width: 1.2; }
.track { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.track.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 2; }
.track-bg { fill: var(--jb2-panel-alt); }
.seg-amber { fill: var(--jb2-amber); }
.seg-amber-deep { fill: var(--jb2-amber-deep); }
.seg-rose { fill: var(--jb2-rose); }
.seg-rose-deep { fill: var(--jb2-rose-deep); }
.seg-cyan { fill: var(--jb2-cyan); }
.seg-txt { fill: var(--jb2-ink); font-weight: 700; }
.seg-txt.on-deep { fill: var(--jb2-white); }
.step-chip { cursor: pointer; }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
</style>
