<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type ModeKey = 'structure' | 'food' | 'taxis'
type PartKey = 'cilia' | 'pellicle' | 'groove' | 'vacuole' | 'contractile' | 'anal' | 'nucleus'
type StimulusKey = 'salt' | 'juice' | 'control'

const modes: { key: ModeKey; name: string }[] = [
  { key: 'structure', name: '结构标注' },
  { key: 'food', name: '食物泡形成' },
  { key: 'taxis', name: '趋性实验' }
]
const parts: { key: PartKey; name: string; func: string }[] = [
  { key: 'cilia', name: '纤毛', func: '体表密生纤毛，靠纤毛的摆动在水中旋转前进。' },
  { key: 'pellicle', name: '表膜', func: '相当于细胞膜，氧的摄入和二氧化碳的排出都通过表膜完成。' },
  { key: 'groove', name: '口沟', func: '细菌和微小的浮游植物等食物由口沟进入体内。' },
  { key: 'vacuole', name: '食物泡', func: '食物在细胞质内形成食物泡，随着细胞质流动，其中的食物逐渐被消化。' },
  { key: 'contractile', name: '伸缩泡', func: '收集管和伸缩泡把体内多余的水分和废物收集起来，排到体外。' },
  { key: 'anal', name: '胞肛', func: '不能消化的食物残渣，从胞肛排出体外。' },
  { key: 'nucleus', name: '细胞核', func: '有大核和小核，含遗传物质，是细胞生命活动的控制中心。' }
]
const foodStages = [
  { name: '① 食物进入口沟', desc: '细菌等食物随水流由口沟进入草履虫体内。' },
  { name: '② 形成食物泡', desc: '食物在口沟下端被包入细胞质，形成食物泡。' },
  { name: '③ 随细胞质流动消化', desc: '食物泡随细胞质流动，其中的食物逐渐被消化吸收。' },
  { name: '④ 残渣由胞肛排出', desc: '不能消化的食物残渣由胞肛排出体外。' }
]
const stimuli: { key: StimulusKey; name: string; result: string }[] = [
  { key: 'salt', name: '食盐（有害刺激）', result: '草履虫逃离食盐一侧，游向清水一侧：逃避有害刺激。' },
  { key: 'juice', name: '肉汁（有利刺激）', result: '草履虫游向肉汁一侧：趋向有利刺激。' },
  { key: 'control', name: '清水对照', result: '两侧都是清水，草履虫在两滴培养液中分布大致均匀。' }
]

const mode = ref<ModeKey>('structure')
const activePart = ref<PartKey>('groove')
const stimulus = ref<StimulusKey>('salt')
const t = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6000
let raf = 0
let last = 0

const currentPart = computed(() => parts.find((p) => p.key === activePart.value)!)
const foodStage = computed(() => Math.min(3, Math.floor(t.value * 4)))
const progressPct = computed(() => t.value * 100)
const foodX = computed(() => {
  if (t.value < 0.25) return 244 + (t.value / 0.25) * 42
  if (t.value < 0.5) return 286 + ((t.value - 0.25) / 0.25) * 10
  if (t.value < 0.8) return 296 - ((t.value - 0.5) / 0.3) * 50
  return 246 - ((t.value - 0.8) / 0.2) * 22
})
const foodY = computed(() => {
  if (t.value < 0.25) return 206
  if (t.value < 0.5) return 206 + ((t.value - 0.25) / 0.25) * 22
  if (t.value < 0.8) return 228 - Math.sin(((t.value - 0.5) / 0.3) * Math.PI) * 58
  return 228 + ((t.value - 0.8) / 0.2) * 36
})
const taxisX = computed(() => {
  if (stimulus.value === 'control') return 200 + Math.sin(t.value * Math.PI * 2) * 34
  const leftToRight = stimulus.value === 'salt'
  const p = Math.min(1, Math.max(0, (t.value - 0.1) / 0.75))
  return leftToRight ? 146 + p * 210 : 356 - p * 210
})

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
  t.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (t.value >= 1) t.value -= 1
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
function setMode(m: ModeKey) {
  mode.value = m
  t.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'structure'
  activePart.value = 'groove'
  stimulus.value = 'salt'
  t.value = 0
}

onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">单细胞生物 · 草履虫</span>
      <span class="sub">结构标注、食物泡形成过程与食盐/肉汁趋性实验，认识单细胞生物独立完成生命活动</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" :class="{ on: mode === m.key }" @click="setMode(m.key)">{{ m.name }}</button>
      <span class="jb-sep"></span>
      <template v-if="mode === 'structure'">
        <button v-for="p in parts" :key="p.key" :class="{ on: activePart === p.key }" @click="activePart = p.key">{{ p.name }}</button>
      </template>
      <template v-else-if="mode === 'food'">
        <button v-for="(s, i) in foodStages" :key="s.name" :class="{ on: foodStage === i }" @click="t = i * 0.25 + 0.02">{{ s.name.slice(0, 6) }}</button>
      </template>
      <template v-else>
        <button v-for="s in stimuli" :key="s.key" :class="{ on: stimulus === s.key }" @click="stimulus = s.key; t = 0">{{ s.name }}</button>
      </template>
    </div>

    <svg viewBox="0 0 660 400" role="img" aria-label="草履虫结构标注、食物泡形成与趋性实验示意图">
      <rect x="0" y="0" width="660" height="400" class="jb-bg" />
      <rect x="14" y="14" width="446" height="352" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">{{ modes.find((m) => m.key === mode)!.name }}</text>
      <text x="446" y="36" text-anchor="end" class="jb-text" font-size="10">单细胞生物 · 一个细胞完成全部生命活动</text>

      <!-- 模式一 / 二：草履虫本体 -->
      <template v-if="mode !== 'taxis'">
        <!-- 纤毛（绕体一圈短线） -->
        <g :class="['jb-part', { on: activePart === 'cilia' && mode === 'structure' }]" @click="mode = 'structure'; activePart = 'cilia'">
          <line
            v-for="i in 36"
            :key="i"
            :x1="222 + 126 * Math.cos((i * 10 * Math.PI) / 180)"
            :y1="204 + 74 * Math.sin((i * 10 * Math.PI) / 180)"
            :x2="222 + 140 * Math.cos((i * 10 * Math.PI) / 180)"
            :y2="204 + 86 * Math.sin((i * 10 * Math.PI) / 180)"
            class="jb-cilia"
          />
        </g>
        <!-- 表膜 / 细胞质轮廓（草履虫鞋底形） -->
        <g :class="['jb-part', { on: activePart === 'pellicle' && mode === 'structure' }]" @click="mode = 'structure'; activePart = 'pellicle'">
          <path d="M108 204 Q108 148 174 136 Q230 124 286 136 Q342 148 340 204 Q338 260 276 272 Q218 284 160 268 Q108 254 108 204 Z" class="jb-pellicle" />
        </g>
        <!-- 口沟 -->
        <g :class="['jb-part', { on: activePart === 'groove' && mode === 'structure' }]" @click="mode = 'structure'; activePart = 'groove'">
          <path d="M264 144 Q246 178 252 206 Q258 224 278 228" class="jb-groove" />
          <text x="292" y="158" class="jb-text" font-size="10">口沟</text>
        </g>
        <!-- 食物泡（结构模式显示静态泡，食物模式显示移动泡） -->
        <g :class="['jb-part', { on: activePart === 'vacuole' && mode === 'structure' }]" @click="mode = 'structure'; activePart = 'vacuole'">
          <circle v-if="mode === 'structure'" cx="268" cy="230" r="14" class="jb-foodvac" />
          <circle v-if="mode === 'structure'" cx="214" cy="176" r="10" class="jb-foodvac" />
          <circle v-if="mode === 'food'" :cx="foodX" :cy="foodY" :r="t < 0.25 ? 6 : 15 - t * 5" class="jb-foodvac" />
          <circle v-if="mode === 'food' && t >= 0.25 && t < 0.8" cx="196" cy="208" r="10" class="jb-foodvac" />
        </g>
        <!-- 伸缩泡（前后各一，放射状收集管） -->
        <g :class="['jb-part', { on: activePart === 'contractile' && mode === 'structure' }]" @click="mode = 'structure'; activePart = 'contractile'">
          <g v-for="c in [{x: 146, y: 188}, {x: 304, y: 222}]" :key="c.x">
            <circle :cx="c.x" :cy="c.y" r="12" class="jb-contractile" />
            <line v-for="(a, i) in [0, 45, 90, 135, 180, 225, 270, 315]" :key="i" :x1="c.x" :y1="c.y" :x2="c.x + 22 * Math.cos((a * Math.PI) / 180)" :y2="c.y + 22 * Math.sin((a * Math.PI) / 180)" class="jb-collect" />
          </g>
        </g>
        <!-- 细胞核（大核、小核） -->
        <g :class="['jb-part', { on: activePart === 'nucleus' && mode === 'structure' }]" @click="mode = 'structure'; activePart = 'nucleus'">
          <ellipse cx="212" cy="214" rx="24" ry="18" class="jb-nucleus" />
          <circle cx="238" cy="204" r="7" class="jb-small-nuc" />
        </g>
        <!-- 胞肛 -->
        <g :class="['jb-part', { on: activePart === 'anal' && mode === 'structure' }]" @click="mode = 'structure'; activePart = 'anal'">
          <path d="M234 266 Q242 278 252 272" class="jb-anal" />
          <circle cx="248" cy="278" r="4" class="jb-waste-dot" />
          <text x="270" y="282" class="jb-text" font-size="10">胞肛</text>
        </g>

        <!-- 食物模式：动态食物颗粒与残渣 -->
        <template v-if="mode === 'food'">
          <g v-if="t < 0.25">
            <circle :cx="200 + (t / 0.25) * 64" :cy="150 + (t / 0.25) * 56" r="5" class="jb-bacteria" />
            <text x="268" y="122" text-anchor="middle" class="jb-accent" font-size="10">细菌随水流进入口沟</text>
          </g>
          <g v-if="t >= 0.8">
            <circle :cx="246 - ((t - 0.8) / 0.2) * 14" :cy="268 + ((t - 0.8) / 0.2) * 26" r="4" class="jb-waste-dot" />
            <text x="290" y="316" text-anchor="middle" class="jb-accent" font-size="10">残渣由胞肛排出</text>
          </g>
          <text x="224" y="344" text-anchor="middle" class="jb-text" font-size="10.5">{{ foodStages[foodStage].desc }}</text>
        </template>
        <text v-else x="224" y="344" text-anchor="middle" class="jb-text" font-size="10.5">
          {{ currentPart.name }}：{{ currentPart.func.slice(0, 26) }}
        </text>
      </template>

      <!-- 模式三：趋性实验 -->
      <template v-else>
        <text x="237" y="70" text-anchor="middle" class="jb-accent" font-size="12">载玻片两端连通实验</text>
        <ellipse cx="146" cy="200" rx="76" ry="56" class="jb-drop" />
        <ellipse cx="356" cy="200" rx="76" ry="56" class="jb-drop" />
        <rect x="210" y="188" width="82" height="24" rx="6" class="jb-bridge" />
        <text x="251" y="204" text-anchor="middle" class="jb-text" font-size="9">液滴连通</text>
        <!-- 刺激物 -->
        <text x="146" y="122" text-anchor="middle" class="jb-accent" font-size="11">
          {{ stimulus === 'salt' ? '左：食盐（有害）' : stimulus === 'juice' ? '左：肉汁（有利）' : '左：清水（对照）' }}
        </text>
        <text x="356" y="122" text-anchor="middle" class="jb-text" font-size="11">右：草履虫培养液</text>
        <circle cx="146" cy="140" r="10" :class="stimulus === 'salt' ? 'jb-salt' : stimulus === 'juice' ? 'jb-juice' : 'jb-water'" />
        <!-- 草履虫群随刺激移动 -->
        <g v-for="(dy, i) in [-22, 0, 22]" :key="i">
          <ellipse :cx="taxisX + (i - 1) * 8" :cy="200 + dy" rx="14" ry="7" :class="['jb-paramecium', { on: playing }]" />
        </g>
        <path v-if="stimulus !== 'control'" :d="stimulus === 'salt' ? 'M196 200 L292 200' : 'M306 200 L210 200'" class="jb-arrow" />
        <text x="237" y="298" text-anchor="middle" class="jb-accent" font-size="11">{{ stimuli.find((s) => s.key === stimulus)!.result.slice(0, 22) }}</text>
        <text x="237" y="320" text-anchor="middle" class="jb-text" font-size="10.5">{{ stimuli.find((s) => s.key === stimulus)!.result.slice(22) }}</text>
        <text x="237" y="348" text-anchor="middle" class="jb-text" font-size="10">结论：草履虫能对外界刺激作出反应，趋利避害</text>
      </template>

      <!-- 右侧知识卡 -->
      <rect x="472" y="14" width="174" height="352" rx="12" class="jb-panel" />
      <text x="486" y="38" class="jb-accent" font-size="12">
        {{ mode === 'structure' ? currentPart.name : mode === 'food' ? '食物泡形成' : '趋性实验结论' }}
      </text>
      <rect x="484" y="54" width="150" height="118" rx="9" class="jb-quote" />
      <text x="496" y="80" class="jb-text" font-size="10">{{ (mode === 'structure' ? currentPart.func : mode === 'food' ? foodStages[foodStage].desc : stimuli.find((s) => s.key === stimulus)!.result).slice(0, 14) }}</text>
      <text x="496" y="100" class="jb-text" font-size="10">{{ (mode === 'structure' ? currentPart.func : mode === 'food' ? foodStages[foodStage].desc : stimuli.find((s) => s.key === stimulus)!.result).slice(14, 28) }}</text>
      <text x="496" y="120" class="jb-text" font-size="10">{{ (mode === 'structure' ? currentPart.func : mode === 'food' ? foodStages[foodStage].desc : stimuli.find((s) => s.key === stimulus)!.result).slice(28, 42) }}</text>
      <text x="496" y="140" class="jb-text" font-size="10">{{ (mode === 'structure' ? currentPart.func : mode === 'food' ? foodStages[foodStage].desc : stimuli.find((s) => s.key === stimulus)!.result).slice(42, 56) }}</text>
      <text x="486" y="202" class="jb-accent" font-size="11">一个细胞也能完成：</text>
      <text x="486" y="224" class="jb-text" font-size="9.5">运动（纤毛）· 摄食（口沟）</text>
      <text x="486" y="244" class="jb-text" font-size="9.5">消化（食物泡）· 排废（胞肛）</text>
      <text x="486" y="264" class="jb-text" font-size="9.5">呼吸（表膜）· 调节（伸缩泡）</text>
      <text x="486" y="284" class="jb-text" font-size="9.5">应激（趋性）· 遗传（细胞核）</text>
      <rect x="484" y="304" width="150" height="46" rx="9" class="jb-badge" />
      <text x="559" y="324" text-anchor="middle" class="jb-accent" font-size="10.5">单细胞生物</text>
      <text x="559" y="341" text-anchor="middle" class="jb-text" font-size="9">只由一个细胞构成</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-btn" @click="togglePlay">{{ playing ? '暂停' : '播放演示' }}</button>
      <button class="jb-chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ mode === 'structure' ? currentPart.name : mode === 'food' ? foodStages[foodStage].name : stimuli.find((s) => s.key === stimulus)!.name }}</b><span class="jb-chip static">{{ Math.round(progressPct) }}%</span></div>
        <p class="jb-text">
          <template v-if="mode === 'structure'">{{ currentPart.func }}</template>
          <template v-else-if="mode === 'food'">{{ foodStages[foodStage].desc }}</template>
          <template v-else>{{ stimuli.find((s) => s.key === stimulus)!.result }}</template>
        </p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>观察与实验要点</b><span class="jb-chip static">教材实验</span></div>
        <p class="jb-text">观察草履虫时，在载玻片中央滴一滴草履虫培养液，放几丝棉花纤维限制其运动，便于用放大镜观察；草履虫靠表膜呼吸，靠纤毛摆动旋转前进。</p>
        <p class="jb-note">单细胞生物虽然只由一个细胞构成，但能独立完成营养、呼吸、排泄、运动、生殖和调节等生命活动；草履虫对刺激的反应称为趋性（趋利避害）。</p>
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
.jb-part { cursor: pointer; }
.jb-cilia { stroke: #7dd3fc; stroke-width: 1.5; stroke-linecap: round; }
.jb-pellicle { fill: #12243a; stroke: #38bdf8; stroke-width: 3; }
.jb-groove { fill: none; stroke: #fbbf24; stroke-width: 3; stroke-linecap: round; }
.jb-foodvac { fill: #14532d; stroke: #4ade80; stroke-width: 2; }
.jb-contractile { fill: #0e2a3a; stroke: #c084fc; stroke-width: 2; }
.jb-collect { stroke: #c084fc; stroke-width: 1.2; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 2; }
.jb-small-nuc { fill: #fbbf24; }
.jb-anal { fill: none; stroke: #fb923c; stroke-width: 2.5; }
.jb-waste-dot { fill: #fb923c; }
.jb-bacteria { fill: #4ade80; stroke: #bbf7d0; stroke-width: 1; }
.jb-part.on .jb-pellicle, .jb-part.on .jb-groove, .jb-part.on .jb-foodvac,
.jb-part.on .jb-contractile, .jb-part.on .jb-nucleus, .jb-part.on .jb-anal { stroke: #fbbf24; stroke-width: 4; }
.jb-part.on .jb-cilia { stroke: #fbbf24; stroke-width: 2.6; }
.jb-drop { fill: #0e2a3a; stroke: #38bdf8; stroke-width: 2; }
.jb-bridge { fill: #12243a; stroke: #38bdf8; stroke-width: 1.5; }
.jb-salt { fill: #f1f5f9; stroke: #f87171; stroke-width: 2; }
.jb-juice { fill: #f59e0b; }
.jb-water { fill: #38bdf8; }
.jb-paramecium { fill: #14532d; stroke: #4ade80; stroke-width: 1.5; }
.jb-paramecium.on { stroke: #fbbf24; }
.jb-arrow { fill: none; stroke: #fbbf24; stroke-width: 2.5; stroke-linecap: round; }
.jb-quote { fill: #111c33; stroke: #334155; stroke-width: 1.2; }
.jb-badge { fill: #422006; stroke: #fbbf24; stroke-width: 1.4; }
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
