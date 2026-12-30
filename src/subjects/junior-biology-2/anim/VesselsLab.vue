<script setup lang="ts">
import { computed, ref } from 'vue'

type VesselKey = 'all' | 'artery' | 'capillary' | 'vein'
type CriterionKey = 'direction' | 'wall' | 'single'

const vessels: { key: Exclude<VesselKey, 'all'>; name: string; dir: string; flow: string; wall: string; speed: string }[] = [
  { key: 'artery', name: '动脉', dir: '离心：心脏 → 全身', flow: '把血液从心脏送到身体各部分', wall: '管壁厚、弹性大、管腔较小', speed: '血流速度快' },
  { key: 'capillary', name: '毛细血管', dir: '连通最小动脉与最小静脉', flow: '是血液与组织细胞物质交换的场所', wall: '管壁仅一层扁平上皮细胞', speed: '管腔最细，红细胞单行通过，血流最慢' },
  { key: 'vein', name: '静脉', dir: '回心：全身 → 心脏', flow: '把血液从身体各部分送回心脏', wall: '管壁较薄、弹性小、管腔大', speed: '血流较慢，四肢静脉内有静脉瓣' }
]
const criteria: { key: CriterionKey; name: string; tip: string }[] = [
  { key: 'direction', name: '看血流方向', tip: '血液离开心脏的是动脉，流回心脏的是静脉；毛细血管连接最小动脉与最小静脉。' },
  { key: 'wall', name: '看管壁与管腔', tip: '动脉管壁厚、弹性大；静脉管壁较薄、管腔大；毛细血管壁最薄，仅由一层扁平上皮细胞构成。' },
  { key: 'single', name: '看红细胞单行通过', tip: '毛细血管管径极小，红细胞只能单行通过，管壁薄、血流慢，适于与组织细胞进行物质交换。' }
]

const vessel = ref<VesselKey>('all')
const criterion = ref<CriterionKey>('direction')
const curCriterion = computed(() => criteria.find((c) => c.key === criterion.value)!)
const curVessel = computed(() => vessels.find((v) => v.key === vessel.value))

function dim(key: Exclude<VesselKey, 'all'>) {
  return vessel.value !== 'all' && vessel.value !== key
}
function reset() {
  vessel.value = 'all'
  criterion.value = 'direction'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">血管：动脉、静脉与毛细血管</span>
      <span class="sub">按血流方向、管壁特点与红细胞通行方式辨别三种血管</span>
    </div>

    <div class="picks">
      <button :class="{ on: vessel === 'all' }" @click="vessel = 'all'">三者对比</button>
      <button v-for="v in vessels" :key="v.key" :class="{ on: vessel === v.key }" @click="vessel = v.key">
        {{ v.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="c in criteria" :key="c.key" :class="{ on: criterion === c.key }" @click="criterion = c.key">
        {{ c.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="动脉、毛细血管与静脉的管壁、血流方向及红细胞单行通过示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">三种血管的结构与功能相适应｜判断依据：{{ curCriterion.name }}</text>

      <!-- 动脉 -->
      <g :opacity="dim('artery') ? 0.38 : 1" class="vessel-card" @click="vessel = 'artery'">
        <rect x="12" y="32" width="206" height="272" rx="12" class="panel" :class="{ on: vessel === 'artery' }" />
        <text x="115" y="56" text-anchor="middle" class="acc" font-size="13">动脉</text>
        <text x="115" y="94" text-anchor="middle" :class="criterion === 'direction' ? 'acc' : 'muted'" font-size="10.5">离心：心脏 → 全身</text>
        <rect x="32" y="110" width="166" height="16" rx="3" class="wall-thick" :class="{ hi: criterion === 'wall' }" />
        <rect x="32" y="176" width="166" height="16" rx="3" class="wall-thick" :class="{ hi: criterion === 'wall' }" />
        <rect x="32" y="126" width="166" height="50" class="lumen" />
        <g :class="criterion === 'direction' ? 'arrow-hi' : 'arrow'">
          <line x1="48" y1="151" x2="174" y2="151" />
          <polygon points="174,145 188,151 174,157" />
        </g>
        <text x="115" y="218" text-anchor="middle" class="t" font-size="10">管壁厚、弹性大、管腔较小</text>
        <text x="115" y="238" text-anchor="middle" class="muted" font-size="10">血流速度快，把血液送离心脏</text>
        <text x="115" y="270" text-anchor="middle" class="muted" font-size="9.5">多分布在身体较深处</text>
      </g>

      <!-- 毛细血管 -->
      <g :opacity="dim('capillary') ? 0.38 : 1" class="vessel-card" @click="vessel = 'capillary'">
        <rect x="226" y="32" width="208" height="272" rx="12" class="panel" :class="{ on: vessel === 'capillary' }" />
        <text x="330" y="56" text-anchor="middle" class="acc" font-size="13">毛细血管</text>
        <text x="330" y="94" text-anchor="middle" :class="criterion === 'direction' ? 'acc' : 'muted'" font-size="10.5">连通最小动脉与最小静脉</text>
        <rect x="246" y="126" width="168" height="7" class="wall-thin" :class="{ hi: criterion === 'wall' }" />
        <rect x="246" y="167" width="168" height="7" class="wall-thin" :class="{ hi: criterion === 'wall' }" />
        <rect x="246" y="133" width="168" height="34" class="lumen" />
        <g v-for="(x, i) in [266, 306, 346, 386]" :key="i">
          <rect :x="x" y="127" width="22" height="5" class="cell-layer" />
          <rect :x="x" y="168" width="22" height="5" class="cell-layer" />
        </g>
        <g :class="criterion === 'single' ? 'rbc-hi' : 'rbc'">
          <circle v-for="(x, i) in [274, 314, 354, 394]" :key="i" :cx="x" cy="150" r="10" />
        </g>
        <g v-if="criterion === 'wall'" class="exchange">
          <line x1="290" y1="112" x2="290" y2="132" />
          <line x1="370" y1="168" x2="370" y2="188" />
        </g>
        <text x="330" y="218" text-anchor="middle" class="t" font-size="10">管壁仅一层扁平上皮细胞</text>
        <text x="330" y="238" text-anchor="middle" :class="criterion === 'single' ? 'acc' : 'muted'" font-size="10">红细胞单行通过，血流最慢</text>
        <text x="330" y="270" text-anchor="middle" class="muted" font-size="9.5">物质交换的主要场所</text>
      </g>

      <!-- 静脉 -->
      <g :opacity="dim('vein') ? 0.38 : 1" class="vessel-card" @click="vessel = 'vein'">
        <rect x="442" y="32" width="206" height="272" rx="12" class="panel" :class="{ on: vessel === 'vein' }" />
        <text x="545" y="56" text-anchor="middle" class="acc" font-size="13">静脉</text>
        <text x="545" y="94" text-anchor="middle" :class="criterion === 'direction' ? 'acc' : 'muted'" font-size="10.5">回心：全身 → 心脏</text>
        <rect x="462" y="114" width="166" height="8" rx="3" class="wall-mid" :class="{ hi: criterion === 'wall' }" />
        <rect x="462" y="178" width="166" height="8" rx="3" class="wall-mid" :class="{ hi: criterion === 'wall' }" />
        <rect x="462" y="122" width="166" height="56" class="lumen" />
        <g :class="criterion === 'direction' ? 'arrow-hi' : 'arrow'">
          <polygon points="474,150 488,144 488,156" />
          <line x1="488" y1="150" x2="614" y2="150" />
        </g>
        <path d="M512 122 q14 22 0 40 Z M582 122 q14 22 0 40 Z" class="valve" />
        <text x="545" y="218" text-anchor="middle" class="t" font-size="10">管壁较薄、弹性小、管腔大</text>
        <text x="545" y="238" text-anchor="middle" class="muted" font-size="10">血流较慢，四肢静脉有静脉瓣</text>
        <text x="545" y="270" text-anchor="middle" class="muted" font-size="9.5">静脉瓣防止血液倒流</text>
      </g>

      <!-- 底部判断依据 -->
      <rect x="12" y="314" width="636" height="94" rx="12" class="panel" />
      <text x="26" y="334" class="acc" font-size="11.5">辨别依据 · {{ curCriterion.name }}</text>
      <text x="26" y="356" class="t" font-size="10.5">{{ curCriterion.tip }}</text>
      <text x="26" y="382" class="muted" font-size="10">
        {{ curVessel ? `${curVessel.name}：${curVessel.flow}；${curVessel.wall}；${curVessel.speed}` : '血流方向：心室 → 动脉 → 毛细血管 → 静脉 → 心房；毛细血管是物质交换的场所。' }}
      </text>
      <text x="26" y="398" class="muted" font-size="9.5">提示：动脉、静脉是按血流方向命名的，不是按含氧多少命名（肺动脉流静脉血，肺静脉流动脉血）</text>
    </svg>

    <div class="controls">
      <button class="ctrl primary" @click="reset">重置</button>
      <span class="readout">{{ curVessel ? `聚焦：${curVessel.name} · ${curVessel.dir}` : '聚焦：三种血管对比' }}｜{{ curCriterion.name }}</span>
    </div>

    <div class="row">
      <b>要点：</b>动脉离心、静脉回心、毛细血管连通二者；毛细血管壁仅一层上皮细胞、红细胞单行通过，适于物质交换。
      <span class="readout">{{ curCriterion.tip }}</span>
    </div>
  </div>
</template>

<style scoped>
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.ctrl { background: var(--jb2-bg); border: 1px solid var(--jb2-border); color: var(--jb2-text); border-radius: 9px; padding: 7px 14px; font-size: 12px; cursor: pointer; }
.ctrl.primary { background: var(--jb2-accent-strong); border-color: var(--jb2-accent-strong); color: var(--jb2-white); font-weight: 700; }
.readout { font-size: 12px; color: var(--jb2-muted); }
.bg { fill: var(--jb2-bg); }
.panel { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.panel.on { stroke: var(--jb2-accent-strong); stroke-width: 2.4; }
.t { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.acc { fill: var(--jb2-title); font-weight: 700; }
.vessel-card { cursor: pointer; }
.lumen { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1; }
.wall-thick { fill: var(--jb2-rose-deep); stroke: var(--jb2-rose); stroke-width: 1; }
.wall-thick.hi { stroke: var(--jb2-amber); stroke-width: 2.4; }
.wall-mid { fill: var(--jb2-rose-deep); stroke: var(--jb2-rose); stroke-width: 1; opacity: 0.75; }
.wall-mid.hi { stroke: var(--jb2-amber); stroke-width: 2.4; opacity: 1; }
.wall-thin { fill: var(--jb2-organ); }
.wall-thin.hi { stroke: var(--jb2-amber); stroke-width: 2; }
.cell-layer { fill: var(--jb2-organ-stroke); opacity: 0.6; }
.arrow line { stroke: var(--jb2-amber); stroke-width: 2.4; }
.arrow polygon { fill: var(--jb2-amber); }
.arrow-hi line { stroke: var(--jb2-accent); stroke-width: 4; }
.arrow-hi polygon { fill: var(--jb2-accent); }
.rbc circle { fill: var(--jb2-rose); stroke: var(--jb2-rose-deep); stroke-width: 1.4; }
.rbc-hi circle { fill: var(--jb2-rose); stroke: var(--jb2-amber); stroke-width: 2.8; }
.exchange line { stroke: var(--jb2-green); stroke-width: 2.2; stroke-dasharray: 4 3; }
.valve { fill: var(--jb2-organ-2); stroke: var(--jb2-organ-stroke); stroke-width: 1.4; }
</style>
