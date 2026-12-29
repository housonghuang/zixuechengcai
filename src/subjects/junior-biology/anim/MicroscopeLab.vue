<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const steps = [
  { name: '① 取镜和安放', short: '取镜安放', desc: '一手握镜臂、一手托镜座，放在实验台距边缘约 7 厘米处，略偏左，安装好目镜和物镜。' },
  { name: '② 对光', short: '对光', desc: '转动转换器使低倍物镜对准通光孔，把较大光圈对准通光孔；左眼注视目镜，转动反光镜，直到通过目镜看到白亮的圆形视野。' },
  { name: '③ 放置装片', short: '放装片', desc: '把玻片标本放在载物台上，用压片夹压住，标本要正对通光孔的中心。' },
  { name: '④ 下降镜筒', short: '降镜筒', desc: '转动粗准焦螺旋，使镜筒缓缓下降，此时眼睛一定要从侧面看着物镜，防止物镜压碎玻片标本。' },
  { name: '⑤ 调焦观察', short: '调焦观察', desc: '左眼向目镜内看，逆时针转动粗准焦螺旋使镜筒缓缓上升，直到看清物像；再略微转动细准焦螺旋，使物像更清晰。' },
  { name: '⑥ 清洁收镜', short: '清洁收镜', desc: '观察完毕，取下玻片标本，擦拭镜头，转动转换器把物镜偏到两旁，将镜筒降到最低处，放回镜箱。' }
]

const eyeOptions = [5, 10, 15]
const objOptions = [4, 10, 40]
const eyeIdx = ref(1)
const objIdx = ref(1)
const eyepiece = computed(() => eyeOptions[eyeIdx.value])
const objective = computed(() => objOptions[objIdx.value])
const magnification = computed(() => eyepiece.value * objective.value)
const isHigh = computed(() => objective.value === 40)

const step = ref(0)
const phase = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 2000
let raf = 0
let last = 0

const lightOn = computed(() => step.value >= 1)
const tubeOffset = computed(() => {
  if (step.value === 3) return 10 + phase.value * 16
  if (step.value === 4) return 26 * (1 - phase.value)
  return 0
})
const progressPct = computed(() => ((step.value + phase.value) / steps.length) * 100)

const slideX = ref(0)
const slideY = ref(0)
const quizAnswer = ref('')
const quizFeedback = ref('')
const quizDirections = ['左上方', '右上方', '左下方', '右下方']

const cells = computed(() => {
  if (isHigh.value) {
    return [
      { x: 452, y: 118, r: 34 },
      { x: 540, y: 130, r: 34 },
      { x: 494, y: 194, r: 34 }
    ]
  }
  const out: { x: number; y: number; r: number }[] = []
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      out.push({ x: 444 + col * 52, y: 100 + row * 50, r: 19 })
    }
  }
  return out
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
function setLowHigh(high: boolean) {
  objIdx.value = high ? 2 : 1
}
function moveSlide(dx: number, dy: number) {
  slideX.value = Math.max(-24, Math.min(24, slideX.value + dx))
  slideY.value = Math.max(-24, Math.min(24, slideY.value + dy))
}
function answerQuiz(dir: string) {
  quizAnswer.value = dir
  quizFeedback.value =
    dir === '左上方'
      ? '正确！物像偏在视野左上方，装片也向左上方移动，物像就会向右下方移到视野中央（物像偏哪，装片往哪移）。'
      : `再想想：视野中物像偏左上方，成倒像时装片要向同一方向（左上方）移动，物像才会移到中央。`
}
function reset() {
  playing.value = false
  stopRaf()
  step.value = 0
  phase.value = 0
  eyeIdx.value = 1
  objIdx.value = 1
  slideX.value = 0
  slideY.value = 0
  quizAnswer.value = ''
  quizFeedback.value = ''
}

onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">学习使用显微镜</span>
      <span class="sub">放大倍数＝目镜×物镜 · 成倒像 · 先低倍后高倍 · 对光与调焦步骤演示</span>
    </div>

    <div class="picks">
      <button v-for="(s, i) in steps" :key="s.short" :class="{ on: step === i }" @click="setStep(i)">{{ s.short }}</button>
      <span class="jb-sep"></span>
      <button :class="{ on: !isHigh }" @click="setLowHigh(false)">低倍镜</button>
      <button :class="{ on: isHigh }" @click="setLowHigh(true)">高倍镜</button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="显微镜结构、对光调焦步骤、倒像与装片移动方向示意图">
      <rect x="0" y="0" width="660" height="420" class="jb-bg" />
      <defs>
        <clipPath id="mi-field-clip"><circle cx="498" cy="154" r="82" /></clipPath>
      </defs>

      <!-- 左侧：显微镜 -->
      <rect x="14" y="14" width="330" height="372" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">{{ steps[step].name }}</text>
      <text x="330" y="36" text-anchor="end" class="jb-text" font-size="10.5">{{ magnification }}×（{{ eyepiece }}× × {{ objective }}×）</text>

      <!-- 光线 -->
      <g :class="['jb-beam', { on: lightOn }]">
        <path d="M198 326 L198 288 L198 240 L198 102" />
      </g>

      <!-- 镜座、镜柱、镜臂 -->
      <path d="M104 368 Q198 346 286 368 L286 378 L104 378 Z" class="jb-metal" />
      <path d="M198 368 L198 302" class="jb-metal-line" />
      <path d="M236 316 Q284 290 268 188 Q260 132 224 126" class="jb-arm" />

      <!-- 镜筒（随调焦步骤上下） -->
      <g :transform="`translate(0 ${tubeOffset})`">
        <rect x="184" y="96" width="28" height="142" rx="5" class="jb-metal" />
        <rect x="181" y="74" width="34" height="26" rx="4" class="jb-metal" />
        <text x="150" y="90" class="jb-text" font-size="10">目镜 {{ eyepiece }}×</text>
        <line x1="176" y1="88" x2="181" y2="88" class="jb-leader" />
        <rect x="174" y="236" width="48" height="14" rx="4" class="jb-metal" />
        <text x="132" y="248" class="jb-text" font-size="10">转换器</text>
        <line x1="168" y1="244" x2="174" y2="244" class="jb-leader" />
        <!-- 物镜：低倍短、高倍长 -->
        <rect :x="isHigh ? 194 : 196" y="250" :width="12" :height="isHigh ? 36 : 24" rx="3" class="jb-lens" />
        <text x="230" y="272" class="jb-accent" font-size="10">{{ objective }}× 物镜</text>
      </g>

      <!-- 粗、细准焦螺旋 -->
      <circle cx="266" cy="190" r="16" :class="['jb-knob', { on: step === 3 || step === 4 }]" />
      <text x="286" y="194" class="jb-text" font-size="9.5">粗准焦</text>
      <circle cx="264" cy="224" r="10" :class="['jb-knob', { on: step === 4 }]" />
      <text x="280" y="228" class="jb-text" font-size="9.5">细准焦</text>

      <!-- 载物台、通光孔、压片夹、遮光器、反光镜 -->
      <rect x="118" y="288" width="160" height="12" rx="3" class="jb-stage" />
      <rect :x="186 + slideX * 0.45" :y="284 + slideY * 0.2" width="26" height="6" rx="1" class="jb-slide" />
      <text x="124" y="308" class="jb-text" font-size="9.5">载物台 / 通光孔</text>
      <ellipse cx="198" cy="308" rx="16" ry="4" class="jb-diaphragm" />
      <text x="232" y="310" class="jb-text" font-size="9.5">遮光器</text>
      <ellipse cx="198" cy="332" rx="20" ry="9" :class="['jb-mirror', { on: lightOn }]" :transform="`rotate(${lightOn ? -18 : 12} 198 332)`" />
      <text x="232" y="336" class="jb-text" font-size="9.5">反光镜</text>
      <text x="28" y="372" class="jb-text" font-size="10">
        高倍镜下只用细准焦螺旋；低倍镜下先看清再换高倍。
      </text>

      <!-- 右侧：视野 -->
      <rect x="356" y="14" width="290" height="372" rx="12" class="jb-panel" />
      <text x="370" y="36" class="jb-accent" font-size="13">目镜视野（倒像）</text>
      <text x="632" y="36" text-anchor="end" class="jb-text" font-size="10">
        {{ isHigh ? '高倍：细胞大而少、视野较暗' : '低倍：细胞小而多、视野较亮' }}
      </text>
      <circle cx="498" cy="154" r="84" :class="['jb-field', { high: isHigh, dark: !lightOn }]" />
      <g clip-path="url(#mi-field-clip)">
        <g v-for="(c, i) in cells" :key="i">
          <ellipse :cx="c.x" :cy="c.y" :rx="c.r" :ry="c.r * 0.72" class="jb-cell" />
          <circle :cx="c.x" :cy="c.y" :r="c.r * 0.26" class="jb-cell-nuc" />
        </g>
        <!-- 玻片上写正立「上」，视野中成 180° 倒像；装片移动 dx,dy → 物像移动 -dx,-dy -->
        <g :transform="`translate(${498 - slideX * 2} ${154 - slideY * 2}) rotate(180)`">
          <text x="0" y="9" text-anchor="middle" class="jb-letter" font-size="34" font-weight="700">上</text>
        </g>
        <!-- 目标偏左上方示意 -->
        <circle v-if="!quizAnswer" cx="452" cy="112" r="22" class="jb-target" />
        <text v-if="!quizAnswer" x="452" y="116" text-anchor="middle" class="jb-accent" font-size="9">目标</text>
      </g>
      <line x1="414" y1="154" x2="582" y2="154" class="jb-cross" />
      <line x1="498" y1="70" x2="498" y2="238" class="jb-cross" />
      <text x="498" y="256" text-anchor="middle" class="jb-text" font-size="10.5">
        装片位移 ({{ slideX }}, {{ slideY }}) → 物像反向移动 ({{ -slideX }}, {{ -slideY }})
      </text>
      <!-- 倍速/倍率读数 -->
      <rect x="370" y="268" width="262" height="52" rx="9" class="jb-readout" />
      <text x="384" y="290" class="jb-accent" font-size="13">放大倍数 = {{ eyepiece }} × {{ objective }} = {{ magnification }} 倍</text>
      <text x="384" y="310" class="jb-text" font-size="10">倍数越大，视野中细胞越大、数目越少、视野越暗</text>
      <text x="370" y="346" class="jb-text" font-size="10">物像偏左上方 → 装片向左上方移</text>
      <text x="370" y="366" class="jb-note-svg" font-size="10">物像偏哪，装片往哪移</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-btn" @click="togglePlay">{{ playing ? '暂停演示' : '自动演示' }}</button>
      <button class="jb-chip" @click="setStep((step + 1) % steps.length)">下一步 →</button>
      <button class="jb-chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="picks sub-picks">
      <span class="jb-label">移动装片：</span>
      <button @click="moveSlide(0, -6)">↑ 上移</button>
      <button @click="moveSlide(0, 6)">↓ 下移</button>
      <button @click="moveSlide(-6, 0)">← 左移</button>
      <button @click="moveSlide(6, 0)">→ 右移</button>
      <span class="jb-sep"></span>
      <span class="jb-label">物像偏左上，装片应移向：</span>
      <button v-for="d in quizDirections" :key="d" :class="{ on: quizAnswer === d }" @click="answerQuiz(d)">{{ d }}</button>
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ steps[step].name }}</b><span class="jb-chip static">{{ magnification }}×</span></div>
        <p class="jb-text">{{ steps[step].desc }}</p>
        <p class="jb-note">{{ quizFeedback || '试试移动装片：装片向右，倒像向左移；想让物像回中央，装片要往物像偏离的方向移。' }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>目镜与物镜倍数</b><span class="jb-chip static">计算与操作</span></div>
        <label class="jb-slider">目镜倍数：<b>{{ eyepiece }}×</b>
          <input type="range" min="0" max="2" step="1" :value="eyeIdx" @input="eyeIdx = Number(($event.target as HTMLInputElement).value)" />
        </label>
        <label class="jb-slider">物镜倍数：<b>{{ objective }}×</b>
          <input type="range" min="0" max="2" step="1" :value="objIdx" @input="objIdx = Number(($event.target as HTMLInputElement).value)" />
        </label>
        <p class="jb-text">低倍（4×、10×）→ 高倍（40×）：先在低倍下找到并移到视野中央，再转转换器换高倍，只调节细准焦螺旋。</p>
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
.sub-picks { margin-top: 10px; }
.jb-sep { width: 1px; height: 18px; background: #334155; }
.jb-label { font-size: 11.5px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #334155; stroke-width: 1.2; }
.jb-beam { opacity: 0; }
.jb-beam.on { opacity: 1; }
.jb-beam path { fill: none; stroke: #fbbf24; stroke-width: 5; stroke-dasharray: 7 6; opacity: 0.55; }
.jb-metal { fill: #1e293b; stroke: #94a3b8; stroke-width: 2; }
.jb-metal-line { fill: none; stroke: #94a3b8; stroke-width: 8; }
.jb-arm { fill: none; stroke: #94a3b8; stroke-width: 10; stroke-linecap: round; }
.jb-lens { fill: #0e2a3a; stroke: #38bdf8; stroke-width: 2; }
.jb-leader { stroke: #64748b; stroke-width: 1.2; }
.jb-knob { fill: #0f172a; stroke: #64748b; stroke-width: 2; }
.jb-knob.on { stroke: #fbbf24; fill: #422006; }
.jb-stage { fill: #334155; stroke: #94a3b8; stroke-width: 1.6; }
.jb-slide { fill: #7dd3fc; stroke: #e0f2fe; stroke-width: 1; }
.jb-diaphragm { fill: #0f172a; stroke: #94a3b8; stroke-width: 1.5; }
.jb-mirror { fill: #0e2a3a; stroke: #38bdf8; stroke-width: 2; }
.jb-mirror.on { fill: #fef3c7; stroke: #fbbf24; }
.jb-field { fill: #111c33; stroke: #64748b; stroke-width: 3; }
.jb-field.dark { fill: #09101d; }
.jb-field.high { fill: #0c1728; }
.jb-cell { fill: #1e3a5f; stroke: #60a5fa; stroke-width: 1.8; }
.jb-cell-nuc { fill: #a78bfa; }
.jb-letter { fill: #fbbf24; }
.jb-target { fill: none; stroke: #fb7185; stroke-width: 2; stroke-dasharray: 5 4; }
.jb-cross { stroke: #64748b; stroke-width: 1; stroke-dasharray: 4 5; opacity: 0.6; }
.jb-readout { fill: #111c33; stroke: #0e7490; stroke-width: 1.2; }
.jb-note-svg { fill: #fbbf24; }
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
.jb-slider { display: block; font-size: 12px; color: #cbd5e1; margin: 8px 0; }
.jb-slider b { color: #93c5fd; }
.jb-slider input { width: 100%; accent-color: #3b82f6; margin-top: 4px; }
.jb-note { margin: 8px 0 0; font-size: 11.5px; color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; line-height: 1.7; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
