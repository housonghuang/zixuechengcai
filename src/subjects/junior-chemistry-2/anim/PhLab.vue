<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

interface Liquid {
  id: string
  name: string
  ph: number
  note: string
}
const liquids: Liquid[] = [
  { id: 'hcl', name: '稀盐酸', ph: 1, note: '酸性较强，能使紫色石蕊变红' },
  { id: 'toilet', name: '洁厕灵', ph: 2, note: '含酸性物质，能除去水垢' },
  { id: 'rain', name: '雨水', ph: 6, note: '正常雨水溶有 CO₂，略显酸性' },
  { id: 'saline', name: '食盐水', ph: 7, note: '中性溶液，石蕊、酚酞均不变色' },
  { id: 'soap', name: '肥皂水', ph: 10, note: '碱性溶液，能使酚酞变红' },
  { id: 'lime', name: '石灰水', ph: 12, note: 'Ca(OH)₂ 溶液，呈碱性' },
  { id: 'naoh', name: 'NaOH 溶液', ph: 13, note: '强碱性溶液，有腐蚀性' }
]

const liquidId = ref('hcl')
const ph = ref(1)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 5200
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const matched = computed(() => liquids.find((l) => l.ph === ph.value && l.id === liquidId.value))
const liquidName = computed(() => (matched.value ? matched.value.name : '自定义溶液'))
const liquidNote = computed(() => (matched.value ? matched.value.note : '拖动 pH 滑块设置的溶液'))
const acidity = computed(() => (ph.value < 7 ? '酸性' : ph.value === 7 ? '中性' : '碱性'))
const acidityClass = computed(() => (ph.value < 7 ? 'jc-bad' : ph.value === 7 ? 'jc-accent' : 'jc-good'))
const liquidClass = computed(() => (ph.value < 7 ? 'jc-fill-bad' : ph.value === 7 ? 'jc-water' : 'jc-fill-good'))
const litmusClass = computed(() => (ph.value < 7 ? 'jc-fill-bad' : ph.value === 7 ? 'jc-purple' : 'jc-fill-accent'))
const litmusText = computed(() => (ph.value < 7 ? '变红' : ph.value === 7 ? '仍为紫色' : '变蓝'))
const phenClass = computed(() => (ph.value > 7 ? 'jc-fill-bad' : 'jc-chip'))
const phenText = computed(() => (ph.value > 7 ? '变红' : '不变色'))
const paperClass = computed(() => {
  if (ph.value <= 2) return 'jc-fill-bad'
  if (ph.value <= 5) return 'jc-fill-warn'
  if (ph.value <= 7) return 'jc-fill-good'
  if (ph.value <= 10) return 'jc-fill-accent'
  return 'jc-purple'
})
const isAcidRain = computed(() => ph.value < 5.6)
const bandCells = computed(() =>
  Array.from({ length: 15 }, (_, i) => ({
    ph: i,
    x: 36 + i * 24.93,
    cls: i <= 2 ? 'jc-fill-bad' : i <= 5 ? 'jc-fill-warn' : i <= 7 ? 'jc-fill-good' : i <= 10 ? 'jc-fill-accent' : 'jc-purple',
    on: i === ph.value
  }))
)
const markerX = computed(() => 36 + (ph.value + 0.5) * 24.93)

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
function pickLiquid(l: Liquid) {
  liquidId.value = l.id
  ph.value = l.ph
  progress.value = 0
}
function onPh(e: Event) {
  ph.value = Number((e.target as HTMLInputElement).value)
  liquidId.value = liquids.find((l) => l.ph === ph.value)?.id ?? 'custom'
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  liquidId.value = 'hcl'
  ph.value = 1
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9d-lab">
    <div class="head">
      <span class="title">溶液的酸碱性：pH 与指示剂</span>
      <span class="sub">点选待测液或拖动 pH 滑块，观察石蕊、酚酞与 pH 试纸的变化，判断酸碱性与酸雨</span>
    </div>

    <div class="picks">
      <button v-for="l in liquids" :key="l.id" type="button" :class="{ on: liquidId === l.id }" @click="pickLiquid(l)">{{ l.name }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>pH（试纸只能读整数）</span>
        <input :value="ph" type="range" min="0" max="14" step="1" @input="onPh" />
        <span class="val">pH = {{ ph }}</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="溶液酸碱性与 pH、紫色石蕊、无色酚酞、pH 试纸读数交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">溶液的酸碱性：{{ liquidName }}（pH = {{ ph }}）</text>
      <text x="630" y="42" text-anchor="end" :class="acidityClass" font-size="12" font-weight="700">{{ acidity }}</text>

      <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
      <text x="28" y="90" class="jc-muted" font-size="10.5">用玻璃棒蘸取待测液滴在 pH 试纸上，与标准比色卡对比读数</text>

      <rect x="34" y="106" width="62" height="150" rx="10" class="jc-glass" />
      <path d="M38 156 L38 236 Q38 252 65 252 Q92 252 92 236 L92 156 Z" :class="liquidClass" />
      <line x1="38" y1="156" x2="92" y2="156" class="jc-dash" />
      <text x="65" y="276" text-anchor="middle" class="jc-txt" font-size="9.5">{{ liquidName }}</text>
      <text x="65" y="294" text-anchor="middle" :class="acidityClass" font-size="10" font-weight="700">pH = {{ ph }}</text>

      <rect x="182" y="96" width="16" height="32" rx="4" class="jc-chip" />
      <polygon points="182,128 198,128 190,142" class="jc-fill-accent" />
      <circle cx="190" :cy="146 + p * 22" r="3.4" class="jc-dot-accent" :opacity="0.45 + 0.55 * p" />
      <rect x="166" y="160" width="104" height="40" rx="4" class="jc-chip" />
      <rect x="166" y="160" width="104" height="40" rx="4" :class="paperClass" :opacity="0.2 + 0.8 * p" />
      <text x="218" y="154" text-anchor="middle" class="jc-muted" font-size="9">pH 试纸</text>
      <text x="218" y="218" text-anchor="middle" class="jc-warn" font-size="10" font-weight="700">读数 {{ ph }}（取整数）</text>
      <text x="218" y="234" text-anchor="middle" class="jc-muted" font-size="8.5">试纸不能用水润湿</text>

      <text x="324" y="108" text-anchor="middle" class="jc-muted" font-size="9">紫色石蕊</text>
      <rect x="304" y="114" width="40" height="62" rx="9" class="jc-glass" />
      <rect x="308" y="136" width="32" height="36" rx="5" :class="litmusClass" />
      <text x="324" y="192" text-anchor="middle" :class="ph === 7 ? 'jc-muted' : litmusClass.replace('fill-', '')" font-size="9.5" font-weight="700">{{ litmusText }}</text>

      <text x="376" y="108" text-anchor="middle" class="jc-muted" font-size="9">无色酚酞</text>
      <rect x="356" y="114" width="40" height="62" rx="9" class="jc-glass" />
      <rect x="360" y="136" width="32" height="36" rx="5" :class="phenClass" />
      <text x="376" y="192" text-anchor="middle" :class="ph > 7 ? 'jc-bad' : 'jc-muted'" font-size="9.5" font-weight="700">{{ phenText }}</text>

      <g v-for="c in bandCells" :key="c.ph">
        <rect :x="c.x" y="252" width="24.5" height="20" :class="c.cls" :opacity="c.on ? 1 : 0.3" />
        <text :x="c.x + 12.2" y="286" text-anchor="middle" :class="c.on ? 'jc-warn' : 'jc-muted'" font-size="7.5" :font-weight="c.on ? 700 : 400">{{ c.ph }}</text>
      </g>
      <polygon :points="`${markerX - 5},240 ${markerX + 5},240 ${markerX},248`" class="jc-arrow-warn" />
      <text x="36" y="304" class="jc-muted" font-size="9">pH 范围 0~14：pH &lt; 7 酸性，pH = 7 中性，pH &gt; 7 碱性；pH 试纸只能读出整数</text>

      <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">检测结果</text>
      <text x="460" y="116" class="jc-txt" font-size="10">待测液：{{ liquidName }}</text>
      <text x="460" y="136" :class="acidityClass" font-size="14" font-weight="700">pH = {{ ph }}，呈{{ acidity }}性</text>
      <text x="460" y="160" class="jc-txt" font-size="9.5">紫色石蕊：{{ litmusText }}</text>
      <text x="460" y="178" class="jc-txt" font-size="9.5">无色酚酞：{{ phenText }}</text>
      <text x="460" y="198" :class="isAcidRain ? 'jc-bad' : 'jc-good'" font-size="9.5" font-weight="700">{{ isAcidRain ? 'pH < 5.6，属于酸雨' : 'pH ≥ 5.6，不属于酸雨' }}</text>
      <text x="460" y="216" class="jc-muted" font-size="9">{{ liquidNote }}</text>
      <rect x="458" y="232" width="176" height="78" rx="8" class="jc-callout" />
      <text x="468" y="250" class="jc-accent" font-size="9.5">pH 试纸使用要点</text>
      <text x="468" y="266" class="jc-muted" font-size="8.5">① 玻璃棒蘸取待测液滴在试纸上</text>
      <text x="468" y="281" class="jc-muted" font-size="8.5">② 与标准比色卡对比，读整数</text>
      <text x="468" y="296" class="jc-muted" font-size="8.5">③ 试纸不能润湿，不伸入待测液</text>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">{{ liquidName }}：pH = {{ ph }}，呈{{ acidity }}性；紫色石蕊{{ litmusText }}，无色酚酞{{ phenText }}；{{ isAcidRain ? 'pH < 5.6，属于酸雨' : 'pH ≥ 5.6，不属于酸雨' }}</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">石蕊：酸红碱蓝中性紫；酚酞：遇酸性和中性不变色，遇碱性变红；正常雨水因溶有 CO₂ pH 约为 5.6。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ liquidName }} · pH = {{ ph }} · {{ acidity }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="ph === 7 ? 'ok' : isAcidRain ? 'bad' : 'warn'">
      <b>结论：</b>
      <span>{{ liquidName }}的 pH = {{ ph }}，呈{{ acidity }}性；紫色石蕊{{ litmusText }}，无色酚酞{{ phenText }}。{{ isAcidRain ? 'pH 小于 5.6，属于酸雨。' : 'pH 不小于 5.6，不属于酸雨。' }}</span>
    </div>
    <div class="note">
      溶液的酸碱度常用 pH 表示，范围通常在 0~14 之间。pH &lt; 7 呈酸性，pH 越小酸性越强；pH = 7 呈中性；pH &gt; 7 呈碱性，pH 越大碱性越强。测定 pH 最简便的方法是用 pH 试纸：用玻璃棒蘸取待测液滴在试纸上，把试纸显示的颜色与标准比色卡对比，读数为整数；试纸不能用水润湿，也不能把试纸伸入待测液。正常雨水因溶解了二氧化碳 pH 约为 5.6，pH 小于 5.6 的降水叫酸雨。用 pH 试纸测定某溶液 pH 时，不能先用水润湿试纸，否则相当于稀释了溶液，结果可能不准确。
    </div>
  </div>
</template>
