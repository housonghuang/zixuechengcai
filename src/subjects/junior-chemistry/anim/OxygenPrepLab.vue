<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Scheme = 'kmno4' | 'kclo3' | 'h2o2'
type Collect = 'water' | 'air'
const schemes: { key: Scheme; label: string; eq: string; apparatus: string; catalyst: string }[] = [
  { key: 'kmno4', label: 'KMnO₄ 加热', eq: '2KMnO₄ --加热--> K₂MnO₄ + MnO₂ + O₂↑', apparatus: '固体加热型', catalyst: '不需催化剂；试管口放一团棉花防粉末进入导管' },
  { key: 'kclo3', label: 'KClO₃ + MnO₂', eq: '2KClO₃ --MnO₂,加热--> 2KCl + 3O₂↑', apparatus: '固体加热型', catalyst: 'MnO₂ 作催化剂，加快反应速率' },
  { key: 'h2o2', label: 'H₂O₂ + MnO₂', eq: '2H₂O₂ --MnO₂--> 2H₂O + O₂↑', apparatus: '固液不加热型', catalyst: 'MnO₂ 作催化剂；可通过分液漏斗控制滴加速度' }
]
const steps = ['查', '装', '定', '点', '收', '离', '熄']
const stepText = [
  '查：检查装置气密性', '装：装入药品', '定：固定装置', '点：点燃酒精灯（或滴加液体）',
  '收：待气泡连续均匀冒出后收集', '离：将导管移出水面', '熄：熄灭酒精灯'
]

const scheme = ref<Scheme>('h2o2')
const collect = ref<Collect>('water')
const h2o2 = ref(6)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 9800
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const stepIdx = computed(() => Math.min(6, Math.floor(p.value * 7)))
const info = computed(() => schemes.find((s) => s.key === scheme.value)!)
const bubbleRate = computed(() => (scheme.value === 'h2o2' ? h2o2.value / 10 : 1))
const bubbleOffset = computed(() => (p.value * 12 * bubbleRate.value) % 1)
const bubbles = computed(() =>
  Array.from({ length: 6 }, (_, i) => ({
    x: 502 + (i % 3) * 18,
    y: 278 - ((p.value * 3 * bubbleRate.value + i * 0.17) % 1) * 110,
    r: 2.5 + (i % 2)
  }))
)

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
function setScheme(s: Scheme) {
  scheme.value = s
  progress.value = 0
}
function setCollect(c: Collect) {
  collect.value = c
}
function reset() {
  playing.value = false
  stopRaf()
  scheme.value = 'h2o2'
  collect.value = 'water'
  h2o2.value = 6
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
      <span class="title">实验室制取氧气：装置、步骤与催化剂</span>
      <span class="sub">切换制取方案与收集方法，播放「查装定点收离熄」七步并观察气泡速率</span>
    </div>

    <div class="picks">
      <button v-for="s in schemes" :key="s.key" type="button" :class="{ on: scheme === s.key }" @click="setScheme(s.key)">{{ s.label }}</button>
      <button type="button" :class="{ on: collect === 'water' }" @click="setCollect('water')">排水法</button>
      <button type="button" :class="{ on: collect === 'air' }" @click="setCollect('air')">向上排空气法</button>
    </div>
    <div class="sliders">
      <label>
        <span>H₂O₂ 浓度（影响气泡速率）</span>
        <input v-model.number="h2o2" type="range" min="3" max="30" step="1" />
        <span class="val">{{ h2o2 }}%</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="高锰酸钾、氯酸钾与过氧化氢制取氧气装置及查装定点收离熄七步动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.label }} · {{ info.apparatus }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">步骤：{{ stepText[stepIdx] }}</text>

      <rect x="14" y="70" width="418" height="228" rx="12" class="jc-stage" />

      <g v-if="scheme !== 'h2o2'">
        <path d="M88 132 L88 250 Q88 266 104 266 L192 266 Q208 266 208 250 L208 132" class="jc-glass" />
        <line x1="78" y1="132" x2="218" y2="132" class="jc-line-accent" />
        <rect x="92" y="236" width="112" height="26" rx="3" class="jc-fill-warn" />
        <rect v-if="scheme === 'kmno4'" x="96" y="120" width="16" height="12" rx="3" class="jc-fill-bad" />
        <text x="148" y="118" text-anchor="middle" class="jc-muted" font-size="9">{{ scheme === 'kmno4' ? '试管口放棉花' : 'KClO₃ + MnO₂' }}</text>
        <path d="M208 132 Q250 132 268 162 L268 254" class="jc-line-accent" />
        <rect x="122" y="276" width="52" height="14" rx="4" class="jc-fill-warn" />
        <path d="M140 276 Q148 250 156 276 Z" class="jc-fire" :opacity="p > 0.35 ? 0.9 : 0.25" />
        <text x="148" y="310" text-anchor="middle" class="jc-warn" font-size="9.5">酒精灯外焰加热</text>
      </g>
      <g v-else>
        <path d="M96 124 L96 248 Q96 266 114 266 L200 266 Q218 266 218 248 L218 124" class="jc-glass" />
        <line x1="86" y1="124" x2="228" y2="124" class="jc-line-accent" />
        <path d="M138 96 L138 148 M128 148 L148 148" class="jc-line-accent" />
        <rect x="126" y="84" width="24" height="14" rx="3" class="jc-fill-accent" />
        <text x="156" y="94" class="jc-muted" font-size="9">分液漏斗（H₂O₂ {{ h2o2 }}%）</text>
        <rect x="100" y="238" width="114" height="24" rx="3" class="jc-water" />
        <text x="150" y="228" text-anchor="middle" class="jc-warn" font-size="9">MnO₂ 催化剂</text>
        <circle v-for="i in 5" :key="i" :cx="112 + i * 22" :cy="234 - ((p * 3 * bubbleRate + i * 0.2) % 1) * 74" r="2.6" class="jc-fill-accent" />
        <path d="M218 132 Q262 132 268 162 L268 254" class="jc-line-accent" />
      </g>

      <g v-if="collect === 'water'">
        <rect x="272" y="238" width="148" height="44" rx="6" class="jc-water" />
        <path d="M460 154 L460 274 Q460 286 474 286 L522 286 Q536 286 536 274 L536 154" class="jc-glass" />
        <line x1="450" y1="154" x2="546" y2="154" class="jc-line-accent" />
        <path d="M268 254 L466 254 L466 276" class="jc-line-accent" />
        <rect x="464" :y="282 - 44 * p" width="68" :height="44 * p" class="jc-oxygen" />
        <circle v-for="(b, i) in bubbles" :key="i" :cx="b.x - 20" :cy="b.y" :r="b.r" class="jc-fill-accent" :opacity="0.4 + 0.6 * bubbleOffset" />
        <text x="498" y="302" text-anchor="middle" class="jc-muted" font-size="9.5">排水法：气体较纯</text>
      </g>
      <g v-else>
        <path d="M268 254 L412 254 L412 206" class="jc-line-accent" />
        <path d="M400 118 L400 266 Q400 280 414 280 L470 280 Q484 280 484 266 L484 118" class="jc-glass" />
        <line x1="390" y1="118" x2="494" y2="118" class="jc-line-accent" />
        <rect x="404" y="144" width="76" height="132" class="jc-oxygen" :opacity="0.2 + 0.5 * p" />
        <text x="442" y="302" text-anchor="middle" class="jc-muted" font-size="9.5">向上排空气法：较干燥</text>
        <text x="442" y="140" text-anchor="middle" class="jc-accent" font-size="9">验满：带火星木条放瓶口</text>
      </g>

      <rect x="446" y="70" width="200" height="228" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">原理与催化剂</text>
      <text x="460" y="122" class="jc-title" font-size="10">化学方程式</text>
      <text x="460" y="142" class="jc-txt" font-size="9.5">{{ info.eq.slice(0, 20) }}</text>
      <text x="460" y="158" class="jc-txt" font-size="9.5">{{ info.eq.slice(20, 42) }}</text>
      <text x="460" y="188" class="jc-title" font-size="10">装置与催化</text>
      <text x="460" y="206" class="jc-muted" font-size="9.5">{{ info.apparatus }}</text>
      <text x="460" y="222" class="jc-muted" font-size="9.5">{{ info.catalyst.slice(0, 16) }}</text>
      <text x="460" y="238" class="jc-muted" font-size="9.5">{{ info.catalyst.slice(16, 32) }}</text>
      <text x="460" y="268" class="jc-warn" font-size="10">气泡速率</text>
      <text x="460" y="286" :class="scheme === 'h2o2' ? 'jc-accent' : 'jc-muted'" font-size="10">
        {{ scheme === 'h2o2' ? `H₂O₂ ${h2o2}% · 相对速率 ${bubbleRate.toFixed(1)}×` : '由加热温度决定' }}
      </text>

      <rect x="14" y="310" width="632" height="76" rx="12" class="jc-panel-alt" />
      <text x="28" y="332" class="jc-accent" font-size="10.5">实验七步口诀（点击步骤可定位）</text>
      <g v-for="(s, i) in steps" :key="s" class="jc-click" @click="progress = Math.min(99, (i / 7) * 100 + 4)">
        <rect :x="28 + i * 86" y="342" width="78" height="34" rx="8" :class="stepIdx === i ? 'jc-chip on' : 'jc-chip'" />
        <text :x="67 + i * 86" y="363" text-anchor="middle" :class="stepIdx === i ? 'jc-accent' : 'jc-txt'" font-size="12" font-weight="700">{{ s }}</text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · {{ stepText[stepIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>催化剂：</b><span>MnO₂ 能改变反应速率，而本身的质量和化学性质在反应前后都不改变；「离、熄」顺序不可颠倒，否则水槽中的水会倒吸造成试管炸裂。</span></div>
    <div class="callout warn"><b>收集提示：</b>氧气不易溶于水，可用排水法收集较纯净的氧气；氧气密度比空气略大，也可用向上排空气法收集较干燥的氧气。待气泡连续均匀冒出后再开始收集，以排尽装置内空气。</div>
  </div>
</template>
