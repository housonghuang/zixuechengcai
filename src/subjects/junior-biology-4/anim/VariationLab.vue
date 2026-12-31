<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'source' | 'value' | 'breeding'
type Icon = 'pepper' | 'rice' | 'watermelon' | 'skin' | 'moth' | 'cow'

type Case = {
  key: string
  label: string
  left: string
  right: string
  icon: Icon
  heritable: boolean
  callout: string
}

const modes: { key: Mode; label: string }[] = [
  { key: 'source', label: '变异的来源' },
  { key: 'value', label: '有利与不利' },
  { key: 'breeding', label: '变异与育种' }
]
const stages = ['原性状', '变异出现', '条件判读', '结果与应用']

const sourceCases: Case[] = [
  {
    key: 'mutation',
    label: '太空椒（基因突变）',
    left: '普通甜椒',
    right: '太空椒（果实变大）',
    icon: 'pepper',
    heritable: true,
    callout: '太空条件诱发基因突变，遗传物质发生改变，果实变大的性状可遗传给后代。'
  },
  {
    key: 'recomb',
    label: '杂交水稻（基因重组）',
    left: '两个亲本',
    right: '杂交后代（兼具双亲优点）',
    icon: 'rice',
    heritable: true,
    callout: '杂交使双亲基因重新组合，遗传物质改变，属于可遗传变异，可培育高产优质品种。'
  },
  {
    key: 'chrom',
    label: '无籽西瓜（染色体变异）',
    left: '二倍体西瓜',
    right: '三倍体无籽西瓜',
    icon: 'watermelon',
    heritable: true,
    callout: '三倍体西瓜的染色体数目发生变化，属于染色体变异，遗传物质改变、可遗传。'
  },
  {
    key: 'env',
    label: '日晒变黑（环境引起）',
    left: '室内肤色',
    right: '日晒后肤色变深',
    icon: 'skin',
    heritable: false,
    callout: '日晒使肤色变深仅由环境引起，遗传物质没有改变，一般不能遗传给后代。'
  }
]
const valueCases: Case[] = [
  {
    key: 'clean',
    label: '树干洁净（浅色）',
    left: '浅色桦尺蛾',
    right: '深色桦尺蛾',
    icon: 'moth',
    heritable: true,
    callout: '树干浅色时，浅色个体不易被天敌发现是有利变异，深色个体则相对不利。'
  },
  {
    key: 'polluted',
    label: '树干熏黑（深色）',
    left: '浅色桦尺蛾',
    right: '深色桦尺蛾',
    icon: 'moth',
    heritable: true,
    callout: '树干熏黑后，深色个体更易隐蔽成为有利变异，浅色个体反而容易被捕食。'
  }
]
const breedingCases: Case[] = [
  {
    key: 'selection',
    label: '人工选择育种',
    left: '产奶量一般',
    right: '选育高产奶牛',
    icon: 'cow',
    heritable: true,
    callout: '从原有可遗传变异中逐代选择符合需要的个体留种，如高产奶牛的选育。'
  },
  {
    key: 'hybrid',
    label: '杂交育种',
    left: '高产易倒伏 × 低产抗倒伏',
    right: '高产抗倒伏小麦',
    icon: 'rice',
    heritable: true,
    callout: '通过杂交使优良基因组合到同一后代中，选育出高产抗倒伏等新品种。'
  },
  {
    key: 'induced',
    label: '诱变育种（太空椒）',
    left: '普通甜椒种子',
    right: '太空椒',
    icon: 'pepper',
    heritable: true,
    callout: '利用太空环境等诱发基因突变，再从中筛选出果实大、产量高的新品种。'
  },
  {
    key: 'poly',
    label: '多倍体育种',
    left: '二倍体西瓜',
    right: '三倍体无籽西瓜',
    icon: 'watermelon',
    heritable: true,
    callout: '利用染色体数目变异培育三倍体无籽西瓜，果实大、含糖量高、无籽。'
  }
]

const mode = ref<Mode>('source')
const sourceKey = ref('mutation')
const valueKey = ref('clean')
const breedingKey = ref('selection')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 6200
let raf = 0
let last = 0

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function wrap(text: string, max = 14): string[] {
  const out: string[] = []
  for (let i = 0; i < text.length; i += max) out.push(text.slice(i, i + max))
  return out.slice(0, 5)
}

const activeCases = computed(() => {
  if (mode.value === 'source') return sourceCases
  if (mode.value === 'value') return valueCases
  return breedingCases
})
const activeKey = computed(() => {
  if (mode.value === 'source') return sourceKey.value
  if (mode.value === 'value') return valueKey.value
  return breedingKey.value
})
const current = computed(() => activeCases.value.find((c) => c.key === activeKey.value) ?? activeCases.value[0])
const stageIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const changeT = computed(() => clamp01((progress.value - 0.2) / 0.55))
const bullets = computed(() => [
  '可遗传变异：遗传物质改变',
  '来源：基因突变、基因重组、染色体变异',
  '不可遗传变异：仅由环境引起'
])
const calloutLines = computed(() => wrap(current.value.callout, 14))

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
function setCase(key: string) {
  if (mode.value === 'source') sourceKey.value = key
  else if (mode.value === 'value') valueKey.value = key
  else breedingKey.value = key
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'source'
  sourceKey.value = 'mutation'
  valueKey.value = 'clean'
  breedingKey.value = 'selection'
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
      <span class="title">生物的变异：可遗传与不可遗传</span>
      <span class="sub">比较遗传物质是否改变，分析有利与不利的相对性及育种应用</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.label }}
      </button>
      <button
        v-for="c in activeCases"
        :key="c.key"
        type="button"
        :class="{ on: current.key === c.key }"
        @click="setCase(c.key)"
      >
        {{ c.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="可遗传变异与不可遗传变异、有利不利相对性和育种方式交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="jb4-var-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 主图 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="title-txt" font-size="12">变异比较：{{ current.label }}</text>
      <text x="430" y="36" text-anchor="end" :class="current.heritable ? 'accent' : 'amber-txt'" font-size="10">
        {{ current.heritable ? '遗传物质已改变 → 可遗传' : '仅环境改变 → 不可遗传' }}
      </text>
      <line x1="28" y1="46" x2="430" y2="46" class="divider" />

      <!-- 遗传物质示意条 -->
      <rect x="28" y="56" width="402" height="64" rx="9" class="dna-box" />
      <text x="40" y="76" class="muted" font-size="9">亲代 DNA</text>
      <path d="M40 96 Q58 80 76 96 Q94 112 112 96" class="dna" />
      <path d="M40 96 Q58 112 76 96 Q94 80 112 96" class="dna-2" />
      <path d="M132 96 L202 96" class="flow-arrow" marker-end="url(#jb4-var-arrow)" />
      <text x="218" y="76" :class="current.heritable ? 'rose-txt' : 'amber-txt'" font-size="9">
        {{ mode === 'value' ? '选择压力（天敌）' : current.heritable ? '遗传物质变化' : '环境条件影响' }}
      </text>
      <text x="218" y="112" :class="current.heritable ? 'green-txt' : 'amber-txt'" font-size="9.5">
        {{ current.heritable ? '可传给后代' : '遗传物质未变，一般不遗传' }}
      </text>
      <path d="M360 96 Q378 80 396 96 Q414 112 424 96" :class="current.heritable ? 'dna-changed' : 'dna'" />
      <path d="M360 96 Q378 112 396 96 Q414 80 424 96" :class="current.heritable ? 'dna-changed' : 'dna-2'" />
      <circle v-if="current.heritable" cx="396" cy="96" r="5" class="mut-dot" :opacity="0.3 + 0.7 * changeT" />
      <text x="352" y="76" class="muted" font-size="9">子代 DNA</text>

      <!-- 左右性状对照卡片 -->
      <rect x="28" y="136" width="176" height="122" rx="10" class="compare-card" />
      <rect x="252" y="136" width="178" height="122" rx="10" class="compare-card" :class="{ on: changeT > 0.4 }" />
      <text x="116" y="242" text-anchor="middle" class="txt" font-size="9.5">{{ current.left }}</text>
      <text x="341" y="242" text-anchor="middle" :class="current.heritable ? 'green-txt' : 'amber-txt'" font-size="9.5">
        {{ current.right }}
      </text>
      <path d="M210 196 L244 196" class="flow-arrow" marker-end="url(#jb4-var-arrow)" />
      <circle :cx="210 + 34 * changeT" cy="196" r="4.5" class="moving-dot" />

      <!-- 图标：甜椒（突变 / 诱变） -->
      <g v-if="current.icon === 'pepper'">
        <path d="M116 160 Q116 168 116 172" class="stem" />
        <ellipse cx="116" cy="198" rx="20" ry="25" class="pepper" />
        <path d="M106 176 Q116 170 126 176" class="stem" />
        <g :transform="`translate(341 198) scale(${0.9 + 0.35 * changeT}) translate(-341 -198)`">
          <path d="M341 158 Q341 168 341 172" class="stem" />
          <ellipse cx="341" cy="198" rx="20" ry="25" class="pepper-big" />
        </g>
      </g>

      <!-- 图标：水稻 / 小麦 -->
      <g v-else-if="current.icon === 'rice'">
        <path d="M90 216 L90 162 M142 216 L142 162" class="stem" />
        <ellipse v-for="k in 3" :key="'l' + k" :cx="90 - (k % 2 ? 10 : -10)" :cy="170 + k * 12" rx="7" ry="4" class="grain" />
        <ellipse v-for="k in 3" :key="'r' + k" :cx="142 - (k % 2 ? 10 : -10)" :cy="170 + k * 12" rx="7" ry="4" class="grain" />
        <path d="M341 218 L341 156" class="stem" />
        <ellipse v-for="k in 4" :key="'o' + k" :cx="341 - (k % 2 ? 11 : -11)" :cy="160 + k * 12" rx="8" ry="4.5" class="grain-good" />
      </g>

      <!-- 图标：西瓜 -->
      <g v-else-if="current.icon === 'watermelon'">
        <circle cx="116" cy="196" r="28" class="melon" />
        <path d="M102 174 Q116 196 102 218 M130 174 Q116 196 130 218" class="stripe" />
        <circle cx="108" cy="192" r="2.5" class="seed" />
        <circle cx="120" cy="188" r="2.5" class="seed" />
        <circle cx="124" cy="204" r="2.5" class="seed" />
        <circle cx="341" cy="196" :r="28 + 4 * changeT" class="melon-big" />
        <path d="M327 174 Q341 196 327 218 M355 174 Q341 196 355 218" class="stripe" />
        <text x="341" y="200" text-anchor="middle" class="green-txt" font-size="9.5">无籽</text>
      </g>

      <!-- 图标：日晒肤色 -->
      <g v-else-if="current.icon === 'skin'">
        <circle cx="116" cy="188" r="18" class="skin-base" />
        <path d="M96 216 Q116 204 136 216" class="skin-base" />
        <circle cx="341" cy="188" r="18" :fill="`var(--jb4-${changeT > 0.45 ? 'soil' : 'organ'})`" class="skin-face" />
        <path d="M321 216 Q341 204 361 216" :fill="`var(--jb4-${changeT > 0.45 ? 'soil' : 'organ'})`" class="skin-face" />
        <circle cx="390" cy="158" r="10" class="sun" />
        <path d="M390 140 L390 134 M372 158 L366 158 M408 158 L414 158" class="sunray" />
      </g>

      <!-- 图标：桦尺蛾与树干 -->
      <g v-else-if="current.icon === 'moth'">
        <rect x="60" y="148" width="112" height="84" rx="6" :class="valueKey === 'clean' ? 'trunk-light' : 'trunk-dark'" />
        <rect x="284" y="148" width="114" height="84" rx="6" :class="valueKey === 'clean' ? 'trunk-light' : 'trunk-dark'" />
        <g :transform="`translate(116 190)`">
          <ellipse cx="0" cy="0" rx="6" ry="12" class="moth-body" />
          <path d="M-4 -6 Q-26 -22 -24 2 Q-14 10 -4 4 Z" :class="valueKey === 'clean' ? 'moth-light' : 'moth-dark'" />
          <path d="M4 -6 Q26 -22 24 2 Q14 10 4 4 Z" :class="valueKey === 'clean' ? 'moth-light' : 'moth-dark'" />
        </g>
        <g :transform="`translate(341 190)`">
          <ellipse cx="0" cy="0" rx="6" ry="12" class="moth-body" />
          <path d="M-4 -6 Q-26 -22 -24 2 Q-14 10 -4 4 Z" :class="valueKey === 'polluted' ? 'moth-dark' : 'moth-light'" />
          <path d="M4 -6 Q26 -22 24 2 Q14 10 4 4 Z" :class="valueKey === 'polluted' ? 'moth-dark' : 'moth-light'" />
        </g>
        <text x="116" y="166" text-anchor="middle" :class="valueKey === 'clean' ? 'green-txt' : 'rose-txt'" font-size="9">
          {{ valueKey === 'clean' ? '有利（隐蔽）' : '不利（显眼）' }}
        </text>
        <text x="341" y="166" text-anchor="middle" :class="valueKey === 'polluted' ? 'green-txt' : 'rose-txt'" font-size="9">
          {{ valueKey === 'polluted' ? '有利（隐蔽）' : '不利（显眼）' }}
        </text>
      </g>

      <!-- 图标：奶牛（人工选择） -->
      <g v-else>
        <path d="M88 190 L146 190 L146 214 L88 214 Z" class="cow" />
        <circle cx="150" cy="196" r="10" class="cow" />
        <path d="M94 214 L94 226 M138 214 L138 226" class="leg" />
        <path d="M310 186 L372 186 L372 214 L310 214 Z" class="cow-good" />
        <circle cx="376" cy="192" r="11" class="cow-good" />
        <path d="M316 214 L316 226 M364 214 L364 226" class="leg" />
        <text x="341" y="170" text-anchor="middle" class="green-txt" font-size="9">产奶量高（留种）</text>
      </g>

      <text x="28" y="286" class="muted" font-size="9.5">
        有利或不利总是相对特定环境而言；环境改变，变异的利害关系也可能改变
      </text>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel2" />
      <text x="470" y="36" class="accent" font-size="12">概念与判读</text>
      <g v-for="(b, i) in bullets" :key="b">
        <text x="470" :y="60 + i * 38" class="txt" font-size="9.5">· {{ b.slice(0, 15) }}</text>
        <text v-if="b.length > 15" x="470" :y="75 + i * 38" class="txt" font-size="9.5">{{ b.slice(15) }}</text>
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
          marker-end="url(#jb4-var-arrow)"
        />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        {{ current.label }} · {{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ current.callout }}</span>
    </div>
    <div class="note">
      可遗传变异来自遗传物质改变（基因突变、基因重组、染色体变异），不可遗传变异仅由环境引起；变异是否有利取决于所处环境，育种则利用可遗传变异。
    </div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.panel2 { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.dna-box { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.divider { stroke: var(--jb4-border); stroke-width: 1; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.green-txt { fill: var(--jb4-green); }
.rose-txt { fill: var(--jb4-rose); }
.amber-txt { fill: var(--jb4-amber); }
.dna { fill: none; stroke: var(--jb4-cyan); stroke-width: 2; }
.dna-2 { fill: none; stroke: var(--jb4-purple); stroke-width: 2; }
.dna-changed { fill: none; stroke: var(--jb4-rose); stroke-width: 2.4; }
.mut-dot { fill: var(--jb4-amber); stroke: var(--jb4-rose-deep); stroke-width: 1.2; }
.flow-arrow { stroke: var(--jb4-accent); stroke-width: 1.8; }
.moving-dot { fill: var(--jb4-amber); stroke: var(--jb4-white); stroke-width: 1.2; }
.compare-card { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.compare-card.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.6; }
.stem { stroke: var(--jb4-green-deep); stroke-width: 3; stroke-linecap: round; }
.pepper { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.4; }
.pepper-big { fill: var(--jb4-rose); stroke: var(--jb4-rose-deep); stroke-width: 1.6; }
.grain { fill: var(--jb4-amber); stroke: var(--jb4-soil); stroke-width: 1; }
.grain-good { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1; }
.melon { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.8; }
.melon-big { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 2; }
.stripe { fill: none; stroke: var(--jb4-green-deep); stroke-width: 1.6; }
.seed { fill: var(--jb4-ink); }
.skin-base { fill: var(--jb4-organ); stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.skin-face { stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.sun { fill: var(--jb4-amber); }
.sunray { stroke: var(--jb4-amber); stroke-width: 2; stroke-linecap: round; }
.trunk-light { fill: var(--jb4-amber); fill-opacity: 0.35; stroke: var(--jb4-soil); stroke-width: 1.4; }
.trunk-dark { fill: var(--jb4-ink); fill-opacity: 0.65; stroke: var(--jb4-border); stroke-width: 1.4; }
.moth-body { fill: var(--jb4-ink); }
.moth-light { fill: var(--jb4-white); stroke: var(--jb4-border); stroke-width: 1; }
.moth-dark { fill: var(--jb4-ink); stroke: var(--jb4-muted); stroke-width: 1; }
.cow { fill: var(--jb4-white); stroke: var(--jb4-border); stroke-width: 1.4; }
.cow-good { fill: var(--jb4-amber); fill-opacity: 0.7; stroke: var(--jb4-soil); stroke-width: 1.4; }
.leg { fill: none; stroke: var(--jb4-muted); stroke-width: 2.5; }
.chip { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
