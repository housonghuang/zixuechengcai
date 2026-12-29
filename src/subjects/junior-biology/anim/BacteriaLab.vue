<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type ShapeKey = 'coccus' | 'bacillus' | 'spirillum'
type PartKey = '细胞壁' | '细胞膜' | '细胞质' | 'DNA 集中区域' | '鞭毛' | '荚膜'

const shapes: { key: ShapeKey; name: string; ex: string }[] = [
  { key: 'coccus', name: '球菌', ex: '链球菌' },
  { key: 'bacillus', name: '杆菌', ex: '大肠杆菌、乳酸菌' },
  { key: 'spirillum', name: '螺旋菌', ex: '螺旋菌' }
]
const parts: { key: PartKey; desc: string }[] = [
  { key: '细胞壁', desc: '位于细胞膜外，起保护和支持作用；有些细菌在不良环境下细胞壁增厚形成芽孢。' },
  { key: '细胞膜', desc: '紧贴细胞壁内侧，控制物质进出细胞。' },
  { key: '细胞质', desc: '细胞膜以内的胶状物质，是生命活动进行的场所；细菌一般没有叶绿体。' },
  { key: 'DNA 集中区域', desc: '细菌有遗传物质 DNA，但 DNA 集中在特定区域，没有核膜包被，因此没有成形的细胞核。' },
  { key: '鞭毛', desc: '有些细菌表面有鞭毛，有助于运动；并不是所有细菌都有。' },
  { key: '荚膜', desc: '有些细菌外面有荚膜，对细菌起保护作用；并不是所有细菌都有。' }
]

const timeline = [
  { name: '亲代细菌', tip: '一个细菌：有细胞壁、细胞膜、细胞质和 DNA 集中区域，无成形细胞核。' },
  { name: 'DNA 复制', tip: '环境适宜时，先完成遗传物质复制，出现两份 DNA。' },
  { name: '细胞伸长', tip: '细胞逐渐伸长，两份 DNA 分别移向两端。' },
  { name: '分裂为两个', tip: '细胞从中部缢裂，一个细菌分裂成两个新细菌——分裂生殖。' },
  { name: '形成芽孢', tip: '遇到高温、干旱等不良环境时，个体缩小、细胞壁增厚，形成椭圆形休眠体——芽孢。' },
  { name: '芽孢萌发', tip: '条件适宜时，一个芽孢萌发成一个细菌；芽孢不是生殖细胞，数量并未增加。' }
]

const shape = ref<ShapeKey>('bacillus')
const part = ref<PartKey>('DNA 集中区域')
const playing = ref(false)
const progress = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()

const STEP_MS = 1700
const total = timeline.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const phase = computed(() => progress.value - Math.floor(progress.value))
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => timeline[step.value])
const partDesc = computed(() => parts.find((p) => p.key === part.value)!.desc)
const shapeInfo = computed(() => shapes.find((s) => s.key === shape.value)!)

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / STEP_MS
  if (progress.value >= total) progress.value -= total
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
}
function jump(i: number) {
  progress.value = i
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">细菌：形态、结构与生殖</span>
      <span class="sub">切换球菌/杆菌/螺旋菌并标注结构，播放分裂生殖与芽孢形成过程</span>
    </div>

    <div class="picks">
      <button v-for="s in shapes" :key="s.key" :class="{ on: shape === s.key }" @click="shape = s.key">
        {{ s.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="p in parts" :key="p.key" :class="{ on: part === p.key }" @click="part = p.key">
        {{ p.key }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="细菌三种形态、结构标注及分裂生殖和芽孢形成过程示意图">
      <rect x="0" y="0" width="660" height="420" class="jb-bg" />
      <text x="177" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        {{ shapeInfo.name }}结构模式图 · 高亮：{{ part }}
      </text>
      <text x="500" y="22" text-anchor="middle" class="jb-accent" font-size="13">分裂生殖与芽孢（{{ current.name }}）</text>

      <!-- 左侧：形态与结构 -->
      <rect x="14" y="34" width="326" height="266" rx="12" class="jb-panel" />
      <text x="28" y="54" class="jb-text" font-size="10">细菌都是单细胞；无成形的细胞核（原核生物）</text>

      <!-- 荚膜 -->
      <g v-if="shape === 'bacillus'">
        <rect x="82" y="120" width="164" height="88" rx="44" class="capsule" :class="{ on: part === '荚膜' }" />
        <rect x="92" y="130" width="144" height="68" rx="34" class="cell-wall" :class="{ on: part === '细胞壁' }" />
        <rect x="99" y="137" width="130" height="54" rx="27" class="cell-membrane" :class="{ on: part === '细胞膜' }" />
        <rect x="102" y="140" width="124" height="48" rx="24" class="cytoplasm" :class="{ on: part === '细胞质' }" />
        <path d="M140 164 q14 -14 28 0 q14 14 28 0 q10 -10 16 0" class="dna" :class="{ on: part === 'DNA 集中区域' }" />
      </g>
      <g v-else-if="shape === 'coccus'">
        <circle cx="164" cy="164" r="68" class="capsule" :class="{ on: part === '荚膜' }" />
        <circle cx="164" cy="164" r="58" class="cell-wall" :class="{ on: part === '细胞壁' }" />
        <circle cx="164" cy="164" r="51" class="cell-membrane" :class="{ on: part === '细胞膜' }" />
        <circle cx="164" cy="164" r="46" class="cytoplasm" :class="{ on: part === '细胞质' }" />
        <path d="M138 164 q10 -18 24 -4 q14 14 26 -2 q8 -10 14 4" class="dna" :class="{ on: part === 'DNA 集中区域' }" />
      </g>
      <g v-else>
        <path d="M84 164 q20 -44 40 0 t40 0 t40 0 t40 0" class="spiral capsule" :class="{ on: part === '荚膜' }" />
        <path d="M84 164 q20 -36 40 0 t40 0 t40 0 t40 0" class="spiral cell-wall" :class="{ on: part === '细胞壁' }" />
        <path d="M84 164 q20 -27 40 0 t40 0 t40 0 t40 0" class="spiral cell-membrane" :class="{ on: part === '细胞膜' }" />
        <path d="M84 164 q20 -16 40 0 t40 0 t40 0 t40 0" class="spiral cytoplasm" :class="{ on: part === '细胞质' }" />
        <path d="M130 162 q14 -12 26 0 q12 12 26 0" class="dna" :class="{ on: part === 'DNA 集中区域' }" />
      </g>
      <!-- 鞭毛 -->
      <path d="M246 164 q30 -22 52 -4 q22 18 42 -6" class="flagellum" :class="{ on: part === '鞭毛' }" />
      <text x="28" y="270" class="jb-text" font-size="10">代表：{{ shapeInfo.ex }}　｜　有些细菌有鞭毛、荚膜</text>
      <text x="28" y="288" class="jb-accent" font-size="10">基本结构：细胞壁、细胞膜、细胞质、DNA 集中区域</text>

      <!-- 结构引线 -->
      <g class="labels">
        <line x1="112" y1="130" x2="42" y2="92" class="jb-line" />
        <text x="28" y="88" class="jb-text" font-size="9.5">荚膜</text>
        <line x1="112" y1="142" x2="42" y2="116" class="jb-line" />
        <text x="28" y="112" class="jb-text" font-size="9.5">细胞壁</text>
        <line x1="112" y1="156" x2="42" y2="140" class="jb-line" />
        <text x="28" y="136" class="jb-text" font-size="9.5">细胞膜</text>
        <line x1="128" y1="180" x2="42" y2="212" class="jb-line" />
        <text x="28" y="226" class="jb-text" font-size="9.5">细胞质</text>
        <line x1="170" y1="164" x2="132" y2="238" class="jb-line" />
        <text x="108" y="252" class="jb-text" font-size="9.5">DNA 集中区域</text>
        <line x1="310" y1="158" x2="302" y2="112" class="jb-line" />
        <text x="262" y="104" class="jb-text" font-size="9.5">鞭毛</text>
      </g>

      <!-- 右侧：分裂生殖与芽孢播放区 -->
      <rect x="352" y="34" width="294" height="266" rx="12" class="jb-panel" />
      <text x="499" y="56" text-anchor="middle" class="jb-text" font-size="10.5">{{ current.tip.slice(0, 24) }}</text>

      <template v-if="step === 0">
        <g transform="translate(499 156)">
          <rect x="-66" y="-34" width="132" height="68" rx="34" class="cell-wall" />
          <rect x="-58" y="-26" width="116" height="52" rx="26" class="cytoplasm" />
          <path d="M-30 0 q12 -14 24 0 q12 14 24 0 q10 -10 18 0" class="dna" />
        </g>
        <text x="499" y="228" text-anchor="middle" class="jb-accent" font-size="11">一个亲代细菌</text>
      </template>

      <template v-else-if="step === 1">
        <g transform="translate(499 156)">
          <rect x="-66" y="-34" width="132" height="68" rx="34" class="cell-wall" />
          <rect x="-58" y="-26" width="116" height="52" rx="26" class="cytoplasm" />
          <path d="M-42 0 q10 -14 20 0 q10 14 20 0" class="dna" />
          <path d="M2 0 q10 -14 20 0 q10 14 20 0" class="dna" />
        </g>
        <text x="499" y="228" text-anchor="middle" class="jb-accent" font-size="11">DNA 复制 → 两份遗传物质</text>
        <text x="499" y="250" text-anchor="middle" class="jb-text" font-size="10">复制后遗传物质加倍</text>
      </template>

      <template v-else-if="step === 2">
        <g transform="translate(499 156)">
          <rect :x="-66 - phase * 26" y="-34" :width="132 + phase * 52" height="68" rx="34" class="cell-wall" />
          <rect :x="-58 - phase * 26" y="-26" :width="116 + phase * 52" height="52" rx="26" class="cytoplasm" />
          <path :d="`M${-96 - phase * 20} 0 q10 -12 20 0 q10 12 20 0`" class="dna" />
          <path :d="`M${26 + phase * 20} 0 q10 -12 20 0 q10 12 20 0`" class="dna" />
          <line x1="0" y1="-30" x2="0" y2="30" class="split-line" :opacity="phase" />
        </g>
        <text x="499" y="228" text-anchor="middle" class="jb-accent" font-size="11">细胞伸长，两份 DNA 分开</text>
      </template>

      <template v-else-if="step === 3">
        <g :transform="`translate(${499 - 16 - phase * 42} 156)`">
          <rect x="-52" y="-30" width="104" height="60" rx="30" class="cell-wall" />
          <rect x="-44" y="-22" width="88" height="44" rx="22" class="cytoplasm" />
          <path d="M-22 0 q10 -12 20 0 q10 12 20 0" class="dna" />
        </g>
        <g :transform="`translate(${499 + 16 + phase * 42} 156)`">
          <rect x="-52" y="-30" width="104" height="60" rx="30" class="cell-wall" />
          <rect x="-44" y="-22" width="88" height="44" rx="22" class="cytoplasm" />
          <path d="M-22 0 q10 -12 20 0 q10 12 20 0" class="dna" />
        </g>
        <text x="499" y="228" text-anchor="middle" class="jb-accent" font-size="11">缢裂 → 两个新细菌（分裂生殖）</text>
        <text x="499" y="250" text-anchor="middle" class="jb-text" font-size="10">一个变两个，数量增加</text>
      </template>

      <template v-else-if="step === 4">
        <text x="499" y="96" text-anchor="middle" class="jb-text" font-size="10">高温、干旱、低温等不良环境</text>
        <g transform="translate(499 160)">
          <rect x="-66" y="-34" width="132" height="68" rx="34" class="cell-wall" opacity="0.35" />
          <ellipse :rx="26 + phase * 8" :ry="36 + phase * 4" class="spore" />
          <text y="4" text-anchor="middle" class="jb-text" font-size="10">芽孢</text>
        </g>
        <text x="499" y="228" text-anchor="middle" class="jb-accent" font-size="11">个体缩小、细胞壁增厚 → 芽孢</text>
        <text x="499" y="250" text-anchor="middle" class="jb-text" font-size="10">芽孢是休眠体，不是生殖细胞</text>
      </template>

      <template v-else>
        <text x="499" y="96" text-anchor="middle" class="jb-text" font-size="10">温度、水分等条件适宜</text>
        <g transform="translate(499 162)">
          <ellipse :rx="30 - phase * 12" :ry="38 - phase * 8" class="spore" :opacity="1 - phase * 0.7" />
          <rect :x="-30 - phase * 36" :y="-18 - phase * 16" :width="60 + phase * 72" :height="36 + phase * 32"
            :rx="18 + phase * 16" class="cell-wall" :opacity="phase" />
          <path d="M-25 0 q10 -12 20 0 q10 12 20 0" class="dna" :opacity="phase" />
        </g>
        <text x="499" y="228" text-anchor="middle" class="jb-accent" font-size="11">一个芽孢萌发成一个细菌</text>
        <text x="499" y="250" text-anchor="middle" class="jb-text" font-size="10">数量未增加，所以芽孢不属于繁殖</text>
      </template>

      <!-- 时间轴与进度条 -->
      <rect x="14" y="312" width="632" height="96" rx="12" class="jb-panel" />
      <g v-for="(t, i) in timeline" :key="t.name" class="step-chip" @click="jump(i)">
        <rect :x="22 + i * 103" y="324" width="97" height="40" rx="8" class="chip-bg" :class="{ on: step === i }" />
        <text :x="70 + i * 103" y="341" text-anchor="middle" :class="step === i ? 'jb-accent' : 'jb-text'" font-size="9.5">
          {{ i + 1 }}. {{ t.name }}
        </text>
        <text :x="70 + i * 103" y="356" text-anchor="middle" class="jb-text" font-size="8">
          {{ i === 3 ? '分裂生殖' : i === 4 ? '休眠体' : i === 5 ? '萌发' : '' }}
        </text>
      </g>
      <text x="28" y="386" class="jb-accent" font-size="10">{{ current.tip }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>

    <div class="controls">
      <button class="btn" @click="togglePlay">{{ playing ? '暂停' : '播放分裂与芽孢' }}</button>
      <button class="jb-chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>结构标注：{{ part }}</b>
          <span class="jb-chip">{{ shapeInfo.name }}</span>
        </div>
        <p class="feature">{{ partDesc }}</p>
        <p class="jb-note"><b>最突出特点：</b>细菌有 DNA 集中区域，但没有成形的细胞核，属于原核生物；没有叶绿体，大多数利用现成有机物生活。</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>生殖与休眠</b><span class="jb-chip">{{ current.name }}</span></div>
        <p class="feature">{{ current.tip }}</p>
        <p class="feature"><b>分裂生殖：</b>一个细菌分裂成两个新细菌，条件适宜时繁殖极快，所以食物在温暖潮湿处容易腐败。</p>
        <p class="jb-note"><b>易错提醒：</b>芽孢是细菌度过不良环境的休眠体，不是生殖细胞，也不是繁殖方式；高温灭菌常以杀死芽孢为彻底灭菌的标志。</p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>点击形态与结构按钮观察高亮，点击“播放分裂与芽孢”观看全过程，可用倍速控件与进度条下方时间轴定位各阶段。</p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #64748b; stroke-width: 1; stroke-dasharray: 3 2; }
.capsule { fill: #422006; stroke: #fb923c; stroke-width: 1.6; stroke-dasharray: 6 3; }
.capsule.on { fill: #b45309; stroke: #fde68a; stroke-width: 3; }
.cell-wall { fill: #78350f; stroke: #fbbf24; stroke-width: 2.4; }
.cell-wall.on { fill: #b45309; stroke: #fde047; stroke-width: 3.6; }
.cell-membrane { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 1.8; }
.cell-membrane.on { fill: #1d4ed8; stroke: #bfdbfe; stroke-width: 3; }
.cytoplasm { fill: #0e7490; opacity: 0.7; }
.cytoplasm.on { fill: #0891b2; stroke: #a5f3fc; stroke-width: 2.6; opacity: 1; }
.dna { fill: none; stroke: #f472b6; stroke-width: 3; stroke-linecap: round; }
.dna.on { stroke: #fde047; stroke-width: 4.6; }
.flagellum { fill: none; stroke: #4ade80; stroke-width: 2.4; stroke-linecap: round; }
.flagellum.on { stroke: #fde047; stroke-width: 4; }
.spiral { fill: none; stroke-linecap: round; }
.spiral.cell-wall { stroke-width: 16; }
.spiral.cell-membrane { stroke-width: 10; }
.spiral.capsule { stroke-width: 24; stroke-dasharray: 8 4; }
.spiral.cytoplasm { stroke-width: 6; }
.split-line { stroke: #fb7185; stroke-width: 2; stroke-dasharray: 4 3; }
.spore { fill: #7c2d12; stroke: #fbbf24; stroke-width: 3; }
.step-chip { cursor: pointer; }
.chip-bg { fill: #0b1220; stroke: #334155; stroke-width: 1; }
.chip-bg.on { fill: #172554; stroke: #fbbf24; stroke-width: 1.8; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin: 6px 10px 0; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; border-radius: 999px; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.btn { border: 0; border-radius: 9px; padding: 7px 14px; font-size: 12.5px; font-weight: 700; background: #3b82f6; color: #fff; cursor: pointer; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 7px 12px; font-size: 12px; cursor: pointer; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info .jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; cursor: default; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
