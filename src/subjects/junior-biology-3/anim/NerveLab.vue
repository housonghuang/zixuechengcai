<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Reflex = 'simple' | 'complex'

const reflexTypes: { key: Reflex; label: string; center: string; tip: string }[] = [
  {
    key: 'simple',
    label: '简单反射（缩手反射）',
    center: '脊髓',
    tip: '生来就有的先天性反射，神经中枢在脊髓，先缩手后感觉疼痛。'
  },
  {
    key: 'complex',
    label: '复杂反射（谈虎色变）',
    center: '大脑皮层',
    tip: '后天生活经验积累形成，需大脑皮层参与；与语言文字有关的反射是人类特有。'
  }
]
const stages = ['感受器', '传入神经', '神经中枢', '传出神经', '效应器']

const reflex = ref<Reflex>('simple')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 4600
let raf = 0
let last = 0

const currentType = computed(() => reflexTypes.find((r) => r.key === reflex.value)!)
const stageIdx = computed(() => Math.min(4, Math.floor(progress.value * 5)))

type Pt = [number, number]
const simplePath: Pt[] = [[88, 252], [148, 226], [212, 158], [248, 158], [326, 208], [408, 246]]
const complexPath: Pt[] = [
  [88, 252], [148, 226], [212, 158], [240, 158], [240, 84], [240, 158], [326, 208], [408, 246]
]
const impulsePath = computed(() => (reflex.value === 'simple' ? simplePath : complexPath))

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
const impulses = computed(() =>
  [0, 0.5].map((off) => {
    const p = pointOn(impulsePath.value, (progress.value + off) % 1)
    return { x: p[0], y: p[1] }
  })
)
const neuronDot = computed(() => {
  const [x, y] = pointOn([[536, 154], [570, 154], [612, 154]], progress.value)
  return { x, y }
})
const effectorPulse = computed(() => 1 + 0.14 * Math.sin(progress.value * Math.PI * 6))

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
  progress.value = (i + 0.5) / 5
}
function setReflex(r: Reflex) {
  reflex.value = r
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  reflex.value = 'simple'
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
      <span class="title">神经调节：神经元与反射弧</span>
      <span class="sub">比较简单反射与复杂反射，播放神经冲动沿反射弧五个环节传导</span>
    </div>

    <div class="picks">
      <button v-for="r in reflexTypes" :key="r.key" type="button" :class="{ on: reflex === r.key }" @click="setReflex(r.key)">
        {{ r.label }}
      </button>
      <button v-for="(s, i) in stages" :key="s" type="button" :class="{ on: stageIdx === i }" @click="jump(i)">
        {{ i + 1 }}.{{ s }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="反射弧五个环节与神经冲动传导、神经元结构示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />
      <defs>
        <marker id="nerve-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-accent)" />
        </marker>
      </defs>

      <!-- 左：反射弧 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12.5">反射弧模式图</text>
      <text x="430" y="36" text-anchor="end" class="title-txt" font-size="10">
        神经中枢：{{ currentType.center }}
      </text>

      <!-- 刺激与感受器（皮肤） -->
      <path d="M52 226 Q70 212 88 226 L88 276 Q70 288 52 276 Z" class="skin" />
      <line x1="70" y1="186" x2="70" y2="220" class="stimulus" marker-end="url(#nerve-arrow)" />
      <text x="70" y="178" text-anchor="middle" class="rose" font-size="9.5">刺激（针刺）</text>
      <circle cx="88" cy="252" r="7" class="receptor" :class="{ lit: stageIdx === 0 }" />
      <text x="70" y="306" text-anchor="middle" class="txt" font-size="9.5">① 感受器</text>

      <!-- 传入神经 -->
      <path d="M94 248 Q150 222 208 160" class="nerve-arc" :class="{ lit: stageIdx === 1 }" marker-end="url(#nerve-arrow)" />
      <text x="148" y="198" text-anchor="middle" :class="stageIdx === 1 ? 'accent' : 'txt'" font-size="9.5">② 传入神经</text>

      <!-- 脊髓（神经中枢） -->
      <ellipse cx="242" cy="158" rx="34" ry="44" class="cord" :class="{ lit: stageIdx === 2 }" />
      <path d="M242 128 Q226 144 236 158 Q226 172 242 188 Q258 172 248 158 Q258 144 242 128 Z" class="gray-matter" />
      <text x="242" y="216" text-anchor="middle" :class="stageIdx === 2 ? 'accent' : 'txt'" font-size="9.5">
        ③ 神经中枢（{{ currentType.center }}）
      </text>

      <!-- 复杂反射：上行至大脑皮层 -->
      <g v-if="reflex === 'complex'">
        <path d="M242 116 L242 88" class="nerve-up" marker-end="url(#nerve-arrow)" />
        <ellipse cx="242" cy="66" rx="48" ry="22" class="brain" />
        <path d="M206 66 Q222 54 238 66 Q254 54 274 66" class="brain-fold" />
        <text x="304" y="70" class="purple" font-size="9.5">大脑皮层参与</text>
      </g>
      <g v-else>
        <text x="242" y="98" text-anchor="middle" class="muted" font-size="9">脊髓完成，不经过大脑皮层</text>
      </g>

      <!-- 传出神经 -->
      <path d="M274 164 Q340 202 400 242" class="nerve-arc" :class="{ lit: stageIdx === 3 }" marker-end="url(#nerve-arrow)" />
      <text x="344" y="194" text-anchor="middle" :class="stageIdx === 3 ? 'accent' : 'txt'" font-size="9.5">④ 传出神经</text>

      <!-- 效应器（肌肉） -->
      <g :transform="`translate(414 246) scale(${effectorPulse.toFixed(3)}) translate(-414 -246)`">
        <ellipse cx="414" cy="246" rx="30" ry="16" class="muscle" :class="{ lit: stageIdx === 4 }" />
        <path d="M392 242 Q414 234 436 242 M392 250 Q414 258 436 250" class="muscle-line" />
      </g>
      <text x="414" y="290" text-anchor="middle" :class="stageIdx === 4 ? 'accent' : 'txt'" font-size="9.5">⑤ 效应器（肌肉）</text>

      <!-- 冲动光点 -->
      <circle v-for="(p, i) in impulses" :key="i" :cx="p.x" :cy="p.y" r="5.5" class="impulse" />

      <!-- 右：神经元与神经系统 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel" />
      <text x="470" y="36" class="accent" font-size="12">神经元（基本单位）</text>
      <!-- 神经元示意 -->
      <path d="M516 140 L492 124 M516 140 L490 140 M516 140 L494 156" class="dendrite" />
      <circle cx="530" cy="140" r="14" class="soma" />
      <circle cx="530" cy="140" r="5.5" class="nucleus" />
      <line x1="544" y1="140" x2="614" y2="140" class="axon" />
      <path d="M560 132 L560 148 M578 132 L578 148 M596 132 L596 148" class="myelin" />
      <path d="M614 140 L628 128 M614 140 L630 140 M614 140 L628 152" class="dendrite" />
      <circle :cx="neuronDot.x" :cy="neuronDot.y" r="4" class="impulse" />
      <text x="474" y="178" class="txt" font-size="9">树突 → 细胞体 → 轴突 → 轴突末梢</text>
      <line x1="470" y1="192" x2="632" y2="192" class="divider" />
      <text x="470" y="212" class="title-txt" font-size="10">神经系统组成</text>
      <text x="470" y="232" class="txt" font-size="9.5">中枢：脑、脊髓</text>
      <text x="470" y="250" class="txt" font-size="9.5">周围：脑神经、脊神经</text>
      <text x="470" y="268" class="muted" font-size="9">大脑皮层是最高级中枢</text>
      <text x="470" y="284" class="muted" font-size="9">小脑协调运动、维持平衡</text>
      <text x="470" y="300" class="muted" font-size="9">脑干调节心跳、呼吸、血压</text>

      <!-- 底部五环节 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">反射弧必须完整，任一环节受损反射都不能完成</text>
      <g v-for="(s, i) in stages" :key="s" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 122" y="358" width="114" height="36" rx="8" class="chip" :class="{ on: stageIdx === i }" />
        <text :x="85 + i * 122" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="10.5">
          {{ i + 1 }}. {{ s }}
        </text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">当前：{{ stages[stageIdx] }} · {{ currentType.center }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row">
      <b>判读：</b><span>{{ currentType.tip }}</span>
    </div>
    <div class="note">反射是神经调节的基本方式，结构基础是反射弧；神经元是神经系统结构和功能的基本单位。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.title-txt { fill: var(--jb3-title); }
.rose { fill: var(--jb3-rose); }
.purple { fill: var(--jb3-purple); }
.skin { fill: var(--jb3-organ); fill-opacity: 0.5; stroke: var(--jb3-organ-stroke); stroke-width: 1.8; }
.stimulus { stroke: var(--jb3-rose); stroke-width: 2.6; }
.receptor { fill: var(--jb3-green); stroke: var(--jb3-green-deep); stroke-width: 1.6; }
.receptor.lit { fill: var(--jb3-amber); }
.nerve-arc { fill: none; stroke: var(--jb3-muted); stroke-width: 2.4; }
.nerve-arc.lit { stroke: var(--jb3-accent); stroke-width: 3.4; }
.nerve-up { fill: none; stroke: var(--jb3-purple); stroke-width: 2.4; }
.cord { fill: var(--jb3-panel); stroke: var(--jb3-accent-strong); stroke-width: 2; }
.cord.lit { fill: var(--jb3-on); stroke: var(--jb3-accent); stroke-width: 2.8; }
.gray-matter { fill: var(--jb3-purple); fill-opacity: 0.45; stroke: var(--jb3-purple); stroke-width: 1.2; }
.brain { fill: var(--jb3-purple); fill-opacity: 0.3; stroke: var(--jb3-purple); stroke-width: 2; }
.brain-fold { fill: none; stroke: var(--jb3-purple); stroke-width: 1.4; }
.muscle { fill: var(--jb3-organ-2); stroke: var(--jb3-organ-stroke); stroke-width: 1.8; }
.muscle.lit { fill: var(--jb3-rose); }
.muscle-line { fill: none; stroke: var(--jb3-organ-stroke); stroke-width: 1.2; }
.impulse { fill: var(--jb3-amber); stroke: var(--jb3-white); stroke-width: 1.2; }
.dendrite { fill: none; stroke: var(--jb3-purple); stroke-width: 2; stroke-linecap: round; }
.soma { fill: var(--jb3-purple); fill-opacity: 0.5; stroke: var(--jb3-purple); stroke-width: 2; }
.nucleus { fill: var(--jb3-purple); }
.axon { stroke: var(--jb3-accent); stroke-width: 2.4; }
.myelin { stroke: var(--jb3-cyan); stroke-width: 3.4; stroke-linecap: round; }
.divider { stroke: var(--jb3-border); stroke-width: 1; }
.chip { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.chip.on { fill: var(--jb3-on); stroke: var(--jb3-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
