<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type HostKey = 'animal' | 'plant' | 'phage'
type EffectKey = 'harm' | 'good'

const hosts: { key: HostKey; name: string; shape: string; target: string; ex: string }[] = [
  { key: 'animal', name: '动物病毒', shape: '多为球形', target: '动物或人的活细胞', ex: '流感病毒、腺病毒、麻疹病毒' },
  { key: 'plant', name: '植物病毒', shape: '多为杆形', target: '植物的活细胞', ex: '烟草花叶病毒' },
  { key: 'phage', name: '细菌病毒（噬菌体）', shape: '蝌蚪形', target: '细菌的活细胞', ex: '侵染大肠杆菌的噬菌体' }
]

const steps = [
  { name: '吸附', tip: '病毒吸附在寄主活细胞表面；病毒不能独立生活，必须寄生在活细胞里。' },
  { name: '注入遗传物质', tip: '蛋白质外壳留在细胞外，内部的遗传物质进入活细胞（噬菌体典型过程）。' },
  { name: '自我复制', tip: '靠自己遗传物质中的遗传信息，利用寄主活细胞内的物质，制造新的遗传物质和蛋白质外壳。' },
  { name: '组装并释放', tip: '新合成的遗传物质与蛋白质外壳组装成新病毒，释放后再侵染其他活细胞。' }
]

const host = ref<HostKey>('phage')
const effect = ref<EffectKey>('good')
const playing = ref(false)
const progress = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()

const STEP_MS = 1700
const total = steps.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const phase = computed(() => progress.value - Math.floor(progress.value))
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => steps[step.value])
const currentHost = computed(() => hosts.find((h) => h.key === host.value)!)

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / STEP_MS
  if (progress.value >= total) progress.value -= total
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
  progress.value = 0
}
function jump(i: number) {
  progress.value = i
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">病毒：结构、宿主与寄生过程</span>
      <span class="sub">无细胞结构，由蛋白质外壳和内部遗传物质组成；必须寄生在活细胞中</span>
    </div>

    <div class="picks">
      <button v-for="h in hosts" :key="h.key" :class="{ on: host === h.key }" @click="host = h.key">
        {{ h.name }}
      </button>
    </div>
    <div class="picks">
      <button :class="{ on: effect === 'harm' }" @click="effect = 'harm'">有害：引起疾病</button>
      <button :class="{ on: effect === 'good' }" @click="effect = 'good'">有益：疫苗、噬菌体、基因工程</button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="动物病毒、植物病毒与噬菌体结构及病毒寄生活细胞复制过程示意图">
      <rect x="0" y="0" width="660" height="420" class="jb-bg" />
      <text x="177" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        {{ currentHost.name }}（{{ currentHost.shape }}）
      </text>
      <text x="500" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        寄生与自我复制 · {{ current.name }}
      </text>

      <!-- 左侧：病毒结构 -->
      <rect x="14" y="34" width="326" height="236" rx="12" class="jb-panel" />
      <text x="28" y="54" class="jb-text" font-size="10">无细胞结构：蛋白质外壳 + 内部遗传物质</text>

      <!-- 动物病毒（球形） -->
      <g v-if="host === 'animal'">
        <g v-for="(a, i) in [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]" :key="i">
          <line
            :x1="177 + Math.cos(a * Math.PI / 180) * 58"
            :y1="158 + Math.sin(a * Math.PI / 180) * 58"
            :x2="177 + Math.cos(a * Math.PI / 180) * 76"
            :y2="158 + Math.sin(a * Math.PI / 180) * 76"
            class="spike"
          />
          <circle
            :cx="177 + Math.cos(a * Math.PI / 180) * 78"
            :cy="158 + Math.sin(a * Math.PI / 180) * 78"
            r="4" class="spike-tip"
          />
        </g>
        <circle cx="177" cy="158" r="58" class="coat" />
        <path d="M148 158 q14 -22 28 0 q14 22 28 0 q-12 -18 0 -26" class="genetic" />
        <line x1="228" y1="120" x2="278" y2="96" class="jb-line" />
        <text x="256" y="90" class="jb-text" font-size="9.5">蛋白质外壳</text>
        <line x1="190" y1="158" x2="278" y2="184" class="jb-line" />
        <text x="256" y="198" class="jb-accent" font-size="9.5">遗传物质</text>
      </g>

      <!-- 植物病毒（杆形） -->
      <g v-else-if="host === 'plant'">
        <rect x="76" y="122" width="202" height="72" rx="36" class="coat" />
        <g v-for="(x, i) in [92, 110, 128, 146, 164, 182, 200, 218, 236, 254, 272]" :key="i">
          <ellipse :cx="x" :cy="158" rx="7" ry="34" class="subunit" />
        </g>
        <path d="M88 158 q20 -26 40 0 t40 0 t40 0 t40 0 t40 0" class="genetic" />
        <line x1="128" y1="122" x2="92" y2="88" class="jb-line" />
        <text x="28" y="84" class="jb-text" font-size="9.5">蛋白质外壳（亚基）</text>
        <line x1="196" y1="158" x2="278" y2="184" class="jb-line" />
        <text x="256" y="198" class="jb-accent" font-size="9.5">遗传物质</text>
      </g>

      <!-- 噬菌体（蝌蚪形） -->
      <g v-else>
        <polygon points="177,84 214,106 214,150 177,172 140,150 140,106" class="coat" />
        <path d="M156 128 q14 -20 24 0 q10 18 20 0" class="genetic" />
        <rect x="169" y="172" width="16" height="62" rx="4" class="tail" />
        <path d="M169 184 h16 M169 196 h16 M169 208 h16 M169 220 h16" class="tail-ring" />
        <path d="M177 234 q-24 12 -38 34 M177 234 q-10 18 -14 38 M177 234 q10 18 14 38 M177 234 q24 12 38 34" class="tail-fiber" />
        <line x1="212" y1="106" x2="276" y2="92" class="jb-line" />
        <text x="254" y="86" class="jb-text" font-size="9.5">蛋白质外壳</text>
        <line x1="186" y1="128" x2="276" y2="146" class="jb-line" />
        <text x="254" y="160" class="jb-accent" font-size="9.5">内部遗传物质</text>
        <text x="28" y="248" class="jb-text" font-size="9.5">尾部与尾丝帮助吸附细菌</text>
      </g>
      <text x="177" y="262" text-anchor="middle" class="jb-accent" font-size="9.5">
        寄生对象：{{ currentHost.target }}　｜　{{ currentHost.ex }}
      </text>

      <!-- 右侧：寄生过程 -->
      <rect x="352" y="34" width="294" height="236" rx="12" class="jb-panel" />
      <ellipse cx="499" cy="162" rx="112" ry="72" class="host-cell" />
      <text x="499" y="106" text-anchor="middle" class="jb-text" font-size="10">寄主活细胞</text>
      <circle cx="499" cy="162" r="18" class="host-nucleus" />
      <text x="499" y="166" text-anchor="middle" class="jb-text" font-size="8.5">活细胞</text>

      <template v-if="step === 0">
        <g transform="translate(374 162)">
          <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" class="coat" />
          <path d="M-6 0 q6 -8 12 0" class="genetic" />
          <path d="M0 16 l0 20 M0 36 l-12 12 M0 36 l12 12" class="tail-fiber" />
        </g>
        <text x="499" y="244" text-anchor="middle" class="jb-accent" font-size="10.5">① 吸附在活细胞表面</text>
      </template>

      <template v-else-if="step === 1">
        <g transform="translate(374 162)">
          <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" class="coat" opacity="0.7" />
        </g>
        <path :d="`M386 162 l${64 + phase * 40} 0`" class="inject" />
        <path :d="`M${444 + phase * 40} 158 l8 4 l-8 4`" class="inject" />
        <path d="M472 162 q14 -16 28 0 q-12 14 0 18" class="genetic" :opacity="0.4 + phase * 0.6" />
        <text x="499" y="244" text-anchor="middle" class="jb-accent" font-size="10.5">② 遗传物质进入活细胞</text>
      </template>

      <template v-else-if="step === 2">
        <g v-for="(p, i) in [
          { x: 446, y: 140 }, { x: 470, y: 186 }, { x: 520, y: 136 },
          { x: 544, y: 178 }, { x: 496, y: 204 }
        ]" :key="i">
          <path :d="`M${p.x} ${p.y} q12 -14 24 0 q10 12 20 0`" class="genetic" :opacity="0.3 + phase * 0.7" />
          <circle :cx="p.x + 24" :cy="p.y + 14" r="6" class="coat-piece" :opacity="phase" />
        </g>
        <text x="499" y="244" text-anchor="middle" class="jb-accent" font-size="10.5">③ 利用活细胞物质自我复制</text>
      </template>

      <template v-else>
        <g v-for="(p, i) in [
          { x: 440, y: 138 }, { x: 478, y: 196 }, { x: 524, y: 136 }, { x: 552, y: 182 }
        ]" :key="i">
          <polygon :points="`${p.x},${p.y - 10} ${p.x + 9},${p.y - 5} ${p.x + 9},${p.y + 5} ${p.x},${p.y + 10} ${p.x - 9},${p.y + 5} ${p.x - 9},${p.y - 5}`"
            class="coat" :opacity="0.4 + phase * 0.6" />
        </g>
        <path :d="`M${558 + phase * 40} 180 l46 0`" class="inject" />
        <text x="499" y="244" text-anchor="middle" class="jb-accent" font-size="10.5">④ 组装成新病毒并释放</text>
      </template>

      <!-- 有益 / 有害 + 步骤条 -->
      <rect x="14" y="282" width="632" height="126" rx="12" class="jb-panel" />
      <g v-for="(s, i) in steps" :key="s.name" class="step-chip" @click="jump(i)">
        <rect :x="24 + i * 154" y="292" width="142" height="32" rx="7" class="chip-bg" :class="{ on: step === i }" />
        <text :x="95 + i * 154" y="313" text-anchor="middle" :class="step === i ? 'jb-accent' : 'jb-text'" font-size="10">
          {{ i + 1 }}. {{ s.name }}
        </text>
      </g>
      <text x="28" y="346" class="jb-text" font-size="10.5">{{ current.tip }}</text>
      <template v-if="effect === 'good'">
        <text x="28" y="370" class="jb-accent" font-size="10.5">有益：利用减毒或灭活病毒制成疫苗预防传染病；用噬菌体防治某些细菌性疾病；基因工程中作载体</text>
        <text x="28" y="392" class="jb-text" font-size="10">离开活细胞后病毒通常变成结晶体，不表现生命活动；重新侵入活细胞又能恢复活动</text>
      </template>
      <template v-else>
        <text x="28" y="370" class="jb-accent" font-size="10.5">有害：流感、病毒性肝炎、麻疹、水痘及许多植物病害都由病毒引起</text>
        <text x="28" y="392" class="jb-text" font-size="10">抗生素主要用于治疗细菌引起的疾病，对病毒无效，不能滥用抗生素治疗病毒性感冒</text>
      </template>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>

    <div class="controls">
      <button class="btn" @click="togglePlay">{{ playing ? '暂停' : '播放寄生过程' }}</button>
      <button class="jb-chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>{{ currentHost.name }}</b>
          <span class="jb-chip">{{ currentHost.shape }}</span>
        </div>
        <p class="feature"><b>寄生对象：</b>{{ currentHost.target }}；例如 {{ currentHost.ex }}。</p>
        <p class="feature"><b>结构：</b>病毒没有细胞结构，只由外面的蛋白质外壳和内部的遗传物质组成，通常用电子显微镜才能观察。</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>{{ effect === 'good' ? '病毒有益的一面' : '病毒有害的一面' }}</b><span class="jb-chip">{{ current.name }}</span></div>
        <p class="feature" v-if="effect === 'good'">
          利用减毒或灭活的病毒制成疫苗预防传染病；利用噬菌体防治某些由细菌引起的疾病；在基因工程中，病毒还可作为搬运遗传物质的载体。
        </p>
        <p class="feature" v-else>
          流感、病毒性肝炎、麻疹、水痘以及许多植物病害都由病毒引起，危害人体健康和农业生产。抗生素对病毒无效。
        </p>
        <p class="jb-note">
          <b>易错提醒：</b>病毒既不是原核生物也不是真核生物；不能用普通培养基培养病毒，必须提供活细胞；噬菌体是寄生在细菌里的病毒，不是细菌。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>切换宿主观察病毒形态，点击播放观察“吸附→注入→复制→组装释放”，再切换有益/有害视图；支持四档倍速与步骤跳转。</p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #64748b; stroke-width: 1; stroke-dasharray: 3 2; }
.coat { fill: #164e63; stroke: #67e8f9; stroke-width: 2; }
.spike { stroke: #67e8f9; stroke-width: 2; }
.spike-tip, .coat-piece { fill: #fbbf24; }
.subunit { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 1; }
.genetic { fill: none; stroke: #f472b6; stroke-width: 3; stroke-linecap: round; }
.tail { fill: #164e63; stroke: #67e8f9; stroke-width: 2; }
.tail-ring { stroke: #fbbf24; stroke-width: 1.2; }
.tail-fiber { fill: none; stroke: #4ade80; stroke-width: 2; stroke-linecap: round; }
.host-cell { fill: #1e293b; stroke: #4ade80; stroke-width: 2.5; }
.host-nucleus { fill: #14532d; stroke: #4ade80; stroke-width: 1.5; }
.inject { fill: none; stroke: #fbbf24; stroke-width: 2.6; stroke-linecap: round; }
.step-chip { cursor: pointer; }
.chip-bg { fill: #0b1220; stroke: #334155; stroke-width: 1; }
.chip-bg.on { fill: #172554; stroke: #fbbf24; stroke-width: 1.8; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin: 8px 0 2px; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; border-radius: 999px; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
.btn { border: 0; border-radius: 9px; padding: 7px 14px; font-size: 12.5px; font-weight: 700; background: #3b82f6; color: #fff; cursor: pointer; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 7px 12px; font-size: 12px; cursor: pointer; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info .jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; cursor: default; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
