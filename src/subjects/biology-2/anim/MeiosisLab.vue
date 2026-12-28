<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type StageKey =
  | 'interphase'
  | 'mi-prophase'
  | 'mi-metaphase'
  | 'mi-anaphase'
  | 'mii-prophase'
  | 'mii-metaphase'
  | 'mii-anaphase'
  | 'gamete'
  | 'fertilization'
type CellType = 'sperm' | 'egg'

const stages: { key: StageKey; name: string; short: string }[] = [
  { key: 'interphase', name: '分裂间期', short: '间期' },
  { key: 'mi-prophase', name: '减Ⅰ前期', short: '减Ⅰ前期' },
  { key: 'mi-metaphase', name: '减Ⅰ中期', short: '减Ⅰ中期' },
  { key: 'mi-anaphase', name: '减Ⅰ后期', short: '减Ⅰ后期' },
  { key: 'mii-prophase', name: '减Ⅱ前期', short: '减Ⅱ前期' },
  { key: 'mii-metaphase', name: '减Ⅱ中期', short: '减Ⅱ中期' },
  { key: 'mii-anaphase', name: '减Ⅱ后期', short: '减Ⅱ后期' },
  { key: 'gamete', name: '成熟生殖细胞', short: '精/卵细胞' },
  { key: 'fertilization', name: '受精作用', short: '受精' }
]

const stageInfo: Record<
  StageKey,
  { feature: string; chromosome: string; dna: string; chromatid: string; tip: string }
> = {
  interphase: {
    feature: '精（卵）原细胞体积增大，完成 DNA 复制和有关蛋白质的合成，成为初级精（卵）母细胞；染色体呈细长丝状的染色质。',
    chromosome: '2n = 4',
    dna: '4n = 8',
    chromatid: '4n = 8',
    tip: 'DNA 复制后染色体数目不变，每条染色体含 2 条姐妹染色单体。'
  },
  'mi-prophase': {
    feature: '同源染色体两两配对发生联会，形成四分体；同源染色体上的非姐妹染色单体之间可发生交叉互换。',
    chromosome: '2n = 4',
    dna: '4n = 8',
    chromatid: '4n = 8',
    tip: '1 个四分体 = 1 对同源染色体 = 2 条染色体 = 4 条染色单体 = 4 个 DNA 分子。'
  },
  'mi-metaphase': {
    feature: '各对同源染色体排列在赤道板两侧，着丝粒与纺锤丝相连，准备分离。',
    chromosome: '2n = 4',
    dna: '4n = 8',
    chromatid: '4n = 8',
    tip: '减Ⅰ中期同源染色体成对排列在赤道板两侧，而有丝分裂中期着丝粒排列在赤道板上。'
  },
  'mi-anaphase': {
    feature: '同源染色体分离，非同源染色体自由组合，分别移向细胞两极；着丝粒不分裂，姐妹染色单体仍连在一起。',
    chromosome: '2n = 4',
    dna: '4n = 8',
    chromatid: '4n = 8',
    tip: '精子形成时细胞质均等分裂；卵细胞形成时细胞质不均等分裂，形成大的次级卵母细胞和小的第一极体。'
  },
  'mii-prophase': {
    feature: '减数第一次分裂结束后，细胞中已无同源染色体；染色体散乱分布在次级精（卵）母细胞中。',
    chromosome: 'n = 2',
    dna: '2n = 4',
    chromatid: '2n = 4',
    tip: '减Ⅱ前期、中期细胞中无同源染色体，染色体数目已减半为 n。'
  },
  'mii-metaphase': {
    feature: '每条染色体的着丝粒排列在细胞中央的赤道板上，染色体形态稳定、数目清晰。',
    chromosome: 'n = 2',
    dna: '2n = 4',
    chromatid: '2n = 4',
    tip: '减Ⅱ中期与有丝分裂中期图像相似，区别在于减Ⅱ中期无同源染色体。'
  },
  'mii-anaphase': {
    feature: '着丝粒分裂，姐妹染色单体分开成为两条子染色体，在纺锤丝牵引下移向细胞两极。',
    chromosome: '2n = 4',
    dna: '2n = 4',
    chromatid: '0',
    tip: '减Ⅱ后期染色体数目暂时恢复为 2n，但无同源染色体；卵细胞形成时次级卵母细胞不均等分裂。'
  },
  gamete: {
    feature: '精细胞变形成为精子（4 个）；卵细胞形成最终得到 1 个卵细胞和 3 个极体（极体退化消失）。',
    chromosome: 'n = 2',
    dna: 'n = 2',
    chromatid: '0',
    tip: '成熟生殖细胞中染色体数目比原始生殖细胞减少一半。'
  },
  fertilization: {
    feature: '精子与卵细胞相互识别、融合，精子细胞核与卵细胞核融合，形成二倍体的受精卵。',
    chromosome: '2n = 4',
    dna: '2n = 4',
    chromatid: '0',
    tip: '受精卵中的染色体一半来自父方、一半来自母方，维持每种生物前后代染色体数目的恒定。'
  }
}

const stage = ref<StageKey>('interphase')
const cellType = ref<CellType>('sperm')
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const INTERVAL_MS = 1900
let raf = 0
let last = 0
let acc = 0

const index = computed(() => stages.findIndex((s) => s.key === stage.value))
const current = computed(() => stageInfo[stage.value])
const showCell = computed(() => stage.value !== 'gamete' && stage.value !== 'fertilization')
const showPolar = computed(
  () => cellType.value === 'egg' && (stage.value === 'mii-prophase' || stage.value === 'mii-metaphase')
)
const isDivide = computed(() => stage.value === 'mi-anaphase' || stage.value === 'mii-anaphase')

interface ChrItem {
  x: number
  y: number
  rot: number
  cls: string
  kind: 'dyad' | 'monad'
}

const chromosomes = computed<ChrItem[]>(() => {
  switch (stage.value) {
    case 'mi-prophase':
      return [
        { x: 152, y: 112, rot: -12, cls: 'chr-a', kind: 'dyad' },
        { x: 176, y: 124, rot: -12, cls: 'chr-c', kind: 'dyad' },
        { x: 278, y: 166, rot: 16, cls: 'chr-b', kind: 'dyad' },
        { x: 302, y: 180, rot: 16, cls: 'chr-d', kind: 'dyad' }
      ]
    case 'mi-metaphase':
      return [
        { x: 186, y: 112, rot: 0, cls: 'chr-a', kind: 'dyad' },
        { x: 270, y: 112, rot: 0, cls: 'chr-c', kind: 'dyad' },
        { x: 192, y: 192, rot: 0, cls: 'chr-b', kind: 'dyad' },
        { x: 264, y: 192, rot: 0, cls: 'chr-d', kind: 'dyad' }
      ]
    case 'mi-anaphase':
      return [
        { x: 108, y: 112, rot: -18, cls: 'chr-a', kind: 'dyad' },
        { x: 116, y: 192, rot: 18, cls: 'chr-b', kind: 'dyad' },
        { x: 334, y: 112, rot: 18, cls: 'chr-c', kind: 'dyad' },
        { x: 326, y: 192, rot: -18, cls: 'chr-d', kind: 'dyad' }
      ]
    case 'mii-prophase':
      return [
        { x: 148, y: 118, rot: -22, cls: 'chr-a', kind: 'dyad' },
        { x: 262, y: 194, rot: 24, cls: 'chr-b', kind: 'dyad' }
      ]
    case 'mii-metaphase':
      return [
        { x: 210, y: 116, rot: 0, cls: 'chr-a', kind: 'dyad' },
        { x: 210, y: 194, rot: 0, cls: 'chr-b', kind: 'dyad' }
      ]
    case 'mii-anaphase':
      return [
        { x: 106, y: 112, rot: -14, cls: 'chr-a', kind: 'monad' },
        { x: 98, y: 192, rot: 14, cls: 'chr-b', kind: 'monad' },
        { x: 326, y: 112, rot: 14, cls: 'chr-a', kind: 'monad' },
        { x: 334, y: 192, rot: -14, cls: 'chr-b', kind: 'monad' }
      ]
    default:
      return []
  }
})

const spermPos = [
  { x: 122, y: 88 },
  { x: 280, y: 88 },
  { x: 122, y: 204 },
  { x: 280, y: 204 }
]
const chromatinPaths = [
  'M146 112 q28 -18 56 0 q28 18 56 0',
  'M140 158 q30 -16 60 0 q30 16 60 0',
  'M150 204 q28 -16 56 0 q28 16 56 0',
  'M172 238 q22 -12 44 0 q22 12 44 0'
]

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function nextStage() {
  stage.value = stages[(index.value + 1) % stages.length].key
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= INTERVAL_MS) {
    acc -= INTERVAL_MS
    nextStage()
  }
  raf = requestAnimationFrame(tick)
}

function setStage(k: StageKey) {
  stage.value = k
}
function prev() {
  stage.value = stages[(index.value - 1 + stages.length) % stages.length].key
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
function reset() {
  playing.value = false
  stopRaf()
  acc = 0
  stage.value = 'interphase'
  cellType.value = 'sperm'
}

onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">减数分裂与受精作用</span>
      <span class="sub">以 2n = 4 为例，观察染色体行为与数量变化，比较精子与卵细胞形成</span>
    </div>

    <div class="picks">
      <button v-for="s in stages" :key="s.key" :class="{ on: stage === s.key }" @click="setStage(s.key)">
        {{ s.short }}
      </button>
      <span class="cell-toggle">
        <button :class="{ on: cellType === 'sperm' }" @click="cellType = 'sperm'">精子形成</button>
        <button :class="{ on: cellType === 'egg' }" @click="cellType = 'egg'">卵细胞形成</button>
      </span>
    </div>

    <div class="stage-wrap">
      <svg viewBox="0 0 460 300" role="img" aria-label="减数分裂与受精作用各时期示意图">
        <rect x="0" y="0" width="460" height="300" class="b2-bg" />
        <text x="14" y="22" class="b2-accent" font-size="13">{{ stages[index].name }}</text>
        <text x="446" y="22" text-anchor="end" class="b2-text" font-size="10">
          {{ cellType === 'sperm' ? '精子形成（均等分裂）' : '卵细胞形成（不均等分裂）' }}
        </text>

        <template v-if="showCell">
          <ellipse cx="205" cy="155" rx="178" ry="106" class="cell" />

          <!-- 纺锤丝 -->
          <g v-if="stage === 'mi-metaphase'" class="spindle">
            <line x1="48" y1="150" x2="186" y2="112" />
            <line x1="48" y1="160" x2="192" y2="192" />
            <line x1="362" y1="150" x2="270" y2="112" />
            <line x1="362" y1="160" x2="264" y2="192" />
          </g>
          <g v-else-if="stage === 'mii-metaphase'" class="spindle">
            <line x1="48" y1="130" x2="210" y2="116" />
            <line x1="48" y1="180" x2="210" y2="194" />
            <line x1="362" y1="130" x2="210" y2="116" />
            <line x1="362" y1="180" x2="210" y2="194" />
          </g>
          <g v-else-if="stage === 'mi-anaphase'" class="spindle">
            <line x1="44" y1="152" x2="108" y2="112" />
            <line x1="44" y1="158" x2="116" y2="192" />
            <line x1="366" y1="152" x2="334" y2="112" />
            <line x1="366" y1="158" x2="326" y2="192" />
          </g>
          <g v-else-if="stage === 'mii-anaphase'" class="spindle">
            <line x1="44" y1="152" x2="106" y2="112" />
            <line x1="44" y1="158" x2="98" y2="192" />
            <line x1="366" y1="152" x2="326" y2="112" />
            <line x1="366" y1="158" x2="334" y2="192" />
          </g>

          <!-- 赤道板与细胞质分裂线 -->
          <template v-if="stage === 'mi-metaphase' || stage === 'mii-metaphase'">
            <line :x1="stage === 'mii-metaphase' ? 210 : 228" y1="52" :x2="stage === 'mii-metaphase' ? 210 : 228" y2="260" class="equator" />
            <text :x="stage === 'mii-metaphase' ? 210 : 228" y="46" text-anchor="middle" class="b2-accent" font-size="9.5">赤道板</text>
          </template>
          <template v-if="isDivide">
            <template v-if="cellType === 'egg'">
              <path d="M316 47 Q292 155 316 263" class="divide-line" />
            </template>
            <template v-else>
              <line x1="230" y1="48" x2="230" y2="262" class="divide-line" />
            </template>
            <text x="205" y="288" text-anchor="middle" class="b2-accent" font-size="10">
              {{ stage === 'mi-anaphase'
                ? cellType === 'egg'
                  ? '细胞质不均等分裂 → 次级卵母细胞（大）+ 第一极体（小）'
                  : '细胞质均等分裂 → 2 个次级精母细胞（等大）'
                : cellType === 'egg'
                  ? '细胞质不均等分裂 → 卵细胞（大）+ 第二极体（小）'
                  : '细胞质均等分裂 → 精细胞（等大）' }}
            </text>
          </template>

          <!-- 第一极体（减Ⅱ前期、中期，卵细胞形成） -->
          <template v-if="showPolar">
            <circle cx="404" cy="82" r="24" class="polar" />
            <text x="404" y="86" text-anchor="middle" class="b2-text" font-size="8.5">极体</text>
          </template>

          <!-- 间期：细胞核与染色质 -->
          <template v-if="stage === 'interphase'">
            <circle cx="205" cy="152" r="86" class="nucleus" />
            <circle cx="250" cy="114" r="17" class="nucleolus" />
            <text x="250" y="118" text-anchor="middle" class="b2-text" font-size="8">核仁</text>
            <path v-for="(d, i) in chromatinPaths" :key="i" :d="d" class="chromatin" />
            <text x="205" y="280" text-anchor="middle" class="b2-text" font-size="10">
              DNA 复制、蛋白质合成：精（卵）原细胞 → 初级精（卵）母细胞
            </text>
          </template>

          <!-- 减Ⅰ前期：联会形成四分体 -->
          <template v-if="stage === 'mi-prophase'">
            <ellipse cx="164" cy="118" rx="34" ry="40" class="tetrad" />
            <ellipse cx="290" cy="173" rx="34" ry="40" class="tetrad" />
            <text x="164" y="64" text-anchor="middle" class="b2-accent" font-size="10">四分体 ①</text>
            <text x="290" y="226" text-anchor="middle" class="b2-accent" font-size="10">四分体 ②（联会）</text>
            <text x="205" y="282" text-anchor="middle" class="b2-text" font-size="10">
              同源染色体联会；非姐妹染色单体之间可发生交叉互换
            </text>
          </template>

          <!-- 减Ⅰ中期 / 减Ⅱ中期说明 -->
          <template v-if="stage === 'mi-metaphase'">
            <text x="205" y="278" text-anchor="middle" class="b2-text" font-size="10">
              同源染色体成对排列在赤道板两侧（着丝粒不分裂）
            </text>
          </template>
          <template v-if="stage === 'mii-metaphase'">
            <text x="205" y="278" text-anchor="middle" class="b2-text" font-size="10">
              着丝粒排列在赤道板上，细胞中无同源染色体
            </text>
          </template>
          <template v-if="stage === 'mii-prophase'">
            <text x="205" y="278" text-anchor="middle" class="b2-text" font-size="10">
              无同源染色体，染色体散乱分布于次级性母细胞中
            </text>
          </template>
          <template v-if="stage === 'mi-anaphase'">
            <text x="205" y="48" text-anchor="middle" class="b2-accent" font-size="10">
              同源染色体分离，非同源染色体自由组合
            </text>
          </template>
          <template v-if="stage === 'mii-anaphase'">
            <text x="205" y="48" text-anchor="middle" class="b2-accent" font-size="10">
              着丝粒分裂，姐妹染色单体分开成为两条子染色体
            </text>
          </template>

          <!-- 染色体 -->
          <g v-for="(c, i) in chromosomes" :key="i" :transform="`translate(${c.x} ${c.y}) rotate(${c.rot})`">
            <template v-if="c.kind === 'dyad'">
              <line x1="-9" y1="-23" x2="-5" y2="23" :class="['chr', c.cls]" />
              <line x1="9" y1="-23" x2="5" y2="23" :class="['chr', c.cls]" />
              <circle cx="0" cy="0" r="4" class="centromere" />
            </template>
            <template v-else>
              <line x1="0" y1="-22" x2="0" y2="22" :class="['chr', c.cls]" />
              <circle cx="0" cy="0" r="3.5" class="centromere" />
            </template>
          </g>

          <!-- 图例 -->
          <g v-if="stage !== 'interphase'">
            <line x1="34" y1="270" x2="52" y2="270" class="chr chr-a" />
            <text x="56" y="273" class="b2-text" font-size="8">父方</text>
            <line x1="90" y1="270" x2="108" y2="270" class="chr chr-c" />
            <text x="112" y="273" class="b2-text" font-size="8">母方</text>
            <line x1="146" y1="270" x2="164" y2="270" class="chr chr-b" />
            <line x1="170" y1="270" x2="188" y2="270" class="chr chr-d" />
            <text x="192" y="273" class="b2-text" font-size="8">另一对同源染色体</text>
          </g>
        </template>

        <!-- 成熟生殖细胞 -->
        <template v-else-if="stage === 'gamete'">
          <template v-if="cellType === 'sperm'">
            <g v-for="(p, i) in spermPos" :key="i" :transform="`translate(${p.x} ${p.y})`">
              <path d="M 22 0 q 30 -16 58 4 q 16 10 28 2" class="sperm-tail" />
              <ellipse cx="0" cy="0" rx="22" ry="15" class="sperm-head" />
              <line x1="-9" y1="-7" x2="-7" y2="7" class="chr chr-a" />
              <line x1="4" y1="-7" x2="5" y2="7" class="chr chr-b" />
            </g>
            <text x="230" y="278" text-anchor="middle" class="b2-accent" font-size="11">
              4 个精细胞变形为精子，每个精子染色体数 n = 2
            </text>
          </template>
          <template v-else>
            <circle cx="170" cy="150" r="72" class="egg-cell" />
            <line x1="148" y1="122" x2="152" y2="180" class="chr chr-a" />
            <line x1="192" y1="130" x2="196" y2="178" class="chr chr-b" />
            <text x="170" y="240" text-anchor="middle" class="b2-accent" font-size="11">卵细胞（n = 2）</text>
            <g v-for="p in [{ x: 372, y: 82 }, { x: 408, y: 150 }, { x: 372, y: 218 }]" :key="p.y">
              <circle :cx="p.x" :cy="p.y" r="23" class="polar" />
              <text :x="p.x" :y="p.y + 4" text-anchor="middle" class="b2-text" font-size="8">极体</text>
            </g>
            <text x="230" y="278" text-anchor="middle" class="b2-text" font-size="10">
              1 个卵细胞 + 3 个极体（极体退化消失）
            </text>
          </template>
        </template>

        <!-- 受精作用 -->
        <template v-else>
          <circle cx="258" cy="166" r="76" class="egg-cell" />
          <g transform="translate(86 160)">
            <path d="M -22 0 q -26 -12 -50 4" class="sperm-tail" />
            <ellipse cx="0" cy="0" rx="22" ry="14" class="sperm-head" />
          </g>
          <line x1="150" y1="156" x2="182" y2="160" class="arrow-h" />
          <text x="76" y="122" text-anchor="middle" class="b2-text" font-size="10">精子（n = 2）</text>
          <text x="258" y="264" text-anchor="middle" class="b2-text" font-size="10">卵细胞（n = 2）</text>
          <line x1="216" y1="132" x2="220" y2="184" class="chr chr-c" />
          <line x1="242" y1="136" x2="244" y2="186" class="chr chr-d" />
          <line x1="278" y1="130" x2="276" y2="188" class="chr chr-a" />
          <line x1="302" y1="140" x2="298" y2="184" class="chr chr-b" />
          <text x="258" y="48" text-anchor="middle" class="b2-accent" font-size="12">受精卵 2n = 4</text>
          <text x="258" y="72" text-anchor="middle" class="b2-text" font-size="10">一半染色体来自父方，一半来自母方</text>
          <text x="258" y="286" text-anchor="middle" class="b2-accent" font-size="10">受精作用：精子与卵细胞融合，染色体数目恢复到体细胞水平</text>
        </template>
      </svg>

      <div class="info">
        <div class="name-row">
          <b>{{ stages[index].name }}</b>
          <span class="tag">2n = 4</span>
          <span class="tag">{{ cellType === 'sperm' ? '精子形成' : '卵细胞形成' }}</span>
        </div>
        <p class="feature">{{ current.feature }}</p>
        <table class="count-table">
          <thead>
            <tr><th>染色体数</th><th>核 DNA 数</th><th>染色单体数</th></tr>
          </thead>
          <tbody>
            <tr><td>{{ current.chromosome }}</td><td>{{ current.dna }}</td><td>{{ current.chromatid }}</td></tr>
          </tbody>
        </table>
        <p class="tip">{{ current.tip }}</p>
      </div>
    </div>

    <div class="controls">
      <button class="chip" @click="prev">← 上一阶段</button>
      <button class="btn" @click="togglePlay">{{ playing ? '暂停' : '自动演示' }}</button>
      <button class="chip" @click="nextStage">下一阶段 →</button>
      <button class="chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="notes">
      <p><b>减数分裂：</b>染色体只复制一次，细胞连续分裂两次，结果成熟生殖细胞中染色体数目比原始生殖细胞减少一半。</p>
      <p><b>精子与卵细胞形成的区别：</b>初级卵母细胞和次级卵母细胞进行不均等分裂，最终形成 1 个卵细胞和 3 个极体；初级精母细胞和次级精母细胞均等分裂，形成 4 个精细胞。</p>
      <p><b>受精作用：</b>精子与卵细胞相互识别、融合；减数分裂和受精作用维持了生物前后代染色体数目的恒定，并使后代具有遗传多样性。</p>
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.cell-toggle { display: inline-flex; gap: 6px; margin-left: auto; }
.stage-wrap { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 12px; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #fbbf24; }
.cell { fill: #0b1220; stroke: #60a5fa; stroke-width: 3; }
.nucleus { fill: #1e1b4b; stroke: #818cf8; stroke-width: 2; }
.nucleolus { fill: #7c2d12; stroke: #fb923c; stroke-width: 1.5; }
.chromatin { fill: none; stroke: #c084fc; stroke-width: 3; stroke-linecap: round; }
.chr { fill: none; stroke-width: 6.5; stroke-linecap: round; }
.chr-a { stroke: #f472b6; } .chr-b { stroke: #60a5fa; } .chr-c { stroke: #c084fc; } .chr-d { stroke: #34d399; }
.centromere { fill: #fde68a; }
.tetrad { fill: none; stroke: #fbbf24; stroke-width: 1.4; stroke-dasharray: 5 4; }
.equator { stroke: #fbbf24; stroke-width: 1.6; stroke-dasharray: 8 6; }
.divide-line { fill: none; stroke: #fb7185; stroke-width: 2; stroke-dasharray: 8 5; }
.spindle line { stroke: #94a3b8; stroke-width: 1.3; stroke-dasharray: 5 4; opacity: 0.7; }
.polar { fill: #1e293b; stroke: #94a3b8; stroke-width: 1.5; }
.sperm-head { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 1.5; }
.egg-cell { fill: #0f172a; stroke: #f472b6; stroke-width: 2.5; }
.sperm-tail { fill: none; stroke: #93c5fd; stroke-width: 2; stroke-linecap: round; }
.arrow-h { stroke: #fbbf24; stroke-width: 2.5; stroke-linecap: round; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 14px; }
.tag { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 10px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.count-table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11.5px; }
.count-table th { background: #172554; color: #93c5fd; font-weight: 700; padding: 5px 4px; border: 1px solid #334155; }
.count-table td { text-align: center; padding: 7px 4px; border: 1px solid #334155; color: #7dd3fc; font-family: Consolas, monospace; font-weight: 700; }
.tip { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.btn { border: 0; border-radius: 9px; padding: 7px 14px; font-size: 12.5px; font-weight: 700; background: #3b82f6; color: #fff; cursor: pointer; }
.chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 7px 12px; font-size: 12px; cursor: pointer; }
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
@media (max-width: 720px) { .stage-wrap { grid-template-columns: 1fr; } .cell-toggle { margin-left: 0; } }
</style>
