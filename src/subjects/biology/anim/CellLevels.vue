<script setup lang="ts">
import { computed, ref } from 'vue'

const tab = ref<'levels' | 'theory'>('levels')

const levels = [
  { name: '细胞', example: '心肌细胞', desc: '生命活动的基本单位，也是最基本的生命系统。' },
  { name: '组织', example: '心肌组织', desc: '由形态相似、结构和功能相同的细胞联合在一起形成。' },
  { name: '器官', example: '心脏', desc: '不同的组织按照一定的次序结合在一起构成的行使一定功能的结构。' },
  { name: '系统', example: '血液循环系统', desc: '能够共同完成一种或几种生理功能的多个器官按照一定次序组合在一起。' },
  { name: '个体', example: '一只兔', desc: '由各种器官或系统协调配合共同完成复杂生命活动的生物体。' },
  { name: '种群', example: '某草原上全部野兔', desc: '在一定的空间范围内，同种生物的所有个体形成一个整体。' },
  { name: '群落', example: '草原上的全部生物', desc: '在一定空间内，不同种群的生物通过相互作用形成具有一定结构和功能的整体。' },
  { name: '生态系统', example: '草原生态系统', desc: '生物群落与它的无机环境相互作用而形成的统一整体。' },
  { name: '生物圈', example: '地球上全部生物及其无机环境', desc: '地球上最大的生态系统，是所有生物及其无机环境的总和。' }
]
const active = ref(0)
const current = computed(() => levels[active.value])
const showVirus = ref(false)

const scientists = [
  { name: '施莱登', role: '植物学家', claim: '植物体都是由细胞构成的，细胞是植物体的基本单位。' },
  { name: '施旺', role: '动物学家', claim: '动物体也是由细胞构成的，一切动物的个体发育过程都是从受精卵这个单细胞开始的。' },
  { name: '魏尔肖', role: '病理学家', claim: '细胞通过分裂产生新细胞，对细胞学说进行了重要补充。' }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">生命系统的结构层次与细胞学说</span>
      <span class="sub">点击层次卡片，查看含义与实例</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'levels' }" @click="tab = 'levels'">生命系统的结构层次</button>
      <button :class="{ on: tab === 'theory' }" @click="tab = 'theory'">细胞学说</button>
    </div>

    <template v-if="tab === 'levels'">
      <div class="chain">
        <template v-for="(lv, i) in levels" :key="lv.name">
          <button class="lv-pill" :class="{ on: i === active }" @click="active = i">
            <b>{{ lv.name }}</b>
            <small>{{ lv.example }}</small>
          </button>
          <span v-if="i < levels.length - 1" class="arrow">→</span>
        </template>
      </div>

      <div class="detail">
        <div class="d-head">
          <span class="badge">{{ current.name }}</span>
          <span class="d-sub">实例：{{ current.example }}</span>
        </div>
        <p>{{ current.desc }}</p>
        <div class="tips">
          <span>植物没有“系统”层次</span>
          <span>单细胞生物：细胞 = 个体</span>
          <span>病毒无细胞结构，不属于生命系统层次</span>
        </div>
      </div>

      <div class="check">
        <button class="chip" :class="{ on: showVirus }" @click="showVirus = !showVirus">
          {{ showVirus ? '收起结论' : '思考：病毒属于生命系统的结构层次吗？' }}
        </button>
        <p v-if="showVirus" class="ans">
          不属于。病毒没有细胞结构，不能独立完成生命活动，必须寄生在活细胞中；但病毒仍是生物。
        </p>
      </div>
    </template>

    <template v-else>
      <div class="scientists">
        <div v-for="s in scientists" :key="s.name" class="box scientist">
          <div class="s-name">{{ s.name }} <small>{{ s.role }}</small></div>
          <p>{{ s.claim }}</p>
        </div>
      </div>
      <div class="theory-core">
        <div class="box">
          <b>① 细胞是一个有机体</b>
          <p>一切动植物都由细胞发育而来，并由细胞和细胞产物所构成。</p>
        </div>
        <div class="box">
          <b>② 细胞是一个相对独立的单位</b>
          <p>既有它自己的生命，又对与其他细胞共同组成的整体生命起作用。</p>
        </div>
        <div class="box">
          <b>③ 新细胞由老细胞分裂产生</b>
          <p>魏尔肖的补充使细胞学说更加完善。</p>
        </div>
      </div>
      <p class="note">
        细胞学说的意义：揭示了动物和植物的统一性，从而阐明了生物界的统一性；细胞学说中“一切动植物”不包括病毒和原核生物。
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
.chain {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 6px;
  margin: 12px 0;
}
.lv-pill {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 10px;
  padding: 7px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: pointer;
  text-align: left;
  min-width: 78px;
}
.lv-pill small {
  font-size: 10px;
  color: #64748b;
}
.lv-pill.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
}
.lv-pill.on small {
  color: #93c5fd;
}
.arrow {
  color: #fbbf24;
  font-size: 12px;
  align-self: center;
}
.detail {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.d-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.badge {
  background: #1d4ed8;
  color: #fff;
  border-radius: 999px;
  padding: 2px 10px;
  font-size: 12px;
  font-weight: 700;
}
.d-sub {
  font-size: 12px;
  color: #fbbf24;
}
.detail p {
  margin: 8px 0 0;
  color: #cbd5e1;
  font-size: 13px;
  line-height: 1.7;
}
.tips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.tips span {
  font-size: 11px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 3px 9px;
}
.check {
  margin-top: 10px;
}
.ans {
  margin: 8px 0 0;
  font-size: 12.5px;
  color: #fde68a;
  line-height: 1.7;
  background: #422006;
  border: 1px solid #92400e;
  border-radius: 10px;
  padding: 10px 12px;
}
.scientists {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.scientist p {
  margin: 6px 0 0;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.65;
}
.s-name {
  font-weight: 700;
  color: #fbbf24;
  font-size: 14px;
}
.s-name small {
  color: #94a3b8;
  font-weight: 400;
  font-size: 11px;
  margin-left: 4px;
}
.theory-core {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 10px;
}
.theory-core b {
  color: #93c5fd;
  font-size: 13px;
}
.theory-core p {
  margin: 6px 0 0;
  color: #cbd5e1;
  font-size: 12.5px;
  line-height: 1.65;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
  margin: 10px 0 0;
}
@media (max-width: 720px) {
  .scientists,
  .theory-core {
    grid-template-columns: 1fr;
  }
  .arrow {
    display: none;
  }
  .lv-pill {
    flex: 1 1 28%;
  }
}
</style>
