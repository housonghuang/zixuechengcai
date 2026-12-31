<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type TrendKey = 'complex' | 'higher' | 'aquatic'
type ViewKey = 'trend' | 'vertebrate' | 'homology'

const trends: { key: TrendKey; label: string; desc: string }[] = [
  { key: 'complex', label: '简单 → 复杂', desc: '越古老地层生物结构越简单，越晚近越复杂。' },
  { key: 'higher', label: '低等 → 高等', desc: '越古老越低等，越晚近出现越高等的类群。' },
  { key: 'aquatic', label: '水生 → 陆生', desc: '古老地层水生生物多，晚近地层陆生生物多。' }
]
const views: { key: ViewKey; label: string }[] = [
  { key: 'trend', label: '趋势判读' },
  { key: 'vertebrate', label: '主要类群顺序' },
  { key: 'homology', label: '同源器官' }
]
const strata = [
  { name: '最古老地层', life: '原始单细胞、海洋无脊椎动物、藻类', habitat: '水生', rank: '低等', y: 250 },
  { name: '较古老地层', life: '鱼类、两栖类、蕨类植物', habitat: '水陆过渡', rank: '较低等', y: 194 },
  { name: '较晚近地层', life: '爬行类、裸子植物', habitat: '陆生为主', rank: '较高等', y: 138 },
  { name: '最新地层', life: '鸟类、哺乳类、被子植物、人类', habitat: '陆生', rank: '高等', y: 82 }
]
const homology = [
  { name: '鸟翼', x: 470, y: 108, rot: -18 },
  { name: '蝙蝠翼', x: 570, y: 108, rot: -6 },
  { name: '鲸鳍', x: 470, y: 212, rot: 30 },
  { name: '人上肢', x: 570, y: 212, rot: 8 }
]

const trend = ref<TrendKey>('complex')
const view = ref<ViewKey>('trend')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6800
let raf = 0
let last = 0

const activeLayer = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const currentTrend = computed(() => trends.find((t) => t.key === trend.value)!)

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (progress.value >= 1) progress.value -= 1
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
function jumpLayer(i: number) {
  progress.value = (i + 0.02) / 4
}
function reset() {
  playing.value = false
  stopRaf()
  trend.value = 'complex'
  view.value = 'trend'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb4-player">
    <div class="head">
      <span class="title">生物进化的历程：化石证据与进化趋势</span>
      <span class="sub">播放地层由古老到晚近的生物变迁，比较进化趋势与同源器官</span>
    </div>

    <div class="picks">
      <button v-for="t in trends" :key="t.key" type="button" :class="{ on: trend === t.key }" @click="trend = t.key">
        {{ t.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">
        {{ v.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="化石地层、生物进化趋势、脊椎动物进化顺序与同源器官交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="ev-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 化石地层 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12">化石地层（下老上新）</text>
      <text x="430" y="36" text-anchor="end" class="title-txt" font-size="10">{{ strata[activeLayer].name }}</text>
      <line x1="34" y1="292" x2="34" y2="78" class="time-arrow" marker-end="url(#ev-arrow)" />
      <text x="26" y="60" class="muted" font-size="8.5">晚近</text>
      <text x="26" y="306" class="muted" font-size="8.5">古老</text>

      <g v-for="(s, i) in strata" :key="s.name" :opacity="i <= activeLayer ? 1 : 0.38">
        <rect
          :x="46"
          :y="s.y"
          width="384"
          height="54"
          rx="8"
          :class="activeLayer === i ? 'layer-on' : 'layer'"
        />
        <text x="58" :y="s.y + 20" :class="activeLayer === i ? 'accent' : 'title-txt'" font-size="10">{{ s.name }}</text>
        <text x="58" :y="s.y + 40" class="txt" font-size="9">{{ s.life }}</text>

        <!-- 化石示意 -->
        <g v-if="i === 0">
          <ellipse cx="286" cy="s.y + 28" rx="14" ry="9" class="fossil" />
          <line x1="274" y1="s.y + 28" x2="298" y2="s.y + 28" class="fossil-line" />
          <path d="M308 s.y+38 Q314 s.y+20 320 s.y+38 Q326 s.y+22 332 s.y+38" class="algae" />
        </g>
        <g v-else-if="i === 1">
          <ellipse cx="286" cy="s.y + 28" rx="14" ry="7" class="fossil" />
          <path :d="`M300 ${s.y + 28} L312 ${s.y + 20} L312 ${s.y + 36} Z`" class="fossil" />
          <circle cx="279" cy="s.y + 26" r="1.5" class="fossil-line" />
          <path :d="`M320 ${s.y + 38} Q326 ${s.y + 22} 334 ${s.y + 30} L338 ${s.y + 36}`" class="fossil-line" />
        </g>
        <g v-else-if="i === 2">
          <path :d="`M274 ${s.y + 32} Q292 ${s.y + 18} 306 ${s.y + 30} L318 ${s.y + 34}`" class="fossil-line" />
          <path :d="`M326 ${s.y + 40} L332 ${s.y + 16} M320 ${s.y + 28} L332 ${s.y + 22} M332 ${s.y + 22} L344 ${s.y + 28}`" class="algae" />
        </g>
        <g v-else>
          <path :d="`M272 ${s.y + 32} Q284 ${s.y + 16} 298 ${s.y + 32} Q284 ${s.y + 26} 272 ${s.y + 32} Z`" class="fossil" />
          <ellipse cx="320" cy="s.y + 30" rx="10" ry="7" class="fossil" />
          <circle cx="330" cy="s.y + 24" r="4" class="fossil" />
        </g>

        <!-- 趋势标签 -->
        <rect
          x="352"
          :y="s.y + 8"
          width="68"
          height="17"
          rx="6"
          :class="trend === 'aquatic' ? 'tag-on' : 'tag'"
        />
        <text x="386" :y="s.y + 20" text-anchor="middle" :class="trend === 'aquatic' ? 'accent' : 'txt'" font-size="8.5">
          {{ s.habitat }}
        </text>
        <rect
          x="352"
          :y="s.y + 29"
          width="68"
          height="17"
          rx="6"
          :class="trend === 'higher' ? 'tag-on' : 'tag'"
        />
        <text x="386" :y="s.y + 41" text-anchor="middle" :class="trend === 'higher' ? 'accent' : 'txt'" font-size="8.5">
          {{ s.rank }}
        </text>
        <g v-if="trend === 'complex'">
          <rect v-for="k in i + 1" :key="k" :x="346 - k * 10" :y="s.y + 6" width="7" height="8" rx="2" class="bar" />
        </g>
      </g>

      <!-- 右侧证据面板 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel" />
      <text x="470" y="36" class="accent" font-size="12">{{ views.find((v) => v.key === view)!.label }}</text>

      <g v-if="view === 'trend'">
        <rect v-for="(t, i) in trends" :key="t.key" x="468" :y="52 + i * 58" width="166" height="48" rx="8" :class="trend === t.key ? 'tag-on' : 'tag'" />
        <text v-for="(t, i) in trends" :key="'l' + t.key" x="478" :y="72 + i * 58" :class="trend === t.key ? 'accent' : 'title-txt'" font-size="10.5">
          {{ t.label }}
        </text>
        <text x="478" :y="88 + i * 58" v-for="(t, i) in trends" :key="'d' + t.key" class="txt" font-size="8.5">
          {{ t.desc.slice(0, 15) }}
        </text>
        <rect x="468" y="232" width="166" height="70" rx="9" class="callout" />
        <text x="478" y="252" class="title-txt" font-size="10">最直接、最重要的证据</text>
        <text x="478" y="270" class="txt" font-size="9">化石：保存在地层中的</text>
        <text x="478" y="285" class="txt" font-size="9">古代生物遗体、遗物或遗迹</text>
        <text x="478" y="299" class="muted" font-size="8.5">另有比较解剖、胚胎、分子证据</text>
      </g>

      <g v-else-if="view === 'vertebrate'">
        <text x="470" y="64" class="title-txt" font-size="10">脊椎动物大致顺序</text>
        <g v-for="(n, i) in ['鱼类', '两栖类', '爬行类', '鸟类与哺乳类']" :key="n">
          <rect x="470" :y="76 + i * 36" width="162" height="28" rx="8" :class="activeLayer === i ? 'tag-on' : 'tag'" />
          <text x="551" :y="95 + i * 36" text-anchor="middle" :class="activeLayer === i ? 'accent' : 'txt'" font-size="10">{{ n }}</text>
          <path v-if="i < 3" :d="`M551 ${104 + i * 36} L551 ${110 + i * 36}`" class="chain-arrow" marker-end="url(#ev-arrow)" />
        </g>
        <text x="470" y="238" class="title-txt" font-size="10">植物大致顺序</text>
        <text x="470" y="258" class="txt" font-size="9">藻类 → 苔藓 → 蕨类</text>
        <text x="470" y="276" class="txt" font-size="9">→ 裸子植物 → 被子植物</text>
        <text x="470" y="298" class="muted" font-size="8.5">总体：简单→复杂，水生→陆生</text>
      </g>

      <g v-else>
        <text x="470" y="62" class="title-txt" font-size="10">基本结构相似的骨骼</text>
        <g v-for="h in homology" :key="h.name" :transform="`translate(${h.x} ${h.y}) rotate(${h.rot})`">
          <path d="M0 30 L0 4 L24 -8 M0 4 L26 14 M24 -8 L40 -14 M26 14 L40 10 M40 -14 L52 -18 M40 10 L52 12" class="bone" />
          <circle cx="0" cy="30" r="3" class="bone-joint" />
        </g>
        <text v-for="h in homology" :key="'t' + h.name" :x="h.x + 22" :y="h.y + 46" text-anchor="middle" class="txt" font-size="9">
          {{ h.name }}
        </text>
        <rect x="468" y="252" width="166" height="50" rx="9" class="callout" />
        <text x="478" y="270" class="accent" font-size="9.5">同源器官 → 共同祖先</text>
        <text x="478" y="288" class="txt" font-size="8.5">起源相同、结构相似，功能不同</text>
      </g>

      <!-- 底部三大趋势 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">进化总体趋势（点击切换突出显示）</text>
      <g v-for="(t, i) in trends" :key="'b' + t.key" class="clickable" @click="trend = t.key">
        <rect :x="28 + i * 152" y="358" width="138" height="36" rx="8" :class="trend === t.key ? 'tag-on' : 'tag'" />
        <text :x="97 + i * 152" y="381" text-anchor="middle" :class="trend === t.key ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ t.label }}
        </text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ strata[activeLayer].name }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ currentTrend.desc }} 化石是研究生物进化最直接、最重要的证据。</span></div>
    <div class="note">越古老的地层中，生物越简单、越低等、水生生物越多；越晚近的地层中，生物越复杂、越高等、陆生生物越多。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.time-arrow { stroke: var(--jb4-accent); stroke-width: 2; }
.layer { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1.2; }
.layer-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 2.2; }
.fossil { fill: var(--jb4-organ); stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.fossil-line { fill: none; stroke: var(--jb4-organ-stroke); stroke-width: 1.5; }
.algae { fill: none; stroke: var(--jb4-green); stroke-width: 1.8; }
.tag { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.tag-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.6; }
.bar { fill: var(--jb4-green); }
.chain-arrow { stroke: var(--jb4-accent); stroke-width: 1.6; }
.bone { fill: none; stroke: var(--jb4-amber); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.bone-joint { fill: var(--jb4-rose); }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
