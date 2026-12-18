<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ initialTab?: 'water' | 'sugar' | 'lipid' }>()
const tab = ref<'water' | 'sugar' | 'lipid'>(props.initialTab ?? 'water')

/* 水与无机盐 */
const bound = ref(20)
const freeRatio = computed(() => (100 - bound.value) / bound.value)
const waterState = computed(() => {
  if (bound.value >= 42) {
    return { label: '结合水比例高：代谢较弱，抗寒、抗旱等抗逆性较强', cls: 'cool' }
  }
  if (bound.value <= 16) {
    return { label: '自由水比例高：代谢旺盛，但抗逆性相对较弱', cls: 'hot' }
  }
  return { label: '自由水与结合水比例相对平衡', cls: 'mid' }
})
const salts = [
  { ion: 'Mg²⁺', role: '叶绿素的组成成分', bad: '叶片发黄，光合作用减弱' },
  { ion: 'Fe²⁺', role: '血红蛋白的组成成分', bad: '血红蛋白合成减少，贫血' },
  { ion: 'Ca²⁺', role: '维持生命活动', bad: '过低抽搐，过高肌无力' },
  { ion: 'P', role: '磷脂、核酸、ATP 的组成元素', bad: '影响生物膜、核酸和能量代谢' },
  { ion: 'B', role: '促进花粉萌发和花粉管生长', bad: '油菜“花而不实”' }
]

/* 糖类 */
type SugarCat = 'all' | '单糖' | '二糖' | '多糖'
const sugarFilter = ref<SugarCat>('all')
const sugars = [
  { name: '葡萄糖', cat: '单糖', reducing: true, fn: '细胞生命活动的主要能源物质' },
  { name: '果糖', cat: '单糖', reducing: true, fn: '植物细胞中常见的单糖' },
  { name: '半乳糖', cat: '单糖', reducing: true, fn: '动物乳汁中乳糖的组成成分' },
  { name: '核糖', cat: '单糖', reducing: true, fn: 'RNA 的组成成分' },
  { name: '脱氧核糖', cat: '单糖', reducing: true, fn: 'DNA 的组成成分' },
  { name: '蔗糖', cat: '二糖', reducing: false, fn: '植物细胞中常见的二糖' },
  { name: '麦芽糖', cat: '二糖', reducing: true, fn: '植物细胞中常见的二糖' },
  { name: '乳糖', cat: '二糖', reducing: true, fn: '动物乳汁中的重要二糖' },
  { name: '淀粉', cat: '多糖', reducing: false, fn: '植物细胞的储能物质' },
  { name: '糖原', cat: '多糖', reducing: false, fn: '动物细胞的储能物质（肝糖原、肌糖原）' },
  { name: '纤维素', cat: '多糖', reducing: false, fn: '植物细胞壁的主要成分' },
  { name: '几丁质', cat: '多糖', reducing: false, fn: '甲壳类外骨骼和真菌细胞壁的重要成分' }
]
const visibleSugars = computed(() =>
  sugarFilter.value === 'all' ? sugars : sugars.filter((s) => s.cat === sugarFilter.value)
)

/* 脂质 */
const lipids = [
  { name: '脂肪', element: 'C、H、O', color: '#f59e0b', fn: '良好的储能物质；保温、缓冲和减压', note: '相同质量释放能量约 39 kJ，比糖类多' },
  { name: '磷脂', element: 'C、H、O、N、P', color: '#38bdf8', fn: '构成细胞膜和细胞器膜的重要成分', note: '磷脂双分子层是生物膜的基本支架' },
  { name: '固醇', element: 'C、H、O', color: '#c084fc', fn: '胆固醇、性激素、维生素 D 等', note: '参与调节生命活动，胆固醇也是动物细胞膜成分' }
]
const energy = [
  { name: '脂肪', value: 39, color: '#f59e0b' },
  { name: '糖类', value: 17, color: '#4ade80' }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞中的水、无机盐、糖类和脂质</span>
      <span class="sub">切换主题，点击查看结构与功能</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'water' }" @click="tab = 'water'">水与无机盐</button>
      <button :class="{ on: tab === 'sugar' }" @click="tab = 'sugar'">糖类</button>
      <button :class="{ on: tab === 'lipid' }" @click="tab = 'lipid'">脂质</button>
    </div>

    <!-- 水与无机盐 -->
    <template v-if="tab === 'water'">
      <div class="water-top">
        <div class="box water-box">
          <div class="row-head">
            <b>自由水与结合水的比例</b>
            <span class="ratio">自由水 / 结合水 ≈ {{ freeRatio.toFixed(1) }}</span>
          </div>
          <label class="slider-label">
            结合水比例：{{ bound }}%
            <input v-model.number="bound" type="range" min="10" max="55" step="1" />
          </label>
          <div class="ratio-bar">
            <span class="bound" :style="{ width: bound + '%' }">结合水 {{ bound }}%</span>
            <span class="free" :style="{ width: 100 - bound + '%' }">自由水 {{ 100 - bound }}%</span>
          </div>
          <div class="state" :class="waterState.cls">{{ waterState.label }}</div>
        </div>
        <div class="box">
          <b>两种水的功能</b>
          <ul class="fn-list">
            <li><b>自由水：</b>良好溶剂；参与生物化学反应；提供液体环境；运输营养物质和代谢废物。</li>
            <li><b>结合水：</b>细胞结构的重要组成成分。</li>
          </ul>
          <p class="hint">自由水与结合水可以相互转化；越冬植物、干旱植物结合水比例较高。</p>
        </div>
      </div>

      <div class="salt-title"><b>无机盐：</b>大多数以离子形式存在，少数以化合物形式存在</div>
      <div class="salt-grid">
        <div v-for="s in salts" :key="s.ion" class="box salt">
          <span class="ion">{{ s.ion }}</span>
          <div>
            <p class="role">{{ s.role }}</p>
            <p class="bad">{{ s.bad }}</p>
          </div>
        </div>
      </div>
    </template>

    <!-- 糖类 -->
    <template v-else-if="tab === 'sugar'">
      <div class="picks">
        <button
          v-for="f in (['all', '单糖', '二糖', '多糖'] as SugarCat[])"
          :key="f"
          :class="{ on: sugarFilter === f }"
          @click="sugarFilter = f"
        >
          {{ f === 'all' ? '全部' : f }}
        </button>
      </div>
      <div class="sugar-grid">
        <div v-for="s in visibleSugars" :key="s.name" class="box sugar">
          <div class="sugar-head">
            <b>{{ s.name }}</b>
            <span class="cat">{{ s.cat }}</span>
            <span class="red" :class="{ yes: s.reducing }">{{ s.reducing ? '还原糖' : '非还原糖' }}</span>
          </div>
          <p>{{ s.fn }}</p>
        </div>
      </div>
      <p class="note">
        糖类一般由 C、H、O 组成；葡萄糖是“生命的燃料”，淀粉和糖原是储能多糖，纤维素和几丁质是结构多糖。蔗糖、淀粉、纤维素、糖原不是还原糖，检测还原糖时不宜选用甘蔗、甜菜。
      </p>
    </template>

    <!-- 脂质 -->
    <template v-else>
      <div class="lipid-grid">
        <div v-for="l in lipids" :key="l.name" class="box lipid" :style="{ borderColor: l.color }">
          <div class="lipid-head">
            <b :style="{ color: l.color }">{{ l.name }}</b>
            <span class="cat">{{ l.element }}</span>
          </div>
          <p>{{ l.fn }}</p>
          <p class="hint">{{ l.note }}</p>
        </div>
      </div>
      <div class="box energy-box">
        <b>相同质量（1 g）彻底氧化分解释放能量（约）</b>
        <div v-for="e in energy" :key="e.name" class="energy-row">
          <span class="e-name">{{ e.name }}</span>
          <div class="e-track"><i :style="{ width: (e.value / 39) * 100 + '%', background: e.color }"></i></div>
          <span class="e-val">{{ e.value }} kJ</span>
        </div>
        <p class="hint">脂肪中 C、H 比例高、O 比例低，氧化分解时耗氧多、释放能量多；糖类供应充足时可大量转化为脂肪。</p>
      </div>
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
.water-top {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 10px;
}
.row-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.row-head b,
.water-box b,
.box > b {
  color: #93c5fd;
  font-size: 13px;
}
.ratio {
  font-size: 12px;
  color: #fbbf24;
  font-family: Consolas, monospace;
}
.slider-label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: #cbd5e1;
  margin: 12px 0 8px;
}
.slider-label input {
  accent-color: #38bdf8;
}
.ratio-bar {
  display: flex;
  height: 26px;
  border-radius: 8px;
  overflow: hidden;
  font-size: 10.5px;
  font-weight: 700;
}
.ratio-bar span {
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  overflow: hidden;
}
.ratio-bar .bound {
  background: #0e7490;
  color: #ecfeff;
  min-width: 52px;
}
.ratio-bar .free {
  background: #1d4ed8;
  color: #eff6ff;
  min-width: 72px;
}
.state {
  margin-top: 10px;
  font-size: 12.5px;
  border-radius: 9px;
  padding: 8px 10px;
  line-height: 1.6;
}
.state.cool {
  background: #0e2a3a;
  color: #7dd3fc;
  border: 1px solid #0e7490;
}
.state.hot {
  background: #431407;
  color: #fdba74;
  border: 1px solid #9a3412;
}
.state.mid {
  background: #052e16;
  color: #86efac;
  border: 1px solid #166534;
}
.fn-list {
  margin: 8px 0 0;
  padding-left: 18px;
  color: #cbd5e1;
  font-size: 12px;
  line-height: 1.8;
}
.fn-list b {
  color: #fbbf24;
}
.hint {
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.65;
  margin: 8px 0 0;
}
.salt-title {
  font-size: 12.5px;
  color: #cbd5e1;
  margin: 12px 0 8px;
}
.salt-title b {
  color: #fbbf24;
}
.salt-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}
.salt {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.ion {
  min-width: 46px;
  text-align: center;
  font-weight: 700;
  color: #fbbf24;
  background: #422006;
  border: 1px solid #92400e;
  border-radius: 8px;
  padding: 4px 6px;
  font-size: 12px;
}
.role {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
}
.bad {
  margin: 4px 0 0;
  font-size: 11px;
  color: #fca5a5;
}
.sugar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 10px;
}
.sugar {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sugar-head {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.sugar-head b {
  color: #fbbf24;
  font-size: 13px;
}
.cat {
  font-size: 10px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 1px 7px;
}
.red {
  font-size: 10px;
  color: #94a3b8;
  background: #1e293b;
  border: 1px solid #475569;
  border-radius: 999px;
  padding: 1px 7px;
}
.red.yes {
  color: #86efac;
  background: #052e16;
  border-color: #166534;
}
.sugar p,
.lipid p {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.65;
}
.lipid-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.lipid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.lipid-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.lipid-head b {
  font-size: 14px;
}
.energy-box {
  margin-top: 10px;
}
.energy-row {
  display: grid;
  grid-template-columns: 42px 1fr 56px;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.e-name,
.e-val {
  font-size: 12px;
  color: #cbd5e1;
}
.e-val {
  text-align: right;
  font-family: Consolas, monospace;
  color: #fbbf24;
}
.e-track {
  height: 12px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
}
.e-track i {
  display: block;
  height: 100%;
  border-radius: 999px;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
  margin: 10px 0 0;
}
@media (max-width: 720px) {
  .water-top,
  .salt-grid,
  .sugar-grid,
  .lipid-grid {
    grid-template-columns: 1fr;
  }
}
</style>
