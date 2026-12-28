<script setup lang="ts">
import { computed, ref } from 'vue'

type Species = { id: string; name: string; valence: string; color: string; nature: string; key: string; reactions: string[]; tip: string }
const species: Species[] = [
  { id: 'nh3', name: 'NH₃ / NH₄⁺', valence: '-3', color: '#34d399', nature: '氨与铵盐', key: 'NH₃ 极易溶于水，水溶液显弱碱性；NH₄⁺ 与 OH⁻ 共热放出 NH₃。', reactions: ['N₂ + 3H₂ ⇌ 2NH₃（高温、高压、催化剂）', '4NH₃ + 5O₂ =催化剂/Δ= 4NO + 6H₂O', 'NH₄⁺ + OH⁻ =Δ= NH₃↑ + H₂O'], tip: 'NH₃ 用碱石灰干燥、向下排空气法收集；不能用浓硫酸、无水 CaCl₂ 干燥。' },
  { id: 'n2', name: 'N₂', valence: '0', color: '#60a5fa', nature: '氮气', key: 'N≡N 键很稳定，通常化学性质不活泼，可作保护气。', reactions: ['N₂ + 3H₂ ⇌ 2NH₃（工业合成氨）', 'N₂ + O₂ =放电或高温= 2NO', '3Mg + N₂ =点燃= Mg₃N₂'], tip: '氮的固定是将游离态 N₂ 转化为化合态氮；合成氨、放电固氮、根瘤菌固氮均属于氮的固定。' },
  { id: 'no', name: 'NO', valence: '+2', color: '#f59e0b', nature: '一氧化氮', key: '无色、难溶于水，易被 O₂ 氧化为红棕色 NO₂；只能用排水法收集。', reactions: ['2NO + O₂ = 2NO₂', '4NO + 3O₂ + 2H₂O = 4HNO₃'], tip: 'NO 不能用排空气法收集；NO 与 NO₂ 按 1:1 混合可被 NaOH 溶液完全吸收。' },
  { id: 'no2', name: 'NO₂', valence: '+4', color: '#f97316', nature: '二氧化氮', key: '红棕色、有刺激性气味、有毒；溶于水发生歧化反应生成 HNO₃ 和 NO。', reactions: ['2NO + O₂ = 2NO₂', '3NO₂ + H₂O = 2HNO₃ + NO', '2NO₂ + 2NaOH = NaNO₃ + NaNO₂ + H₂O'], tip: 'NO₂ 不是酸性氧化物；3 体积 NO₂ 与水反应后剩余 1 体积 NO。' },
  { id: 'hno3', name: 'HNO₃ / NO₃⁻', valence: '+5', color: '#a855f7', nature: '硝酸与硝酸盐', key: '硝酸是强酸，具有强氧化性；NO₃⁻ 在酸性条件下表现强氧化性。', reactions: ['Cu + 4HNO₃(浓) = Cu(NO₃)₂ + 2NO₂↑ + 2H₂O', '3Cu + 8HNO₃(稀) = 3Cu(NO₃)₂ + 2NO↑ + 4H₂O', '4HNO₃ =光照/Δ= 4NO₂↑ + O₂↑ + 2H₂O'], tip: 'Fe²⁺、I⁻、SO₃²⁻ 等不能与 H⁺、NO₃⁻ 大量共存；浓硝酸见光易分解，保存在棕色瓶中。' }
]
const activeId = ref('no2')
const active = computed(() => species.find((s) => s.id === activeId.value) ?? species[0])
const xMap: Record<string, number> = { '-3': 70, '0': 160, '+2': 250, '+4': 340, '+5': 430 }

const routes = [
  { label: 'N₂ → NH₃', eq: 'N₂ + 3H₂ ⇌ 2NH₃', note: '氮的固定，工业合成氨' },
  { label: 'NH₃ → NO', eq: '4NH₃ + 5O₂ =催化剂/Δ= 4NO + 6H₂O', note: '氨的催化氧化' },
  { label: 'NO → NO₂', eq: '2NO + O₂ = 2NO₂', note: '无色气体遇空气变红棕色' },
  { label: 'NO₂ → HNO₃', eq: '3NO₂ + H₂O = 2HNO₃ + NO', note: 'NO₂ 歧化，工业制硝酸' },
  { label: 'Cu → NO', eq: '3Cu + 8HNO₃(稀) = 3Cu(NO₃)₂ + 2NO↑ + 4H₂O', note: '稀硝酸表现氧化性和酸性' }
]
const routeIdx = ref(0)
</script>

<template>
  <div class="player lesson-coach lab2 nitrogen-valence">
    <div class="head">
      <span class="title">氮及其化合物 · 价类二维图</span>
      <span class="sub">点击价态节点，查看代表物质与典型反应</span>
    </div>

    <div class="stage">
      <svg viewBox="0 0 500 220" role="img" aria-label="氮元素价类二维图">
        <rect x="0" y="0" width="500" height="220" rx="14" class="lab-bg" />
        <line x1="40" y1="150" x2="470" y2="150" class="lab-axis" stroke-width="2" />
        <text x="474" y="154" class="lab-muted" font-size="11">价态</text>
        <g v-for="s in species" :key="s.id" @click="activeId = s.id" style="cursor: pointer">
          <line :x1="xMap[s.valence]" y1="150" :x2="xMap[s.valence]" y2="118" class="lab-line" stroke-width="2" />
          <circle :cx="xMap[s.valence]" cy="102" r="34" :fill="s.color" :opacity="activeId === s.id ? 1 : 0.62" />
          <circle :cx="xMap[s.valence]" cy="102" r="38" fill="none" :stroke="s.color" stroke-width="2" :opacity="activeId === s.id ? 1 : 0" />
          <text :x="xMap[s.valence]" y="98" text-anchor="middle" class="lab-white" font-size="12" font-weight="700">{{ s.name.split(' / ')[0] }}</text>
          <text :x="xMap[s.valence]" y="114" text-anchor="middle" class="lab-white" font-size="10">{{ s.valence }} 价</text>
          <text :x="xMap[s.valence]" y="172" text-anchor="middle" class="lab-muted" font-size="11">{{ s.nature }}</text>
        </g>
      </svg>
    </div>

    <div class="row">
      <b>{{ active.name }}</b>
      <span>{{ active.key }}</span>
    </div>
    <div class="formula" v-for="(r, i) in active.reactions" :key="i">{{ r }}</div>
    <div class="row">
      <b>易错</b>
      <span>{{ active.tip }}</span>
    </div>

    <div class="analysis-head">典型转化路线</div>
    <div class="picks">
      <button v-for="(r, i) in routes" :key="r.label" type="button" :class="{ on: routeIdx === i }" @click="routeIdx = i">
        {{ r.label }}
      </button>
    </div>
    <div class="formula">{{ routes[routeIdx].eq }}</div>
    <div class="row">
      <b>说明</b>
      <span>{{ routes[routeIdx].note }}</span>
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.stage { background: #0b1220; border: 1px solid #334155; border-radius: 12px; overflow: hidden; margin-top: 10px; }
.stage svg { display: block; width: 100%; height: auto; }
.lab-bg { fill: #0b1220; }
.lab-axis { stroke: #475569; }
.lab-line { stroke: #475569; }
.lab-muted { fill: #94a3b8; }
.lab-white { fill: #ffffff; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; padding: 8px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; font-size: 12.5px; color: #cbd5e1; line-height: 1.7; }
.row b { color: #93c5fd; flex-shrink: 0; }
.formula { margin-top: 8px; font-family: Consolas, 'Courier New', monospace; font-size: 14px; color: #fbbf24; line-height: 1.65; }
.analysis-head { margin-top: 14px; padding-left: 8px; border-left: 3px solid #f59e0b; font-size: 13.5px; font-weight: 700; color: #fbbf24; }
.picks { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
</style>
