<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'cutting' | 'grafting' | 'tissue'
type CutStyle = 'diagonal' | 'flat'

const modes: { key: Mode; label: string }[] = [
  { key: 'cutting', label: '扦插' },
  { key: 'grafting', label: '嫁接' },
  { key: 'tissue', label: '组织培养' }
]
const stages = ['取材处理', '接入培养', '生根愈合', '形成新个体']

const mode = ref<Mode>('cutting')
const cutStyle = ref<CutStyle>('diagonal')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 6000
let raf = 0
let last = 0

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function wrap(text: string, max = 14): string[] {
  const out: string[] = []
  for (let i = 0; i < text.length; i += max) out.push(text.slice(i, i + max))
  return out.slice(0, 5)
}
const stageIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const grow = computed(() => clamp01((progress.value - 0.28) / 0.65))
const rootOffset = computed(() => 110 * (1 - grow.value))
const callusGrow = computed(() => clamp01((progress.value - 0.15) / 0.4))
const sproutGrow = computed(() => clamp01((progress.value - 0.55) / 0.42))
const healOpacity = computed(() => clamp01((progress.value - 0.25) / 0.5))

const modeInfo = computed(() => {
  if (mode.value === 'cutting') {
    return {
      heading: '扦插：剪取枝条插入湿润基质',
      bullets: ['不经过两性生殖细胞结合', '下切口斜向、上切口水平', '保留少量叶减少失水'],
      callout: '下切口斜向可增大吸水面积，利于生根；新个体保持母体的优良性状。'
    }
  }
  if (mode.value === 'grafting') {
    return {
      heading: '嫁接：接穗与砧木接合',
      bullets: ['接穗：带芽的枝或芽', '砧木：根系发达、抗性强', '关键是形成层紧密结合'],
      callout: '形成层细胞分裂使伤口愈合，接穗保持原品种的优良性状。'
    }
  }
  return {
    heading: '组织培养：离体组织培育成苗',
    bullets: ['依据植物细胞的全能性', '无菌、适宜营养与激素', '快速繁殖、培育脱毒苗'],
    callout: '外植体先形成愈伤组织，再分化出丛芽和根，长成完整植株。'
  }
})
const bulletLines = computed(() => modeInfo.value.bullets.map((b) => wrap(b, 15)))
const calloutLines = computed(() => wrap(modeInfo.value.callout, 14))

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
function jump(i: number) {
  progress.value = i / 4 + 0.03
}
function setMode(m: Mode) {
  mode.value = m
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'cutting'
  cutStyle.value = 'diagonal'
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
      <span class="title">无性生殖：扦插、嫁接与组织培养</span>
      <span class="sub">切换繁殖方式并播放，观察生根、愈合与成苗过程</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.label }}
      </button>
      <template v-if="mode === 'cutting'">
        <button type="button" :class="{ on: cutStyle === 'diagonal' }" @click="cutStyle = 'diagonal'">
          下切口斜向
        </button>
        <button type="button" :class="{ on: cutStyle === 'flat' }" @click="cutStyle = 'flat'">
          下切口水平
        </button>
      </template>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="扦插生根、嫁接形成层愈合与植物组织培养过程交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="jb4-asexual-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 左侧主图 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="title-txt" font-size="12.5">{{ modeInfo.heading }}</text>
      <text x="430" y="36" text-anchor="end" class="accent" font-size="10">{{ stages[stageIdx] }}</text>
      <line x1="28" y1="46" x2="430" y2="46" class="divider" />

      <!-- 扦插 -->
      <g v-if="mode === 'cutting'">
        <rect x="28" y="262" width="402" height="40" rx="6" class="soil" />
        <text x="38" y="288" class="soil-txt" font-size="9.5">湿润基质（保持水分与空气）</text>
        <line x1="28" y1="262" x2="430" y2="262" class="soil-line" />
        <path d="M62 82 L62 142" class="stem" />
        <path d="M62 112 Q40 100 36 82 Q54 84 62 112 Z" class="leaf" />
        <path d="M62 126 Q84 114 88 96 Q70 98 62 126 Z" class="leaf" />
        <text x="62" y="70" text-anchor="middle" class="muted" font-size="9">母枝</text>
        <line x1="82" y1="114" x2="162" y2="114" class="flow-arrow" marker-end="url(#jb4-asexual-arrow)" />
        <text x="118" y="104" text-anchor="middle" class="accent" font-size="9">剪取插条</text>

        <path d="M226 90 L226 278" class="stem" />
        <line x1="212" y1="90" x2="240" y2="90" class="cut-flat" />
        <text x="252" y="94" class="txt" font-size="9">上切口水平</text>
        <path v-if="cutStyle === 'diagonal'" d="M214 284 L238 270" class="cut-oblique" />
        <path v-else d="M212 278 L240 278" class="cut-oblique" />
        <text x="252" y="284" :class="cutStyle === 'diagonal' ? 'accent' : 'rose-txt'" font-size="9">
          {{ cutStyle === 'diagonal' ? '下切口斜向：吸水面积大' : '下切口水平：吸水面积小' }}
        </text>
        <path d="M226 134 Q202 120 198 102 Q218 104 226 134 Z" class="leaf" />
        <path d="M226 154 Q250 140 254 122 Q234 124 226 154 Z" class="leaf" />
        <text x="148" y="132" class="muted" font-size="9">保留少量叶</text>

        <g :opacity="sproutGrow">
          <path :d="`M226 90 Q226 ${90 - 26 * sproutGrow} ${226 + 14 * sproutGrow} ${90 - 32 * sproutGrow}`" class="new-shoot" />
          <path
            :d="`M${226 + 12 * sproutGrow} ${90 - 30 * sproutGrow} Q${246 + 14 * sproutGrow} ${78 - 32 * sproutGrow} ${250 + 14 * sproutGrow} ${62 - 32 * sproutGrow} Q${232 + 12 * sproutGrow} ${64 - 32 * sproutGrow} ${226 + 12 * sproutGrow} ${90 - 30 * sproutGrow} Z`"
            class="leaf-new"
          />
          <text x="298" y="136" class="green-txt" font-size="9">萌发新芽</text>
        </g>
        <g class="roots" :stroke-dashoffset="rootOffset">
          <path d="M220 274 Q204 292 192 298" class="root" />
          <path d="M232 272 Q250 290 268 294" class="root" />
          <path d="M226 278 Q222 296 228 302" class="root" />
          <path d="M216 264 Q188 272 174 284" class="root" />
        </g>
        <text x="322" y="240" class="green-txt" font-size="9.5">不定根</text>
        <line x1="246" y1="278" x2="316" y2="244" class="leader" />
      </g>

      <!-- 嫁接 -->
      <g v-else-if="mode === 'grafting'">
        <rect x="28" y="266" width="402" height="36" rx="6" class="soil" />
        <line x1="28" y1="266" x2="430" y2="266" class="soil-line" />
        <path d="M226 168 L226 270" class="stem-stock" />
        <path d="M226 250 Q198 258 188 266 M226 252 Q254 258 264 266" class="root" />
        <text x="288" y="236" class="muted" font-size="9.5">砧木（提供根系）</text>
        <line x1="282" y1="231" x2="236" y2="226" class="leader" />
        <path d="M226 76 L226 170" class="stem-scion" />
        <path d="M226 120 Q200 108 196 90 Q216 92 226 120 Z" class="leaf" />
        <path d="M226 140 Q252 128 256 110 Q236 112 226 140 Z" class="leaf" />
        <text x="112" y="112" class="txt" font-size="9.5">接穗（保留优良性状）</text>
        <line x1="206" y1="116" x2="222" y2="126" class="leader" />
        <line x1="208" y1="168" x2="244" y2="168" class="cambium" />
        <text x="264" y="158" :class="healOpacity > 0.4 ? 'accent' : 'muted'" font-size="9.5">形成层紧密结合</text>
        <line x1="260" y1="155" x2="242" y2="166" class="leader" />
        <rect x="206" y="158" width="40" height="22" rx="5" class="wrap" :opacity="0.35 + 0.65 * healOpacity" />
        <g :opacity="healOpacity">
          <circle cx="214" cy="168" r="4" class="heal-dot" />
          <circle cx="238" cy="168" r="4" class="heal-dot" />
          <path d="M214 168 Q226 160 238 168" class="heal-line" />
        </g>
        <g :opacity="sproutGrow">
          <path d="M226 76 Q226 58 244 54" class="new-shoot" />
          <path d="M240 56 Q262 46 266 32 Q246 34 240 56 Z" class="leaf-new" />
          <text x="286" y="78" class="green-txt" font-size="9.5">成活并萌发新枝</text>
        </g>
      </g>

      <!-- 组织培养 -->
      <g v-else>
        <path d="M192 104 L192 132 L158 268 Q156 284 174 284 L278 284 Q296 284 294 268 L260 132 L260 104" class="flask" />
        <line x1="186" y1="104" x2="266" y2="104" class="flask-lip" />
        <path d="M166 252 L286 252 Q294 266 292 272 L170 272 Q164 266 166 252 Z" class="medium" />
        <text x="312" y="264" class="soil-txt" font-size="9.5">无菌培养基</text>
        <line x1="288" y1="258" x2="308" y2="261" class="leader" />
        <ellipse cx="226" cy="246" :rx="5 + 24 * callusGrow" :ry="4 + 14 * callusGrow" class="callus" />
        <text x="66" y="238" class="muted" font-size="9.5">外植体</text>
        <line x1="112" y1="234" x2="198" y2="244" class="leader" />
        <text x="66" y="258" :class="callusGrow > 0.3 ? 'accent' : 'muted'" font-size="9.5">愈伤组织</text>
        <g :opacity="sproutGrow">
          <path :d="`M226 240 L226 ${212 - 78 * sproutGrow}`" class="new-shoot" />
          <path
            :d="`M226 ${224 - 70 * sproutGrow} Q${202 - 10 * sproutGrow} ${208 - 76 * sproutGrow} ${196 - 14 * sproutGrow} ${192 - 80 * sproutGrow} Q${216 - 8 * sproutGrow} ${194 - 78 * sproutGrow} 226 ${224 - 70 * sproutGrow} Z`"
            class="leaf-new"
          />
          <path
            :d="`M226 ${216 - 76 * sproutGrow} Q${250 + 10 * sproutGrow} ${200 - 82 * sproutGrow} ${256 + 14 * sproutGrow} ${184 - 86 * sproutGrow} Q${236 + 8 * sproutGrow} ${186 - 84 * sproutGrow} 226 ${216 - 76 * sproutGrow} Z`"
            class="leaf-new"
          />
          <text x="310" y="156" class="green-txt" font-size="9.5">丛芽和根 → 完整小植株</text>
          <line x1="262" y1="162" x2="304" y2="156" class="leader" />
        </g>
        <text x="318" y="198" class="accent" font-size="9.5">细胞全能性</text>
        <text x="318" y="214" class="muted" font-size="9">体细胞含全套</text>
        <text x="318" y="228" class="muted" font-size="9">遗传信息</text>
      </g>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel2" />
      <text x="470" y="36" class="accent" font-size="12">结构与要点</text>
      <g v-for="(lines, i) in bulletLines" :key="i">
        <text v-for="(line, j) in lines" :key="j" x="470" :y="58 + i * 38 + j * 15" class="txt" font-size="9.5">
          {{ j === 0 ? '· ' : '' }}{{ line }}
        </text>
      </g>
      <rect x="466" y="182" width="170" height="118" rx="9" class="callout" />
      <text x="476" y="202" class="title-txt" font-size="10.5">{{ stages[stageIdx] }}</text>
      <text v-for="(line, i) in calloutLines" :key="i" x="476" :y="222 + i * 16" class="txt" font-size="9.5">
        {{ line }}
      </text>

      <!-- 底部阶段导航 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">过程阶段（点击定位）</text>
      <g v-for="(s, i) in stages" :key="s" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 154" y="358" width="144" height="36" rx="8" class="chip" :class="{ on: stageIdx === i }" />
        <text :x="100 + i * 154" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="10.5">
          {{ i + 1 }}. {{ s }}
        </text>
        <path
          v-if="i < 3"
          :d="`M${174 + i * 154} 376 L${179 + i * 154} 376`"
          class="chain-arrow"
          marker-end="url(#jb4-asexual-arrow)"
        />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        {{ modes.find((m) => m.key === mode)!.label }} · {{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ modeInfo.callout }}</span>
    </div>
    <div class="note">
      无性生殖不经过两性生殖细胞结合，由母体直接产生新个体，能保持母体的优良性状；与有性生殖相比，后代变异类型较少。
    </div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.panel2 { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.divider { stroke: var(--jb4-border); stroke-width: 1; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.green-txt { fill: var(--jb4-green); }
.rose-txt { fill: var(--jb4-rose); }
.soil-txt { fill: var(--jb4-amber); }
.soil { fill: var(--jb4-soil); fill-opacity: 0.3; }
.soil-line { stroke: var(--jb4-soil); stroke-width: 2; }
.stem { stroke: var(--jb4-green-deep); stroke-width: 6; stroke-linecap: round; }
.stem-stock { stroke: var(--jb4-soil); stroke-width: 7; stroke-linecap: round; }
.stem-scion { stroke: var(--jb4-green-deep); stroke-width: 6; stroke-linecap: round; }
.cut-flat { stroke: var(--jb4-amber); stroke-width: 3; stroke-linecap: round; }
.cut-oblique { stroke: var(--jb4-amber); stroke-width: 3; stroke-linecap: round; }
.leaf { fill: var(--jb4-green); fill-opacity: 0.75; stroke: var(--jb4-green-deep); stroke-width: 1.2; }
.leaf-new { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.2; }
.new-shoot { fill: none; stroke: var(--jb4-green); stroke-width: 3; stroke-linecap: round; }
.root { fill: none; stroke: var(--jb4-amber); stroke-width: 2.4; stroke-linecap: round; }
.roots { stroke-dasharray: 110; }
.flow-arrow { stroke: var(--jb4-accent); stroke-width: 2; stroke-dasharray: 5 4; }
.leader { stroke: var(--jb4-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.cambium { stroke: var(--jb4-rose); stroke-width: 3; stroke-dasharray: 4 3; }
.wrap { fill: var(--jb4-amber); fill-opacity: 0.35; stroke: var(--jb4-amber); stroke-width: 1.2; }
.heal-dot { fill: var(--jb4-accent); }
.heal-line { fill: none; stroke: var(--jb4-accent); stroke-width: 2.4; }
.flask { fill: var(--jb4-cyan); fill-opacity: 0.12; stroke: var(--jb4-cyan); stroke-width: 2; }
.flask-lip { stroke: var(--jb4-cyan); stroke-width: 3; stroke-linecap: round; }
.medium { fill: var(--jb4-soil); fill-opacity: 0.45; stroke: var(--jb4-amber); stroke-width: 1; }
.callus { fill: var(--jb4-organ); fill-opacity: 0.8; stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.chip { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
