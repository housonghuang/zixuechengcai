<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type ModeKey = 'web' | 'energy' | 'toxin' | 'cycle'
type EcoKey = 'grassland' | 'forest'

const modes: { key: ModeKey; label: string }[] = [
  { key: 'web', label: '食物网' },
  { key: 'energy', label: '能量流动' },
  { key: 'toxin', label: '有毒物质富集' },
  { key: 'cycle', label: '物质循环' }
]
const ecos: { key: EcoKey; label: string; hint: string }[] = [
  { key: 'grassland', label: '草原（较简单）', hint: '生物种类较少、营养结构较简单，自动调节能力较弱' },
  { key: 'forest', label: '森林（较复杂）', hint: '生物种类多、营养结构复杂，自动调节能力较强，但仍有一定限度' }
]

const nodes = [
  { id: 'grass', name: '草', x: 78, y: 200, role: '生产者', r: 22 },
  { id: 'rabbit', name: '兔', x: 192, y: 152, role: '初级消费者', r: 20 },
  { id: 'mouse', name: '鼠', x: 192, y: 248, role: '初级消费者', r: 20 },
  { id: 'snake', name: '蛇', x: 310, y: 214, role: '次级消费者', r: 20 },
  { id: 'fox', name: '狐', x: 310, y: 122, role: '消费者', r: 20 },
  { id: 'eagle', name: '鹰', x: 392, y: 262, role: '最高级消费者', r: 22 },
  { id: 'insect', name: '昆虫', x: 132, y: 96, role: '初级消费者', r: 18, extra: true },
  { id: 'bird', name: '食虫鸟', x: 268, y: 96, role: '次级消费者', r: 19, extra: true }
]

const baseLinks = [
  ['grass', 'rabbit'], ['grass', 'mouse'], ['rabbit', 'fox'], ['mouse', 'fox'],
  ['mouse', 'snake'], ['snake', 'eagle'], ['mouse', 'eagle']
]
const extraLinks = [['grass', 'insect'], ['insect', 'bird'], ['bird', 'eagle']]

const chain = [
  { name: '草', energy: 100, toxin: 1, note: '生产者：固定太阳能' },
  { name: '鼠', energy: 18, toxin: 6, note: '初级消费者' },
  { name: '蛇', energy: 4, toxin: 24, note: '次级消费者' },
  { name: '鹰', energy: 1, toxin: 96, note: '最高级消费者' }
]

const mode = ref<ModeKey>('web')
const eco = ref<EcoKey>('grassland')
const t = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 4800
let raf = 0
let last = 0

const visibleNodes = computed(() => nodes.filter((n) => !n.extra || eco.value === 'forest'))
const visibleLinks = computed(() => {
  const all = eco.value === 'forest' ? [...baseLinks, ...extraLinks] : baseLinks
  return all.map(([from, to]) => ({
    from: nodes.find((n) => n.id === from)!,
    to: nodes.find((n) => n.id === to)!
  }))
})
const level = computed(() => Math.min(chain.length - 1, Math.floor(t.value * chain.length)))
const progressPct = computed(() => t.value * 100)
const activeEco = computed(() => ecos.find((e) => e.key === eco.value)!)
const activeMode = computed(() => modes.find((m) => m.key === mode.value)!)

function linkPath(from: (typeof nodes)[number], to: (typeof nodes)[number]) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const dist = Math.hypot(dx, dy)
  const ux = dx / dist
  const uy = dy / dist
  return {
    x1: from.x + ux * (from.r + 3),
    y1: from.y + uy * (from.r + 3),
    x2: to.x - ux * (to.r + 6),
    y2: to.y - uy * (to.r + 6)
  }
}
function onLink(from: (typeof nodes)[number], to: (typeof nodes)[number]) {
  return (from.id === chain[level.value]?.name || from.name === chain[level.value]?.name) &&
    (to.name === chain[level.value + 1]?.name)
}
function pulsePos(from: (typeof nodes)[number], to: (typeof nodes)[number]) {
  const p = linkPath(from, to)
  const f = (t.value * chain.length) % 1
  return { x: p.x1 + (p.x2 - p.x1) * f, y: p.y1 + (p.y2 - p.y1) * f }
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
  t.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (t.value >= 1) t.value -= 1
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
function setMode(key: ModeKey) {
  mode.value = key
}
function setEco(key: EcoKey) {
  eco.value = key
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'web'
  eco.value = 'grassland'
  t.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">生态系统的结构和功能：食物网与能量流动</span>
      <span class="sub">观察食物链箭头方向，对比能量逐级递减与有毒物质沿食物链富集</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="e in ecos" :key="e.key" type="button" :class="{ on: eco === e.key }" @click="setEco(e.key)">
        {{ e.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="草原与森林食物网、能量流动、有毒物质富集与物质循环示意图">
      <rect x="0" y="0" width="660" height="420" class="svg-bg" />
      <defs>
        <marker id="jb3-eco-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" class="arrow-head" />
        </marker>
      </defs>

      <!-- 左：食物网 -->
      <rect x="14" y="14" width="424" height="286" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">食物网（箭头指向捕食者）</text>
      <text x="28" y="54" class="muted" font-size="9.5">食物链起点必须是生产者，不含分解者和非生物部分</text>

      <line
        v-for="(l, i) in visibleLinks"
        :key="i"
        :x1="linkPath(l.from, l.to).x1"
        :y1="linkPath(l.from, l.to).y1"
        :x2="linkPath(l.from, l.to).x2"
        :y2="linkPath(l.from, l.to).y2"
        :class="onLink(l.from, l.to) ? 'link hot' : 'link'"
        marker-end="url(#jb3-eco-arrow)"
      />

      <g v-for="n in visibleNodes" :key="n.id" :transform="`translate(${n.x} ${n.y})`">
        <circle :r="n.r" :class="n.id === 'grass' ? 'node producer' : 'node consumer'" />
        <text x="0" y="4" text-anchor="middle" class="ink" font-size="11">{{ n.name }}</text>
      </g>

      <g v-if="mode === 'energy' || mode === 'toxin'">
        <g v-for="(l, i) in visibleLinks" :key="'p' + i">
          <circle
            v-if="l.from.name === chain[level].name && l.to.name === chain[level + 1]?.name"
            :cx="pulsePos(l.from, l.to).x"
            :cy="pulsePos(l.from, l.to).y"
            r="5"
            :class="mode === 'toxin' ? 'pulse toxin-pulse' : 'pulse energy-pulse'"
          />
        </g>
      </g>

      <rect x="28" y="270" width="396" height="22" rx="7" class="chip" />
      <text x="38" y="285" class="txt" font-size="9.5">
        示例食物链：草 → 鼠 → 蛇 → 鹰（箭头表示物质和能量流向捕食者）
      </text>

      <!-- 右：随模式切换的图解 -->
      <rect x="450" y="14" width="196" height="286" rx="12" class="panel" />
      <text x="464" y="36" class="accent" font-size="13">{{ activeMode.label }}</text>

      <g v-if="mode === 'web'">
        <rect x="464" y="52" width="168" height="52" rx="8" class="chip" />
        <text x="474" y="70" class="title-txt" font-size="10.5">生产者：草</text>
        <text x="474" y="88" class="txt" font-size="9">利用光能制造有机物</text>
        <rect x="464" y="112" width="168" height="52" rx="8" class="chip" />
        <text x="474" y="130" class="title-txt" font-size="10.5">消费者：兔、鼠、蛇、狐、鹰</text>
        <text x="474" y="148" class="txt" font-size="9">直接或间接以植物为食</text>
        <rect x="464" y="172" width="168" height="52" rx="8" class="chip" />
        <text x="474" y="190" class="title-txt" font-size="10.5">分解者：细菌、真菌</text>
        <text x="474" y="208" class="txt" font-size="9">分解遗体，不写入食物链</text>
        <text x="464" y="246" class="muted" font-size="9">非生物部分：阳光、空气、水、土壤</text>
        <text x="464" y="266" class="muted" font-size="9">生产者、消费者、分解者 + 非生物部分</text>
        <text x="464" y="284" class="muted" font-size="9">共同组成完整的生态系统</text>
      </g>

      <g v-else-if="mode === 'energy'">
        <text x="464" y="56" class="muted" font-size="9">沿食物链逐级递减（相对量）</text>
        <g v-for="(c, i) in chain" :key="c.name">
          <text x="464" :y="84 + i * 48" :class="i === level ? 'title-txt' : 'txt'" font-size="10.5">
            {{ c.name }}
          </text>
          <rect x="504" :y="72 + i * 48" :width="104 * (c.energy / 100)" height="18" rx="5"
            :class="i === level ? 'bar on' : 'bar'" />
          <text x="632" :y="85 + i * 48" text-anchor="end" class="txt" font-size="9">{{ c.energy }}</text>
        </g>
        <text x="464" y="270" class="txt" font-size="9">能量单向流动、逐级递减：</text>
        <text x="464" y="286" class="muted" font-size="9">大部分用于生命活动或以热能散失</text>
      </g>

      <g v-else-if="mode === 'toxin'">
        <text x="464" y="56" class="muted" font-size="9">难分解有毒物质（相对含量）</text>
        <g v-for="(c, i) in chain" :key="'t' + c.name">
          <text x="464" :y="84 + i * 48" :class="i === level ? 'title-txt' : 'txt'" font-size="10.5">
            {{ c.name }}
          </text>
          <rect x="504" :y="72 + i * 48" :width="6 + 98 * (c.toxin / 96)" height="18" rx="5"
            :class="i === level ? 'toxin-bar on' : 'toxin-bar'" />
          <text x="632" :y="85 + i * 48" text-anchor="end" class="txt" font-size="9">{{ c.toxin }}</text>
        </g>
        <text x="464" y="270" class="txt" font-size="9">营养级越高，有毒物质越多：</text>
        <text x="464" y="286" class="muted" font-size="9">有毒物质沿食物链不断富集</text>
      </g>

      <g v-else>
        <rect x="464" y="56" width="168" height="64" rx="8" class="chip" />
        <text x="474" y="76" class="title-txt" font-size="10.5">生产者（草）</text>
        <text x="474" y="94" class="txt" font-size="9">吸收 CO₂、H₂O，进行光合作用</text>
        <text x="474" y="110" class="muted" font-size="8.8">合成有机物并释放 O₂</text>
        <line x1="548" y1="122" x2="548" y2="148" class="cycle-line" marker-end="url(#jb3-eco-arrow)" />
        <rect x="464" y="152" width="168" height="60" rx="8" class="chip" />
        <text x="474" y="172" class="title-txt" font-size="10.5">消费者（动物）</text>
        <text x="474" y="190" class="txt" font-size="9">摄食获取有机物，呼吸产生 CO₂</text>
        <line x1="548" y1="214" x2="548" y2="238" class="cycle-line" marker-end="url(#jb3-eco-arrow)" />
        <rect x="464" y="240" width="168" height="48" rx="8" class="chip" />
        <text x="474" y="260" class="title-txt" font-size="10.5">分解者（细菌、真菌）</text>
        <text x="474" y="278" class="txt" font-size="9">分解为 CO₂、水和无机盐，回到环境</text>
      </g>

      <!-- 底部结论 -->
      <rect x="14" y="310" width="632" height="98" rx="12" class="panel" />
      <text x="28" y="332" class="accent" font-size="11.5">结构与功能判读</text>
      <text x="140" y="332" class="txt" font-size="10.5">{{ activeEco.hint }}</text>
      <text x="28" y="354" class="txt" font-size="10.5">
        当前聚焦第 {{ level + 1 }} 营养级「{{ chain[level].name }}」：{{ chain[level].note }}；能量 {{ chain[level].energy }}，有毒物质相对含量 {{ chain[level].toxin }}。
      </text>
      <text x="28" y="376" class="muted" font-size="9.5">
        生态系统具有一定的自动调节能力，但这种能力是有一定限度的；外界干扰超过限度，生态系统就会遭到破坏。
      </text>
      <rect x="28" y="386" width="596" height="8" rx="4" class="progress-track" />
      <rect x="28" y="386" :width="596 * progressPct / 100" height="8" rx="4" class="progress-fill" />
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放能量与富集过程' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">营养级 {{ level + 1 }} / {{ chain.length }} · {{ chain[level].name }} · {{ activeMode.label }}</span>
    </div>

    <div class="row">
      <b>要点：</b>
      <span>食物链箭头指向捕食者；能量单向流动、逐级递减；物质在生物与无机环境间循环往复；有毒物质沿食物链富集。</span>
    </div>
    <div class="note">比较草原与森林：生物种类越多、营养结构越复杂，自动调节能力越强，但仍有一定限度。</div>
  </div>
</template>

<style scoped>
.svg-bg { fill: var(--jb3-bg); }
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.4; }
.chip { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.node { stroke-width: 2; }
.producer { fill: var(--jb3-green-deep); stroke: var(--jb3-green); }
.consumer { fill: var(--jb3-on); stroke: var(--jb3-accent-strong); }
.link { stroke: var(--jb3-muted); stroke-width: 1.4; opacity: 0.75; }
.link.hot { stroke: var(--jb3-accent); stroke-width: 2.4; opacity: 1; }
.arrow-head { fill: var(--jb3-accent); }
.pulse { stroke-width: 1.2; }
.energy-pulse { fill: var(--jb3-amber); stroke: var(--jb3-amber-deep); }
.toxin-pulse { fill: var(--jb3-rose); stroke: var(--jb3-rose-deep); }
.bar { fill: var(--jb3-amber); }
.bar.on { fill: var(--jb3-amber-deep); stroke: var(--jb3-amber); stroke-width: 1.2; }
.toxin-bar { fill: var(--jb3-rose); }
.toxin-bar.on { fill: var(--jb3-rose-deep); stroke: var(--jb3-rose); stroke-width: 1.2; }
.cycle-line { stroke: var(--jb3-accent); stroke-width: 1.6; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-amber); }
.title-txt { fill: var(--jb3-title); }
.ink { fill: var(--jb3-ink); }
.progress-track { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.progress-fill { fill: var(--jb3-accent-strong); }
.controls { margin-top: 8px; }
</style>
