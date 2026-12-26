<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialMode?: 'sampling' | 'histogram' | 'summary' }>()
type Tab = 'sampling' | 'histogram' | 'summary'
const tab = ref<Tab>(props.initialMode ?? 'sampling')
watch(
  () => props.initialMode,
  (m) => {
    if (m) tab.value = m
  }
)

/* ---------- 分层抽样 ---------- */
const g1 = ref(500)
const g2 = ref(400)
const g3 = ref(300)
const sampleN = ref(60)

const sampling = computed(() => {
  const total = g1.value + g2.value + g3.value || 1
  const ratio = sampleN.value / total
  const n1 = Math.round(g1.value * ratio)
  const n2 = Math.round(g2.value * ratio)
  const n3 = Math.max(0, sampleN.value - n1 - n2)
  return { total, ratio, n1, n2, n3, bars: [g1.value, g2.value, g3.value] }
})

/* ---------- 频率分布直方图 ---------- */
const bins = [
  { label: '[0,10)', mid: 5, h: 0.01 },
  { label: '[10,20)', mid: 15, h: 0.02 },
  { label: '[20,30)', mid: 25, h: 0.04 },
  { label: '[30,40)', mid: 35, h: 0.02 },
  { label: '[40,50)', mid: 45, h: 0.01 }
]
const hist = computed(() => {
  const freqs = bins.map((b) => b.h * 10)
  const mean = bins.reduce((s, b, i) => s + b.mid * freqs[i], 0)
  let cum = 0
  let median = 25
  for (let i = 0; i < bins.length; i++) {
    if (cum + freqs[i] >= 0.5) {
      const left = Number(bins[i].label.match(/\d+/)?.[0] ?? 0)
      median = left + ((0.5 - cum) / freqs[i]) * 10
      break
    }
    cum += freqs[i]
  }
  return { freqs, mean: mean.toFixed(1), median }
})

/* ---------- 数字特征与数据变换 ---------- */
const base = [1, 2, 3, 4, 5]
const k = ref(2)
const c = ref(1)

const summary = computed(() => {
  const baseMean = base.reduce((a, b) => a + b, 0) / base.length
  const baseVar = base.reduce((a, b) => a + (b - baseMean) ** 2, 0) / base.length
  const data = base.map((x) => k.value * x + c.value)
  const mean = data.reduce((a, b) => a + b, 0) / data.length
  const variance = data.reduce((a, b) => a + (b - mean) ** 2, 0) / data.length
  return {
    baseMean,
    baseVar,
    data,
    mean: mean.toFixed(2),
    variance: variance.toFixed(2),
    std: Math.sqrt(variance).toFixed(2)
  }
})

/* ---------- SVG 坐标辅助 ---------- */
const W = 640
const H = 320
function barX(i: number) {
  return 70 + i * 108
}
function barY(h: number) {
  return 270 - h * 400
}
const fmt = (n: number) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(1))
</script>

<template>
  <div class="m2-anim stats-lab">
    <div class="m2-head">
      <span class="m2-title">统计 · 抽样、直方图与数字特征</span>
      <span class="m2-sub">拖动滑块，观察样本分配、频率分布与数据变换对统计量的影响</span>
    </div>
    <div class="m2-tabs">
      <button :class="{ on: tab === 'sampling' }" @click="tab = 'sampling'">分层抽样</button>
      <button :class="{ on: tab === 'histogram' }" @click="tab = 'histogram'">频率分布直方图</button>
      <button :class="{ on: tab === 'summary' }" @click="tab = 'summary'">数字特征与数据变换</button>
    </div>

    <!-- ===== 分层抽样 ===== -->
    <template v-if="tab === 'sampling'">
      <svg class="m2-svg" :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="分层抽样示意图">
        <line class="m2-axis" x1="50" y1="270" x2="590" y2="270" />
        <line class="m2-axis" x1="50" y1="270" x2="50" y2="30" />
        <text x="20" y="45" font-size="11" fill="#94a3b8">人数</text>
        <rect
          v-for="(cnt, i) in [g1, g2, g3]"
          :key="i"
          :x="barX(i)"
          :y="barY(cnt)"
          width="64"
          :height="270 - barY(cnt)"
          rx="6"
          :fill="['#60a5fa', '#4ade80', '#fbbf24'][i]"
          opacity="0.85"
        />
        <text v-for="(cnt, i) in [g1, g2, g3]" :key="'v' + i" :x="barX(i) + 32" :y="barY(cnt) - 8" text-anchor="middle" font-size="12" fill="#cbd5e1">{{ cnt }}</text>
        <text v-for="(lab, i) in ['高一', '高二', '高三']" :key="'l' + i" :x="barX(i) + 32" y="292" text-anchor="middle" font-size="12" fill="#94a3b8">{{ lab }}</text>
        <!-- 样本分配 -->
        <text x="330" y="46" font-size="12" font-weight="700" fill="#93c5fd">分层抽样结果（样本容量 {{ sampleN }}）</text>
        <text x="330" y="74" font-size="12" fill="#cbd5e1">抽样比 = {{ sampleN }}/{{ sampling.total }} ≈ {{ (sampling.ratio * 100).toFixed(1) }}%</text>
        <text x="330" y="102" font-size="12" fill="#cbd5e1">高一抽 {{ sampling.n1 }} 人，高二抽 {{ sampling.n2 }} 人，高三抽 {{ sampling.n3 }} 人</text>
        <text x="330" y="130" font-size="11" fill="#94a3b8">各层按人数比例分配样本量</text>
      </svg>
      <div class="m2-sliders">
        <label><span>高一（人） = {{ g1 }}</span><input v-model.number="g1" type="range" min="100" max="800" step="50" /></label>
        <label><span>高二（人） = {{ g2 }}</span><input v-model.number="g2" type="range" min="100" max="800" step="50" /></label>
        <label><span>高三（人） = {{ g3 }}</span><input v-model.number="g3" type="range" min="100" max="800" step="50" /></label>
        <label><span>样本容量 n = {{ sampleN }}</span><input v-model.number="sampleN" type="range" min="10" max="200" step="10" /></label>
      </div>
      <div class="m2-readout">
        <span>总体容量 N = {{ sampling.total }}</span>
        <span>抽样比 = {{ (sampling.ratio * 100).toFixed(1) }}%</span>
        <span class="ok-text">高一 {{ sampling.n1 }} 人 / 高二 {{ sampling.n2 }} 人 / 高三 {{ sampling.n3 }} 人</span>
      </div>
      <div class="m2-note">分层随机抽样：当总体由差异明显的几部分组成时，按各层在总体中所占的比例分配样本量，能保证样本结构与总体结构一致，代表性更好。</div>
    </template>

    <!-- ===== 频率分布直方图 ===== -->
    <template v-else-if="tab === 'histogram'">
      <svg class="m2-svg" :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="频率分布直方图">
        <line class="m2-axis" x1="50" y1="270" x2="600" y2="270" />
        <line class="m2-axis" x1="50" y1="270" x2="50" y2="24" />
        <text x="16" y="38" font-size="11" fill="#94a3b8">频率/组距</text>
        <g v-for="(b, i) in bins" :key="b.label">
          <rect :x="barX(i)" :y="barY(b.h)" width="64" :height="270 - barY(b.h)" rx="4" fill="#60a5fa" opacity="0.8" />
          <text :x="barX(i) + 32" :y="barY(b.h) - 8" text-anchor="middle" font-size="11" fill="#cbd5e1">{{ b.h }}</text>
          <text :x="barX(i) + 32" y="292" text-anchor="middle" font-size="11" fill="#94a3b8">{{ b.label }}</text>
        </g>
        <!-- 中位数虚线 -->
        <line
          :x1="50 + ((hist.median - 0) / 50) * 540"
          :y1="24"
          :x2="50 + ((hist.median - 0) / 50) * 540"
          :y2="270"
          stroke="#fbbf24"
          stroke-width="2"
          stroke-dasharray="6 4"
        />
        <text :x="50 + ((Number(hist.median) - 0) / 50) * 540 + 8" y="42" font-size="11" fill="#fbbf24">中位数 ≈ {{ hist.median }}</text>
      </svg>
      <div class="m2-readout">
        <span>组距 = 10</span>
        <span>频率（从左到右）：{{ hist.freqs.join('、') }}</span>
        <span class="ok-text">平均数 ≈ {{ hist.mean }}</span>
        <span class="ok-text">中位数 ≈ {{ hist.median }}</span>
      </div>
      <div class="m2-note">频率分布直方图中，小矩形面积 = 频率，所有小矩形面积之和等于 1；平均数用各组中点值乘对应频率求和估计；中位数是把面积平分成左右两半的横坐标。</div>
    </template>

    <!-- ===== 数字特征 ===== -->
    <template v-else>
      <svg class="m2-svg" :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="数据变换与数字特征">
        <line class="m2-axis" x1="40" y1="190" x2="600" y2="190" />
        <g v-for="(v, i) in summary.data" :key="i">
          <circle :cx="70 + i * 105" :cy="170" r="16" fill="#60a5fa" />
          <text :x="70 + i * 105" :y="175" text-anchor="middle" font-size="12" fill="#ffffff">{{ fmt(v) }}</text>
        </g>
        <text x="40" y="238" font-size="12" fill="#cbd5e1">原始数据：1, 2, 3, 4, 5</text>
        <text x="40" y="262" font-size="12" fill="#cbd5e1">变换后数据：每个数据变为 {{ fmt(k) }}x + {{ fmt(c) }}</text>
        <text x="40" y="290" font-size="12" fill="#93c5fd">平均数：{{ summary.baseMean }} → {{ summary.mean }}</text>
        <text x="320" y="290" font-size="12" fill="#93c5fd">方差：{{ summary.baseVar }} → {{ summary.variance }}</text>
        <text x="40" y="316" font-size="11" fill="#94a3b8">标准差：{{ Math.sqrt(summary.baseVar).toFixed(2) }} → {{ summary.std }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>倍数 k = {{ fmt(k) }}</span><input v-model.number="k" type="range" min="0.5" max="3" step="0.1" /></label>
        <label><span>平移 c = {{ fmt(c) }}</span><input v-model.number="c" type="range" min="-5" max="5" step="0.5" /></label>
      </div>
      <div class="m2-readout">
        <span>平均数 {{ summary.mean }}</span>
        <span>方差 {{ summary.variance }}</span>
        <span>标准差 {{ summary.std }}</span>
        <span class="ok-text">每个数据加 c：平均数 +c，方差不变</span>
        <span class="ok-text">每个数据乘 k：平均数 ×k，方差 ×k²</span>
      </div>
      <div class="m2-note">数据每个都加上同一个常数 c，平均数也加上 c，方差与标准差不变；每个都乘以同一个非零常数 k，平均数乘以 k，方差变为原来的 k² 倍，标准差变为 |k| 倍。</div>
    </template>
  </div>
</template>
