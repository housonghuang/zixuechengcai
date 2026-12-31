<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type SceneKey = 'choice' | 'light' | 'dark'
type FocusKey = 'abiotic' | 'biotic' | 'adapt'

const scenes: { key: SceneKey; label: string; hint: string }[] = [
  { key: 'choice', label: '明暗对照', hint: '除光照外，温度、水分等其他条件都相同' },
  { key: 'light', label: '全明环境', hint: '明亮环境中鼠妇活动较多、分布较分散' },
  { key: 'dark', label: '全暗环境', hint: '阴暗环境中鼠妇趋于安静、聚集' }
]
const focuses: { key: FocusKey; label: string }[] = [
  { key: 'abiotic', label: '非生物因素' },
  { key: 'biotic', label: '生物间关系' },
  { key: 'adapt', label: '适应与影响环境' }
]

const relations = [
  { name: '捕食', desc: '七星瓢虫捕食蚜虫', icon: '→' },
  { name: '竞争', desc: '杂草与水稻争阳光、养分', icon: '⇄' },
  { name: '合作', desc: '蚂蚁共同搬运食物', icon: '＋' },
  { name: '寄生', desc: '蛔虫寄生在人的小肠内', icon: '⊕' },
  { name: '共生', desc: '豆科植物与根瘤菌互利', icon: '⇆' }
]

const abiotic = [
  { name: '光', desc: '影响鼠妇分布、植物开花' },
  { name: '温度', desc: '影响酶活性与生物分布' },
  { name: '水', desc: '一切生物生命活动离不开水' },
  { name: '空气', desc: '提供呼吸所需的 O₂ 与 CO₂' },
  { name: '土壤', desc: '影响植物扎根与无机盐吸收' }
]

const scene = ref<SceneKey>('choice')
const focus = ref<FocusKey>('abiotic')
const t = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 4200
let raf = 0
let last = 0

const woodlice = [
  { x: 58, y: 106, dx: 232, dy: 102, phase: 0.02 },
  { x: 112, y: 142, dx: 284, dy: 148, phase: 0.08 },
  { x: 264, y: 188, dx: 256, dy: 196, phase: 0.14 },
  { x: 146, y: 232, dx: 304, dy: 238, phase: 0.2 },
  { x: 300, y: 260, dx: 238, dy: 258, phase: 0.26 },
  { x: 138, y: 92, dx: 296, dy: 96, phase: 0.32 },
  { x: 226, y: 216, dx: 270, dy: 222, phase: 0.38 },
  { x: 44, y: 154, dx: 222, dy: 166, phase: 0.44 },
  { x: 286, y: 178, dx: 312, dy: 182, phase: 0.5 },
  { x: 88, y: 118, dx: 264, dy: 130, phase: 0.56 },
  { x: 248, y: 266, dx: 290, dy: 272, phase: 0.62 },
  { x: 52, y: 224, dx: 246, dy: 214, phase: 0.68 }
]

const gather = computed(() => {
  const raw = scene.value === 'choice' ? Math.min(1, t.value * 1.35) : 0
  return raw * raw * (3 - 2 * raw)
})
const darkOnRight = ref(true)
const darkCount = computed(() => {
  const darkSide = darkOnRight.value ? 'right' : 'left'
  if (scene.value === 'dark') return woodlice.length
  if (scene.value === 'light') return 0
  return woodlice.filter((w, i) => {
    const pos = positionOf(w, i)
    return darkSide === 'right' ? pos.x > 180 : pos.x < 180
  }).length
})
const lightCount = computed(() => woodlice.length - darkCount.value)
const progressPct = computed(() => (t.value / 1) * 100)
const activeScene = computed(() => scenes.find((s) => s.key === scene.value)!)

function positionOf(w: (typeof woodlice)[number], i: number) {
  const wobble = Math.sin(t.value * Math.PI * 2 + w.phase * 6.28) * 3
  const g = scene.value === 'choice' ? gather.value : 0
  const sx = w.x + (1 - g) * wobble
  const sy = w.y + Math.cos(t.value * Math.PI * 2 + w.phase * 6.28) * 2
  const tx = darkOnRight.value ? w.dx : 364 - w.dx
  const ty = w.dy
  return { x: sx + (tx - sx) * g + wobble * 0.4, y: sy + (ty - sy) * g, rot: Math.round((i % 3) * 14 - 14) }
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
function setScene(key: SceneKey) {
  scene.value = key
  t.value = 0
}
function setFocus(key: FocusKey) {
  focus.value = key
}
function flipDark() {
  darkOnRight.value = !darkOnRight.value
}
function reset() {
  playing.value = false
  stopRaf()
  scene.value = 'choice'
  focus.value = 'abiotic'
  darkOnRight.value = true
  t.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">生物与环境的相互作用</span>
      <span class="sub">切换光照条件观察鼠妇分布，认识生态因素与生物适应、影响环境</span>
    </div>

    <div class="picks">
      <button v-for="s in scenes" :key="s.key" type="button" :class="{ on: scene === s.key }" @click="setScene(s.key)">
        {{ s.label }}
      </button>
      <button type="button" @click="flipDark">调换明暗位置</button>
    </div>
    <div class="picks">
      <button v-for="f in focuses" :key="f.key" type="button" :class="{ on: focus === f.key }" @click="setFocus(f.key)">
        {{ f.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="光对鼠妇分布影响的对照实验与生态因素、生物关系示意图">
      <rect x="0" y="0" width="660" height="420" class="svg-bg" />
      <defs>
        <marker id="jb3-int-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" class="arrow-head" />
        </marker>
      </defs>

      <!-- 左：鼠妇明暗选择实验装置 -->
      <rect x="14" y="14" width="336" height="286" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">探究：光对鼠妇分布的影响</text>
      <text x="28" y="54" class="muted" font-size="9.5">对照实验 · 单一变量（光照） · 重复取平均值</text>

      <rect x="30" y="68" width="304" height="196" rx="8" class="box" />
      <rect x="30" y="68" width="152" height="196" :class="darkOnRight ? 'lit-side' : 'shade-side'" />
      <rect x="182" y="68" width="152" height="196" :class="darkOnRight ? 'shade-side' : 'lit-side'" />
      <line x1="182" y1="68" x2="182" y2="264" class="divider" />
      <text x="106" y="88" text-anchor="middle" class="side-label" font-size="11">
        {{ darkOnRight ? '明亮' : '阴暗' }}
      </text>
      <text x="258" y="88" text-anchor="middle" class="side-label" font-size="11">
        {{ darkOnRight ? '阴暗' : '明亮' }}
      </text>
      <g v-if="scene === 'choice'">
        <circle cx="106" cy="110" r="11" class="sun" />
        <text x="106" y="114" text-anchor="middle" class="ink" font-size="9">光</text>
      </g>
      <g v-if="scene === 'choice'" :transform="darkOnRight ? 'translate(258 110)' : 'translate(106 110)'">
        <rect x="-11" y="-11" width="22" height="22" rx="5" class="shade-box" />
        <text x="0" y="4" text-anchor="middle" class="shade-txt" font-size="9">暗</text>
      </g>

      <!-- 12 只鼠妇 -->
      <g v-for="(w, i) in woodlice" :key="i" :transform="`translate(${positionOf(w, i).x.toFixed(1)} ${positionOf(w, i).y.toFixed(1)}) rotate(${positionOf(w, i).rot})`">
        <ellipse cx="0" cy="0" rx="9" ry="5.5" class="louse" />
        <line x1="-1" y1="-4" x2="-4" y2="-9" class="antenna" />
        <line x1="1" y1="-4" x2="4" y2="-9" class="antenna" />
        <path d="M-3 -4 L-3 4 M1 -4 L1 4 M5 -3 L5 3" class="louse-line" />
      </g>

      <text x="182" y="284" text-anchor="middle" class="muted" font-size="9.5">
        明亮 {{ lightCount }} 只 ｜ 阴暗 {{ darkCount }} 只（共 12 只）
      </text>

      <!-- 右：生态因素 / 生物关系 / 适应与影响 -->
      <rect x="362" y="14" width="284" height="286" rx="12" class="panel" />
      <text x="376" y="36" class="accent" font-size="13">
        {{ focus === 'abiotic' ? '非生物因素' : focus === 'biotic' ? '生物因素：五种关系' : '生物适应并影响环境' }}
      </text>
      <text x="376" y="54" class="muted" font-size="9.5">
        {{ focus === 'abiotic' ? '光、温度、水、空气、土壤共同作用' : focus === 'biotic' ? '同种或不同种生物之间的相互作用' : '环境影响生物，生物也能改变环境' }}
      </text>

      <g v-if="focus === 'abiotic'">
        <circle cx="504" cy="152" r="34" class="organism" />
        <text x="504" y="149" text-anchor="middle" class="ink" font-size="11">生物</text>
        <text x="504" y="163" text-anchor="middle" class="ink" font-size="9">生命活动</text>
        <g v-for="(a, i) in abiotic" :key="a.name">
          <line
            :x1="[402, 430, 504, 578, 606][i]"
            :y1="[92, 236, 86, 236, 92][i]"
            :x2="504 + ([402, 430, 504, 578, 606][i] - 504) * 0.24"
            :y2="152 + ([92, 236, 86, 236, 92][i] - 152) * 0.26"
            class="effect-line"
            marker-end="url(#jb3-int-arrow)"
          />
          <text :x="[388, 404, 504, 604, 620][i]" :y="[80, 254, 74, 254, 80][i]" :text-anchor="i === 2 ? 'middle' : i === 0 || i === 1 || i === 4 ? 'start' : 'end'" class="title-txt" font-size="10.5">
            {{ a.name }}
          </text>
          <text :x="[388, 404, 504, 604, 620][i]" :y="[94, 268, 88, 268, 94][i]" :text-anchor="i === 2 ? 'middle' : i === 0 || i === 1 || i === 4 ? 'start' : 'end'" class="muted" font-size="8.2">
            {{ a.desc }}
          </text>
        </g>
      </g>

      <g v-else-if="focus === 'biotic'">
        <g v-for="(r, i) in relations" :key="r.name">
          <rect x="376" :y="68 + i * 44" width="256" height="38" rx="8" class="chip" />
          <text x="390" :y="91 + i * 44" class="title-txt" font-size="11">{{ r.name }}</text>
          <text x="430" :y="91 + i * 44" class="accent" font-size="12">{{ r.icon }}</text>
          <text x="452" :y="91 + i * 44" class="txt" font-size="9.5">{{ r.desc }}</text>
        </g>
      </g>

      <g v-else>
        <rect x="376" y="70" width="256" height="100" rx="10" class="chip" />
        <text x="390" y="90" class="title-txt" font-size="11">适应环境</text>
        <text x="390" y="110" class="txt" font-size="9.5">骆驼刺根系发达，适应干旱；</text>
        <text x="390" y="128" class="txt" font-size="9.5">海豹皮下脂肪厚，适应寒冷。</text>
        <text x="390" y="150" class="muted" font-size="9">形态、生理与行为都与环境相匹配</text>
        <rect x="376" y="182" width="256" height="100" rx="10" class="chip" />
        <text x="390" y="202" class="title-txt" font-size="11">影响和改变环境</text>
        <text x="390" y="222" class="txt" font-size="9.5">蚯蚓疏松土壤、提高肥力；</text>
        <text x="390" y="240" class="txt" font-size="9.5">大树蒸腾作用增加空气湿度。</text>
        <text x="390" y="262" class="muted" font-size="9">生物与环境相互作用、相互依存</text>
      </g>

      <!-- 底部结论 -->
      <rect x="14" y="312" width="632" height="96" rx="12" class="panel" />
      <text x="28" y="334" class="accent" font-size="11.5">实验判读</text>
      <text x="112" y="334" class="txt" font-size="10.5">{{ activeScene.hint }}</text>
      <text x="28" y="356" class="txt" font-size="10.5">
        鼠妇喜欢阴暗环境：{{ scene === 'choice' ? '随时间推移，多数鼠妇爬向阴暗一侧' : scene === 'light' ? '明亮条件下无明暗差异，不作为对照' : '全暗条件下无明暗差异，不作为对照' }}。
      </text>
      <text x="28" y="378" class="muted" font-size="9.5">
        实验用多只鼠妇并重复多次取平均值，可减小偶然性；实验后应将鼠妇放回适合它生存的自然环境。
      </text>
      <rect x="28" y="388" width="596" height="8" rx="4" class="progress-track" />
      <rect x="28" y="388" :width="596 * progressPct / 100" height="8" rx="4" class="progress-fill" />
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放分布变化' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">明亮 {{ lightCount }} 只 · 阴暗 {{ darkCount }} 只 · 聚集程度 {{ Math.round(gather * 100) }}%</span>
    </div>

    <div class="row">
      <b>结论：</b>
      <span>生态因素包括非生物因素和生物因素；光会影响鼠妇的分布。生物既能适应环境，也能影响和改变环境。</span>
    </div>
    <div class="note">提示：探究实验只能有一个变量（光照），其他条件保持一致；点击「调换明暗位置」可排除鼠妇偏好某一侧位置的干扰。</div>
  </div>
</template>

<style scoped>
.svg-bg { fill: var(--jb3-bg); }
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.4; }
.box { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1.4; }
.lit-side { fill: var(--jb3-amber); opacity: 0.22; }
.shade-side { fill: var(--jb3-on); opacity: 0.8; }
.divider { stroke: var(--jb3-border); stroke-width: 1.6; stroke-dasharray: 4 3; }
.sun { fill: var(--jb3-amber); stroke: var(--jb3-amber-deep); stroke-width: 1.4; }
.shade-box { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1.2; }
.shade-txt { fill: var(--jb3-muted); }
.louse { fill: var(--jb3-organ); stroke: var(--jb3-organ-stroke); stroke-width: 1.2; }
.louse-line { stroke: var(--jb3-organ-stroke); stroke-width: 0.8; }
.antenna { stroke: var(--jb3-organ-stroke); stroke-width: 0.9; }
.organism { fill: var(--jb3-green-deep); stroke: var(--jb3-green); stroke-width: 2; }
.effect-line { stroke: var(--jb3-accent); stroke-width: 1.5; }
.arrow-head { fill: var(--jb3-accent); }
.chip { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-amber); }
.title-txt { fill: var(--jb3-title); }
.side-label { fill: var(--jb3-title); font-weight: 700; }
.ink { fill: var(--jb3-ink); }
.progress-track { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.progress-fill { fill: var(--jb3-accent-strong); }
.controls { margin-top: 8px; }
</style>
