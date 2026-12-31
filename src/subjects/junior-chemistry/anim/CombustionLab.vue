<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Extinguish = 'remove' | 'isolate' | 'cool'
const ways: { key: Extinguish; label: string; principle: string; example: string }[] = [
  { key: 'remove', label: '清除可燃物', principle: '将可燃物与其他物品隔离或移走', example: '森林火灾设置隔离带、关闭燃气阀门' },
  { key: 'isolate', label: '隔绝氧气', principle: '使可燃物与氧气（空气）隔绝', example: '用锅盖盖灭油锅火、用湿抹布盖灭酒精着火、CO₂ 灭火器' },
  { key: 'cool', label: '降温至着火点以下', principle: '降低温度到可燃物的着火点以下', example: '用水灭火（不适用于油、电器着火）' }
]

const o2 = ref(21)
const temp = ref(80)
const feed = ref(false)
const way = ref<Extinguish>('isolate')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 8000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const oxygenOk = computed(() => o2.value >= 18)
const plateWhiteBurns = computed(() => temp.value >= 40 && oxygenOk.value)
const plateRedBurns = computed(() => temp.value >= 240 && oxygenOk.value)
const waterWhiteBurns = computed(() => temp.value >= 40 && (feed.value || (playing.value && p.value > 0.65)) && oxygenOk.value)
const extinguished = computed(() => playing.value && p.value > 0.55)
const wayInfo = computed(() => ways.find((w) => w.key === way.value)!)
const conclusion = computed(() => {
  if (!plateWhiteBurns.value && temp.value < 40) return '温度未达到白磷着火点（约 40 ℃），铜片上白磷不燃烧'
  if (!oxygenOk.value) return '氧气浓度过低，即使温度达标也不能燃烧（燃烧需要与氧气接触）'
  if (plateRedBurns.value) return '温度达到红磷着火点（约 240 ℃），铜片上红磷也能燃烧'
  return '铜片上白磷燃烧而红磷不燃烧，说明燃烧需要温度达到可燃物的着火点'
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
function reset() {
  playing.value = false
  stopRaf()
  o2.value = 21
  temp.value = 80
  feed.value = false
  way.value = 'isolate'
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
      <span class="title">燃烧条件、灭火原理与燃料燃烧</span>
      <span class="sub">调节温度与氧气浓度探究燃烧三条件，切换三种灭火原理动画</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: feed }" @click="feed = !feed">{{ feed ? '停止向热水通氧气' : '向热水白磷通氧气' }}</button>
      <button v-for="w in ways" :key="w.key" type="button" :class="{ on: way === w.key }" @click="way = w.key">{{ w.label }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>热水 / 环境温度 / ℃（白磷着火点约 40，红磷约 240）</span>
        <input v-model.number="temp" type="range" min="20" max="300" step="5" />
        <span class="val">{{ temp }} ℃</span>
      </label>
      <label>
        <span>氧气浓度</span>
        <input v-model.number="o2" type="range" min="0" max="100" step="1" />
        <span class="val">{{ o2 }}%</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="铜片上白磷红磷与热水中白磷燃烧条件探究及三种灭火原理交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">燃烧条件探究 · 温度 {{ temp }} ℃ · 氧气 {{ o2 }}%</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">4P + 5O₂ =点燃= 2P₂O₅</text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="10.5">烧杯中热水（{{ temp }} ℃），铜片一端放干燥白磷，另一端放红磷</text>

      <rect x="34" y="222" width="378" height="74" rx="8" class="jc-water" />
      <line x1="62" y1="222" x2="384" y2="222" class="jc-line-warn" />
      <text x="44" y="282" class="jc-muted" font-size="9">热水</text>

      <circle cx="132" cy="214" r="10" class="jc-fill-warn" />
      <path v-if="plateWhiteBurns && !extinguished" d="M118 210 Q132 170 146 210 Q132 220 118 210 Z" class="jc-fire" :opacity="0.6 + 0.4 * Math.sin(p * 20)" />
      <text x="132" y="248" text-anchor="middle" :class="plateWhiteBurns ? 'jc-good' : 'jc-muted'" font-size="9.5">
        铜片白磷 {{ plateWhiteBurns ? '燃烧 ✓' : '不燃烧' }}
      </text>

      <circle cx="312" cy="214" r="10" class="jc-fill-bad" />
      <path v-if="plateRedBurns && !extinguished" d="M298 210 Q312 170 326 210 Q312 220 298 210 Z" class="jc-fire" :opacity="0.6 + 0.4 * Math.sin(p * 20)" />
      <text x="312" y="248" text-anchor="middle" :class="plateRedBurns ? 'jc-good' : 'jc-muted'" font-size="9.5">
        铜片红磷 {{ plateRedBurns ? '燃烧 ✓' : '不燃烧' }}
      </text>

      <circle cx="132" cy="268" r="10" class="jc-fill-warn" />
      <path v-if="waterWhiteBurns && !extinguished" d="M118 264 Q132 228 146 264 Q132 274 118 264 Z" class="jc-fire" :opacity="0.7 + 0.3 * Math.sin(p * 22)" />
      <circle v-if="feed || (playing && p > 0.65)" v-for="i in 4" :key="i" :cx="96 + i * 10" :cy="280 - ((p * 5 + i * 0.25) % 1) * 56" r="2.5" class="jc-dot-accent" />
      <text x="132" y="292" text-anchor="middle" :class="waterWhiteBurns ? 'jc-good' : 'jc-muted'" font-size="9.5">
        热水白磷 {{ waterWhiteBurns ? '通氧燃烧 ✓' : '隔绝氧气' }}
      </text>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">灭火原理：{{ wayInfo.label }}</text>
      <circle cx="546" cy="158" :r="20 + 4 * p" :class="extinguished ? 'jc-fill-good' : 'jc-fire'" />
      <path v-if="!extinguished" d="M538 156 Q546 132 554 156 Z" class="jc-fill-warn" />
      <line v-if="extinguished && way === 'remove'" x1="490" y1="158" x2="602" y2="158" class="jc-line-good" />
      <rect v-if="extinguished && way === 'isolate'" x="512" y="132" width="68" height="52" rx="8" class="jc-fill-accent" />
      <path v-if="extinguished && way === 'cool'" d="M522 134 Q546 120 570 134 M522 146 Q546 132 570 146" class="jc-line-accent" />
      <text x="546" y="206" text-anchor="middle" :class="extinguished ? 'jc-good' : 'jc-warn'" font-size="10.5">
        {{ extinguished ? '火已熄灭 ✓' : '正在燃烧' }}
      </text>
      <text x="460" y="234" class="jc-title" font-size="10">原理</text>
      <text x="460" y="252" class="jc-txt" font-size="9.5">{{ wayInfo.principle }}</text>
      <text x="460" y="280" class="jc-title" font-size="10">实例</text>
      <text x="460" y="298" class="jc-muted" font-size="9.5">{{ wayInfo.example.slice(0, 17) }}</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">燃烧的三个条件（缺一不可）</text>
      <text x="28" y="368" class="jc-txt" font-size="11">① 可燃物　② 与氧气（或空气）接触　③ 温度达到可燃物的着火点；灭火只需破坏其中任意一个条件即可。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ temp }} ℃ · O₂ {{ o2 }}% · {{ wayInfo.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>探究结论：</b><span>{{ conclusion }}。向热水中的白磷通入氧气后，白磷在热水中也能燃烧，进一步证明燃烧需要与氧气接触。</span></div>
    <div class="callout warn"><b>灭火提醒：</b>{{ wayInfo.label }}——{{ wayInfo.principle }}，例如{{ wayInfo.example }}。着火点是可燃物的固有属性，一般不能降低，灭火是「降温至着火点以下」而不是「降低着火点」。</div>
    <div class="note">燃料充分燃烧需要足够的氧气和可燃物与氧气有足够大的接触面积；煤粉比煤块燃烧更充分，炉膛鼓风可促进燃烧。燃烧放热且常伴随发光，缓慢氧化（如铁生锈、呼吸作用）放热但不发光。</div>
  </div>
</template>
