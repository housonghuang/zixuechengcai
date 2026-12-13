<script setup lang="ts">
import { computed, ref, watch } from 'vue'

type Tab = 'meaning' | 'convert' | 'rate' | 'discount' | 'target'
const props = defineProps<{ initialTab?: Tab }>()
const tab = ref<Tab>(props.initialTab ?? 'meaning')
const percent = ref(75)
const part = ref(48)
const total = ref(50)
const price = ref(300)
const discount = ref(80)
const principal = ref(5000)
const yearRate = ref(2.5)
const years = ref(2)
const people = ref(50)
const targetRate = ref(80)

watch(total, (v) => {
  if (part.value > v) part.value = v
})

function gcd(x: number, y: number): number {
  x = Math.abs(x)
  y = Math.abs(y)
  while (y) {
    const t = x % y
    x = y
    y = t
  }
  return x || 1
}

const cells = Array.from({ length: 100 }, (_, i) => i)
const fraction = computed(() => {
  const g = gcd(percent.value, 100)
  return { num: percent.value / g, den: 100 / g }
})
const decimal = computed(() => (percent.value / 100).toFixed(2))
const rate = computed(() => (total.value ? (part.value / total.value) * 100 : 0))
const pay = computed(() => (price.value * discount.value) / 100)
const interest = computed(() => (principal.value * yearRate.value * years.value) / 100)
const targetCount = computed(() => Math.round((people.value * targetRate.value) / 100))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">百分数</span>
      <span class="sub">表示一个数是另一个数的百分之几</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'meaning' }" @click="tab = 'meaning'">意义</button>
      <button :class="{ on: tab === 'convert' }" @click="tab = 'convert'">互化</button>
      <button :class="{ on: tab === 'rate' }" @click="tab = 'rate'">百分率</button>
      <button :class="{ on: tab === 'discount' }" @click="tab = 'discount'">折扣与利率</button>
      <button :class="{ on: tab === 'target' }" @click="tab = 'target'">达标线</button>
    </div>

    <svg v-if="tab === 'meaning' || tab === 'convert'" viewBox="0 0 640 360" role="img" aria-label="百分数方格图">
      <g>
        <rect
          v-for="i in cells"
          :key="'c' + i"
          :x="70 + (i % 10) * 28"
          :y="40 + Math.floor(i / 10) * 28"
          width="27"
          height="27"
          rx="3"
          :fill="i < percent ? '#3b82f6' : '#0b1220'"
          stroke="#1e293b"
        />
      </g>
      <text x="70" y="24" font-size="13" fill="#94a3b8">把整个正方形看作 100 份</text>

      <text x="410" y="90" font-size="30" fill="#fbbf24">{{ percent }}%</text>
      <text x="410" y="130" font-size="15" fill="#93c5fd">{{ percent }}% = {{ fraction.num }}/{{ fraction.den }}</text>
      <text x="410" y="165" font-size="15" fill="#93c5fd">{{ percent }}% = {{ decimal }}</text>
      <text x="410" y="210" font-size="13" fill="#94a3b8">涂色 {{ percent }} 格，占总数的 {{ percent }}/100。</text>
    </svg>

    <div v-if="tab === 'convert'" class="rules">
      <span>百分数化小数：去掉 %，小数点向左移动两位</span>
      <span>小数化百分数：小数点向右移动两位，添上 %</span>
      <span>百分数化分数：写成分母 100，再约分</span>
    </div>

    <svg v-else-if="tab === 'rate'" viewBox="0 0 640 300" role="img" aria-label="百分率示意">
      <rect x="70" y="80" width="500" height="60" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="80" :width="(500 * Math.min(100, rate)) / 100" height="60" rx="10" fill="#3b82f6" />
      <text x="320" y="120" text-anchor="middle" font-size="22" fill="#fff">{{ rate.toFixed(1) }}%</text>

      <text x="70" y="185" font-size="14" fill="#93c5fd">部分量 = {{ part }}</text>
      <text x="70" y="215" font-size="14" fill="#93c5fd">总量 = {{ total }}</text>
      <text x="70" y="255" font-size="16" fill="#fbbf24">百分率 = {{ part }} ÷ {{ total }} × 100% = {{ rate.toFixed(1) }}%</text>
    </svg>

    <svg v-else-if="tab === 'discount'" viewBox="0 0 640 340" role="img" aria-label="折扣与利率">
      <text x="70" y="35" font-size="13" fill="#94a3b8">原价 {{ price }} 元 → 现价 {{ pay.toFixed(2) }} 元（{{ discount / 10 }} 折）</text>
      <rect x="70" y="55" width="500" height="50" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="55" width="500" height="50" rx="10" fill="#f59e0b" opacity="0.9" />
      <text x="320" y="86" text-anchor="middle" font-size="16" fill="#fff">原价 {{ price }} 元</text>

      <rect x="70" y="125" width="500" height="50" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="125" :width="(500 * discount) / 100" height="50" rx="10" fill="#3b82f6" />
      <text x="320" y="156" text-anchor="middle" font-size="16" fill="#fff">现价 {{ pay.toFixed(2) }} 元</text>

      <text x="70" y="225" font-size="14" fill="#93c5fd">利息 = 本金 × 利率 × 时间</text>
      <text x="70" y="255" font-size="14" fill="#93c5fd">{{ principal }} × {{ yearRate }}% × {{ years }} = {{ interest.toFixed(2) }} 元</text>
      <text x="70" y="300" font-size="13" fill="#94a3b8">八折表示现价是原价的 80%，不是便宜 8 元。</text>
    </svg>

    <svg v-else viewBox="0 0 640 300" role="img" aria-label="达标线">
      <text x="70" y="35" font-size="13" fill="#94a3b8">{{ people }} 人参加测试，达标率 {{ targetRate }}%，达标 {{ targetCount }} 人</text>
      <rect x="70" y="80" width="500" height="60" rx="10" fill="#0b1220" stroke="#334155" />
      <rect x="70" y="80" :width="(500 * targetRate) / 100" height="60" rx="10" fill="#22c55e" />
      <text x="320" y="120" text-anchor="middle" font-size="20" fill="#fff">{{ targetRate }}%</text>
      <text x="70" y="190" font-size="14" fill="#93c5fd">达标人数 = {{ people }} × {{ targetRate }}% = {{ targetCount }}（人）</text>
      <text x="70" y="225" font-size="14" fill="#93c5fd">把成绩从高到低排列，第 {{ targetCount }} 名的成绩就是达标线。</text>
      <text x="70" y="265" font-size="13" fill="#94a3b8">达标率越高，达标线通常越高。</text>
    </svg>

    <div class="formula">
      <template v-if="tab === 'rate'">{{ part }} ÷ {{ total }} × 100% = {{ rate.toFixed(1) }}%</template>
      <template v-else-if="tab === 'discount'">现价 = {{ price }} × {{ discount }}% = {{ pay.toFixed(2) }} 元</template>
      <template v-else-if="tab === 'target'">{{ people }} × {{ targetRate }}% = {{ targetCount }} 人</template>
      <template v-else>{{ percent }}% = {{ fraction.num }}/{{ fraction.den }} = {{ decimal }}</template>
    </div>

    <div class="sliders">
      <template v-if="tab === 'meaning' || tab === 'convert'">
        <label><span>百分数 = {{ percent }}%</span><input v-model.number="percent" type="range" min="0" max="100" step="5" /></label>
      </template>
      <template v-else-if="tab === 'rate'">
        <label><span>部分量 = {{ part }}</span><input v-model.number="part" type="range" min="0" :max="total" step="1" /></label>
        <label><span>总量 = {{ total }}</span><input v-model.number="total" type="range" min="10" max="100" step="10" /></label>
      </template>
      <template v-else-if="tab === 'discount'">
        <label><span>原价 = {{ price }} 元</span><input v-model.number="price" type="range" min="100" max="1000" step="50" /></label>
        <label><span>折扣 = {{ discount }}%</span><input v-model.number="discount" type="range" min="50" max="100" step="5" /></label>
        <label><span>本金 = {{ principal }} 元</span><input v-model.number="principal" type="range" min="1000" max="10000" step="1000" /></label>
        <label><span>年利率 = {{ yearRate }}%</span><input v-model.number="yearRate" type="range" min="1" max="5" step="0.5" /></label>
        <label><span>存期 = {{ years }} 年</span><input v-model.number="years" type="range" min="1" max="5" step="1" /></label>
      </template>
      <template v-else>
        <label><span>总人数 = {{ people }}</span><input v-model.number="people" type="range" min="20" max="100" step="10" /></label>
        <label><span>达标率 = {{ targetRate }}%</span><input v-model.number="targetRate" type="range" min="50" max="100" step="5" /></label>
      </template>
    </div>

    <p class="note">
      <template v-if="tab === 'meaning' || tab === 'convert'">
        百分数不能带单位；百分数化小数去掉 % 并左移两位，小数化百分数右移两位并添上 %。
      </template>
      <template v-else-if="tab === 'rate'">
        百分率 = 部分量 ÷ 总量 × 100%；部分量 = 总量 × 百分率。
      </template>
      <template v-else-if="tab === 'discount'">
        现价 = 原价 × 折扣；利息 = 本金 × 利率 × 时间。八折表示现价是原价的 80%。
      </template>
      <template v-else>
        达标人数 = 总人数 × 达标率；把成绩从高到低排列，第“达标人数”名的成绩就是达标线。
      </template>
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
.rules { display: grid; gap: 6px; margin-top: 10px; font-size: 12.5px; color: #cbd5e1; }
.rules span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 7px 10px; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 130px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
