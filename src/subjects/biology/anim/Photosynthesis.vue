<script setup lang="ts">
import { computed, ref } from 'vue'

const tab = ref<'process' | 'change' | 'pigment'>('process')

const condition = ref<'normal' | 'dark' | 'no-co2' | 'more-light'>('normal')

const conditionInfo = {
  normal: {
    name: '正常光照和 CO₂ 供应',
    c3: 50,
    c5: 50,
    atp: 50,
    nadph: 50,
    o2: 50,
    sugar: 50,
    text: '光反应与暗反应速率协调，C₃、C₅、ATP、NADPH 等物质保持动态平衡，光合作用持续进行。'
  },
  dark: {
    name: '突然停止光照',
    c3: 72,
    c5: 28,
    atp: 20,
    nadph: 20,
    o2: 20,
    sugar: 35,
    text: '停止光照 → 光反应停止，ATP、NADPH 减少 → C₃ 还原减弱；CO₂ 仍可固定 C₅ 生成 C₃，故 C₃ 增多、C₅ 减少。'
  },
  'no-co2': {
    name: '突然停止 CO₂ 供应',
    c3: 28,
    c5: 72,
    atp: 72,
    nadph: 72,
    o2: 50,
    sugar: 35,
    text: '停止 CO₂ 供应 → CO₂ 固定减弱，C₃ 生成减少；光反应仍在进行，C₃ 继续被还原，故 C₃ 减少、C₅ 增多，ATP、NADPH 暂时积累。'
  },
  'more-light': {
    name: '光照增强（其他条件适宜）',
    c3: 35,
    c5: 62,
    atp: 78,
    nadph: 78,
    o2: 75,
    sugar: 70,
    text: '光照增强 → 光反应增强，ATP、NADPH 增多 → C₃ 还原加快，C₃ 减少、C₅ 增多，光合作用增强。'
  }
} as const

const current = computed(() => conditionInfo[condition.value])
const bars = computed(() => [
  { name: 'C₃', value: current.value.c3, color: '#fbbf24' },
  { name: 'C₅', value: current.value.c5, color: '#38bdf8' },
  { name: 'ATP', value: current.value.atp, color: '#f87171' },
  { name: 'NADPH', value: current.value.nadph, color: '#a78bfa' },
  { name: 'O₂ 释放', value: current.value.o2, color: '#4ade80' },
  { name: '有机物合成', value: current.value.sugar, color: '#fb923c' }
])

const pigments = [
  { name: '胡萝卜素', color: '#f59e0b', band: '橙黄色', absorb: '蓝紫光', top: 1 },
  { name: '叶黄素', color: '#facc15', band: '黄色', absorb: '蓝紫光', top: 2 },
  { name: '叶绿素 a', color: '#22c55e', band: '蓝绿色', absorb: '红光和蓝紫光', top: 3 },
  { name: '叶绿素 b', color: '#84cc16', band: '黄绿色', absorb: '红光和蓝紫光', top: 4 }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">光合作用的过程与影响因素</span>
      <span class="sub">切换主题，理解光反应与暗反应的联系及条件骤变</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'process' }" @click="tab = 'process'">光反应与暗反应</button>
      <button :class="{ on: tab === 'change' }" @click="tab = 'change'">条件骤变分析</button>
      <button :class="{ on: tab === 'pigment' }" @click="tab = 'pigment'">色素提取与分离</button>
    </div>

    <!-- 过程 -->
    <template v-if="tab === 'process'">
      <svg viewBox="0 0 660 290" role="img" aria-label="光合作用过程示意图" class="wide-svg">
        <rect x="10" y="10" width="300" height="270" rx="16" fill="#0e2a3a" stroke="#38bdf8" stroke-width="2" />
        <text x="160" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#7dd3fc">光反应</text>
        <text x="160" y="54" text-anchor="middle" font-size="11" fill="#94a3b8">场所：类囊体薄膜</text>

        <rect x="350" y="10" width="300" height="270" rx="16" fill="#052e16" stroke="#4ade80" stroke-width="2" />
        <text x="500" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#86efac">暗反应（碳反应）</text>
        <text x="500" y="54" text-anchor="middle" font-size="11" fill="#94a3b8">场所：叶绿体基质</text>

        <!-- 光反应内部 -->
        <text x="34" y="92" font-size="12" fill="#fde68a">光能</text>
        <path d="M34 102 h64" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4" />
        <text x="118" y="92" font-size="11" fill="#cbd5e1">2H₂O</text>
        <path d="M162 88 h58" stroke="#38bdf8" stroke-width="2.5" />
        <text x="224" y="92" font-size="11" fill="#cbd5e1">O₂↑ + 4[H]</text>
        <text x="34" y="130" font-size="11" fill="#94a3b8">H₂O 光解：释放 O₂，提供 [H]（NADPH）</text>

        <text x="34" y="166" font-size="11" fill="#cbd5e1">ADP + Pi</text>
        <path d="M112 162 h54" stroke="#f87171" stroke-width="2.5" />
        <text x="170" y="166" font-size="11" fill="#fca5a5">ATP</text>
        <text x="34" y="192" font-size="11" fill="#cbd5e1">NADP⁺</text>
        <path d="M112 188 h54" stroke="#a78bfa" stroke-width="2.5" />
        <text x="170" y="192" font-size="11" fill="#c4b5fd">NADPH</text>
        <text x="34" y="232" font-size="11" fill="#94a3b8">能量变化：光能 → ATP、NADPH 中活跃的化学能</text>

        <!-- 暗反应内部 -->
        <text x="378" y="100" font-size="12" fill="#cbd5e1">CO₂ + C₅</text>
        <path d="M456 96 h44" stroke="#4ade80" stroke-width="2.5" />
        <text x="504" y="100" font-size="12" fill="#86efac">2C₃（CO₂ 固定）</text>

        <text x="378" y="150" font-size="12" fill="#cbd5e1">2C₃</text>
        <path d="M414 146 h44" stroke="#fbbf24" stroke-width="2.5" />
        <text x="466" y="150" font-size="12" fill="#fde68a">(CH₂O) + C₅（C₃ 还原）</text>

        <text x="378" y="204" font-size="11" fill="#94a3b8">需要光反应提供的 ATP 和 NADPH</text>
        <text x="378" y="232" font-size="11" fill="#94a3b8">能量变化：活跃化学能 → 有机物中稳定的化学能</text>

        <!-- 两阶段之间的箭头 -->
        <path d="M312 120 h34" stroke="#f87171" stroke-width="3" />
        <path d="M346 112 l-8 8 8 8" fill="none" stroke="#f87171" stroke-width="2.5" />
        <text x="330" y="106" text-anchor="middle" font-size="10" fill="#fca5a5">ATP</text>
        <text x="330" y="146" text-anchor="middle" font-size="10" fill="#c4b5fd">NADPH</text>
        <path d="M312 158 h34" stroke="#a78bfa" stroke-width="3" />

        <path d="M346 214 h-34" stroke="#38bdf8" stroke-width="3" />
        <path d="M312 206 l8 8 -8 8" fill="none" stroke="#38bdf8" stroke-width="2.5" />
        <text x="330" y="240" text-anchor="middle" font-size="10" fill="#7dd3fc">ADP、Pi、NADP⁺</text>

        <text x="330" y="278" text-anchor="middle" font-size="10.5" fill="#94a3b8">光反应为暗反应提供 ATP 和 NADPH；暗反应为光反应提供 ADP、Pi 和 NADP⁺</text>
      </svg>

      <div class="cards">
        <div class="box">
          <b>总反应式</b>
          <p>6CO₂ + 12H₂O →（光能、叶绿体）C₆H₁₂O₆ + 6O₂ + 6H₂O。释放的 O₂ 全部来自水，有机物中的碳来自 CO₂。</p>
        </div>
        <div class="box">
          <b>同位素标记实验</b>
          <p>鲁宾和卡门用 ¹⁸O 分别标记 H₂O 和 CO₂，证明 O₂ 来自水；卡尔文用 ¹⁴C 标记 CO₂，探明碳的转化途径。</p>
        </div>
        <div class="box">
          <b>恩格尔曼实验</b>
          <p>用水绵和好氧细菌，证明叶绿体是光合作用的场所，并释放 O₂。</p>
        </div>
      </div>
    </template>

    <!-- 条件骤变 -->
    <template v-else-if="tab === 'change'">
      <div class="picks">
        <button :class="{ on: condition === 'normal' }" @click="condition = 'normal'">正常条件</button>
        <button :class="{ on: condition === 'dark' }" @click="condition = 'dark'">突然停止光照</button>
        <button :class="{ on: condition === 'no-co2' }" @click="condition = 'no-co2'">突然停止 CO₂</button>
        <button :class="{ on: condition === 'more-light' }" @click="condition = 'more-light'">光照增强</button>
      </div>

      <div class="change-grid">
        <div class="box bars-box">
          <b>{{ current.name }}</b>
          <div v-for="b in bars" :key="b.name" class="bar-row">
            <span class="b-name">{{ b.name }}</span>
            <div class="b-track"><i :style="{ width: b.value + '%', background: b.color }"></i></div>
            <span class="b-arrow" :class="{ up: b.value > 50, down: b.value < 50 }">
              {{ b.value > 50 ? '↑' : b.value < 50 ? '↓' : '—' }}
            </span>
          </div>
          <p class="hint">以正常条件为参照（50%）：箭头表示相对含量或速率的变化趋势。</p>
        </div>
        <div class="box">
          <b>原因分析</b>
          <p>{{ current.text }}</p>
          <div class="rules">
            <div><b>停止光照：</b>C₃ ↑、C₅ ↓、ATP ↓、NADPH ↓</div>
            <div><b>停止 CO₂：</b>C₃ ↓、C₅ ↑、ATP ↑、NADPH ↑</div>
            <div><b>光照增强：</b>C₃ ↓、C₅ ↑、ATP ↑、NADPH ↑</div>
          </div>
        </div>
      </div>

      <div class="cards">
        <div class="box">
          <b>真正光合速率</b>
          <p>真正光合速率 = 净光合速率 + 呼吸速率。光照强度为 0 时只进行呼吸作用；光补偿点时，光合速率等于呼吸速率。</p>
        </div>
        <div class="box">
          <b>光饱和点</b>
          <p>在一定范围内，光合速率随光照强度增加而增大；达到光饱和点后不再增加，此时限制因素可能是 CO₂ 浓度、温度等。</p>
        </div>
        <div class="box">
          <b>温度影响</b>
          <p>温度主要通过影响酶的活性影响光合作用，主要作用于暗反应；过酸、过碱、高温都会影响酶的活性。</p>
        </div>
      </div>
    </template>

    <!-- 色素 -->
    <template v-else>
      <div class="pigment-grid">
        <div class="box">
          <b>绿叶中色素的提取和分离</b>
          <ul>
            <li><b>提取：</b>色素能溶解在有机溶剂无水乙醇中，用无水乙醇提取。</li>
            <li><b>SiO₂：</b>使研磨更充分。</li>
            <li><b>CaCO₃：</b>防止研磨中色素被破坏。</li>
            <li><b>分离：</b>纸层析法，色素在层析液中的溶解度不同，溶解度高的随层析液在滤纸上扩散得快。</li>
            <li><b>注意：</b>滤液细线不能触及层析液；滤液细线要细、齐、直并重复画线。</li>
          </ul>
        </div>
        <div class="box">
          <b>滤纸条上的色素带（从上到下）</b>
          <div class="paper-strip">
            <div v-for="p in pigments" :key="p.name" class="pigment-band">
              <span class="rank">{{ p.top }}</span>
              <i :style="{ background: p.color }"></i>
              <div>
                <b :style="{ color: p.color }">{{ p.name }}</b>
                <small>{{ p.band }} · 主要吸收{{ p.absorb }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p class="note">
        叶绿素 a 和叶绿素 b 主要吸收红光和蓝紫光；胡萝卜素和叶黄素主要吸收蓝紫光。叶绿素合成需要光照和 Mg 等元素，缺 Mg 时叶片发黄。
      </p>
    </template>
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
  margin-bottom: 10px;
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
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.wide-svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 10px;
}
.cards .box b,
.change-grid .box > b,
.pigment-grid .box > b {
  color: #93c5fd;
  font-size: 13px;
}
.cards .box p {
  margin: 6px 0 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.75;
}
.picks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.change-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.bar-row {
  display: grid;
  grid-template-columns: 72px 1fr 22px;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.b-name {
  font-size: 12px;
  color: #cbd5e1;
}
.b-track {
  height: 13px;
  border-radius: 999px;
  background: #1e293b;
  overflow: hidden;
}
.b-track i {
  display: block;
  height: 100%;
  border-radius: 999px;
  transition: width 0.35s ease;
}
.b-arrow {
  font-size: 14px;
  font-weight: 700;
  color: #94a3b8;
  text-align: center;
}
.b-arrow.up {
  color: #4ade80;
}
.b-arrow.down {
  color: #f87171;
}
.hint {
  font-size: 11px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.6;
}
.change-grid .box p {
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.8;
  margin: 8px 0;
}
.rules div {
  font-size: 11.5px;
  color: #cbd5e1;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 6px 9px;
  margin-top: 6px;
}
.rules b {
  color: #fbbf24;
}
.pigment-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.pigment-grid ul {
  margin: 8px 0 0;
  padding-left: 18px;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.85;
}
.pigment-grid ul b {
  color: #93c5fd;
}
.paper-strip {
  margin-top: 10px;
  background: #0b1220;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pigment-band {
  display: flex;
  align-items: center;
  gap: 8px;
}
.rank {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #334155;
  color: #cbd5e1;
  font-size: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
.pigment-band i {
  width: 42px;
  height: 14px;
  border-radius: 4px;
  flex: none;
}
.pigment-band b {
  font-size: 12.5px;
}
.pigment-band small {
  display: block;
  font-size: 10.5px;
  color: #94a3b8;
}
.note {
  margin: 10px 0 0;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
}
@media (max-width: 720px) {
  .cards,
  .change-grid,
  .pigment-grid {
    grid-template-columns: 1fr;
  }
}
</style>
