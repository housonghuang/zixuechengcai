<script setup lang="ts">
import { computed, ref } from 'vue'

const tab = ref<'structure' | 'experiments'>('structure')
const selected = ref<'envelope' | 'pore' | 'nucleolus' | 'chromatin'>('chromatin')
const condensed = ref(false)

const infoMap = {
  envelope: {
    name: '核膜',
    desc: '双层膜，把核内物质与细胞质分开；外膜与内质网相连。'
  },
  pore: {
    name: '核孔',
    desc: '实现核质之间频繁的物质交换和信息交流，蛋白质、RNA 等大分子可通过，具有选择性；DNA 一般不能通过。'
  },
  nucleolus: {
    name: '核仁',
    desc: '与某种 RNA 的合成以及核糖体的形成有关。'
  },
  chromatin: {
    name: '染色质',
    desc: '主要由 DNA 和蛋白质组成，易被碱性染料染成深色；与染色体是同一种物质在细胞不同时期的两种存在状态。'
  }
}
const current = computed(() => infoMap[selected.value])

const experiments = [
  { name: '美西螈核移植实验', desc: '将黑色美西螈胚胎细胞的细胞核移植到白色美西螈的去核卵细胞中，发育成的美西螈都是黑色的。', conclusion: '细胞核控制生物体的性状（遗传）。' },
  { name: '伞藻嫁接与核移植实验', desc: '伞藻的伞帽形态由细胞核决定；将细圆齿伞藻的核移植到菊花形伞藻的去核柄中，长出的伞帽与供核伞藻一致。', conclusion: '伞藻的形态结构主要由细胞核决定。' },
  { name: '蝾螈受精卵横缢实验', desc: '用头发将受精卵横缢为有核和无核两部分，有核部分能分裂发育，无核部分不能；挤入细胞核后也能分裂发育。', conclusion: '细胞核控制细胞的分裂和分化。' },
  { name: '变形虫切割与核移植实验', desc: '将变形虫切成有核和无核两部分，有核部分能生长、分裂，无核部分不能；核移植后可恢复生命活动。', conclusion: '细胞核控制细胞代谢。' }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞核的结构和功能</span>
      <span class="sub">点击结构查看功能，切换染色质与染色体状态</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'structure' }" @click="tab = 'structure'">结构探索</button>
      <button :class="{ on: tab === 'experiments' }" @click="tab = 'experiments'">经典实验</button>
    </div>

    <template v-if="tab === 'structure'">
      <div class="controls">
        <button class="chip" :class="{ on: condensed }" @click="condensed = !condensed">
          {{ condensed ? '分裂期：染色体' : '分裂间期：染色质' }}
        </button>
        <span class="hint">染色质与染色体是同一物质在不同时期的两种存在状态</span>
      </div>

      <div class="nucleus-wrap">
        <svg viewBox="0 0 360 300" role="img" aria-label="细胞核结构示意图">
          <!-- 核膜双层 -->
          <circle cx="180" cy="150" r="118" fill="#0b1220" stroke="#60a5fa" stroke-width="5" :class="{ hl: selected === 'envelope' }" @click="selected = 'envelope'" style="cursor: pointer" />
          <circle cx="180" cy="150" r="104" fill="#111c33" stroke="#93c5fd" stroke-width="2" />

          <!-- 核孔 -->
          <g :class="{ hl: selected === 'pore' }" @click="selected = 'pore'" style="cursor: pointer">
            <ellipse v-for="(p, i) in [[180, 34], [278, 88], [298, 170], [244, 248], [122, 258], [64, 190], [68, 104], [128, 52]]" :key="i" :cx="p[0]" :cy="p[1]" rx="10" ry="6" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" :transform="`rotate(${i * 45} ${p[0]} ${p[1]})`" />
          </g>

          <!-- 核仁 -->
          <circle cx="226" cy="108" r="30" fill="#7c2d12" stroke="#fb923c" stroke-width="2.5" :class="{ hl: selected === 'nucleolus' }" @click="selected = 'nucleolus'" style="cursor: pointer" />
          <text x="226" y="112" text-anchor="middle" font-size="11" fill="#fed7aa">核仁</text>

          <!-- 染色质 / 染色体 -->
          <g :class="{ hl: selected === 'chromatin' }" @click="selected = 'chromatin'" style="cursor: pointer">
            <template v-if="!condensed">
              <path d="M98 128 q20 -16 42 0 q22 16 42 0 q20 -16 40 0 M106 166 q22 -14 44 0 q22 14 44 0 q22 -14 46 0 M128 204 q18 -12 36 0 q18 12 38 0" fill="none" stroke="#c084fc" stroke-width="3" stroke-linecap="round" />
            </template>
            <template v-else>
              <g v-for="(p, i) in [[118, 142], [158, 188], [208, 178], [136, 214], [232, 208]]" :key="i">
                <path :d="`M${p[0] - 12} ${p[1] - 10} L${p[0] + 12} ${p[1] + 10} M${p[0] + 12} ${p[1] - 10} L${p[0] - 12} ${p[1] + 10}`" stroke="#e879f9" stroke-width="5" stroke-linecap="round" />
              </g>
            </template>
          </g>

          <!-- 标注 -->
          <line x1="180" y1="34" x2="90" y2="22" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="20" y="24" font-size="11" fill="#fbbf24">核孔</text>
          <line x1="180" y1="150" x2="38" y2="82" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="12" y="78" font-size="11" fill="#93c5fd">核膜</text>
          <line x1="98" y1="150" x2="18" y2="246" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="14" y="262" font-size="11" fill="#e879f9">{{ condensed ? '染色体' : '染色质' }}</text>
        </svg>

        <div class="info-panel">
          <div class="info-head">
            <b>{{ current.name }}</b>
          </div>
          <p>{{ current.desc }}</p>
          <div class="mem">
            <span>核膜：双层膜</span>
            <span>核孔：有选择性</span>
            <span>核仁：与核糖体形成有关</span>
          </div>
          <p class="hint">
            细胞核是遗传信息库，是细胞代谢和遗传的控制中心；细胞代谢的主要场所是细胞质基质。
          </p>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="exp-grid">
        <div v-for="e in experiments" :key="e.name" class="box exp">
          <b>{{ e.name }}</b>
          <p>{{ e.desc }}</p>
          <p class="conclusion">结论：{{ e.conclusion }}</p>
        </div>
      </div>
      <p class="note">
        细胞核与细胞质相互依存：细胞核控制细胞的代谢和遗传，细胞质为细胞核提供物质和能量。DNA 主要分布在细胞核中，线粒体和叶绿体中也含少量 DNA。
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
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
}
.hint {
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.65;
}
.nucleus-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 12px;
}
svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
svg .hl {
  filter: drop-shadow(0 0 6px #fbbf24);
}
.info-panel {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.info-head b {
  font-size: 15px;
  color: #fbbf24;
}
.info-panel p {
  margin: 0;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.mem {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mem span {
  font-size: 10.5px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 2px 8px;
}
.hint {
  color: #94a3b8;
  margin-top: 4px !important;
}
.exp-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.exp b {
  color: #93c5fd;
  font-size: 13px;
}
.exp p {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.7;
}
.exp .conclusion {
  color: #86efac;
  font-size: 11.5px;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
  margin: 10px 0 0;
}
@media (max-width: 720px) {
  .nucleus-wrap,
  .exp-grid {
    grid-template-columns: 1fr;
  }
}
</style>
