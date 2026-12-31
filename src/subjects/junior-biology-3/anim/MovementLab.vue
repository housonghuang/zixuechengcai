<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Action = 'flex' | 'extend'
type JointView = 'normal' | 'cartilage' | 'dislocation'

const actions: { key: Action; label: string }[] = [
  { key: 'flex', label: '屈肘' },
  { key: 'extend', label: '伸肘' }
]
const jointViews: { key: JointView; label: string; tip: string }[] = [
  { key: 'normal', label: '关节结构', tip: '关节由关节面、关节囊、关节腔组成，骨绕关节活动。' },
  { key: 'cartilage', label: '软骨与滑液', tip: '关节面覆盖关节软骨，关节腔内有滑液，可减少摩擦、缓冲震动。' },
  { key: 'dislocation', label: '脱臼', tip: '脱臼是关节头从关节窝中滑脱，应停止活动并及时复位就医。' }
]

const action = ref<Action>('flex')
const jointView = ref<JointView>('normal')
const flexion = ref(1)
const phase = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 3800
let raf = 0
let last = 0

const jointTip = computed(() => jointViews.find((j) => j.key === jointView.value)!.tip)
const bicepsWidth = computed(() => 9 + flexion.value * 11)
const tricepsWidth = computed(() => 9 + (1 - flexion.value) * 11)
const bicepsLabel = computed(() => (flexion.value > 0.5 ? '收缩' : '舒张'))
const tricepsLabel = computed(() => (flexion.value > 0.5 ? '舒张' : '收缩'))
const motionLabel = computed(() => (flexion.value > 0.5 ? '屈肘' : '伸肘'))

const forearm = computed(() => {
  const rad = ((80 - flexion.value * 135) * Math.PI) / 180
  const dx = Math.cos(rad)
  const dy = Math.sin(rad)
  return {
    x2: 170 + 132 * dx,
    y2: 220 + 132 * dy,
    bicepsX: 170 + 48 * dx + 14 * -dy,
    bicepsY: 220 + 48 * dy + 14 * dx,
    tricepsX: 170 + 48 * dx - 14 * -dy,
    tricepsY: 220 + 48 * dy - 14 * dx
  }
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
  phase.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (phase.value >= 1) phase.value -= 1
  flexion.value = (1 - Math.cos(phase.value * Math.PI * 2)) / 2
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
function setAction(a: Action) {
  playing.value = false
  stopRaf()
  action.value = a
  flexion.value = a === 'flex' ? 1 : 0
  phase.value = a === 'flex' ? 0 : 0.5
}
function reset() {
  playing.value = false
  stopRaf()
  action.value = 'flex'
  jointView.value = 'normal'
  flexion.value = 1
  phase.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">神经系统支配下的运动：骨、关节与肌肉</span>
      <span class="sub">播放屈肘与伸肘的肌肉配合，观察关节软骨、滑液及脱臼</span>
    </div>

    <div class="picks">
      <button v-for="a in actions" :key="a.key" type="button" :class="{ on: action === a.key && !playing }" @click="setAction(a.key)">
        {{ a.label }}
      </button>
      <button
        v-for="j in jointViews"
        :key="j.key"
        type="button"
        :class="{ on: jointView === j.key }"
        @click="jointView = j.key"
      >
        {{ j.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="屈肘伸肘时肱二头肌与肱三头肌配合及关节结构示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />
      <defs>
        <marker id="mov-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-rose)" />
        </marker>
      </defs>

      <!-- 左：上肢运动 -->
      <rect x="14" y="14" width="424" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12.5">骨、关节与骨骼肌的配合</text>
      <text x="424" y="36" text-anchor="end" class="title-txt" font-size="10.5">
        {{ motionLabel }}：肱二头肌{{ bicepsLabel }} / 肱三头肌{{ tricepsLabel }}
      </text>

      <!-- 肱骨 -->
      <rect x="156" y="66" width="28" height="150" rx="12" class="bone" />
      <path d="M156 94 Q170 86 184 94 M156 190 Q170 198 184 190" class="bone-line" />
      <text x="112" y="84" class="txt" font-size="9.5">肱骨</text>
      <line x1="140" y1="80" x2="156" y2="84" class="leader" />
      <!-- 前臂骨（两根，随肘关节转动） -->
      <g :transform="`rotate(${(80 - flexion * 135).toFixed(1)} 170 220)`">
        <rect x="162" y="220" width="12" height="132" rx="6" class="bone" />
        <rect x="178" y="220" width="10" height="128" rx="5" class="bone-2" />
        <text x="204" y="344" class="txt" font-size="9.5">前臂骨</text>
      </g>

      <!-- 肱二头肌（内侧）与肱三头肌（外侧） -->
      <line x1="156" y1="112" :x2="forearm.bicepsX" :y2="forearm.bicepsY" class="muscle-biceps"
        :stroke-width="bicepsWidth.toFixed(1)" />
      <line x1="184" y1="112" :x2="forearm.tricepsX" :y2="forearm.tricepsY" class="muscle-triceps"
        :stroke-width="tricepsWidth.toFixed(1)" />
      <text x="64" y="132" :class="flexion > 0.5 ? 'rose' : 'muted'" font-size="10">
        肱二头肌：{{ bicepsLabel }}
      </text>
      <line x1="148" y1="128" x2="164" y2="124" class="leader" />
      <text x="266" y="132" :class="flexion > 0.5 ? 'muted' : 'rose'" font-size="10">
        肱三头肌：{{ tricepsLabel }}
      </text>
      <line x1="262" y1="128" x2="196" y2="132" class="leader" />

      <!-- 肘关节 -->
      <circle cx="170" cy="220" r="16" class="joint" />
      <circle cx="170" cy="220" r="10" class="joint-inner" />
      <text x="96" y="224" class="title-txt" font-size="9.5">肘关节（支点）</text>
      <line x1="158" y1="220" x2="152" y2="220" class="leader" />

      <!-- 神经支配提示 -->
      <rect x="28" y="268" width="182" height="34" rx="8" class="callout" />
      <text x="38" y="289" class="txt" font-size="9.5">神经传来兴奋 → 骨骼肌收缩</text>
      <path d="M36 284 Q20 250 34 206 Q44 168 100 126" class="nerve-line" marker-end="url(#mov-arrow)" />

      <!-- 右：关节放大 -->
      <rect x="450" y="14" width="196" height="300" rx="12" class="panel" />
      <text x="464" y="36" class="accent" font-size="12">关节放大示意</text>
      <!-- 关节囊 -->
      <path d="M470 110 Q548 72 626 110 Q644 160 626 212 Q548 248 470 212 Q452 160 470 110 Z" class="capsule" />
      <!-- 关节腔与滑液 -->
      <path d="M480 118 Q548 86 616 118 Q630 160 616 204 Q548 236 480 204 Q466 160 480 118 Z" class="cavity" />
      <!-- 关节窝（下骨凹面） -->
      <path d="M474 186 Q548 154 622 186 L622 236 L474 236 Z" class="bone" />
      <path d="M480 184 Q548 154 616 184" :class="jointView === 'cartilage' ? 'cartilage-on' : 'cartilage'" />
      <!-- 关节头（上骨凸面，脱臼时移位） -->
      <g :transform="jointView === 'dislocation' ? 'translate(48 -28) rotate(22 548 140)' : ''">
        <path d="M518 80 L578 80 Q594 120 578 156 Q548 174 518 156 Q502 120 518 80 Z" class="bone" />
        <path d="M518 154 Q548 174 578 154" :class="jointView === 'cartilage' ? 'cartilage-on' : 'cartilage'" />
      </g>
      <path v-if="jointView === 'dislocation'" d="M572 120 L622 90" class="disloc-arrow" marker-end="url(#mov-arrow)" />
      <!-- 滑液点 -->
      <g v-if="jointView === 'cartilage'">
        <circle cx="500" cy="160" r="3" class="fluid" />
        <circle cx="592" cy="164" r="3" class="fluid" />
        <circle cx="548" cy="196" r="3" class="fluid" />
        <text x="548" y="258" text-anchor="middle" class="cyan" font-size="9.5">关节软骨 + 滑液：减小摩擦</text>
      </g>
      <text x="476" y="104" class="txt" font-size="9">关节头</text>
      <text x="476" y="228" class="txt" font-size="9">关节窝</text>
      <text x="548" y="280" text-anchor="middle" class="muted" font-size="9">关节囊包绕，关节腔含滑液</text>
      <text v-if="jointView === 'dislocation'" x="548" y="298" text-anchor="middle" class="rose" font-size="9.5">
        关节头从关节窝滑脱 = 脱臼
      </text>

      <!-- 底部对照 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">动作对照与要点</text>
      <text x="28" y="372" class="txt" font-size="10">屈肘：肱二头肌收缩，肱三头肌舒张</text>
      <text x="336" y="372" class="txt" font-size="10">伸肘：肱二头肌舒张，肱三头肌收缩</text>
      <text x="28" y="394" class="muted" font-size="9.5">{{ jointTip }} 运动还需神经系统支配，以及消化、呼吸、循环等系统配合。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: (flexion * 100).toFixed(1) + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放屈肘 / 伸肘' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ motionLabel }} · 屈肘程度 {{ Math.round(flexion * 100) }}% · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>骨骼肌受神经传来的兴奋收缩，牵拉骨绕关节活动；肌肉只能牵拉不能推送，所以一个动作需要两组肌肉相互配合。</span>
    </div>
    <div class="note">骨起杠杆作用、关节起支点作用、骨骼肌提供动力；脱臼后不可继续强行活动。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.cyan { fill: var(--jb3-cyan); }
.title-txt { fill: var(--jb3-title); }
.rose { fill: var(--jb3-rose); }
.bone { fill: var(--jb3-white); stroke: var(--jb3-border); stroke-width: 2; }
.bone-2 { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1.8; }
.bone-line { fill: none; stroke: var(--jb3-border); stroke-width: 1.2; }
.muscle-biceps { stroke: var(--jb3-rose); stroke-linecap: round; }
.muscle-triceps { stroke: var(--jb3-amber); stroke-linecap: round; }
.joint { fill: var(--jb3-on); stroke: var(--jb3-accent-strong); stroke-width: 2; }
.joint-inner { fill: var(--jb3-cyan); fill-opacity: 0.5; }
.leader { stroke: var(--jb3-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.callout { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.nerve-line { fill: none; stroke: var(--jb3-purple); stroke-width: 2; }
.capsule { fill: var(--jb3-organ-2); fill-opacity: 0.25; stroke: var(--jb3-organ-stroke); stroke-width: 2; }
.cavity { fill: var(--jb3-water); fill-opacity: 0.2; stroke: var(--jb3-cyan); stroke-width: 1; }
.cartilage { fill: none; stroke: var(--jb3-cyan); stroke-width: 3; }
.cartilage-on { fill: none; stroke: var(--jb3-accent); stroke-width: 5; }
.fluid { fill: var(--jb3-cyan); }
.disloc-arrow { fill: none; stroke: var(--jb3-rose); stroke-width: 2.4; }
</style>
