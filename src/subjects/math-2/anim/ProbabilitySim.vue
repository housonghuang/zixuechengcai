<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialMode?: 'event' | 'classical' | 'independent' | 'frequency' }>()
type Tab = 'event' | 'classical' | 'independent' | 'frequency'
const tab = ref<Tab>(props.initialMode ?? 'event')
watch(
  () => props.initialMode,
  (m) => {
    if (m) tab.value = m
  }
)

/* ---------- 事件关系 ---------- */
type EventPreset = 'mutex' | 'opposite' | 'intersect'
const eventPreset = ref<EventPreset>('intersect')
const eventSets = computed(() => {
  const A = eventPreset.value === 'mutex' ? [1, 2] : eventPreset.value === 'opposite' ? [1, 3, 5] : [2, 4, 6]
  const B = eventPreset.value === 'mutex' ? [3, 4] : eventPreset.value === 'opposite' ? [2, 4, 6] : [5, 6]
  const inter = A.filter((x) => B.includes(x))
  const union = [...new Set([...A, ...B])]
  return {
    A,
    B,
    inter,
    union,
    pa: A.length / 6,
    pb: B.length / 6,
    pab: inter.length / 6,
    punion: union.length / 6,
    mutex: inter.length === 0,
    opposite: inter.length === 0 && union.length === 6
  }
})

/* ---------- 古典概型 ---------- */
type DicePreset = 'sum7' | 'even' | 'le4'
const dicePreset = ref<DicePreset>('sum7')
const diceCells = computed(() => {
  const out: { i: number; j: number; sum: number; hit: boolean }[] = []
  for (let i = 1; i <= 6; i++) {
    for (let j = 1; j <= 6; j++) {
      const sum = i + j
      const hit =
        dicePreset.value === 'sum7'
          ? sum === 7
          : dicePreset.value === 'even'
            ? sum % 2 === 0
            : sum <= 4
      out.push({ i, j, sum, hit })
    }
  }
  return out
})
const diceInfo = computed(() => {
  const hits = diceCells.value.filter((c) => c.hit).length
  return { hits, total: 36, p: `${hits}/36 = ${(hits / 36).toFixed(3)}` }
})

/* ---------- 相互独立事件 ---------- */
const pa = ref(0.6)
const pb = ref(0.5)
const indep = computed(() => {
  const ab = pa.value * pb.value
  const onlyOne = pa.value * (1 - pb.value) + (1 - pa.value) * pb.value
  const atLeastOne = 1 - (1 - pa.value) * (1 - pb.value)
  const none = (1 - pa.value) * (1 - pb.value)
  return { ab, onlyOne, atLeastOne, none }
})

/* ---------- 频率与概率 ---------- */
const flips = ref(0)
const heads = ref(0)
const history = ref<number[]>([])
const freq = computed(() => (flips.value > 0 ? heads.value / flips.value : 0))
function simulate(times: number) {
  let h = heads.value
  let f = flips.value
  for (let i = 0; i < times; i++) {
    f += 1
    if (Math.random() < 0.5) h += 1
  }
  flips.value = f
  heads.value = h
  history.value = [...history.value.slice(-39), h / f]
}
function resetSim() {
  flips.value = 0
  heads.value = 0
  history.value = []
}

const fmt = (n: number) => n.toFixed(2)
</script>

<template>
  <div class="m2-anim prob-sim">
    <div class="m2-head">
      <span class="m2-title">概率 · 随机事件与模拟</span>
      <span class="m2-sub">事件关系、古典概型、独立事件与频率估计概率</span>
    </div>
    <div class="m2-tabs">
      <button :class="{ on: tab === 'event' }" @click="tab = 'event'">事件关系</button>
      <button :class="{ on: tab === 'classical' }" @click="tab = 'classical'">古典概型</button>
      <button :class="{ on: tab === 'independent' }" @click="tab = 'independent'">相互独立</button>
      <button :class="{ on: tab === 'frequency' }" @click="tab = 'frequency'">频率与概率</button>
    </div>

    <!-- ===== 事件关系 ===== -->
    <template v-if="tab === 'event'">
      <div class="m2-picks">
        <button :class="{ on: eventPreset === 'mutex' }" @click="eventPreset = 'mutex'">互斥：A={1,2}，B={3,4}</button>
        <button :class="{ on: eventPreset === 'opposite' }" @click="eventPreset = 'opposite'">对立：A={1,3,5}，B={2,4,6}</button>
        <button :class="{ on: eventPreset === 'intersect' }" @click="eventPreset = 'intersect'">相交：A={2,4,6}，B={5,6}</button>
      </div>
      <svg class="m2-svg" viewBox="0 0 640 250" role="img" aria-label="事件关系示意">
        <text x="30" y="34" font-size="12" fill="#94a3b8">样本空间 Ω = {1, 2, 3, 4, 5, 6}</text>
        <g v-for="n in 6" :key="n">
          <rect
            :x="30 + (n - 1) * 92"
            y="56"
            width="72"
            height="72"
            rx="12"
            :class="['m2-cell', { on: eventSets.A.includes(n) || eventSets.B.includes(n) }]"
          />
          <text :x="66 + (n - 1) * 92" y="98" text-anchor="middle" font-size="20" font-weight="700" fill="#93c5fd">{{ n }}</text>
          <text v-if="eventSets.A.includes(n)" :x="66 + (n - 1) * 92" y="148" text-anchor="middle" font-size="11" fill="#60a5fa">A</text>
          <text v-if="eventSets.B.includes(n)" :x="66 + (n - 1) * 92" y="166" text-anchor="middle" font-size="11" fill="#f472b6">B</text>
        </g>
        <text x="30" y="204" font-size="12" fill="#cbd5e1">A = { {{ eventSets.A.join(', ') }} }，B = { {{ eventSets.B.join(', ') }} }</text>
        <text x="30" y="230" font-size="12" fill="#fbbf24">
          {{ eventSets.mutex ? (eventSets.opposite ? 'A、B 互斥且对立（并事件为 Ω）' : 'A、B 互斥（不能同时发生）') : 'A、B 不互斥（A∩B = {' + eventSets.inter.join(', ') + '}）' }}
        </text>
      </svg>
      <div class="m2-readout">
        <span>P(A) = {{ fmt(eventSets.pa) }}</span>
        <span>P(B) = {{ fmt(eventSets.pb) }}</span>
        <span>P(A∩B) = {{ fmt(eventSets.pab) }}</span>
        <span>P(A∪B) = {{ fmt(eventSets.punion) }}</span>
        <span class="ok-text">P(A)+P(B)−P(A∩B) = {{ fmt(eventSets.pa + eventSets.pb - eventSets.pab) }}</span>
      </div>
      <div class="m2-note">互斥事件不能同时发生，P(A∪B)=P(A)+P(B)；对立事件还要求必有一个发生，即 A∩B=∅ 且 A∪B=Ω，此时 P(B)=1−P(A)。对任意事件有 P(A∪B)=P(A)+P(B)−P(A∩B)。</div>
    </template>

    <!-- ===== 古典概型 ===== -->
    <template v-else-if="tab === 'classical'">
      <div class="m2-picks">
        <button :class="{ on: dicePreset === 'sum7' }" @click="dicePreset = 'sum7'">点数和为 7</button>
        <button :class="{ on: dicePreset === 'even' }" @click="dicePreset = 'even'">点数和为偶数</button>
        <button :class="{ on: dicePreset === 'le4' }" @click="dicePreset = 'le4'">点数和不超过 4</button>
      </div>
      <div class="dice-grid">
        <div v-for="c in diceCells" :key="c.i * 10 + c.j" class="dice-cell" :class="{ hit: c.hit }">
          {{ c.sum }}
        </div>
      </div>
      <div class="m2-readout">
        <span>基本事件总数 = 36</span>
        <span>满足条件的事件数 = {{ diceInfo.hits }}</span>
        <span class="ok-text">P = {{ diceInfo.p }}</span>
      </div>
      <div class="m2-note">古典概型必须满足两个条件：样本空间有限、每个样本点等可能。概率 P(A) = A 包含的基本事件数 / 基本事件总数。表格中第 i 行第 j 列表示第一次掷出 i、第二次掷出 j。</div>
    </template>

    <!-- ===== 相互独立 ===== -->
    <template v-else-if="tab === 'independent'">
      <svg class="m2-svg" viewBox="0 0 640 250" role="img" aria-label="独立事件概率">
        <text x="30" y="34" font-size="12" fill="#94a3b8">甲命中概率 P(A) = {{ fmt(pa) }}，乙命中概率 P(B) = {{ fmt(pb) }}</text>
        <g v-for="(item, i) in [
          { label: '两人都命中 P(AB)', val: indep.ab, color: '#4ade80' },
          { label: '恰有一人命中', val: indep.onlyOne, color: '#fbbf24' },
          { label: '至少一人命中', val: indep.atLeastOne, color: '#60a5fa' },
          { label: '两人都未命中', val: indep.none, color: '#f472b6' }
        ]" :key="item.label">
          <text x="30" :y="76 + i * 44" font-size="12" fill="#cbd5e1">{{ item.label }}</text>
          <rect x="230" :y="60 + i * 44" width="300" height="22" rx="6" fill="#0f172a" stroke="#334155" />
          <rect x="230" :y="60 + i * 44" :width="Math.max(2, item.val * 300)" height="22" rx="6" :fill="item.color" />
          <text :x="540" :y="76 + i * 44" font-size="12" fill="#e2e8f0">{{ fmt(item.val) }}</text>
        </g>
      </svg>
      <div class="m2-sliders">
        <label><span>甲命中率 P(A) = {{ fmt(pa) }}</span><input v-model.number="pa" type="range" min="0.1" max="0.9" step="0.05" /></label>
        <label><span>乙命中率 P(B) = {{ fmt(pb) }}</span><input v-model.number="pb" type="range" min="0.1" max="0.9" step="0.05" /></label>
      </div>
      <div class="m2-readout">
        <span>P(AB) = {{ fmt(indep.ab) }}</span>
        <span>恰有一人 = {{ fmt(indep.onlyOne) }}</span>
        <span>至少一人 = {{ fmt(indep.atLeastOne) }}</span>
        <span>都不命中 = {{ fmt(indep.none) }}</span>
      </div>
      <div class="m2-note">若 P(AB) = P(A)P(B)，则事件 A、B 相互独立。独立事件同时发生的概率等于各自概率的乘积；“至少一个发生”常用对立事件 1 − P(都不发生) 计算。互斥与独立是不同概念。</div>
    </template>

    <!-- ===== 频率与概率 ===== -->
    <template v-else>
      <div class="m2-picks">
        <button @click="simulate(10)">模拟 10 次</button>
        <button @click="simulate(100)">模拟 100 次</button>
        <button @click="simulate(1000)">模拟 1000 次</button>
        <button @click="resetSim()">重置</button>
      </div>
      <svg class="m2-svg" viewBox="0 0 640 250" role="img" aria-label="频率折线图">
        <line class="m2-axis" x1="40" y1="200" x2="610" y2="200" />
        <line class="m2-axis" x1="40" y1="200" x2="40" y2="20" />
        <line x1="40" y1="110" x2="610" y2="110" stroke="#22c55e" stroke-width="1.6" stroke-dasharray="6 4" />
        <text x="566" y="102" font-size="11" fill="#86efac">概率 0.5</text>
        <polyline
          v-if="history.length > 1"
          :points="history.map((f, i) => `${40 + ((i + 1) / history.length) * 560},${200 - f * 320}`).join(' ')"
          fill="none"
          stroke="#60a5fa"
          stroke-width="2.5"
        />
        <text x="46" y="18" font-size="11" fill="#94a3b8">正面频率</text>
      </svg>
      <div class="m2-readout">
        <span>总试验次数 n = {{ flips }}</span>
        <span>正面次数 = {{ heads }}</span>
        <span class="ok-text">正面频率 ≈ {{ fmt(freq) }}</span>
      </div>
      <div class="m2-note">频率是试验得到的值，会随试验次数变化；随着试验次数增加，频率会逐渐稳定在概率 0.5 附近。因此可以用大量重复试验的频率来估计概率，但频率不一定等于概率。</div>
    </template>
  </div>
</template>

<style scoped>
.dice-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
  margin-top: 10px;
  max-width: 420px;
}
.dice-cell {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #0f172a;
  border: 1px solid #334155;
  color: #94a3b8;
  font-size: 13px;
  font-family: Consolas, 'Courier New', monospace;
}
.dice-cell.hit {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
:global(.app-root.theme-light) .dice-cell {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #475569;
}
:global(.app-root.theme-light) .dice-cell.hit {
  background: #dbeafe;
  border-color: #2563eb;
  color: #1e40af;
}
</style>
