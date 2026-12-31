<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type IonMode = 'atom' | 'cation' | 'anion'
const elements = [
  { z: 1, sym: 'H', name: '氢', n: 0, kind: '非金属' },
  { z: 2, sym: 'He', name: '氦', n: 2, kind: '稀有气体' },
  { z: 3, sym: 'Li', name: '锂', n: 4, kind: '金属' },
  { z: 4, sym: 'Be', name: '铍', n: 5, kind: '金属' },
  { z: 5, sym: 'B', name: '硼', n: 6, kind: '非金属' },
  { z: 6, sym: 'C', name: '碳', n: 6, kind: '非金属' },
  { z: 7, sym: 'N', name: '氮', n: 7, kind: '非金属' },
  { z: 8, sym: 'O', name: '氧', n: 8, kind: '非金属' },
  { z: 9, sym: 'F', name: '氟', n: 10, kind: '非金属' },
  { z: 10, sym: 'Ne', name: '氖', n: 10, kind: '稀有气体' },
  { z: 11, sym: 'Na', name: '钠', n: 12, kind: '金属' },
  { z: 12, sym: 'Mg', name: '镁', n: 12, kind: '金属' },
  { z: 13, sym: 'Al', name: '铝', n: 14, kind: '金属' },
  { z: 14, sym: 'Si', name: '硅', n: 14, kind: '非金属' },
  { z: 15, sym: 'P', name: '磷', n: 16, kind: '非金属' },
  { z: 16, sym: 'S', name: '硫', n: 16, kind: '非金属' },
  { z: 17, sym: 'Cl', name: '氯', n: 18, kind: '非金属' },
  { z: 18, sym: 'Ar', name: '氩', n: 22, kind: '稀有气体' }
]
const z = ref(11)
const ionMode = ref<IonMode>('atom')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 8000
let raf = 0
let last = 0

const el = computed(() => elements.find((e) => e.z === z.value)!)
const charge = computed(() => {
  if (ionMode.value === 'atom') return 0
  const metalCharge: Record<number, number> = { 1: 1, 3: 1, 4: 2, 11: 1, 12: 2, 13: 3 }
  const nonmetalCharge: Record<number, number> = { 1: 1, 7: 3, 8: 2, 9: 1, 15: 3, 16: 2, 17: 1 }
  if (el.value.kind === '金属' || el.value.z === 1) {
    return ionMode.value === 'cation' ? (metalCharge[z.value] ?? 1) : 0
  }
  if (el.value.kind === '非金属' && nonmetalCharge[z.value]) {
    return ionMode.value === 'anion' ? -(nonmetalCharge[z.value] ?? 1) : 0
  }
  return 0
})
const electrons = computed(() => z.value - charge.value)
const shells = computed(() => distribute(electrons.value))
const ionSymbol = computed(() => {
  if (charge.value === 0) return el.value.sym
  const abs = Math.abs(charge.value)
  const sup = abs === 1 ? (charge.value > 0 ? '⁺' : '⁻') : `${abs}${charge.value > 0 ? '⁺' : '⁻'}`
  return `${el.value.sym}${sup}`
})
const ionLabel = computed(() =>
  charge.value > 0 ? '阳离子（失去电子）' : charge.value < 0 ? '阴离子（得到电子）' : '电中性原子（不易形成离子）'
)
const angle = computed(() => progress.value * 3.6)

function distribute(total: number): number[] {
  const out: number[] = []
  let left = total
  for (const cap of [2, 8, 8]) {
    const take = Math.min(cap, left)
    if (take > 0) out.push(take)
    left -= take
  }
  return out
}
function electronPos(shellIdx: number, idx: number, count: number) {
  const radii = [42, 72, 102]
  const r = radii[shellIdx]
  const a = ((idx / count) * Math.PI * 2) + (angle.value * Math.PI / 180) * (shellIdx % 2 === 0 ? 1 : -1)
  return { x: 180 + r * Math.cos(a), y: 194 + r * Math.sin(a) }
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
function setZ(next: number) {
  z.value = next
}
function reset() {
  playing.value = false
  stopRaf()
  z.value = 11
  ionMode.value = 'atom'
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
      <span class="title">原子结构与核外电子排布</span>
      <span class="sub">选择 1~18 号元素，演示原子核、分层排布及得失电子形成离子</span>
    </div>

    <div class="picks">
      <button v-for="e in elements" :key="e.z" type="button" :class="{ on: z === e.z }" @click="setZ(e.z)">
        {{ e.z }}. {{ e.sym }}
      </button>
    </div>
    <div class="picks">
      <button type="button" :class="{ on: ionMode === 'atom' }" @click="ionMode = 'atom'">原子</button>
      <button type="button" :class="{ on: ionMode === 'cation' }" @click="ionMode = 'cation'">阳离子（失电子）</button>
      <button type="button" :class="{ on: ionMode === 'anion' }" @click="ionMode = 'anion'">阴离子（得电子）</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="1到18号元素原子核质子中子与核外分层电子排布动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ el.z }} 号元素 · {{ el.name }}（{{ el.sym }}）· {{ ionLabel }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">微粒符号：{{ ionSymbol }}</text>

      <rect x="14" y="70" width="352" height="246" rx="12" class="jc-stage" />
      <circle cx="180" cy="194" r="42" class="jc-line" />
      <circle cx="180" cy="194" r="72" class="jc-line" />
      <circle cx="180" cy="194" r="102" class="jc-line" />
      <text x="180" y="91" class="jc-muted" font-size="9">第三层</text>
      <text x="180" y="120" class="jc-muted" font-size="9">第二层</text>
      <text x="180" y="150" class="jc-muted" font-size="9">第一层</text>

      <circle cx="180" cy="194" r="22" class="jc-fill-bad" />
      <text x="180" y="191" text-anchor="middle" class="jc-bad" font-size="10" font-weight="700">{{ z }}p⁺</text>
      <text x="180" y="204" text-anchor="middle" class="jc-muted" font-size="9">{{ el.n }}n⁰</text>

      <g v-for="(count, si) in shells" :key="si">
        <circle v-for="i in count" :key="i" :cx="electronPos(si, i - 1, count).x" :cy="electronPos(si, i - 1, count).y" r="5" class="jc-dot-accent" />
      </g>

      <rect x="382" y="70" width="264" height="246" rx="12" class="jc-panel" />
      <text x="396" y="94" class="jc-accent" font-size="12">结构读数</text>
      <text x="396" y="122" class="jc-title" font-size="10.5">质子数（核电荷数）</text>
      <text x="628" y="122" text-anchor="end" class="jc-bad" font-size="12" font-weight="700">{{ z }}</text>
      <text x="396" y="148" class="jc-title" font-size="10.5">中子数</text>
      <text x="628" y="148" text-anchor="end" class="jc-txt" font-size="12">{{ el.n }}</text>
      <text x="396" y="174" class="jc-title" font-size="10.5">核外电子数</text>
      <text x="628" y="174" text-anchor="end" class="jc-accent" font-size="12" font-weight="700">{{ electrons }}</text>
      <text x="396" y="200" class="jc-title" font-size="10.5">电子层排布</text>
      <text x="628" y="200" text-anchor="end" class="jc-txt" font-size="12">{{ shells.join('、') }}</text>
      <text x="396" y="226" class="jc-title" font-size="10.5">最外层电子数</text>
      <text x="628" y="226" text-anchor="end" class="jc-warn" font-size="12">{{ shells[shells.length - 1] }}</text>
      <text x="396" y="252" class="jc-title" font-size="10.5">所得微粒</text>
      <text x="628" y="252" text-anchor="end" class="jc-good" font-size="13" font-weight="700">{{ ionSymbol }}</text>
      <rect x="394" y="268" width="240" height="36" rx="8" class="jc-callout" />
      <text x="404" y="283" class="jc-muted" font-size="9.5">元素类别：{{ el.kind }}（{{ el.kind === '金属' ? '易失电子' : el.kind === '非金属' ? '易得电子' : '最外层稳定' }}）</text>
      <text x="404" y="298" class="jc-muted" font-size="9.5">质子数决定元素种类，最外层电子数决定化学性质</text>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">得失电子规律</text>
      <text x="28" y="368" class="jc-txt" font-size="11">金属原子最外层电子一般少于 4 个，易失去电子形成阳离子；非金属原子最外层一般多于 4 个，易得到电子形成阴离子；稀有气体最外层达到稳定结构。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ el.sym }} · 质子 {{ z }} · 电子 {{ electrons }} · 排布 {{ shells.join('、') }} · {{ ionSymbol }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ el.name }}原子核内有 {{ z }} 个质子、{{ el.n }} 个中子，核外 {{ electrons }} 个电子排布为 {{ shells.join('、') }}；{{ ionLabel }}。</span></div>
    <div class="note">在原子中：核电荷数 = 质子数 = 核外电子数；在离子中：质子数 ≠ 核外电子数，阳离子质子数大于电子数，阴离子质子数小于电子数。原子不显电性是因为质子所带正电荷与电子所带负电荷电荷量相等、电性相反。</div>
  </div>
</template>
