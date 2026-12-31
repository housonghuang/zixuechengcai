<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type SubId = 'hcl' | 'h2so4' | 'naoh' | 'caoh2'
type TypeId = 'indicator' | 'metal' | 'oxide' | 'neutral' | 'salt'
type Effect = 'color' | 'bubble' | 'dissolve' | 'precip' | 'heat' | 'none'
interface Substance {
  id: SubId
  name: string
  formula: string
  kind: 'acid' | 'base'
}
interface Result {
  reacts: boolean
  reagent: string
  effect: Effect
  startClass: string
  liquidClass: string
  eqs: string[]
  phenomenon: string[]
  product: string
  note: string
}
const substances: Substance[] = [
  { id: 'hcl', name: '稀盐酸', formula: 'HCl', kind: 'acid' },
  { id: 'h2so4', name: '稀硫酸', formula: 'H₂SO₄', kind: 'acid' },
  { id: 'naoh', name: 'NaOH 溶液', formula: 'NaOH', kind: 'base' },
  { id: 'caoh2', name: '石灰水', formula: 'Ca(OH)₂', kind: 'base' }
]
const types: { id: TypeId; label: string }[] = [
  { id: 'indicator', label: '指示剂' },
  { id: 'metal', label: '活泼金属' },
  { id: 'oxide', label: '金属氧化物' },
  { id: 'neutral', label: '酸碱中和' },
  { id: 'salt', label: '盐' }
]

function buildResult(s: Substance, t: TypeId): Result {
  const acid = s.kind === 'acid'
  const isHcl = s.id === 'hcl'
  if (t === 'indicator') {
    if (acid) {
      return {
        reacts: true, reagent: '紫色石蕊、无色酚酞', effect: 'color', startClass: 'jc-water', liquidClass: 'jc-fill-bad',
        eqs: [], phenomenon: ['紫色石蕊试液变红', '无色酚酞不变色'], product: '—',
        note: '酸能使紫色石蕊变红，不能使无色酚酞变色'
      }
    }
    return {
      reacts: true, reagent: '紫色石蕊、无色酚酞', effect: 'color', startClass: 'jc-water', liquidClass: 'jc-fill-accent',
      eqs: [], phenomenon: ['紫色石蕊试液变蓝', '无色酚酞变红'], product: '—',
      note: '碱能使紫色石蕊变蓝，能使无色酚酞变红'
    }
  }
  if (t === 'metal') {
    if (!acid) {
      return {
        reacts: false, reagent: '锌粒 Zn', effect: 'none', startClass: 'jc-water', liquidClass: 'jc-water',
        eqs: [], phenomenon: ['锌粒表面无明显变化', '没有气泡产生'], product: '—',
        note: '碱一般不与金属反应，这是酸与碱性质的不同'
      }
    }
    return {
      reacts: true, reagent: '锌粒 Zn', effect: 'bubble', startClass: 'jc-water', liquidClass: 'jc-water',
      eqs: [isHcl ? 'Zn + 2HCl → ZnCl₂ + H₂↑' : 'Zn + H₂SO₄ → ZnSO₄ + H₂↑'],
      phenomenon: ['锌粒表面产生大量气泡', '锌粒逐渐溶解'], product: '盐 + H₂↑',
      note: '酸 + 活泼金属 → 盐 + 氢气（排在氢前的金属）'
    }
  }
  if (t === 'oxide') {
    if (!acid) {
      return {
        reacts: false, reagent: '氧化铁 Fe₂O₃', effect: 'none', startClass: 'jc-water', liquidClass: 'jc-water',
        eqs: [], phenomenon: ['碱不与金属氧化物反应', '碱能与 CO₂ 反应'], product: '—',
        note: '2NaOH + CO₂ → Na₂CO₃ + H₂O；Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O'
      }
    }
    return {
      reacts: true, reagent: '氧化铁 Fe₂O₃（铁锈）', effect: 'dissolve', startClass: 'jc-water', liquidClass: 'jc-fill-warn',
      eqs: [isHcl ? 'Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O' : 'Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O'],
      phenomenon: ['红棕色固体逐渐溶解', '溶液由无色变为黄色'], product: '盐 + 水',
      note: '酸 + 金属氧化物 → 盐 + 水，可用于除去铁锈'
    }
  }
  if (t === 'neutral') {
    if (acid) {
      return {
        reacts: true, reagent: `${s.name} + NaOH（滴酚酞）`, effect: 'heat', startClass: 'jc-fill-bad', liquidClass: 'jc-water',
        eqs: [isHcl ? 'HCl + NaOH → NaCl + H₂O' : 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O'],
        phenomenon: ['红色逐渐褪去，变为无色', '溶液温度升高，放出热量'], product: '盐 + 水',
        note: '酸 + 碱 → 盐 + 水，这类反应叫中和反应，属于复分解反应'
      }
    }
    return {
      reacts: true, reagent: `稀盐酸 + ${s.name}（滴酚酞）`, effect: 'heat', startClass: 'jc-fill-bad', liquidClass: 'jc-water',
      eqs: [s.id === 'naoh' ? 'HCl + NaOH → NaCl + H₂O' : '2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O'],
      phenomenon: ['红色逐渐褪去，变为无色', '溶液温度升高，放出热量'], product: '盐 + 水',
      note: '中和反应生成盐和水；治疗胃酸过多用 Al(OH)₃ 或 Mg(OH)₂，不能用 NaOH'
    }
  }
  if (acid) {
    return {
      reacts: true, reagent: '碳酸钠溶液 Na₂CO₃', effect: 'bubble', startClass: 'jc-water', liquidClass: 'jc-water',
      eqs: isHcl
        ? ['2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂↑', 'HCl + AgNO₃ → AgCl↓ + HNO₃']
        : ['H₂SO₄ + Na₂CO₃ → Na₂SO₄ + H₂O + CO₂↑', 'H₂SO₄ + BaCl₂ → BaSO₄↓ + 2HCl'],
      phenomenon: ['产生大量气泡（CO₂）', isHcl ? '滴加 AgNO₃ 有白色沉淀' : '滴加 BaCl₂ 有白色沉淀'], product: '新酸 + 新盐',
      note: '酸 + 盐 → 新酸 + 新盐，有沉淀、气体或水生成时能反应'
    }
  }
  if (s.id === 'naoh') {
    return {
      reacts: true, reagent: '硫酸铜溶液 CuSO₄', effect: 'precip', startClass: 'jc-water', liquidClass: 'jc-water',
      eqs: ['2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄'],
      phenomenon: ['产生蓝色絮状沉淀', '溶液蓝色逐渐变浅'], product: '新碱 + 新盐',
      note: '碱 + 盐 → 新碱 + 新盐，反应物都可溶且有沉淀生成'
    }
  }
  return {
    reacts: true, reagent: '碳酸钠溶液 Na₂CO₃', effect: 'precip', startClass: 'jc-water', liquidClass: 'jc-water',
    eqs: ['Ca(OH)₂ + Na₂CO₃ → CaCO₃↓ + 2NaOH'],
    phenomenon: ['产生白色沉淀（CaCO₃）', '可用于检验或除去碳酸根'], product: '新碱 + 新盐',
    note: '碱 + 盐 → 新碱 + 新盐，生成物有沉淀时反应能发生'
  }
}

const substanceId = ref<SubId>('hcl')
const typeId = ref<TypeId>('indicator')
const diluteDemo = ref(false)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6800
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const sub = computed(() => substances.find((s) => s.id === substanceId.value)!)
const curType = computed(() => types.find((t) => t.id === typeId.value)!)
const result = computed(() => buildResult(sub.value, curType.value.id))
const visLiquid = computed(() => (result.value.reacts && p.value > 0.35 ? result.value.liquidClass : result.value.startClass))
const noteLines = computed(() => {
  const t = result.value.note
  if (t.length <= 14) return [t, '', '']
  if (t.length <= 28) return [t.slice(0, 14), t.slice(14), '']
  return [t.slice(0, 14), t.slice(14, 28), t.slice(28)]
})
const eqLines = computed(() => (result.value.eqs.length > 0 ? result.value.eqs : ['不反应']))
const summaryA = computed(() => (result.value.eqs.length > 0 ? result.value.eqs[0] : `${sub.value.name}与${curType.value.label}不反应`))
const summaryB = computed(() => (result.value.reacts ? `${result.value.phenomenon.join('；')}。生成物：${result.value.product}。` : `${result.value.phenomenon.join('；')}。`))
const diluteMercury = computed(() => 20 + 70 * p.value)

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
function pickSubstance(id: SubId) {
  substanceId.value = id
  diluteDemo.value = false
  progress.value = 0
}
function pickType(id: TypeId) {
  typeId.value = id
  diluteDemo.value = false
  progress.value = 0
}
function showDilute() {
  diluteDemo.value = true
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  substanceId.value = 'hcl'
  typeId.value = 'indicator'
  diluteDemo.value = false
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
      <span class="title">常见的酸和碱：酸碱通性</span>
      <span class="sub">选择酸或碱并切换反应类型，观察现象与方程式；可演示浓硫酸稀释的安全操作（酸入水）</span>
    </div>

    <div class="picks">
      <button v-for="s in substances" :key="s.id" type="button" :class="{ on: !diluteDemo && substanceId === s.id }" @click="pickSubstance(s.id)">{{ s.name }} {{ s.formula }}</button>
    </div>
    <div class="picks">
      <button v-for="t in types" :key="t.id" type="button" :class="{ on: !diluteDemo && typeId === t.id }" @click="pickType(t.id)">{{ t.label }}</button>
      <button type="button" :class="{ on: diluteDemo }" @click="showDilute">浓硫酸稀释安全演示</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="酸和碱的通性、酸碱中和、盐的反应与浓硫酸稀释安全演示动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ diluteDemo ? '浓硫酸稀释：酸入水，沿器壁，慢注入，勤搅拌' : `常见的酸和碱：${sub.name}（${sub.formula}）· ${curType.label}` }}</text>
      <text x="630" y="42" text-anchor="end" :class="diluteDemo ? 'jc-bad' : result.reacts ? 'jc-good' : 'jc-bad'" font-size="11" font-weight="700">{{ diluteDemo ? '切不可水入酸' : result.reacts ? '能反应' : '不反应' }}</text>

      <g v-if="!diluteDemo">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">{{ sub.kind === 'acid' ? '酸的通性：与指示剂、活泼金属、金属氧化物、碱、盐反应' : '碱的通性：与指示剂、非金属氧化物、酸、盐反应' }}</text>

        <text x="28" y="122" class="jc-muted" font-size="9.5">所选物质</text>
        <text x="28" y="146" class="jc-title" font-size="14" font-weight="700">{{ sub.name }}</text>
        <text x="28" y="166" class="jc-accent" font-size="11">{{ sub.formula }}</text>
        <text x="28" y="188" class="jc-txt" font-size="10">类别：{{ sub.kind === 'acid' ? '酸' : '碱' }}</text>
        <text x="28" y="208" class="jc-txt" font-size="10">反应类型：</text>
        <text x="28" y="226" class="jc-warn" font-size="10.5" font-weight="700">{{ curType.label }}</text>
        <text x="28" y="252" class="jc-muted" font-size="9">播放观察</text>
        <text x="28" y="268" class="jc-muted" font-size="9">{{ result.reacts ? '反应现象' : '无明显现象' }}</text>

        <rect x="146" y="120" width="130" height="150" rx="12" class="jc-glass" />
        <path d="M152 182 L152 244 Q152 264 172 264 L250 264 Q270 264 270 244 L270 182 Z" :class="visLiquid" />
        <line x1="152" y1="182" x2="270" y2="182" class="jc-dash" />
        <rect x="205" y="94" width="12" height="20" rx="3" class="jc-chip" />
        <circle cx="211" :cy="116 + ((p * 1.6) % 1) * 6" r="2.6" class="jc-dot-accent" :opacity="result.reacts ? 0.9 : 0" />
        <text x="211" y="112" text-anchor="middle" class="jc-title" font-size="9.5">{{ sub.name }}</text>

        <g v-if="result.effect === 'bubble' && result.reacts">
          <circle
            v-for="i in 7"
            :key="i"
            :cx="164 + ((i * 19) % 92)"
            :cy="254 - ((p * 1.7 + i * 0.14) % 1) * 56"
            :r="2 + (i % 3)"
            class="jc-dot-accent"
            :opacity="0.4 + 0.6 * p"
          />
        </g>
        <rect v-if="result.effect === 'dissolve' && result.reacts" x="172" y="244" width="78" height="18" rx="4" class="jc-fill-bad" :opacity="1 - p * 0.95" />
        <g v-if="result.effect === 'precip' && result.reacts">
          <circle
            v-for="i in 8"
            :key="i"
            :cx="160 + (i % 4) * 27 + (i > 3 ? 8 : 0)"
            :cy="190 + p * 58 + (i % 2) * 6"
            r="4.5"
            class="jc-fill-accent"
            :opacity="p > 0.12 ? 1 : 0"
          />
        </g>
        <g v-if="result.effect === 'heat' && result.reacts">
          <path d="M197 298 Q207 272 217 298 Q207 306 197 298 Z" class="jc-fire" :opacity="0.55 + 0.45 * Math.sin(p * 18)" />
          <path d="M215 300 Q223 280 231 300 Q223 307 215 300 Z" class="jc-fire" :opacity="0.45 + 0.4 * Math.cos(p * 16)" />
          <text x="211" y="316" text-anchor="middle" class="jc-bad" font-size="9">放热</text>
        </g>
        <text v-if="!result.reacts" x="211" y="228" text-anchor="middle" class="jc-muted" font-size="10">无明显现象</text>

        <text x="356" y="122" text-anchor="middle" :class="result.reacts ? 'jc-good' : 'jc-bad'" font-size="15" font-weight="700">{{ result.reacts ? '能反应' : '不反应' }}</text>
        <text x="294" y="150" class="jc-title" font-size="10">现象</text>
        <text x="294" y="168" class="jc-txt" font-size="9.5">{{ result.phenomenon[0] }}</text>
        <text x="294" y="184" class="jc-txt" font-size="9.5">{{ result.phenomenon[1] }}</text>
        <text x="294" y="210" class="jc-title" font-size="10">生成物</text>
        <text x="294" y="228" class="jc-warn" font-size="10">{{ result.product }}</text>
        <text x="294" y="256" class="jc-muted" font-size="9">{{ sub.kind === 'acid' ? '酸中含 H⁺' : '碱中含 OH⁻' }}</text>
        <text x="294" y="274" class="jc-muted" font-size="9">{{ sub.kind === 'acid' ? '酸根离子 + H⁺' : '金属离子 + OH⁻' }}</text>
        <text x="294" y="298" class="jc-muted" font-size="9">{{ result.reacts ? '播放查看反应现象' : '混合无明显现象' }}</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">{{ sub.name }} · {{ curType.label }}</text>
        <text x="460" y="116" class="jc-title" font-size="10">加入试剂</text>
        <text x="460" y="133" class="jc-txt" font-size="9.5">{{ result.reagent }}</text>
        <text x="460" y="157" class="jc-title" font-size="10">化学方程式</text>
        <text x="460" y="175" :class="result.eqs.length ? 'jc-warn' : 'jc-bad'" font-size="8.5" font-weight="700">{{ eqLines[0] }}</text>
        <text x="460" y="191" class="jc-warn" font-size="8.5" font-weight="700">{{ eqLines[1] ?? '' }}</text>
        <text x="460" y="214" class="jc-title" font-size="10">结论</text>
        <text x="460" y="231" class="jc-muted" font-size="9">{{ noteLines[0] }}</text>
        <text x="460" y="246" class="jc-muted" font-size="9">{{ noteLines[1] }}</text>
        <text x="460" y="261" class="jc-muted" font-size="9">{{ noteLines[2] }}</text>
        <rect x="458" y="272" width="176" height="40" rx="8" class="jc-callout" />
        <text x="468" y="288" class="jc-accent" font-size="9">酸：H⁺ + 酸根离子</text>
        <text x="468" y="303" class="jc-accent" font-size="9">碱：金属离子 + OH⁻</text>

        <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
        <text x="28" y="350" :class="result.eqs.length ? 'jc-accent' : 'jc-bad'" font-size="11" font-weight="700">{{ summaryA }}</text>
        <text x="28" y="370" class="jc-txt" font-size="10.5">{{ summaryB }}</text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">稀释浓硫酸：把浓硫酸沿器壁缓慢注入水中，并用玻璃棒不断搅拌</text>

        <g transform="rotate(-36 104 96)">
          <rect x="82" y="82" width="44" height="26" rx="4" class="jc-fill-warn" />
        </g>
        <text x="46" y="80" class="jc-warn" font-size="9.5" font-weight="700">浓硫酸</text>
        <path d="M116 106 Q146 140 172 190" class="jc-line-warn" />
        <circle v-for="i in 4" :key="i" :cx="114 + ((p + i * 0.25) % 1) * 58" :cy="104 + Math.pow((p + i * 0.25) % 1, 2) * 88" r="3" class="jc-dot-warn" />

        <rect x="150" y="140" width="160" height="140" rx="12" class="jc-glass" />
        <rect x="156" y="196" width="148" height="78" rx="6" class="jc-water" />
        <text x="230" y="238" text-anchor="middle" class="jc-accent" font-size="10">水</text>
        <line x1="216" y1="112" x2="252" y2="232" class="jc-line-accent" />
        <circle cx="216" cy="112" r="4.5" class="jc-dot-accent" />
        <text x="268" y="126" class="jc-muted" font-size="9">玻璃棒搅拌</text>

        <rect x="350" y="130" width="14" height="110" rx="7" class="jc-chip" />
        <circle cx="357" cy="250" r="11" class="jc-fill-bad" />
        <rect x="353" :y="240 - diluteMercury" width="8" :height="diluteMercury + 12" rx="4" class="jc-dot-bad" />
        <text x="357" y="118" text-anchor="middle" class="jc-bad" font-size="10" font-weight="700">放热升温</text>
        <text x="376" y="190" class="jc-bad" font-size="9">浓硫酸溶于水</text>
        <text x="376" y="206" class="jc-bad" font-size="9">放出大量热</text>
        <text x="28" y="300" class="jc-title" font-size="10">操作要点：酸入水、沿器壁、慢注入、勤搅拌</text>
        <text x="28" y="314" class="jc-bad" font-size="10" font-weight="700">切不可将水倒入浓硫酸中，否则水沸腾使酸液飞溅！</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">浓硫酸稀释安全操作</text>
        <text x="460" y="116" class="jc-title" font-size="10">正确操作</text>
        <text x="460" y="133" class="jc-muted" font-size="9">① 把浓硫酸沿烧杯内壁缓慢注入水中</text>
        <text x="460" y="148" class="jc-muted" font-size="9">② 用玻璃棒不断搅拌，使热量扩散</text>
        <text x="460" y="163" class="jc-muted" font-size="9">③ 冷却后再装瓶，贴好标签</text>
        <text x="460" y="186" class="jc-title" font-size="10">不能这样做</text>
        <text x="460" y="203" class="jc-bad" font-size="9">不能把水倒入浓硫酸中；不能在量筒</text>
        <text x="460" y="218" class="jc-bad" font-size="9">中稀释；不能用手接触浓硫酸</text>
        <rect x="458" y="230" width="176" height="80" rx="8" class="jc-callout" />
        <text x="468" y="248" class="jc-accent" font-size="9.5">意外处理</text>
        <text x="468" y="264" class="jc-muted" font-size="9">皮肤沾上浓硫酸：立即用大量水冲洗，</text>
        <text x="468" y="279" class="jc-muted" font-size="9">再涂上 3%~5% 的碳酸氢钠溶液。</text>
        <text x="468" y="296" class="jc-warn" font-size="9">正确操作：酸入水，边倒边搅拌</text>

        <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
        <text x="28" y="350" class="jc-accent" font-size="11" font-weight="700">稀释浓硫酸：酸入水、沿器壁、慢注入、勤搅拌</text>
        <text x="28" y="370" class="jc-txt" font-size="10.5">浓硫酸有强腐蚀性和吸水性，溶于水时放出大量热；切不可将水倒入浓硫酸中。</text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ diluteDemo ? '浓硫酸稀释演示' : `${sub.name} · ${curType.label}` }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="diluteDemo ? 'warn' : result.reacts ? 'ok' : 'bad'">
      <b>{{ diluteDemo ? '安全提示：' : '实验结论：' }}</b>
      <span v-if="diluteDemo">稀释浓硫酸必须把浓硫酸沿器壁缓慢注入水中，并用玻璃棒不断搅拌散热；切不可将水倒入浓硫酸中，否则水会沸腾使酸液飞溅伤人。</span>
      <span v-else>{{ sub.name }}与{{ curType.label }}：{{ result.reacts ? `能反应，${result.phenomenon.join('，')}，生成物为${result.product}` : '不反应，无明显现象' }}。{{ result.note }}。</span>
    </div>
    <div class="note">
      酸的通性：①与指示剂反应（石蕊变红，酚酞不变色）；②与活泼金属反应生成盐和氢气（排在氢前的金属）；③与金属氧化物反应生成盐和水（如除铁锈）；④与碱发生中和反应生成盐和水；⑤与某些盐反应生成新酸和新盐。碱的通性：①与指示剂反应（石蕊变蓝，酚酞变红）；②与某些非金属氧化物反应生成盐和水；③与酸发生中和反应；④与某些盐反应生成新碱和新盐（反应物都可溶，生成物有沉淀）。注意：Na₂CO₃ 的水溶液呈碱性，但它属于盐，不是碱；治疗胃酸过多不用 NaOH，因其腐蚀性强。
    </div>
  </div>
</template>
