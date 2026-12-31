<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'energy' | 'waste' | 'recycle'
type EnergyId = 'coal' | 'oil' | 'gas' | 'hydrogen' | 'solar' | 'wind'
interface Energy {
  id: EnergyId
  name: string
  kind: 'fossil' | 'clean'
  renewable: boolean
  emission: number
  main: string
  eq: string
  pros: string[]
  cons: string[]
  note: string
}
const energies: Energy[] = [
  { id: 'coal', name: '煤', kind: 'fossil', renewable: false, emission: 100, main: '主要含碳，还含少量硫、氮等', eq: 'C + O₂ --点燃--> CO₂', pros: ['储量丰富，价格较低'], cons: ['不可再生；燃烧产生 CO₂、SO₂', '和烟尘，造成酸雨和雾霾'], note: '煤的干馏可得到焦炭、煤焦油、焦炉气等；燃煤要脱硫除尘' },
  { id: 'oil', name: '石油', kind: 'fossil', renewable: false, emission: 85, main: '多种碳氢化合物组成的混合物', eq: '（分馏得到汽油、煤油、柴油等）', pros: ['能量密度高，便于运输', '重要的化工原料'], cons: ['不可再生；燃烧排放 CO₂', '和尾气污染物'], note: '石油分馏是利用各成分沸点不同进行分离的物理变化' },
  { id: 'gas', name: '天然气', kind: 'fossil', renewable: false, emission: 55, main: '主要成分是甲烷 CH₄', eq: 'CH₄ + 2O₂ --点燃--> CO₂ + 2H₂O', pros: ['较清洁的化石燃料', '热值高，使用方便'], cons: ['不可再生；燃烧仍产生 CO₂', '泄漏会引发爆炸'], note: '甲烷是最简单的有机物，也是沼气的主要成分' },
  { id: 'hydrogen', name: '氢能', kind: 'clean', renewable: true, emission: 0, main: '氢气 H₂，可由水分解制取', eq: '2H₂ + O₂ --点燃--> 2H₂O', pros: ['热值高、来源广', '产物只有水，清洁无污染'], cons: ['制取成本高', '贮存和运输困难'], note: '氢气燃烧只生成水，不产生 CO₂ 等污染物，是理想的清洁能源' },
  { id: 'solar', name: '太阳能', kind: 'clean', renewable: true, emission: 0, main: '太阳辐射能，可转化为电能', eq: '（光伏发电、太阳能热水器）', pros: ['清洁、可再生、分布广'], cons: ['受天气和昼夜影响', '光伏板制造成本较高'], note: '太阳能取之不尽，属于可再生能源' },
  { id: 'wind', name: '风能', kind: 'clean', renewable: true, emission: 0, main: '空气流动的动能，可转化为电能', eq: '（风力发电）', pros: ['清洁、可再生、成本较低'], cons: ['受地域和风力影响', '发电不稳定'], note: '风能、太阳能、水能都属于可再生能源' }
]
interface Bin {
  id: string
  name: string
  cls: string
  eg: string
}
const bins: Bin[] = [
  { id: 'recycle', name: '可回收物', cls: 'jc-fill-accent', eg: '废纸、塑料、金属' },
  { id: 'harmful', name: '有害垃圾', cls: 'jc-fill-bad', eg: '电池、过期药品' },
  { id: 'kitchen', name: '厨余垃圾', cls: 'jc-fill-good', eg: '果皮、剩菜剩饭' },
  { id: 'other', name: '其他垃圾', cls: 'jc-fill-warn', eg: '烟头、陶瓷碎片' }
]
const wasteItems = [
  { id: 'can', name: '易拉罐', bin: 'recycle', why: '金属属于可回收物，回收后可重新冶炼' },
  { id: 'bottle', name: '塑料瓶', bin: 'recycle', why: '塑料瓶可回收再生利用，属于可回收物' },
  { id: 'battery', name: '废旧电池', bin: 'harmful', why: '含重金属，随意丢弃会污染土壤和水源' },
  { id: 'medicine', name: '过期药品', bin: 'harmful', why: '过期药品会污染环境，属于有害垃圾' },
  { id: 'peel', name: '果皮', bin: 'kitchen', why: '果皮易腐烂，属于厨余垃圾，可堆肥' },
  { id: 'cigarette', name: '烟头', bin: 'other', why: '烟头难以回收也无可堆肥价值，属于其他垃圾' }
]
const recSteps = ['回收', '分选', '破碎', '冶炼', '制成新品']
const recGlyphs = ['废旧金属', '按种类分', '除油污', '高温', '钢材/铝锭']
const recCards = [
  { title: '废铁 → 钢铁', lines: ['回收废钢铁炼钢', '节约铁矿石和能源'] },
  { title: '废铝 → 再生铝', lines: ['再生铝能耗远低于', '电解铝土矿炼铝'] },
  { title: '废铜 → 精铜', lines: ['废铜回收后精炼', '得到精铜再利用'] }
]
const rays = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4
  return { x1: 96 + 32 * Math.cos(a), y1: 156 + 32 * Math.sin(a), x2: 96 + 44 * Math.cos(a), y2: 156 + 44 * Math.sin(a) }
})

const view = ref<View>('energy')
const energyId = ref<EnergyId>('coal')
const absorb = ref(0)
const itemId = ref('can')
const binGuess = ref<string | null>(null)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const cur = computed(() => energies.find((e) => e.id === energyId.value)!)
const net = computed(() => Math.round(cur.value.emission * (1 - absorb.value / 100)))
const carbonText = computed(() => {
  if (cur.value.emission === 0) return `${cur.value.name}使用时几乎不排放 CO₂`
  if (net.value <= 0) return '排放的 CO₂ 被全部吸收或抵消，实现碳中和'
  if (absorb.value === 0) return '尚未采取抵消措施，净排放等于排放强度'
  return `通过植树造林、节能减排抵消 ${absorb.value}%，净排放为排放强度的 ${net.value}%`
})
const item = computed(() => wasteItems.find((w) => w.id === itemId.value)!)
const picked = computed(() => binGuess.value !== null)
const matched = computed(() => binGuess.value === item.value.bin)
const binName = computed(() => bins.find((b) => b.id === binGuess.value)?.name ?? '')
const recStep = computed(() => Math.min(4, Math.floor(p.value * 5)))
const flowX = computed(() => 26 + p.value * 386)
const summary = computed(() => {
  if (view.value === 'energy') {
    return { a: `${cur.value.name}：${cur.value.eq}`, b: cur.value.note }
  }
  if (view.value === 'waste') {
    return {
      a: `垃圾分类：可回收物、有害垃圾、厨余垃圾、其他垃圾${picked.value ? `（${matched.value ? '分类正确' : '分类错误'}）` : ''}`,
      b: picked.value ? `${item.value.name}：${item.value.why}` : '先选择垃圾物品，再点击它应投入的垃圾桶进行分类'
    }
  }
  return {
    a: '金属回收流程：回收 → 分选 → 破碎 → 冶炼 → 制成新品',
    b: '回收利用废旧金属可节约资源、节约能源、减少污染，是保护金属资源的重要途径。'
  }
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
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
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
function pickEnergy(id: EnergyId) {
  energyId.value = id
  view.value = 'energy'
  progress.value = 0
}
function pickItem(id: string) {
  itemId.value = id
  binGuess.value = null
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'energy'
  energyId.value = 'coal'
  absorb.value = 0
  itemId.value = 'can'
  binGuess.value = null
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9d-lab">
    <div class="head">
      <span class="title">化学与可持续发展：能源与环保</span>
      <span class="sub">切换能源结构查看燃烧产物与碳排放，调节抵消比例判断碳中和，并进行垃圾分类与金属回收</span>
    </div>

    <div class="picks">
      <button v-for="e in energies" :key="e.id" type="button" :class="{ on: view === 'energy' && energyId === e.id }" @click="pickEnergy(e.id)">{{ e.name }}</button>
    </div>
    <div class="picks">
      <button type="button" :class="{ on: view === 'waste' }" @click="view = 'waste'">垃圾分类</button>
      <button type="button" :class="{ on: view === 'recycle' }" @click="view = 'recycle'">金属回收</button>
    </div>
    <div v-if="view === 'energy'" class="sliders">
      <label>
        <span>植树造林、节能减排抵消比例 / %</span>
        <input v-model.number="absorb" type="range" min="0" max="100" step="5" />
        <span class="val">{{ absorb }}%</span>
      </label>
    </div>
    <div v-if="view === 'waste'" class="picks">
      <button v-for="w in wasteItems" :key="w.id" type="button" :class="{ on: itemId === w.id }" @click="pickItem(w.id)">{{ w.name }}</button>
    </div>
    <div v-if="view === 'waste'" class="picks">
      <button
        v-for="b in bins"
        :key="b.id"
        type="button"
        :class="binGuess === b.id ? (binGuess === item.bin ? 'good on' : 'bad on') : ''"
        @click="binGuess = b.id"
      >{{ b.name }}</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="能源结构、碳排放与碳中和、垃圾分类和金属回收流程交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">化学与可持续发展：{{ view === 'energy' ? '能源与碳排放' : view === 'waste' ? '垃圾分类' : '金属回收流程' }}</text>
      <text x="630" y="42" text-anchor="end" :class="view === 'energy' ? (net === 0 && cur.emission > 0 ? 'jc-good' : 'jc-accent') : view === 'waste' ? (picked ? (matched ? 'jc-good' : 'jc-bad') : 'jc-accent') : 'jc-accent'" font-size="11">{{ view === 'energy' ? `${cur.name} · ${cur.kind === 'fossil' ? '化石能源' : '清洁能源'}` : view === 'waste' ? (picked ? (matched ? '分类正确' : '分类错误') : '垃圾分类') : `第 ${recStep + 1} / 5 步` }}</text>

      <g v-if="view === 'energy'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">{{ cur.kind === 'fossil' ? '化石能源：短期内不能从自然界得到补充，燃烧会排放 CO₂' : '清洁能源：使用时几乎不排放污染物，有利于实现碳中和' }}</text>

        <g v-if="energyId === 'coal'">
          <rect x="56" y="196" width="128" height="78" rx="8" class="jc-panel-alt" />
          <rect x="146" y="128" width="24" height="68" class="jc-chip" />
          <circle
            v-for="i in 4"
            :key="i"
            :cx="158 + (i % 2) * 8"
            :cy="132 - ((p * 1.2 + i * 0.25) % 1) * 28"
            :r="4 + i"
            class="jc-dot-bad"
            :opacity="0.65 - ((p + i * 0.25) % 1) * 0.45"
          />
          <polygon points="72,274 92,250 112,274" class="jc-fill-bad" />
          <path d="M130 268 Q140 244 150 268 Q140 276 130 268 Z" class="jc-fire" :opacity="0.6 + 0.4 * Math.sin(p * 18)" />
          <text x="140" y="294" text-anchor="middle" class="jc-muted" font-size="9">燃煤发电：排放 CO₂、SO₂ 和烟尘</text>
        </g>

        <g v-else-if="energyId === 'oil'">
          <rect x="62" y="124" width="46" height="160" rx="6" class="jc-glass" />
          <rect
            v-for="(c, i) in ['jc-fill-bad', 'jc-fill-warn', 'jc-fill-good', 'jc-fill-accent']"
            :key="c"
            x="68"
            :y="144 + i * 32"
            width="34"
            height="20"
            rx="3"
            :class="c"
            :opacity="0.45 + 0.55 * Math.abs(Math.sin(p * Math.PI + i * 0.6))"
          />
          <g v-for="(t, i) in ['汽油', '煤油', '柴油', '重油']" :key="t">
            <line x1="114" :y1="154 + i * 32" x2="136" :y2="154 + i * 32" class="jc-line-muted" />
            <text x="142" :y="158 + i * 32" class="jc-txt" font-size="9.5">{{ t }}</text>
          </g>
          <text x="150" y="294" text-anchor="middle" class="jc-muted" font-size="9">石油分馏：按沸点不同分离，属物理变化</text>
        </g>

        <g v-else-if="energyId === 'gas'">
          <text x="126" y="140" text-anchor="middle" class="jc-title" font-size="15" font-weight="700">CH₄</text>
          <text x="126" y="158" text-anchor="middle" class="jc-muted" font-size="9">甲烷（主要成分）</text>
          <path d="M112 222 Q125 178 138 222 Q125 232 112 222 Z" class="jc-fire" :opacity="0.6 + 0.4 * Math.sin(p * 20)" />
          <rect x="104" y="222" width="42" height="10" rx="3" class="jc-chip" />
          <rect x="80" y="232" width="90" height="44" rx="8" class="jc-panel-alt" />
          <text x="125" y="260" text-anchor="middle" class="jc-muted" font-size="8.5">灶具</text>
          <text x="140" y="296" text-anchor="middle" class="jc-muted" font-size="9">天然气燃烧较清洁，但仍产生 CO₂</text>
        </g>

        <g v-else-if="energyId === 'hydrogen'">
          <text x="140" y="130" text-anchor="middle" class="jc-warn" font-size="10.5" font-weight="700">2H₂ + O₂ --点燃--> 2H₂O</text>
          <circle cx="62" cy="186" r="17" class="jc-fill-accent" />
          <text x="62" y="190" text-anchor="middle" class="jc-title" font-size="9.5">H₂</text>
          <circle cx="104" cy="186" r="17" class="jc-fill-accent" />
          <text x="104" y="190" text-anchor="middle" class="jc-title" font-size="9.5">H₂</text>
          <circle cx="148" cy="186" r="17" class="jc-fill-good" />
          <text x="148" y="190" text-anchor="middle" class="jc-title" font-size="9.5">O₂</text>
          <line x1="170" y1="186" x2="186" y2="186" class="jc-line-good" />
          <polygon points="186,181 196,186 186,191" class="jc-arrow-good" />
          <text x="212" y="140" text-anchor="middle" class="jc-title" font-size="10">H₂O</text>
          <circle v-for="i in 4" :key="i" :cx="198 + ((i * 13) % 30)" :cy="214 + ((p * 1.3 + i * 0.25) % 1) * 62" r="5" class="jc-dot-accent" :opacity="0.85" />
          <text x="214" y="290" text-anchor="middle" class="jc-accent" font-size="9">生成水</text>
          <text x="130" y="306" text-anchor="middle" class="jc-muted" font-size="8.5">氢气燃烧只生成水，不污染空气</text>
        </g>

        <g v-else-if="energyId === 'solar'">
          <g :transform="`rotate(${(p * 60) % 360} 96 156)`">
            <line v-for="(r, i) in rays" :key="i" :x1="r.x1" :y1="r.y1" :x2="r.x2" :y2="r.y2" class="jc-line-warn" />
          </g>
          <circle cx="96" cy="156" r="26" class="jc-fill-warn" />
          <text x="96" y="161" text-anchor="middle" class="jc-title" font-size="10">太阳</text>
          <line x1="122" y1="180" x2="170" y2="232" class="jc-dash" />
          <polygon points="136,236 236,236 220,272 120,272" class="jc-fill-accent" />
          <line x1="154" y1="236" x2="142" y2="272" class="jc-line-muted" />
          <line x1="192" y1="236" x2="180" y2="272" class="jc-line-muted" />
          <line x1="214" y1="236" x2="202" y2="272" class="jc-line-muted" />
          <line x1="128" y1="254" x2="228" y2="254" class="jc-line-muted" />
          <text x="160" y="296" text-anchor="middle" class="jc-muted" font-size="9">太阳能光伏发电：清洁、可再生</text>
        </g>

        <g v-else>
          <line x1="70" y1="266" x2="204" y2="266" class="jc-line-muted" />
          <polygon points="124,266 136,266 133,170 127,170" class="jc-chip" />
          <g :transform="`rotate(${(p * 360) % 360} 130 168)`">
            <line x1="130" y1="168" x2="130" y2="108" class="jc-line-accent" />
            <line x1="130" y1="168" x2="182" y2="198" class="jc-line-accent" />
            <line x1="130" y1="168" x2="78" y2="198" class="jc-line-accent" />
          </g>
          <circle cx="130" cy="168" r="6" class="jc-dot-accent" />
          <path d="M40 196 Q60 186 80 196" class="jc-dash" :opacity="0.4 + 0.6 * p" />
          <text x="140" y="296" text-anchor="middle" class="jc-muted" font-size="9">风力发电：清洁、可再生</text>
        </g>

        <rect x="272" y="112" width="148" height="28" rx="6" class="jc-chip on" />
        <text x="346" y="131" text-anchor="middle" class="jc-title" font-size="10.5" font-weight="700">{{ cur.kind === 'fossil' ? '化石能源' : '清洁能源' }}</text>
        <text x="276" y="162" class="jc-txt" font-size="9.5">性质：{{ cur.renewable ? '可再生' : '不可再生' }}</text>
        <text x="276" y="190" class="jc-title" font-size="9.5">碳排放强度</text>
        <rect x="276" y="198" width="140" height="14" rx="7" class="jc-chip" />
        <rect x="276" y="198" :width="(cur.emission / 100) * 140" height="14" rx="7" class="jc-fill-bad" opacity="0.8" />
        <text x="276" y="230" :class="cur.emission === 0 ? 'jc-good' : 'jc-bad'" font-size="10" font-weight="700">{{ cur.emission === 0 ? '零排放' : `排放强度 ${cur.emission}%` }}</text>
        <text x="276" y="256" class="jc-title" font-size="9.5">抵消后净排放</text>
        <rect x="276" y="264" width="140" height="14" rx="7" class="jc-chip" />
        <rect x="276" y="264" :width="(net / 100) * 140" height="14" rx="7" class="jc-fill-warn" />
        <text x="276" y="296" :class="net === 0 ? 'jc-good' : 'jc-warn'" font-size="10" font-weight="700">{{ net === 0 ? '已实现碳中和' : `净排放 ${net}%` }}</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">{{ cur.name }}（{{ cur.renewable ? '可再生' : '不可再生' }}）</text>
        <text x="460" y="116" class="jc-title" font-size="10">主要成分 / 特点</text>
        <text x="460" y="132" class="jc-muted" font-size="8.8">{{ cur.main }}</text>
        <text x="460" y="154" class="jc-title" font-size="10">反应 / 转化</text>
        <text x="460" y="171" class="jc-warn" font-size="8.6" font-weight="700">{{ cur.eq }}</text>
        <text x="460" y="194" class="jc-title" font-size="10">优点</text>
        <text x="460" y="210" class="jc-muted" font-size="8.8">{{ cur.pros[0] }}</text>
        <text x="460" y="224" class="jc-muted" font-size="8.8">{{ cur.pros[1] ?? '' }}</text>
        <text x="460" y="246" class="jc-title" font-size="10">不足</text>
        <text x="460" y="262" class="jc-muted" font-size="8.8">{{ cur.cons[0] }}</text>
        <text x="460" y="276" class="jc-muted" font-size="8.8">{{ cur.cons[1] ?? '' }}</text>
        <rect x="458" y="286" width="176" height="28" rx="8" class="jc-callout" />
        <text x="468" y="304" :class="net === 0 ? 'jc-good' : 'jc-warn'" font-size="8.8">抵消 {{ absorb }}% → 净排放 {{ net }}%</text>

        <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
        <text x="28" y="350" class="jc-accent" font-size="11" font-weight="700">{{ summary.a }}</text>
        <text x="28" y="370" class="jc-txt" font-size="10.5">{{ summary.b }}</text>
      </g>

      <g v-else-if="view === 'waste'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">垃圾分类：先点选垃圾物品，再点击它应投入的垃圾桶</text>

        <rect x="160" y="98" width="100" height="44" rx="10" class="jc-chip on" />
        <text x="210" y="125" text-anchor="middle" class="jc-title" font-size="12" font-weight="700">{{ item.name }}</text>
        <line x1="210" y1="146" x2="210" y2="172" class="jc-line-accent" />
        <polygon points="204,174 216,174 210,182" class="jc-arrow-warn" />

        <g v-for="(b, i) in bins" :key="b.id">
          <polygon :points="`${24 + i * 100},194 ${112 + i * 100},194 ${102 + i * 100},282 ${34 + i * 100},282`" :class="b.cls" />
          <rect :x="22 + i * 100" y="182" width="92" height="12" rx="3" :class="binGuess === b.id ? 'jc-chip on' : 'jc-chip'" />
          <text :x="68 + i * 100" y="224" text-anchor="middle" class="jc-title" font-size="10.5" font-weight="700">{{ b.name }}</text>
          <text :x="68 + i * 100" y="244" text-anchor="middle" class="jc-muted" font-size="8">{{ b.eg }}</text>
          <circle
            v-if="binGuess === b.id"
            :cx="68 + i * 100"
            :cy="172 + Math.sin(p * Math.PI * 2) * 2"
            r="5"
            :class="binGuess === item.bin ? 'jc-dot-good' : 'jc-dot-bad'"
          />
          <text :x="68 + i * 100" y="274" text-anchor="middle" class="jc-accent" font-size="8">{{ binGuess === b.id ? (binGuess === item.bin ? '✓ 投对了' : '✗ 投错了') : '' }}</text>
        </g>

        <text x="210" y="306" text-anchor="middle" :class="picked ? (matched ? 'jc-good' : 'jc-bad') : 'jc-muted'" font-size="10" font-weight="700">
          {{ picked ? (matched ? `分类正确：${item.name}属于${binName}` : `分类错误：${item.name}不属于${binName}`) : '点击下方垃圾桶，把垃圾投到正确的位置' }}
        </text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">垃圾分类：{{ item.name }}</text>
        <text x="460" y="116" class="jc-title" font-size="10">判断结果</text>
        <text x="460" y="134" :class="picked ? (matched ? 'jc-good' : 'jc-bad') : 'jc-muted'" font-size="11" font-weight="700">{{ picked ? (matched ? '分类正确' : `分类错误（应为${bins.find((b) => b.id === item.bin)!.name}）`) : '尚未分类' }}</text>
        <text x="460" y="160" class="jc-title" font-size="10">原因</text>
        <text x="460" y="177" class="jc-muted" font-size="9">{{ item.why.slice(0, 16) }}</text>
        <text x="460" y="192" class="jc-muted" font-size="9">{{ item.why.slice(16, 34) }}</text>
        <text x="460" y="216" class="jc-title" font-size="10">四类垃圾</text>
        <text x="460" y="233" class="jc-txt" font-size="9">可回收物：废纸、塑料、金属、玻璃</text>
        <text x="460" y="248" class="jc-txt" font-size="9">有害垃圾：电池、过期药品、灯管</text>
        <text x="460" y="263" class="jc-txt" font-size="9">厨余垃圾：果皮、菜叶、剩菜剩饭</text>
        <text x="460" y="278" class="jc-txt" font-size="9">其他垃圾：烟头、陶瓷、卫生间废纸</text>
        <rect x="458" y="288" width="176" height="24" rx="8" class="jc-callout" />
        <text x="468" y="304" class="jc-accent" font-size="8.8">垃圾分类，变废为宝，保护环境</text>

        <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
        <text x="28" y="350" class="jc-accent" font-size="10.5">{{ summary.a }}</text>
        <text x="28" y="370" class="jc-txt" font-size="10.5">{{ summary.b }}</text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">废旧金属回收利用：变废为宝，节约资源与能源（播放查看流程）</text>

        <g v-for="(s, i) in recSteps" :key="s">
          <rect :x="20 + i * 80" y="110" width="72" height="58" rx="9" :class="recStep === i ? 'jc-chip on' : 'jc-chip'" />
          <text :x="56 + i * 80" y="133" text-anchor="middle" :class="recStep === i ? 'jc-title' : 'jc-muted'" font-size="10.5" font-weight="700">{{ s }}</text>
          <text :x="56 + i * 80" y="152" text-anchor="middle" :class="recStep === i ? 'jc-warn' : 'jc-muted'" font-size="8.5">{{ recGlyphs[i] }}</text>
          <text v-if="i < recStep" :x="84 + i * 80" y="120" text-anchor="middle" class="jc-good" font-size="9">✓</text>
        </g>

        <line x1="26" y1="192" x2="412" y2="192" class="jc-line-muted" />
        <polygon points="412,187 424,192 412,197" class="jc-arrow" />
        <circle :cx="flowX" cy="192" r="5.5" class="jc-dot-accent" />

        <g v-for="(card, i) in recCards" :key="card.title">
          <rect :x="22 + i * 136" y="212" width="126" height="80" rx="9" class="jc-panel" />
          <text :x="34 + i * 136" y="232" class="jc-title" font-size="10.5" font-weight="700">{{ card.title }}</text>
          <text :x="34 + i * 136" y="252" class="jc-muted" font-size="8.5">{{ card.lines[0] }}</text>
          <text :x="34 + i * 136" y="268" class="jc-muted" font-size="8.5">{{ card.lines[1] }}</text>
          <text :x="34 + i * 136" y="284" class="jc-good" font-size="8">金属属于可回收物</text>
        </g>
        <text x="28" y="310" class="jc-muted" font-size="9">回收利用废旧金属，可以减少对矿石的开采，节约能源并减少环境污染。</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">金属回收与资源循环</text>
        <text x="460" y="116" class="jc-title" font-size="10">工艺流程</text>
        <text x="460" y="133" class="jc-txt" font-size="9">回收→分选→破碎→冶炼→新品</text>
        <text x="460" y="158" class="jc-title" font-size="10">回收意义</text>
        <text x="460" y="175" class="jc-muted" font-size="9">节约金属矿产资源</text>
        <text x="460" y="190" class="jc-muted" font-size="9">减少能源消耗，降低成本</text>
        <text x="460" y="205" class="jc-muted" font-size="9">减少污染，保护环境</text>
        <text x="460" y="228" class="jc-title" font-size="10">常见再生金属</text>
        <text x="460" y="245" class="jc-txt" font-size="9">废铁 → 钢铁；废铝 → 再生铝</text>
        <text x="460" y="261" class="jc-txt" font-size="9">废铜 → 精铜；废铅 → 再生铅</text>
        <rect x="458" y="276" width="176" height="36" rx="8" class="jc-callout" />
        <text x="468" y="292" class="jc-accent" font-size="9">保护金属资源：防止腐蚀、</text>
        <text x="468" y="305" class="jc-accent" font-size="9">回收利用、合理开采、寻找代用品</text>

        <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
        <text x="28" y="350" class="jc-accent" font-size="10.5">{{ summary.a }}</text>
        <text x="28" y="370" class="jc-txt" font-size="10.5">{{ summary.b }}</text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ view === 'energy' ? `${cur.name} · 净排放 ${net}%` : view === 'waste' ? `垃圾分类 · ${item.name}` : '金属回收流程' }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="view === 'energy' ? (net === 0 ? 'ok' : 'warn') : view === 'waste' ? (picked ? (matched ? 'ok' : 'bad') : 'warn') : 'ok'">
      <b v-if="view === 'energy'">碳中和判读：</b>
      <b v-else-if="view === 'waste'">分类结果：</b>
      <b v-else>流程要点：</b>
      <span v-if="view === 'energy'">{{ cur.name }}的碳排放强度为 {{ cur.emission }}%，{{ carbonText }}。{{ cur.note }}。</span>
      <span v-else-if="view === 'waste'">{{ item.name }}：{{ item.why }}。{{ picked ? (matched ? '分类正确！' : `分类错误，应投入${bins.find((b) => b.id === item.bin)!.name}。`) : '请选择垃圾桶。' }}</span>
      <span v-else>金属回收流程：回收 → 分选 → 破碎 → 冶炼 → 制成新品。回收利用废旧金属可以节约资源、节约能源、减少污染。</span>
    </div>
    <div class="note">
      化石能源（煤、石油、天然气）不可再生，燃烧会产生 CO₂ 等气体，导致温室效应增强；煤中还含硫、氮，燃烧生成的 SO₂、NO₂ 会造成酸雨。氢能、太阳能、风能等清洁能源有利于减少碳排放。我国提出“碳达峰、碳中和”目标：减少 CO₂ 排放（使用清洁能源、提高能效）并增加 CO₂ 吸收（植树造林、碳捕集等）。垃圾分类：可回收物（废纸、塑料、金属、玻璃）、有害垃圾（废旧电池、过期药品、荧光灯管）、厨余垃圾（果皮、菜叶、剩饭剩菜）、其他垃圾（烟头、陶瓷、卫生间废纸）。废旧金属回收利用是保护金属资源的重要途径。
    </div>
  </div>
</template>
