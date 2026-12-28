<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'one' | 'two'
type ComboKey = 'pure' | 'self' | 'test'

interface CrossDef {
  leftParent: string
  rightParent: string
  leftLabel: string
  rightLabel: string
  leftGametes: string[]
  rightGametes: string[]
}

const props = defineProps<{ initialMode?: 'one' | 'two' }>()
const mode = ref<Mode>(props.initialMode === 'two' ? 'two' : 'one')
const combo = ref<ComboKey>('self')
const showHypothesis = ref(false)
const playing = ref(false)
const step = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
const INTERVAL_MS = 650

const combos: { key: ComboKey; name: string }[] = [
  { key: 'pure', name: '纯合亲本杂交' },
  { key: 'self', name: 'F₁ 自交' },
  { key: 'test', name: '测交验证' }
]

const crosses: Record<Mode, Record<ComboKey, CrossDef>> = {
  one: {
    pure: {
      leftParent: 'DD',
      rightParent: 'dd',
      leftLabel: '纯种高茎',
      rightLabel: '纯种矮茎',
      leftGametes: ['D'],
      rightGametes: ['d']
    },
    self: {
      leftParent: 'Dd',
      rightParent: 'Dd',
      leftLabel: 'F₁ 高茎',
      rightLabel: 'F₁ 高茎',
      leftGametes: ['D', 'd'],
      rightGametes: ['D', 'd']
    },
    test: {
      leftParent: 'Dd',
      rightParent: 'dd',
      leftLabel: 'F₁ 高茎（待测）',
      rightLabel: '矮茎（隐性纯合）',
      leftGametes: ['D', 'd'],
      rightGametes: ['d']
    }
  },
  two: {
    pure: {
      leftParent: 'YYRR',
      rightParent: 'yyrr',
      leftLabel: '纯种黄色圆粒',
      rightLabel: '纯种绿色皱粒',
      leftGametes: ['YR'],
      rightGametes: ['yr']
    },
    self: {
      leftParent: 'YyRr',
      rightParent: 'YyRr',
      leftLabel: 'F₁ 黄色圆粒',
      rightLabel: 'F₁ 黄色圆粒',
      leftGametes: ['YR', 'Yr', 'yR', 'yr'],
      rightGametes: ['YR', 'Yr', 'yR', 'yr']
    },
    test: {
      leftParent: 'YyRr',
      rightParent: 'yyrr',
      leftLabel: 'F₁ 黄色圆粒（待测）',
      rightLabel: '绿色皱粒（隐性纯合）',
      leftGametes: ['YR', 'Yr', 'yR', 'yr'],
      rightGametes: ['yr']
    }
  }
}

const phenotypes = computed(() =>
  mode.value === 'one' ? ['高茎', '矮茎'] : ['黄色圆粒', '黄色皱粒', '绿色圆粒', '绿色皱粒']
)

function combine(a: string, b: string): string {
  let out = ''
  for (let i = 0; i < a.length; i++) {
    out += [a[i], b[i]].sort().join('')
  }
  return out
}

function phenotypeOf(genotype: string): string {
  if (mode.value === 'one') return genotype.includes('D') ? '高茎' : '矮茎'
  const color = genotype[0] === 'Y' ? '黄色' : '绿色'
  const seed = genotype[2] === 'R' ? '圆粒' : '皱粒'
  return color + seed
}

interface GridCell {
  idx: number
  row: number
  col: number
  genotype: string
  phenotype: string
}

const gridInfo = computed(() => {
  const cross = crosses[mode.value][combo.value]
  const cells: GridCell[] = []
  cross.leftGametes.forEach((lg, row) => {
    cross.rightGametes.forEach((rg, col) => {
      const genotype = combine(lg, rg)
      cells.push({ idx: row * cross.rightGametes.length + col, row, col, genotype, phenotype: phenotypeOf(genotype) })
    })
  })
  return { cross, rows: cross.leftGametes.length, cols: cross.rightGametes.length, cells }
})

const stats = computed(() => {
  const counts = new Map<string, number>()
  for (const c of gridInfo.value.cells) counts.set(c.phenotype, (counts.get(c.phenotype) ?? 0) + 1)
  const total = gridInfo.value.cells.length
  const items = phenotypes.value
    .map((name) => ({ name, count: counts.get(name) ?? 0 }))
    .filter((it) => it.count > 0)
  const ratio = items.length <= 1 ? `全为${items[0]?.name ?? ''}` : items.map((it) => it.count).join(' : ')
  const bars = items.map((it) => ({ ...it, percent: Math.round((it.count / total) * 1000) / 10 }))
  return { total, ratio, items, bars }
})

const layout = computed(() => {
  const cell = mode.value === 'one' ? 72 : 64
  const cols = gridInfo.value.cols
  const startX = (620 - (cols + 1) * cell) / 2
  return { cell, startX, gridX: startX + cell, gridY: 108 }
})

const toneClass = (p: string) => `ph-${phenotypes.value.indexOf(p)}`

step.value = gridInfo.value.cells.length

let raf = 0
let last = 0
let acc = 0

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
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= INTERVAL_MS) {
    acc -= INTERVAL_MS
    step.value = step.value >= gridInfo.value.cells.length ? 0 : step.value + 1
  }
  raf = requestAnimationFrame(tick)
}

function setMode(m: Mode) {
  mode.value = m
  step.value = gridInfo.value.cells.length
}

function setCombo(k: ComboKey) {
  combo.value = k
  step.value = gridInfo.value.cells.length
}

function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  if (step.value >= gridInfo.value.cells.length) step.value = 0
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}

function nextStep() {
  step.value = step.value >= gridInfo.value.cells.length ? 1 : step.value + 1
}

function reset() {
  playing.value = false
  stopRaf()
  acc = 0
  mode.value = props.initialMode === 'two' ? 'two' : 'one'
  combo.value = 'self'
  step.value = gridInfo.value.cells.length
}

onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">孟德尔杂交实验模拟</span>
      <span class="sub">棋盘法展示配子随机结合与子代比例，验证分离定律与自由组合定律</span>
    </div>

    <div class="picks">
      <button :class="{ on: mode === 'one' }" @click="setMode('one')">一对相对性状</button>
      <button :class="{ on: mode === 'two' }" @click="setMode('two')">两对相对性状</button>
      <span class="sep"></span>
      <button v-for="c in combos" :key="c.key" :class="{ on: combo === c.key }" @click="setCombo(c.key)">
        {{ c.name }}
      </button>
      <button class="ghost" :class="{ on: showHypothesis }" @click="showHypothesis = !showHypothesis">
        {{ showHypothesis ? '收起孟德尔假说' : '孟德尔假说' }}
      </button>
    </div>

    <div class="stage-wrap">
      <svg viewBox="0 0 620 400" role="img" aria-label="孟德尔杂交实验棋盘格示意图">
        <rect x="0" y="0" width="620" height="400" class="b2-bg" />
        <text x="310" y="26" text-anchor="middle" class="b2-accent" font-size="15">
          {{ mode === 'one' ? '一对相对性状（高茎 / 矮茎）' : '两对相对性状（粒色 / 粒形）' }}
        </text>
        <text x="310" y="48" text-anchor="middle" class="b2-text" font-size="12">
          {{ gridInfo.cross.leftLabel }} {{ gridInfo.cross.leftParent }} × {{ gridInfo.cross.rightLabel }} {{ gridInfo.cross.rightParent }}
        </text>

        <!-- 配子表头与棋盘 -->
        <text :x="layout.gridX" :y="layout.gridY - 46" class="b2-text" font-size="10">母本雌配子 →</text>
        <text :x="layout.startX" :y="layout.gridY - 46" class="b2-text" font-size="10">父本雄配子 ↓</text>
        <g v-for="(g, i) in gridInfo.cross.rightGametes" :key="'t' + i">
          <rect :x="layout.gridX + i * layout.cell" y="68" :width="layout.cell - 4" height="32" rx="7" class="b2-panel" />
          <text :x="layout.gridX + i * layout.cell + (layout.cell - 4) / 2" y="89" text-anchor="middle" class="b2-accent" font-size="13">
            {{ g }}
          </text>
        </g>
        <g v-for="(g, j) in gridInfo.cross.leftGametes" :key="'l' + j">
          <rect :x="layout.gridX - layout.cell + 2" :y="layout.gridY + j * layout.cell" :width="layout.cell - 6" :height="layout.cell - 4" rx="7" class="b2-panel" />
          <text :x="layout.gridX - layout.cell / 2 - 1" :y="layout.gridY + j * layout.cell + layout.cell / 2 + 4" text-anchor="middle" class="b2-accent" font-size="13">
            {{ g }}
          </text>
        </g>

        <g
          v-for="cell in gridInfo.cells"
          :key="cell.idx"
          :transform="`translate(${layout.gridX + cell.col * layout.cell + 2} ${layout.gridY + cell.row * layout.cell + 2})`"
        >
          <rect
            :width="layout.cell - 4"
            :height="layout.cell - 4"
            rx="8"
            class="b2-panel"
            :class="[toneClass(cell.phenotype), { on: cell.idx === step - 1 }]"
          />
          <template v-if="cell.idx < step">
            <text :x="(layout.cell - 4) / 2" :y="(layout.cell - 4) / 2 - 2" text-anchor="middle" class="b2-text" :font-size="mode === 'one' ? 16 : 13">
              {{ cell.genotype }}
            </text>
            <text :x="(layout.cell - 4) / 2" :y="(layout.cell - 4) / 2 + 13" text-anchor="middle" class="b2-text" :font-size="mode === 'one' ? 10 : 8.5">
              {{ cell.phenotype }}
            </text>
          </template>
          <text v-else :x="(layout.cell - 4) / 2" :y="(layout.cell - 4) / 2 + 5" text-anchor="middle" class="b2-text dim" font-size="14">?</text>
        </g>

        <text x="310" y="388" text-anchor="middle" class="b2-accent" font-size="13">
          子代表现型及比例：{{ stats.ratio }}（共 {{ stats.total }} 种组合）
        </text>
      </svg>

      <div class="info">
        <div class="name-row">
          <b>{{ mode === 'one' ? '一对相对性状' : '两对相对性状' }} · {{ combos.find((c) => c.key === combo)?.name }}</b>
          <span class="tag">{{ mode === 'one' ? 'D / d' : 'Y / y、R / r' }}</span>
        </div>

        <template v-if="showHypothesis">
          <p class="feature"><b>孟德尔假说（解释）：</b></p>
          <ol class="hypo">
            <li>生物的性状由遗传因子决定，显性用大写字母、隐性用小写字母表示。</li>
            <li>体细胞中遗传因子成对存在（如 DD、Dd、dd 或 YyRr）。</li>
            <li>形成配子时，成对的遗传因子彼此分离，分别进入不同配子。</li>
            <li v-if="mode === 'two'">不同对的遗传因子可以自由组合，F₁（YyRr）产生 4 种配子，比例 1 : 1 : 1 : 1。</li>
            <li>受精时，雌雄配子随机结合。</li>
          </ol>
          <p class="tip">
            假说-演绎法：观察现象、提出问题 → 作出假说、解释问题 → 演绎推理、设计测交实验 → 实验验证 → 得出结论。
          </p>
        </template>
        <template v-else>
          <p class="feature">
            {{ mode === 'one'
              ? 'F₁ 产生 2 种配子（D、d），比例 1 : 1；雌雄配子随机结合形成 4 种组合。'
              : 'F₁ 产生 4 种配子（YR、Yr、yR、yr），比例 1 : 1 : 1 : 1；雌雄配子随机结合形成 16 种组合。' }}
          </p>
          <div class="ratio-box">
            <span class="ratio-label">表现型比例</span>
            <b class="ratio-value">{{ stats.ratio }}</b>
          </div>
          <div class="bars">
            <div v-for="b in stats.bars" :key="b.name" class="bar-row">
              <span class="bar-name">{{ b.name }}</span>
              <div class="bar-track"><i :style="{ width: b.percent + '%' }"></i></div>
              <span class="bar-val">{{ b.count }}/{{ stats.total }}</span>
            </div>
          </div>
          <p class="tip">
            {{ combo === 'test'
              ? '测交：F₁ 与隐性纯合子杂交，后代比例与 F₁ 产生的配子种类及比例一致，可验证假说。'
              : combo === 'pure'
                ? '纯合亲本杂交：F₁ 全为显性性状，说明显性性状在杂种一代中表现出来。'
                : mode === 'one'
                  ? 'F₁ 自交：F₂ 出现性状分离，显性 : 隐性 ≈ 3 : 1。'
                  : 'F₁ 自交：F₂ 出现 4 种表现型，黄色圆粒 : 黄色皱粒 : 绿色圆粒 : 绿色皱粒 ≈ 9 : 3 : 3 : 1。' }}
          </p>
        </template>
      </div>
    </div>

    <div class="controls">
      <button class="btn" @click="togglePlay">{{ playing ? '暂停' : '自动演示' }}</button>
      <button class="chip" @click="nextStep">下一步</button>
      <button class="chip" @click="reset">重置</button>
      <span class="step-read">已展示 {{ Math.min(step, stats.total) }} / {{ stats.total }} 种组合</span>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="notes">
      <p><b>分离定律：</b>体细胞中控制同一性状的遗传因子成对存在；形成配子时，成对的遗传因子彼此分离，分别进入不同配子，随配子遗传给后代。</p>
      <p><b>自由组合定律：</b>形成配子时，决定同一性状的成对遗传因子彼此分离，决定不同性状的遗传因子自由组合。细胞学基础是非同源染色体上的非等位基因自由组合。</p>
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 11px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button.ghost { margin-left: auto; }
.picks .sep { width: 1px; height: 18px; background: #334155; margin: 0 2px; }
.stage-wrap { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 12px; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #fbbf24; }
.b2-text.dim { fill: #64748b; }
.ph-0 { stroke: #f87171; } .ph-1 { stroke: #38bdf8; } .ph-2 { stroke: #4ade80; } .ph-3 { stroke: #c084fc; }
rect.on { fill: #1e293b; stroke-width: 2.6; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.tag { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 10px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.hypo { margin: 6px 0 0; padding-left: 18px; font-size: 12px; color: #cbd5e1; line-height: 1.8; }
.ratio-box { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; background: #172554; border: 1px solid #1e3a8a; border-radius: 10px; padding: 8px 10px; }
.ratio-label { font-size: 11px; color: #93c5fd; }
.ratio-value { font-size: 16px; color: #fde68a; font-family: Consolas, monospace; }
.bars { margin-top: 10px; display: flex; flex-direction: column; gap: 7px; }
.bar-row { display: grid; grid-template-columns: 74px 1fr 44px; align-items: center; gap: 6px; font-size: 11px; color: #cbd5e1; }
.bar-track { height: 8px; background: #1e293b; border-radius: 999px; overflow: hidden; }
.bar-track i { display: block; height: 100%; background: linear-gradient(90deg, #3b82f6, #fbbf24); border-radius: 999px; }
.bar-val { text-align: right; font-family: Consolas, monospace; color: #93c5fd; }
.tip { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.btn { border: 0; border-radius: 9px; padding: 7px 14px; font-size: 12.5px; font-weight: 700; background: #3b82f6; color: #fff; cursor: pointer; }
.chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 7px 12px; font-size: 12px; cursor: pointer; }
.step-read { font-size: 11.5px; color: #94a3b8; }
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
@media (max-width: 720px) { .stage-wrap { grid-template-columns: 1fr; } .picks button.ghost { margin-left: 0; } }
</style>
