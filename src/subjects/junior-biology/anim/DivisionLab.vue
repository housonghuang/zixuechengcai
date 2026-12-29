<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CellKind = 'plant' | 'animal'
const steps = [
  { name: '染色体复制', desc: '分裂前，细胞核中的染色体先复制，数量加倍（由 2 条变成 4 条），每条染色体含两份完全相同的遗传物质。' },
  { name: '染色体均分、核分裂', desc: '染色体分成完全相同的两份，分别移向细胞两极；细胞核由一个分成两个，每份染色体形态、数目完全相同。' },
  { name: '细胞质分成两份', desc: '细胞质分成两份，每份各含一个细胞核，也各含一份与原来完全相同的遗传物质。' },
  { name: '形成两个新细胞', desc: '植物细胞在中央形成新的细胞膜和细胞壁；动物细胞的细胞膜从中央向内凹陷，缢裂成两个新细胞。' }
]

const step = ref(0)
const phase = ref(0)
const playing = ref(false)
const cellKind = ref<CellKind>('plant')
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 2400
let raf = 0
let last = 0

const p = computed(() => phase.value)
const progressPct = computed(() => ((step.value + phase.value) / steps.length) * 100)
const gap = computed(() => 42 + p.value * 60)
const pinch = computed(() => p.value * 54)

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
  phase.value += scalePlaybackDelta(dt, playbackSpeed.value) / STEP_MS
  while (phase.value >= 1) {
    phase.value -= 1
    step.value = (step.value + 1) % steps.length
  }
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
function setStep(i: number) {
  step.value = i
  phase.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  step.value = 0
  phase.value = 0
  cellKind.value = 'plant'
}

onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">细胞通过分裂产生新细胞</span>
      <span class="sub">染色体先复制加倍、再均分进入两个新细胞，新细胞与原细胞遗传物质相同</span>
    </div>

    <div class="picks">
      <button v-for="(s, i) in steps" :key="s.name" :class="{ on: step === i }" @click="setStep(i)">{{ i + 1 }}. {{ s.name }}</button>
      <span class="jb-sep"></span>
      <button :class="{ on: cellKind === 'plant' }" @click="cellKind = 'plant'">植物细胞分裂</button>
      <button :class="{ on: cellKind === 'animal' }" @click="cellKind = 'animal'">动物细胞分裂</button>
    </div>

    <svg viewBox="0 0 660 390" role="img" aria-label="细胞分裂：染色体复制、均分与形成两个新细胞的分步示意图">
      <rect x="0" y="0" width="660" height="390" class="jb-bg" />
      <rect x="14" y="14" width="448" height="342" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">第 {{ step + 1 }} 步 · {{ steps[step].name }}</text>
      <text x="448" y="36" text-anchor="end" class="jb-text" font-size="10">{{ cellKind === 'plant' ? '植物细胞' : '动物细胞' }}</text>

      <!-- 步骤 1：染色体复制 -->
      <template v-if="step === 0">
        <rect v-if="cellKind === 'plant'" x="96" y="70" width="284" height="230" rx="18" class="jb-wall" />
        <ellipse v-else cx="238" cy="185" rx="150" ry="118" class="jb-cell" />
        <circle cx="238" cy="185" r="80" class="jb-nucleus" />
        <text x="238" y="128" text-anchor="middle" class="jb-accent" font-size="11">细胞核</text>
        <!-- 复制前 2 条 -->
        <g v-if="p < 0.45">
          <line x1="206" y1="162" x2="206" y2="208" class="jb-chr blue" />
          <line x1="270" y1="162" x2="270" y2="208" class="jb-chr pink" />
          <text x="238" y="242" text-anchor="middle" class="jb-text" font-size="10">复制前：2 条染色体</text>
        </g>
        <!-- 复制后 4 条（每条含两份相同姐妹染色单体） -->
        <g v-else>
          <g v-for="(c, i) in [{x: 196, cls: 'blue'}, {x: 238, cls: 'pink'}, {x: 280, cls: 'blue'}]" :key="i" :transform="`translate(${c.x} 185)`">
            <path d="M-7 -22 L0 0 L7 -22" :class="['jb-chr', c.cls]" />
            <path d="M-7 22 L0 0 L7 22" :class="['jb-chr', c.cls]" />
            <circle cx="0" cy="0" r="3.5" class="jb-centro" />
          </g>
          <text x="238" y="242" text-anchor="middle" class="jb-text" font-size="10">复制后：染色体数量加倍（2 → 4）</text>
        </g>
        <text x="238" y="330" text-anchor="middle" class="jb-note-svg" font-size="10.5">染色体先复制，遗传物质随之加倍</text>
      </template>

      <!-- 步骤 2：染色体均分，细胞核一分为二 -->
      <template v-else-if="step === 1">
        <rect v-if="cellKind === 'plant'" x="96" y="70" width="284" height="230" rx="18" class="jb-wall" />
        <ellipse v-else cx="238" cy="185" rx="150" ry="118" class="jb-cell" />
        <line x1="238" y1="88" x2="238" y2="282" class="jb-divider" />
        <circle :cx="238 - gap" cy="185" r="52" class="jb-nucleus" />
        <circle :cx="238 + gap" cy="185" r="52" class="jb-nucleus" />
        <g :transform="`translate(${238 - gap} 185)`">
          <line x1="-14" y1="-20" x2="-14" y2="20" class="jb-chr blue" />
          <line x1="14" y1="-20" x2="14" y2="20" class="jb-chr pink" />
        </g>
        <g :transform="`translate(${238 + gap} 185)`">
          <line x1="-14" y1="-20" x2="-14" y2="20" class="jb-chr blue" />
          <line x1="14" y1="-20" x2="14" y2="20" class="jb-chr pink" />
        </g>
        <text x="238" y="330" text-anchor="middle" class="jb-note-svg" font-size="10.5">两份染色体完全相同，分别进入两个新细胞核</text>
      </template>

      <!-- 步骤 3：细胞质分成两份 -->
      <template v-else-if="step === 2">
        <template v-if="cellKind === 'plant'">
          <rect x="96" y="70" width="284" height="230" rx="18" class="jb-wall" />
          <line x1="238" y1="72" x2="238" y2="298" :stroke-dasharray="`${40 + p * 170} 220`" class="jb-plate" />
        </template>
        <template v-else>
          <path :d="`M238 70 Q${238 - pinch} 185 238 300 Q${238 + pinch} 185 238 70 Z`" class="jb-cell" />
        </template>
        <circle cx="170" cy="185" r="44" class="jb-nucleus" />
        <circle cx="306" cy="185" r="44" class="jb-nucleus" />
        <g transform="translate(170 185)">
          <line x1="-12" y1="-17" x2="-12" y2="17" class="jb-chr blue" />
          <line x1="12" y1="-17" x2="12" y2="17" class="jb-chr pink" />
        </g>
        <g transform="translate(306 185)">
          <line x1="-12" y1="-17" x2="-12" y2="17" class="jb-chr blue" />
          <line x1="12" y1="-17" x2="12" y2="17" class="jb-chr pink" />
        </g>
        <text x="238" y="330" text-anchor="middle" class="jb-note-svg" font-size="10.5">细胞质分成两份，每份各含一个细胞核</text>
      </template>

      <!-- 步骤 4：形成两个新细胞 -->
      <template v-else>
        <g :transform="`translate(${-p * 18} 0)`">
          <template v-if="cellKind === 'plant'">
            <rect x="86" y="78" width="140" height="214" rx="14" class="jb-wall" />
            <rect x="94" y="86" width="124" height="198" rx="10" class="jb-cell-in" />
          </template>
          <ellipse v-else cx="156" cy="185" rx="74" ry="104" class="jb-cell" />
          <circle cx="156" cy="185" r="40" class="jb-nucleus" />
          <line x1="146" y1="164" x2="146" y2="206" class="jb-chr blue" />
          <line x1="166" y1="164" x2="166" y2="206" class="jb-chr pink" />
          <text x="156" y="318" text-anchor="middle" class="jb-text" font-size="10">新细胞 ①</text>
        </g>
        <g :transform="`translate(${p * 18} 0)`">
          <template v-if="cellKind === 'plant'">
            <rect x="250" y="78" width="140" height="214" rx="14" class="jb-wall" />
            <rect x="258" y="86" width="124" height="198" rx="10" class="jb-cell-in" />
          </template>
          <ellipse v-else cx="320" cy="185" rx="74" ry="104" class="jb-cell" />
          <circle cx="320" cy="185" r="40" class="jb-nucleus" />
          <line x1="310" y1="164" x2="310" y2="206" class="jb-chr blue" />
          <line x1="330" y1="164" x2="330" y2="206" class="jb-chr pink" />
          <text x="320" y="318" text-anchor="middle" class="jb-text" font-size="10">新细胞 ②</text>
        </g>
        <text x="238" y="342" text-anchor="middle" class="jb-note-svg" font-size="10.5">新细胞与原细胞所含的遗传物质是一样的</text>
      </template>

      <!-- 右侧染色体数量卡 -->
      <rect x="472" y="14" width="174" height="342" rx="12" class="jb-panel" />
      <text x="486" y="38" class="jb-accent" font-size="12">染色体数量变化</text>
      <rect x="484" y="54" width="150" height="52" rx="9" :class="['jb-card', { on: step === 0 }]" />
      <text x="559" y="76" text-anchor="middle" class="jb-text" font-size="10">复制前</text>
      <text x="559" y="96" text-anchor="middle" class="jb-accent" font-size="13">2 条</text>
      <path d="M559 108 L559 124" class="jb-arrow" />
      <rect x="484" y="128" width="150" height="52" rx="9" :class="['jb-card', { on: step === 0 }]" />
      <text x="559" y="150" text-anchor="middle" class="jb-text" font-size="10">复制后（加倍）</text>
      <text x="559" y="170" text-anchor="middle" class="jb-accent" font-size="13">4 条</text>
      <path d="M559 182 L559 198" class="jb-arrow" />
      <rect x="484" y="202" width="150" height="58" rx="9" :class="['jb-card', { on: step >= 1 }]" />
      <text x="559" y="224" text-anchor="middle" class="jb-text" font-size="10">每个新细胞</text>
      <text x="559" y="246" text-anchor="middle" class="jb-accent" font-size="13">2 条（相同）</text>
      <rect x="484" y="278" width="150" height="62" rx="9" class="jb-quote" />
      <text x="559" y="300" text-anchor="middle" class="jb-text" font-size="9.5">染色体由 DNA 和蛋白质组成</text>
      <text x="559" y="318" text-anchor="middle" class="jb-text" font-size="9.5">DNA 是遗传物质</text>
      <text x="559" y="334" text-anchor="middle" class="jb-accent" font-size="9.5">细胞分裂使细胞数目增多</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-btn" @click="togglePlay">{{ playing ? '暂停' : '播放分裂过程' }}</button>
      <button class="jb-chip" @click="setStep((step + 1) % steps.length)">下一步 →</button>
      <button class="jb-chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ steps[step].name }}</b><span class="jb-chip static">第 {{ step + 1 }} / 4 步</span></div>
        <p class="jb-text">{{ steps[step].desc }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>结论与辨析</b><span class="jb-chip static">中考常考</span></div>
        <p class="jb-text">细胞分裂中变化最明显的是染色体：先复制加倍，再平均分成完全相同的两份，分别进入两个新细胞。因此新细胞与原细胞所含的遗传物质相同。</p>
        <p class="jb-note">细胞分裂使细胞数目增多；细胞生长使细胞体积增大；细胞分化形成组织。三者作用不同，不要混淆。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.player {
  --jb-bg: #0b1220; --jb-panel: #0f172a; --jb-text: #e2e8f0;
  --jb-accent: #fbbf24; --jb-line: #334155;
  background: #1e293b; border: 1px solid #334155; border-radius: 16px;
  padding: 16px; margin: 20px 0; color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.jb-sep { width: 1px; height: 18px; background: #334155; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #334155; stroke-width: 1.2; }
.jb-wall { fill: #12243a; stroke: #86efac; stroke-width: 9; }
.jb-cell-in { fill: #12243a; }
.jb-cell { fill: #12243a; stroke: #60a5fa; stroke-width: 3; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 2; }
.jb-chr { fill: none; stroke-width: 6; stroke-linecap: round; }
.jb-chr.blue { stroke: #38bdf8; }
.jb-chr.pink { stroke: #f472b6; }
.jb-centro { fill: #fbbf24; }
.jb-divider { stroke: #fbbf24; stroke-width: 1.8; stroke-dasharray: 6 5; }
.jb-plate { stroke: #fbbf24; stroke-width: 4; }
.jb-note-svg { fill: #fbbf24; }
.jb-card { fill: #111c33; stroke: #334155; stroke-width: 1.2; }
.jb-card.on { fill: #172554; stroke: #3b82f6; stroke-width: 2; }
.jb-arrow { fill: none; stroke: #fbbf24; stroke-width: 2; }
.jb-quote { fill: #111c33; stroke: #0e7490; stroke-width: 1.2; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin-top: 10px; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
.jb-btn { border: 0; border-radius: 9px; padding: 7px 14px; font-size: 12.5px; font-weight: 700; background: #3b82f6; color: #fff; cursor: pointer; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 12px; font-size: 12px; cursor: pointer; }
.jb-chip.static { cursor: default; font-size: 10.5px; padding: 2px 8px; color: #7dd3fc; border-color: #0e7490; background: #0e2a3a; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info p { margin: 7px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.jb-note { margin: 8px 0 0; font-size: 11.5px; color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; line-height: 1.7; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
