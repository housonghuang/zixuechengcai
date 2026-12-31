<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'double' | 'props' | 'purify'
type Effect = 'bubble' | 'precip' | 'none'
const views: { id: View; label: string }[] = [
  { id: 'double', label: '复分解条件判断' },
  { id: 'props', label: '盐的化学性质' },
  { id: 'purify', label: '粗盐提纯' }
]
interface RCase {
  id: string
  name: string
  line1: string
  line2: string
  can: boolean
  products: string
  eq: string
  cond: string[]
  reason: string
  liquid?: string
}
const cases: RCase[] = [
  { id: 'c1', name: '盐酸 + NaOH', line1: 'HCl +', line2: 'NaOH', can: true, products: 'NaCl + H₂O', eq: 'HCl + NaOH → NaCl + H₂O', cond: ['生成水'], reason: 'H⁺ 与 OH⁻ 结合生成水，反应能发生' },
  { id: 'c2', name: 'Na₂CO₃ + 盐酸', line1: 'Na₂CO₃ +', line2: 'HCl', can: true, products: 'NaCl + H₂O + CO₂↑', eq: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑', cond: ['生成气体', '生成水'], reason: '生成 CO₂ 气体和水，反应能发生' },
  { id: 'c3', name: 'Na₂CO₃ + 石灰水', line1: 'Na₂CO₃ +', line2: 'Ca(OH)₂', can: true, products: 'CaCO₃↓ + NaOH', eq: 'Na₂CO₃ + Ca(OH)₂ → CaCO₃↓ + 2NaOH', cond: ['生成沉淀'], reason: '生成 CaCO₃ 白色沉淀，反应能发生' },
  { id: 'c4', name: 'NaCl + KNO₃', line1: 'NaCl +', line2: 'KNO₃', can: false, products: '—', eq: '不反应', cond: [], reason: '无沉淀、气体或水生成，不能反应' },
  { id: 'c5', name: 'NaCl + AgNO₃', line1: 'NaCl +', line2: 'AgNO₃', can: true, products: 'AgCl↓ + NaNO₃', eq: 'NaCl + AgNO₃ → AgCl↓ + NaNO₃', cond: ['生成沉淀'], reason: '生成 AgCl 白色沉淀，反应能发生' },
  { id: 'c6', name: 'BaSO₄ + 盐酸', line1: 'BaSO₄ +', line2: 'HCl', can: false, products: '—', eq: '不反应', cond: [], reason: 'BaSO₄ 难溶于水也不溶于酸，不反应' },
  { id: 'c7', name: 'Cu(OH)₂ + 硫酸', line1: 'Cu(OH)₂ +', line2: 'H₂SO₄', can: true, products: 'CuSO₄ + H₂O', eq: 'Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O', cond: ['生成水'], reason: 'Cu(OH)₂ 与酸反应生成盐和水', liquid: 'jc-oxygen' }
]

interface SaltResult {
  reacts: boolean
  visible: boolean
  effect: Effect
  eq: string
  phenomenon: string
  note: string
}
const salts = [
  { id: 'nacl', name: '氯化钠', formula: 'NaCl', ph: '中性', short: '调味品、配制生理盐水', use: '食盐的主要成分，配制生理盐水、腌渍食品' },
  { id: 'na2co3', name: '碳酸钠', formula: 'Na₂CO₃', ph: '显碱性', short: '玻璃、造纸、洗涤剂', use: '俗称纯碱、苏打，用于玻璃、造纸、纺织和洗涤剂' },
  { id: 'nahco3', name: '碳酸氢钠', formula: 'NaHCO₃', ph: '显碱性', short: '发酵粉、治胃酸过多', use: '俗称小苏打，用作发酵粉、治疗胃酸过多' },
  { id: 'caco3', name: '碳酸钙', formula: 'CaCO₃', ph: '难溶于水', short: '补钙剂、建筑材料', use: '大理石、石灰石的主要成分，用作补钙剂和建筑材料' }
]
const reagents = [
  { id: 'hcl', name: '稀盐酸', formula: 'HCl', pair: '盐 + 酸' },
  { id: 'caoh2', name: '石灰水', formula: 'Ca(OH)₂', pair: '盐 + 碱' },
  { id: 'naoh', name: 'NaOH 溶液', formula: 'NaOH', pair: '盐 + 碱' },
  { id: 'cacl2', name: 'CaCl₂ 溶液', formula: 'CaCl₂', pair: '盐 + 盐' },
  { id: 'agno3', name: 'AgNO₃ 溶液', formula: 'AgNO₃', pair: '盐 + 盐' }
]
const R: Record<string, SaltResult> = {}
function set(key: string, reacts: boolean, visible: boolean, effect: Effect, eq: string, phenomenon: string, note: string) {
  R[key] = { reacts, visible, effect, eq, phenomenon, note }
}
set('nacl:hcl', false, false, 'none', '不反应', '无明显现象', 'NaCl 与稀盐酸交换成分后无沉淀、气体或水')
set('nacl:caoh2', false, false, 'none', '不反应', '无明显现象', 'NaCl 与石灰水不反应')
set('nacl:naoh', false, false, 'none', '不反应', '无明显现象', 'NaCl 与 NaOH 溶液不反应')
set('nacl:cacl2', false, false, 'none', '不反应', '无明显现象', 'NaCl 与 CaCl₂ 溶液不反应')
set('nacl:agno3', true, true, 'precip', 'NaCl + AgNO₃ → AgCl↓ + NaNO₃', '产生白色沉淀（不溶于稀硝酸）', '可用于检验 Cl⁻；AgCl 不溶于水也不溶于酸')
set('na2co3:hcl', true, true, 'bubble', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑', '产生大量气泡（CO₂）', '碳酸钠与酸反应生成盐、水和 CO₂')
set('na2co3:caoh2', true, true, 'precip', 'Na₂CO₃ + Ca(OH)₂ → CaCO₃↓ + 2NaOH', '产生白色沉淀（CaCO₃）', '可用于检验 CO₃²⁻；工业上用它制取 NaOH')
set('na2co3:naoh', false, false, 'none', '不反应', '无明显现象', 'Na₂CO₃ 与 NaOH 溶液不反应')
set('na2co3:cacl2', true, true, 'precip', 'Na₂CO₃ + CaCl₂ → CaCO₃↓ + 2NaCl', '产生白色沉淀（CaCO₃）', '盐 + 盐 → 两种新盐，有沉淀生成时能反应')
set('na2co3:agno3', true, true, 'precip', 'Na₂CO₃ + 2AgNO₃ → Ag₂CO₃↓ + 2NaNO₃', '产生白色沉淀（Ag₂CO₃）', '生成 Ag₂CO₃ 白色沉淀（初中不作要求）')
set('nahco3:hcl', true, true, 'bubble', 'NaHCO₃ + HCl → NaCl + H₂O + CO₂↑', '剧烈产生大量气泡', '与酸反应生成盐、水和 CO₂；可治胃酸过多')
set('nahco3:caoh2', true, true, 'precip', 'NaHCO₃ + Ca(OH)₂ → CaCO₃↓ + NaOH + H₂O', '产生白色沉淀（CaCO₃）', '石灰水足量时生成 CaCO₃ 白色沉淀')
set('nahco3:naoh', true, false, 'none', 'NaHCO₃ + NaOH → Na₂CO₃ + H₂O', '无明显现象（生成水）', 'NaHCO₃ 与 NaOH 能反应（生成水）')
set('nahco3:cacl2', false, false, 'none', '不反应', '无明显现象', 'NaHCO₃ 与 CaCl₂ 溶液不反应')
set('nahco3:agno3', false, false, 'none', '不反应', '无明显现象', 'NaHCO₃ 与 AgNO₃ 溶液不反应')
set('caco3:hcl', true, true, 'bubble', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑', '固体逐渐溶解，产生大量气泡', '实验室制取 CO₂ 的原理，可用于检验碳酸盐')
set('caco3:caoh2', false, false, 'none', '不反应', '无明显现象', 'CaCO₃ 难溶于水，不与石灰水反应')
set('caco3:naoh', false, false, 'none', '不反应', '无明显现象', 'CaCO₃ 难溶于水，不与 NaOH 溶液反应')
set('caco3:cacl2', false, false, 'none', '不反应', '无明显现象', 'CaCO₃ 难溶于水，不与 CaCl₂ 溶液反应')
set('caco3:agno3', false, false, 'none', '不反应', '无明显现象', 'CaCO₃ 难溶于水，不与 AgNO₃ 溶液反应')

const purifySteps = [
  { name: '溶解', a: '把粗盐加入烧杯，加适量水', b: '用玻璃棒搅拌，加快粗盐溶解', rod: '搅拌，加速粗盐溶解', bottom: '在烧杯中加入适量水，用玻璃棒搅拌，加快粗盐溶解' },
  { name: '过滤', a: '滤纸紧贴漏斗内壁，用水润湿', b: '玻璃棒引流，漏斗下端紧靠烧杯内壁', rod: '引流，防止液体溅出或冲破滤纸', bottom: '过滤：分离不溶性固体与液体，操作遵循“一贴、二低、三靠”' },
  { name: '蒸发', a: '把滤液倒入蒸发皿，用酒精灯加热', b: '玻璃棒不断搅拌，出现较多固体时停止加热', rod: '搅拌，防止局部过热造成液滴飞溅', bottom: '蒸发：当蒸发皿中出现较多固体时停止加热，利用余热蒸干' }
]

const view = ref<View>('double')
const caseId = ref('c1')
const guess = ref<boolean | null>(null)
const saltId = ref('na2co3')
const reagentId = ref('hcl')
const purifyStep = ref(0)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6400
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const c = computed(() => cases.find((x) => x.id === caseId.value)!)
const revealed = computed(() => guess.value !== null)
const correct = computed(() => guess.value === c.value.can)
const salt = computed(() => salts.find((s) => s.id === saltId.value)!)
const reagent = computed(() => reagents.find((r) => r.id === reagentId.value)!)
const result = computed(() => R[`${saltId.value}:${reagentId.value}`])
const phenLines = computed(() => {
  const t = result.value.phenomenon
  if (t.length <= 15) return [t, '']
  return [t.slice(0, 15), t.slice(15)]
})
const noteLines = computed(() => {
  const t = result.value.note
  if (t.length <= 14) return [t, '', '']
  if (t.length <= 28) return [t.slice(0, 14), t.slice(14), '']
  return [t.slice(0, 14), t.slice(14, 28), t.slice(28)]
})
const reasonLines = computed(() => {
  const t = c.value.reason
  if (t.length <= 15) return [t, '']
  return [t.slice(0, 15), t.slice(15)]
})
const activeStep = computed(() => (playing.value && view.value === 'purify' ? Math.min(2, Math.floor(p.value * 3)) : purifyStep.value))
const purifyCur = computed(() => purifySteps[activeStep.value])
const condLabels = ['生成沉淀', '生成气体', '生成水']
const condKeys = ['生成沉淀', '生成气体', '生成水']
const summary = computed(() => {
  if (view.value === 'double') {
    return {
      a: '复分解反应：AB + CD → AD + CB，生成物中有沉淀、气体或水时反应才能发生',
      b: revealed.value
        ? c.value.can
          ? `能反应：${c.value.eq}`
          : `不能反应：${c.value.reason}`
        : '先点击“能反应”或“不能反应”作出判断，再查看生成物与方程式'
    }
  }
  if (view.value === 'props') {
    return {
      a: result.value.reacts ? result.value.eq : `${salt.value.formula} 与 ${reagent.value.name} 不反应`,
      b: `${result.value.phenomenon}。${result.value.note}。`
    }
  }
  return {
    a: '粗盐提纯步骤：溶解 → 过滤 → 蒸发 → 计算产率（精盐质量 / 粗盐质量 × 100%）',
    b: purifyCur.value.bottom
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
  if (view.value === 'purify') progress.value = (purifyStep.value / 3) * 100
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function setView(v: View) {
  view.value = v
  progress.value = 0
}
function pickCase(id: string) {
  caseId.value = id
  guess.value = null
  progress.value = 0
}
function pickSalt(id: string) {
  saltId.value = id
  progress.value = 0
}
function pickReagent(id: string) {
  reagentId.value = id
  progress.value = 0
}
function pickPurify(i: number) {
  playing.value = false
  stopRaf()
  purifyStep.value = i
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'double'
  caseId.value = 'c1'
  guess.value = null
  saltId.value = 'na2co3'
  reagentId.value = 'hcl'
  purifyStep.value = 0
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
      <span class="title">常见的盐：复分解反应与转化</span>
      <span class="sub">判断复分解反应能否发生，点选常见盐与试剂观察沉淀或气泡，演示粗盐提纯的溶解、过滤与蒸发</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.id" type="button" :class="{ on: view === v.id }" @click="setView(v.id)">{{ v.label }}</button>
    </div>
    <div v-if="view === 'double'" class="picks">
      <button v-for="x in cases" :key="x.id" type="button" :class="{ on: caseId === x.id }" @click="pickCase(x.id)">{{ x.name }}</button>
    </div>
    <div v-if="view === 'double'" class="picks">
      <button type="button" class="good" :class="{ on: guess === true }" @click="guess = true">能反应</button>
      <button type="button" class="bad" :class="{ on: guess === false }" @click="guess = false">不能反应</button>
    </div>
    <div v-if="view === 'props'" class="picks">
      <button v-for="s in salts" :key="s.id" type="button" :class="{ on: saltId === s.id }" @click="pickSalt(s.id)">{{ s.name }} {{ s.formula }}</button>
    </div>
    <div v-if="view === 'props'" class="picks">
      <button v-for="r in reagents" :key="r.id" type="button" :class="{ on: reagentId === r.id }" @click="pickReagent(r.id)">{{ r.name }}</button>
    </div>
    <div v-if="view === 'purify'" class="picks">
      <button v-for="(s, i) in purifySteps" :key="s.name" type="button" :class="{ on: activeStep === i }" @click="pickPurify(i)">{{ i + 1 }}. {{ s.name }}</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="复分解反应条件判断、常见盐与酸、碱、盐的反应及粗盐提纯步骤交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">常见的盐：{{ views.find((v) => v.id === view)!.label }}</text>
      <text x="630" y="42" text-anchor="end" :class="view === 'double' ? (revealed ? (correct ? 'jc-good' : 'jc-bad') : 'jc-accent') : view === 'props' ? (result.reacts ? 'jc-good' : 'jc-bad') : 'jc-accent'" font-size="11">{{ view === 'double' ? (revealed ? (correct ? '判断正确' : '判断错误') : '请判断') : view === 'props' ? (result.reacts ? '能反应' : '不反应') : `第 ${activeStep + 1} / 3 步` }}</text>

      <g v-if="view === 'double'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">复分解反应：两种化合物互相交换成分，生成另外两种化合物</text>

        <text x="28" y="118" class="jc-muted" font-size="9.5">所选反应</text>
        <text x="28" y="146" class="jc-title" font-size="13" font-weight="700">{{ c.line1 }}</text>
        <text x="28" y="166" class="jc-title" font-size="13" font-weight="700">{{ c.line2 }}</text>
        <text x="28" y="196" class="jc-muted" font-size="9.5">交换成分</text>
        <text x="28" y="214" class="jc-txt" font-size="9.5">AB + CD →</text>
        <text x="28" y="230" class="jc-txt" font-size="9.5">AD + CB</text>
        <text x="28" y="258" class="jc-muted" font-size="9">生成物有沉淀、</text>
        <text x="28" y="273" class="jc-muted" font-size="9">气体或水才反应</text>

        <rect x="140" y="150" width="130" height="110" rx="10" class="jc-glass" />
        <path d="M146 192 L146 236 Q146 252 164 252 L248 252 Q266 252 266 236 L266 192 Z" :class="revealed && c.can && c.liquid ? c.liquid : 'jc-water'" />
        <line x1="146" y1="192" x2="266" y2="192" class="jc-dash" />
        <g v-if="revealed && c.can && c.cond.includes('生成气体')">
          <circle
            v-for="i in 7"
            :key="i"
            :cx="156 + ((i * 19) % 96)"
            :cy="244 - ((p * 1.7 + i * 0.15) % 1) * 48"
            :r="2 + (i % 3)"
            class="jc-dot-accent"
            :opacity="0.4 + 0.6 * p"
          />
        </g>
        <g v-if="revealed && c.can && c.cond.includes('生成沉淀')">
          <circle
            v-for="i in 8"
            :key="i"
            :cx="156 + (i % 4) * 25 + (i > 3 ? 8 : 0)"
            :cy="198 + p * 44 + (i % 2) * 5"
            r="4.5"
            class="jc-fill-accent"
            :opacity="p > 0.1 ? 1 : 0"
          />
        </g>
        <g v-if="revealed && c.can && c.cond.includes('生成水')">
          <path d="M192 290 Q205 260 218 290 Q205 298 192 290 Z" class="jc-fire" :opacity="0.55 + 0.45 * Math.sin(p * 18)" />
          <text x="205" y="308" text-anchor="middle" class="jc-bad" font-size="9">放热</text>
        </g>
        <text v-if="!revealed" x="205" y="228" text-anchor="middle" class="jc-warn" font-size="22" font-weight="700">?</text>
        <text v-if="revealed && !c.can" x="205" y="228" text-anchor="middle" class="jc-muted" font-size="10">无明显现象</text>

        <g v-for="(lbl, i) in condLabels" :key="lbl">
          <rect x="298" :y="134 + i * 32" width="122" height="26" rx="6" :class="revealed && c.cond.includes(condKeys[i]) ? 'jc-chip on' : 'jc-chip'" />
          <text x="359" :y="151 + i * 32" text-anchor="middle" :class="revealed && c.cond.includes(condKeys[i]) ? 'jc-warn' : 'jc-muted'" font-size="10">{{ lbl }}</text>
        </g>
        <text x="359" y="256" text-anchor="middle" :class="revealed ? (correct ? 'jc-good' : 'jc-bad') : 'jc-muted'" font-size="11" font-weight="700">{{ revealed ? (correct ? '判断正确 ✓' : '判断错误 ✗') : '请先判断' }}</text>
        <text x="359" y="280" text-anchor="middle" class="jc-muted" font-size="9">{{ revealed ? (c.can ? '能发生复分解反应' : '不能发生复分解反应') : '点击上方按钮' }}</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">复分解反应条件</text>
        <text x="460" y="116" class="jc-title" font-size="10">所选反应</text>
        <text x="460" y="133" class="jc-txt" font-size="9.5">{{ c.name }}</text>
        <text x="460" y="155" class="jc-title" font-size="10">你的判断</text>
        <text x="460" y="173" :class="revealed ? (correct ? 'jc-good' : 'jc-bad') : 'jc-muted'" font-size="11" font-weight="700">{{ revealed ? (correct ? '回答正确' : '回答错误') : '尚未判断' }}</text>
        <text x="460" y="196" class="jc-title" font-size="10">生成物</text>
        <text x="460" y="213" :class="revealed && c.can ? 'jc-warn' : 'jc-muted'" font-size="9.5">{{ revealed ? c.products : '判断后显示' }}</text>
        <text x="460" y="235" class="jc-title" font-size="10">化学方程式</text>
        <text x="460" y="252" :class="revealed ? (c.can ? 'jc-warn' : 'jc-bad') : 'jc-muted'" font-size="8.4" font-weight="700">{{ revealed ? c.eq : '判断后显示' }}</text>
        <rect x="458" y="266" width="176" height="50" rx="8" class="jc-callout" />
        <text x="468" y="282" class="jc-accent" font-size="9">原因</text>
        <text x="468" y="296" class="jc-muted" font-size="8.4">{{ revealed ? reasonLines[0] : '生成沉淀、气体或水才反应' }}</text>
        <text x="468" y="309" class="jc-muted" font-size="8.4">{{ revealed ? reasonLines[1] : '' }}</text>
      </g>

      <g v-else-if="view === 'props'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">常见盐与酸、碱、盐溶液混合：观察沉淀、气泡或无明显现象</text>

        <text x="28" y="120" class="jc-muted" font-size="9.5">所选盐</text>
        <text x="28" y="142" class="jc-title" font-size="13" font-weight="700">{{ salt.name }}</text>
        <text x="28" y="160" class="jc-accent" font-size="10.5">{{ salt.formula }}</text>
        <text x="28" y="182" class="jc-txt" font-size="9.5">类别：盐</text>
        <text x="28" y="200" class="jc-muted" font-size="9">水溶液：</text>
        <text x="28" y="216" class="jc-warn" font-size="9.5">{{ salt.ph }}</text>
        <text x="28" y="240" class="jc-muted" font-size="9">试剂：</text>
        <text x="28" y="256" class="jc-accent" font-size="9.5">{{ reagent.formula }}</text>

        <rect x="132" y="156" width="128" height="114" rx="12" class="jc-glass" />
        <path d="M138 206 L138 246 Q138 262 158 262 L234 262 Q254 262 254 246 L254 206 Z" class="jc-water" />
        <line x1="138" y1="206" x2="254" y2="206" class="jc-dash" />
        <text x="196" y="146" text-anchor="middle" class="jc-title" font-size="9.5">{{ salt.formula }} + {{ reagent.formula }}</text>
        <g v-if="result.effect === 'bubble'">
          <circle
            v-for="i in 7"
            :key="i"
            :cx="146 + ((i * 17) % 96)"
            :cy="250 - ((p * 1.7 + i * 0.14) % 1) * 48"
            :r="2 + (i % 3)"
            class="jc-dot-accent"
            :opacity="0.4 + 0.6 * p"
          />
        </g>
        <g v-if="result.effect === 'precip'">
          <circle
            v-for="i in 8"
            :key="i"
            :cx="146 + (i % 4) * 26 + (i > 3 ? 8 : 0)"
            :cy="212 + p * 40 + (i % 2) * 5"
            r="4.5"
            class="jc-fill-accent"
            :opacity="p > 0.1 ? 1 : 0"
          />
        </g>
        <text v-if="!result.visible" x="196" y="236" text-anchor="middle" class="jc-muted" font-size="10">无明显现象</text>

        <text x="362" y="124" text-anchor="middle" :class="result.reacts ? 'jc-good' : 'jc-bad'" font-size="15" font-weight="700">{{ result.reacts ? '能反应' : '不反应' }}</text>
        <text x="298" y="152" class="jc-title" font-size="10">现象</text>
        <text x="298" y="170" class="jc-txt" font-size="9.5">{{ phenLines[0] }}</text>
        <text x="298" y="186" class="jc-txt" font-size="9.5">{{ phenLines[1] }}</text>
        <text x="298" y="212" class="jc-title" font-size="10">反应类别</text>
        <text x="298" y="230" class="jc-warn" font-size="10">{{ reagent.pair }}</text>
        <text x="298" y="256" class="jc-muted" font-size="9">{{ result.reacts ? (result.visible ? '播放查看现象' : '能反应但无明显现象') : '交换成分后无沉淀、' }}</text>
        <text x="298" y="272" class="jc-muted" font-size="9">{{ result.reacts ? '复分解反应' : '气体或水生成' }}</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">{{ salt.name }} {{ salt.formula }}</text>
        <text x="460" y="116" class="jc-title" font-size="10">加入试剂</text>
        <text x="460" y="133" class="jc-txt" font-size="9.5">{{ reagent.name }} {{ reagent.formula }}</text>
        <text x="460" y="156" class="jc-title" font-size="10">现象</text>
        <text x="460" y="173" class="jc-txt" font-size="9.5">{{ phenLines[0] }}</text>
        <text x="460" y="189" class="jc-txt" font-size="9.5">{{ phenLines[1] }}</text>
        <text x="460" y="212" class="jc-title" font-size="10">化学方程式</text>
        <text x="460" y="230" :class="result.reacts ? 'jc-warn' : 'jc-bad'" font-size="8.2" font-weight="700">{{ result.eq }}</text>
        <text x="460" y="252" class="jc-title" font-size="10">结论</text>
        <text x="460" y="268" class="jc-muted" font-size="9">{{ noteLines[0] }}</text>
        <text x="460" y="283" class="jc-muted" font-size="9">{{ noteLines[1] }}</text>
        <text x="460" y="298" class="jc-muted" font-size="9">{{ noteLines[2] }}</text>
        <text x="460" y="312" class="jc-accent" font-size="8.5">用途：{{ salt.short }}</text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">粗盐提纯：除去粗盐中难溶性杂质（泥沙），得到精盐</text>

        <g v-for="(s, i) in purifySteps" :key="s.name">
          <rect :x="36 + i * 130" y="100" width="116" height="30" rx="8" :class="activeStep === i ? 'jc-chip on' : 'jc-chip'" />
          <text :x="94 + i * 130" y="119" text-anchor="middle" :class="activeStep === i ? 'jc-title' : 'jc-muted'" font-size="10.5" font-weight="700">{{ i + 1 }}. {{ s.name }}</text>
          <text v-if="i < 2" :x="160 + i * 130" y="119" text-anchor="middle" class="jc-muted" font-size="12">→</text>
        </g>

        <g v-if="activeStep === 0">
          <rect x="140" y="160" width="140" height="108" rx="10" class="jc-glass" />
          <rect x="146" y="198" width="128" height="64" rx="6" class="jc-water" />
          <circle v-for="i in 6" :key="i" :cx="162 + ((i * 23) % 96)" :cy="252 - ((i * 13) % 14)" r="3.2" class="jc-dot-warn" />
          <line x1="210" y1="132" x2="210" y2="242" class="jc-line-accent" :transform="`rotate(${Math.sin(p * Math.PI * 2) * 14} 210 244)`" />
          <circle cx="210" cy="132" r="4.5" class="jc-dot-accent" />
          <text x="300" y="176" class="jc-title" font-size="10">粗盐</text>
          <text x="300" y="194" class="jc-muted" font-size="9">含泥沙等</text>
          <text x="300" y="210" class="jc-muted" font-size="9">难溶性杂质</text>
          <text x="300" y="232" class="jc-warn" font-size="9.5">玻璃棒搅拌</text>
          <text x="300" y="248" class="jc-warn" font-size="9.5">加速溶解</text>
          <text x="28" y="300" class="jc-muted" font-size="10">在烧杯中加入适量水，用玻璃棒搅拌，加快粗盐溶解。</text>
        </g>
        <g v-else-if="activeStep === 1">
          <line x1="152" y1="128" x2="206" y2="168" class="jc-line-accent" />
          <circle cx="152" cy="128" r="4.5" class="jc-dot-accent" />
          <polygon points="176,138 266,138 221,196" class="jc-glass" />
          <polygon points="184,144 258,144 221,190" class="jc-chip" />
          <rect x="166" y="214" width="110" height="70" rx="6" class="jc-glass" />
          <rect x="170" y="252" width="102" height="26" rx="4" class="jc-water" :opacity="0.35 + 0.65 * p" />
          <circle v-for="i in 4" :key="i" :cx="221" :cy="200 + ((p + i * 0.25) % 1) * 48" r="2.8" class="jc-dot-accent" />
          <text x="292" y="152" class="jc-warn" font-size="9.5">一贴二低三靠</text>
          <text x="292" y="170" class="jc-muted" font-size="9">滤纸紧贴漏斗</text>
          <text x="292" y="186" class="jc-muted" font-size="9">玻璃棒引流</text>
          <text x="292" y="202" class="jc-muted" font-size="9">漏斗下端靠杯壁</text>
          <text x="292" y="224" class="jc-title" font-size="9.5">滤液澄清</text>
          <text x="292" y="240" class="jc-muted" font-size="9">泥沙留在滤纸上</text>
          <text x="28" y="300" class="jc-muted" font-size="10">过滤：分离不溶性固体与液体，玻璃棒起引流作用。</text>
        </g>
        <g v-else>
          <ellipse cx="210" cy="218" rx="80" ry="20" class="jc-glass" />
          <ellipse cx="210" cy="220" rx="64" ry="12" class="jc-water" />
          <ellipse cx="210" cy="222" rx="36" ry="7" class="jc-fill-warn" :opacity="Math.min(1, p * 1.3)" />
          <path d="M196 276 Q210 244 224 276 Q210 286 196 276 Z" class="jc-fire" :opacity="0.55 + 0.45 * Math.sin(p * 18)" />
          <text x="210" y="298" text-anchor="middle" class="jc-bad" font-size="9">酒精灯加热</text>
          <circle v-for="i in 5" :key="i" :cx="182 + i * 14" :cy="198 - ((p + i * 0.2) % 1) * 44" r="2.6" class="jc-dot-accent" :opacity="0.25 + 0.6 * (1 - ((p + i * 0.2) % 1))" />
          <text x="300" y="168" class="jc-title" font-size="9.5">蒸发皿</text>
          <text x="300" y="186" class="jc-muted" font-size="9">出现较多固体</text>
          <text x="300" y="202" class="jc-muted" font-size="9">时停止加热</text>
          <text x="300" y="222" class="jc-warn" font-size="9.5">利用余热蒸干</text>
          <text x="28" y="316" class="jc-muted" font-size="10">蒸发：玻璃棒不断搅拌，防止液体局部过热造成液滴飞溅。</text>
        </g>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">粗盐提纯：{{ purifyCur.name }}</text>
        <text x="460" y="116" class="jc-title" font-size="10">操作要点</text>
        <text x="460" y="132" class="jc-muted" font-size="8.8">{{ purifyCur.a }}</text>
        <text x="460" y="147" class="jc-muted" font-size="8.8">{{ purifyCur.b }}</text>
        <text x="460" y="168" class="jc-title" font-size="10">玻璃棒的作用</text>
        <text x="460" y="184" class="jc-txt" font-size="9">{{ purifyCur.rod }}</text>
        <text x="460" y="206" class="jc-title" font-size="10">产率计算</text>
        <text x="460" y="222" class="jc-warn" font-size="8.8" font-weight="700">产率 = 精盐质量 / 粗盐质量 × 100%</text>
        <rect x="458" y="232" width="176" height="80" rx="8" class="jc-callout" />
        <text x="468" y="248" class="jc-accent" font-size="9">过滤“一贴、二低、三靠”</text>
        <text x="468" y="262" class="jc-muted" font-size="8.2">一贴：滤纸紧贴漏斗内壁</text>
        <text x="468" y="276" class="jc-muted" font-size="8.2">二低：滤纸边缘低于漏斗口，液面低于滤纸边缘</text>
        <text x="468" y="290" class="jc-muted" font-size="8.2">三靠：烧杯靠玻璃棒，玻璃棒靠三层滤纸，</text>
        <text x="468" y="303" class="jc-muted" font-size="8.2">漏斗下端管口靠烧杯内壁</text>
      </g>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">{{ summary.a }}</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">{{ summary.b }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ views.find((v) => v.id === view)!.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="view === 'double' ? (revealed ? (correct ? 'ok' : 'bad') : 'warn') : view === 'props' ? (result.reacts ? 'ok' : 'warn') : 'ok'">
      <b>要点：</b>
      <span v-if="view === 'double'">复分解反应发生的条件：生成物中有沉淀、气体或水生成。{{ c.name }}：{{ c.reason }}。</span>
      <span v-else-if="view === 'props'">{{ salt.name }}（{{ salt.formula }}）与{{ reagent.name }}：{{ result.reacts ? '能反应，' : '不反应，' }}{{ result.phenomenon }}。{{ result.note }}。{{ salt.name }}的用途：{{ salt.use }}。</span>
      <span v-else>粗盐提纯：溶解 → 过滤 → 蒸发 → 计算产率。{{ purifyCur.bottom }}。精盐产率 = 精盐质量 / 粗盐质量 × 100%，若蒸发时有液滴飞溅或精盐转移不彻底，产率会偏低。</span>
    </div>
    <div class="note">
      盐：由金属离子（或铵根离子）和酸根离子构成的化合物，如 NaCl、Na₂CO₃、NaHCO₃、CaCO₃。注意：Na₂CO₃ 俗称纯碱，其水溶液显碱性，但它由 Na⁺ 和 CO₃²⁻ 构成，属于盐而不是碱。复分解反应：两种化合物互相交换成分，生成另外两种化合物的反应，发生的条件是生成物中有沉淀、气体或水生成。常见沉淀：AgCl、BaSO₄（不溶于酸）、CaCO₃、BaCO₃、Cu(OH)₂（蓝色）、Fe(OH)₃（红褐色）、Mg(OH)₂。粗盐提纯中玻璃棒的作用：溶解时搅拌加速溶解；过滤时引流；蒸发时搅拌防止液滴飞溅。
    </div>
  </div>
</template>
