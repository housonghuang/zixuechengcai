<script setup lang="ts">
import { computed, ref } from 'vue'

type LevelKey = 'nucleus' | 'chromosome' | 'dna' | 'gene' | 'nucleotide'

interface LevelItem {
  key: LevelKey
  name: string
  desc: string
  example: string
}

const levels: LevelItem[] = [
  {
    key: 'nucleus',
    name: '细胞核',
    desc: '细胞核是遗传信息库；DNA 主要存在于细胞核中的染色体上，线粒体和叶绿体中也有少量 DNA。',
    example: '人的体细胞核中有 23 对染色体。'
  },
  {
    key: 'chromosome',
    name: '染色体',
    desc: '染色体主要由 DNA 和蛋白质组成，是 DNA 的主要载体；复制前每条染色体含 1 个 DNA 分子，复制后含 2 个 DNA 分子。',
    example: '一条染色体上有许多个基因。'
  },
  {
    key: 'dna',
    name: 'DNA',
    desc: 'DNA 由两条反向平行的脱氧核苷酸链构成双螺旋结构；碱基对的排列顺序代表遗传信息。',
    example: '一个 DNA 分子上分布着多个基因。'
  },
  {
    key: 'gene',
    name: '基因',
    desc: '基因通常是有遗传效应的 DNA 片段，能控制生物的性状；基因在染色体上呈线性排列。',
    example: '控制淀粉分支酶合成的基因。'
  },
  {
    key: 'nucleotide',
    name: '脱氧核苷酸',
    desc: 'DNA 的基本单位，由一分子磷酸、一分子脱氧核糖和一分子含氮碱基组成，共 4 种（A、T、G、C）。',
    example: '腺嘌呤脱氧核苷酸（含碱基 A）。'
  }
]

const level = ref(0)
const currentLevel = computed(() => levels[level.value])

const segments = [
  {
    label: '片段 1',
    short: '基因',
    kind: 'gene',
    title: '有遗传效应片段（基因）',
    desc: '该片段能控制某种酶的合成，进而通过控制代谢过程影响生物体的性状，属于有遗传效应的 DNA 片段。'
  },
  {
    label: '片段 2',
    short: '非基因',
    kind: 'non-gene',
    title: '非基因片段',
    desc: '该片段位于基因之间，不控制蛋白质的合成，也不控制性状，不属于基因。'
  },
  {
    label: '片段 3',
    short: '基因',
    kind: 'gene',
    title: '有遗传效应片段（基因）',
    desc: '该片段能控制某种蛋白质的结构，直接控制生物体的性状，具有遗传效应，属于基因。'
  },
  {
    label: '片段 4',
    short: '非基因',
    kind: 'non-gene',
    title: '非基因片段',
    desc: '该片段不编码蛋白质、不具有遗传效应，是 DNA 分子上的非基因片段。'
  }
]

const selected = ref(0)
const currentSeg = computed(() => segments[selected.value])

const pairOptions = ['A—T', 'T—A', 'G—C', 'C—G']
const bp = ref(3)
const arrangement = ref(0)
const combos = computed(() => 4 ** bp.value)
const samplePairs = computed(() =>
  Array.from({ length: bp.value }, (_, i) => pairOptions[(arrangement.value + i + (i % 2)) % 4])
)

function changeBp(delta: number) {
  bp.value = Math.max(1, Math.min(8, bp.value + delta))
}
function shuffle() {
  arrangement.value = (arrangement.value + 1) % 4
}
function nodeX(i: number) {
  return 62 + i * 124
}
function segX(i: number) {
  return 44 + i * 138
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">基因通常是有遗传效应的 DNA 片段</span>
      <span class="sub">点击结构层次和 DNA 片段，认识基因的本质与遗传信息的多样性</span>
    </div>

    <section class="block">
      <h4>一、从宏观到微观的结构层次</h4>
      <svg viewBox="0 0 620 180" role="img" aria-label="细胞核、染色体、DNA、基因、脱氧核苷酸层次示意图">
        <rect class="b2-bg" x="0" y="0" width="620" height="180" rx="14" />
        <text class="b2-text small" x="310" y="22" text-anchor="middle">细胞核 → 染色体 → DNA → 基因 → 脱氧核苷酸</text>
        <text v-for="i in 4" :key="'arrow' + i" class="b2-accent arrow-text" :x="i * 124" y="86" text-anchor="middle">→</text>
        <g
          v-for="(lv, i) in levels"
          :key="lv.key"
          class="node"
          :class="{ on: level === i }"
          :transform="`translate(${nodeX(i)}, 78)`"
          @click="level = i"
        >
          <rect class="b2-panel" x="-42" y="-42" width="84" height="84" rx="16" />
          <template v-if="lv.key === 'nucleus'">
            <circle r="26" fill="#312e81" stroke="#818cf8" stroke-width="2.5" />
            <circle cx="8" cy="-6" r="9" fill="#7c2d12" stroke="#fb923c" stroke-width="2" />
          </template>
          <template v-else-if="lv.key === 'chromosome'">
            <line x1="-17" y1="-25" x2="-1" y2="-2" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <line x1="17" y1="-25" x2="1" y2="-2" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <line x1="-17" y1="25" x2="-1" y2="2" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <line x1="17" y1="25" x2="1" y2="2" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <circle r="4" fill="#fef3c7" />
          </template>
          <template v-else-if="lv.key === 'dna'">
            <path d="M-28 -14 C-12 -30 12 2 28 -14" fill="none" stroke="#60a5fa" stroke-width="4" />
            <path d="M-28 14 C-12 -2 12 30 28 14" fill="none" stroke="#f472b6" stroke-width="4" />
            <line x1="-14" y1="-16" x2="-14" y2="16" stroke="#94a3b8" stroke-width="2" />
            <line x1="0" y1="-8" x2="0" y2="8" stroke="#94a3b8" stroke-width="2" />
            <line x1="14" y1="-16" x2="14" y2="16" stroke="#94a3b8" stroke-width="2" />
          </template>
          <template v-else-if="lv.key === 'gene'">
            <line x1="-30" y1="0" x2="30" y2="0" stroke="#64748b" stroke-width="7" stroke-linecap="round" />
            <rect x="-16" y="-14" width="32" height="28" rx="7" fill="#10b981" />
            <text class="b2-dark tiny" x="0" y="4" text-anchor="middle" font-weight="700">基因</text>
          </template>
          <template v-else>
            <circle cx="-22" cy="0" r="8" fill="#fbbf24" />
            <polygon points="-10,-11 0,-11 5,0 0,11 -10,11 -16,0" fill="#38bdf8" />
            <rect x="8" y="-11" width="24" height="22" rx="4" fill="#a78bfa" />
            <line x1="-14" y1="0" x2="-8" y2="0" stroke="#cbd5e1" stroke-width="2" />
            <line x1="5" y1="0" x2="8" y2="0" stroke="#cbd5e1" stroke-width="2" />
          </template>
          <text class="b2-text small node-label" x="0" y="64" text-anchor="middle">{{ lv.name }}</text>
        </g>
      </svg>
      <div class="picks">
        <button v-for="(lv, i) in levels" :key="lv.key" :class="{ on: level === i }" @click="level = i">
          {{ lv.name }}
        </button>
      </div>
      <div class="detail">
        <div class="detail-head">
          <span class="badge">{{ currentLevel.name }}</span>
          <span class="example">实例：{{ currentLevel.example }}</span>
        </div>
        <p>{{ currentLevel.desc }}</p>
      </div>
    </section>

    <section class="block">
      <h4>二、识别 DNA 分子上的片段</h4>
      <svg viewBox="0 0 620 190" role="img" aria-label="DNA 片段中基因与非基因片段示意图">
        <rect class="b2-bg" x="0" y="0" width="620" height="190" rx="14" />
        <text class="b2-text small" x="310" y="24" text-anchor="middle">DNA 分子上的不同片段（点击片段判断）</text>
        <line x1="26" y1="62" x2="594" y2="62" stroke="#475569" stroke-width="5" stroke-linecap="round" />
        <line x1="26" y1="142" x2="594" y2="142" stroke="#475569" stroke-width="5" stroke-linecap="round" />
        <line v-for="i in 23" :key="'r' + i" :x1="28 + i * 24" y1="64" :x2="28 + i * 24" y2="140" stroke="#334155" stroke-width="1.5" />
        <g
          v-for="(s, i) in segments"
          :key="s.label"
          class="seg-group"
          :class="{ active: selected === i }"
          :transform="`translate(${segX(i)}, 62)`"
          @click="selected = i"
        >
          <rect class="seg-block" :class="s.kind" x="0" y="0" width="128" height="80" rx="12" />
          <text class="b2-text mid" x="64" y="34" text-anchor="middle" font-weight="700">{{ s.label }}</text>
          <text class="b2-text small" x="64" y="58" text-anchor="middle">{{ s.short }}</text>
          <text class="b2-text tiny" x="64" y="76" text-anchor="middle">{{ s.kind === 'gene' ? '有遗传效应' : '无遗传效应' }}</text>
        </g>
        <text class="b2-text tiny" x="310" y="174" text-anchor="middle">基因之间以及基因内部存在不编码蛋白质的序列，DNA 片段不都是基因</text>
      </svg>
      <div class="picks">
        <button v-for="(s, i) in segments" :key="s.label" :class="{ on: selected === i }" @click="selected = i">
          {{ s.label }}
        </button>
      </div>
      <div class="detail" :class="currentSeg.kind">
        <div class="detail-head">
          <span class="badge" :class="currentSeg.kind">{{ currentSeg.title }}</span>
          <span class="example">片段 {{ selected + 1 }}</span>
        </div>
        <p>{{ currentSeg.desc }}</p>
      </div>
    </section>

    <section class="block">
      <h4>三、遗传信息的多样性：n 个碱基对 → 4ⁿ 种排列</h4>
      <div class="diversity">
        <div class="formula">
          <span>若有</span>
          <b class="n">{{ bp }}</b>
          <span>个碱基对，理论上有</span>
          <b class="count">4<sup>{{ bp }}</sup> = {{ combos }}</b>
          <span>种排列方式</span>
        </div>
        <div class="seq-row">
          <span v-for="(p, i) in samplePairs" :key="i" class="pair">{{ p }}</span>
        </div>
        <div class="picks diversity-picks">
          <button :disabled="bp <= 1" @click="changeBp(-1)">碱基对 -</button>
          <button :disabled="bp >= 8" @click="changeBp(1)">碱基对 +</button>
          <button @click="shuffle">换一种排列</button>
          <span class="hint">当前展示其中 1 种排列；碱基对数目越多，排列方式越多，DNA 多样性越丰富。</span>
        </div>
      </div>
    </section>

    <div class="notes">
      <p><b>基因的本质：</b>基因通常是有遗传效应的 DNA 片段；少数 RNA 病毒（如 HIV、烟草花叶病毒）的基因是有遗传效应的 RNA 片段。</p>
      <p><b>与染色体的关系：</b>一条染色体上有多个基因，基因在染色体上呈线性排列；一条染色体含 1 个（复制前）或 2 个（复制后）DNA 分子。</p>
      <p><b>遗传信息：</b>DNA 分子中脱氧核苷酸的排列顺序代表遗传信息；碱基种类只有 4 种，但排列顺序千变万化。</p>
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
  color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.block { margin-top: 10px; }
.block h4 { margin: 0 0 8px; font-size: 13px; color: #fbbf24; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; background: #0b1220; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-dark { fill: #0f172a; }
.b2-accent { fill: #34d399; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.mid { font-size: 13px; }
.arrow-text { font-size: 18px; font-weight: 700; }
.node { cursor: pointer; }
.node.on .b2-panel { stroke: #34d399; stroke-width: 2.5; }
.node.on .node-label { fill: #6ee7b7; font-weight: 700; }
.seg-group { cursor: pointer; }
.seg-block { stroke-width: 2; }
.seg-block.gene { fill: rgba(16, 185, 129, 0.22); stroke: #34d399; }
.seg-block.non-gene { fill: rgba(100, 116, 139, 0.24); stroke: #64748b; }
.seg-group.active .seg-block { stroke: #fbbf24; stroke-width: 3.5; }
.seg-group.active .b2-text { paint-order: stroke; stroke: #0b1220; stroke-width: 2; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; align-items: center; }
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button:disabled { opacity: 0.4; cursor: not-allowed; }
.detail { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.detail.gene { border-color: #0f766e; }
.detail.non-gene { border-color: #475569; }
.detail-head { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.badge {
  background: #1d4ed8;
  color: #fff;
  border-radius: 999px;
  padding: 2px 10px;
  font-size: 12px;
  font-weight: 700;
}
.badge.gene { background: #047857; }
.badge.non-gene { background: #475569; }
.example { font-size: 12px; color: #fbbf24; }
.detail p { margin: 7px 0 0; font-size: 12.5px; color: #cbd5e1; line-height: 1.7; }
.diversity { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.formula { display: flex; align-items: baseline; gap: 7px; flex-wrap: wrap; font-size: 13px; color: #cbd5e1; }
.formula .n { color: #fbbf24; font-size: 17px; }
.formula .count { color: #6ee7b7; font-size: 17px; font-family: Consolas, monospace; }
.seq-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.pair {
  background: #0e2a3a;
  border: 1px solid #0e7490;
  color: #7dd3fc;
  border-radius: 8px;
  padding: 5px 10px;
  font-family: Consolas, monospace;
  font-size: 13px;
}
.diversity-picks { margin-bottom: 0; }
.hint { font-size: 11px; color: #94a3b8; line-height: 1.6; }
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
</style>
