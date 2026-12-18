<script setup lang="ts">
import { ref } from 'vue'

type Tab = 'differentiation' | 'stem' | 'aging' | 'death'

const props = defineProps<{ initialTab?: 'differentiation' | 'aging' }>()
const tab = ref<Tab>(props.initialTab ?? 'differentiation')

const cellTypes = [
  { key: 'rbc', name: '红细胞', icon: '🩸', color: '#f87171', activeGenes: '血红蛋白基因等', fn: '运输氧气', desc: '成熟红细胞无细胞核，富含血红蛋白，专门运输 O₂。' },
  { key: 'neuron', name: '神经细胞', icon: '⚡', color: '#a78bfa', activeGenes: '神经递质相关基因等', fn: '产生和传导兴奋', desc: '具有树突和轴突，能接受刺激、产生并传导神经冲动。' },
  { key: 'muscle', name: '肌细胞', icon: '💪', color: '#fb923c', activeGenes: '肌动蛋白、肌球蛋白基因等', fn: '收缩和舒张', desc: '细胞内含大量肌丝蛋白，能够收缩产生运动。' },
  { key: 'white', name: '白细胞', icon: '🛡️', color: '#38bdf8', activeGenes: '免疫相关基因等', fn: '吞噬病菌、免疫防御', desc: '能变形穿过毛细血管壁，吞噬病菌并参与免疫反应。' }
] as const

const selected = ref<(typeof cellTypes)[number]['key']>('rbc')
const currentCell = () => cellTypes.find((c) => c.key === selected.value)!

const agingSigns = [
  { name: '水分减少', desc: '细胞内水分减少，细胞萎缩，体积变小，新陈代谢速率减慢' },
  { name: '酶活性降低', desc: '细胞内多种酶的活性降低' },
  { name: '色素积累', desc: '色素逐渐积累（如脂褐素），妨碍物质交流和传递' },
  { name: '呼吸减慢', desc: '细胞呼吸速率减慢' },
  { name: '细胞核变化', desc: '细胞核体积增大，核膜内折，染色质收缩、染色加深' },
  { name: '膜通透性改变', desc: '细胞膜通透性改变，物质运输功能降低' }
]
const checked = ref<number[]>([])

const stemCells = [
  { name: '造血干细胞', desc: '存在于骨髓中，能分化成红细胞、白细胞、血小板等，用于治疗白血病等', icon: '🩸' },
  { name: '胚胎干细胞', desc: '来自早期胚胎，具有发育的全能性，可分化为多种组织细胞', icon: '🧫' },
  { name: '神经干细胞', desc: '存在于神经系统，能分化为神经元和神经胶质细胞', icon: '🧠' },
  { name: '间充质干细胞', desc: '可分化为骨、软骨、脂肪等细胞，应用于组织工程与再生医学', icon: '🦴' }
]

const deathRows = [
  { k: '原因', apoptosis: '由基因决定的程序性死亡', necrosis: '极端的物理、化学因素或严重病理性刺激' },
  { k: '是否受基因控制', apoptosis: '是', necrosis: '否' },
  { k: '过程特点', apoptosis: '细胞萎缩 → 形成凋亡小体 → 被吞噬细胞吞噬，不引起炎症', necrosis: '细胞膜破裂，内容物释放，引发炎症反应' },
  { k: '对机体影响', apoptosis: '有利，维持内环境稳定', necrosis: '有害' },
  { k: '实例', apoptosis: '蝌蚪尾的消失、胎儿手指间细胞消失、被病原体感染细胞的清除', necrosis: '烧伤、缺血、强酸强碱损伤' }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞的分化、衰老和死亡</span>
      <span class="sub">切换主题，点击卡片互动学习</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'differentiation' }" @click="tab = 'differentiation'">细胞分化</button>
      <button :class="{ on: tab === 'stem' }" @click="tab = 'stem'">全能性与干细胞</button>
      <button :class="{ on: tab === 'aging' }" @click="tab = 'aging'">细胞衰老</button>
      <button :class="{ on: tab === 'death' }" @click="tab = 'death'">凋亡与坏死</button>
    </div>

    <!-- 细胞分化 -->
    <template v-if="tab === 'differentiation'">
      <div class="diff-flow">
        <div class="box origin">
          <b>受精卵 / 干细胞</b>
          <small>遗传物质相同，基因选择性表达</small>
        </div>
        <div class="arrow">→</div>
        <div class="cell-picks">
          <button
            v-for="c in cellTypes"
            :key="c.key"
            class="cell-card"
            :class="{ on: selected === c.key }"
            :style="{ borderColor: selected === c.key ? c.color : undefined }"
            @click="selected = c.key"
          >
            <span class="icon">{{ c.icon }}</span>
            <b :style="{ color: c.color }">{{ c.name }}</b>
          </button>
        </div>
      </div>

      <div class="detail" :style="{ borderColor: currentCell().color }">
        <div class="d-head">
          <b :style="{ color: currentCell().color }">{{ currentCell().icon }} {{ currentCell().name }}</b>
          <span class="tag">{{ currentCell().fn }}</span>
        </div>
        <p>{{ currentCell().desc }}</p>
        <p class="genes"><b>活跃表达的基因：</b>{{ currentCell().activeGenes }}；细胞中遗传物质未发生改变，只是不同细胞中遗传信息的执行情况不同。</p>
      </div>

      <div class="cards">
        <div class="box">
          <b>分化的实质</b>
          <p>基因的选择性表达。同一个体不同细胞中 DNA 一般相同，但 mRNA 和蛋白质不同。</p>
        </div>
        <div class="box">
          <b>分化的特点</b>
          <p>普遍性、持久性、稳定性、一般不可逆性；贯穿于整个生命进程，胚胎时期达到最大限度。</p>
        </div>
        <div class="box">
          <b>分化的意义</b>
          <p>细胞分化是生物个体发育的基础；使多细胞生物体中的细胞趋向专门化，有利于提高各种生理功能的效率。</p>
        </div>
      </div>
    </template>

    <!-- 全能性与干细胞 -->
    <template v-else-if="tab === 'stem'">
      <div class="stem-top">
        <div class="box">
          <b>细胞的全能性</b>
          <p>已经分化的细胞，仍然具有发育成完整个体的潜能。</p>
          <ul>
            <li><b>植物细胞：</b>高度分化的植物细胞仍具有全能性，可通过组织培养发育成完整植株。</li>
            <li><b>动物细胞核：</b>已分化的动物体细胞的细胞核仍具有全能性，如克隆羊“多莉”。</li>
            <li><b>规律：</b>一般情况下，细胞分化程度越高，全能性越低；受精卵全能性最高。</li>
          </ul>
        </div>
        <div class="box">
          <b>全能性大小比较</b>
          <div class="rank-row"><span>受精卵</span><i style="width: 100%; background: #4ade80"></i></div>
          <div class="rank-row"><span>生殖细胞</span><i style="width: 80%; background: #38bdf8"></i></div>
          <div class="rank-row"><span>干细胞</span><i style="width: 60%; background: #a78bfa"></i></div>
          <div class="rank-row"><span>高度分化的体细胞</span><i style="width: 28%; background: #fbbf24"></i></div>
          <p class="hint">注意：植物细胞的全能性容易表达；动物体细胞的全能性受到限制，但细胞核仍具有全能性。</p>
        </div>
      </div>

      <div class="stem-grid">
        <div v-for="s in stemCells" :key="s.name" class="box stem-card">
          <span class="icon">{{ s.icon }}</span>
          <div>
            <b>{{ s.name }}</b>
            <p>{{ s.desc }}</p>
          </div>
        </div>
      </div>
      <p class="note">
        干细胞：动物和人体内保留的少数具有分裂和分化能力的细胞。它们可以不断分裂，并在一定条件下分化为多种组织细胞。
      </p>
    </template>

    <!-- 细胞衰老 -->
    <template v-else-if="tab === 'aging'">
      <div class="aging-top">
        <div class="box">
          <b>个体衰老与细胞衰老</b>
          <p><b>单细胞生物：</b>细胞的衰老或死亡就是个体的衰老或死亡。</p>
          <p><b>多细胞生物：</b>个体衰老的过程也是组成个体的细胞普遍衰老的过程，但个体衰老不等于所有细胞都衰老——老年个体中也有幼嫩的细胞，幼年个体中也有衰老的细胞。</p>
          <p class="hint">细胞衰老是正常的生命现象，不是细胞凋亡。</p>
        </div>
        <div class="box">
          <b>细胞衰老的特征（点击勾选）</b>
          <div class="aging-list">
            <button
              v-for="(s, i) in agingSigns"
              :key="s.name"
              class="sign"
              :class="{ on: checked.includes(i) }"
              @click="checked.includes(i) ? checked.splice(checked.indexOf(i), 1) : checked.push(i)"
            >
              <b>{{ checked.includes(i) ? '✓' : '○' }} {{ s.name }}</b>
              <small>{{ s.desc }}</small>
            </button>
          </div>
          <div class="progress">
            已复习 {{ checked.length }} / {{ agingSigns.length }} 条特征
            <button class="chip" @click="checked = []">清空</button>
          </div>
        </div>
      </div>

      <div class="cards">
        <div class="box">
          <b>自由基学说</b>
          <p>细胞代谢产生的自由基会攻击磷脂、DNA 和蛋白质等，损伤生物膜和遗传物质，导致细胞衰老。</p>
        </div>
        <div class="box">
          <b>端粒学说</b>
          <p>染色体两端的端粒 DNA 随细胞分裂次数增加而逐渐缩短，当端粒缩短到一定程度时，细胞停止分裂并衰老。</p>
        </div>
        <div class="box">
          <b>记忆口诀</b>
          <p>“一大一小一多一少”：核体积大、细胞体积小、色素多、水分少，酶活性降低、呼吸减慢、膜通透性改变。</p>
        </div>
      </div>
    </template>

    <!-- 凋亡与坏死 -->
    <template v-else>
      <div class="death-compare">
        <div class="box apoptosis-box">
          <b>细胞凋亡（编程性死亡）</b>
          <p>由基因所决定的细胞自动结束生命的过程。对多细胞生物体完成正常发育、维持内部环境稳定、抵御外界各种因素的干扰起非常关键的作用。</p>
          <p class="hint">实例：蝌蚪尾的消失、人胚胎发育过程中尾的消失、胎儿手指间细胞的凋亡、被病原体感染的细胞的清除。</p>
        </div>
        <div class="box necrosis-box">
          <b>细胞坏死</b>
          <p>在不利因素影响下，由细胞正常代谢活动受损或中断引起的细胞损伤和死亡；是病理性过程，会引发炎症反应。</p>
          <p class="hint">实例：烧伤、缺血、强酸强碱损伤等。</p>
        </div>
      </div>

      <div class="table">
        <div class="tr th">
          <span>比较项目</span>
          <span>细胞凋亡</span>
          <span>细胞坏死</span>
        </div>
        <div v-for="r in deathRows" :key="r.k" class="tr">
          <span class="k">{{ r.k }}</span>
          <span class="ap">{{ r.apoptosis }}</span>
          <span class="ne">{{ r.necrosis }}</span>
        </div>
      </div>

      <div class="box autophagy">
        <b>细胞自噬</b>
        <p>
          细胞将自身受损或衰老的细胞器以及不再需要的生物大分子等包裹在自噬体内，与<b>溶酶体</b>融合后降解，降解产物可被细胞重新利用。细胞自噬与细胞衰老、凋亡等密切相关，是细胞维持稳态的重要机制。
        </p>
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
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.diff-flow {
  display: grid;
  grid-template-columns: 150px 26px 1fr;
  gap: 8px;
  align-items: center;
  margin-bottom: 10px;
}
.origin {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  text-align: center;
}
.origin b {
  color: #93c5fd;
  font-size: 13px;
}
.origin small {
  font-size: 10.5px;
  color: #94a3b8;
  line-height: 1.5;
}
.arrow {
  color: #fbbf24;
  font-size: 18px;
  text-align: center;
}
.cell-picks {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.cell-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: #0b1220;
  border: 1.5px solid #334155;
  border-radius: 12px;
  padding: 8px 4px;
  cursor: pointer;
}
.cell-card .icon {
  font-size: 20px;
}
.cell-card b {
  font-size: 12px;
}
.cell-card.on {
  background: #172554;
}
.detail {
  background: #0b1220;
  border: 1px solid #334155;
  border-left-width: 4px;
  border-radius: 12px;
  padding: 12px;
}
.d-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.d-head b {
  font-size: 14.5px;
}
.tag {
  font-size: 10.5px;
  color: #86efac;
  background: #052e16;
  border: 1px solid #166534;
  border-radius: 999px;
  padding: 2px 9px;
}
.detail p {
  margin: 8px 0 0;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.detail .genes b {
  color: #93c5fd;
}
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 10px;
}
.cards .box b,
.stem-top .box b,
.stem-card b,
.autophagy b {
  color: #93c5fd;
  font-size: 13px;
}
.cards .box p,
.stem-top .box p,
.stem-card p,
.autophagy p {
  margin: 6px 0 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.75;
}
.stem-top {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 10px;
}
.stem-top ul {
  margin: 8px 0 0;
  padding-left: 18px;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.8;
}
.stem-top ul b {
  color: #fbbf24;
}
.rank-row {
  display: grid;
  grid-template-columns: 110px 1fr;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  font-size: 11.5px;
  color: #cbd5e1;
}
.rank-row i {
  display: block;
  height: 11px;
  border-radius: 999px;
}
.hint {
  font-size: 11px;
  color: #94a3b8;
  line-height: 1.65;
}
.stem-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 10px;
}
.stem-card {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.stem-card .icon {
  font-size: 22px;
}
.stem-card b {
  color: #fbbf24;
}
.note {
  margin: 10px 0 0;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
}
.aging-top {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 10px;
}
.aging-top .box b {
  color: #93c5fd;
  font-size: 13px;
}
.aging-top .box > p {
  margin: 8px 0 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.75;
}
.aging-top .box > p b {
  color: #fbbf24;
}
.aging-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin-top: 8px;
}
.sign {
  text-align: left;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 9px;
  padding: 7px 9px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.sign b {
  font-size: 11.5px;
  color: #cbd5e1 !important;
}
.sign small {
  font-size: 10px;
  color: #94a3b8;
  line-height: 1.5;
}
.sign.on {
  background: #052e16;
  border-color: #166534;
}
.sign.on b {
  color: #86efac !important;
}
.progress {
  margin-top: 8px;
  font-size: 11.5px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.death-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.death-compare .box b {
  font-size: 13px;
}
.apoptosis-box b {
  color: #86efac;
}
.necrosis-box b {
  color: #fca5a5;
}
.death-compare .box p {
  margin: 8px 0 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.75;
}
.table {
  margin-top: 10px;
  border: 1px solid #334155;
  border-radius: 10px;
  overflow: hidden;
}
.tr {
  display: grid;
  grid-template-columns: 0.7fr 1.25fr 1.25fr;
  gap: 8px;
  padding: 8px 10px;
  font-size: 11.5px;
  color: #cbd5e1;
  border-top: 1px solid #334155;
  line-height: 1.6;
}
.tr:first-child {
  border-top: 0;
}
.th {
  background: #0b1220;
  color: #93c5fd;
  font-weight: 700;
}
.tr .k {
  color: #fbbf24;
}
.tr .ap {
  color: #bbf7d0;
}
.tr .ne {
  color: #fecaca;
}
.autophagy {
  margin-top: 10px;
}
.autophagy p b {
  color: #fbbf24;
}
@media (max-width: 720px) {
  .cards,
  .stem-top,
  .stem-grid,
  .aging-top,
  .aging-list,
  .death-compare {
    grid-template-columns: 1fr;
  }
  .diff-flow {
    grid-template-columns: 1fr;
  }
  .arrow {
    transform: rotate(90deg);
  }
  .cell-picks {
    grid-template-columns: repeat(2, 1fr);
  }
  .tr {
    grid-template-columns: 1fr;
    gap: 3px;
  }
  .th {
    display: none;
  }
}
</style>
