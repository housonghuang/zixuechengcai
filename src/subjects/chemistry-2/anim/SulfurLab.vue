<script setup lang="ts">
import { computed, ref } from 'vue'

const tabs = [
  { key: 'so2', label: 'SO₂ 的性质' },
  { key: 'cu', label: 'Cu 与浓硫酸' },
  { key: 'so4', label: 'SO₄²⁻ 检验' }
]
const activeTab = ref('so2')

type Case = { label: string; color: string; bubble?: boolean; gas?: string; result: string; detail: string; formula?: string }
const so2Cases: Case[] = [
  { label: '品红溶液', color: '#f472b6', result: '品红褪色，加热后恢复红色', detail: 'SO₂ 与品红化合生成不稳定的无色物质，体现漂白性；加热后该物质分解，红色恢复。', formula: 'SO₂ + 品红（有色）→ 不稳定无色物质' },
  { label: '溴水', color: '#f97316', result: '溴水褪色，溶液变无色', detail: 'SO₂ 被 Br₂ 氧化为 SO₄²⁻，Br₂ 被还原为 Br⁻，体现 SO₂ 的还原性。', formula: 'SO₂ + Br₂ + 2H₂O = H₂SO₄ + 2HBr' },
  { label: '酸性 KMnO₄ 溶液', color: '#a855f7', result: '紫红色褪去', detail: 'MnO₄⁻ 被 SO₂ 还原为 Mn²⁺，说明 SO₂ 具有还原性。' },
  { label: 'H₂S 溶液', color: '#facc15', result: '析出淡黄色浑浊（硫）', detail: 'SO₂ 中 +4 价硫与 H₂S 中 -2 价硫发生归中反应生成 0 价硫，SO₂ 作氧化剂。', formula: 'SO₂ + 2H₂S = 3S↓ + 2H₂O' },
  { label: '澄清石灰水', color: '#94a3b8', result: '先变浑浊，过量后变澄清', detail: 'SO₂ 是酸性氧化物，与 Ca(OH)₂ 生成 CaSO₃ 沉淀；SO₂ 过量时生成可溶的 Ca(HSO₃)₂。' }
]
const so2Idx = ref(0)
const so2Active = computed(() => so2Cases[so2Idx.value])

const heated = ref(false)
const showGas = ref(false)
const so4Step = ref(0)
const so4Steps = [
  { label: '① 取待测液', text: '取少量待测液于试管中', state: '初始溶液' },
  { label: '② 加足量稀盐酸', text: '排除 CO₃²⁻、SO₃²⁻、Ag⁺ 等干扰', state: '无明显现象' },
  { label: '③ 滴加 BaCl₂ 溶液', text: 'Ba²⁺ + SO₄²⁻ = BaSO₄↓', state: '产生白色沉淀 → 含 SO₄²⁻' }
]

function resetTab() {
  heated.value = false
  showGas.value = false
}
</script>

<template>
  <div class="player lesson-coach lab2 sulfur-lab">
    <div class="head">
      <span class="title">硫及其化合物 · 实验探究</span>
      <span class="sub">选择试剂 / 操作，观察现象并理解原理</span>
    </div>
    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" type="button" :class="{ on: t.key === activeTab }" @click="activeTab = t.key; resetTab()">
        {{ t.label }}
      </button>
    </div>

    <template v-if="activeTab === 'so2'">
      <div class="picks opts">
        <button v-for="(c, i) in so2Cases" :key="c.label" type="button" :class="{ on: i === so2Idx }" @click="so2Idx = i">
          {{ c.label }}
        </button>
      </div>
      <div class="stage">
        <svg viewBox="0 0 480 210" role="img" aria-label="SO₂ 通入溶液实验">
          <rect x="0" y="0" width="480" height="210" rx="14" class="lab-bg" />
          <rect x="34" y="34" width="78" height="34" rx="8" class="lab-panel" />
          <text x="73" y="56" text-anchor="middle" class="lab-text" font-size="12">SO₂ 气体</text>
          <path d="M112 56 H188 V78 H242" fill="none" class="lab-line" stroke-width="3" />
          <polygon points="238,72 250,78 238,84" class="lab-arrow-head" />
          <text x="160" y="44" text-anchor="middle" class="lab-muted" font-size="11">{{ activeTab === 'so2' ? '通入' : '' }}</text>
          <rect x="208" y="78" width="92" height="112" rx="12" fill="none" class="lab-tube" stroke-width="3" />
          <rect x="214" y="94" width="80" height="90" rx="8" :fill="so2Active.color" opacity="0.72" />
          <circle v-for="i in 7" :key="i" cx="224 + (i % 4) * 16" :cy="110 + Math.floor(i / 4) * 26" r="3.5" class="lab-bubble" />
          <text x="254" y="128" text-anchor="middle" class="lab-tube-label" font-size="12">{{ so2Active.label }}</text>
          <text x="330" y="96" class="lab-text" font-size="13" font-weight="700">{{ so2Active.result }}</text>
          <foreignObject x="326" y="106" width="140" height="90">
            <div xmlns="http://www.w3.org/1999/xhtml" class="lab-note">{{ so2Active.detail }}</div>
          </foreignObject>
        </svg>
      </div>
      <div v-if="so2Active.formula" class="formula">{{ so2Active.formula }}</div>
      <div class="row">
        <b>结论</b>
        <span>{{ so2Active.result }}。{{ so2Active.detail }}</span>
      </div>
    </template>

    <template v-else-if="activeTab === 'cu'">
      <div class="picks">
        <button type="button" :class="{ on: !heated }" @click="heated = false; showGas = false">常温（未加热）</button>
        <button type="button" :class="{ on: heated }" @click="heated = true">加热反应</button>
        <button type="button" :disabled="!heated" :class="{ on: showGas }" @click="showGas = true">检验生成气体</button>
      </div>
      <div class="stage">
        <svg viewBox="0 0 480 210" role="img" aria-label="铜与浓硫酸共热实验">
          <rect x="0" y="0" width="480" height="210" rx="14" class="lab-bg" />
          <rect x="96" y="58" width="112" height="122" rx="12" fill="none" class="lab-tube" stroke-width="3" />
          <rect x="102" y="86" width="100" height="88" rx="8" :fill="heated ? '#3b82f6' : '#475569'" opacity="0.55" />
          <rect x="126" y="126" width="50" height="20" rx="5" :fill="heated ? '#b45309' : '#7c2d12'" />
          <text x="151" y="141" text-anchor="middle" class="lab-tube-label" font-size="11">Cu</text>
          <g v-if="heated">
            <circle v-for="i in 6" :key="i" cx="112 + (i % 3) * 26" :cy="98 + Math.floor(i / 3) * 24" r="3.5" class="lab-bubble" />
          </g>
          <text x="152" y="46" text-anchor="middle" class="lab-text" font-size="12">{{ heated ? '浓硫酸 + Cu，Δ' : '浓硫酸 + Cu，常温' }}</text>
          <path v-if="heated" d="M130 58 V34 H300 V70" fill="none" class="lab-line" stroke-width="3" />
          <polygon v-if="heated" points="294,67 306,73 294,79" class="lab-arrow-head" />
          <rect v-if="heated" x="280" y="70" width="88" height="112" rx="12" fill="none" class="lab-tube" stroke-width="3" />
          <rect v-if="heated" x="286" y="86" width="76" height="90" rx="8" :fill="showGas ? '#e2e8f0' : '#f472b6'" opacity="0.72" />
          <text v-if="heated" x="324" y="126" text-anchor="middle" class="lab-tube-label" font-size="11">{{ showGas ? '褪色' : '品红' }}</text>
          <text x="390" y="90" class="lab-text" font-size="12">{{ !heated ? '不反应' : showGas ? 'SO₂ 使品红褪色' : '产生刺激性气味气体' }}</text>
        </svg>
      </div>
      <div class="formula">Cu + 2H₂SO₄(浓) =Δ= CuSO₄ + SO₂↑ + 2H₂O</div>
      <div class="row">
        <b>要点</b>
        <span>常温下 Cu 与浓硫酸不反应；加热后溶液变蓝、产生 SO₂，浓硫酸既表现氧化性又表现酸性。反应后不能直接向剩余液中加水，应将反应液缓慢倒入水中。</span>
      </div>
    </template>

    <template v-else>
      <div class="picks">
        <button v-for="(s, i) in so4Steps" :key="s.label" type="button" :class="{ on: so4Step === i }" @click="so4Step = i">
          {{ s.label }}
        </button>
      </div>
      <div class="stage">
        <svg viewBox="0 0 480 210" role="img" aria-label="硫酸根离子检验">
          <rect x="0" y="0" width="480" height="210" rx="14" class="lab-bg" />
          <rect x="180" y="56" width="104" height="126" rx="12" fill="none" class="lab-tube" stroke-width="3" />
          <rect x="186" y="80" width="92" height="96" rx="8" :fill="so4Step === 2 ? '#e2e8f0' : '#93c5fd'" opacity="0.55" />
          <g v-if="so4Step === 2">
            <circle v-for="i in 9" :key="i" cx="200 + (i % 5) * 16" :cy="156 + Math.floor(i / 5) * 12" r="4" class="lab-white-dot" />
          </g>
          <text x="232" y="42" text-anchor="middle" class="lab-text" font-size="13" font-weight="700">{{ so4Steps[so4Step].label }}</text>
          <text x="232" y="196" text-anchor="middle" class="lab-muted" font-size="12">{{ so4Steps[so4Step].state }}</text>
          <foreignObject x="304" y="62" width="160" height="120">
            <div xmlns="http://www.w3.org/1999/xhtml" class="lab-note">{{ so4Steps[so4Step].text }}</div>
          </foreignObject>
        </svg>
      </div>
      <div class="formula">Ba²⁺ + SO₄²⁻ = BaSO₄↓（白色）</div>
      <div class="row">
        <b>要点</b>
        <span>必须先用足量稀盐酸酸化排除 CO₃²⁻、SO₃²⁻、Ag⁺ 等干扰，不能用稀硝酸（会把 SO₃²⁻ 氧化为 SO₄²⁻）。</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button:disabled { opacity: 0.45; cursor: not-allowed; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 10px; }
.stage svg { display: block; width: 100%; height: auto; }
.lab-bg { fill: #0b1220; }
.lab-panel { fill: #0f172a; stroke: #334155; }
.lab-text { fill: #e2e8f0; }
.lab-muted { fill: #94a3b8; }
.lab-line { stroke: #60a5fa; }
.lab-arrow-head { fill: #60a5fa; }
.lab-tube { stroke: #94a3b8; fill: rgba(15, 23, 42, 0.55); }
.lab-tube-label { fill: #f8fafc; font-weight: 700; }
.lab-bubble { fill: #ffffff; opacity: 0.75; }
.lab-white-dot { fill: #ffffff; }
.lab-note { color: #cbd5e1; font-size: 12px; line-height: 1.6; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; line-height: 1.65; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.7; }
.row b { color: #93c5fd; flex-shrink: 0; }
</style>
