<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type PartKey = 'tube' | 'ovary' | 'uterus' | 'lining' | 'placenta' | 'cord' | 'vagina'

const parts: { key: PartKey; name: string; desc: string }[] = [
  { key: 'tube', name: '输卵管', desc: '输送卵细胞的管道，也是精子和卵细胞结合（受精）的场所。' },
  { key: 'ovary', name: '卵巢', desc: '产生卵细胞并分泌雌性激素，是女性的主要生殖器官。' },
  { key: 'uterus', name: '子宫', desc: '胚胎和胎儿发育的场所，肌肉发达，分娩时收缩推动胎儿排出。' },
  { key: 'lining', name: '子宫内膜', desc: '胚泡植入子宫内膜，称为怀孕（着床）；未怀孕时内膜周期性脱落形成月经。' },
  { key: 'placenta', name: '胎盘', desc: '胎儿与母体进行物质交换的器官：母体供给营养物质和氧，胎儿排出二氧化碳等废物。' },
  { key: 'cord', name: '脐带', desc: '连接胎儿与胎盘，是胎儿获取营养和氧、排出废物的通道；胎儿与母体血液并不直接混合。' },
  { key: 'vagina', name: '阴道', desc: '胎儿成熟后经阴道产出，这一过程叫分娩；也是月经排出的通道。' }
]
const stages = [
  { name: '受精', hint: '输卵管中精子与卵细胞结合', tip: '卵巢排出卵细胞，精子与卵细胞在输卵管相遇并结合成受精卵，受精卵是新生命的起点。' },
  { name: '胚泡植入', hint: '胚泡植入子宫内膜（怀孕）', tip: '受精卵不断分裂形成胚泡，缓慢移入子宫并植入子宫内膜，这就是怀孕的开始。' },
  { name: '胚胎发育', hint: '通过胎盘、脐带与母体交换物质', tip: '胚泡中的细胞继续分裂分化形成胚胎、胎儿；胎儿通过胎盘和脐带从母体获得营养物质和氧。' },
  { name: '分娩', hint: '约 38 周成熟，经阴道产出', tip: '胎儿在子宫内发育约 38 周成熟，子宫收缩，胎儿经阴道产出，这个过程叫分娩。' }
]

const part = ref<PartKey>('tube')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const STEP_MS = 2200
const total = stages.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const phase = computed(() => progress.value - Math.floor(progress.value))
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => stages[step.value])
const activePart = computed(() => parts.find((p) => p.key === part.value)!)

function on(key: PartKey) {
  return part.value === key ? 'on' : ''
}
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
function jump(i: number) {
  progress.value = i
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
  part.value = 'tube'
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">人的生殖：受精、胚胎发育与分娩</span>
      <span class="sub">标注生殖器官结构与功能，播放从输卵管受精到胎儿分娩的全过程</span>
    </div>

    <div class="picks">
      <button v-for="p in parts" :key="p.key" type="button" :class="{ on: part === p.key }" @click="part = p.key">
        {{ p.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="(s, i) in stages" :key="s.name" type="button" :class="{ on: step === i }" @click="jump(i)">
        {{ i + 1 }}. {{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="女性生殖系统结构及受精、胚泡植入、胚胎发育与分娩过程示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="rep-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-accent)" />
        </marker>
        <marker id="rep-arrow-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-rose)" />
        </marker>
      </defs>

      <!-- 左：生殖系统示意 -->
      <rect x="14" y="14" width="388" height="290" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">女性生殖系统 · {{ current.name }}</text>
      <text x="388" y="36" text-anchor="end" class="title-txt" font-size="9.5">高亮：{{ activePart.name }}</text>

      <!-- 输卵管 -->
      <path d="M174 108 Q130 74 104 118 M266 108 Q310 74 336 118" class="tube" :class="on('tube')" />
      <circle cx="106" cy="118" r="9" class="fimbria" />
      <circle cx="334" cy="118" r="9" class="fimbria" />
      <!-- 卵巢 -->
      <ellipse cx="86" cy="132" rx="20" ry="28" class="ovary" :class="on('ovary')" />
      <ellipse cx="354" cy="132" rx="20" ry="28" class="ovary" :class="on('ovary')" />
      <circle cx="88" cy="126" r="5" class="follicle" />
      <circle cx="350" cy="138" r="5" class="follicle" />
      <!-- 子宫与子宫内膜 -->
      <path d="M172 104 Q220 86 268 104 L262 206 Q220 228 178 206 Z" class="uterus" :class="on('uterus')" />
      <path d="M182 114 Q220 100 258 114 L252 200 Q220 216 188 200 Z" class="lining" :class="on('lining')" />
      <!-- 阴道 -->
      <path d="M202 216 L202 288 M238 216 L238 288" class="vagina" :class="on('vagina')" />
      <text x="220" y="302" text-anchor="middle" class="muted" font-size="9.5">子宫颈与阴道（胎儿产出通道）</text>

      <!-- 阶段 0：受精 -->
      <g v-if="step === 0">
        <circle :cx="136 - phase * 14" :cy="104" r="8" class="egg" />
        <text x="136" y="88" text-anchor="middle" class="txt" font-size="9">卵细胞</text>
        <g v-for="i in 3" :key="i">
          <path :d="`M${54 + i * 12 + phase * 62} ${96 + i * 8} q-9 -5 -14 4 q6 4 14 -4 Z`" class="sperm" />
        </g>
        <circle cx="152" cy="102" r="14" class="flash" :opacity="0.35 + phase * 0.6" />
        <text x="220" y="146" text-anchor="middle" class="accent" font-size="11.5">精子 + 卵细胞 → 受精卵</text>
        <text x="220" y="166" text-anchor="middle" class="txt" font-size="10">受精场所：输卵管</text>
        <line x1="170" y1="90" x2="152" y2="100" class="leader" />
      </g>

      <!-- 阶段 1：胚泡植入 -->
      <g v-else-if="step === 1">
        <circle :cx="152 + phase * 66" :cy="106 + phase * 14" r="10" class="blast" />
        <g v-for="(a, i) in [0, 60, 120, 180, 240, 300]" :key="i">
          <circle :cx="152 + phase * 66 + 5 * Math.cos((a * Math.PI) / 180)"
            :cy="106 + phase * 14 + 5 * Math.sin((a * Math.PI) / 180)" r="2.2" class="blast-cell" />
        </g>
        <line x1="152" y1="106" x2="220" y2="122" class="move-line" marker-end="url(#rep-arrow)" />
        <text x="220" y="154" text-anchor="middle" class="accent" font-size="11.5">胚泡植入子宫内膜 = 怀孕</text>
        <text x="220" y="174" text-anchor="middle" class="txt" font-size="10">受精卵边分裂边向子宫移动</text>
      </g>

      <!-- 阶段 2：胚胎与胎盘脐带 -->
      <g v-else-if="step === 2">
        <rect x="196" y="104" width="48" height="18" rx="7" class="placenta" :class="on('placenta')" />
        <path d="M220 122 Q212 144 220 164" class="cord" :class="on('cord')" />
        <ellipse cx="220" cy="180" rx="22" ry="16" class="fetus" />
        <circle cx="212" cy="176" r="3" class="fetus-eye" />
        <path d="M210 180 q10 6 20 0" class="fetus-eye" />
        <text x="220" y="208" text-anchor="middle" class="accent" font-size="10">胎儿（约 38 周成熟）</text>
        <line x1="196" y1="112" x2="152" y2="112" class="ex-line" marker-end="url(#rep-arrow)" />
        <text x="148" y="108" text-anchor="end" class="txt" font-size="8.8">营养和氧</text>
        <line x1="244" y1="116" x2="286" y2="116" class="ex-line-r" marker-end="url(#rep-arrow-r)" />
        <text x="290" y="112" class="txt" font-size="8.8">CO₂ 等废物</text>
        <text x="220" y="228" text-anchor="middle" class="muted" font-size="9">经胎盘、脐带与母体进行物质交换</text>
      </g>

      <!-- 阶段 3：分娩 -->
      <g v-else>
        <ellipse :cx="220" :cy="166 + phase * 96" rx="18" ry="13" class="fetus" />
        <path :d="`M220 ${152 + phase * 96} L220 ${132 + phase * 96}`" class="cord" />
        <line x1="268" y1="226" x2="268" y2="282" class="ex-line-r" marker-end="url(#rep-arrow-r)" />
        <text x="276" y="258" class="accent" font-size="10">子宫收缩</text>
        <text x="220" y="146" text-anchor="middle" class="accent" font-size="11.5">胎儿经阴道产出 → 分娩</text>
        <text x="220" y="166" text-anchor="middle" class="txt" font-size="10">一般在母体内发育约 38 周</text>
      </g>

      <!-- 右上：结构说明 -->
      <rect x="414" y="14" width="232" height="170" rx="12" class="panel" />
      <text x="428" y="36" class="accent" font-size="13">结构标注：{{ activePart.name }}</text>
      <text x="428" y="60" class="txt" font-size="10.5">{{ activePart.desc.slice(0, 19) }}</text>
      <text x="428" y="80" class="txt" font-size="10.5">{{ activePart.desc.slice(19, 38) }}</text>
      <text x="428" y="100" class="txt" font-size="10.5">{{ activePart.desc.slice(38, 57) }}</text>
      <text x="428" y="120" class="txt" font-size="10.5">{{ activePart.desc.slice(57) }}</text>
      <line x1="428" y1="134" x2="632" y2="134" class="line" />
      <text x="428" y="154" class="muted" font-size="9.5">男性主要生殖器官：睾丸</text>
      <text x="428" y="172" class="muted" font-size="9.5">产生精子并分泌雄性激素</text>

      <!-- 右下：发育时间线 -->
      <rect x="414" y="194" width="232" height="110" rx="12" class="panel" />
      <text x="428" y="216" class="accent" font-size="13">发育时间线</text>
      <text x="428" y="238" class="txt" font-size="10">受精卵 → 胚泡 → 胚胎 → 胎儿</text>
      <text x="428" y="258" class="txt" font-size="10">胚泡植入子宫内膜：怀孕开始</text>
      <text x="428" y="278" class="txt" font-size="10">胎盘、脐带负责母胎物质交换</text>
      <text x="428" y="296" class="accent" font-size="9.5">约 38 周成熟，经阴道分娩</text>

      <!-- 底部阶段条 -->
      <rect x="14" y="314" width="632" height="94" rx="12" class="panel" />
      <g v-for="(s, i) in stages" :key="s.name" class="clickable" @click="jump(i)">
        <rect :x="24 + i * 155" y="324" width="148" height="42" rx="9" class="chip" :class="{ on: step === i }" />
        <text :x="98 + i * 155" y="341" text-anchor="middle" :class="step === i ? 'accent' : 'txt'" font-size="10.5">
          {{ i + 1 }}. {{ s.name }}
        </text>
        <text :x="98 + i * 155" y="357" text-anchor="middle" class="muted" font-size="8.8">{{ s.hint.slice(0, 11) }}</text>
      </g>
      <text x="28" y="391" class="accent" font-size="10.5">{{ current.tip }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放发育过程' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">阶段 {{ step + 1 }} / {{ total }} · {{ current.name }} · 标注：{{ activePart.name }}</span>
    </div>

    <div class="row">
      <b>结构功能：</b>
      <span>{{ activePart.name }}——{{ activePart.desc }}</span>
    </div>
    <div class="note">受精在输卵管，胚胎发育在子宫，物质交换靠胎盘和脐带；胎儿成熟后经阴道分娩。请科学、正确地认识生殖与发育知识。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.tube { fill: none; stroke: var(--jb2-organ-stroke); stroke-width: 10; stroke-linecap: round; }
.tube.on { stroke: var(--jb2-amber); stroke-width: 14; }
.fimbria { fill: var(--jb2-organ); stroke: var(--jb2-organ-stroke); stroke-width: 1.5; }
.ovary { fill: var(--jb2-organ-2); stroke: var(--jb2-organ-stroke); stroke-width: 2; }
.ovary.on { stroke: var(--jb2-amber); stroke-width: 3.6; }
.follicle { fill: var(--jb2-white); stroke: var(--jb2-organ-stroke); stroke-width: 1; }
.uterus { fill: var(--jb2-organ); stroke: var(--jb2-organ-stroke); stroke-width: 2.4; }
.uterus.on { stroke: var(--jb2-amber); stroke-width: 3.8; }
.lining { fill: var(--jb2-organ-2); stroke: var(--jb2-organ-stroke); stroke-width: 1.3; stroke-dasharray: 4 3; }
.lining.on { stroke: var(--jb2-amber); stroke-width: 3; }
.vagina { fill: none; stroke: var(--jb2-organ-stroke); stroke-width: 7; stroke-linecap: round; }
.vagina.on { stroke: var(--jb2-amber); stroke-width: 10; }
.egg { fill: var(--jb2-white); stroke: var(--jb2-amber); stroke-width: 2; }
.sperm { fill: var(--jb2-cyan); stroke: var(--jb2-blue); stroke-width: 1; }
.flash { fill: var(--jb2-amber); }
.blast { fill: var(--jb2-purple); stroke: var(--jb2-white); stroke-width: 1.5; }
.blast-cell { fill: var(--jb2-white); }
.move-line { stroke: var(--jb2-accent); stroke-width: 2; stroke-dasharray: 5 3; }
.placenta { fill: var(--jb2-rose); stroke: var(--jb2-organ-stroke); stroke-width: 1.6; }
.placenta.on { stroke: var(--jb2-amber); stroke-width: 3; }
.cord { fill: none; stroke: var(--jb2-purple); stroke-width: 4; stroke-linecap: round; }
.cord.on { stroke: var(--jb2-amber); stroke-width: 6; }
.fetus { fill: var(--jb2-organ-2); stroke: var(--jb2-organ-stroke); stroke-width: 1.8; }
.fetus-eye { fill: none; stroke: var(--jb2-organ-stroke); stroke-width: 1.4; stroke-linecap: round; }
.ex-line { stroke: var(--jb2-accent); stroke-width: 2; }
.ex-line-r { stroke: var(--jb2-rose); stroke-width: 2; }
.leader { stroke: var(--jb2-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.line { stroke: var(--jb2-border); stroke-width: 1.3; }
.chip { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; }
.chip.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
