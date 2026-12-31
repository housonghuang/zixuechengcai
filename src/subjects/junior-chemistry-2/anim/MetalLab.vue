<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Kind = 'pure' | 'alloy'
interface Mat {
  id: string
  name: string
  kind: Kind
  hardness: number
  melt: string
  carbon: string
  use: string
  feature: string
}
const mats: Mat[] = [
  { id: 'iron', name: '纯铁', kind: 'pure', hardness: 4, melt: '1535', carbon: '—', use: '铁锅、铁钉、铁制品', feature: '银白色、有磁性、易生锈' },
  { id: 'copper', name: '纯铜', kind: 'pure', hardness: 3, melt: '1083', carbon: '—', use: '导线、电线、铜锅', feature: '紫红色、导电导热性好' },
  { id: 'aluminum', name: '纯铝', kind: 'pure', hardness: 2.5, melt: '660', carbon: '—', use: '铝箔、饮料罐、导线', feature: '银白色、密度小、抗腐蚀' },
  { id: 'tungsten', name: '钨', kind: 'pure', hardness: 7.5, melt: '3410', carbon: '—', use: '灯丝、电极', feature: '熔点最高的金属' },
  { id: 'castiron', name: '生铁', kind: 'alloy', hardness: 7.5, melt: '约1200', carbon: '2%~4.3%', use: '铁锅、暖气片、机床底座', feature: '硬而脆、不能锻压' },
  { id: 'steel', name: '钢', kind: 'alloy', hardness: 6.5, melt: '约1450', carbon: '0.03%~2%', use: '炊具、刀具、钢轨、桥梁', feature: '硬而韧、有弹性、可锻压' },
  { id: 'brass', name: '黄铜', kind: 'alloy', hardness: 5.5, melt: '约900', carbon: '—（铜锌合金）', use: '齿轮、仪表、水龙头', feature: '比纯铜硬、耐腐蚀' },
  { id: 'duralumin', name: '硬铝', kind: 'alloy', hardness: 6, melt: '约600', carbon: '—（铝铜镁合金）', use: '飞机、火箭、门窗', feature: '密度小、强度高、抗腐蚀' }
]
const pressBars = [
  { name: '纯铁', hardness: 4, carbon: '含碳量极低' },
  { name: '钢', hardness: 6.5, carbon: '含碳 0.03%~2%' },
  { name: '生铁', hardness: 7.5, carbon: '含碳 2%~4.3%' }
]

const material = ref('iron')
const carbon = ref(0.4)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6400
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const classification = computed(() => (carbon.value >= 2 ? '生铁' : '钢'))
const shownId = computed(() => {
  if (material.value === 'castiron' || material.value === 'steel') {
    return classification.value === '生铁' ? 'castiron' : 'steel'
  }
  return material.value
})
const cur = computed(() => mats.find((m) => m.id === shownId.value)!)
const columns = computed(() =>
  pressBars.map((b, i) => {
    const depth = (1 + 7 * (1 - b.hardness / 10)) * p.value
    return {
      ...b,
      cx: 84 + i * 139,
      depth,
      rx: 16 + depth * 2.6,
      ry: 3 + depth * 1.2,
      ballY: 200 + depth
    }
  })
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
  material.value = 'iron'
  carbon.value = 0.4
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
      <span class="title">金属材料：纯金属与合金的性能对比</span>
      <span class="sub">点选纯金属或合金查看硬度、熔点与用途，拖动含碳量滑块判断生铁与钢</span>
    </div>

    <div class="picks">
      <button v-for="m in mats" :key="m.id" type="button" :class="{ on: shownId === m.id }" @click="material = m.id">{{ m.name }}</button>
    </div>
    <div class="sliders">
      <label>
        <span>铁碳合金含碳量 / %</span>
        <input v-model.number="carbon" type="range" min="0.03" max="4.3" step="0.01" />
        <span class="val">{{ carbon.toFixed(2) }}% → {{ classification }}</span>
      </label>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="纯金属与合金硬度、熔点、用途对比及含碳量分类的交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">金属材料：性能与合金（{{ cur.name }} · {{ cur.kind === 'pure' ? '纯金属' : '合金' }}）</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">{{ playing ? '压痕对比进行中' : '点击材料切换' }}</text>

      <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="10.5">压痕法比较硬度：钢球压入越浅，材料硬度越大</text>

      <g v-for="c in columns" :key="c.name">
        <text :x="c.cx" y="114" text-anchor="middle" class="jc-title" font-size="11" font-weight="700">{{ c.name }}</text>
        <rect :x="c.cx - 46" y="200" width="92" height="40" rx="5" class="jc-fill-accent" />
        <ellipse :cx="c.cx" cy="201" :rx="c.rx" :ry="c.ry" class="jc-fill-bad" />
        <circle :cx="c.cx" :cy="c.ballY" r="9" class="jc-fill-warn" />
        <line :x1="c.cx" y1="120" :x2="c.cx" :y2="c.ballY - 10" class="jc-line-muted" />
        <text :x="c.cx" y="262" text-anchor="middle" class="jc-txt" font-size="9.5">{{ c.carbon }}</text>
        <text :x="c.cx" y="280" text-anchor="middle" class="jc-accent" font-size="10">硬度相对值 {{ c.hardness }}</text>
        <text :x="c.cx" y="298" text-anchor="middle" class="jc-muted" font-size="9">压痕深 {{ c.depth.toFixed(1) }}</text>
      </g>

      <text x="28" y="312" class="jc-muted" font-size="9.5">合金的硬度一般比组成它的纯金属大；熔点一般比组成它的纯金属低。</text>

      <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">{{ cur.name }} · {{ cur.kind === 'pure' ? '纯金属' : '合金' }}</text>
      <text x="460" y="118" class="jc-title" font-size="10.5">硬度（以纯铁为参照）</text>
      <text x="460" y="138" class="jc-warn" font-size="13" font-weight="700">{{ cur.hardness }} / 10</text>
      <text x="460" y="164" class="jc-title" font-size="10.5">熔点</text>
      <text x="460" y="184" class="jc-txt" font-size="11">{{ cur.melt }} ℃</text>
      <text x="460" y="210" class="jc-title" font-size="10.5">主要用途</text>
      <text x="460" y="230" class="jc-txt" font-size="10">{{ cur.use }}</text>
      <text x="460" y="256" class="jc-title" font-size="10.5">特性</text>
      <text x="460" y="276" class="jc-txt" font-size="10">{{ cur.feature }}</text>
      <text x="460" y="304" class="jc-muted" font-size="9.5">含碳量 {{ cur.carbon }}</text>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">含碳量 {{ carbon.toFixed(2) }}% → {{ classification }}（0.03%~2% 为钢，2%~4.3% 为生铁）</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">合金：在纯金属中加热熔合某些金属或非金属，制得的具有金属特征的混合物。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ cur.name }} · {{ cur.kind === 'pure' ? '纯金属' : '合金' }} · 硬度 {{ cur.hardness }} · 熔点 {{ cur.melt }} ℃ · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row">
      <b>材料判读：</b>
      <span>{{ cur.name }}属于{{ cur.kind === 'pure' ? '纯金属' : '合金' }}，{{ cur.feature }}；硬度相对值 {{ cur.hardness }}，熔点 {{ cur.melt }} ℃，常用于{{ cur.use }}。</span>
    </div>
    <div class="callout">
      <b>含碳量与铁合金：</b>生铁含碳 2%~4.3%，硬而脆；钢含碳 0.03%~2%，硬而韧、有弹性。当前含碳量 {{ carbon.toFixed(2) }}%，对应{{ classification }}。
    </div>
    <div class="note">
      合金是混合物，各成分保持原有化学性质；合金的硬度一般比组成它的纯金属大，熔点一般比组成它的纯金属低，抗腐蚀性能更好。因此日常生活、农业、国防和航天领域大量使用合金，如硬铝用于飞机制造，不锈钢用于医疗器械，黄铜用于制造齿轮和仪表。
    </div>
  </div>
</template>
