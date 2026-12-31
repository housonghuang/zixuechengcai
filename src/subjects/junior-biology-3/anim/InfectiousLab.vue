<script setup lang="ts">
import { computed, ref } from 'vue'

type Link = 'source' | 'route' | 'susceptible'
type Disease = 'flu' | 'aids' | 'tb'

const links: { key: Link; label: string; measure: string; desc: string; x: number }[] = [
  { key: 'source', label: '传染源', measure: '控制传染源', desc: '能够散播病原体的人或动物', x: 26 },
  { key: 'route', label: '传播途径', measure: '切断传播途径', desc: '病原体离开传染源到达健康人的途径', x: 236 },
  { key: 'susceptible', label: '易感人群', measure: '保护易感人群', desc: '对该传染病缺乏免疫力而容易感染的人群', x: 446 }
]
const diseases: {
  key: Disease
  label: string
  source: string
  route: string
  susceptible: string
  measures: Record<Link, string>
  note: string
}[] = [
  {
    key: 'flu',
    label: '流感',
    source: '流感患者',
    route: '飞沫、空气传播',
    susceptible: '未患过流感且未接种疫苗的人',
    measures: {
      source: '早发现、早隔离、早治疗流感患者',
      route: '戴口罩、开窗通风、消毒用品',
      susceptible: '接种流感疫苗、加强锻炼、规律作息'
    },
    note: '病原体是流感病毒；传染病具有传染性和流行性。'
  },
  {
    key: 'aids',
    label: '艾滋病',
    source: 'HIV 感染者和艾滋病患者',
    route: '性传播、血液传播、母婴传播',
    susceptible: '未感染 HIV 且无免疫力的人',
    measures: {
      source: '对感染者进行规范抗病毒治疗与随访',
      route: '拒绝不安全性行为、不共用注射器和剃须刀、规范输血',
      susceptible: '宣传预防知识、母婴阻断；目前无可用疫苗'
    },
    note: '蚊虫叮咬、握手、拥抱、共餐不会传播艾滋病。'
  },
  {
    key: 'tb',
    label: '肺结核',
    source: '排菌的肺结核患者',
    route: '飞沫、痰液传播',
    susceptible: '未接种卡介苗、免疫力较弱者',
    measures: {
      source: '早发现并规范隔离治疗排菌患者',
      route: '不随地吐痰、佩戴口罩、开窗通风',
      susceptible: '接种卡介苗、增强体质'
    },
    note: '病原体是结核杆菌（细菌），可用抗生素规范治疗。'
  }
]

const link = ref<Link>('source')
const disease = ref<Disease>('flu')

const activeLink = computed(() => links.find((l) => l.key === link.value)!)
const activeDisease = computed(() => diseases.find((d) => d.key === disease.value)!)
const pathogenX = computed(() => activeLink.value.x + 82)
const measureIndex = computed(() => links.findIndex((l) => l.key === link.value))

function setDisease(d: Disease) {
  disease.value = d
}
function reset() {
  link.value = 'source'
  disease.value = 'flu'
}
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">传染病及其预防：三个基本环节</span>
      <span class="sub">切换传染病与基本环节，查看三个环节与三项预防措施的一一对应</span>
    </div>

    <div class="picks">
      <button v-for="d in diseases" :key="d.key" type="button" :class="{ on: disease === d.key }" @click="setDisease(d.key)">
        {{ d.label }}
      </button>
      <button v-for="l in links" :key="l.key" type="button" :class="{ on: link === l.key }" @click="link = l.key">
        {{ l.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="l in links" :key="'m' + l.key" type="button" :class="{ on: link === l.key }" @click="link = l.key">
        {{ l.measure }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="传染病三个基本环节与对应预防措施关系图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />
      <defs>
        <marker id="inf-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-rose)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="632" height="296" rx="12" class="panel" />
      <text x="28" y="38" class="accent" font-size="12.5">传染病流行三环节 · {{ activeDisease.label }}</text>
      <text x="632" y="38" text-anchor="end" class="title-txt" font-size="10">病原体随环节传播，措施与环节一一对应</text>

      <!-- 三个环节卡片 -->
      <g v-for="(l, i) in links" :key="l.key" class="clickable" @click="link = l.key">
        <rect :x="l.x" y="58" width="188" height="120" rx="10" class="card" :class="{ on: link === l.key }" />
        <text :x="l.x + 94" y="84" text-anchor="middle" :class="link === l.key ? 'accent' : 'title-txt'" font-size="12">
          {{ i + 1 }}. {{ l.label }}
        </text>
        <text :x="l.x + 94" y="106" text-anchor="middle" class="muted" font-size="9.2">{{ l.desc.slice(0, 15) }}</text>
        <text :x="l.x + 94" y="122" text-anchor="middle" class="muted" font-size="9.2">{{ l.desc.slice(15) }}</text>
        <line :x1="l.x + 16" y1="134" x2="l.x + 172" y2="134" class="divider" />
        <text :x="l.x + 94" y="154" text-anchor="middle" class="txt" font-size="9.8">
          {{ activeDisease.label }}：{{ [activeDisease.source, activeDisease.route, activeDisease.susceptible][i].slice(0, 14) }}
        </text>
        <text :x="l.x + 94" y="168" text-anchor="middle" class="txt" font-size="9.2">
          {{ [activeDisease.source, activeDisease.route, activeDisease.susceptible][i].slice(14, 30) }}
        </text>
        <path v-if="i < 2" :d="`M${l.x + 190} 118 L${l.x + 206} 118`" class="spread" marker-end="url(#inf-arrow)" />
      </g>

      <!-- 病原体沿链路移动 -->
      <g :transform="`translate(${pathogenX} 52)`">
        <circle cx="0" cy="0" r="8" class="pathogen" />
        <path d="M-6 0 L6 0 M0 -6 L0 6" class="pathogen-mark" />
      </g>
      <text :x="pathogenX" y="40" text-anchor="middle" class="rose" font-size="9">病原体</text>

      <!-- 对应预防措施 -->
      <rect x="26" y="198" width="608" height="96" rx="10" class="measure" />
      <text x="42" y="222" class="accent" font-size="10.5">针对「{{ activeLink.label }}」的措施：{{ activeLink.measure }}</text>
      <text x="42" y="248" class="txt" font-size="11">{{ activeDisease.measures[link] }}</text>
      <text x="42" y="276" class="muted" font-size="9.5">
        三项措施可单独或组合使用；控制传染源、切断传播途径、保护易感人群，任一项做到位都能阻断流行。
      </text>
      <g v-for="(l, i) in links" :key="'badge' + l.key" class="clickable" @click="link = l.key">
        <rect :x="30 + i * 202" y="286" width="192" height="18" rx="9" class="badge" :class="{ on: link === l.key }" />
        <text :x="126 + i * 202" y="299" text-anchor="middle" :class="link === l.key ? 'accent' : 'muted'" font-size="8.8">
          {{ l.measure }}
        </text>
      </g>

      <!-- 底部判读 -->
      <rect x="14" y="322" width="632" height="84" rx="12" class="panel" />
      <text x="28" y="346" class="accent" font-size="10.5">判读要点</text>
      <text x="28" y="370" class="txt" font-size="10">
        传染病由病原体（细菌、病毒、寄生虫等）引起，具有传染性和流行性；三个基本环节缺一不可。
      </text>
      <text x="28" y="394" class="title-txt" font-size="10">{{ activeDisease.note }}</text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">{{ activeDisease.label }} · {{ activeLink.label }} → {{ activeLink.measure }} · 对应措施 {{ measureIndex + 1 }} / 3</span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ activeLink.measure }}：{{ activeDisease.measures[link] }}。</span>
    </div>
    <div class="note">区分关键：隔离病人属于控制传染源；戴口罩、通风消毒、不随地吐痰属于切断传播途径；接种疫苗、锻炼增强体质属于保护易感人群。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.title-txt { fill: var(--jb3-title); }
.rose { fill: var(--jb3-rose); }
.card { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1.4; }
.card.on { fill: var(--jb3-on); stroke: var(--jb3-accent-strong); stroke-width: 2.2; }
.divider { stroke: var(--jb3-border); stroke-width: 1; }
.spread { stroke: var(--jb3-rose); stroke-width: 2; }
.pathogen { fill: var(--jb3-rose); stroke: var(--jb3-rose-deep); stroke-width: 1.4; }
.pathogen-mark { stroke: var(--jb3-white); stroke-width: 1.4; }
.measure { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1.2; }
.badge { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.badge.on { fill: var(--jb3-on); stroke: var(--jb3-accent-strong); stroke-width: 1.6; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
