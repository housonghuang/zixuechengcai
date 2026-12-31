<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const stages = [
  { label: '静置沉淀', effect: '大颗粒不溶物自然沉降', remove: '较大不溶性杂质' },
  { label: '明矾吸附', effect: '明矾溶于水形成胶状物吸附悬浮杂质并沉降', remove: '悬浮不溶性杂质' },
  { label: '过滤', effect: '把液体与不溶性固体分离', remove: '全部不溶性杂质' },
  { label: '活性炭吸附', effect: '利用疏松多孔结构吸附色素和异味', remove: '色素、异味及部分可溶性杂质' },
  { label: '消毒', effect: '通入氯气或二氧化氯杀灭细菌病毒', remove: '微生物' },
  { label: '煮沸', effect: '加热煮沸杀菌并降低水的硬度', remove: '微生物、部分可溶性钙镁化合物' }
]

const waterType = ref<'hard' | 'soft'>('hard')
const stage = ref(0)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 9000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const stageIdx = computed(() => Math.max(0, Math.min(5, Math.round(playing.value ? p.value * 6 : stage.value))))
const cur = computed(() => stages[stageIdx.value])
const foamCount = computed(() => (waterType.value === 'hard' ? 3 : 12))
const scumOpacity = computed(() => (waterType.value === 'hard' ? 0.9 : 0.15))

function setStage(i: number) {
  stage.value = i
  progress.value = (i / 6) * 100 + 2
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
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
  stage.value = Math.min(5, Math.floor(progress.value / 100 * 6))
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
function reset() {
  playing.value = false
  stopRaf()
  waterType.value = 'hard'
  stage.value = 0
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9-lab">
    <div class="head">
      <span class="title">爱护水资源与水的净化流程</span>
      <span class="sub">播放六级净水流程，滑块定位阶段并对比硬水与软水的肥皂水现象</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: waterType === 'hard' }" @click="waterType = 'hard'">硬水 + 肥皂水</button>
      <button type="button" :class="{ on: waterType === 'soft' }" @click="waterType = 'soft'">软水 + 肥皂水</button>
    </div>
    <div class="sliders">
      <label>
        <span>净水阶段（0~5）</span>
        <input :value="stage" type="range" min="0" max="5" step="1" @input="setStage(Number(($event.target as HTMLInputElement).value))" />
        <span class="val">{{ stageIdx + 1 }}. {{ cur.label }}</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="静置沉淀、明矾吸附、过滤、活性炭吸附、消毒与煮沸净水流程及硬软水对比动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">水的净化流程 · 当前：{{ cur.label }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">{{ cur.effect }}</text>

      <rect x="14" y="70" width="632" height="142" rx="12" class="jc-stage" />
      <g v-for="(s, i) in stages" :key="s.label" class="jc-click" @click="setStage(i)">
        <rect :x="24 + i * 103" y="92" width="94" height="100" rx="9" :class="stageIdx === i ? 'jc-fill-accent' : 'jc-chip'" />
        <text :x="71 + i * 103" y="114" text-anchor="middle" class="jc-muted" font-size="9">{{ i + 1 }}</text>
        <text :x="71 + i * 103" y="136" text-anchor="middle" class="jc-title" font-size="10.5">{{ s.label }}</text>
        <rect :x="40 + i * 103" y="148" width="62" height="28" rx="3" class="jc-water" />
        <circle v-if="i === 0" cx="60" :cy="172 - 12 * (stageIdx === 0 ? p : 0)" r="2.5" class="jc-dot-warn" />
        <circle v-if="i === 0" cx="82" :cy="166 - 10 * (stageIdx === 0 ? p : 0)" r="2" class="jc-dot-warn" />
        <circle v-if="i === 1" v-for="k in 3" :key="'a' + k" :cx="52 + k * 14" :cy="158 + 6 * k" r="3" class="jc-fill-warn" />
        <line v-if="i === 2" x1="46" y1="146" x2="96" y2="146" class="jc-line-good" />
        <rect v-if="i === 3" x="52" y="152" width="38" height="20" rx="4" class="jc-fill-bad" />
        <circle v-if="i === 4" v-for="k in 3" :key="'d' + k" :cx="54 + k * 17" :cy="170 - 10 * ((p * 3 + k * 0.3) % 1)" r="2" class="jc-dot-accent" />
        <path v-if="i === 5" d="M50 142 Q71 126 92 142" class="jc-line-warn" />
        <text :x="71 + i * 103" y="184" text-anchor="middle" :class="stageIdx === i ? 'jc-accent' : 'jc-muted'" font-size="8.5">
          {{ s.remove.slice(0, 7) }}
        </text>
        <line v-if="i < 5" :x1="118 + i * 103" y1="142" :x2="126 + i * 103" y2="142" class="jc-line-accent" />
      </g>

      <rect x="14" y="224" width="418" height="142" rx="12" class="jc-panel" />
      <text x="28" y="248" class="jc-accent" font-size="12">硬水与软水：加肥皂水振荡</text>
      <path d="M64 274 L64 336 Q64 348 78 348 L158 348 Q172 348 172 336 L172 274" class="jc-glass" />
      <line x1="56" y1="274" x2="180" y2="274" class="jc-line-accent" />
      <rect x="68" y="304" width="100" height="42" class="jc-water" />
      <circle v-for="i in foamCount" :key="i" :cx="80 + (i % 4) * 24" :cy="300 - Math.floor((i - 1) / 4) * 9 - 4 * p" :r="waterType === 'hard' ? 3 : 5" :class="waterType === 'hard' ? 'jc-fill-warn' : 'jc-fill-good'" />
      <rect x="70" y="340" width="96" height="6" rx="2" class="jc-fill-warn" :opacity="scumOpacity" />
      <text x="118" y="366" text-anchor="middle" class="jc-title" font-size="10">{{ waterType === 'hard' ? '硬水：泡沫少、浮渣多' : '软水：泡沫多、浮渣少' }}</text>

      <path d="M236 274 L236 336 Q236 348 250 348 L330 348 Q344 348 344 336 L344 274" class="jc-glass" />
      <line x1="228" y1="274" x2="352" y2="274" class="jc-line-accent" />
      <rect x="240" y="304" width="100" height="42" class="jc-water" />
      <circle v-for="i in 12" :key="'s' + i" :cx="252 + (i % 4) * 24" :cy="300 - Math.floor((i - 1) / 4) * 9 - 4 * p" r="5" class="jc-fill-good" />
      <text x="290" y="366" text-anchor="middle" class="jc-muted" font-size="10">对照：软水泡沫丰富</text>

      <rect x="446" y="224" width="200" height="142" rx="12" class="jc-panel" />
      <text x="460" y="248" class="jc-accent" font-size="12">能除去 / 不能除去</text>
      <text x="460" y="274" class="jc-good" font-size="10">✓ 不溶性杂质：沉淀、过滤</text>
      <text x="460" y="294" class="jc-good" font-size="10">✓ 色素异味：活性炭吸附</text>
      <text x="460" y="314" class="jc-good" font-size="10">✓ 微生物：消毒、煮沸</text>
      <text x="460" y="340" class="jc-bad" font-size="10">✗ 可溶性钙镁化合物</text>
      <text x="460" y="356" class="jc-muted" font-size="9.5">过滤与吸附不能软化硬水</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">阶段 {{ stageIdx + 1 }}/6 · {{ cur.label }} · {{ waterType === 'hard' ? '硬水' : '软水' }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>本阶段作用：</b><span>{{ cur.label }}——{{ cur.effect }}，主要除去{{ cur.remove }}。</span></div>
    <div class="callout warn"><b>硬水软化：</b>生活中常用煮沸，实验室常用蒸馏；净化程度由低到高一般为：静置沉淀 → 吸附沉淀 → 过滤 → 活性炭吸附 → 消毒 → 蒸馏。蒸馏水是净化程度较高的软水。爱护水资源要从节约用水和防治水体污染两方面做起。</div>
  </div>
</template>
