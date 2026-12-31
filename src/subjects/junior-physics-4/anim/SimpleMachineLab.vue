<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'lever' | 'pulley' | 'mechanical-efficiency' | 'simple-machine-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'lever')
const headTitle = computed(() => props.title || '简单机械实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6200, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 杠杆 */
const f1 = ref(8)
const l1 = ref(0.5)
const f2 = ref(10)
const l2 = ref(0.4)
const leftTorque = computed(() => f1.value * l1.value)
const rightTorque = computed(() => f2.value * l2.value)
const leverBalanced = computed(() => Math.abs(leftTorque.value - rightTorque.value) < 0.05)
const leverTilt = computed(() => Math.max(-16, Math.min(16, (leftTorque.value - rightTorque.value) * 3)))

/* 滑轮 */
const pulleyType = ref<'fixed' | 'movable' | 'system'>('system')
const nSeg = ref<2 | 3>(3)
const loadG = ref(12)
const pulleyG = ref(2)
const pulleyN = computed(() => (pulleyType.value === 'fixed' ? 1 : pulleyType.value === 'movable' ? 2 : nSeg.value))
const pulleyF = computed(() => {
  if (pulleyType.value === 'fixed') return loadG.value
  return (loadG.value + pulleyG.value) / pulleyN.value
})
const ropeS = computed(() => pulleyN.value * 1)

/* 机械效率 */
const effG = ref(12)
const effGm = ref(2)
const effH = ref(1)
const effUseful = computed(() => effG.value * effH.value)
const effTotal = computed(() => (effG.value + effGm.value) * effH.value)
const effPct = computed(() => (effG.value / (effG.value + effGm.value)) * 100)
const effF = computed(() => (effG.value + effGm.value) / 3)
const liftOffset = computed(() => (playing.value ? 34 * pingPong(t.value) : 12))

/* 综合 */
const topicKind = ref<'incline' | 'horizontal'>('incline')
const tG = ref(10)
const tH = ref(0.5)
const tF = ref(6)
const tL = ref(1)
const tFric = ref(14)
const tPull = ref(9)
const tDist = ref(2)
const tN = 2
const incUseful = computed(() => tG.value * tH.value)
const incTotal = computed(() => tF.value * tL.value)
const incPct = computed(() => (incTotal.value > 0 ? (incUseful.value / incTotal.value) * 100 : 0))
const horUseful = computed(() => tFric.value * tDist.value)
const horTotal = computed(() => tPull.value * tN * (tDist.value / 2) * 2)
const horPct = computed(() => (horTotal.value > 0 ? (horUseful.value / horTotal.value) * 100 : 0))

const readout = computed(() => {
  switch (mode.value) {
    case 'lever':
      return `F₁l₁ = ${round(leftTorque.value, 2)} N·m，F₂l₂ = ${round(rightTorque.value, 2)} N·m：${leverBalanced.value ? '杠杆平衡（F₁l₁ = F₂l₂）' : leftTorque.value > rightTorque.value ? '左端下沉（F₁l₁ > F₂l₂），重力臂变短后重新平衡（动态）' : '右端下沉（F₁l₁ < F₂l₂）'}`
    case 'pulley':
      return `${pulleyType.value === 'fixed' ? '定滑轮' : pulleyType.value === 'movable' ? '动滑轮' : `滑轮组 n = ${pulleyN.value}`}：G = ${loadG.value} N，G动 = ${pulleyG.value} N，不计绳重和摩擦 F = ${round(pulleyF.value, 2)} N，s = nh = ${round(ropeS.value, 2)} m（h = 1 m）`
    case 'mechanical-efficiency':
      return `W有 = Gh = ${round(effUseful.value, 1)} J，W总 = (G+G动)h = ${round(effTotal.value, 1)} J，η = W有/W总 = ${round(effPct.value, 1)}%；同一滑轮组提升物重越大，机械效率越高`
    default:
      return topicKind.value === 'incline'
        ? `斜面：W有 = Gh = ${round(incUseful.value, 1)} J，W总 = FL = ${round(incTotal.value, 1)} J，η = ${round(incPct.value, 1)}%；${incTotal.value < incUseful.value ? '拉力过小，数据不符合实际（W总 应大于 W有）' : 'η = Gh/(FL)，斜面越陡、越光滑，机械效率越高'}`
        : `水平滑轮组 n = 2：W有 = fs物 = ${round(horUseful.value, 1)} J，W总 = Fs绳 = ${round(horTotal.value, 1)} J，η = ${round(horPct.value, 1)}%；水平拉物体时有用功为克服摩擦做的功`
  }
})
</script>

<template>
  <div class="player p8b-lab simple-machine-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8bs-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8bs-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8bs-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8bs-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察杠杆与滑轮</span>
    </div>
    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'lever'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="杠杆平衡条件">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <g :transform="`rotate(${leverTilt} 320 108)`">
          <rect x="110" y="102" width="420" height="12" rx="6" class="lab-panel-fill" stroke-width="3" />
          <line x1="190" y1="102" x2="190" y2="50" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bs-amber)" />
          <text x="160" y="44" font-size="12" class="lab-amber">F₁ = {{ f1 }} N</text>
          <line x1="450" y1="102" x2="450" y2="50" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8bs-blue)" />
          <text x="458" y="44" font-size="12" class="lab-blue">F₂ = {{ f2 }} N</text>
          <line x1="190" y1="120" x2="320" y2="120" class="lab-green-stroke" stroke-dasharray="4 4" />
          <line x1="320" y1="120" x2="450" y2="120" class="lab-red-stroke" stroke-dasharray="4 4" />
          <text x="255" y="138" text-anchor="middle" font-size="11" class="lab-green">l₁ = {{ l1 }} m</text>
          <text x="385" y="138" text-anchor="middle" font-size="11" class="lab-red">l₂ = {{ l2 }} m</text>
        </g>
        <polygon points="320,168 300,200 340,200" class="lab-amber-fill" />
        <text x="320" y="218" text-anchor="middle" font-size="11" class="lab-muted">支点 O（力臂是支点到力的作用线的距离）</text>
        <text x="320" y="34" text-anchor="middle" font-size="13" :class="leverBalanced ? 'lab-green' : 'lab-amber'">{{ leverBalanced ? 'F₁l₁ = F₂l₂，杠杆平衡' : 'F₁l₁ ≠ F₂l₂，杠杆转动' }}</text>
      </svg>
    </div>

    <div v-else-if="mode === 'pulley'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="滑轮与滑轮组">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="200" y1="28" x2="500" y2="28" class="lab-axis" stroke-width="4" />
        <template v-if="pulleyType === 'fixed'">
          <circle cx="320" cy="68" r="28" fill="none" class="lab-blue-stroke" stroke-width="5" />
          <line x1="320" y1="40" x2="320" y2="28" class="lab-axis" stroke-width="3" />
          <line x1="292" y1="68" x2="292" y2="160" class="lab-amber-stroke" stroke-width="2" />
          <line x1="348" y1="68" x2="348" y2="130" class="lab-green-stroke" stroke-width="2" marker-end="url(#p8bs-green)" />
          <rect x="316" y="130" width="64" height="42" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="348" y="156" text-anchor="middle" font-size="11" fill="#0b1220">G = {{ loadG }} N</text>
          <text x="430" y="110" font-size="13" class="lab-text">定滑轮：F = G = {{ loadG }} N</text>
          <text x="430" y="140" font-size="12" class="lab-muted">不省力，但可改变力的方向；s = h</text>
        </template>
        <template v-else>
          <circle v-if="pulleyType === 'system'" cx="280" cy="62" r="22" fill="none" class="lab-blue-stroke" stroke-width="5" />
          <circle :cx="pulleyType === 'system' ? 380 : 320" :cy="pulleyType === 'system' ? 110 : 82" r="26" fill="none" class="lab-amber-stroke" stroke-width="5" />
          <line x1="280" y1="40" x2="280" y2="28" class="lab-axis" stroke-width="3" />
          <line x1="256" y1="62" x2="256" y2="152" class="lab-amber-stroke" stroke-width="2" />
          <line x1="354" y1="110" x2="354" y2="150" class="lab-green-stroke" stroke-width="2" marker-end="url(#p8bs-green)" />
          <rect x="322" y="150" width="64" height="38" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="354" y="174" text-anchor="middle" font-size="11" fill="#0b1220">G = {{ loadG }} N</text>
          <text x="470" y="100" font-size="13" class="lab-text">{{ pulleyType === 'movable' ? '动滑轮：F = (G+G动)/2' : `滑轮组 n = ${pulleyN}：F = (G+G动)/n` }}</text>
          <text x="470" y="130" font-size="13" class="lab-green">F = {{ round(pulleyF, 2) }} N</text>
          <text x="470" y="160" font-size="12" class="lab-muted">s = nh = {{ round(ropeS, 2) }} m（h = 1 m），省力费距离</text>
        </template>
      </svg>
    </div>

    <div v-else-if="mode === 'mechanical-efficiency'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="滑轮组机械效率">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="120" y1="26" x2="420" y2="26" class="lab-axis" stroke-width="4" />
        <circle cx="210" cy="62" r="22" fill="none" class="lab-blue-stroke" stroke-width="5" />
        <circle cx="310" :cy="98 + liftOffset" r="26" fill="none" class="lab-amber-stroke" stroke-width="5" />
        <line x1="210" y1="40" x2="210" y2="26" class="lab-axis" stroke-width="3" />
        <line x1="236" y1="62" x2="236" y2="176" class="lab-amber-stroke" stroke-width="2" />
        <line x1="284" :y1="98 + liftOffset" x2="284" :y2="98 + liftOffset + 18" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bs-green)" />
        <rect x="266" :y="116 + liftOffset" width="88" height="40" rx="8" class="lab-blue-fill" opacity="0.85" />
        <text x="310" :y="141 + liftOffset" text-anchor="middle" font-size="11" fill="#0b1220">G = {{ effG }} N</text>
        <text x="450" y="80" font-size="13" class="lab-text">W有 = {{ round(effUseful, 1) }} J</text>
        <text x="450" y="110" font-size="13" class="lab-amber">W总 = {{ round(effTotal, 1) }} J</text>
        <text x="450" y="146" font-size="17" class="lab-green">η = {{ round(effPct, 1) }}%</text>
        <text x="320" y="220" text-anchor="middle" font-size="11" class="lab-muted">竖直向上匀速缓慢拉动弹簧测力计，边拉边读；η = W有/W总 &lt; 1</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="斜面与水平滑轮组效率">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <template v-if="topicKind === 'incline'">
          <path d="M90,186 L540,186 L540,72 Z" fill="none" class="lab-axis" stroke-width="3" />
          <rect x="330" y="126" width="86" height="38" rx="8" class="lab-blue-fill" opacity="0.85" transform="rotate(-21 330 126)" />
          <line x1="300" y1="154" x2="390" y2="154" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bs-amber)" />
          <text x="430" y="60" font-size="12" class="lab-text">W有 = Gh = {{ round(incUseful, 1) }} J</text>
          <text x="430" y="86" font-size="12" class="lab-amber">W总 = FL = {{ round(incTotal, 1) }} J</text>
          <text x="430" y="114" font-size="15" :class="incTotal < incUseful ? 'lab-red' : 'lab-green'">η = {{ round(incPct, 1) }}%</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-muted">斜面：W额 = fL = W总 − W有；η = Gh/(FL)</text>
        </template>
        <template v-else>
          <line x1="80" y1="168" x2="560" y2="168" class="lab-axis" stroke-width="4" />
          <rect x="180" y="126" width="110" height="42" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="235" y="152" text-anchor="middle" font-size="11" fill="#0b1220">f = {{ tFric }} N</text>
          <line x1="290" y1="146" x2="410" y2="146" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bs-amber)" />
          <circle cx="350" cy="108" r="16" fill="none" class="lab-green-stroke" stroke-width="4" />
          <rect x="410" y="126" width="70" height="36" rx="8" class="lab-panel-fill" stroke-width="2" />
          <text x="445" y="148" text-anchor="middle" font-size="11" class="lab-amber">F = {{ tPull }} N</text>
          <text x="485" y="78" font-size="12" class="lab-text">W有 = fs物 = {{ round(horUseful, 1) }} J</text>
          <text x="485" y="104" font-size="12" class="lab-amber">W总 = Fs绳 = {{ round(horTotal, 1) }} J</text>
          <text x="485" y="132" font-size="15" class="lab-green">η = {{ round(horPct, 1) }}%</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-muted">水平滑轮组 n = 2：s绳 = 2s物，η = fs物/(Fs绳)</text>
        </template>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'lever'" class="sliders">
      <label>动力 F₁（N）<input v-model.number="f1" type="range" min="2" max="20" step="0.5" /></label>
      <label>动力臂 l₁（m）<input v-model.number="l1" type="range" min="0.1" max="1" step="0.05" /></label>
      <label>阻力 F₂（N）<input v-model.number="f2" type="range" min="2" max="20" step="0.5" /></label>
      <label>阻力臂 l₂（m）<input v-model.number="l2" type="range" min="0.1" max="1" step="0.05" /></label>
    </div>
    <div v-else-if="mode === 'pulley'" class="sliders">
      <label>物重 G（N）<input v-model.number="loadG" type="range" min="2" max="20" step="1" /></label>
      <label>动滑轮重 G动（N）<input v-model.number="pulleyG" type="range" min="0" max="5" step="0.5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: pulleyType === 'fixed' }" @click="pulleyType = 'fixed'">定滑轮</button>
        <button type="button" :class="{ on: pulleyType === 'movable' }" @click="pulleyType = 'movable'">动滑轮</button>
        <button type="button" :class="{ on: pulleyType === 'system' }" @click="pulleyType = 'system'">滑轮组</button>
        <button type="button" :class="{ on: nSeg === 2 }" @click="nSeg = 2">n = 2</button>
        <button type="button" :class="{ on: nSeg === 3 }" @click="nSeg = 3">n = 3</button>
      </div>
    </div>
    <div v-else-if="mode === 'mechanical-efficiency'" class="sliders">
      <label>物重 G（N）<input v-model.number="effG" type="range" min="2" max="20" step="1" /></label>
      <label>动滑轮重 G动（N）<input v-model.number="effGm" type="range" min="0.5" max="5" step="0.5" /></label>
      <label>提升高度 h（m）<input v-model.number="effH" type="range" min="0.5" max="2" step="0.5" /></label>
    </div>
    <div v-else class="sliders">
      <div class="picks">
        <button type="button" :class="{ on: topicKind === 'incline' }" @click="topicKind = 'incline'">斜面</button>
        <button type="button" :class="{ on: topicKind === 'horizontal' }" @click="topicKind = 'horizontal'">水平滑轮组</button>
      </div>
      <template v-if="topicKind === 'incline'">
        <label>物重 G（N）<input v-model.number="tG" type="range" min="2" max="20" step="1" /></label>
        <label>斜面高 h（m）<input v-model.number="tH" type="range" min="0.2" max="1" step="0.1" /></label>
        <label>拉力 F（N）<input v-model.number="tF" type="range" min="1" max="20" step="0.5" /></label>
        <label>斜面长 L（m）<input v-model.number="tL" type="range" min="0.5" max="2" step="0.1" /></label>
      </template>
      <template v-else>
        <label>摩擦力 f（N）<input v-model.number="tFric" type="range" min="2" max="20" step="1" /></label>
        <label>拉力 F（N）<input v-model.number="tPull" type="range" min="1" max="20" step="0.5" /></label>
        <label>物体移动距离 s物（m）<input v-model.number="tDist" type="range" min="0.5" max="3" step="0.5" /></label>
      </template>
    </div>
  </div>
</template>
