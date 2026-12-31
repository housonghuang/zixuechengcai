<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CaseKey = 'deforest' | 'afforest' | 'acid' | 'greenhouse' | 'water'

const cases: {
  key: CaseKey
  label: string
  cause: string[]
  effect: string[]
  action: string[]
  gauge: string
}[] = [
  {
    key: 'deforest',
    label: '乱砍滥伐',
    cause: ['乱砍滥伐、毁林开荒、', '过度放牧'],
    effect: ['植被减少，水土流失、土壤沙化，', '生物栖息地遭到破坏'],
    action: ['植树造林、退耕还林还草、', '合理放牧'],
    gauge: '植被覆盖率'
  },
  {
    key: 'afforest',
    label: '植树造林',
    cause: ['人工造林、退耕还林、', '保护天然林'],
    effect: ['涵养水源、保持水土，', '改善空气质量和生物栖息地'],
    action: ['长期管护，保护生物多样性'],
    gauge: '植被覆盖率'
  },
  {
    key: 'acid',
    label: '酸雨',
    cause: ['燃烧含硫煤和石油，排放', '二氧化硫等气体'],
    effect: ['使土壤和水体酸化，腐蚀建筑物，', '危害植物与鱼类'],
    action: ['使用清洁能源、安装脱硫设备、', '减少废气排放'],
    gauge: '雨水酸化程度'
  },
  {
    key: 'greenhouse',
    label: '温室效应',
    cause: ['大量燃烧化石燃料、毁林，', '使 CO₂ 等温室气体增多'],
    effect: ['全球变暖，冰川融化、海平面上升，', '极端天气增多'],
    action: ['节能减排、绿色低碳出行、', '植树造林'],
    gauge: '大气 CO₂ 相对量'
  },
  {
    key: 'water',
    label: '水体污染',
    cause: ['生活污水、工业废水和', '化肥农药随径流进入水体'],
    effect: ['水体富营养化，藻类大量繁殖', '（水华 / 赤潮），鱼类缺氧死亡'],
    action: ['污水达标排放、减少化肥农药、', '垃圾分类'],
    gauge: '藻类繁殖程度'
  }
]

const trees = [
  { x: 66, y: 196, s: 1 }, { x: 112, y: 178, s: 1.1 }, { x: 158, y: 164, s: 1 },
  { x: 204, y: 152, s: 1.15 }, { x: 250, y: 144, s: 1 }, { x: 296, y: 152, s: 1.1 },
  { x: 342, y: 166, s: 1 }, { x: 88, y: 214, s: 0.9 }, { x: 180, y: 196, s: 0.95 },
  { x: 274, y: 194, s: 0.95 }, { x: 360, y: 200, s: 0.9 }, { x: 226, y: 218, s: 0.9 }
]

const current = ref<CaseKey>('deforest')
const mitigation = ref(false)
const t = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 5200
let raf = 0
let last = 0

const active = computed(() => cases.find((c) => c.key === current.value)!)
const progressPct = computed(() => t.value * 100)
const ease = computed(() => t.value * t.value * (3 - 2 * t.value))

const cover = computed(() => {
  const e = ease.value
  switch (current.value) {
    case 'deforest':
      return mitigation.value ? 1 - 0.78 * Math.sin(e * Math.PI) : 1 - 0.85 * e
    case 'afforest':
      return 0.15 + 0.8 * e
    case 'acid':
      return 1 - (mitigation.value ? 0.18 : 0.55) * e
    case 'greenhouse':
      return 1 - (mitigation.value ? 0.1 : 0.28) * e
    case 'water':
      return 1 - 0.3 * e
  }
})
const visibleTrees = computed(() => Math.round(cover.value * trees.length))
const erosion = computed(() => Math.max(0, 1 - cover.value))
const gaugePct = computed(() => {
  const e = ease.value
  if (current.value === 'afforest') return cover.value * 100
  if (current.value === 'deforest') return cover.value * 100
  if (current.value === 'acid') return (mitigation.value ? 15 + 18 * e : 15 + 70 * e)
  if (current.value === 'greenhouse') return (mitigation.value ? 20 + 12 * e : 20 + 72 * e)
  return (mitigation.value ? 12 + 20 * e : 12 + 78 * e)
})
const gaugeText = computed(() => {
  const v = Math.round(gaugePct.value)
  if (current.value === 'acid') return `pH 约 ${(6.5 - v / 100 * 2.1).toFixed(1)}（<5.6 为酸雨）`
  if (current.value === 'greenhouse') return `相对量 ${v}%`
  if (current.value === 'water') return `藻类密度 ${v}%`
  return `约 ${v}%`
})
const runoffDrops = Array.from({ length: 7 }, (_, i) => ({ x: 90 + i * 44, offset: i * 0.14 }))

function dropY(offset: number) {
  return 186 + ((t.value + offset) % 1) * 64
}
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
  t.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (t.value >= 1) t.value -= 1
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
function setCase(key: CaseKey) {
  current.value = key
  t.value = 0
}
function toggleMitigation() {
  mitigation.value = !mitigation.value
}
function reset() {
  playing.value = false
  stopRaf()
  current.value = 'deforest'
  mitigation.value = false
  t.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">分析人类活动对生态环境的影响</span>
      <span class="sub">观察植被变化与水土流失过程，分析酸雨、温室效应和水体污染的成因与对策</span>
    </div>

    <div class="picks">
      <button v-for="c in cases" :key="c.key" type="button" :class="{ on: current === c.key }" @click="setCase(c.key)">
        {{ c.label }}
      </button>
    </div>
    <div class="picks">
      <button type="button" :class="{ on: mitigation }" @click="toggleMitigation">
        {{ mitigation ? '✓ 已采取治理措施' : '○ 未采取治理措施' }}
      </button>
      <button type="button" @click="t = 0">回到起始状态</button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="人类活动导致植被破坏、水土流失与治理恢复的动态示意图">
      <rect x="0" y="0" width="660" height="420" class="svg-bg" />

      <!-- 左：山坡与河流动态场景 -->
      <rect x="14" y="14" width="406" height="286" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">{{ active.label }} · 生态环境变化</text>
      <text x="28" y="54" class="muted" font-size="9.5">
        {{ mitigation ? '治理措施生效：植被逐步恢复、污染减轻' : '无治理措施：植被减少、环境问题加剧' }}
      </text>

      <!-- 天空与大气现象 -->
      <rect x="28" y="66" width="378" height="116" rx="8" class="sky" />
      <g v-if="current === 'acid' || current === 'deforest' || current === 'afforest'">
        <line v-for="(d, i) in runoffDrops" :key="'r' + i"
          :x1="d.x" :y1="74" :x2="d.x - 12" :y2="94" :class="current === 'acid' ? 'acid-rain' : 'rain'" />
      </g>
      <g v-if="current === 'greenhouse'">
        <path d="M40 146 Q120 130 200 146 T388 142" class="heat-line" />
        <text x="330" y="96" class="title-txt" font-size="11">CO₂ 增多 → 升温</text>
      </g>
      <g v-if="current === 'water'">
        <text x="40" y="90" class="title-txt" font-size="10.5">氮、磷等随径流汇入水体</text>
      </g>

      <!-- 山坡 -->
      <path d="M28 196 Q140 130 250 150 Q340 164 406 198 L406 250 L28 250 Z" class="hill" />
      <path d="M28 196 Q140 130 250 150 Q340 164 406 198" class="hill-line" />
      <g v-for="(tr, i) in trees" :key="i" v-show="i < visibleTrees" :transform="`translate(${tr.x} ${tr.y}) scale(${tr.s})`">
        <line x1="0" y1="0" x2="0" y2="16" class="trunk" />
        <path d="M0 -20 L-12 2 L12 2 Z" class="crown" />
        <path d="M0 -12 L-15 10 L15 10 Z" class="crown" />
      </g>

      <!-- 径流与泥沙 -->
      <g v-if="erosion > 0.08 && (current === 'deforest' || current === 'afforest')">
        <circle v-for="(d, i) in runoffDrops" :key="'e' + i" :cx="d.x" :cy="dropY(d.offset)" r="2.5"
          :class="'soil-drop'" :opacity="erosion" />
        <path d="M78 208 Q180 236 276 244 T396 248" class="runoff" :opacity="erosion" />
      </g>

      <!-- 河流与水体 -->
      <rect x="28" y="250" width="378" height="38" rx="6" class="river" />
      <path d="M40 268 Q100 262 160 268 T280 268 T394 266" class="wave" />
      <g v-if="current === 'water'">
        <circle v-for="(a, i) in runoffDrops" :key="'a' + i" :cx="a.x" :cy="262 + Math.sin(t * 6.28 + i) * 4"
          :r="2 + (gaugePct / 100) * 5" class="algae" :opacity="0.3 + gaugePct / 140" />
      </g>
      <text x="28" y="292" class="muted" font-size="9">
        植被覆盖率 {{ Math.round(cover * 100) }}% ｜ 水土流失风险 {{ erosion > 0.55 ? '高' : erosion > 0.25 ? '中' : '低' }}
      </text>

      <!-- 右：影响分析 -->
      <rect x="432" y="14" width="214" height="286" rx="12" class="panel" />
      <text x="446" y="36" class="accent" font-size="13">影响分析</text>
      <text x="446" y="56" class="title-txt" font-size="10.5">主要成因</text>
      <text v-for="(line, i) in active.cause" :key="'c' + i" x="446" :y="72 + i * 13" class="txt" font-size="9.5">{{ line }}</text>
      <text x="446" y="105" class="title-txt" font-size="10.5">生态环境后果</text>
      <text v-for="(line, i) in active.effect" :key="'e' + i" x="446" :y="121 + i * 13" class="txt" font-size="9.5">{{ line }}</text>
      <text x="446" y="158" class="title-txt" font-size="10.5">治理对策</text>
      <text v-for="(line, i) in active.action" :key="'a' + i" x="446" :y="174 + i * 13" class="txt" font-size="9.5">{{ line }}</text>

      <rect x="446" y="204" width="186" height="82" rx="10" class="chip" />
      <text x="458" y="224" class="title-txt" font-size="10.5">{{ active.gauge }}</text>
      <text x="458" y="242" class="txt" font-size="9.5">{{ gaugeText }}</text>
      <rect x="458" y="252" width="162" height="9" rx="5" class="gauge-track" />
      <rect x="458" y="252" :width="162 * gaugePct / 100" height="9" rx="5"
        :class="gaugePct > 60 ? 'gauge bad' : 'gauge good'" />
      <text x="458" y="277" class="muted" font-size="8.8">
        {{ mitigation ? '采取措施后趋势向好' : '不采取措施将持续恶化' }}
      </text>

      <!-- 底部结论 -->
      <rect x="14" y="310" width="632" height="98" rx="12" class="panel" />
      <text x="28" y="332" class="accent" font-size="11.5">判读与反思</text>
      <text x="112" y="332" class="txt" font-size="10.5">
        人类活动既可能破坏生态环境，也可能改善生态环境，关键在于是否遵循生态规律。
      </text>
      <text x="28" y="354" class="txt" font-size="10.5">
        酸雨主要由二氧化硫等气体引起；温室效应加剧与 CO₂ 等温室气体增多有关；过度放牧、乱砍滥伐会加速土地荒漠化。
      </text>
      <text x="28" y="376" class="muted" font-size="9.5">
        调查当地环境问题时，可通过实地观察、查阅资料、对照实验等方法收集证据，再提出可行的治理建议。
      </text>
      <rect x="28" y="386" width="596" height="8" rx="4" class="progress-track" />
      <rect x="28" y="386" :width="596 * progressPct / 100" height="8" rx="4" class="progress-fill" />
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放变化过程' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ active.label }} · 植被 {{ Math.round(cover * 100) }}% · {{ gaugeText }}</span>
    </div>

    <div class="row">
      <b>结论：</b>
      <span>植被破坏会加剧水土流失与荒漠化；酸雨、温室效应、水体污染多源于污染物排放，可通过节能减排、植树造林与达标排放缓解。</span>
    </div>
    <div class="note">切换「治理措施」可对比同一情形下的不同趋势；播放时观察树木数量与径流泥沙的变化。</div>
  </div>
</template>

<style scoped>
.svg-bg { fill: var(--jb3-bg); }
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.4; }
.chip { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.sky { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.rain { stroke: var(--jb3-water); stroke-width: 1.6; }
.acid-rain { stroke: var(--jb3-rose); stroke-width: 1.8; }
.heat-line { fill: none; stroke: var(--jb3-rose); stroke-width: 2.4; }
.hill { fill: var(--jb3-soil); opacity: 0.32; }
.hill-line { fill: none; stroke: var(--jb3-soil); stroke-width: 2.4; }
.trunk { stroke: var(--jb3-soil); stroke-width: 2.4; }
.crown { fill: var(--jb3-green-deep); stroke: var(--jb3-green); stroke-width: 1; }
.soil-drop { fill: var(--jb3-amber-deep); }
.runoff { fill: none; stroke: var(--jb3-amber); stroke-width: 2.2; stroke-dasharray: 5 3; }
.river { fill: var(--jb3-water); opacity: 0.28; }
.wave { fill: none; stroke: var(--jb3-cyan); stroke-width: 1.6; }
.algae { fill: var(--jb3-green); }
.gauge-track { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.gauge.bad { fill: var(--jb3-rose); }
.gauge.good { fill: var(--jb3-green); }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-amber); }
.title-txt { fill: var(--jb3-title); }
.progress-track { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.progress-fill { fill: var(--jb3-accent-strong); }
.controls { margin-top: 8px; }
</style>
