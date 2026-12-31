<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type MetalId = 'Mg' | 'Al' | 'Zn' | 'Fe' | 'Cu' | 'Ag'
type ReagentId = 'hcl' | 'cuso4' | 'agno3'
interface Metal {
  id: MetalId
  name: string
  rate: number
}
const metals: Metal[] = [
  { id: 'Mg', name: '镁', rate: 5 },
  { id: 'Al', name: '铝', rate: 4.2 },
  { id: 'Zn', name: '锌', rate: 3 },
  { id: 'Fe', name: '铁', rate: 1.6 },
  { id: 'Cu', name: '铜', rate: 0 },
  { id: 'Ag', name: '银', rate: 0 }
]
const reagents: { id: ReagentId; name: string }[] = [
  { id: 'hcl', name: '稀盐酸' },
  { id: 'cuso4', name: 'CuSO₄ 溶液' },
  { id: 'agno3', name: 'AgNO₃ 溶液' }
]
const series = ['K', 'Ca', 'Na', 'Mg', 'Al', 'Zn', 'Fe', 'Sn', 'Pb', '(H)', 'Cu', 'Hg', 'Ag', 'Pt', 'Au']

const phenHcl: Record<MetalId, string> = {
  Mg: '剧烈反应，产生大量气泡，镁条逐渐溶解',
  Al: '反应较快，产生大量气泡（氧化膜除去后）',
  Zn: '反应适中，产生较多气泡，锌粒逐渐溶解',
  Fe: '反应较慢，有气泡产生，溶液变为浅绿色',
  Cu: '无明显现象，铜不能与稀盐酸反应',
  Ag: '无明显现象，银不能与稀盐酸反应'
}
const eqHcl: Partial<Record<MetalId, string>> = {
  Mg: 'Mg + 2HCl → MgCl₂ + H₂↑',
  Al: '2Al + 6HCl → 2AlCl₃ + 3H₂↑',
  Zn: 'Zn + 2HCl → ZnCl₂ + H₂↑',
  Fe: 'Fe + 2HCl → FeCl₂ + H₂↑'
}
const phenCuSO4: Record<MetalId, string> = {
  Mg: '镁条表面析出红色固体，蓝色溶液逐渐变浅至无色',
  Al: '铝表面析出红色固体，蓝色溶液逐渐变浅',
  Zn: '锌表面析出红色固体，蓝色溶液逐渐变浅',
  Fe: '铁表面析出红色固体，溶液由蓝色变为浅绿色',
  Cu: '不反应，铜不能置换出硫酸铜中的铜',
  Ag: '不反应，银的活动性比铜弱'
}
const eqCuSO4: Partial<Record<MetalId, string>> = {
  Mg: 'Mg + CuSO₄ → MgSO₄ + Cu',
  Al: '2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu',
  Zn: 'Zn + CuSO₄ → ZnSO₄ + Cu',
  Fe: 'Fe + CuSO₄ → FeSO₄ + Cu'
}
const phenAgNO3: Record<MetalId, string> = {
  Mg: '镁条表面析出银白色固体，溶液仍为无色',
  Al: '铝表面析出银白色固体，溶液仍为无色',
  Zn: '锌表面析出银白色固体，溶液仍为无色',
  Fe: '铁表面析出银白色固体，溶液由无色变为浅绿色',
  Cu: '铜表面析出银白色固体，溶液由无色变为蓝色',
  Ag: '不反应，银不能置换出硝酸银中的银'
}
const eqAgNO3: Partial<Record<MetalId, string>> = {
  Mg: 'Mg + 2AgNO₃ → Mg(NO₃)₂ + 2Ag',
  Al: 'Al + 3AgNO₃ → Al(NO₃)₃ + 3Ag',
  Zn: 'Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag',
  Fe: 'Fe + 2AgNO₃ → Fe(NO₃)₂ + 2Ag',
  Cu: 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag'
}

const metalId = ref<MetalId>('Fe')
const reagentId = ref<ReagentId>('hcl')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 5200
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const metal = computed(() => metals.find((m) => m.id === metalId.value)!)
const reagent = computed(() => reagents.find((r) => r.id === reagentId.value)!)
const bubbles = computed(() => reagentId.value === 'hcl' && metal.value.rate > 0)
const reacts = computed(() => {
  if (reagentId.value === 'hcl') return metal.value.rate > 0
  if (reagentId.value === 'cuso4') return metalId.value !== 'Cu' && metalId.value !== 'Ag'
  return metalId.value !== 'Ag'
})
const phenomenon = computed(() => {
  if (reagentId.value === 'hcl') return phenHcl[metalId.value]
  if (reagentId.value === 'cuso4') return phenCuSO4[metalId.value]
  return phenAgNO3[metalId.value]
})
const equation = computed(() => {
  if (reagentId.value === 'hcl') return eqHcl[metalId.value] ?? '不反应'
  if (reagentId.value === 'cuso4') return eqCuSO4[metalId.value] ?? '不反应'
  return eqAgNO3[metalId.value] ?? '不反应'
})
const conclusion = computed(() => {
  if (reagentId.value === 'hcl') {
    return reacts.value
      ? `${metal.value.name}排在氢前，能置换出稀盐酸中的氢（生成 Fe²⁺ 时溶液呈浅绿色）`
      : `${metal.value.name}排在氢后，不能与稀盐酸反应`
  }
  if (reagentId.value === 'cuso4') {
    return reacts.value
      ? `${metal.value.name}的活动性比铜强，能置换出硫酸铜中的铜`
      : `${metal.value.name}不能置换出硫酸铜中的铜`
  }
  return reacts.value
    ? `${metal.value.name}的活动性比银强，能置换出硝酸银中的银`
    : `${metal.value.name}不能置换出硝酸银中的银`
})
const depositClass = computed(() =>
  reagentId.value === 'cuso4' ? 'jc-dot-bad' : reagentId.value === 'agno3' ? 'jc-dot-accent' : ''
)
const liquidClass = computed(() => {
  if (reagentId.value === 'cuso4') {
    if (!reacts.value || p.value < 0.45) return 'jc-oxygen'
    return metalId.value === 'Fe' ? 'jc-fill-good' : 'jc-water'
  }
  if (reagentId.value === 'agno3') {
    if (!reacts.value || p.value < 0.45) return 'jc-water'
    if (metalId.value === 'Fe') return 'jc-fill-good'
    if (metalId.value === 'Cu') return 'jc-oxygen'
    return 'jc-water'
  }
  return metalId.value === 'Fe' && reacts.value && p.value > 0.4 ? 'jc-fill-good' : 'jc-water'
})
const phenLines = computed(() => {
  const t = phenomenon.value
  if (t.length <= 15) return [t, '']
  return [t.slice(0, 15), t.slice(15)]
})
const seriesIndex = computed(() => series.indexOf(metalId.value))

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
  metalId.value = 'Fe'
  reagentId.value = 'hcl'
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
      <span class="title">金属的化学性质：活动性顺序探究</span>
      <span class="sub">点选金属与试剂，播放观察气泡或置换反应，底部对照金属活动性顺序</span>
    </div>

    <div class="picks">
      <button v-for="m in metals" :key="m.id" type="button" :class="{ on: metalId === m.id }" @click="metalId = m.id">{{ m.name }} {{ m.id }}</button>
    </div>
    <div class="picks">
      <button v-for="r in reagents" :key="r.id" type="button" :class="{ on: reagentId === r.id }" @click="reagentId = r.id">{{ r.name }}</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="金属与稀盐酸、硫酸铜溶液、硝酸银溶液反应及金属活动性顺序交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">金属的化学性质：{{ metal.name }}（{{ metal.id }}）+ {{ reagent.name }}</text>
      <text x="630" y="42" text-anchor="end" :class="reacts ? 'jc-good' : 'jc-bad'" font-size="11">{{ reacts ? '能反应' : '不反应' }}</text>

      <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="10.5">试管实验：金属表面与溶液中的现象</text>

      <rect x="118" y="98" width="90" height="166" rx="42" class="jc-glass" />
      <path v-if="reacts" d="M124 162 L124 226 Q124 260 163 260 Q202 260 202 226 L202 162 Z" :class="liquidClass" />
      <path v-else d="M124 162 L124 226 Q124 260 163 260 Q202 260 202 226 L202 162 Z" class="jc-water" />
      <line x1="124" y1="162" x2="202" y2="162" class="jc-dash" />
      <rect x="150" y="128" width="24" height="106" rx="3" class="jc-fill-warn" />
      <text x="162" y="186" text-anchor="middle" class="jc-title" font-size="11" font-weight="700">{{ metal.id }}</text>

      <g v-if="bubbles">
        <circle
          v-for="i in 7"
          :key="i"
          :cx="134 + ((i * 13) % 60)"
          :cy="250 - ((p * (1.2 + metal.rate * 0.5) + i * 0.15) % 1) * 78"
          :r="2 + (i % 3)"
          class="jc-dot-accent"
          :opacity="0.35 + 0.65 * p"
        />
      </g>
      <g v-if="reacts && reagentId !== 'hcl'">
        <circle
          v-for="i in 6"
          :key="i"
          :cx="i % 2 === 0 ? 146 : 178"
          :cy="138 + i * 15"
          r="4"
          :class="depositClass"
          :opacity="p > 0.12 + i * 0.12 ? 1 : 0.15"
        />
      </g>
      <text x="163" y="284" text-anchor="middle" class="jc-muted" font-size="9.5">{{ reagent.name }}</text>

      <text x="252" y="128" class="jc-title" font-size="10.5">反应速率（相对）</text>
      <rect x="252" y="140" width="160" height="16" rx="8" class="jc-chip" />
      <rect x="252" y="140" :width="Math.max(2, (metal.rate / 5) * 160 * (reacts ? 0.35 + 0.65 * p : 0.05))" height="16" rx="8" :class="reacts ? 'jc-fill-good' : 'jc-fill-bad'" />
      <text x="252" y="180" class="jc-muted" font-size="10">{{ reacts ? `速率档位 ${metal.rate} / 5` : '速率档位 0（不反应）' }}</text>

      <rect x="246" y="196" width="172" height="104" rx="8" class="jc-panel" />
      <text x="258" y="216" class="jc-accent" font-size="10.5">{{ reacts ? '观察到的现象' : '结论' }}</text>
      <text x="258" y="236" class="jc-txt" font-size="9.5">{{ reacts ? phenLines[0] : '金属表面无明显变化' }}</text>
      <text x="258" y="252" class="jc-txt" font-size="9.5">{{ reacts ? phenLines[1] : '也没有气泡或固体析出' }}</text>
      <text x="258" y="274" class="jc-muted" font-size="9.5">{{ reagentId === 'hcl' ? '排在氢前的金属才能置换出氢' : '活动性强的金属置换出活动性弱的金属' }}</text>
      <text x="258" y="290" class="jc-muted" font-size="9.5">{{ metalId === 'Fe' ? '铁与稀盐酸反应生成 Fe²⁺（浅绿色）' : reagentId === 'hcl' ? '铜、银排在氢后，不与稀盐酸反应' : '反应遵循“前换后”的规律' }}</text>

      <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">{{ metal.name }} + {{ reagent.name }}</text>
      <text x="460" y="118" class="jc-title" font-size="10.5">现象</text>
      <text x="460" y="136" class="jc-txt" font-size="9.5">{{ phenLines[0] }}</text>
      <text x="460" y="152" class="jc-txt" font-size="9.5">{{ phenLines[1] }}</text>
      <text x="460" y="178" class="jc-title" font-size="10.5">化学方程式</text>
      <text x="460" y="198" :class="reacts ? 'jc-warn' : 'jc-bad'" font-size="10" font-weight="700">{{ equation }}</text>
      <rect x="458" y="214" width="176" height="94" rx="8" class="jc-callout" />
      <text x="468" y="234" class="jc-accent" font-size="10.5">规律</text>
      <text x="468" y="252" class="jc-muted" font-size="9">活泼金属 + 酸 → 盐 + H₂↑</text>
      <text x="468" y="268" class="jc-muted" font-size="9">活泼金属 + 盐 → 新盐 + 新金属</text>
      <text x="468" y="284" class="jc-muted" font-size="9">排在氢前的金属才能与稀酸反应</text>
      <text x="468" y="300" class="jc-muted" font-size="9">铁参加置换反应生成 +2 价铁</text>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="348" class="jc-accent" font-size="10.5">金属活动性顺序（由强到弱）</text>
      <g v-for="(s, i) in series" :key="s">
        <rect :x="26 + i * 41" y="356" width="34" height="22" rx="5" :class="s === metalId ? 'jc-chip on' : 'jc-chip'" />
        <text :x="43 + i * 41" y="371" text-anchor="middle" :class="s === metalId ? 'jc-bad' : 'jc-txt'" font-size="9.5" :font-weight="s === metalId ? 700 : 400">{{ s }}</text>
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ metal.name }} + {{ reagent.name }} · {{ reacts ? '能反应' : '不反应' }} · {{ equation }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="reacts ? 'ok' : 'bad'">
      <b>实验结论：</b>
      <span>{{ conclusion }}。</span>
    </div>
    <div class="callout">
      <b>活动性顺序：</b>K Ca Na Mg Al Zn Fe Sn Pb (H) Cu Hg Ag Pt Au，由强到弱。{{ metal.id }}位于第 {{ seriesIndex + 1 }} 位，{{ metalId === 'Fe' ? '铁与稀盐酸、稀硫酸反应生成 Fe²⁺，溶液呈浅绿色' : reacts ? '能发生置换反应' : '活动性较弱，不能发生该置换反应' }}。
    </div>
    <div class="note">
      金属活动性顺序应用：①排在氢前面的金属能置换出稀盐酸、稀硫酸中的氢；②前面的金属能把后面的金属从它们的盐溶液中置换出来（K、Ca、Na 除外，它们先与水反应）；③铁与酸或盐溶液发生置换反应时生成 +2 价铁的化合物；④铜不能与稀盐酸反应，但能与硝酸银溶液反应，说明活动性 Cu &gt; Ag。
    </div>
  </div>
</template>
