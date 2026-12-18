<script setup lang="ts">
import { computed, ref } from 'vue'

const n = ref(6)
const m = ref(1)
const chains = computed(() => Math.min(m.value, n.value))
const peptideBonds = computed(() => n.value - chains.value)
const waterLost = computed(() => peptideBonds.value)
const mass = computed(() => 128 * n.value - 18 * waterLost.value)

const released = ref(false)
const denatured = ref(false)

const beads = computed(() => {
  const count = n.value
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1)
    const x = 50 + t * 500
    const y = denatured.value
      ? 110 + (i % 2 === 0 ? -28 : 28) + (i % 3) * 8
      : 120 - Math.sin(t * Math.PI * 2.2) * 46
    return { x, y, color: i % 2 === 0 ? '#60a5fa' : '#f472b6', label: i + 1 }
  })
})
const path = computed(() => beads.value.map((b, i) => `${i === 0 ? 'M' : 'L'} ${b.x} ${b.y}`).join(' '))

function clampChains() {
  if (m.value > n.value) m.value = n.value
}
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">蛋白质的结构与脱水缩合</span>
      <span class="sub">拖动滑块计算肽键与相对分子质量</span>
    </div>

    <div class="controls">
      <label>
        氨基酸数 n = <b>{{ n }}</b>
        <input v-model.number="n" type="range" min="2" max="10" step="1" @input="clampChains" />
      </label>
      <label>
        肽链数 m = <b>{{ chains }}</b>
        <input v-model.number="m" type="range" min="1" :max="Math.min(3, n)" step="1" />
      </label>
    </div>

    <svg viewBox="0 0 600 190" role="img" aria-label="多肽链示意图">
      <path :d="path" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" />
      <g v-for="b in beads" :key="b.label">
        <circle :cx="b.x" :cy="b.y" r="17" :fill="b.color" stroke="#e2e8f0" stroke-width="1.5" />
        <text :x="b.x" :y="b.y + 4" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">{{ b.label }}</text>
      </g>
      <text x="300" y="182" text-anchor="middle" font-size="11" fill="#94a3b8">
        {{ denatured ? '变性：空间结构被破坏，肽键一般不断裂' : '多肽链盘曲、折叠形成特定空间结构' }}
      </text>
    </svg>

    <div class="formula-row">
      <div class="box">
        <span class="k">肽键数 = 脱去水分子数</span>
        <b>{{ peptideBonds }}</b>
        <small>n − m = {{ n }} − {{ chains }}</small>
      </div>
      <div class="box">
        <span class="k">相对分子质量（氨基酸平均 128）</span>
        <b>{{ mass }}</b>
        <small>128 × n − 18 × (n − m)</small>
      </div>
      <div class="box action-box">
        <span class="k">演示</span>
        <div class="btn-row">
          <button class="chip" :class="{ on: released }" @click="released = !released">
            {{ released ? '已脱去 H₂O' : '演示脱水缩合' }}
          </button>
          <button class="chip" :class="{ on: denatured }" @click="denatured = !denatured">
            {{ denatured ? '已变性' : '高温变性' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="released" class="condense box">
      <div class="aa">
        <span>氨基酸 1</span>
        <b>—CO—NH—</b>
        <span>氨基酸 2</span>
      </div>
      <div class="water">脱去 1 分子 H₂O，形成 1 个肽键</div>
    </div>

    <div class="factors">
      <div class="box">
        <b>结构多样性的原因</b>
        <ul>
          <li>氨基酸种类不同</li>
          <li>氨基酸数目不同</li>
          <li>氨基酸排列顺序千变万化</li>
          <li>肽链盘曲折叠方式及空间结构不同</li>
        </ul>
      </div>
      <div class="box">
        <b>变性 vs 盐析</b>
        <p><b>变性：</b>高温、强酸强碱、重金属盐等使空间结构破坏，生物活性丧失，肽键一般不断裂。</p>
        <p><b>盐析：</b>加入硫酸铵等使蛋白质析出，可逆，不破坏空间结构。</p>
      </div>
    </div>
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
  margin-bottom: 8px;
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
.controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 8px;
}
.controls label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: #fbbf24;
  font-family: Consolas, monospace;
}
.controls input {
  accent-color: #3b82f6;
}
svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.formula-row {
  display: grid;
  grid-template-columns: 1fr 1.25fr 1.1fr;
  gap: 8px;
  margin-top: 10px;
}
.box {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.k {
  font-size: 11px;
  color: #94a3b8;
}
.box b {
  font-size: 18px;
  color: #7dd3fc;
  font-family: Consolas, monospace;
}
.box small {
  font-size: 10.5px;
  color: #64748b;
}
.action-box .btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.condense {
  margin-top: 10px;
  flex-direction: row !important;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.aa {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #cbd5e1;
}
.aa b {
  color: #fbbf24;
  font-size: 14px;
}
.water {
  font-size: 12px;
  color: #86efac;
}
.factors {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 10px;
}
.factors b {
  color: #93c5fd;
  font-size: 12.5px;
}
.factors ul {
  margin: 6px 0 0;
  padding-left: 18px;
  color: #cbd5e1;
  font-size: 12px;
  line-height: 1.75;
}
.factors p {
  margin: 6px 0 0;
  color: #cbd5e1;
  font-size: 12px;
  line-height: 1.7;
}
.factors p b {
  color: #fbbf24;
}
@media (max-width: 720px) {
  .formula-row,
  .factors {
    grid-template-columns: 1fr;
  }
}
</style>
