<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Fuel = 'charcoal' | 'sulfur' | 'iron' | 'candle'
const fuels: {
  key: Fuel; label: string; equation: string; air: string; oxygen: string; bottom: string
}[] = [
  {
    key: 'charcoal', label: '木炭', equation: 'C + O₂ --点燃--> CO₂',
    air: '发红、缓慢燃烧，放热',
    oxygen: '发出白光，放热，生成能使澄清石灰水变浑浊的气体',
    bottom: '反应后倒入澄清石灰水振荡，石灰水变浑浊'
  },
  {
    key: 'sulfur', label: '硫', equation: 'S + O₂ --点燃--> SO₂',
    air: '发出淡蓝色火焰，生成有刺激性气味的气体',
    oxygen: '发出明亮的蓝紫色火焰，放热，生成有刺激性气味的气体',
    bottom: '集气瓶底预先放少量水，吸收 SO₂ 防止污染空气'
  },
  {
    key: 'iron', label: '铁丝', equation: '3Fe + 2O₂ --点燃--> Fe₃O₄',
    air: '只发生红热现象，不能燃烧',
    oxygen: '剧烈燃烧、火星四射、放出大量热，生成黑色固体',
    bottom: '瓶底放少量水或铺一层细沙，防止熔融物溅落炸裂瓶底'
  },
  {
    key: 'candle', label: '蜡烛', equation: '石蜡 + O₂ --点燃--> CO₂ + H₂O',
    air: '安静燃烧，黄色火焰',
    oxygen: '燃烧更旺、发出白光，瓶内壁出现水雾，倒入石灰水变浑浊',
    bottom: '检验产物：水雾证明生成 H₂O，石灰水变浑浊证明生成 CO₂'
  }
]

const fuel = ref<Fuel>('charcoal')
const env = ref<'oxygen' | 'compare'>('oxygen')
const conc = ref(100)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6500
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const info = computed(() => fuels.find((f) => f.key === fuel.value)!)
const intensity = computed(() => Math.max(0, (conc.value - 21) / 79))
const sparks = computed(() => fuel.value === 'iron' && conc.value >= 60)
const burning = computed(() => fuel.value !== 'iron' || conc.value >= 60)
const flameH = computed(() => (burning.value ? 16 + 34 * intensity.value : 0))
const phenomenon = computed(() => (conc.value >= 90 ? info.value.oxygen : conc.value <= 30 ? info.value.air : `氧气浓度 ${conc.value}%：现象介于空气与纯氧之间，比空气中更剧烈`))

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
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
function setFuel(k: Fuel) {
  fuel.value = k
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  fuel.value = 'charcoal'
  env.value = 'oxygen'
  conc.value = 100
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
      <span class="title">氧气的性质与检验</span>
      <span class="sub">切换物质在氧气中燃烧，调节氧气浓度并对比空气中的现象</span>
    </div>

    <div class="picks">
      <button v-for="f in fuels" :key="f.key" type="button" :class="{ on: fuel === f.key }" @click="setFuel(f.key)">{{ f.label }}</button>
      <button type="button" :class="{ on: env === 'oxygen' }" @click="env = 'oxygen'">氧气中</button>
      <button type="button" :class="{ on: env === 'compare' }" @click="env = 'compare'">空气 / 氧气对比</button>
    </div>
    <div class="sliders">
      <label>
        <span>氧气浓度</span>
        <input v-model.number="conc" type="range" min="21" max="100" step="1" />
        <span class="val">{{ conc }}%</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="木炭、硫、铁丝、蜡烛在氧气中燃烧与空气现象对比交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.label }}在氧气中燃烧</text>
      <text x="630" y="42" text-anchor="end" :class="burning ? 'jc-good' : 'jc-muted'" font-size="11">
        {{ burning ? '剧烈反应' : '不能燃烧（氧气浓度不足）' }}
      </text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
      <g v-if="env === 'oxygen'">
        <path d="M156 108 L156 274 Q156 290 172 290 L272 290 Q288 290 288 274 L288 108" class="jc-glass" />
        <line x1="146" y1="108" x2="298" y2="108" class="jc-line-accent" />
        <rect x="160" :y="286 - 16 * intensity" width="124" :height="16 * intensity" class="jc-water" :opacity="fuel === 'sulfur' || fuel === 'iron' ? 0.9 : 0.3" />
        <line x1="222" y1="108" x2="222" y2="256" class="jc-line-muted" />
        <circle cx="222" cy="264" r="9" :class="fuel === 'iron' ? 'jc-line-muted' : 'jc-fill-warn'" />
        <path
          v-if="burning"
          :d="`M${222 - flameH * 0.45} 258 Q222 ${254 - flameH * 1.5} ${222 + flameH * 0.45} 258 Q222 ${264 + flameH * 0.15} ${222 - flameH * 0.45} 258 Z`"
          :class="fuel === 'sulfur' ? 'jc-purple' : 'jc-fire'"
          :opacity="0.55 + 0.45 * Math.sin(p * 20)"
        />
        <circle v-if="sparks" v-for="i in 8" :key="i" :cx="222 + Math.cos(i * 0.9 + p * 8) * (14 + (i % 3) * 12)" :cy="252 - ((p * 4 + i * 0.13) % 1) * 90" r="2.2" class="jc-dot-warn" />
        <circle v-if="burning" v-for="i in 5" :key="'g' + i" :cx="182 + i * 20" :cy="232 - ((p * 3 + i * 0.2) % 1) * 100" r="2.5" class="jc-fill-accent" />
        <text x="222" y="318" text-anchor="middle" class="jc-muted" font-size="10">
          {{ info.bottom }}
        </text>
      </g>
      <g v-else>
        <rect x="30" y="112" width="168" height="164" rx="10" class="jc-panel" />
        <text x="114" y="136" text-anchor="middle" class="jc-title" font-size="11">空气中（O₂ 约 21%）</text>
        <path d="M76 148 L76 258 Q76 268 88 268 L140 268 Q152 268 152 258 L152 148" class="jc-glass" />
        <circle cx="114" cy="252" r="8" class="jc-fill-warn" />
        <path d="M104 248 Q114 224 124 248 Z" class="jc-fire" :opacity="fuel === 'iron' ? 0 : 0.6" />
        <text x="114" y="294" text-anchor="middle" class="jc-muted" font-size="9.5">{{ fuel === 'iron' ? '铁丝仅红热，不燃烧' : '燃烧较缓慢' }}</text>
        <text x="232" y="200" text-anchor="middle" class="jc-accent" font-size="20">→</text>
        <rect x="248" y="112" width="168" height="164" rx="10" class="jc-panel-alt" />
        <text x="332" y="136" text-anchor="middle" class="jc-title" font-size="11">氧气中（当前 {{ conc }}%）</text>
        <path d="M294 148 L294 258 Q294 268 306 268 L358 268 Q370 268 370 258 L370 148" class="jc-glass" />
        <circle cx="332" cy="252" r="8" class="jc-fill-warn" />
        <path v-if="burning" d="M318 248 Q332 210 346 248 Z" class="jc-fire" :opacity="0.7 + 0.3 * intensity" />
        <text x="332" y="294" text-anchor="middle" class="jc-good" font-size="9.5">{{ burning ? '燃烧更剧烈' : '仍不能燃烧' }}</text>
      </g>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">现象与方程式</text>
      <text x="460" y="122" class="jc-title" font-size="10.5">化学方程式</text>
      <text x="460" y="142" class="jc-txt" font-size="10">{{ info.equation }}</text>
      <text x="460" y="174" class="jc-title" font-size="10.5">主要现象</text>
      <text x="460" y="194" class="jc-txt" font-size="9.8">{{ phenomenon.slice(0, 16) }}</text>
      <text x="460" y="210" class="jc-txt" font-size="9.8">{{ phenomenon.slice(16, 32) }}</text>
      <text x="460" y="226" class="jc-txt" font-size="9.8">{{ phenomenon.slice(32, 48) }}</text>
      <text x="460" y="258" class="jc-warn" font-size="10.5">注意</text>
      <text x="460" y="278" class="jc-muted" font-size="9.8">{{ info.bottom.slice(0, 16) }}</text>
      <text x="460" y="294" class="jc-muted" font-size="9.8">{{ info.bottom.slice(16, 32) }}</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">氧气的检验</text>
      <text x="28" y="368" class="jc-txt" font-size="11">将带火星的木条伸入集气瓶内，若木条复燃，则证明是氧气；氧气具有助燃性，本身不可燃。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · 氧气 {{ conc }}% · {{ burning ? '燃烧' : '不燃烧' }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>现象：</b><span>{{ phenomenon }}。{{ info.bottom }}。</span></div>
    <div class="note">氧气的化学性质比较活泼，具有氧化性（助燃性），与木炭、硫、铁丝、蜡烛等物质反应时，氧气浓度越大反应越剧烈。物质在氧气中燃烧比在空气中更剧烈，说明反应物浓度会影响化学反应速率。</div>
  </div>
</template>
