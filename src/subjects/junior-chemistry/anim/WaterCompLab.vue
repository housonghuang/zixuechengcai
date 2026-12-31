<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Test = 'h2' | 'o2'
const test = ref<Test>('h2')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 8000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const h2Volume = computed(() => Math.round(2 * p.value * 20))
const o2Volume = computed(() => Math.round(1 * p.value * 20))
const h2Height = computed(() => 8 + 96 * p.value)
const o2Height = computed(() => 4 + 48 * p.value)
const testInfo = computed(() =>
  test.value === 'h2'
    ? { label: '检验 H₂', method: '点燃气体，用干冷烧杯罩在火焰上方', phenomenon: '安静燃烧，产生淡蓝色火焰，烧杯内壁出现水雾；不纯时有爆鸣声' }
    : { label: '检验 O₂', method: '将带火星的木条伸入集气瓶内', phenomenon: '带火星的木条复燃，说明氧气具有助燃性' }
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
function reset() {
  playing.value = false
  stopRaf()
  test.value = 'h2'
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
      <span class="title">水的组成：电解水实验与气体检验</span>
      <span class="sub">调节通电时间观察正氧负氢与 2:1 体积比，切换 H₂ 与 O₂ 检验</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: test === 'h2' }" @click="test = 'h2'">检验 H₂</button>
      <button type="button" :class="{ on: test === 'o2' }" @click="test = 'o2'">检验 O₂</button>
    </div>
    <div class="sliders">
      <label>
        <span>通电时间（相对进程）</span>
        <input v-model.number="progress" type="range" min="0" max="100" step="1" />
        <span class="val">{{ Math.round(progress) }}%</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="电解水装置正氧负氢体积比二比一及氢气氧气检验交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">电解水实验 · 2H₂O --通电--> 2H₂↑ + O₂↑</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">V(H₂) : V(O₂) = 2 : 1</text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
      <rect x="40" y="232" width="366" height="46" rx="6" class="jc-water" />
      <text x="50" y="260" class="jc-muted" font-size="9.5">水电解器（水中加少量硫酸钠以增强导电性）</text>

      <path d="M104 108 L104 244 M168 108 L168 244" class="jc-glass" />
      <path d="M104 108 Q136 96 168 108" class="jc-line-accent" />
      <path d="M104 244 L168 244" class="jc-line" />
      <rect x="108" :y="240 - h2Height" width="56" :height="h2Height" class="jc-oxygen" />
      <text x="136" y="100" text-anchor="middle" class="jc-accent" font-size="11" font-weight="700">阴极（−）</text>
      <text x="136" :y="228 - h2Height" text-anchor="middle" class="jc-title" font-size="11">H₂ {{ h2Volume }} mL</text>

      <path d="M274 108 L274 244 M338 108 L338 244" class="jc-glass" />
      <path d="M274 108 Q306 96 338 108" class="jc-line-accent" />
      <path d="M274 244 L338 244" class="jc-line" />
      <rect x="278" :y="240 - o2Height" width="56" :height="o2Height" class="jc-oxygen" />
      <text x="306" y="100" text-anchor="middle" class="jc-warn" font-size="11" font-weight="700">阳极（+）</text>
      <text x="306" :y="228 - o2Height" text-anchor="middle" class="jc-title" font-size="11">O₂ {{ o2Volume }} mL</text>

      <rect x="128" y="252" width="16" height="14" rx="2" class="jc-fill-accent" />
      <rect x="298" y="252" width="16" height="14" rx="2" class="jc-fill-warn" />
      <circle v-for="i in 5" :key="i" :cx="136" :cy="238 - ((p * 5 + i * 0.2) % 1) * h2Height" r="2" class="jc-dot-accent" />
      <circle v-for="i in 3" :key="'o' + i" :cx="306" :cy="238 - ((p * 4 + i * 0.3) % 1) * o2Height" r="2" class="jc-dot-warn" />
      <text x="222" y="300" text-anchor="middle" class="jc-title" font-size="11">「正氧负氢，氢二氧一」</text>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">{{ testInfo.label }}</text>
      <text x="460" y="126" class="jc-title" font-size="10.5">操作方法</text>
      <text x="460" y="146" class="jc-txt" font-size="9.8">{{ testInfo.method.slice(0, 16) }}</text>
      <text x="460" y="162" class="jc-txt" font-size="9.8">{{ testInfo.method.slice(16, 32) }}</text>

      <g v-if="test === 'h2'">
        <path d="M488 218 Q504 182 520 218 Q504 228 488 218 Z" class="jc-fire" :opacity="0.5 + 0.5 * p" />
        <path d="M476 226 L532 226 L526 250 L482 250 Z" class="jc-glass" />
        <circle v-for="i in 3" :key="i" :cx="494 + i * 12" :cy="240 - 6 * ((p * 3 + i * 0.3) % 1)" r="2" class="jc-fill-accent" />
      </g>
      <g v-else>
        <line x1="484" y1="222" x2="536" y2="196" class="jc-line-warn" />
        <path d="M530 190 Q540 184 544 196 Q538 204 530 190 Z" class="jc-fire" :opacity="0.4 + 0.6 * p" />
        <text x="510" y="248" text-anchor="middle" class="jc-warn" font-size="9.5">木条复燃</text>
      </g>

      <text x="460" y="274" class="jc-title" font-size="10.5">现象</text>
      <text x="460" y="292" class="jc-good" font-size="9.5">{{ testInfo.phenomenon.slice(0, 16) }}</text>
      <text x="460" y="306" class="jc-good" font-size="9.5">{{ testInfo.phenomenon.slice(16, 32) }}</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">实验结论</text>
      <text x="28" y="368" class="jc-txt" font-size="11">水由氢元素和氧元素组成；化学反应前后元素种类不变。化学方程式：2H₂O --通电--> 2H₂↑ + O₂↑。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">通电 {{ Math.round(progress) }}% · H₂ {{ h2Volume }} mL · O₂ {{ o2Volume }} mL · {{ testInfo.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>检验现象：</b><span>{{ testInfo.label }}——{{ testInfo.phenomenon }}。</span></div>
    <div class="note">电解水时负极产生氢气、正极产生氧气，体积比约为 2:1（分子个数比 2:1），质量比为 1:8。为增强水的导电性常加入少量硫酸钠或氢氧化钠；点燃氢气前必须检验纯度，防止爆炸。</div>
  </div>
</template>
