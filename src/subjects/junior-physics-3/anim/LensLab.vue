<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

type Mode = 'lens' | 'lens-life' | 'convex-rules' | 'eyes-glasses' | 'microscope' | 'lens-topic'
const props = defineProps<{ mode?: Mode; title?: string }>()
const mode = computed<Mode>(() => props.mode ?? 'lens')
const headTitle = computed(() => props.title || '透镜实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6000, (p) => {
  t.value = p
})
watch(mode, () => {
  stop()
  t.value = 0
})

const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const scale = 4.2

function imaging(u: number, f: number) {
  if (Math.abs(u - f) < 0.25) {
    return { none: true, v: Infinity, real: false, mag: 0, nature: 'u = f，折射光线平行射出，不成像', vText: '不成像' }
  }
  const v = (u * f) / (u - f)
  const real = v > 0
  const mag = Math.abs(v / u)
  let nature: string
  if (real) {
    nature = mag > 1.02 ? '倒立、放大的实像' : mag < 0.98 ? '倒立、缩小的实像' : '倒立、等大的实像'
  } else {
    nature = '正立、放大的虚像'
  }
  return { none: false, v, real, mag, nature, vText: `${round(Math.abs(v), 1)} cm` }
}

/* 透镜对光的作用 */
const lensType = ref<'convex' | 'concave'>('convex')
const focal = ref(12)
const focalShown = computed(() => (playing.value ? 7 + 11 * pingPong(t.value) : focal.value))
const focalX = computed(() => 320 + focalShown.value * scale)

/* 生活中的透镜 */
const appType = ref<'camera' | 'projector' | 'magnifier'>('camera')
const appF = 10
const appU = computed(() => (appType.value === 'camera' ? 32 : appType.value === 'projector' ? 15 : 6))
const appImage = computed(() => imaging(appU.value, appF))

/* 凸透镜成像规律 */
const rulesF = ref(10)
const rulesU = ref(30)
const rulesUShown = computed(() => (playing.value ? 5 + 55 * pingPong(t.value) : rulesU.value))
const rulesImage = computed(() => imaging(rulesUShown.value, rulesF.value))
const rulesX = computed(() => 320 - rulesUShown.value * scale)
const rulesVX = computed(() => {
  if (rulesImage.value.none) return 320
  const v = rulesImage.value.v
  return v > 0 ? 320 + Math.min(v, 65) * scale : 320 - Math.min(Math.abs(v), 65) * scale
})
const rulesIH = computed(() => (rulesImage.value.none ? 0 : Math.min(92, 38 * rulesImage.value.mag)))

/* 眼睛与眼镜 */
const eyeType = ref<'normal' | 'myopia' | 'hyperopia'>('myopia')
const corrected = ref(true)
const eyeReadout = computed(() => {
  if (eyeType.value === 'normal') return '正常眼：像成在视网膜上，无需矫正'
  if (eyeType.value === 'myopia') {
    return corrected.value
      ? '近视眼：像成在视网膜前；戴凹透镜使光线发散，像后移到视网膜上'
      : '近视眼：晶状体太厚/眼球前后径过长，像成在视网膜前'
  }
  return corrected.value
    ? '远视眼：像成在视网膜后；戴凸透镜使光线会聚，像前移到视网膜上'
    : '远视眼：晶状体太薄/眼球前后径过短，像成在视网膜后'
})
const focusX = computed(() => {
  if (eyeType.value === 'normal') return 468
  if (eyeType.value === 'myopia') return corrected.value ? 468 : 415
  return corrected.value ? 468 : 516
})

/* 显微镜与望远镜 */
const scopeType = ref<'microscope' | 'telescope'>('microscope')

/* 实验 */
const expF = ref(10)
const expU = ref(30)
const expUProg = computed(() => (playing.value ? 5 + 55 * pingPong(t.value) : expU.value))
const expScreen = ref(25)
const expImage = computed(() => imaging(expUProg.value, expF.value))
const sharp = computed(
  () => !expImage.value.none && expImage.value.real && Math.abs(expImage.value.v - expScreen.value) <= 2
)
const expLensX = 320
const expObjX = computed(() => clamp(expLensX - expUProg.value * scale, 30, 315))
const expImgX = computed(() => {
  if (expImage.value.none || !expImage.value.real) return expLensX
  return clamp(expLensX + expImage.value.v * scale, 325, 610)
})
const expScreenX = computed(() => clamp(expLensX + expScreen.value * scale, 325, 615))
const expIH = computed(() => (expImage.value.none ? 0 : Math.min(82, 32 * expImage.value.mag)))

const readout = computed(() => {
  switch (mode.value) {
    case 'lens':
      return lensType.value === 'convex'
        ? '凸透镜对光有会聚作用：平行于主光轴的光线经凸透镜折射后过焦点 F'
        : '凹透镜对光有发散作用：平行于主光轴的光线经凹透镜折射后，反向延长线过虚焦点 F'
    case 'lens-life':
      return appType.value === 'camera'
        ? `照相机：u = ${appU.value} cm > 2f，成${appImage.value.nature}，f < v < 2f`
        : appType.value === 'projector'
          ? `投影仪：f < u = ${appU.value} cm < 2f，成${appImage.value.nature}，v > 2f`
          : `放大镜：u = ${appU.value} cm < f，成${appImage.value.nature}，像与物同侧`
    case 'convex-rules':
      return `f = ${rulesF.value} cm，u = ${round(rulesUShown.value, 1)} cm：${rulesImage.value.none ? rulesImage.value.nature : `v = ${rulesImage.value.vText}，${rulesImage.value.nature}`}`
    case 'eyes-glasses':
      return eyeReadout.value
    case 'microscope':
      return scopeType.value === 'microscope'
        ? '显微镜：物镜成倒立放大实像，目镜再成正立放大虚像，最终看到倒立放大的虚像'
        : '望远镜：物镜成倒立缩小实像，目镜起放大镜作用，增大视角'
    default:
      return `f = ${expF.value} cm，u = ${round(expUProg.value, 1)} cm，v = ${expImage.value.vText}；光屏在 ${expScreen.value} cm 处：${expImage.value.none ? '不成像' : !expImage.value.real ? '虚像不能成在光屏上' : sharp.value ? '像清晰' : '像模糊'}`
  }
})
</script>

<template>
  <div class="player p8-lab lens-lab">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8ln-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8ln-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8ln-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
      </defs>
    </svg>
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察成像规律</span>
    </div>

    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div v-if="mode === 'lens'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="透镜对光的作用">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="50" y1="116" x2="590" y2="116" class="lab-muted" stroke-dasharray="5 4" />
        <ellipse cx="320" cy="116" rx="18" ry="78" class="lab-blue-fill" opacity="0.32" stroke-width="3" />
        <path v-if="lensType === 'convex'" d="M320,38 Q350,116 320,194 Q290,116 320,38 Z" fill="none" class="lab-blue-stroke" stroke-width="4" />
        <path v-else d="M302,38 Q330,116 302,194 L338,194 Q310,116 338,38 Z" fill="none" class="lab-blue-stroke" stroke-width="4" />
        <line x1="320" y1="56" x2="320" y2="176" class="lab-muted" stroke-width="1.5" />
        <g v-for="off in [-52, -26, 26, 52]" :key="off">
          <line x1="70" :y1="116 + off" x2="300" :y2="116 + off" class="lab-amber-stroke" stroke-width="2" marker-end="url(#p8ln-amber)" />
          <template v-if="lensType === 'convex'">
            <line x1="340" :y1="116 + off" x2="focalX" y2="116" class="lab-blue-stroke" stroke-width="2" marker-end="url(#p8ln-blue)" />
            <line :x1="focalX" y1="116" x2="600" :y2="116 + off * 2.2" class="lab-blue-stroke" stroke-width="1.5" opacity="0.65" />
          </template>
          <template v-else>
            <line x1="340" :y1="116 + off" x2="600" :y2="116 + off * 2.4" class="lab-blue-stroke" stroke-width="2" />
            <line x1="340" :y1="116 + off" x2="320 - focalShown * scale" y2="116" class="lab-muted" stroke-dasharray="5 4" />
          </template>
        </g>
        <circle :cx="lensType === 'convex' ? focalX : 320 - focalShown * scale" cy="116" r="5" class="lab-amber-fill" />
        <text :x="lensType === 'convex' ? focalX + 8 : 320 - focalShown * scale - 60" y="146" font-size="12" class="lab-amber">F（f = {{ focalShown.toFixed(1) }} cm）</text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="lab-text">{{ lensType === 'convex' ? '凸透镜：中间厚、边缘薄，会聚光线' : '凹透镜：中间薄、边缘厚，发散光线' }}</text>
      </svg>
    </div>

    <div v-else-if="mode === 'lens-life'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="生活中的透镜">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="50" y1="126" x2="590" y2="126" class="lab-muted" stroke-dasharray="5 4" />
        <line x1="320" y1="42" x2="320" y2="196" class="lab-green-stroke" stroke-width="4" />
        <text x="320" y="36" text-anchor="middle" font-size="11" class="lab-green">凸透镜（f = 10 cm）</text>
        <line :x1="320 - appU * scale" y1="126" :x2="320 - appU * scale" y2="82" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8ln-amber)" />
        <text :x="320 - appU * scale" y="216" text-anchor="middle" font-size="12" class="lab-amber">物体 u = {{ appU }} cm</text>
        <template v-if="!appImage.none">
          <line :x1="appImage.real ? 320 + Math.min(appImage.v, 62) * scale : 320 - Math.min(Math.abs(appImage.v), 62) * scale" y1="126"
            :y2="appImage.real ? 126 + Math.min(88, 38 * appImage.mag) : 126 - Math.min(88, 38 * appImage.mag)"
            class="lab-blue-stroke" stroke-width="4" stroke-dasharray="6 4" />
          <text x="500" y="208" text-anchor="middle" font-size="12" class="lab-blue">{{ appImage.nature }}</text>
        </template>
        <text x="470" y="56" font-size="13" class="lab-amber">{{ appType === 'camera' ? '照相机' : appType === 'projector' ? '投影仪' : '放大镜' }}</text>
        <text x="320" y="224" text-anchor="middle" font-size="11" class="lab-muted">实像：实际光线会聚、倒立、能用光屏承接；虚像：反向延长线相交、正立、不能用光屏承接</text>
      </svg>
    </div>

    <div v-else-if="mode === 'convex-rules'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="凸透镜成像规律">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="40" y1="126" x2="600" y2="126" class="lab-muted" stroke-dasharray="5 4" />
        <line x1="320" y1="38" x2="320" y2="196" class="lab-green-stroke" stroke-width="4" />
        <circle :cx="320 - rulesF * scale" cy="126" r="4" class="lab-amber-fill" />
        <circle :cx="320 + rulesF * scale" cy="126" r="4" class="lab-amber-fill" />
        <circle :cx="320 - 2 * rulesF * scale" cy="126" r="4" class="lab-muted-fill" />
        <circle :cx="320 + 2 * rulesF * scale" cy="126" r="4" class="lab-muted-fill" />
        <text :x="320 - rulesF * scale" y="146" text-anchor="middle" font-size="10" class="lab-amber">F</text>
        <text :x="320 + rulesF * scale" y="146" text-anchor="middle" font-size="10" class="lab-amber">F′</text>
        <text :x="320 - 2 * rulesF * scale" y="146" text-anchor="middle" font-size="10" class="lab-muted">2F</text>
        <text :x="320 + 2 * rulesF * scale" y="146" text-anchor="middle" font-size="10" class="lab-muted">2F′</text>
        <line :x1="rulesX" y1="126" :x2="rulesX" y2="84" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8ln-amber)" />
        <text :x="rulesX" y="212" text-anchor="middle" font-size="11" class="lab-amber">物体 u = {{ round(rulesUShown, 1) }} cm</text>
        <template v-if="!rulesImage.none">
          <line :x1="rulesVX" y1="126" :x2="rulesVX" :y2="rulesImage.real ? 126 + rulesIH : 126 - rulesIH"
            :class="rulesImage.real ? 'lab-blue-stroke' : 'lab-purple-stroke'" stroke-width="4" :stroke-dasharray="rulesImage.real ? undefined : '6 4'" />
          <text :x="rulesVX" y="48" text-anchor="middle" font-size="11" :class="rulesImage.real ? 'lab-blue' : 'lab-purple'">{{ rulesImage.nature }}</text>
        </template>
        <text v-else x="450" y="72" font-size="12" class="lab-red">u = f，不成像</text>
        <text x="320" y="226" text-anchor="middle" font-size="11" class="lab-muted">一倍焦距分虚实，二倍焦距分大小；成实像时物近像远像变大</text>
      </svg>
    </div>

    <div v-else-if="mode === 'eyes-glasses'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="眼睛与眼镜">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <path d="M120,116 Q280,38 470,116 Q280,194 120,116 Z" fill="none" class="lab-blue-stroke" stroke-width="3" />
        <path d="M470,116 Q440,58 470,58 Q500,58 470,116 Q440,174 470,174 Q500,174 470,116" fill="none" class="lab-red-stroke" stroke-width="4" />
        <ellipse cx="248" cy="116" rx="16" ry="38" class="lab-green-fill" opacity="0.55" />
        <text x="248" y="166" text-anchor="middle" font-size="11" class="lab-green">晶状体</text>
        <text x="470" y="204" text-anchor="middle" font-size="11" class="lab-red">视网膜</text>
        <g v-if="eyeType !== 'normal' && corrected">
          <ellipse cx="168" cy="116" rx="11" ry="34" fill="none" class="lab-amber-stroke" stroke-width="4" />
          <text x="168" y="166" text-anchor="middle" font-size="11" class="lab-amber">{{ eyeType === 'myopia' ? '凹透镜' : '凸透镜' }}</text>
        </g>
        <line x1="60" y1="72" x2="248" y2="112" class="lab-amber-stroke" stroke-width="2" />
        <line x1="60" y1="160" x2="248" y2="120" class="lab-amber-stroke" stroke-width="2" />
        <line x1="248" y1="112" x2="focusX" y2="116" class="lab-amber-stroke" stroke-width="2" />
        <line x1="248" y1="120" x2="focusX" y2="116" class="lab-amber-stroke" stroke-width="2" />
        <circle :cx="focusX" cy="116" r="5" class="lab-red-fill" />
        <text x="320" y="32" text-anchor="middle" font-size="13" class="lab-amber">{{ eyeType === 'normal' ? '正常眼' : eyeType === 'myopia' ? '近视眼' : '远视眼' }}{{ corrected ? '（已矫正）' : '（未矫正）' }}</text>
        <text x="320" y="224" text-anchor="middle" font-size="11" class="lab-text">近视：像在视网膜前，凹透镜矫正；远视：像在视网膜后，凸透镜矫正</text>
      </svg>
    </div>

    <div v-else-if="mode === 'microscope'" class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="显微镜和望远镜">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="40" y1="126" x2="600" y2="126" class="lab-muted" stroke-dasharray="5 4" />
        <text x="80" y="190" font-size="12" class="lab-amber">物体</text>
        <line x1="80" y1="126" x2="80" y2="98" class="lab-amber-stroke" stroke-width="3" />
        <ellipse cx="190" cy="126" rx="12" ry="42" class="lab-blue-fill" opacity="0.45" />
        <text x="190" y="52" text-anchor="middle" font-size="11" class="lab-blue">{{ scopeType === 'microscope' ? '物镜（f<u<2f）' : '物镜（u>2f）' }}</text>
        <line x1="330" y1="126" x2="330" y2="92" class="lab-green-stroke" stroke-width="2.5" stroke-dasharray="5 4" />
        <text x="330" y="80" text-anchor="middle" font-size="10" class="lab-green">中间实像</text>
        <ellipse cx="460" cy="126" rx="12" ry="42" class="lab-purple-fill" opacity="0.45" />
        <text x="460" y="52" text-anchor="middle" font-size="11" class="lab-purple">目镜（放大镜）</text>
        <line x1="80" y1="126" x2="190" y2="126" class="lab-amber-stroke" />
        <line x1="190" y1="126" x2="330" y2="126" class="lab-blue-stroke" />
        <line x1="330" y1="126" x2="460" y2="126" class="lab-green-stroke" />
        <line x1="460" y1="126" x2="580" y2="126" class="lab-purple-stroke" />
        <text x="320" y="212" text-anchor="middle" font-size="12" class="lab-text">
          {{ scopeType === 'microscope' ? '显微镜：物镜成倒立放大实像 → 目镜成虚像，最终倒立放大' : '望远镜：物镜成倒立缩小实像 → 目镜放大，增大视角' }}
        </text>
      </svg>
    </div>

    <div v-else class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" aria-label="凸透镜成像实验">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <line x1="40" y1="126" x2="600" y2="126" class="lab-muted" stroke-dasharray="5 4" />
        <line :x1="expObjX" y1="126" :x2="expObjX" y2="94" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8ln-amber)" />
        <text :x="expObjX" y="212" text-anchor="middle" font-size="11" class="lab-amber">蜡烛</text>
        <line x1="320" y1="40" x2="320" y2="196" class="lab-green-stroke" stroke-width="4" />
        <text x="320" y="34" text-anchor="middle" font-size="11" class="lab-green">凸透镜 f={{ expF }} cm</text>
        <line :x1="expScreenX" y1="58" :x2="expScreenX" y2="190" class="lab-panel-stroke" stroke-width="4" />
        <text :x="expScreenX" y="216" text-anchor="middle" font-size="11" class="lab-muted">光屏</text>
        <template v-if="!expImage.none && expImage.real">
          <line :x1="expImgX" y1="126" :x2="expImgX" :y2="126 + expIH" class="lab-blue-stroke" stroke-width="3" />
          <circle :cx="expImgX" :cy="126 + expIH" r="5" :class="sharp ? 'lab-green-fill' : 'lab-red-fill'" />
        </template>
        <text x="180" y="54" font-size="12" :class="sharp ? 'lab-green' : 'lab-amber'">{{ sharp ? '光屏上出现清晰的像' : expImage.none ? '不成像' : !expImage.real ? '成虚像，光屏承接不到' : '像不清晰，需移动光屏' }}</text>
        <text x="320" y="226" text-anchor="middle" font-size="11" class="lab-muted">三心大致等高；u = f 或 u &lt; f 时光屏上找不到像</text>
      </svg>
    </div>

    <div class="readout"><span>{{ readout }}</span></div>

    <div v-if="mode === 'lens'" class="sliders">
      <label>焦距 f（cm）<input v-model.number="focal" type="range" min="6" max="20" step="1" /></label>
      <div class="picks">
        <button type="button" :class="{ on: lensType === 'convex' }" @click="lensType = 'convex'">凸透镜</button>
        <button type="button" :class="{ on: lensType === 'concave' }" @click="lensType = 'concave'">凹透镜</button>
      </div>
    </div>
    <div v-else-if="mode === 'lens-life'" class="picks">
      <button type="button" :class="{ on: appType === 'camera' }" @click="appType = 'camera'">照相机</button>
      <button type="button" :class="{ on: appType === 'projector' }" @click="appType = 'projector'">投影仪</button>
      <button type="button" :class="{ on: appType === 'magnifier' }" @click="appType = 'magnifier'">放大镜</button>
    </div>
    <div v-else-if="mode === 'convex-rules'" class="sliders">
      <label>焦距 f（cm）<input v-model.number="rulesF" type="range" min="5" max="18" step="1" /></label>
      <label>物距 u（cm）<input v-model.number="rulesU" type="range" min="5" max="60" step="1" /></label>
    </div>
    <div v-else-if="mode === 'eyes-glasses'" class="picks">
      <button type="button" :class="{ on: eyeType === 'normal' }" @click="eyeType = 'normal'">正常眼</button>
      <button type="button" :class="{ on: eyeType === 'myopia' }" @click="eyeType = 'myopia'">近视眼</button>
      <button type="button" :class="{ on: eyeType === 'hyperopia' }" @click="eyeType = 'hyperopia'">远视眼</button>
      <button type="button" :class="{ on: corrected }" @click="corrected = !corrected">{{ corrected ? '已戴眼镜' : '不戴眼镜' }}</button>
    </div>
    <div v-else-if="mode === 'microscope'" class="picks">
      <button type="button" :class="{ on: scopeType === 'microscope' }" @click="scopeType = 'microscope'">显微镜</button>
      <button type="button" :class="{ on: scopeType === 'telescope' }" @click="scopeType = 'telescope'">望远镜</button>
    </div>
    <div v-else class="sliders">
      <label>焦距 f（cm）<input v-model.number="expF" type="range" min="5" max="18" step="1" /></label>
      <label>物距 u（cm）<input v-model.number="expU" type="range" min="5" max="60" step="1" /></label>
      <label>光屏位置（cm）<input v-model.number="expScreen" type="range" min="5" max="65" step="1" /></label>
    </div>
  </div>
</template>
