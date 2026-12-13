<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'discount' | 'chengshu' | 'tax' | 'interest'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'discount')

const price = ref(300)
const discount = ref(80)
const base = ref(500)
const cheng = ref(20)
const income = ref(80000)
const taxRate = ref(5)
const principal = ref(5000)
const yearRate = ref(2.75)
const years = ref(3)

const pay = computed(() => (price.value * discount.value) / 100)
const grown = computed(() => (base.value * (100 + cheng.value)) / 100)
const tax = computed(() => (income.value * taxRate.value) / 100)
const interest = computed(() => (principal.value * yearRate.value * years.value) / 100)
const total = computed(() => principal.value + interest.value)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">百分数（二）</span>
      <span class="sub">折扣、成数、税率、利率，都是百分数在生活中的应用</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'discount' }" @click="tab = 'discount'">折扣</button>
      <button :class="{ on: tab === 'chengshu' }" @click="tab = 'chengshu'">成数</button>
      <button :class="{ on: tab === 'tax' }" @click="tab = 'tax'">税率</button>
      <button :class="{ on: tab === 'interest' }" @click="tab = 'interest'">利率</button>
    </div>

    <svg v-if="tab === 'discount'" viewBox="0 0 640 260" role="img" aria-label="折扣">
      <text x="70" y="30" font-size="13" fill="#94a3b8">原价 {{ price }} 元，打 {{ discount / 10 }} 折</text>
      <rect x="70" y="55" width="500" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="55" width="500" height="55" rx="10" fill="#f59e0b" />
      <text x="320" y="89" text-anchor="middle" font-size="16" fill="#fff">原价 {{ price }} 元</text>

      <rect x="70" y="130" width="500" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="130" :width="(500 * discount) / 100" height="55" rx="10" fill="#3b82f6" />
      <text x="320" y="164" text-anchor="middle" font-size="16" fill="#fff">现价 {{ pay.toFixed(2) }} 元</text>
      <text x="70" y="225" font-size="16" fill="#fbbf24">现价 = {{ price }} × {{ discount }}% = {{ pay.toFixed(2) }} 元</text>
    </svg>

    <svg v-else-if="tab === 'chengshu'" viewBox="0 0 640 240" role="img" aria-label="成数">
      <text x="70" y="35" font-size="13" fill="#94a3b8">去年 {{ base }} 吨，今年增产 {{ cheng / 10 }} 成</text>
      <rect x="70" y="70" width="400" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="70" width="400" height="55" rx="10" fill="#64748b" />
      <text x="270" y="104" text-anchor="middle" font-size="15" fill="#fff">去年 {{ base }} 吨</text>
      <rect x="70" y="150" width="400" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="150" :width="(400 * (100 + cheng)) / 100" height="55" rx="10" fill="#22c55e" />
      <text x="270" y="184" text-anchor="middle" font-size="15" fill="#fff">今年 {{ grown.toFixed(2) }} 吨</text>
      <text x="70" y="235" font-size="15" fill="#fbbf24">今年 = {{ base }} × (1 + {{ cheng }}%) = {{ grown.toFixed(2) }} 吨</text>
    </svg>

    <svg v-else-if="tab === 'tax'" viewBox="0 0 640 240" role="img" aria-label="税率">
      <text x="70" y="35" font-size="13" fill="#94a3b8">收入 {{ income }} 元，税率 {{ taxRate }}%</text>
      <rect x="70" y="70" width="500" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="70" width="500" height="55" rx="10" fill="#64748b" />
      <text x="320" y="104" text-anchor="middle" font-size="15" fill="#fff">收入 {{ income }} 元</text>
      <rect x="70" y="150" width="500" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="150" :width="(500 * taxRate) / 100" height="55" rx="10" fill="#f59e0b" />
      <text x="320" y="184" text-anchor="middle" font-size="15" fill="#fff">应纳税 {{ tax.toFixed(2) }} 元</text>
      <text x="70" y="235" font-size="15" fill="#fbbf24">应纳税额 = {{ income }} × {{ taxRate }}% = {{ tax.toFixed(2) }} 元</text>
    </svg>

    <svg v-else viewBox="0 0 640 240" role="img" aria-label="利率">
      <text x="70" y="35" font-size="13" fill="#94a3b8">本金 {{ principal }} 元，年利率 {{ yearRate }}%，存 {{ years }} 年</text>
      <rect x="70" y="70" width="500" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="70" width="500" height="55" rx="10" fill="#64748b" />
      <text x="320" y="104" text-anchor="middle" font-size="15" fill="#fff">本金 {{ principal }} 元</text>
      <rect x="70" y="150" width="500" height="55" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="150" :width="(500 * (principal + interest)) / (principal + interest || 1)" height="55" rx="10" fill="#3b82f6" />
      <text x="320" y="184" text-anchor="middle" font-size="15" fill="#fff">本息和 {{ total.toFixed(2) }} 元</text>
      <text x="70" y="235" font-size="15" fill="#fbbf24">利息 = {{ principal }} × {{ yearRate }}% × {{ years }} = {{ interest.toFixed(2) }} 元</text>
    </svg>

    <div class="sliders">
      <template v-if="tab === 'discount'">
        <label><span>原价 = {{ price }} 元</span><input v-model.number="price" type="range" min="100" max="1000" step="50" /></label>
        <label><span>折扣 = {{ discount }}%</span><input v-model.number="discount" type="range" min="50" max="100" step="5" /></label>
      </template>
      <template v-else-if="tab === 'chengshu'">
        <label><span>去年产量 = {{ base }}</span><input v-model.number="base" type="range" min="100" max="1000" step="100" /></label>
        <label><span>增产 = {{ cheng }}%</span><input v-model.number="cheng" type="range" min="-30" max="50" step="5" /></label>
      </template>
      <template v-else-if="tab === 'tax'">
        <label><span>收入 = {{ income }} 元</span><input v-model.number="income" type="range" min="10000" max="100000" step="10000" /></label>
        <label><span>税率 = {{ taxRate }}%</span><input v-model.number="taxRate" type="range" min="1" max="20" step="1" /></label>
      </template>
      <template v-else>
        <label><span>本金 = {{ principal }} 元</span><input v-model.number="principal" type="range" min="1000" max="10000" step="1000" /></label>
        <label><span>年利率 = {{ yearRate }}%</span><input v-model.number="yearRate" type="range" min="1" max="5" step="0.25" /></label>
        <label><span>存期 = {{ years }} 年</span><input v-model.number="years" type="range" min="1" max="5" step="1" /></label>
      </template>
    </div>

    <p class="note">
      折扣：现价 = 原价 × 折扣；成数：增产用 1 + 成数，减产用 1 - 成数；税率：应纳税额 = 收入 × 税率；利率：利息 = 本金 × 利率 × 时间。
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
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 150px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
