<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'sound-produce' | 'sound-features' | 'sound-use' | 'noise' | 'sound-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'sound-produce')
const headTitle = computed(() => props.title || '声现象实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(4200, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

/* 声音的产生 */
const forkAmp = computed(() => (playing.value ? 6 + 5 * Math.sin(t.value * Math.PI * 12) : 5))
const ringOpacity = computed(() => (playing.value ? 0.25 + 0.65 * pingPong(t.value) : 0.35))

/* 声音的特性 */
const freq = ref(440)
const amp = ref(0.65)
const wavePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 80; i++) {
    const x = 70 + i * 6.4
    const phase = i / 80
    const y = 116 - amp.value * 70 * Math.sin(phase * Math.PI * 2 * (freq.value / 220) - t.value * Math.PI * 8)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})
const pitchLabel = computed(() => (freq.value < 250 ? '较低' : freq.value < 650 ? '中等' : '较高'))
const loudLabel = computed(() => (amp.value < 0.4 ? '较小' : amp.value < 0.75 ? '中等' : '较大'))

/* 声的利用 */
const echoDist = ref(255)
const echoTime = computed(() => (2 * echoDist.value) / 340)
const pulseX = computed(() => 126 + 330 * pingPong(t.value))
const useType = ref<'info' | 'energy'>('info')

/* 噪声控制 */
const db = ref(75)
const noisePath = ref<'source' | 'path' | 'ear'>('source')
const dbLabel = computed(() => (db.value < 40 ? '安静' : db.value < 70 ? '较吵' : db.value < 90 ? '干扰休息学习' : '损伤听力'))
const pathLabel = computed(() =>
  noisePath.value === 'source'
    ? '在声源处减弱：禁止鸣笛、安装消声器'
    : noisePath.value === 'path'
      ? '在传播过程中减弱：隔音墙、关闭门窗、植树'
      : '在人耳处减弱：戴耳塞、防噪声耳罩'
)

/* 真空罩 */
const air = ref(100)
const bellAmp = computed(() => 3 + (air.value / 100) * 8 * (playing.value ? Math.abs(Math.sin(t.value * Math.PI * 10)) : 1))

const readout = computed(() => {
  switch (mode.value) {
    case 'sound-features':
      return `频率 ${freq.value} Hz（音调${pitchLabel.value}）；振幅 ${round(amp.value, 2)}（响度${loudLabel.value}）`
    case 'sound-use':
      return `回声测距：s = vt/2 = 340 × ${round(echoTime.value, 2)} / 2 = ${echoDist.value} m；声音传递${useType.value === 'info' ? '信息' : '能量'}`
    case 'noise':
      return `当前声级约 ${db.value} dB（${dbLabel.value}）；${pathLabel.value}`
    case 'sound-topic':
      return `真空罩内空气 ${air.value}%：听到的声音响度${air.value === 0 ? '几乎为零（真空不能传声）' : air.value < 50 ? '明显减弱' : '较响'}`
    default:
      return '声音由物体振动产生；振动停止，发声停止'
  }
})
</script>

<template>
  <div class="player p8-lab acoustics-lab">
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察声现象规律</span>
    </div>

    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'sound-produce'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="声音的产生">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <g :transform="`translate(${forkAmp} 0)`">
          <path d="M210,170 L210,92 Q210,58 244,58 Q278,58 278,92 L278,126" fill="none" class="lab-blue-stroke" stroke-width="10" stroke-linecap="round" />
          <path d="M310,170 L310,92 Q310,58 344,58 Q378,58 378,92 L378,126" fill="none" class="lab-blue-stroke" stroke-width="10" stroke-linecap="round" />
          <rect x="270" y="126" width="48" height="48" rx="8" class="lab-blue-fill" opacity="0.85" />
        </g>
        <circle cx="410" cy="112" r="18" class="lab-amber-fill" opacity="0.75" />
        <line x1="410" y1="112" x2="450" y2="112" class="lab-amber-stroke" stroke-width="3" />
        <g :opacity="ringOpacity">
          <path d="M130,112 Q100,72 130,32" fill="none" class="lab-green-stroke" stroke-width="3" />
          <path d="M90,112 Q52,62 90,12" fill="none" class="lab-green-stroke" stroke-width="3" />
          <path d="M485,112 Q515,72 485,32" fill="none" class="lab-green-stroke" stroke-width="3" />
          <path d="M525,112 Q563,62 525,12" fill="none" class="lab-green-stroke" stroke-width="3" />
        </g>
        <text x="320" y="206" text-anchor="middle" font-size="13" class="lab-green">音叉振动 → 乒乓球被弹开 → 说明发声体在振动</text>
        <text x="320" y="28" text-anchor="middle" font-size="12" class="lab-muted">转换法：用乒乓球放大音叉的微小振动</text>
      </svg>
    </div>

    <div v-else-if="mode === 'sound-features'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="声音的特性">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="60" y1="116" x2="590" y2="116" class="lab-axis" stroke-width="1" stroke-dasharray="4 4" />
        <polyline :points="wavePath" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <text x="320" y="34" text-anchor="middle" font-size="13" class="lab-amber">示波器波形：频率决定音调，振幅决定响度</text>
        <text x="320" y="208" text-anchor="middle" font-size="12" class="lab-text">音调{{ pitchLabel }}（{{ freq }} Hz）　响度{{ loudLabel }}（振幅 {{ round(amp, 2) }}）</text>
      </svg>
    </div>

    <div v-else-if="mode === 'sound-use'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="声的利用与回声测距">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="50" y1="182" x2="590" y2="182" class="lab-axis" stroke-width="3" />
        <circle cx="110" cy="166" r="13" class="lab-blue-fill" />
        <text x="110" y="206" text-anchor="middle" font-size="12" class="lab-blue">发声点</text>
        <path d="M520,190 L545,62 L580,190 Z" class="lab-green-fill" opacity="0.72" />
        <text x="548" y="206" text-anchor="middle" font-size="12" class="lab-green">山崖</text>
        <line x1="110" y1="138" x2="525" y2="138" class="lab-amber-stroke" stroke-dasharray="5 4" />
        <circle :cx="pulseX" cy="138" r="8" class="lab-amber-fill" />
        <text x="320" y="120" text-anchor="middle" font-size="12" class="lab-amber">声音从发声点传到山崖再返回：2s = vt</text>
        <text x="320" y="50" text-anchor="middle" font-size="13" class="lab-text">距离 s = {{ echoDist }} m，回声时间 t = {{ round(echoTime, 2) }} s</text>
        <text x="320" y="72" text-anchor="middle" font-size="12" class="lab-green">s = vt/2 = 340 × t ÷ 2</text>
      </svg>
    </div>

    <div v-else-if="mode === 'noise'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="噪声的危害和控制">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="70" y="64" width="430" height="34" rx="10" class="lab-panel-fill" stroke-width="2" />
        <rect x="74" y="68" :width="Math.min(422, (db / 120) * 422)" height="26" rx="8" :class="db > 90 ? 'lab-red-fill' : db > 70 ? 'lab-amber-fill' : 'lab-green-fill'" />
        <text x="285" y="126" text-anchor="middle" font-size="13" class="lab-text">声级 {{ db }} dB · {{ dbLabel }}</text>
        <text x="320" y="166" text-anchor="middle" font-size="12" class="lab-amber">{{ pathLabel }}</text>
        <text x="320" y="202" text-anchor="middle" font-size="12" class="lab-muted">控制噪声三条途径：声源处 → 传播过程中 → 人耳处</text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="真空罩实验">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <rect x="150" y="180" width="340" height="24" rx="8" class="lab-panel-fill" stroke-width="2" />
        <path d="M190,180 Q190,58 320,58 Q450,58 450,180" fill="none" class="lab-blue-stroke" stroke-width="5" />
        <circle cx="320" cy="120" r="26" class="lab-amber-fill" opacity="0.8" />
        <text x="320" y="125" text-anchor="middle" font-size="12" fill="#0b1220">铃</text>
        <g :transform="`translate(${bellAmp} 0)`">
          <line x1="320" y1="94" x2="320" y2="146" class="lab-panel-stroke" stroke-width="2" />
        </g>
        <g :opacity="air / 100">
          <path d="M240,120 Q216,86 240,58" fill="none" class="lab-green-stroke" stroke-width="3" />
          <path d="M212,120 Q184,80 212,40" fill="none" class="lab-green-stroke" stroke-width="3" />
          <path d="M400,120 Q424,86 400,58" fill="none" class="lab-green-stroke" stroke-width="3" />
          <path d="M428,120 Q456,80 428,40" fill="none" class="lab-green-stroke" stroke-width="3" />
        </g>
        <text x="520" y="98" font-size="12" class="lab-muted">空气 {{ air }}%</text>
        <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-muted">抽出空气 → 声音逐渐减弱 → 推理真空不能传声（实验 + 推理）</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'sound-features'" class="sliders">
      <label>频率 f（Hz）<input v-model.number="freq" type="range" min="120" max="1000" step="10" /></label>
      <label>振幅 A<input v-model.number="amp" type="range" min="0.15" max="1" step="0.01" /></label>
    </div>
    <div v-else-if="mode === 'sound-use'" class="sliders">
      <label>离山崖距离 s（m）<input v-model.number="echoDist" type="range" min="50" max="500" step="5" /></label>
      <div class="picks">
        <button type="button" :class="{ on: useType === 'info' }" @click="useType = 'info'">传递信息</button>
        <button type="button" :class="{ on: useType === 'energy' }" @click="useType = 'energy'">传递能量</button>
      </div>
    </div>
    <div v-else-if="mode === 'noise'" class="sliders">
      <label>声级（dB）<input v-model.number="db" type="range" min="20" max="120" step="1" /></label>
      <div class="picks">
        <button type="button" :class="{ on: noisePath === 'source' }" @click="noisePath = 'source'">声源处</button>
        <button type="button" :class="{ on: noisePath === 'path' }" @click="noisePath = 'path'">传播过程中</button>
        <button type="button" :class="{ on: noisePath === 'ear' }" @click="noisePath = 'ear'">人耳处</button>
      </div>
    </div>
    <div v-else-if="mode === 'sound-topic'" class="sliders">
      <label>罩内空气（%）<input v-model.number="air" type="range" min="0" max="100" step="1" /></label>
    </div>
  </div>
</template>
