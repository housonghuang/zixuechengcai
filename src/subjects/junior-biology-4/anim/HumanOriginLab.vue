<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type ViewKey = 'ancestor' | 'evidence' | 'progress'

const stages = [
  { key: 'forest', label: '森林古猿', desc: '人类和现代类人猿（长臂猿、猩猩、大猩猩、黑猩猩）的共同祖先是森林古猿，主要树栖。' },
  { key: 'biped', label: '下地直立', desc: '环境变化使部分森林古猿下地生活，逐渐用后肢直立行走，这是人猿分界的重要标准。' },
  { key: 'lucy', label: '「露西」化石', desc: '「露西」化石的髋骨、股骨等结构显示已能直立行走，为人类起源提供重要化石证据。' },
  { key: 'tool', label: '制造工具', desc: '直立行走解放了双手，制造和使用工具促进了手和脑的发展。' },
  { key: 'fire', label: '用火熟食', desc: '用火取暖、熟食和防御野兽，改善了营养条件，扩大了活动范围。' },
  { key: 'modern', label: '智人现代人', desc: '劳动、工具制造与语言不断发展，智人逐渐分布到世界各地，成为现代人。' }
]
const views: { key: ViewKey; label: string }[] = [
  { key: 'ancestor', label: '共同祖先' },
  { key: 'evidence', label: '化石证据' },
  { key: 'progress', label: '劳动与语言' }
]
const apes = ['长臂猿', '猩猩', '大猩猩', '黑猩猩', '人类']
const chain = ['直立行走', '双手解放', '制造工具', '用火熟食', '语言产生', '脑更发达']

const view = ref<ViewKey>('ancestor')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 8400
let raf = 0
let last = 0

const stageIdx = computed(() => Math.min(5, Math.floor(progress.value * 6)))
const current = computed(() => stages[stageIdx.value])
const u = computed(() => progress.value)
const hip = computed(() => ({ x: 238 - (1 - u.value) * 28, y: 196 - u.value * 8 }))
const shoulder = computed(() => ({ x: hip.value.x - (1 - u.value) * 40, y: hip.value.y - (44 + u.value * 8) }))
const head = computed(() => ({ x: shoulder.value.x - (1 - u.value) * 14, y: shoulder.value.y - 17 }))
const knee = computed(() => ({ x: 240 - (1 - u.value) * 18, y: (hip.value.y + 250) / 2 + (1 - u.value) * 6 }))
const hand = computed(() => ({ x: shoulder.value.x - (1 - u.value) * 28 + u.value * 10, y: 246 - u.value * 64 }))
const forestOpacity = computed(() => 1 - u.value * 0.55)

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (progress.value >= 1) progress.value -= 1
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
function jumpStage(i: number) {
  progress.value = (i + 0.02) / 6
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'ancestor'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb4-player">
    <div class="head">
      <span class="title">人类的起源：森林古猿到现代人</span>
      <span class="sub">播放姿态与环境变化，比较共同祖先、化石证据与发展历程</span>
    </div>

    <div class="picks">
      <button v-for="(s, i) in stages" :key="s.key" type="button" :class="{ on: stageIdx === i }" @click="jumpStage(i)">
        {{ s.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">
        {{ v.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="森林古猿到现代人的直立行走、化石证据与劳动发展交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="ho-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-amber)" />
        </marker>
      </defs>

      <!-- 演化场景 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12">从树栖到直立行走</text>
      <text x="430" y="36" text-anchor="end" class="title-txt" font-size="10">{{ current.label }}</text>
      <circle cx="392" cy="70" r="18" class="sun" />

      <g :opacity="forestOpacity">
        <path d="M56 250 L56 128 M104 250 L104 146 M148 250 L148 168" class="trunk" />
        <circle cx="56" cy="120" r="24" class="crown" />
        <circle cx="104" cy="138" r="22" class="crown" />
        <circle cx="148" cy="160" r="20" class="crown" />
        <path d="M56 164 Q88 150 104 176" class="branch" />
      </g>

      <rect x="28" y="250" width="402" height="50" rx="6" class="ground" />
      <line x1="28" y1="250" x2="430" y2="250" class="ground-line" />

      <!-- 姿态随进度连续变化 -->
      <line :x1="hip.x" :y1="hip.y" :x2="knee.x - 16" :y2="knee.y" class="limb-back" />
      <line :x1="knee.x - 16" :y1="knee.y" :x2="198 - (1 - u) * 10" y2="250" class="limb-back" />
      <line :x1="hip.x" :y1="hip.y" :x2="knee.x" :y2="knee.y" class="limb" />
      <line :x1="knee.x" :y1="knee.y" x2="266" y2="250" class="limb" />
      <line :x1="shoulder.x" :y1="shoulder.y" :x2="hip.x" :y2="hip.y" class="torso" />
      <line :x1="shoulder.x" :y1="shoulder.y" :x2="hand.x - 12" :y2="hand.y + 4" class="limb-back" />
      <line :x1="shoulder.x" :y1="shoulder.y" :x2="hand.x" :y2="hand.y" class="limb" />
      <circle :cx="head.x" :cy="head.y" r="14" class="head" />
      <circle :cx="head.x + 6" :cy="head.y - 2" r="1.6" class="eye" />
      <g v-if="progress > 0.48">
        <line :x1="hand.x" :y1="hand.y" :x2="hand.x + 22" :y2="hand.y - 12" class="tool" />
        <path :d="`M${hand.x + 22} ${hand.y - 12} L${hand.x + 30} ${hand.y - 16} L${hand.x + 26} ${hand.y - 7} Z`" class="tool" />
      </g>
      <g v-if="progress > 0.66">
        <path d="M326 246 Q320 224 332 214 Q336 226 340 218 Q350 232 340 246 Z" class="fire" />
        <text x="332" y="266" text-anchor="middle" class="amber" font-size="8.5">用火</text>
      </g>
      <g v-if="progress > 0.84">
        <rect x="304" y="142" width="76" height="28" rx="10" class="speech" />
        <text x="342" y="160" text-anchor="middle" class="title-txt" font-size="9">语言交流</text>
      </g>
      <text x="236" y="104" text-anchor="middle" :class="progress > 0.25 ? 'amber' : 'muted'" font-size="10">
        {{ progress > 0.25 ? '直立行走：人猿分界的重要标准' : '树栖生活：森林古猿' }}
      </text>

      <!-- 时间轴 -->
      <line x1="56" y1="282" x2="396" y2="282" class="timeline" />
      <circle v-for="(s, i) in stages" :key="'d' + s.key" :cx="56 + i * 68" cy="282" :r="stageIdx === i ? 5.5 : 3.5" :class="stageIdx === i ? 'dot-on' : 'dot'" />
      <text v-for="(s, i) in stages" :key="'t' + s.key" :x="56 + i * 68" y="302" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'muted'" font-size="8">
        {{ s.label }}
      </text>

      <!-- 右侧比较面板 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel" />
      <text x="470" y="36" class="accent" font-size="12">{{ views.find((v) => v.key === view)!.label }}</text>

      <g v-if="view === 'ancestor'">
        <text x="470" y="62" class="title-txt" font-size="10">共同祖先：森林古猿</text>
        <path d="M476 92 L496 92 L496 232" class="branch" />
        <path v-for="(a, i) in apes" :key="a" :d="`M496 ${108 + i * 30} L512 ${108 + i * 30}`" :class="i === 4 ? 'branch-on' : 'branch'" marker-end="url(#ho-arrow)" />
        <text v-for="(a, i) in apes" :key="'a' + a" x="520" :y="112 + i * 30" :class="i === 4 ? 'amber' : 'txt'" font-size="9.5">
          {{ a }}
        </text>
        <rect x="468" y="252" width="166" height="50" rx="9" class="callout" />
        <text x="478" y="270" class="accent" font-size="9.5">人猿分界的重要标准</text>
        <text x="478" y="288" class="txt" font-size="9">直立行走，而非会不会用工具</text>
      </g>

      <g v-else-if="view === 'evidence'">
        <circle cx="552" cy="88" r="12" class="fossil" />
        <path d="M552 100 L552 156 M532 118 L552 118 M552 156 L540 196 L536 226 M552 156 L566 196 L570 226" class="bone" />
        <path d="M532 152 Q552 144 572 152" class="bone" />
        <text x="552" y="246" text-anchor="middle" class="title-txt" font-size="10">「露西」化石示意</text>
        <rect x="468" y="260" width="166" height="42" rx="9" class="callout" />
        <text x="478" y="277" class="txt" font-size="8.8">髋骨较短宽、股骨内斜</text>
        <text x="478" y="293" class="accent" font-size="8.8">→ 适于直立行走</text>
      </g>

      <g v-else>
        <text x="470" y="62" class="title-txt" font-size="10">促进人类发展的因素</text>
        <g v-for="(c, i) in chain" :key="c">
          <rect x="470" :y="74 + i * 36" width="162" height="28" rx="8" :class="stageIdx === i ? 'chip-on' : 'chip'" />
          <text x="551" :y="93 + i * 36" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="9.5">{{ c }}</text>
          <path v-if="i < 5" :d="`M551 ${102 + i * 36} L551 ${108 + i * 36}`" class="branch" marker-end="url(#ho-arrow)" />
        </g>
        <text x="470" y="302" class="muted" font-size="8.5">劳动、工具制造与语言相互促进</text>
      </g>

      <!-- 底部阶段链 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">人类起源与发展的主要阶段（点击定位）</text>
      <g v-for="(s, i) in stages" :key="'b' + s.key" class="clickable" @click="jumpStage(i)">
        <rect :x="28 + i * 102" y="358" width="96" height="36" rx="8" :class="stageIdx === i ? 'chip-on' : 'chip'" />
        <text :x="76 + i * 102" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="9.5">
          {{ i + 1 }}. {{ s.label }}
        </text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ current.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ current.desc }}</span></div>
    <div class="note">人类和现代类人猿的共同祖先是森林古猿；直立行走是人猿分界的重要标准，劳动、工具制造和语言促进人类发展。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.amber { fill: var(--jb4-amber); }
.sun { fill: var(--jb4-amber); fill-opacity: 0.75; }
.trunk { stroke: var(--jb4-soil); stroke-width: 8; stroke-linecap: round; }
.crown { fill: var(--jb4-green-deep); fill-opacity: 0.8; }
.branch { fill: none; stroke: var(--jb4-muted); stroke-width: 1.6; }
.branch-on { fill: none; stroke: var(--jb4-amber); stroke-width: 2.2; }
.ground { fill: var(--jb4-soil); fill-opacity: 0.3; }
.ground-line { stroke: var(--jb4-border); stroke-width: 1.5; }
.torso { stroke: var(--jb4-organ-stroke); stroke-width: 12; stroke-linecap: round; }
.limb { stroke: var(--jb4-organ-stroke); stroke-width: 7; stroke-linecap: round; }
.limb-back { stroke: var(--jb4-amber-deep); stroke-width: 6; stroke-linecap: round; }
.head { fill: var(--jb4-organ); stroke: var(--jb4-organ-stroke); stroke-width: 1.8; }
.eye { fill: var(--jb4-ink); }
.tool { stroke: var(--jb4-cyan); stroke-width: 2.6; stroke-linecap: round; }
.fire { fill: var(--jb4-amber); stroke: var(--jb4-rose); stroke-width: 1.2; }
.speech { fill: var(--jb4-bg); stroke: var(--jb4-accent); stroke-width: 1.4; }
.timeline { stroke: var(--jb4-border); stroke-width: 1.4; }
.dot { fill: var(--jb4-muted); }
.dot-on { fill: var(--jb4-amber); }
.fossil { fill: var(--jb4-organ); stroke: var(--jb4-organ-stroke); stroke-width: 1.4; }
.bone { fill: none; stroke: var(--jb4-amber); stroke-width: 3; stroke-linecap: round; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.chip { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1.1; }
.chip-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
