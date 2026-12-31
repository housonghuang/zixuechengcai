<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Source = 'coal' | 'petroleum' | 'gas' | 'renewable'
const sources: { key: Source; label: string; main: string; eq: string; pollution: string }[] = [
  { key: 'coal', label: '煤', main: '主要含碳，还含硫、氮等元素', eq: 'C + O₂ =点燃= CO₂；S + O₂ =点燃= SO₂', pollution: 'SO₂、氮氧化物易形成酸雨，烟尘污染空气' },
  { key: 'petroleum', label: '石油', main: '分馏得汽油、煤油、柴油等', eq: '烃 + O₂ =点燃= CO₂ + H₂O（不充分燃烧产生 CO 和炭黑）', pollution: 'CO、氮氧化物、未燃烃与颗粒物' },
  { key: 'gas', label: '天然气', main: '主要成分是甲烷 CH₄', eq: 'CH₄ + 2O₂ =点燃= CO₂ + 2H₂O', pollution: '相对清洁，但燃烧仍产生 CO₂（温室气体）' },
  { key: 'renewable', label: '可再生能源', main: '太阳能、风能、水能、氢能等', eq: '2H₂ + O₂ =点燃= 2H₂O（氢能产物只有水）', pollution: '使用阶段几乎不排放 CO₂ 与 SO₂' }
]

const source = ref<Source>('coal')
const share = ref(80)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 7000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const info = computed(() => sources.find((s) => s.key === source.value)!)
const co2 = computed(() => Math.round(share.value * (source.value === 'gas' ? 0.75 : source.value === 'coal' ? 1.2 : 1.0)))
const so2 = computed(() => Math.round(share.value * (source.value === 'coal' ? 0.9 : source.value === 'petroleum' ? 0.45 : source.value === 'gas' ? 0.03 : 0)))
const clean = computed(() => 100 - share.value)
const barH = computed(() => Math.min(120, co2.value * 1.2) * (0.5 + 0.5 * p.value))
const so2H = computed(() => Math.min(120, so2.value * 1.2) * (0.5 + 0.5 * p.value))
const cleanH = computed(() => Math.min(120, clean.value * 1.2) * (0.5 + 0.5 * p.value))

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
function setSource(s: Source) {
  source.value = s
}
function reset() {
  playing.value = false
  stopRaf()
  source.value = 'coal'
  share.value = 80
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
      <span class="title">化石能源的利用与环境问题</span>
      <span class="sub">切换能源种类并调节化石燃料占比，观察 CO₂、SO₂ 排放与清洁能源替代</span>
    </div>

    <div class="picks">
      <button v-for="s in sources" :key="s.key" type="button" :class="{ on: source === s.key }" @click="setSource(s.key)">{{ s.label }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>化石燃料占比</span>
        <input v-model.number="share" type="range" min="0" max="100" step="5" />
        <span class="val">{{ share }}%</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="煤、石油、天然气与可再生能源燃烧产物、酸雨温室效应及排放柱状图交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.label }}：{{ info.main }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">化石燃料 {{ share }}% · 清洁能源替代 {{ clean }}%</text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="10.5">燃烧产物与环境效应示意</text>

      <rect x="86" y="216" width="88" height="54" rx="8" class="jc-fill-bad" />
      <path d="M104 216 Q130 188 156 216 Z" class="jc-fire" :opacity="0.45 + 0.45 * p" />
      <text x="130" y="248" text-anchor="middle" class="jc-title" font-size="11">{{ info.label }}</text>
      <line x1="176" y1="194" x2="236" y2="194" class="jc-line-accent" />
      <text x="206" y="184" text-anchor="middle" class="jc-accent" font-size="9">燃烧</text>

      <circle v-for="i in 6" :key="i" :cx="250 + i * 26" :cy="212 - ((p * 4 + i * 0.17) % 1) * 84" r="5" :class="i % 2 === 0 ? 'jc-fill-warn' : 'jc-fill-accent'" :opacity="share / 100" />
      <text x="300" y="238" text-anchor="middle" class="jc-warn" font-size="10">CO₂ ↑（温室效应）</text>
      <circle v-for="i in 4" :key="'s' + i" :cx="262 + i * 24" :cy="184 - ((p * 3 + i * 0.25) % 1) * 66" r="3.5" class="jc-fill-bad" :opacity="so2 / 100" />
      <text x="300" y="136" text-anchor="middle" class="jc-bad" font-size="10">SO₂ / NOₓ → 酸雨</text>

      <path d="M246 260 Q300 244 354 260" class="jc-line" />
      <line v-for="i in 5" :key="'r' + i" :x1="256 + i * 22" :y1="256" :x2="252 + i * 22" :y2="280" class="jc-line-accent" :opacity="so2 / 100" />
      <text x="300" y="298" text-anchor="middle" class="jc-muted" font-size="9.5">{{ so2 > 20 ? '酸雨危害：腐蚀建筑、酸化土壤' : '低硫 / 清洁能源：酸雨风险小' }}</text>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">相对排放指数</text>
      <line x1="456" y1="248" x2="636" y2="248" class="jc-line" />
      <rect x="466" :y="248 - barH" width="36" :height="barH" rx="4" class="jc-fill-warn" />
      <text x="484" y="266" text-anchor="middle" class="jc-title" font-size="9.5">CO₂ {{ co2 }}</text>
      <rect x="518" :y="248 - so2H" width="36" :height="so2H" rx="4" class="jc-fill-bad" />
      <text x="536" y="266" text-anchor="middle" class="jc-title" font-size="9.5">SO₂ {{ so2 }}</text>
      <rect x="570" :y="248 - cleanH" width="36" :height="cleanH" rx="4" class="jc-fill-good" />
      <text x="588" y="266" text-anchor="middle" class="jc-good" font-size="9.5">清洁 {{ clean }}</text>
      <text x="460" y="292" class="jc-muted" font-size="9">减少化石燃料占比可同步降低</text>
      <text x="460" y="306" class="jc-muted" font-size="9">CO₂ 与 SO₂ 排放</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">反应与对策</text>
      <text x="28" y="368" class="jc-txt" font-size="11">{{ info.eq }}；{{ info.pollution }}。开发氢能、太阳能、风能等清洁能源，倡导低碳生活。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · 化石燃料 {{ share }}% · CO₂ 指数 {{ co2 }} · SO₂ 指数 {{ so2 }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>燃烧与环境：</b><span>{{ info.eq }}。{{ info.pollution }}。</span></div>
    <div class="callout warn"><b>清洁能源替代：</b>化石燃料是不可再生能源，燃烧产生的 SO₂、NO₂ 会导致酸雨，CO₂ 加剧温室效应；用太阳能、风能、水能、氢能（2H₂ + O₂ =点燃= 2H₂O）等替代，并脱硫处理、提高燃料利用率，是可持续发展的重要措施。</div>
    <div class="note">煤的综合利用（干馏、气化、液化）和石油的分馏都是化学变化或物理变化的具体应用：石油分馏利用各组分沸点不同，属于物理变化；煤的干馏生成焦炭、煤焦油、焦炉煤气等，属于化学变化。</div>
  </div>
</template>
