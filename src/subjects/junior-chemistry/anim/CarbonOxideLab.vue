<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Demo = 'property' | 'reduce' | 'identify'
const routes = [
  { id: 0, from: 'C', to: 'CO', path: 'M138 142 Q212 76 282 106', eq: '2C + O₂ --点燃(氧气不足)--> 2CO', cond: '氧气不足、点燃', label: 'C → CO' },
  { id: 1, from: 'C', to: 'CO₂', path: 'M138 148 Q216 228 282 244', eq: 'C + O₂ --点燃(氧气充足)--> CO₂', cond: '氧气充足、点燃', label: 'C → CO₂' },
  { id: 2, from: 'CO', to: 'CO₂', path: 'M342 106 L388 242', eq: '2CO + O₂ --点燃--> 2CO₂', cond: '点燃（或灼热 CuO）', label: 'CO → CO₂' },
  { id: 3, from: 'CO₂', to: 'CO', path: 'M332 244 L278 112', eq: 'CO₂ + C --高温--> 2CO', cond: '高温', label: 'CO₂ → CO' },
  { id: 4, from: 'CO₂', to: 'CaCO₃', path: 'M358 250 Q440 264 482 202', eq: 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O', cond: '通入澄清石灰水', label: 'CO₂ → CaCO₃' },
  { id: 5, from: 'CaCO₃', to: 'CO₂', path: 'M492 162 Q420 102 360 226', eq: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑', cond: '稀盐酸（或高温煅烧）', label: 'CaCO₃ → CO₂' }
]
const demos: { key: Demo; label: string; title: string; lines: string[] }[] = [
  { key: 'property', label: 'CO₂ 性质', title: '二氧化碳的性质', lines: ['密度比空气大，能溶于水，不能燃烧也不支持燃烧', 'CO₂ + H₂O → H₂CO₃（碳酸使紫色石蕊变红）', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O（检验 CO₂）', 'CO₂ + C --高温--> 2CO（氧化性）'] },
  { key: 'reduce', label: 'CO 还原 CuO', title: '一氧化碳还原氧化铜', lines: ['CO + CuO --加热--> Cu + CO₂', '现象：黑色粉末逐渐变红，生成气体使石灰水变浑浊', '先通 CO 后加热（防爆炸），停热后继续通 CO 至冷却', '尾气必须点燃或收集处理，防止 CO 中毒'] },
  { key: 'identify', label: '鉴别除杂', title: 'CO 与 CO₂ 的鉴别与除杂', lines: ['鉴别：分别通入澄清石灰水，变浑浊的是 CO₂', '除去 CO₂ 中的 CO：通过灼热 CuO，不可点燃', '除去 CO 中的 CO₂：通过 NaOH 溶液', 'CO₂ + 2NaOH → Na₂CO₃ + H₂O'] }
]
const nodes = [
  { name: 'C', x: 112, y: 145, r: 30 },
  { name: 'CO', x: 312, y: 106, r: 30 },
  { name: 'CO₂', x: 312, y: 248, r: 30 },
  { name: 'CaCO₃', x: 518, y: 180, r: 36 }
]

const selected = ref(0)
const demo = ref<Demo>('property')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 9600
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const litIdx = computed(() => Math.min(5, Math.floor(p.value * 6)))
const cur = computed(() => routes[selected.value])
const demoInfo = computed(() => demos.find((d) => d.key === demo.value)!)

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
function setDemo(d: Demo) {
  demo.value = d
}
function reset() {
  playing.value = false
  stopRaf()
  selected.value = 0
  demo.value = 'property'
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
      <span class="title">碳三角：C、CO、CO₂ 与碳酸盐的转化</span>
      <span class="sub">点击六条转化路线查看试剂、条件与方程式，播放依次点亮并切换实验演示</span>
    </div>

    <div class="picks">
      <button v-for="r in routes" :key="r.id" type="button" :class="{ on: selected === r.id }" @click="selected = r.id">{{ r.label }}</button>
    </div>
    <div class="picks">
      <button v-for="d in demos" :key="d.key" type="button" :class="{ on: demo === d.key }" @click="setDemo(d.key)">{{ d.label }}</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="碳、一氧化碳、二氧化碳与碳酸钙六条转化路线及性质实验交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9-bg)" />
      <defs>
        <marker id="jc9-ct-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" class="jc-arrow" />
        </marker>
        <marker id="jc9-ct-arrow-on" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" class="jc-arrow-good" />
        </marker>
      </defs>
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">碳及其化合物转化网络（点击路径查看）</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">{{ playing ? `依次点亮第 ${litIdx + 1} / 6 条` : `已选：${cur.label}` }}</text>

      <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="10.5">碳三角与碳酸盐转化（箭头表示可转化）</text>

      <g v-for="r in routes" :key="r.id" class="jc-click" @click="selected = r.id">
        <path
          :d="r.path"
          :class="selected === r.id || (playing && litIdx === r.id) ? 'jc-line-good' : 'jc-line-accent'"
          :opacity="selected === r.id || (playing && litIdx === r.id) ? 1 : 0.45"
          :marker-end="selected === r.id || (playing && litIdx === r.id) ? 'url(#jc9-ct-arrow-on)' : 'url(#jc9-ct-arrow)'"
        />
      </g>

      <g v-for="n in nodes" :key="n.name">
        <circle :cx="n.x" :cy="n.y" :r="n.r" :class="cur.from === n.name || cur.to === n.name ? 'jc-fill-warn' : 'jc-fill-accent'" />
        <text :x="n.x" :y="n.y + 5" text-anchor="middle" class="jc-title" font-size="14" font-weight="700">{{ n.name }}</text>
      </g>

      <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">所选路线：{{ cur.label }}</text>
      <text x="460" y="122" class="jc-title" font-size="10.5">试剂与条件</text>
      <text x="460" y="142" class="jc-txt" font-size="10">{{ cur.cond }}</text>
      <text x="460" y="176" class="jc-title" font-size="10.5">化学方程式</text>
      <text x="460" y="196" class="jc-warn" font-size="9.8">{{ cur.eq.slice(0, 18) }}</text>
      <text x="460" y="212" class="jc-warn" font-size="9.8">{{ cur.eq.slice(18, 40) }}</text>
      <rect x="458" y="232" width="176" height="70" rx="8" class="jc-callout" />
      <text x="468" y="252" class="jc-accent" font-size="10.5">{{ demoInfo.title }}</text>
      <text x="468" y="270" class="jc-muted" font-size="9">{{ demoInfo.lines[0].slice(0, 18) }}</text>
      <text x="468" y="286" class="jc-muted" font-size="9">{{ demoInfo.lines[1].slice(0, 18) }}</text>

      <rect x="14" y="328" width="632" height="58" rx="10" class="jc-panel-alt" />
      <text x="28" y="348" class="jc-accent" font-size="10.5">{{ demoInfo.title }}</text>
      <text x="28" y="366" class="jc-txt" font-size="10.5">{{ demoInfo.lines[0] }}</text>
      <text x="28" y="381" class="jc-muted" font-size="9.5">{{ demoInfo.lines[1] }}；{{ demoInfo.lines[2] }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ cur.label }} · {{ cur.eq }} · {{ demoInfo.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>路线方程式：</b><span>{{ cur.label }}：{{ cur.eq }}（条件：{{ cur.cond }}）。</span></div>
    <div class="callout"><b>{{ demoInfo.title }}：</b>{{ demoInfo.lines.join('；') }}。</div>
    <div class="note">碳元素化合价变化：C（0）→ CO（+2）→ CO₂（+4）；CO₂ 与 CaCO₃ 中碳均为 +4 价，非氧化还原转化。CO 有毒，易与血红蛋白结合，尾气必须处理；CO₂ 无毒但不能供给呼吸。</div>
  </div>
</template>
