<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type SceneKey = 'membrane' | 'energy' | 'nucleus'
const scenes: { key: SceneKey; name: string; sub: string }[] = [
  { key: 'membrane', name: '细胞膜控制物质进出', sub: '让需要的物质进入，排出废物' },
  { key: 'energy', name: '能量转换器', sub: '叶绿体与线粒体的分工' },
  { key: 'nucleus', name: '细胞核与遗传信息', sub: '遗传信息库与生命控制中心' }
]

const sceneIdx = ref(0)
const t = ref(0)
const playing = ref(false)
const energyFocus = ref<'chloroplast' | 'mitochondria'>('chloroplast')
const { speed: playbackSpeed } = usePlaybackSpeed()
const SCENE_MS = 6500
let raf = 0
let last = 0

const scene = computed(() => scenes[sceneIdx.value].key)
const progressPct = computed(() => ((sceneIdx.value + t.value) / scenes.length) * 100)

function ease(v: number) {
  return v * v * (3 - 2 * v)
}
function seg(offset: number, span: number) {
  return Math.max(0, Math.min(1, (t.value - offset) / span))
}

// 细胞膜：进入的营养物质、排出的废物、被挡住的有害物质、留在细胞内的有用物质
const enterDots = computed(() =>
  [0, 0.14, 0.28, 0.42].map((off, i) => {
    const p = ease(seg(off, 0.45))
    return { x: 44 + p * (195 + i * 10), y: 132 + i * 34, op: p > 0 ? 1 : 0.35 }
  })
)
const exitDots = computed(() =>
  [0.15, 0.35, 0.55].map((off, i) => {
    const p = ease(seg(off, 0.4))
    return { x: 262 + p * 170, y: 156 + i * 42, op: p > 0 ? 1 : 0.3 }
  })
)
const blockedX = computed(() => 62 + Math.sin(t.value * Math.PI * 4) * 12)
const insideX = computed(() => 266 + Math.sin(t.value * Math.PI * 3) * 18)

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
  t.value += scalePlaybackDelta(dt, playbackSpeed.value) / SCENE_MS
  while (t.value >= 1) {
    t.value -= 1
    sceneIdx.value = (sceneIdx.value + 1) % scenes.length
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
function setScene(i: number) {
  sceneIdx.value = i
  t.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  sceneIdx.value = 0
  t.value = 0
  energyFocus.value = 'chloroplast'
}

onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">细胞的生活</span>
      <span class="sub">细胞膜控制物质进出 · 叶绿体与线粒体是能量转换器 · 细胞核含遗传信息</span>
    </div>

    <div class="picks">
      <button v-for="(s, i) in scenes" :key="s.key" :class="{ on: sceneIdx === i }" @click="setScene(i)">{{ s.name }}</button>
      <span class="jb-sep"></span>
      <template v-if="scene === 'energy'">
        <button :class="{ on: energyFocus === 'chloroplast' }" @click="energyFocus = 'chloroplast'; t = 0.05">看叶绿体</button>
        <button :class="{ on: energyFocus === 'mitochondria' }" @click="energyFocus = 'mitochondria'; t = 0.55">看线粒体</button>
      </template>
      <template v-else-if="scene === 'nucleus'">
        <button :class="{ on: t < 0.55 }" @click="t = 0.1">看遗传信息</button>
        <button :class="{ on: t >= 0.55 }" @click="t = 0.65">看克隆羊多莉</button>
      </template>
    </div>

    <svg viewBox="0 0 660 400" role="img" aria-label="细胞的生活：细胞膜控制物质进出、能量转换器与细胞核遗传信息示意图">
      <rect x="0" y="0" width="660" height="400" class="jb-bg" />
      <rect x="14" y="14" width="464" height="352" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">{{ scenes[sceneIdx].name }}</text>
      <text x="464" y="36" text-anchor="end" class="jb-text" font-size="10">{{ scenes[sceneIdx].sub }}</text>

      <!-- 场景一：细胞膜控制物质进出 -->
      <template v-if="scene === 'membrane'">
        <ellipse cx="246" cy="202" rx="146" ry="108" class="jb-cellbody" />
        <ellipse cx="246" cy="202" rx="146" ry="108" class="jb-cellmembrane" />
        <circle cx="246" cy="202" r="34" class="jb-nucleus" />
        <text x="246" y="206" text-anchor="middle" class="jb-text" font-size="10">细胞核</text>
        <text x="246" y="96" text-anchor="middle" class="jb-accent" font-size="11">细胞膜</text>

        <!-- 进入：水、氧气、营养物质 -->
        <g v-for="(d, i) in enterDots" :key="'e' + i" :opacity="d.op">
          <circle :cx="d.x" :cy="d.y" r="8" class="jb-good" />
          <text :x="d.x" :y="d.y + 3" text-anchor="middle" class="jb-dark" font-size="8">{{ ['水', 'O₂', '营养', '水'][i] }}</text>
        </g>
        <!-- 排出：细胞产生的废物 -->
        <g v-for="(d, i) in exitDots" :key="'w' + i" :opacity="d.op">
          <circle :cx="d.x" :cy="d.y" r="8" class="jb-waste" />
          <text :x="d.x" :y="d.y + 3" text-anchor="middle" class="jb-dark" font-size="8">{{ ['CO₂', '废物', '废物'][i] }}</text>
        </g>
        <!-- 有害物质被挡在外面 -->
        <circle :cx="blockedX" :cy="262" r="8" class="jb-bad" />
        <text :x="blockedX" y="284" text-anchor="middle" class="jb-text" font-size="9">有害物质</text>
        <path d="M84 262 L100 262" class="jb-block" />
        <!-- 细胞内有用物质不随意外流 -->
        <circle :cx="insideX" :cy="248" r="8" class="jb-good" />
        <text :x="insideX" y="270" text-anchor="middle" class="jb-text" font-size="9">细胞内有用物质</text>
        <text x="246" y="338" text-anchor="middle" class="jb-text" font-size="10.5">
          细胞膜让细胞需要的物质进入，把产生的废物排出，其他物质一般不能随意进出
        </text>
      </template>

      <!-- 场景二：叶绿体与线粒体 -->
      <template v-else-if="scene === 'energy'">
        <!-- 太阳与光能 -->
        <circle cx="146" cy="90" r="24" class="jb-sun" />
        <text x="146" y="94" text-anchor="middle" class="jb-dark" font-size="10">光能</text>
        <path d="M146 116 L146 150" class="jb-arrow" />
        <!-- 叶绿体 -->
        <g :class="['jb-organelle', { on: energyFocus === 'chloroplast' }]" @click="energyFocus = 'chloroplast'">
          <ellipse cx="146" cy="208" rx="94" ry="58" class="jb-chloroplast" />
          <line v-for="i in 4" :key="i" :x1="84 + i * 38" y1="184" :x2="84 + i * 38" y2="232" class="jb-grana" />
          <text x="146" y="206" text-anchor="middle" class="jb-text" font-size="12">叶绿体</text>
          <text x="146" y="226" text-anchor="middle" class="jb-text" font-size="9.5">光能 → 化学能（储存）</text>
        </g>
        <text x="146" y="290" text-anchor="middle" class="jb-text" font-size="10">CO₂ + 水 → 有机物 + O₂</text>

        <!-- 有机物与氧气传递 -->
        <path d="M242 208 L292 208" class="jb-arrow" />
        <circle :cx="242 + seg(0, 1) * 50" cy="198" r="5" class="jb-good" />
        <circle :cx="242 + seg(0.2, 0.8) * 50" cy="218" r="5" class="jb-good" />
        <text x="267" y="182" text-anchor="middle" class="jb-text" font-size="9">有机物 + O₂</text>

        <!-- 线粒体 -->
        <g :class="['jb-organelle', { on: energyFocus === 'mitochondria' }]" @click="energyFocus = 'mitochondria'">
          <ellipse cx="382" cy="208" rx="78" ry="54" class="jb-mito" />
          <path d="M322 208 q12 -18 24 0 t24 0 t24 0 t24 0 t24 0" class="jb-cristae" />
          <text x="382" y="202" text-anchor="middle" class="jb-text" font-size="12">线粒体</text>
          <text x="382" y="222" text-anchor="middle" class="jb-text" font-size="9.5">释放能量供细胞利用</text>
        </g>
        <text x="382" y="290" text-anchor="middle" class="jb-text" font-size="10">有机物 + O₂ → CO₂ + 水 + 能量</text>
        <text x="246" y="338" text-anchor="middle" class="jb-text" font-size="10.5">
          叶绿体把光能转变成化学能储存在有机物中；线粒体把有机物中的能量释放出来
        </text>
      </template>

      <!-- 场景三：细胞核与遗传信息 -->
      <template v-else>
        <circle cx="128" cy="200" r="82" :class="['jb-nucleus-big', { on: t < 0.55 }]" />
        <text x="128" y="120" text-anchor="middle" class="jb-accent" font-size="11">细胞核</text>
        <path d="M72 200 q14 -34 28 0 t28 0 t28 0 t28 0" class="jb-dna" />
        <path d="M72 200 q14 34 28 0 t28 0 t28 0 t28 0" class="jb-dna alt" />
        <text x="128" y="256" text-anchor="middle" class="jb-text" font-size="10">DNA 上有遗传信息</text>
        <text x="128" y="310" text-anchor="middle" class="jb-text" font-size="10">遗传信息库 · 控制中心</text>

        <text x="352" y="82" text-anchor="middle" class="jb-accent" font-size="11">克隆羊多莉的实验</text>
        <rect x="238" y="100" width="108" height="62" rx="9" class="jb-quote" />
        <text x="292" y="124" text-anchor="middle" class="jb-text" font-size="10">母羊 A</text>
        <text x="292" y="144" text-anchor="middle" class="jb-text" font-size="9">提供去核卵细胞</text>
        <rect x="358" y="100" width="108" height="62" rx="9" :class="['jb-quote', { on: t >= 0.55 }]" />
        <text x="412" y="124" text-anchor="middle" class="jb-accent" font-size="10">母羊 B</text>
        <text x="412" y="144" text-anchor="middle" class="jb-text" font-size="9">提供细胞核</text>
        <path d="M292 164 L332 190 M412 164 L372 190" class="jb-arrow" />
        <rect x="290" y="192" width="124" height="44" rx="9" class="jb-quote" />
        <text x="352" y="219" text-anchor="middle" class="jb-text" font-size="10">融合细胞 → 胚胎</text>
        <path d="M352 238 L352 258" class="jb-arrow" />
        <rect x="290" y="260" width="124" height="46" rx="9" class="jb-quote" />
        <text x="352" y="280" text-anchor="middle" class="jb-text" font-size="10">代孕母羊 C 生出多莉</text>
        <text x="352" y="298" text-anchor="middle" class="jb-accent" font-size="10">多莉长得像母羊 B</text>
        <text x="352" y="338" text-anchor="middle" class="jb-text" font-size="10">说明遗传信息在细胞核中</text>
      </template>

      <!-- 右侧知识卡 -->
      <rect x="490" y="14" width="156" height="352" rx="12" class="jb-panel" />
      <text x="504" y="38" class="jb-accent" font-size="12">本节核心</text>
      <rect x="502" y="54" width="132" height="82" rx="9" class="jb-quote" />
      <text x="568" y="76" text-anchor="middle" class="jb-accent" font-size="11">细胞膜</text>
      <text x="568" y="96" text-anchor="middle" class="jb-text" font-size="9.5">控制物质进出</text>
      <text x="568" y="116" text-anchor="middle" class="jb-text" font-size="9.5">（作用是相对的）</text>
      <rect x="502" y="148" width="132" height="82" rx="9" class="jb-quote" />
      <text x="568" y="170" text-anchor="middle" class="jb-accent" font-size="11">能量转换器</text>
      <text x="568" y="190" text-anchor="middle" class="jb-text" font-size="9.5">叶绿体 · 线粒体</text>
      <text x="568" y="210" text-anchor="middle" class="jb-text" font-size="9.5">储存 / 释放能量</text>
      <rect x="502" y="242" width="132" height="82" rx="9" class="jb-quote" />
      <text x="568" y="264" text-anchor="middle" class="jb-accent" font-size="11">细胞核</text>
      <text x="568" y="284" text-anchor="middle" class="jb-text" font-size="9.5">含遗传物质 DNA</text>
      <text x="568" y="304" text-anchor="middle" class="jb-text" font-size="9.5">控制发育和遗传</text>
      <text x="568" y="350" text-anchor="middle" class="jb-text" font-size="9">细胞是物质、能量和信息的统一体</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-btn" @click="togglePlay">{{ playing ? '暂停' : '播放演示' }}</button>
      <button class="jb-chip" @click="setScene((sceneIdx + 1) % scenes.length)">下一场景 →</button>
      <button class="jb-chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ scenes[sceneIdx].name }}</b><span class="jb-chip static">{{ Math.round(progressPct) }}%</span></div>
        <p class="jb-text">
          <template v-if="scene === 'membrane'">细胞膜将细胞与外界分隔开，让细胞生活需要的物质（如水、O₂、无机盐等）进入细胞，把细胞产生的废物排到细胞外；同时把不需要或有害的物质挡在外面，但这种控制作用是相对的。</template>
          <template v-else-if="scene === 'energy'">
            {{ energyFocus === 'chloroplast' ? '叶绿体是光合作用的场所：吸收光能，把二氧化碳和水合成有机物（储存化学能），并释放氧气。植物绿色部分的细胞才有叶绿体。' : '线粒体是呼吸作用的主要场所：利用氧气分解有机物，释放能量供细胞各项生命活动利用。动、植物细胞都有线粒体。' }}
          </template>
          <template v-else>细胞核中有遗传物质（DNA 上有遗传信息），控制着生物的发育和遗传。克隆羊多莉的实例说明：遗传信息在细胞核中，细胞核是遗传信息库。</template>
        </p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>易错辨析</b><span class="jb-chip static">中考常考</span></div>
        <p class="jb-text">不是所有植物细胞都有叶绿体（如洋葱鳞片叶内表皮细胞没有）；动、植物细胞都有线粒体。细胞膜控制物质进出，细胞核控制发育和遗传，两者作用不要混淆。</p>
        <p class="jb-note">细胞的生活需要物质和能量，也需要信息；细胞是物质、能量和信息的统一体。</p>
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
.jb-cellbody { fill: #12243a; }
.jb-cellmembrane { fill: none; stroke: #38bdf8; stroke-width: 4; stroke-dasharray: 12 3; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 2; }
.jb-nucleus-big { fill: #312e81; stroke: #a78bfa; stroke-width: 2.5; }
.jb-nucleus-big.on { stroke: #fbbf24; stroke-width: 4; }
.jb-good { fill: #4ade80; stroke: #bbf7d0; stroke-width: 1.2; }
.jb-waste { fill: #fb923c; stroke: #fed7aa; stroke-width: 1.2; }
.jb-bad { fill: #f87171; stroke: #fecaca; stroke-width: 1.2; }
.jb-dark { fill: #0b1220; }
.jb-block { stroke: #f87171; stroke-width: 3; stroke-linecap: round; }
.jb-sun { fill: #fbbf24; }
.jb-arrow { fill: none; stroke: #fbbf24; stroke-width: 2.2; stroke-linecap: round; }
.jb-organelle { cursor: pointer; }
.jb-chloroplast { fill: #14532d; stroke: #4ade80; stroke-width: 2.5; }
.jb-grana { stroke: #86efac; stroke-width: 2; }
.jb-mito { fill: #422006; stroke: #fb923c; stroke-width: 2.5; }
.jb-cristae { fill: none; stroke: #fdba74; stroke-width: 1.8; }
.jb-organelle.on .jb-chloroplast, .jb-organelle.on .jb-mito { stroke: #fbbf24; stroke-width: 4; }
.jb-dna { fill: none; stroke: #38bdf8; stroke-width: 2.5; }
.jb-dna.alt { stroke: #c084fc; }
.jb-quote { fill: #111c33; stroke: #334155; stroke-width: 1.2; }
.jb-quote.on { fill: #422006; stroke: #fbbf24; stroke-width: 2.5; }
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
