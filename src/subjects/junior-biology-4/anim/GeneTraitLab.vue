<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'trait' | 'transgene' | 'env'
type TraitKind = 'shape' | 'physio' | 'behavior'
type Light = 'light' | 'dark'

const modes: { key: Mode; label: string }[] = [
  { key: 'trait', label: '性状与相对性状' },
  { key: 'transgene', label: '转基因超级鼠' },
  { key: 'env', label: '基因与环境' }
]
const traitKinds: { key: TraitKind; label: string }[] = [
  { key: 'shape', label: '形态结构' },
  { key: 'physio', label: '生理特性' },
  { key: 'behavior', label: '行为方式' }
]
const stageSets: Record<Mode, string[]> = {
  trait: ['性状的概念', '相对性状', '基因控制性状', '环境影响性状'],
  transgene: ['提取目的基因', '显微注射', '胚胎移植', '超级鼠出生'],
  env: ['基因型相同', '环境不同', '性状表现差异', '基因 + 环境']
}

const traitCases: Record<TraitKind, { title: string; left: string; right: string; note: string }> = {
  shape: {
    title: '形态结构：豌豆粒形',
    left: '圆粒',
    right: '皱粒',
    note: '同种生物（豌豆）同一性状（粒形）的不同表现形式，是一对相对性状。'
  },
  physio: {
    title: '生理特性：人的血型',
    left: 'A 型血',
    right: 'B 型血',
    note: '血型等生理特征也是性状；不同血型是同一性状的不同表现。'
  },
  behavior: {
    title: '行为方式：动物行为',
    left: '蜜蜂采蜜',
    right: '鸟类迁徙',
    note: '行为方式属于性状；相对性状必须是同种生物同一性状的不同表现。'
  }
}

const mode = ref<Mode>('trait')
const traitKind = ref<TraitKind>('shape')
const light = ref<Light>('light')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 6000
let raf = 0
let last = 0

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
function wrap(text: string, max = 14): string[] {
  const out: string[] = []
  for (let i = 0; i < text.length; i += max) out.push(text.slice(i, i + max))
  return out.slice(0, 5)
}

const stages = computed(() => stageSets[mode.value])
const stageIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const trait = computed(() => traitCases[traitKind.value])
const bulletLines = computed(() => {
  const bullets =
    mode.value === 'trait'
      ? ['性状含形态结构、生理和行为', '相对性状：同种同一性状', '基因是有遗传效应的 DNA 片段']
      : mode.value === 'transgene'
        ? ['大鼠生长激素基因转入小鼠', '受精卵发育成转基因超级鼠', '体型增大证明基因控制性状']
        : ['同一株植物的基因相同', '光照影响叶绿素形成', '性状表现还受环境影响']
  return bullets.map((b) => wrap(b, 15))
})
const calloutLines = computed(() => wrap(info.value.callout, 14))
const info = computed(() => {
  if (mode.value === 'trait') {
    return {
      heading: '基因与性状：基因控制生物的性状',
      callout: trait.value.note
    }
  }
  if (mode.value === 'transgene') {
    return {
      heading: '转基因超级鼠：转入大鼠生长激素基因',
      callout: '转入大鼠生长激素基因的小鼠体型明显增大，说明基因控制生物的性状。'
    }
  }
  return {
    heading: '性状表现 = 基因 + 环境条件',
    callout: '基因相同，光照等环境条件不同，性状表现也可能不同；环境引起的改变若遗传物质未变，一般不遗传。'
  }
})

/* 转基因动画：目的基因移动与超级鼠生长 */
const geneT = computed(() => clamp01(progress.value / 0.45))
const geneX = computed(() => lerp(96, 262, geneT.value))
const geneY = computed(() => lerp(106, 186, geneT.value) - 22 * Math.sin(Math.PI * geneT.value))
const superScale = computed(() => 0.7 + 0.55 * clamp01((progress.value - 0.4) / 0.55))

/* 环境动画：植株生长 */
const plantBase = computed(() => 22 + 62 * clamp01(progress.value / 0.85))
const rightPlantHeight = computed(() => plantBase.value * (light.value === 'light' ? 1 : 0.62))
const rightLeafColor = computed(() => (light.value === 'light' ? 'var(--jb4-green)' : 'var(--jb4-amber)'))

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
function jump(i: number) {
  progress.value = i / 4 + 0.03
}
function setMode(m: Mode) {
  mode.value = m
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'trait'
  traitKind.value = 'shape'
  light.value = 'light'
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
      <span class="title">基因与生物性状的关系</span>
      <span class="sub">比较性状类型、转基因超级鼠与环境影响，播放观察基因如何控制性状</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.label }}
      </button>
      <template v-if="mode === 'trait'">
        <button
          v-for="k in traitKinds"
          :key="k.key"
          type="button"
          :class="{ on: traitKind === k.key }"
          @click="traitKind = k.key"
        >
          {{ k.label }}
        </button>
      </template>
      <template v-else-if="mode === 'env'">
        <button type="button" :class="{ on: light === 'light' }" @click="light = 'light'">右侧：光照充足</button>
        <button type="button" :class="{ on: light === 'dark' }" @click="light = 'dark'">右侧：遮光培养</button>
      </template>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="性状类型与相对性状、转基因超级鼠和环境对性状影响交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="jb4-gt-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 主图 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="title-txt" font-size="12">{{ info.heading }}</text>
      <text x="430" y="36" text-anchor="end" class="accent" font-size="10">{{ stages[stageIdx] }}</text>
      <line x1="28" y1="46" x2="430" y2="46" class="divider" />

      <!-- 顶部：染色体 → DNA → 基因 → 性状 -->
      <rect x="28" y="56" width="402" height="52" rx="9" class="chain-box" />
      <text x="42" y="76" class="muted" font-size="9">染色体</text>
      <rect x="42" y="82" width="34" height="14" rx="6" class="chrom" />
      <path d="M82 88 L106 88" class="chain-arrow" marker-end="url(#jb4-gt-arrow)" />
      <text x="114" y="76" class="muted" font-size="9">DNA</text>
      <path d="M114 94 Q126 80 138 94 Q150 108 162 94" class="dna" />
      <path d="M170 88 L194 88" class="chain-arrow" marker-end="url(#jb4-gt-arrow)" />
      <text x="202" y="76" class="accent" font-size="9">基因（遗传效应片段）</text>
      <rect x="202" y="82" width="76" height="14" rx="6" class="gene-seg" />
      <path d="M286 88 L310 88" class="chain-arrow" marker-end="url(#jb4-gt-arrow)" />
      <text x="318" y="76" class="green-txt" font-size="9">控制</text>
      <text x="346" y="76" class="title-txt" font-size="9">性状</text>
      <rect x="318" y="82" width="96" height="14" rx="6" class="trait-seg" />
      <text x="366" y="93" text-anchor="middle" class="ink-txt" font-size="8.5">形态/生理/行为</text>

      <!-- 性状与相对性状 -->
      <g v-if="mode === 'trait'">
        <text x="28" y="132" class="accent" font-size="10.5">{{ trait.title }}</text>
        <rect x="28" y="144" width="186" height="128" rx="10" class="compare-card" />
        <rect x="256" y="144" width="174" height="128" rx="10" class="compare-card" />
        <text x="121" y="252" text-anchor="middle" class="title-txt" font-size="11">{{ trait.left }}</text>
        <text x="343" y="252" text-anchor="middle" class="title-txt" font-size="11">{{ trait.right }}</text>
        <text x="235" y="210" text-anchor="middle" class="accent" font-size="11">vs</text>

        <template v-if="traitKind === 'shape'">
          <circle cx="121" cy="198" r="26" class="round-pea" />
          <path d="M319 172 Q334 180 328 196 Q342 206 330 218 Q316 224 316 210 Q302 204 316 192 Z" class="wrinkled-pea" />
        </template>
        <template v-else-if="traitKind === 'physio'">
          <path d="M121 168 Q146 198 121 224 Q96 198 121 168 Z" class="blood" />
          <text x="121" y="205" text-anchor="middle" class="ink-txt" font-size="13">A</text>
          <path d="M343 168 Q368 198 343 224 Q318 198 343 168 Z" class="blood" />
          <text x="343" y="205" text-anchor="middle" class="ink-txt" font-size="13">B</text>
        </template>
        <template v-else>
          <ellipse cx="108" cy="196" rx="14" ry="18" class="bee" />
          <path d="M96 182 Q80 168 88 160 M120 182 Q136 168 128 160" class="wing" />
          <path d="M130 204 L160 190 M130 210 L160 212" class="leg" />
          <path d="M300 206 Q324 168 348 196 Q372 168 396 206" class="bird" />
          <circle cx="348" cy="200" r="10" class="bee" />
        </template>
        <text x="28" y="296" class="muted" font-size="9.5">{{ trait.note.slice(0, 28) }}</text>
      </g>

      <!-- 转基因超级鼠 -->
      <g v-else-if="mode === 'transgene'">
        <text x="28" y="132" class="accent" font-size="10.5">显微注射：把大鼠生长激素基因导入小鼠受精卵</text>
        <text x="64" y="158" text-anchor="middle" class="muted" font-size="9">大鼠（提供目的基因）</text>
        <path d="M48 176 Q64 164 82 176 L88 190 L40 190 Z" class="rat" />
        <circle cx="88" cy="176" r="6" class="rat" />
        <path d="M40 190 Q24 198 20 210" class="tail" />
        <!-- 目的基因片段移动 -->
        <circle :cx="geneX" :cy="geneY" r="7" class="gene-dot" />
        <text x="196" y="164" class="purple-txt" font-size="9">生长激素基因</text>
        <text x="262" y="164" text-anchor="middle" class="muted" font-size="9">小鼠受精卵</text>
        <circle cx="262" cy="190" r="12" class="egg-cell" />
        <!-- 对照鼠与超级鼠 -->
        <text x="128" y="286" text-anchor="middle" class="muted" font-size="9.5">普通小鼠</text>
        <path d="M100 252 Q128 234 156 252 L162 268 L94 268 Z" class="mouse" />
        <circle cx="160" cy="250" r="8" class="mouse" />
        <path d="M94 266 Q76 274 74 282" class="tail" />
        <text x="338" y="286" text-anchor="middle" :class="stageIdx >= 2 ? 'accent' : 'muted'" font-size="9.5">
          转基因超级鼠
        </text>
        <g :transform="`translate(338 260) scale(${superScale}) translate(-338 -260)`">
          <path d="M286 250 Q338 222 390 250 L396 270 L280 270 Z" class="mouse-super" />
          <circle cx="392" cy="246" r="10" class="mouse-super" />
          <path d="M280 268 Q256 280 250 290" class="tail" />
          <text x="338" y="238" text-anchor="middle" class="amber-txt" font-size="9">体型明显增大</text>
        </g>
      </g>

      <!-- 基因与环境 -->
      <g v-else>
        <text x="28" y="132" class="accent" font-size="10.5">基因型相同的两株植物，置于不同环境</text>
        <!-- 左侧（对照，有光） -->
        <text x="130" y="156" text-anchor="middle" class="muted" font-size="9.5">有光（对照组）</text>
        <g v-if="light === 'light'">
          <path d="M80 162 L88 170 M118 152 L126 160 M152 164 L160 172" class="sunray" />
          <circle cx="130" cy="148" r="8" class="sun" />
        </g>
        <path :d="`M130 268 L130 ${268 - plantBase}`" class="stem" />
        <path :d="`M130 ${268 - plantBase * 0.75} Q${106 - plantBase * 0.12} ${256 - plantBase * 0.85} ${96 - plantBase * 0.16} ${242 - plantBase * 0.9} Q${116} ${244 - plantBase * 0.85} 130 ${268 - plantBase * 0.75} Z`" class="leaf" />
        <path :d="`M130 ${268 - plantBase * 0.6} Q${154 + plantBase * 0.12} ${256 - plantBase * 0.7} ${164 + plantBase * 0.16} ${242 - plantBase * 0.75} Q${144} ${244 - plantBase * 0.7} 130 ${268 - plantBase * 0.6} Z`" class="leaf" />
        <path d="M100 268 L160 268 L152 292 L108 292 Z" class="pot" />
        <!-- 右侧（可变环境） -->
        <text x="330" y="156" text-anchor="middle" :class="light === 'light' ? 'green-txt' : 'amber-txt'" font-size="9.5">
          {{ light === 'light' ? '有光（实验组）' : '遮光（实验组）' }}
        </text>
        <g v-if="light === 'dark'">
          <rect x="266" y="164" width="128" height="102" rx="8" class="shade" />
          <text x="330" y="182" text-anchor="middle" class="muted" font-size="9">无光处理</text>
        </g>
        <path :d="`M330 268 L330 ${268 - rightPlantHeight}`" class="stem" />
        <path :d="`M330 ${268 - rightPlantHeight * 0.75} Q${310} ${256 - rightPlantHeight * 0.85} ${300} ${244 - rightPlantHeight * 0.9} Q${318} ${246 - rightPlantHeight * 0.85} 330 ${268 - rightPlantHeight * 0.75} Z`" :fill="rightLeafColor" class="leaf-env" />
        <path :d="`M330 ${268 - rightPlantHeight * 0.6} Q${350} ${256 - rightPlantHeight * 0.7} ${360} ${244 - rightPlantHeight * 0.75} Q${342} ${246 - rightPlantHeight * 0.7} 330 ${268 - rightPlantHeight * 0.6} Z`" :fill="rightLeafColor" class="leaf-env" />
        <path d="M300 268 L360 268 L352 292 L308 292 Z" class="pot" />
        <text x="28" y="304" class="txt" font-size="9.5">两组基因型相同（如 DD）；叶绿素形成需要光，遮光植株发黄、长势弱</text>
      </g>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel2" />
      <text x="470" y="36" class="accent" font-size="12">概念与要点</text>
      <g v-for="(lines, i) in bulletLines" :key="i">
        <text v-for="(line, j) in lines" :key="j" x="470" :y="58 + i * 38 + j * 15" class="txt" font-size="9.5">
          {{ j === 0 ? '· ' : '' }}{{ line }}
        </text>
      </g>
      <rect x="466" y="182" width="170" height="118" rx="9" class="callout" />
      <text x="476" y="202" class="title-txt" font-size="10.5">{{ stages[stageIdx] }}</text>
      <text v-for="(line, i) in calloutLines" :key="i" x="476" :y="222 + i * 16" class="txt" font-size="9.5">
        {{ line }}
      </text>

      <!-- 底部阶段 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">观察步骤（点击定位）</text>
      <g v-for="(s, i) in stages" :key="s" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 154" y="358" width="144" height="36" rx="8" class="chip" :class="{ on: stageIdx === i }" />
        <text :x="100 + i * 154" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ s }}
        </text>
        <path
          v-if="i < 3"
          :d="`M${174 + i * 154} 376 L${179 + i * 154} 376`"
          class="chain-arrow"
          marker-end="url(#jb4-gt-arrow)"
        />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        {{ modes.find((m) => m.key === mode)!.label }} · {{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ info.callout }}</span>
    </div>
    <div class="note">
      基因是有遗传效应的 DNA 片段，位于染色体上；基因控制生物的性状，同时性状的表现还受到环境条件的影响。
    </div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.panel2 { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.chain-box { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.divider { stroke: var(--jb4-border); stroke-width: 1; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.green-txt { fill: var(--jb4-green); }
.amber-txt { fill: var(--jb4-amber); }
.purple-txt { fill: var(--jb4-purple); }
.ink-txt { fill: var(--jb4-ink); }
.chrom { fill: var(--jb4-blue); stroke: var(--jb4-accent); stroke-width: 1; }
.dna { fill: none; stroke: var(--jb4-cyan); stroke-width: 2; }
.gene-seg { fill: var(--jb4-purple); fill-opacity: 0.75; stroke: var(--jb4-purple); stroke-width: 1; }
.trait-seg { fill: var(--jb4-green); fill-opacity: 0.55; stroke: var(--jb4-green-deep); stroke-width: 1; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.compare-card { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.round-pea { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 2; }
.wrinkled-pea { fill: var(--jb4-amber); fill-opacity: 0.7; stroke: var(--jb4-soil); stroke-width: 1.6; }
.blood { fill: var(--jb4-rose); stroke: var(--jb4-rose-deep); stroke-width: 1.4; }
.bee { fill: var(--jb4-amber); stroke: var(--jb4-soil); stroke-width: 1.2; }
.wing { fill: none; stroke: var(--jb4-cyan); stroke-width: 2; }
.leg { fill: none; stroke: var(--jb4-muted); stroke-width: 1.4; }
.bird { fill: none; stroke: var(--jb4-blue); stroke-width: 2; }
.rat { fill: var(--jb4-muted); stroke: var(--jb4-text); stroke-width: 1.2; }
.mouse { fill: var(--jb4-white); stroke: var(--jb4-border); stroke-width: 1.4; }
.mouse-super { fill: var(--jb4-amber); fill-opacity: 0.8; stroke: var(--jb4-soil); stroke-width: 1.6; }
.tail { fill: none; stroke: var(--jb4-muted); stroke-width: 2; stroke-linecap: round; }
.gene-dot { fill: var(--jb4-purple); stroke: var(--jb4-white); stroke-width: 1.5; }
.egg-cell { fill: var(--jb4-organ-2); stroke: var(--jb4-organ-stroke); stroke-width: 1.4; }
.stem { stroke: var(--jb4-green-deep); stroke-width: 4; stroke-linecap: round; }
.leaf { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1; }
.leaf-env { stroke: var(--jb4-green-deep); stroke-width: 1; }
.pot { fill: var(--jb4-soil); fill-opacity: 0.55; stroke: var(--jb4-soil); stroke-width: 1.2; }
.sun { fill: var(--jb4-amber); }
.sunray { stroke: var(--jb4-amber); stroke-width: 2; stroke-linecap: round; }
.shade { fill: var(--jb4-bg); fill-opacity: 0.78; stroke: var(--jb4-border); stroke-width: 1.2; }
.chip { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
