<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'sign' | 'classify'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'sign', label: '正负数与相反意义的量' },
  { value: 'classify', label: '有理数的分类' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'sign')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '正负数与有理数实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5200, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})

/* ---------- 相反意义的量 ---------- */
type Scenario = 'temp' | 'altitude' | 'money'
const scenarios: { value: Scenario; label: string; unit: string; positive: string; negative: string }[] = [
  { value: 'temp', label: '温度', unit: '℃', positive: '零上', negative: '零下' },
  { value: 'altitude', label: '海拔', unit: 'm', positive: '高于海平面', negative: '低于海平面' },
  { value: 'money', label: '收支', unit: '元', positive: '收入', negative: '支出' }
]
const scenario = ref<Scenario>('temp')
const value = ref(4)
const shownVal = computed(() => (playing.value ? Math.round(-10 + 20 * pingPong(t.value)) : value.value))
const sc = computed(() => scenarios.find((s) => s.value === scenario.value)!)
const signed = computed(() => {
  const v = shownVal.value
  if (v > 0) return `+${v}`
  return String(v).replace('-', '−')
})
const scaleY = (v: number) => 40 + ((10 - v) / 20) * 190

/* ---------- 有理数分类 ---------- */
type CatKey = 'posInt' | 'zero' | 'negInt' | 'posFrac' | 'negFrac'
const CATS: { key: CatKey; label: string; color: string }[] = [
  { key: 'posInt', label: '正整数', color: '#60a5fa' },
  { key: 'zero', label: '0', color: '#94a3b8' },
  { key: 'negInt', label: '负整数', color: '#f87171' },
  { key: 'posFrac', label: '正分数', color: '#34d399' },
  { key: 'negFrac', label: '负分数', color: '#c084fc' }
]
interface NumItem {
  label: string
  value: number
  cat: CatKey
}
const numbers: NumItem[] = [
  { label: '−7', value: -7, cat: 'negInt' },
  { label: '0', value: 0, cat: 'zero' },
  { label: '3.14', value: 3.14, cat: 'posFrac' },
  { label: '−2/3', value: -0.67, cat: 'negFrac' },
  { label: '2024', value: 4, cat: 'posInt' },
  { label: '5', value: 5, cat: 'posInt' },
  { label: '−0.5', value: -0.5, cat: 'negFrac' },
  { label: '2/7', value: 0.29, cat: 'posFrac' }
]
const cat = ref<CatKey>('posInt')
const shownCat = computed<CatKey>(() => {
  if (!playing.value) return cat.value
  return CATS[Math.floor(t.value * CATS.length) % CATS.length].key
})
const activeCat = computed(() => CATS.find((c) => c.key === shownCat.value)!)
const catItems = computed(() => numbers.filter((n) => n.cat === shownCat.value))
const nlPx = (v: number) => 70 + ((Math.max(-8, Math.min(8, v)) + 8) / 16) * 500
const catX = (key: CatKey) => 106 + CATS.findIndex((c) => c.key === key) * 104
const catCount = (key: CatKey) => numbers.filter((n) => n.cat === key).length
const numericPos = (n: NumItem) => (n.label === '2024' ? 7.4 : n.label === '−7' ? -7 : n.value)
</script>

<template>
  <div class="player jm1-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">用温度计、海拔和数轴感受正负数与有理数分类</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <!-- 正负数与相反意义的量 -->
    <template v-if="tab === 'sign'">
      <div class="picks">
        <button v-for="s in scenarios" :key="s.value" type="button" :class="{ on: scenario === s.value }" @click="scenario = s.value">
          {{ s.label }}
        </button>
      </div>
      <div class="formula">以 0 为基准：{{ sc.positive }}记为正，{{ sc.negative }}记为负；当前记作 {{ signed }} {{ sc.unit }}</div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="正负数与相反意义的量动态演示">
        <template v-if="scenario === 'temp'">
          <text x="60" y="34" font-size="13" fill="var(--j1-blue)">温度计：0℃ 是零上与零下的分界</text>
          <rect x="150" y="42" width="34" height="210" rx="17" class="lab-panel" stroke="var(--j1-border)" stroke-width="2" />
          <circle cx="167" cy="252" r="24" class="lab-panel" stroke="var(--j1-border)" stroke-width="2" />
          <line :x1="167" :y1="scaleY(shownVal)" :x2="167" y2="252" :stroke="shownVal >= 0 ? '#f87171' : '#60a5fa'" stroke-width="14" stroke-linecap="round" />
          <circle cx="167" cy="252" r="15" :fill="shownVal >= 0 ? '#f87171' : '#60a5fa'" />
          <g v-for="v in [10, 5, 0, -5, -10]" :key="v">
            <line x1="184" :y1="scaleY(v)" x2="204" :y2="scaleY(v)" class="lab-axis" />
            <text x="212" :y="scaleY(v) + 4" font-size="11" class="lab-muted">{{ v }}℃</text>
          </g>
          <text x="300" y="104" font-size="26" :fill="shownVal > 0 ? 'var(--j1-red)' : shownVal < 0 ? 'var(--j1-blue)' : 'var(--j1-amber)'">{{ signed }} ℃</text>
          <text x="300" y="142" font-size="13">{{ shownVal > 0 ? '零上温度，记为正数' : shownVal < 0 ? '零下温度，记为负数' : '0℃ 既不是零上也不是零下' }}</text>
        </template>

        <template v-else-if="scenario === 'altitude'">
          <text x="60" y="34" font-size="13" fill="var(--j1-blue)">海拔：海平面记为 0 m，高于海平面为正、低于为负</text>
          <line x1="80" :y1="scaleY(0)" x2="580" :y2="scaleY(0)" class="lab-green lab-dash" />
          <text x="586" :y="scaleY(0) + 4" font-size="11" class="lab-muted">海平面 0 m</text>
          <polygon points="80,250 190,128 290,180 400,154 520,250" class="lab-area" stroke="var(--j1-blue)" stroke-width="2" />
          <line x1="330" :y1="scaleY(0)" :x2="330" :y2="scaleY(shownVal)" class="lab-amber" stroke-width="3" />
          <circle cx="330" :cy="scaleY(shownVal)" r="7" :class="shownVal >= 0 ? 'lab-dot-red' : 'lab-dot-blue'" />
          <text x="344" :y="scaleY(shownVal) - 10" font-size="13" :fill="shownVal > 0 ? 'var(--j1-red)' : shownVal < 0 ? 'var(--j1-blue)' : 'var(--j1-amber)'">{{ signed }} m</text>
          <text x="430" y="112" font-size="12" class="lab-muted">{{ shownVal > 0 ? '高于海平面 ' + shownVal + ' m' : shownVal < 0 ? '低于海平面 ' + -shownVal + ' m' : '与海平面等高' }}</text>
        </template>

        <template v-else>
          <text x="60" y="34" font-size="13" fill="var(--j1-blue)">收支：收入记为正，支出记为负</text>
          <line x1="80" y1="170" x2="580" y2="170" class="lab-axis" stroke-width="2.5" />
          <line x1="320" y1="70" x2="320" y2="246" class="lab-amber lab-dash" />
          <text x="320" y="62" text-anchor="middle" font-size="12" class="lab-muted">基准 0 元</text>
          <rect
            v-if="shownVal >= 0"
            :x="320"
            :y="126"
            :width="shownVal * 22"
            height="46"
            rx="8"
            class="lab-area-green"
            stroke="var(--j1-green)"
            stroke-width="2"
          />
          <rect
            v-else
            :x="320 - -shownVal * 22"
            :y="126"
            :width="-shownVal * 22"
            height="46"
            rx="8"
            class="lab-area-red"
            stroke="var(--j1-red)"
            stroke-width="2"
          />
          <text x="320" y="206" text-anchor="middle" font-size="16" :fill="shownVal > 0 ? 'var(--j1-green)' : shownVal < 0 ? 'var(--j1-red)' : 'var(--j1-amber)'">
            {{ shownVal > 0 ? '收入 ' + shownVal + ' 元，记作 ' + signed : shownVal < 0 ? '支出 ' + -shownVal + ' 元，记作 ' + signed : '没有收入也没有支出，记作 0' }}
          </text>
        </template>
      </svg>
      <div class="sliders">
        <label><span>{{ sc.label }}变化量 = {{ signed }} {{ sc.unit }}</span><input v-model.number="value" type="range" min="-10" max="10" step="1" /></label>
      </div>
      <div class="readout">
        <span>{{ signed }} {{ sc.unit }}</span>
        <span>{{ sc.positive }}为正</span>
        <span>{{ sc.negative }}为负</span>
        <span>0 既不是正数也不是负数</span>
      </div>
      <p class="note">用正负数表示相反意义的量，先找基准（记作 0），再看向哪个方向变化、变化多少；0 是正数和负数的分界。</p>
    </template>

    <!-- 有理数分类 -->
    <template v-else>
      <div class="picks">
        <button v-for="c in CATS" :key="c.key" type="button" :class="{ on: shownCat === c.key }" @click="cat = c.key">
          {{ c.label }}
        </button>
      </div>
      <div class="formula">当前分类：{{ activeCat.label }}（{{ catItems.length }} 个）{{ activeCat.key === 'posFrac' || activeCat.key === 'negFrac' ? '：有限小数和循环小数都可以化成分数' : '' }}</div>
      <svg class="lab-svg" viewBox="0 0 640 290" role="img" aria-label="有理数分类与数轴动态演示">
        <text x="60" y="32" font-size="13" fill="var(--j1-blue)">有理数 = 整数 + 分数；整数和分数都可以在数轴上找到对应的点</text>
        <rect x="42" y="54" width="556" height="46" rx="12" class="lab-panel" />
        <text x="320" y="82" text-anchor="middle" font-size="14" fill="var(--j1-amber)">有理数</text>
        <line x1="320" y1="100" x2="180" y2="132" class="lab-axis" />
        <line x1="320" y1="100" x2="460" y2="132" class="lab-axis" />
        <rect x="92" y="132" width="176" height="40" rx="10" class="lab-panel" />
        <rect x="372" y="132" width="176" height="40" rx="10" class="lab-panel" />
        <text x="180" y="157" text-anchor="middle" font-size="13" fill="var(--j1-blue)">整数</text>
        <text x="460" y="157" text-anchor="middle" font-size="13" fill="var(--j1-green)">分数</text>
        <g v-for="(c, i) in CATS" :key="'box' + c.key">
          <rect
            :x="60 + i * 104"
            y="196"
            width="92"
            height="42"
            rx="9"
            class="lab-panel"
            :stroke="shownCat === c.key ? c.color : 'var(--j1-border)'"
            :stroke-width="shownCat === c.key ? 2.5 : 1"
            :fill="shownCat === c.key ? 'var(--j1-panel2)' : 'var(--j1-panel)'"
          />
          <circle :cx="76 + i * 104" cy="217" r="4" :fill="c.color" />
          <text :x="106 + i * 104" y="221" text-anchor="middle" font-size="11" :fill="shownCat === c.key ? c.color : 'var(--j1-text)'">{{ c.label }} {{ catCount(c.key) }}</text>
        </g>
        <line x1="60" y1="266" x2="580" y2="266" class="lab-axis" />
        <g v-for="q in numbers" :key="'np' + q.label">
          <circle
            :cx="nlPx(numericPos(q))"
            cy="266"
            :r="q.cat === shownCat ? 7 : 4.5"
            :class="q.cat === shownCat ? 'lab-dot-amber' : q.cat === 'negInt' || q.cat === 'negFrac' ? 'lab-dot-blue' : 'lab-dot-green'"
          />
          <text
            v-if="q.cat === shownCat"
            :x="nlPx(numericPos(q))"
            y="286"
            text-anchor="middle"
            font-size="11"
            fill="var(--j1-amber)"
          >{{ q.label }}</text>
        </g>
        <circle :cx="catX(shownCat)" cy="217" :r="26 + 4 * Math.abs(Math.sin(t * Math.PI * 2))" fill="none" :stroke="activeCat.color" stroke-width="2" opacity="0.55" />
      </svg>
      <div class="readout">
        <span v-for="c in CATS" :key="'ro' + c.key">{{ c.label }}：{{ numbers.filter((n) => n.cat === c.key).map((n) => n.label).join('、') || '无' }}</span>
      </div>
      <p class="note">有理数按定义分为整数和分数：整数包括正整数、0、负整数；分数包括正分数和负分数。有限小数和循环小数都是分数，π 不是有理数。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
