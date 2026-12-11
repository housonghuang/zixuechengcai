<script setup lang="ts">
import { computed, ref } from 'vue'

const selected = ref('')

const EDGES: Record<string, string> = {
  e1: `Fe ⇌ Fe²⁺（化合价 0 ⇌ +2）

【Fe → Fe²⁺｜被氧化】弱氧化剂：H⁺、Cu²⁺、S、I₂
Fe + 2HCl = FeCl₂ + H₂↑
Fe + CuSO₄ = FeSO₄ + Cu

【Fe²⁺ → Fe｜被还原】活泼金属置换：Zn、Al、Mg
FeCl₂ + Zn = ZnCl₂ + Fe`,
  e2: `Fe ⇌ Fe³⁺（化合价 0 ⇌ +3）

【Fe → Fe³⁺｜被氧化】强氧化剂：Cl₂、Br₂、稀 HNO₃、O₂
2Fe + 3Cl₂ = 2FeCl₃
Fe + 4HNO₃(稀，酸过量) = Fe(NO₃)₃ + NO↑ + 2H₂O

【Fe³⁺ → Fe｜被还原】高温还原：CO、Al、H₂、C
Fe₂O₃ + 3CO = 2Fe + 3CO₂
2Al + Fe₂O₃ = 2Fe + Al₂O₃（铝热反应）`,
  e3: `Fe²⁺ ⇌ Fe³⁺（化合价 +2 ⇌ +3）

【Fe²⁺ → Fe³⁺｜被氧化】氧化剂：Cl₂、O₂、H₂O₂、酸性 KMnO₄、稀 HNO₃
2FeCl₂ + Cl₂ = 2FeCl₃
4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃

【Fe³⁺ → Fe²⁺｜被还原】还原剂：Fe、Cu、I⁻、S²⁻、SO₂
2FeCl₃ + Fe = 3FeCl₂
2FeCl₃ + Cu = 2FeCl₂ + CuCl₂
2FeCl₃ + 2KI = 2FeCl₂ + I₂ + 2KCl`
}

const info = computed(() => (selected.value ? EDGES[selected.value] : '点击线条，查看两个方向的完整反应。'))

function pick(key: string) {
  selected.value = key
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">铁三角</span>
      <span class="sub">横着走 = 酸碱盐　|　竖着走 = 氧化还原</span>
    </div>

    <svg viewBox="0 0 520 430" role="img" aria-label="铁三角转化">
      <defs>
        <marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#2563eb" />
        </marker>
        <marker id="a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#d97706" />
        </marker>
        <marker id="a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#16a34a" />
        </marker>
      </defs>

      <g class="edge" :class="{ active: selected === 'e1' }" @click="pick('e1')">
        <path class="flow" d="M238,124 L122,301" stroke="#2563eb" marker-end="url(#a1)" />
        <text x="176" y="214">Fe ⇌ Fe²⁺</text>
      </g>
      <g class="edge" :class="{ active: selected === 'e2' }" @click="pick('e2')">
        <path class="flow" d="M282,124 L396,301" stroke="#d97706" marker-end="url(#a2)" />
        <text x="346" y="214">Fe ⇌ Fe³⁺</text>
      </g>
      <g class="edge" :class="{ active: selected === 'e3' }" @click="pick('e3')">
        <path class="flow" d="M142,340 L378,340" stroke="#16a34a" marker-end="url(#a3)" />
        <text x="260" y="338">Fe²⁺ ⇌ Fe³⁺</text>
      </g>

      <g class="node">
        <circle cx="260" cy="90" r="40" fill="#64748b" />
        <text x="260" y="90">Fe</text>
      </g>
      <g class="node">
        <circle cx="100" cy="340" r="40" fill="#16a34a" />
        <text x="100" y="340" font-size="17">Fe²⁺</text>
      </g>
      <g class="node">
        <circle cx="420" cy="340" r="40" fill="#d97706" />
        <text x="420" y="340" font-size="17">Fe³⁺</text>
      </g>
    </svg>

    <div class="info">{{ info }}</div>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  padding: 4px;
}
.node circle {
  stroke: #fff;
  stroke-width: 3;
}
.node text {
  font-size: 19px;
  font-weight: 700;
  fill: #fff;
  text-anchor: middle;
  dominant-baseline: central;
}
.edge path {
  fill: none;
  stroke-width: 6;
  stroke-linecap: round;
  cursor: pointer;
  transition: 0.2s;
}
.edge:hover path,
.edge.active path {
  stroke-width: 9;
  filter: drop-shadow(0 0 7px rgba(59, 130, 246, 0.5));
}
.edge text {
  font-size: 13.5px;
  font-weight: 700;
  fill: #cbd5e1;
  text-anchor: middle;
  paint-order: stroke;
  stroke: #0b1220;
  stroke-width: 4px;
  stroke-linejoin: round;
  pointer-events: none;
}
.flow {
  stroke-dasharray: 11 8;
  animation: flow 1.2s linear infinite;
}
@keyframes flow {
  to {
    stroke-dashoffset: -19;
  }
}
.info {
  margin-top: 12px;
  background: #0b1220;
  border-radius: 12px;
  padding: 14px 16px;
  font-size: 13px;
  line-height: 1.9;
  color: #cbd5e1;
  white-space: pre-wrap;
  min-height: 120px;
}
</style>
