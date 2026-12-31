<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CrossKey = 'DdDd' | 'DDdd' | 'dddd'
type View = 'genotype' | 'phenotype'

const crosses: { key: CrossKey; label: string }[] = [
  { key: 'DdDd', label: 'Dd × Dd' },
  { key: 'DDdd', label: 'DD × dd' },
  { key: 'dddd', label: 'dd × dd' }
]
const views: { key: View; label: string }[] = [
  { key: 'genotype', label: '基因型比例' },
  { key: 'phenotype', label: '性状表现比例' }
]
const stages = ['亲代基因成对', '等位基因分离', '配子随机结合', '子代比例']

const crossData: Record<
  CrossKey,
  { father: [string, string]; mother: [string, string]; genotypeRatio: string; phenotypeRatio: string; callout: string }
> = {
  DdDd: {
    father: ['D', 'd'],
    mother: ['D', 'd'],
    genotypeRatio: 'DD : Dd : dd = 1 : 2 : 1',
    phenotypeRatio: '显性 : 隐性 = 3 : 1',
    callout: '亲代均为 Dd，形成配子时 D 与 d 分开，雌雄配子随机结合，子代 DD、Dd 表现显性，dd 表现隐性。'
  },
  DDdd: {
    father: ['D', 'D'],
    mother: ['d', 'd'],
    genotypeRatio: '全部为 Dd',
    phenotypeRatio: '全部表现显性',
    callout: 'DD 只产生含 D 的配子，dd 只产生含 d 的配子，子代基因型全为 Dd，均表现显性性状。'
  },
  dddd: {
    father: ['d', 'd'],
    mother: ['d', 'd'],
    genotypeRatio: '全部为 dd',
    phenotypeRatio: '全部表现隐性',
    callout: '双方都只产生含 d 的配子，子代基因型全为 dd，表现隐性性状。'
  }
}

const cross = ref<CrossKey>('DdDd')
const view = ref<View>('genotype')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 6800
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

const data = computed(() => crossData[cross.value])
const stageIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const sepT = computed(() => clamp01((progress.value - 0.22) / 0.23))
const comboT = computed(() => clamp01((progress.value - 0.45) / 0.5))
const activeCell = computed(() => Math.min(3, Math.floor(comboT.value * 4)))
const cellFrac = computed(() => comboT.value * 4 - activeCell.value)

type Cell = { g: string; dominant: boolean; col: number; row: number }
const cells = computed<Cell[]>(() => {
  const out: Cell[] = []
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const a = data.value.father[col]
      const b = data.value.mother[row]
      const pair = a === 'D' || b === 'D' ? (a === 'd' || b === 'd' ? 'Dd' : 'DD') : 'dd'
      out.push({ g: pair, dominant: pair.includes('D'), col, row })
    }
  }
  return out
})
/** 当前正在结合的配子到子代格子的动态光点 */
const comboDots = computed(() => {
  const c = activeCell.value
  const col = c % 2
  const row = Math.floor(c / 2)
  const cellX = 200 + (col + 0.5) * 94
  const cellY = 172 + (row + 0.5) * 54
  const t = cellFrac.value
  return {
    show: progress.value >= 0.45 && progress.value < 0.96,
    f: { x: 200 + (col + 0.5) * 94, y: lerp(140, cellY, t) },
    m: { x: lerp(176, cellX, t), y: 172 + (row + 0.5) * 54 }
  }
})
const bullets = computed(() => [
  '显性基因用大写字母 D 表示',
  '隐性基因用小写字母 d 表示',
  'DD、Dd 显性；dd 隐性'
])
const callout = computed(() => data.value.callout)
const calloutLines = computed(() => wrap(callout.value, 14))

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
  progress.value = [0.04, 0.27, 0.5, 0.76][i]
}
function setCross(k: CrossKey) {
  cross.value = k
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  cross.value = 'DdDd'
  view.value = 'genotype'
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
      <span class="title">基因的显性和隐性：孟德尔遗传图解</span>
      <span class="sub">切换杂交组合，播放观察等位基因分离与雌雄配子随机结合</span>
    </div>

    <div class="picks">
      <button v-for="c in crosses" :key="c.key" type="button" :class="{ on: cross === c.key }" @click="setCross(c.key)">
        {{ c.label }}
      </button>
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">
        {{ v.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="孟德尔遗传图解：亲代等位基因分离、配子结合与子代基因型性状比例动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="jb4-dom-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 主图 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="title-txt" font-size="12">遗传图解：{{ data.father.join('') }} × {{ data.mother.join('') }}</text>
      <text x="430" y="36" text-anchor="end" class="accent" font-size="10">{{ stages[stageIdx] }}</text>
      <line x1="28" y1="46" x2="430" y2="46" class="divider" />

      <!-- 亲本 -->
      <text x="52" y="68" class="txt" font-size="9.5">父本体细胞</text>
      <circle cx="76" cy="90" r="12" :class="data.father[0] === 'D' ? 'allele-D' : 'allele-d'" />
      <text x="76" y="94" text-anchor="middle" class="ink-txt" font-size="11">{{ data.father[0] }}</text>
      <circle cx="108" cy="90" r="12" :class="data.father[1] === 'D' ? 'allele-D' : 'allele-d'" />
      <text x="108" y="94" text-anchor="middle" class="ink-txt" font-size="11">{{ data.father[1] }}</text>
      <text x="142" y="96" class="title-txt" font-size="12">×</text>
      <text x="174" y="68" class="txt" font-size="9.5">母本体细胞</text>
      <circle cx="198" cy="90" r="12" :class="data.mother[0] === 'D' ? 'allele-D' : 'allele-d'" />
      <text x="198" y="94" text-anchor="middle" class="ink-txt" font-size="11">{{ data.mother[0] }}</text>
      <circle cx="230" cy="90" r="12" :class="data.mother[1] === 'D' ? 'allele-D' : 'allele-d'" />
      <text x="230" y="94" text-anchor="middle" class="ink-txt" font-size="11">{{ data.mother[1] }}</text>

      <!-- 分离箭头与配子 -->
      <path d="M76 104 L76 126" class="flow-arrow" :opacity="0.4 + 0.6 * sepT" marker-end="url(#jb4-dom-arrow)" />
      <path d="M108 104 L108 126" class="flow-arrow" :opacity="0.4 + 0.6 * sepT" marker-end="url(#jb4-dom-arrow)" />
      <path d="M198 104 L198 126" class="flow-arrow" :opacity="0.4 + 0.6 * sepT" marker-end="url(#jb4-dom-arrow)" />
      <path d="M230 104 L230 126" class="flow-arrow" :opacity="0.4 + 0.6 * sepT" marker-end="url(#jb4-dom-arrow)" />
      <text x="276" y="84" :class="sepT > 0.5 ? 'amber-txt' : 'muted'" font-size="9.5">形成配子时</text>
      <text x="276" y="100" :class="sepT > 0.5 ? 'amber-txt' : 'muted'" font-size="9.5">成对基因分开</text>
      <text x="276" y="116" class="muted" font-size="9">各进入一个配子</text>

      <!-- 父方配子（列标题区上方由通道连接） -->
      <text x="200" y="152" text-anchor="middle" class="muted" font-size="9">父配子 →</text>
      <text x="247" y="162" text-anchor="middle" :class="data.father[0] === 'D' ? 'green-txt' : 'rose-txt'" font-size="10.5">
        {{ data.father[0] }}
      </text>
      <text x="341" y="162" text-anchor="middle" :class="data.father[1] === 'D' ? 'green-txt' : 'rose-txt'" font-size="10.5">
        {{ data.father[1] }}
      </text>
      <text x="176" y="198" text-anchor="middle" class="muted" font-size="9">母</text>
      <text x="176" y="210" text-anchor="middle" class="muted" font-size="9">配</text>
      <text x="176" y="222" text-anchor="middle" class="muted" font-size="9">子</text>
      <text x="182" y="198" :class="data.mother[0] === 'D' ? 'green-txt' : 'rose-txt'" font-size="10.5">
        {{ data.mother[0] }}
      </text>
      <text x="182" y="252" :class="data.mother[1] === 'D' ? 'green-txt' : 'rose-txt'" font-size="10.5">
        {{ data.mother[1] }}
      </text>

      <!-- 2×2 棋盘 -->
      <g v-for="c in cells" :key="c.col + '-' + c.row">
        <rect
          :x="200 + c.col * 94"
          :y="172 + c.row * 54"
          width="94"
          height="54"
          rx="8"
          class="punnett"
          :class="{
            on: progress >= 0.45 && (c.row * 2 + c.col) <= activeCell,
            active: progress >= 0.45 && c.row * 2 + c.col === activeCell,
            recessive: view === 'phenotype' && !c.dominant,
            dominant: view === 'phenotype' && c.dominant
          }"
        />
        <text
          :x="247 + c.col * 94"
          :y="194 + c.row * 54"
          text-anchor="middle"
          :class="c.dominant ? 'green-txt' : 'rose-txt'"
          font-size="14"
          font-weight="700"
        >
          {{ c.g }}
        </text>
        <text
          :x="247 + c.col * 94"
          :y="213 + c.row * 54"
          text-anchor="middle"
          :class="c.dominant ? 'title-txt' : 'rose-txt'"
          font-size="9"
        >
          {{ c.dominant ? '显性性状' : '隐性性状' }}
        </text>
      </g>
      <!-- 配子结合光点 -->
      <g v-if="comboDots.show">
        <circle :cx="comboDots.f.x" :cy="comboDots.f.y" r="5" class="combo-dot" />
        <circle :cx="comboDots.m.x" :cy="comboDots.m.y" r="5" class="combo-dot" />
      </g>

      <!-- 左侧比例 -->
      <rect x="28" y="172" width="140" height="124" rx="9" class="callout" />
      <text x="38" y="192" class="accent" font-size="10">子代统计</text>
      <text x="38" y="216" class="muted" font-size="9">基因型</text>
      <text x="38" y="232" class="txt" font-size="9.5">{{ data.genotypeRatio }}</text>
      <text x="38" y="256" class="muted" font-size="9">性状表现</text>
      <text x="38" y="272" class="txt" font-size="9.5">{{ data.phenotypeRatio }}</text>
      <text x="38" y="290" class="muted" font-size="8.5">显：DD、Dd；隐：dd</text>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel2" />
      <text x="470" y="36" class="accent" font-size="12">规律与要点</text>
      <g v-for="(b, i) in bullets" :key="b">
        <text x="470" :y="60 + i * 32" class="txt" font-size="9.5">· {{ b }}</text>
      </g>
      <rect x="466" y="182" width="170" height="118" rx="9" class="callout" />
      <text x="476" y="202" class="title-txt" font-size="10.5">{{ stages[stageIdx] }}</text>
      <text v-for="(line, i) in calloutLines" :key="i" x="476" :y="222 + i * 16" class="txt" font-size="9.5">
        {{ line }}
      </text>

      <!-- 底部阶段导航 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">遗传图解步骤（点击定位）</text>
      <g v-for="(s, i) in stages" :key="s" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 154" y="358" width="144" height="36" rx="8" class="chip" :class="{ on: stageIdx === i }" />
        <text :x="100 + i * 154" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ s }}
        </text>
        <path
          v-if="i < 3"
          :d="`M${174 + i * 154} 376 L${179 + i * 154} 376`"
          class="chain-arrow"
          marker-end="url(#jb4-dom-arrow)"
        />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        {{ cross }} · {{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>基因型 {{ data.genotypeRatio }}；性状表现 {{ data.phenotypeRatio }}。</span>
    </div>
    <div class="note">
      体细胞中基因成对存在，形成生殖细胞时成对的基因随染色体分开；近亲结婚使隐性致病基因相遇机会增加，应禁止近亲结婚。
    </div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.panel2 { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.divider { stroke: var(--jb4-border); stroke-width: 1; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.green-txt { fill: var(--jb4-green); }
.rose-txt { fill: var(--jb4-rose); }
.amber-txt { fill: var(--jb4-amber); }
.ink-txt { fill: var(--jb4-ink); }
.allele-D { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.4; }
.allele-d { fill: var(--jb4-rose); stroke: var(--jb4-rose-deep); stroke-width: 1.4; }
.flow-arrow { stroke: var(--jb4-accent); stroke-width: 1.6; }
.punnett { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.punnett.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.6; }
.punnett.active { stroke: var(--jb4-amber); stroke-width: 2.4; }
.punnett.recessive { fill: var(--jb4-rose); fill-opacity: 0.2; }
.punnett.dominant { fill: var(--jb4-green); fill-opacity: 0.2; }
.combo-dot { fill: var(--jb4-amber); stroke: var(--jb4-white); stroke-width: 1.2; }
.chip { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
