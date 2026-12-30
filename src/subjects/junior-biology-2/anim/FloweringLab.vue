<script setup lang="ts">
import { computed, ref } from 'vue'

type Pollination = 'self' | 'cross'
type Phase = 'pollination' | 'fertilization' | 'fruit'

const modes: { key: Pollination; name: string; desc: string }[] = [
  { key: 'self', name: '自花传粉', desc: '同一朵花的花粉落到同一朵花的柱头上，如豌豆、小麦。' },
  { key: 'cross', name: '异花传粉', desc: '一朵花的花粉落到另一朵花的柱头上，常借助昆虫或风力。' }
]
const phases: { key: Phase; name: string; tip: string }[] = [
  { key: 'pollination', name: '1. 传粉', tip: '花粉从花药落到雌蕊柱头上的过程叫传粉，分自花传粉和异花传粉。' },
  { key: 'fertilization', name: '2. 受精', tip: '花粉萌发长出花粉管，精子沿花粉管到达胚珠，与卵细胞结合成受精卵。' },
  { key: 'fruit', name: '3. 果实与种子形成', tip: '受精完成后，子房发育成果实，胚珠发育成种子，受精卵发育成胚。' }
]
const mappings = [
  { from: '子房', to: '果实' },
  { from: '子房壁', to: '果皮' },
  { from: '胚珠', to: '种子' },
  { from: '珠被', to: '种皮' },
  { from: '受精卵', to: '胚' }
]

const mode = ref<Pollination>('self')
const phase = ref<Phase>('pollination')
const activeMode = computed(() => modes.find((m) => m.key === mode.value)!)
const activePhase = computed(() => phases.find((p) => p.key === phase.value)!)

function reset() {
  mode.value = 'self'
  phase.value = 'pollination'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">开花和结果：传粉、受精与果实形成</span>
      <span class="sub">切换自花/异花传粉与三个发育阶段，观察花粉管、受精及子房发育成果实</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="mode = m.key">
        {{ m.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="p in phases" :key="p.key" type="button" :class="{ on: phase === p.key }" @click="phase = p.key">
        {{ p.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="花的结构、自花与异花传粉、花粉管受精及子房发育成果实示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="flo-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-amber)" />
        </marker>
      </defs>

      <!-- 左：花与传粉受精 -->
      <rect x="14" y="14" width="366" height="296" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">花的结构与{{ activeMode.name }}</text>
      <text x="366" y="36" text-anchor="end" class="title-txt" font-size="10">{{ activePhase.name }}</text>

      <!-- 主花（雌蕊、雄蕊、花瓣、萼片） -->
      <g transform="translate(212 0)">
        <ellipse cx="-46" cy="154" rx="22" ry="52" class="petal" transform="rotate(-28 -46 154)" />
        <ellipse cx="46" cy="154" rx="22" ry="52" class="petal" transform="rotate(28 46 154)" />
        <ellipse cx="-24" cy="148" rx="18" ry="46" class="petal" transform="rotate(-12 -24 148)" />
        <ellipse cx="24" cy="148" rx="18" ry="46" class="petal" transform="rotate(12 24 148)" />
        <path d="M0 250 L0 238 M-18 250 q18 -12 36 0" class="sepal" />
        <!-- 雄蕊：花药 + 花丝 -->
        <g v-for="(dx, i) in [-52, -34, 34, 52]" :key="i">
          <path :d="`M${dx * 0.45} 240 Q${dx * 0.8} 180 ${dx} 128`" class="filament" />
          <ellipse :cx="dx" cy="122" rx="9" ry="6" class="anther" />
        </g>
        <!-- 雌蕊：柱头、花柱、子房 -->
        <ellipse cx="0" cy="104" rx="14" ry="8" class="stigma" />
        <path d="M0 112 L0 178" class="style" />
        <g v-if="phase !== 'fruit'">
          <ellipse cx="0" cy="206" rx="34" ry="30" class="ovary" />
          <circle cx="-11" cy="206" r="8" class="ovule" />
          <circle cx="11" cy="206" r="8" class="ovule" />
          <text x="0" y="274" text-anchor="middle" class="muted" font-size="9.5">子房（内有胚珠）</text>
        </g>
        <g v-else>
          <ellipse cx="0" cy="206" rx="44" ry="38" class="fruit" />
          <ellipse cx="-12" cy="206" rx="8" ry="11" class="seed" />
          <ellipse cx="12" cy="206" rx="8" ry="11" class="seed" />
          <text x="0" y="274" text-anchor="middle" class="accent" font-size="10">果实（内含种子）</text>
        </g>

        <!-- 传粉箭头与花粉 -->
        <g v-if="phase === 'pollination'">
          <path v-if="mode === 'self'" d="M-52 122 Q-36 84 -6 102" class="pollen-line" marker-end="url(#flo-arrow)" />
          <path v-else d="M-146 122 Q-80 62 -6 102" class="pollen-line" marker-end="url(#flo-arrow)" />
          <circle v-for="(p, i) in [-52, -34, 34, 52]" :key="i" :cx="p" cy="122" r="3" class="pollen" />
          <text x="0" y="80" text-anchor="middle" class="accent" font-size="10">
            {{ mode === 'self' ? '同朵花：花药 → 柱头' : '异朵花：花粉 → 柱头' }}
          </text>
        </g>

        <!-- 花粉管与受精 -->
        <g v-if="phase === 'fertilization'">
          <path d="M0 108 L0 198" class="pollen-tube" />
          <circle cx="0" cy="196" r="5" class="sperm" />
          <text x="0" y="80" text-anchor="middle" class="accent" font-size="10">花粉管伸长到达胚珠</text>
          <text x="0" y="286" text-anchor="middle" class="accent" font-size="9.5">精子 + 卵细胞 → 受精卵</text>
        </g>
      </g>

      <!-- 异花传粉的第二朵花 -->
      <g v-if="mode === 'cross' && phase === 'pollination'">
        <path d="M52 212 L52 194" class="filament" />
        <ellipse cx="52" cy="188" rx="9" ry="6" class="anther" />
        <ellipse cx="52" cy="228" rx="18" ry="15" class="petal" />
        <text x="52" y="258" text-anchor="middle" class="muted" font-size="9">另一朵花</text>
      </g>

      <!-- 结构标注 -->
      <text x="28" y="66" class="txt" font-size="9.5">柱头</text>
      <line x1="56" y1="64" x2="200" y2="104" class="leader" />
      <text x="28" y="156" class="txt" font-size="9.5">花药（雄蕊）</text>
      <line x1="106" y1="152" x2="160" y2="122" class="leader" />
      <text x="28" y="242" class="txt" font-size="9.5">花丝</text>
      <line x1="66" y1="238" x2="178" y2="192" class="leader" />
      <text x="366" y="242" text-anchor="end" class="txt" font-size="9.5">花瓣</text>
      <line x1="326" y1="238" x2="268" y2="170" class="leader" />
      <text x="28" y="294" class="muted" font-size="9.5">花的主要结构：雄蕊和雌蕊（与果实和种子的形成有直接关系）</text>

      <!-- 右上：发育对照 -->
      <rect x="392" y="14" width="254" height="296" rx="12" class="panel" />
      <text x="406" y="36" class="accent" font-size="13">受精后的发育对照</text>
      <text x="406" y="56" class="muted" font-size="9.5">传粉和受精是形成果实与种子的前提</text>
      <g v-for="(m, i) in mappings" :key="m.from" :class="phase === 'fruit' ? 'on-row' : ''">
        <rect x="406" :y="70 + i * 40" width="226" height="32" rx="8" class="map-row" />
        <text x="422" :y="90 + i * 40" class="txt" font-size="11">{{ m.from }}</text>
        <line x1="480" :y1="86 + i * 40" x2="546" :y2="86 + i * 40" class="map-line" marker-end="url(#flo-arrow)" />
        <text x="560" :y="90 + i * 40" class="accent" font-size="11">{{ m.to }}</text>
      </g>
      <text x="406" y="292" class="title-txt" font-size="9.5">易错：胚珠发育成种子，不是果实</text>

      <!-- 底部 -->
      <rect x="14" y="320" width="632" height="88" rx="12" class="panel" />
      <text x="28" y="342" class="accent" font-size="11.5">{{ activeMode.name }}：{{ activeMode.desc }}</text>
      <text x="28" y="368" class="txt" font-size="10.5">{{ activePhase.tip }}</text>
      <text x="28" y="392" class="muted" font-size="9.5">点击「传粉 / 受精 / 果实与种子形成」逐步观察，异花传粉常靠昆虫或风力完成。</text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">传粉：{{ activeMode.name }} · 阶段：{{ activePhase.name }}</span>
    </div>

    <div class="row">
      <b>发育关系：</b>
      <span>子房→果实，子房壁→果皮，胚珠→种子，珠被→种皮，受精卵→胚。花的主要结构是雄蕊和雌蕊。</span>
    </div>
    <div class="note">传粉不足会造成果实产量下降，农业生产上可用人工辅助授粉弥补；果实由果皮和种子组成。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.petal { fill: var(--jb2-rose-deep); stroke: var(--jb2-rose); stroke-width: 1.6; opacity: 0.85; }
.sepal { fill: none; stroke: var(--jb2-green); stroke-width: 2.4; stroke-linecap: round; }
.filament { fill: none; stroke: var(--jb2-green); stroke-width: 2; }
.anther { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); stroke-width: 1.2; }
.stigma { fill: var(--jb2-green); stroke: var(--jb2-green-deep); stroke-width: 1.4; }
.style { fill: none; stroke: var(--jb2-green); stroke-width: 3.4; }
.ovary { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 2; }
.ovule { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); stroke-width: 1.2; }
.fruit { fill: var(--jb2-rose); stroke: var(--jb2-rose-deep); stroke-width: 2; }
.seed { fill: var(--jb2-amber-deep); stroke: var(--jb2-amber); stroke-width: 1.4; }
.pollen { fill: var(--jb2-amber); }
.pollen-line { fill: none; stroke: var(--jb2-amber); stroke-width: 2; stroke-dasharray: 5 3; }
.pollen-tube { fill: none; stroke: var(--jb2-cyan); stroke-width: 3; stroke-dasharray: 4 3; }
.sperm { fill: var(--jb2-cyan); }
.leader { stroke: var(--jb2-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.map-row { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; }
.on-row .map-row { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); }
.map-line { stroke: var(--jb2-amber); stroke-width: 1.8; }
.controls { margin-top: 8px; }
</style>
