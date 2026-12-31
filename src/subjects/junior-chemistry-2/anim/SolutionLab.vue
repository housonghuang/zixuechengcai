<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Kind = 'dissolve' | 'emulsion'
interface Solute {
  id: string
  name: string
  formula: string
  kind: Kind
  thermal: 'rise' | 'drop' | 'none'
  target: number
  effect: string
  phenomenon: string
  key: string
  tip: string
}
const solutes: Solute[] = [
  { id: 'nacl', name: '氯化钠', formula: 'NaCl', kind: 'dissolve', thermal: 'none', target: 20, effect: '温度基本不变', phenomenon: '白色晶体逐渐溶解，得到无色透明的氯化钠溶液', key: 'NaCl 以 Na⁺、Cl⁻ 分散到水中', tip: '食盐溶于水，溶液均一、稳定' },
  { id: 'naoh', name: '氢氧化钠', formula: 'NaOH', kind: 'dissolve', thermal: 'rise', target: 35, effect: '溶解时放热，温度明显升高', phenomenon: '白色固体迅速溶解，溶液温度升高，放出大量热', key: 'NaOH 溶解时放出热量', tip: '称量 NaOH 要放在玻璃器皿中，不能放纸上' },
  { id: 'nh4no3', name: '硝酸铵', formula: 'NH₄NO₃', kind: 'dissolve', thermal: 'drop', target: 11, effect: '溶解时吸热，温度明显降低', phenomenon: '白色晶体溶解，溶液温度明显降低，可作制冷剂', key: 'NH₄NO₃ 溶解时吸收热量', tip: '硝酸铵溶解吸热，可用于制作冷敷袋' },
  { id: 'sugar', name: '蔗糖', formula: 'C₁₂H₂₂O₁₁', kind: 'dissolve', thermal: 'none', target: 20, effect: '温度变化不明显', phenomenon: '白色晶体逐渐溶解，得到无色透明、有甜味的蔗糖溶液', key: '蔗糖以分子形式分散到水中', tip: '溶解过程包括扩散与吸收两个过程' },
  { id: 'oil', name: '植物油+洗涤剂', formula: '乳化', kind: 'emulsion', thermal: 'none', target: 20, effect: '乳化过程温度基本不变', phenomenon: '植物油与水振荡后分层；加洗涤剂后油被分散成细小液滴，不分层', key: '洗涤剂起乳化作用，不是溶解', tip: '乳浊液不均一、不稳定，静置后会分层' }
]

const soluteId = ref('nacl')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6000
let raf = 0
let last = 0

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
const p = computed(() => progress.value / 100)
const cur = computed(() => solutes.find((s) => s.id === soluteId.value)!)
const temp = computed(() => 20 + (cur.value.target - 20) * p.value)
const mercury = computed(() => Math.max(6, Math.min(120, (temp.value / 50) * 120)))
const particleClass = computed(() => (cur.value.kind === 'emulsion' ? 'jc-fill-warn' : 'jc-dot-accent'))
const thermalClass = computed(() => (cur.value.thermal === 'rise' ? 'jc-bad' : cur.value.thermal === 'drop' ? 'jc-accent' : 'jc-good'))
const phenLines = computed(() => {
  const t = cur.value.phenomenon
  if (t.length <= 16) return [t, '']
  return [t.slice(0, 16), t.slice(16)]
})
const particles = computed(() => {
  const list: { x: number; y: number; r: number; o: number }[] = []
  for (let i = 0; i < 8; i++) {
    if (cur.value.kind === 'dissolve') {
      const q = clamp01((p.value - i * 0.07) / 0.5)
      const sx = 158 + (i - 3.5) * 6
      const sy = 254
      const ex = 116 + (i % 4) * 34
      const ey = 188 + Math.floor(i / 4) * 32
      list.push({ x: sx + (ex - sx) * q, y: sy + (ey - sy) * q, r: 4 - 1.5 * q, o: 0.95 - 0.3 * q })
    } else {
      const q = clamp01((p.value - 0.32) / 0.38)
      const sx = 110 + i * 17
      const sy = 166
      const ex = 116 + ((i * 31) % 110)
      const ey = 178 + ((i * 23) % 62)
      list.push({ x: sx + (ex - sx) * q, y: sy + (ey - sy) * q, r: 7 - 3.2 * q, o: 1 })
    }
  }
  return list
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
function pick(id: string) {
  soluteId.value = id
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  soluteId.value = 'nacl'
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
      <span class="title">溶液及其应用：溶解与乳化</span>
      <span class="sub">点选溶质观察溶解现象与温度变化，对比溶解与乳化，拖动播放查看温度计读数</span>
    </div>

    <div class="picks">
      <button v-for="s in solutes" :key="s.id" type="button" :class="{ on: soluteId === s.id }" @click="pick(s.id)">{{ s.name }}</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="溶质溶解时温度变化、乳化现象与溶解对比交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">溶液及其应用：{{ cur.name }}（{{ cur.formula }}）</text>
      <text x="630" y="42" text-anchor="end" :class="cur.kind === 'emulsion' ? 'jc-warn' : 'jc-accent'" font-size="11">{{ cur.kind === 'emulsion' ? '乳化（乳浊液）' : '溶解（溶液）' }}</text>

      <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
      <text x="28" y="90" class="jc-muted" font-size="10.5">{{ cur.kind === 'emulsion' ? '植物油 + 水 + 洗涤剂：洗涤剂使油滴分散成细小液滴' : `把 ${cur.name} 加入水中，观察溶解与温度变化` }}</text>

      <path d="M84 106 L84 246 Q84 274 112 274 L208 274 Q236 274 236 246 L236 106" class="jc-glass" />
      <path d="M90 164 L90 246 Q90 268 112 268 L208 268 Q236 268 236 246 L236 164 Z" class="jc-water" />
      <line x1="90" y1="164" x2="236" y2="164" class="jc-dash" />
      <text x="163" y="122" text-anchor="middle" class="jc-muted" font-size="9.5">水</text>
      <rect v-if="cur.kind === 'dissolve'" x="148" y="250" width="28" height="11" rx="3" class="jc-fill-accent" :opacity="clamp01(1 - p * 1.4)" />
      <circle
        v-for="(d, i) in particles"
        :key="i"
        :cx="d.x"
        :cy="d.y"
        :r="d.r"
        :class="particleClass"
        :opacity="d.o"
      />
      <text x="163" y="290" text-anchor="middle" class="jc-muted" font-size="9.5">烧杯</text>

      <rect x="284" y="106" width="14" height="150" rx="7" class="jc-chip" />
      <circle cx="291" cy="266" r="12" class="jc-fill-bad" />
      <rect x="287" :y="258 - mercury" width="8" :height="mercury + 10" rx="4" class="jc-dot-bad" />
      <line v-for="t in [0, 10, 20, 30, 40]" :key="t" x1="300" :y1="250 - (t / 50) * 120" x2="306" :y2="250 - (t / 50) * 120" class="jc-line-muted" />
      <text x="310" y="118" class="jc-muted" font-size="9">温度计</text>
      <text x="318" y="152" :class="thermalClass" font-size="17" font-weight="700">{{ temp.toFixed(1) }} ℃</text>
      <text x="318" y="176" :class="thermalClass" font-size="10">{{ cur.thermal === 'rise' ? '放热：温度升高' : cur.thermal === 'drop' ? '吸热：温度降低' : '温度变化不明显' }}</text>
      <text x="318" y="198" class="jc-muted" font-size="9.5">起始温度 20 ℃</text>
      <text x="318" y="214" class="jc-muted" font-size="9.5">{{ cur.thermal === 'none' ? '终了温度约 20 ℃' : `终了温度约 ${cur.target} ℃` }}</text>

      <rect x="318" y="230" width="104" height="76" rx="8" class="jc-panel" />
      <text x="328" y="250" class="jc-accent" font-size="9.5">过程本质</text>
      <text x="328" y="268" class="jc-muted" font-size="9">{{ cur.kind === 'emulsion' ? '乳化作用' : '溶解过程' }}</text>
      <text x="328" y="284" class="jc-muted" font-size="9">{{ cur.kind === 'emulsion' ? '形成乳浊液' : '形成均一溶液' }}</text>
      <text x="328" y="300" class="jc-muted" font-size="9">{{ cur.kind === 'emulsion' ? '静置会分层' : '均一、稳定' }}</text>

      <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">{{ cur.name }}</text>
      <text x="460" y="118" class="jc-title" font-size="10.5">现象</text>
      <text x="460" y="136" class="jc-txt" font-size="9.5">{{ phenLines[0] }}</text>
      <text x="460" y="152" class="jc-txt" font-size="9.5">{{ phenLines[1] }}</text>
      <text x="460" y="178" class="jc-title" font-size="10.5">温度变化</text>
      <text x="460" y="196" :class="thermalClass" font-size="10" font-weight="700">{{ cur.effect }}</text>
      <text x="460" y="222" class="jc-title" font-size="10.5">关键</text>
      <text x="460" y="240" class="jc-txt" font-size="9.5">{{ cur.key }}</text>
      <rect x="458" y="254" width="176" height="56" rx="8" class="jc-callout" />
      <text x="468" y="272" class="jc-accent" font-size="9.5">提示</text>
      <text x="468" y="288" class="jc-muted" font-size="9">{{ cur.tip.slice(0, 20) }}</text>
      <text x="468" y="302" class="jc-muted" font-size="9">{{ cur.tip.slice(20, 40) }}</text>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">溶解 vs 乳化：{{ cur.kind === 'emulsion' ? '洗涤剂使植物油分散成细小液滴（乳化），形成乳浊液' : '溶质以分子或离子形式分散到水中，形成均一、稳定的溶液' }}</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">溶液的特征：均一性、稳定性，属于混合物；溶解时有的放热（NaOH）、有的吸热（NH₄NO₃）。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ cur.name }} · {{ temp.toFixed(1) }} ℃ · {{ cur.effect }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="cur.kind === 'emulsion' ? 'warn' : 'ok'">
      <b>实验分析：</b>
      <span>{{ cur.name }}：{{ cur.phenomenon }}；{{ cur.effect }}。{{ cur.tip }}。</span>
    </div>
    <div class="note">
      溶液：一种或几种物质分散到另一种物质里，形成均一的、稳定的混合物。能溶解其他物质的物质叫溶剂（通常是水），被溶解的物质叫溶质。物质溶解时，有的温度升高（如 NaOH、浓硫酸），有的温度降低（如 NH₄NO₃），有的变化不明显（如 NaCl、蔗糖）。洗涤剂能使植物油分散成细小的液滴，随水流走，这种现象叫乳化，乳化不是溶解。
    </div>
  </div>
</template>
