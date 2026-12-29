<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'line' | 'opposite' | 'absolute' | 'compare' | 'move'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'line', label: '数轴与距离' },
  { value: 'opposite', label: '相反数' },
  { value: 'absolute', label: '绝对值' },
  { value: 'compare', label: '比较大小' },
  { value: 'move', label: '动点移动' }
]

const props = defineProps<{ initialTab?: Tab; title?: string; only?: Tab[] }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'line')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '数轴实验室')

const a = ref(-3)
const b = ref(2)
const x0 = ref(-4)
const speed = ref(2)
const t = ref(3)

const MIN = -8
const MAX = 8
const X0 = 44
const X1 = 596
const Y = 178
const step = (X1 - X0) / (MAX - MIN)

function px(v: number) {
  return X0 + (v - MIN) * step
}

const relation = computed(() => {
  if (a.value < b.value) return `${a.value} < ${b.value}`
  if (a.value > b.value) return `${a.value} > ${b.value}`
  return `${a.value} = ${b.value}`
})

const gap = computed(() => Math.abs(a.value - b.value))
const mid = computed(() => (a.value + b.value) / 2)
const moved = computed(() => x0.value + speed.value * t.value)
const movedClamped = computed(() => Math.max(MIN, Math.min(MAX, moved.value)))
const compareText = computed(() => {
  if (a.value === b.value) return '两数相等'
  const absA = Math.abs(a.value)
  const absB = Math.abs(b.value)
  if (a.value < 0 && b.value < 0) {
    return `两个负数比较，绝对值大的 ${absA > absB ? a.value : b.value} 反而小`
  }
  if (a.value > 0 && b.value > 0) {
    return `两个正数比较，绝对值大的 ${absA > absB ? a.value : b.value} 大`
  }
  if (a.value === 0 || b.value === 0) {
    return `${a.value === 0 ? b.value : a.value} 与 0 比较，正数大于 0，负数小于 0`
  }
  return '异号两数比较，正数大于负数'
})

const points = computed(() => {
  if (tab.value === 'opposite') {
    return [
      { v: a.value, label: `a = ${a.value}`, color: '#3b82f6' },
      { v: -a.value, label: `−a = ${-a.value}`, color: '#f59e0b' }
    ]
  }
  if (tab.value === 'absolute') {
    return [{ v: a.value, label: `a = ${a.value}`, color: '#3b82f6' }]
  }
  if (tab.value === 'move') {
    return [
      { v: x0.value, label: `起点 ${x0.value}`, color: '#64748b' },
      { v: movedClamped.value, label: `位置 ${moved.value}`, color: '#22c55e' }
    ]
  }
  return [
    { v: a.value, label: `a = ${a.value}`, color: '#3b82f6' },
    { v: b.value, label: `b = ${b.value}`, color: '#f59e0b' }
  ]
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">原点、正方向、单位长度；右边的数总比左边的大</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button
        v-for="t in allowedTabs"
        :key="t.value"
        :class="{ on: tab === t.value }"
        @click="tab = t.value"
      >
        {{ t.label }}
      </button>
    </div>

    <svg viewBox="0 0 640 260" role="img" :aria-label="displayTitle">
      <line :x1="X0 - 20" :y1="Y" :x2="X1 + 24" :y2="Y" stroke="#64748b" stroke-width="2" />
      <polygon :points="`${X1 + 24},${Y} ${X1 + 12},${Y - 6} ${X1 + 12},${Y + 6}`" fill="#64748b" />
      <g v-for="v in 17" :key="'tick' + v">
        <line
          :x1="px(v - 9)"
          :y1="v === 9 ? Y - 11 : Y - 5"
          :x2="px(v - 9)"
          :y2="v === 9 ? Y + 11 : Y + 5"
          :stroke="v === 9 ? '#f59e0b' : '#64748b'"
          :stroke-width="v === 9 ? 2 : 1"
        />
        <text :x="px(v - 9)" :y="Y + 26" text-anchor="middle" font-size="11" fill="#94a3b8">
          {{ v - 9 }}
        </text>
      </g>

      <line
        v-if="tab === 'line' || tab === 'compare'"
        :x1="px(Math.min(a, b))"
        :y1="Y - 42"
        :x2="px(Math.max(a, b))"
        :y2="Y - 42"
        stroke="#22c55e"
        stroke-width="2"
      />
      <text
        v-if="tab === 'line' || tab === 'compare'"
        :x="(px(a) + px(b)) / 2"
        :y="Y - 52"
        text-anchor="middle"
        font-size="13"
        fill="#22c55e"
      >
        |a − b| = {{ gap }}
      </text>

      <line
        v-if="tab === 'absolute'"
        :x1="px(0)"
        :y1="Y - 42"
        :x2="px(a)"
        :y2="Y - 42"
        stroke="#22c55e"
        stroke-width="2"
      />
      <text
        v-if="tab === 'absolute'"
        :x="(px(0) + px(a)) / 2"
        :y="Y - 52"
        text-anchor="middle"
        font-size="13"
        fill="#22c55e"
      >
        |a| = {{ Math.abs(a) }}
      </text>

      <line
        v-if="tab === 'move'"
        :x1="px(x0)"
        :y1="Y - 42"
        :x2="px(movedClamped)"
        :y2="Y - 42"
        stroke="#22c55e"
        stroke-width="2"
      />
      <text
        v-if="tab === 'move'"
        :x="(px(x0) + px(movedClamped)) / 2"
        :y="Y - 52"
        text-anchor="middle"
        font-size="13"
        fill="#22c55e"
      >
        {{ speed >= 0 ? '向右' : '向左' }} {{ Math.abs(moved - x0) }} 个单位
      </text>

      <g v-for="(p, i) in points" :key="'pt' + tab + i">
        <circle :cx="px(p.v)" :cy="Y" r="7" :fill="p.color" />
        <text :x="px(p.v)" :y="i % 2 === 0 ? Y - 14 : Y + 46" text-anchor="middle" font-size="13" :fill="p.color">
          {{ p.label }}
        </text>
      </g>

      <circle v-if="tab === 'line'" :cx="px(mid)" :cy="Y" r="4" fill="#22c55e" />
    </svg>

    <div class="formula">
      <template v-if="tab === 'line'">AB = |a − b| = {{ gap }}，中点 = (a + b) ÷ 2 = {{ mid.toFixed(1) }}</template>
      <template v-else-if="tab === 'opposite'">{{ a }} 的相反数是 {{ -a }}，它们到原点的距离相等</template>
      <template v-else-if="tab === 'absolute'">|{{ a }}| = {{ Math.abs(a) }}，绝对值表示到原点的距离</template>
      <template v-else-if="tab === 'compare'">{{ relation }}，{{ compareText }}</template>
      <template v-else>{{ x0 }} + ({{ speed }}) × {{ t }} = {{ moved }}</template>
    </div>

    <div class="sliders">
      <template v-if="tab === 'line' || tab === 'compare'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" :min="MIN" :max="MAX" step="1" /></label>
        <label><span>b = {{ b }}</span><input v-model.number="b" type="range" :min="MIN" :max="MAX" step="1" /></label>
      </template>
      <template v-else-if="tab === 'opposite' || tab === 'absolute'">
        <label><span>a = {{ a }}</span><input v-model.number="a" type="range" :min="MIN" :max="MAX" step="1" /></label>
      </template>
      <template v-else>
        <label><span>起点 = {{ x0 }}</span><input v-model.number="x0" type="range" :min="-6" :max="4" step="1" /></label>
        <label><span>速度（向右为正）= {{ speed }}</span><input v-model.number="speed" type="range" :min="-4" :max="4" step="1" /></label>
        <label><span>时间 t = {{ t }} 秒</span><input v-model.number="t" type="range" min="0" max="8" step="1" /></label>
      </template>
    </div>

    <p class="note">
      数轴三要素缺一不可：原点、正方向、单位长度。数轴上右边的数总比左边的大；两个负数比较，绝对值大的反而小。动点位置 = 起点 + 速度 × 时间（向右为正，向左为负）。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.formula { margin-top: 10px; font-family: Consolas, 'Courier New', monospace; font-size: 15px; color: #fbbf24; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 160px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
@media (max-width: 560px) {
  .sliders label { grid-template-columns: 1fr; gap: 4px; }
  .tabs button { padding: 4px 10px; font-size: 11.5px; }
}
</style>
