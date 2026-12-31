<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'experiment' | 'pie'
const componentsData = [
  { label: '氮气 N₂', pct: 78, color: 'var(--jc9-accent)', cls: 'jc-fill-accent' },
  { label: '氧气 O₂', pct: 21, color: 'var(--jc9-oxygen)', cls: 'jc-oxygen' },
  { label: '稀有气体', pct: 0.94, color: 'var(--jc9-purple)', cls: 'jc-purple' },
  { label: '二氧化碳 CO₂', pct: 0.03, color: 'var(--jc9-warn)', cls: 'jc-fill-warn' },
  { label: '其他气体和杂质', pct: 0.03, color: 'var(--jc9-muted)', cls: 'jc-fill-bad' }
]

const view = ref<View>('experiment')
const phosphorus = ref(1.2)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 8000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const phase = computed(() =>
  p.value < 0.25 ? '点燃红磷' : p.value < 0.5 ? '伸入钟罩并塞紧' : p.value < 0.75 ? '冷却至室温' : '观察水面上升'
)
const targetRise = computed(() => Math.min(0.2, 0.2 * phosphorus.value))
const waterRise = computed(() => 150 * targetRise.value * clamp01((p.value - 0.45) / 0.55) / 0.2)
const flameOn = computed(() => p.value > 0.08 && p.value < 0.48)
const sufficient = computed(() => phosphorus.value >= 1)

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function polar(cx: number, cy: number, r: number, frac: number) {
  const a = -Math.PI / 2 + frac * Math.PI * 2
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}
function arc(start: number, end: number) {
  const cx = 170
  const cy = 214
  const r = 92
  const s = polar(cx, cy, r, start)
  const e = polar(cx, cy, r, end)
  const large = end - start > 0.5 ? 1 : 0
  return `M ${cx} ${cy} L ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)} Z`
}
const slices = computed(() => {
  let acc = 0
  return componentsData.map((d) => {
    const from = acc
    acc += d.pct / 100
    return { ...d, path: arc(from, acc) }
  })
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
function setView(v: View) {
  view.value = v
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'experiment'
  phosphorus.value = 1.2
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
      <span class="title">空气成分与测定氧气含量</span>
      <span class="sub">播放红磷燃烧测氧实验，切换空气成分饼图并调节红磷用量</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: view === 'experiment' }" @click="setView('experiment')">红磷测氧实验</button>
      <button type="button" :class="{ on: view === 'pie' }" @click="setView('pie')">空气成分饼图</button>
    </div>
    <div class="sliders">
      <label>
        <span>初始红磷用量 / g</span>
        <input v-model.number="phosphorus" type="range" min="0.4" max="1.6" step="0.1" />
        <span class="val">{{ phosphorus.toFixed(1) }} g</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="红磷燃烧测定空气中氧气含量与空气成分饼图交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">
        {{ view === 'experiment' ? '红磷燃烧法测定空气中氧气含量' : '空气成分（按体积分数）' }}
      </text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">{{ view === 'experiment' ? phase : '氮气约 4/5，氧气约 1/5' }}</text>

      <g v-if="view === 'experiment'">
        <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
        <rect x="28" y="270" width="390" height="34" rx="6" class="jc-water" />
        <text x="40" y="292" class="jc-muted" font-size="10">水槽</text>
        <path d="M118 270 L118 104 Q118 90 132 90 L260 90 Q274 90 274 104 L274 270" class="jc-glass" />
        <line x1="118" y1="90" x2="274" y2="90" class="jc-line-accent" />
        <line x1="112" y1="90" x2="112" y2="82" class="jc-line-accent" />
        <line x1="280" y1="90" x2="280" y2="82" class="jc-line-accent" />
        <rect x="121" :y="270 - waterRise" width="150" :height="waterRise" class="jc-water" />
        <line x1="121" :y1="270 - waterRise" x2="271" :y2="270 - waterRise" class="jc-line-accent" />
        <text x="278" :y="266 - waterRise" class="jc-accent" font-size="9.5">水面上升</text>
        <line x1="196" y1="90" x2="196" y2="176" class="jc-line-muted" />
        <ellipse cx="196" cy="182" rx="22" ry="8" class="jc-fill-bad" />
        <path
          v-if="flameOn"
          d="M186 180 Q196 152 206 180 Q196 188 186 180 Z"
          class="jc-fire"
          :opacity="0.6 + 0.4 * Math.sin(p * 22)"
        />
        <circle v-if="flameOn" v-for="i in 4" :key="i" :cx="184 + i * 8" :cy="160 - 14 * ((p * 4 + i * 0.25) % 1)" r="2.5" class="jc-dot-warn" />
        <text x="196" y="214" text-anchor="middle" class="jc-bad" font-size="9.5">红磷 {{ phosphorus.toFixed(1) }} g</text>
        <text x="196" y="232" text-anchor="middle" class="jc-muted" font-size="9">4P + 5O₂ --点燃--> 2P₂O₅</text>

        <line x1="322" y1="100" x2="322" y2="100" class="jc-line-muted" />
        <rect x="310" y="112" width="108" height="146" rx="8" class="jc-panel-alt" />
        <text x="322" y="134" class="jc-accent" font-size="10.5">实验刻度</text>
        <line x1="326" y1="150" x2="402" y2="150" class="jc-dash" />
        <text x="404" y="153" class="jc-muted" font-size="9">1/5 刻度</text>
        <rect x="326" :y="236 - waterRise" width="76" :height="waterRise" class="jc-water" />
        <text x="322" y="284" class="jc-title" font-size="10">理论上升：钟罩内空气体积的 1/5</text>
        <text x="322" y="302" :class="sufficient ? 'jc-good' : 'jc-bad'" font-size="10">
          {{ sufficient ? '红磷足量，氧气耗尽' : '红磷不足，氧气未耗尽' }}
        </text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="330" height="246" rx="12" class="jc-stage" />
        <path v-for="s in slices" :key="s.label" :d="s.path" :class="s.cls" />
        <circle cx="170" cy="214" r="92" class="jc-line" />
        <text x="170" y="210" text-anchor="middle" class="jc-title" font-size="12">空气</text>
        <text x="170" y="228" text-anchor="middle" class="jc-muted" font-size="10">体积分数</text>
        <rect x="356" y="70" width="290" height="246" rx="12" class="jc-panel" />
        <text x="372" y="96" class="jc-accent" font-size="12">各成分体积分数</text>
        <g v-for="(c, i) in componentsData" :key="c.label">
          <rect x="372" :y="112 + i * 38" width="14" height="14" rx="3" :class="c.cls" />
          <text x="394" :y="124 + i * 38" class="jc-txt" font-size="11">{{ c.label }}</text>
          <text x="628" :y="124 + i * 38" text-anchor="end" class="jc-title" font-size="11">{{ c.pct }}%</text>
        </g>
        <text x="372" y="306" class="jc-muted" font-size="10">空气是混合物，氮气约 78%、氧气约 21%</text>
      </g>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">实验判读</text>
      <text x="460" y="122" class="jc-title" font-size="10.5">反应方程式</text>
      <text x="460" y="142" class="jc-txt" font-size="10">4P + 5O₂ --点燃--> 2P₂O₅</text>
      <text x="460" y="174" class="jc-title" font-size="10.5">水面上升比例</text>
      <text x="460" y="196" :class="sufficient ? 'jc-good' : 'jc-bad'" font-size="13" font-weight="700">
        约 {{ (targetRise * 100).toFixed(0) }}%（{{ sufficient ? '1/5' : '小于 1/5' }}）
      </text>
      <text x="460" y="226" class="jc-title" font-size="10.5">误差原因</text>
      <text x="460" y="246" class="jc-muted" font-size="9.5">红磷不足、装置漏气、</text>
      <text x="460" y="262" class="jc-muted" font-size="9.5">未冷却至室温即读数，</text>
      <text x="460" y="278" class="jc-muted" font-size="9.5">都会使结果偏小。</text>
      <text x="460" y="302" class="jc-warn" font-size="9.5">不能用木炭或硫代替红磷</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">结论</text>
      <text x="28" y="368" class="jc-txt" font-size="11">氧气约占空气总体积的 1/5；剩余气体主要是氮气，不支持燃烧也难溶于水。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">红磷 {{ phosphorus.toFixed(1) }} g · {{ phase }} · 上升约 {{ (targetRise * 100).toFixed(0) }}% · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="sufficient ? 'ok' : 'warn'">
      <b>读数分析：</b>
      <span>{{ sufficient ? '红磷足量、装置气密性良好且冷却至室温后，钟罩内水面约上升至原空气体积的 1/5。' : '红磷量不足，集气瓶内氧气未完全反应，水面上升体积小于 1/5，测定结果偏小。' }}</span>
    </div>
    <div class="note">氮气约占 78%、氧气约占 21%、稀有气体约 0.94%、二氧化碳约 0.03%、其他气体和杂质约 0.03%。空气成分按体积分数计算，稀有气体可用于保护气、电光源，氧气用于医疗急救、炼钢和供给呼吸。</div>
  </div>
</template>
