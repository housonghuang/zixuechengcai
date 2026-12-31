<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'eye' | 'ear'
type EyeCase = 'far' | 'near' | 'myopia' | 'corrected'
type EarCase = 'hear' | 'tube' | 'balance'

const modes: { key: Mode; label: string }[] = [
  { key: 'eye', label: '眼与视觉' },
  { key: 'ear', label: '耳与听觉' }
]
const eyeCases: { key: EyeCase; label: string; tip: string }[] = [
  { key: 'far', label: '看远物', tip: '睫状体舒张，晶状体曲度变小，物像正好落在视网膜上。' },
  { key: 'near', label: '看近物', tip: '睫状体收缩，晶状体曲度变大，仍使物像落在视网膜上。' },
  { key: 'myopia', label: '近视', tip: '晶状体曲度过大或眼球前后径过长，物像落在视网膜前方。' },
  { key: 'corrected', label: '凹透镜矫正', tip: '凹透镜使入射光线先发散，物像后移并落在视网膜上。' }
]
const earCases: { key: EarCase; label: string; tip: string }[] = [
  { key: 'hear', label: '声波传导', tip: '鼓膜振动→听小骨→耳蜗内听觉感受器→听觉神经→大脑皮层听觉中枢。' },
  { key: 'tube', label: '咽鼓管', tip: '咽鼓管连通鼓室与咽，使鼓膜两侧气压保持平衡，避免鼓膜被压破。' },
  { key: 'balance', label: '半规管与前庭', tip: '半规管和前庭内有感受头部位置变化的感受器，与维持身体平衡有关。' }
]

const eyeStages = ['角膜', '瞳孔', '晶状体', '视网膜', '视觉中枢']
const earStages = ['耳廓', '鼓膜', '听小骨', '耳蜗', '听觉中枢']

const mode = ref<Mode>('eye')
const eyeCase = ref<EyeCase>('far')
const earCase = ref<EarCase>('hear')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 4200
let raf = 0
let last = 0

const lensRy = computed(() => {
  if (eyeCase.value === 'far') return 26
  if (eyeCase.value === 'near') return 38
  return 46
})
const focusX = computed(() => (eyeCase.value === 'myopia' ? 226 : 288))
const focusY = computed(() => (eyeCase.value === 'myopia' ? 214 : 218))
const eyeTip = computed(() => eyeCases.find((c) => c.key === eyeCase.value)!.tip)
const earTip = computed(() => earCases.find((c) => c.key === earCase.value)!.tip)
const nearOrMyopia = computed(() => eyeCase.value !== 'far')
function wrapTip(text: string, max = 15): string[] {
  const out: string[] = []
  for (let i = 0; i < text.length; i += max) out.push(text.slice(i, i + max))
  return out.slice(0, 5)
}
const tipLines = computed(() => wrapTip(mode.value === 'eye' ? eyeTip.value : earTip.value))
const stages = computed(() => (mode.value === 'eye' ? eyeStages : earStages))
const stageIdx = computed(() => Math.min(4, Math.floor(progress.value * 5)))

const eyePath1 = computed(() => {
  if (eyeCase.value === 'corrected') return 'M52 138 L86 150 L162 142 Q218 158 288 218'
  return `M52 138 L162 152 Q206 166 ${focusX.value} ${focusY.value}`
})
const eyePath2 = computed(() => {
  if (eyeCase.value === 'corrected') return 'M52 138 L86 158 L162 176 Q218 192 288 218'
  return `M52 138 L162 178 Q204 192 ${focusX.value} ${focusY.value}`
})
const eyeAfterFocus = computed(() =>
  eyeCase.value === 'myopia' ? `M${focusX.value} ${focusY.value} L292 236` : ''
)

type Pt = [number, number]
function pointOn(points: Pt[], t: number): Pt {
  const u = Math.max(0, Math.min(1, t))
  const seg = u * (points.length - 1)
  const i = Math.min(points.length - 2, Math.floor(seg))
  const f = seg - i
  return [
    points[i][0] + (points[i + 1][0] - points[i][0]) * f,
    points[i][1] + (points[i + 1][1] - points[i][1]) * f
  ]
}

const eyeDots = computed(() => {
  const pts: Pt[] =
    eyeCase.value === 'corrected'
      ? [[52, 138], [86, 154], [162, 160], [224, 188], [288, 218]]
      : eyeCase.value === 'myopia'
        ? [[52, 138], [162, 165], [226, 214], [292, 236]]
        : [[52, 138], [162, 165], [232, 196], [288, 218]]
  return [0, 0.45].map((off) => {
    const p = pointOn(pts, (progress.value + off) % 1)
    return { x: p[0], y: p[1] }
  })
})

const earPath: Pt[] = [[64, 186], [126, 186], [166, 186], [206, 176], [244, 188], [278, 178], [324, 174]]
const earDots = computed(() =>
  [0, 0.35, 0.7].map((off) => {
    const p = pointOn(earPath, (progress.value + off) % 1)
    return { x: p[0], y: p[1] }
  })
)
const waveOpacity = computed(() => 0.45 + 0.5 * Math.abs(Math.sin(progress.value * Math.PI * 4)))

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
  progress.value = i / 5 + 0.01
}
function setMode(m: Mode) {
  mode.value = m
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'eye'
  eyeCase.value = 'far'
  earCase.value = 'hear'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">人体对外界环境的感知：眼与耳</span>
      <span class="sub">切换眼 / 耳与调节状态，播放光线成像或声波传导过程</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.label }}
      </button>
      <template v-if="mode === 'eye'">
        <button
          v-for="c in eyeCases"
          :key="c.key"
          type="button"
          :class="{ on: eyeCase === c.key }"
          @click="eyeCase = c.key"
        >
          {{ c.label }}
        </button>
      </template>
      <template v-else>
        <button
          v-for="c in earCases"
          :key="c.key"
          type="button"
          :class="{ on: earCase === c.key }"
          @click="earCase = c.key"
        >
          {{ c.label }}
        </button>
      </template>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="眼球成像与近视矫正、耳的结构与声波传导交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />
      <defs>
        <marker id="sense-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-accent)" />
        </marker>
        <marker id="sense-arrow-rose" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-rose)" />
        </marker>
      </defs>

      <!-- 主图区 -->
      <rect x="14" y="14" width="414" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12.5">
        {{ mode === 'eye' ? '眼球成像与调节' : '耳的结构与声波传导' }}
      </text>
      <text x="414" y="36" text-anchor="end" class="title-txt" font-size="10">
        {{ mode === 'eye' ? (eyeCase === 'myopia' ? '物像落在视网膜前' : '物像落在视网膜上') : '声波沿传导通路前进' }}
      </text>
      <line x1="28" y1="186" x2="406" y2="186" class="axis" />

      <!-- 眼模式 -->
      <g v-if="mode === 'eye'">
        <!-- 物体 -->
        <line x1="52" y1="210" x2="52" y2="138" class="object-line" marker-end="url(#sense-arrow)" />
        <text x="52" y="228" text-anchor="middle" class="txt" font-size="9.5">物体</text>
        <!-- 凹透镜（矫正） -->
        <g v-if="eyeCase === 'corrected'">
          <path d="M92 122 Q80 186 92 250 L98 250 Q86 186 98 122 Z" class="lens-correct" />
          <text x="95" y="272" text-anchor="middle" class="cyan" font-size="9.5">凹透镜</text>
        </g>
        <!-- 眼球壁 -->
        <path d="M112 102 Q206 96 292 130 Q318 186 292 242 Q206 276 112 270 Q134 186 112 102 Z" class="eye-wall" />
        <path d="M118 110 Q204 104 286 136 Q308 186 286 236 Q204 268 118 262 Q138 186 118 110 Z" class="retina" />
        <!-- 角膜 -->
        <path d="M112 102 Q88 186 112 270" class="cornea" />
        <!-- 虹膜与瞳孔 -->
        <path d="M132 124 Q146 156 132 186" class="iris" />
        <path d="M132 186 Q146 216 132 248" class="iris" />
        <text x="140" y="94" text-anchor="middle" class="txt" font-size="9">虹膜 / 瞳孔</text>
        <!-- 晶状体 -->
        <path
          :d="`M162 ${186 - lensRy} Q${186 + (nearOrMyopia ? 18 : 8)} 186 162 ${186 + lensRy} Q${148 - (nearOrMyopia ? 12 : 4)} 186 162 ${186 - lensRy} Z`"
          class="lens"
        />
        <text x="164" y="290" text-anchor="middle" class="txt" font-size="9.5">
          晶状体（{{ eyeCase === 'far' ? '曲度小' : '曲度大' }}）
        </text>
        <!-- 光线 -->
        <path :d="eyePath1" class="ray" />
        <path :d="eyePath2" class="ray" />
        <path v-if="eyeAfterFocus" :d="eyeAfterFocus" class="ray-rose" />
        <circle v-for="(d, i) in eyeDots" :key="i" :cx="d.x" :cy="d.y" r="4.5" class="photon" />
        <!-- 倒立缩小物像 -->
        <line x1="288" y1="194" x2="288" y2="222" :class="eyeCase === 'myopia' ? 'image-blur' : 'image-sharp'" />
        <text x="300" y="216" class="txt" font-size="9">倒立缩小物像</text>
        <!-- 视神经 -->
        <path d="M298 226 Q330 240 360 258" class="nerve" />
        <text x="364" y="272" class="muted" font-size="9">视神经→视觉中枢</text>
        <!-- 视网膜标注 -->
        <line x1="292" y1="148" x2="334" y2="118" class="leader" />
        <text x="336" y="114" class="txt" font-size="9">视网膜（成像部位）</text>
        <line x1="110" y1="110" x2="80" y2="92" class="leader" />
        <text x="30" y="88" class="txt" font-size="9">角膜</text>
      </g>

      <!-- 耳模式 -->
      <g v-else>
        <!-- 耳廓与外耳道 -->
        <path d="M92 122 Q46 128 48 186 Q50 244 96 252 Q112 250 114 234" class="ear-outer" />
        <path d="M114 176 L166 176 L166 196 L114 196 Z" class="ear-canal" />
        <text x="62" y="112" class="txt" font-size="9">耳廓</text>
        <text x="126" y="166" text-anchor="middle" class="txt" font-size="9">外耳道</text>
        <!-- 声波 -->
        <g :opacity="waveOpacity">
          <path d="M26 160 Q38 186 26 212" class="wave" />
          <path d="M36 150 Q52 186 36 222" class="wave" />
        </g>
        <!-- 鼓膜 -->
        <line x1="168" y1="166" x2="168" y2="206" class="tympanum" :class="{ highlight: earCase === 'hear' || earCase === 'tube' }" />
        <text x="168" y="158" text-anchor="middle" class="txt" font-size="9">鼓膜</text>
        <!-- 听小骨 -->
        <path d="M172 186 L190 176 L200 186 L210 178" class="ossicle" />
        <text x="192" y="158" text-anchor="middle" class="txt" font-size="9">听小骨</text>
        <!-- 半规管与前庭 -->
        <g :opacity="earCase === 'balance' ? 1 : 0.6">
          <path d="M222 172 C208 134 252 118 258 152 C262 172 244 176 240 166" class="semicircle" />
          <path d="M242 164 C244 130 282 130 278 158" class="semicircle" />
          <ellipse cx="236" cy="182" rx="14" ry="10" class="vestibule" />
        </g>
        <text x="252" y="112" text-anchor="middle" :class="earCase === 'balance' ? 'accent' : 'muted'" font-size="9">
          半规管与前庭
        </text>
        <!-- 耳蜗 -->
        <path d="M250 184 C280 174 302 190 296 214 C290 236 260 240 254 222 C250 210 266 202 276 210" class="cochlea" />
        <text x="282" y="256" text-anchor="middle" class="txt" font-size="9">耳蜗（听觉感受器）</text>
        <!-- 听觉神经 -->
        <path d="M296 206 Q322 188 350 178" class="nerve" />
        <text x="354" y="178" class="title-txt" font-size="9">听觉神经</text>
        <text x="354" y="192" class="muted" font-size="9">→听觉中枢</text>
        <!-- 咽鼓管 -->
        <path d="M202 196 Q220 246 260 276" :class="earCase === 'tube' ? 'tube-on' : 'tube'" />
        <text x="266" y="282" :class="earCase === 'tube' ? 'accent' : 'muted'" font-size="9">咽鼓管→咽（平衡鼓膜两侧气压）</text>
        <!-- 传导光点 -->
        <circle v-for="(d, i) in earDots" :key="i" :cx="d.x" :cy="d.y" r="4.5" class="photon" />
      </g>

      <!-- 右：要点面板 -->
      <rect x="440" y="14" width="206" height="300" rx="12" class="panel" />
      <text x="454" y="36" class="accent" font-size="12.5">结构与要点</text>
      <g v-if="mode === 'eye'" class="txt" font-size="9.8">
        <text x="454" y="62">· 虹膜调节瞳孔大小</text>
        <text x="454" y="82">· 晶状体：看近曲度变大</text>
        <text x="454" y="102">· 看远曲度变小</text>
        <text x="454" y="122">· 视网膜是成像部位</text>
        <text x="454" y="142">· 物像倒立、缩小</text>
        <text x="454" y="162">· 视觉在大脑皮层形成</text>
        <rect x="452" y="180" width="182" height="118" rx="9" class="callout" />
        <text x="462" y="200" class="title-txt" font-size="10.5">{{ eyeCases.find((c) => c.key === eyeCase)!.label }}</text>
        <text v-for="(line, i) in tipLines" :key="i" x="462" :y="220 + i * 15" class="txt" font-size="9.5">{{ line }}</text>
      </g>
      <g v-else class="txt" font-size="9.8">
        <text x="454" y="62">· 鼓膜随声波振动</text>
        <text x="454" y="82">· 听小骨传递并放大</text>
        <text x="454" y="102">· 耳蜗内有听觉感受器</text>
        <text x="454" y="122">· 听觉在大脑皮层形成</text>
        <text x="454" y="142">· 半规管、前庭管平衡</text>
        <text x="454" y="162">· 咽鼓管平衡两侧气压</text>
        <rect x="452" y="180" width="182" height="118" rx="9" class="callout" />
        <text x="462" y="200" class="title-txt" font-size="10.5">{{ earCases.find((c) => c.key === earCase)!.label }}</text>
        <text v-for="(line, i) in tipLines" :key="i" x="462" :y="220 + i * 15" class="txt" font-size="9.5">{{ line }}</text>
      </g>

      <!-- 底部通路 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">
        {{ mode === 'eye' ? '视觉形成通路' : '听觉形成通路' }}（点击节点定位）
      </text>
      <g v-for="(s, i) in stages" :key="s" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 122" y="358" width="114" height="36" rx="8" class="chip" :class="{ on: stageIdx === i }" />
        <text :x="85 + i * 122" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="10.5">
          {{ i + 1 }}. {{ s }}
        </text>
        <path v-if="i < 4" :d="`M${142 + i * 122} 376 L${148 + i * 122} 376`" class="chain-arrow" marker-end="url(#sense-arrow)" />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        {{ mode === 'eye' ? eyeCases.find((c) => c.key === eyeCase)!.label : earCases.find((c) => c.key === earCase)!.label }}
        · 当前：{{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ mode === 'eye' ? eyeTip : earTip }}</span>
    </div>
    <div class="note">近视可用凹透镜矫正；遇到巨大声响时迅速张口或闭嘴堵耳，使咽鼓管张开、保持鼓膜两侧气压平衡。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.cyan { fill: var(--jb3-cyan); }
.title-txt { fill: var(--jb3-title); }
.axis { stroke: var(--jb3-border); stroke-width: 1; stroke-dasharray: 5 4; }
.object-line { stroke: var(--jb3-green); stroke-width: 2.5; }
.eye-wall { fill: var(--jb3-panel); stroke: var(--jb3-organ-stroke); stroke-width: 2.4; }
.retina { fill: none; stroke: var(--jb3-amber); stroke-width: 2; }
.cornea { fill: none; stroke: var(--jb3-cyan); stroke-width: 3; }
.iris { fill: none; stroke: var(--jb3-organ-stroke); stroke-width: 4; stroke-linecap: round; }
.lens { fill: var(--jb3-cyan); fill-opacity: 0.45; stroke: var(--jb3-accent); stroke-width: 2; }
.lens-correct { fill: var(--jb3-purple); fill-opacity: 0.6; stroke: var(--jb3-purple); stroke-width: 1.8; }
.ray { fill: none; stroke: var(--jb3-amber); stroke-width: 1.8; }
.ray-rose { fill: none; stroke: var(--jb3-rose); stroke-width: 1.8; stroke-dasharray: 4 3; }
.photon { fill: var(--jb3-amber); stroke: var(--jb3-white); stroke-width: 1.2; }
.image-sharp { stroke: var(--jb3-rose); stroke-width: 3; }
.image-blur { stroke: var(--jb3-rose); stroke-width: 3; stroke-dasharray: 3 2; }
.nerve { fill: none; stroke: var(--jb3-purple); stroke-width: 2.4; }
.leader { stroke: var(--jb3-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.ear-outer { fill: var(--jb3-organ); fill-opacity: 0.35; stroke: var(--jb3-organ-stroke); stroke-width: 2.4; }
.ear-canal { fill: var(--jb3-panel); stroke: var(--jb3-organ-stroke); stroke-width: 1.6; }
.wave { fill: none; stroke: var(--jb3-cyan); stroke-width: 2.2; }
.tympanum { stroke: var(--jb3-amber); stroke-width: 3.5; stroke-linecap: round; }
.tympanum.highlight { stroke: var(--jb3-accent); stroke-width: 4.5; }
.ossicle { fill: none; stroke: var(--jb3-white); stroke-width: 3; stroke-linecap: round; }
.semicircle { fill: none; stroke: var(--jb3-purple); stroke-width: 2.6; }
.vestibule { fill: var(--jb3-purple); fill-opacity: 0.4; stroke: var(--jb3-purple); stroke-width: 1.4; }
.cochlea { fill: none; stroke: var(--jb3-accent-strong); stroke-width: 3.2; stroke-linecap: round; }
.tube { fill: none; stroke: var(--jb3-muted); stroke-width: 2.6; }
.tube-on { fill: none; stroke: var(--jb3-green); stroke-width: 3.6; }
.callout { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.chip { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.chip.on { fill: var(--jb3-on); stroke: var(--jb3-accent-strong); stroke-width: 1.8; }
.chain-arrow { stroke: var(--jb3-muted); stroke-width: 1.4; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
