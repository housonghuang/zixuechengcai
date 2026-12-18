<script setup lang="ts">
import { computed, ref } from 'vue'

const tab = ref<'energy' | 'temperature' | 'ph' | 'substrate'>('energy')

const temp = ref(37)
const ph = ref(7)
const enzyme = ref<'saliva' | 'pepsin' | 'trypsin'>('saliva')
const substrate = ref(50)

const tempActivity = computed(() => {
  const t = temp.value
  if (t <= 0) return 0
  if (t >= 80) return 0
  if (t <= 37) return Math.round((t / 37) * 100)
  return Math.round(Math.max(0, 100 - ((t - 37) / 43) * 100))
})
const tempState = computed(() => {
  if (temp.value <= 10) return { text: '低温：酶活性受到抑制，但空间结构稳定；温度回升后活性可恢复。', cls: 'cool' }
  if (temp.value >= 60) return { text: '高温：酶的空间结构遭到破坏，变性失活，降温后活性不能恢复。', cls: 'hot' }
  if (temp.value >= 30 && temp.value <= 42) return { text: '接近人体体温，酶活性较高；人体内酶的最适温度约为 37℃。', cls: 'ok' }
  return { text: '温度偏离最适范围，酶活性下降。', cls: 'mid' }
})

const enzymeInfo = {
  saliva: { name: '唾液淀粉酶', optimal: 6.8, width: 2.2 },
  pepsin: { name: '胃蛋白酶', optimal: 1.8, width: 1.1 },
  trypsin: { name: '胰蛋白酶', optimal: 8.0, width: 1.6 }
} as const

const phActivity = computed(() => {
  const info = enzymeInfo[enzyme.value]
  const diff = Math.abs(ph.value - info.optimal)
  return Math.round(Math.max(0, 100 * Math.exp(-(diff * diff) / (2 * info.width * info.width))))
})
const phState = computed(() => {
  const info = enzymeInfo[enzyme.value]
  if (ph.value < info.optimal - 1.5) return { text: '偏酸：过酸会使酶空间结构破坏而失活。', cls: 'hot' }
  if (ph.value > info.optimal + 1.5) return { text: '偏碱：过碱会使酶空间结构破坏而失活。', cls: 'hot' }
  return { text: `接近${info.name}的最适 pH（约 ${info.optimal}）。`, cls: 'ok' }
})

const substrateRate = computed(() => Math.round((100 * substrate.value) / (35 + substrate.value)))

const tempCurve = computed(() => {
  const pts: string[] = []
  for (let t = 0; t <= 80; t += 2) {
    const y = t <= 37 ? t / 37 : Math.max(0, 1 - (t - 37) / 43)
    pts.push(`${40 + t * 5},${180 - y * 130}`)
  }
  return pts.join(' ')
})
const phCurves = computed(() => {
  const out: Record<string, string> = {}
  for (const key of ['saliva', 'pepsin', 'trypsin'] as const) {
    const info = enzymeInfo[key]
    const pts: string[] = []
    for (let p = 0; p <= 14; p += 0.25) {
      const y = Math.exp(-((p - info.optimal) ** 2) / (2 * info.width * info.width))
      pts.push(`${40 + p * 36},${180 - y * 130}`)
    }
    out[key] = pts.join(' ')
  }
  return out
})
const substrateCurve = computed(() => {
  const pts: string[] = []
  for (let s = 0; s <= 100; s += 2) {
    const y = s / (35 + s)
    pts.push(`${40 + s * 5},${180 - y * 130}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">酶的作用机理与影响因素</span>
      <span class="sub">切换主题，拖动滑块观察酶活性变化</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'energy' }" @click="tab = 'energy'">活化能</button>
      <button :class="{ on: tab === 'temperature' }" @click="tab = 'temperature'">温度</button>
      <button :class="{ on: tab === 'ph' }" @click="tab = 'ph'">pH</button>
      <button :class="{ on: tab === 'substrate' }" @click="tab = 'substrate'">底物浓度</button>
    </div>

    <!-- 活化能 -->
    <template v-if="tab === 'energy'">
      <svg viewBox="0 0 520 230" role="img" aria-label="酶降低活化能示意图" class="wide-svg">
        <line x1="50" y1="190" x2="490" y2="190" stroke="#475569" stroke-width="2" />
        <text x="492" y="208" text-anchor="end" font-size="11" fill="#94a3b8">反应进程 →</text>
        <text x="26" y="40" font-size="11" fill="#94a3b8">能量</text>

        <line x1="70" y1="160" x2="150" y2="160" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3" />
        <line x1="360" y1="120" x2="460" y2="120" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3" />
        <text x="70" y="180" font-size="11" fill="#cbd5e1">反应物</text>
        <text x="388" y="112" font-size="11" fill="#cbd5e1">生成物</text>

        <!-- 无催化剂 -->
        <path d="M150 160 C 210 30, 280 30, 340 120 L360 120" fill="none" stroke="#f87171" stroke-width="3" />
        <!-- 无机催化剂 -->
        <path d="M150 160 C 210 70, 280 70, 340 120 L360 120" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="7 4" />
        <!-- 酶 -->
        <path d="M150 160 C 210 105, 280 105, 340 120 L360 120" fill="none" stroke="#4ade80" stroke-width="3" />

        <text x="262" y="42" font-size="11" fill="#fca5a5">无催化剂：活化能高</text>
        <text x="300" y="86" font-size="11" fill="#fde68a">无机催化剂：活化能较低</text>
        <text x="300" y="138" font-size="11" fill="#86efac">酶：活化能最低</text>
      </svg>
      <div class="cards">
        <div class="box">
          <b>活化能</b>
          <p>分子从常态转变为容易发生化学反应的活跃状态所需要的能量。酶能显著降低化学反应的活化能，使反应在温和条件下快速进行。</p>
        </div>
        <div class="box">
          <b>酶不提供能量</b>
          <p>酶只降低活化能、加快反应速率，不改变反应的平衡点，反应前后酶的化学性质和数量不变。</p>
        </div>
        <div class="box">
          <b>高效性</b>
          <p>与无机催化剂相比，酶降低活化能的作用更显著，催化效率更高。</p>
        </div>
      </div>
    </template>

    <!-- 温度 -->
    <template v-else-if="tab === 'temperature'">
      <div class="slider-row">
        <label>
          温度：<b>{{ temp }} ℃</b>
          <input v-model.number="temp" type="range" min="0" max="80" step="1" />
        </label>
        <div class="meter">
          <span>相对活性</span>
          <div class="track"><i :style="{ width: tempActivity + '%', background: tempState.cls === 'hot' ? '#f87171' : '#38bdf8' }"></i></div>
          <b>{{ tempActivity }}%</b>
        </div>
      </div>
      <svg viewBox="0 0 460 210" role="img" aria-label="温度对酶活性影响曲线" class="wide-svg">
        <line x1="40" y1="180" x2="440" y2="180" stroke="#475569" stroke-width="1.5" />
        <line x1="40" y1="180" x2="40" y2="36" stroke="#475569" stroke-width="1.5" />
        <text x="440" y="198" text-anchor="end" font-size="11" fill="#94a3b8">温度 / ℃</text>
        <text x="16" y="34" font-size="11" fill="#94a3b8">活性</text>
        <polyline :points="tempCurve" fill="none" stroke="#38bdf8" stroke-width="3" />
        <line :x1="40 + temp * 5" y1="180" :x2="40 + temp * 5" :y2="180 - (tempActivity / 100) * 130" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle :cx="40 + temp * 5" :cy="180 - (tempActivity / 100) * 130" r="6" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
        <text x="70" y="40" font-size="11" fill="#86efac">最适温度约 37℃</text>
      </svg>
      <div class="state" :class="tempState.cls">{{ tempState.text }}</div>
    </template>

    <!-- pH -->
    <template v-else-if="tab === 'ph'">
      <div class="slider-row">
        <label>
          pH：<b>{{ ph }}</b>
          <input v-model.number="ph" type="range" min="0" max="14" step="0.5" />
        </label>
        <div class="meter">
          <span>{{ enzymeInfo[enzyme].name }} 相对活性</span>
          <div class="track"><i :style="{ width: phActivity + '%', background: phActivity > 60 ? '#34d399' : '#fbbf24' }"></i></div>
          <b>{{ phActivity }}%</b>
        </div>
      </div>
      <div class="picks">
        <button :class="{ on: enzyme === 'pepsin' }" @click="enzyme = 'pepsin'">胃蛋白酶（最适 pH≈1.8）</button>
        <button :class="{ on: enzyme === 'saliva' }" @click="enzyme = 'saliva'">唾液淀粉酶（最适 pH≈6.8）</button>
        <button :class="{ on: enzyme === 'trypsin' }" @click="enzyme = 'trypsin'">胰蛋白酶（最适 pH≈8.0）</button>
      </div>
      <svg viewBox="0 0 560 210" role="img" aria-label="pH 对酶活性影响曲线" class="wide-svg">
        <line x1="40" y1="180" x2="540" y2="180" stroke="#475569" stroke-width="1.5" />
        <line x1="40" y1="180" x2="40" y2="36" stroke="#475569" stroke-width="1.5" />
        <text x="540" y="198" text-anchor="end" font-size="11" fill="#94a3b8">pH</text>
        <text x="16" y="34" font-size="11" fill="#94a3b8">活性</text>
        <polyline :points="phCurves.pepsin" fill="none" stroke="#f87171" stroke-width="2" :opacity="enzyme === 'pepsin' ? 1 : 0.3" />
        <polyline :points="phCurves.saliva" fill="none" stroke="#38bdf8" stroke-width="2" :opacity="enzyme === 'saliva' ? 1 : 0.3" />
        <polyline :points="phCurves.trypsin" fill="none" stroke="#a78bfa" stroke-width="2" :opacity="enzyme === 'trypsin' ? 1 : 0.3" />
        <line :x1="40 + ph * 36" y1="180" :x2="40 + ph * 36" :y2="180 - (phActivity / 100) * 130" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle :cx="40 + ph * 36" :cy="180 - (phActivity / 100) * 130" r="6" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
        <text x="50" y="50" font-size="10" fill="#fca5a5">胃蛋白酶</text>
        <text x="230" y="62" font-size="10" fill="#7dd3fc">唾液淀粉酶</text>
        <text x="360" y="78" font-size="10" fill="#c4b5fd">胰蛋白酶</text>
      </svg>
      <div class="state" :class="phState.cls">{{ phState.text }}</div>
    </template>

    <!-- 底物浓度 -->
    <template v-else>
      <div class="slider-row">
        <label>
          底物浓度：<b>{{ substrate }}</b>
          <input v-model.number="substrate" type="range" min="0" max="100" step="1" />
        </label>
        <div class="meter">
          <span>反应速率（相对值）</span>
          <div class="track"><i :style="{ width: substrateRate + '%', background: '#34d399' }"></i></div>
          <b>{{ substrateRate }}%</b>
        </div>
      </div>
      <svg viewBox="0 0 460 210" role="img" aria-label="底物浓度对酶促反应速率影响曲线" class="wide-svg">
        <line x1="40" y1="180" x2="440" y2="180" stroke="#475569" stroke-width="1.5" />
        <line x1="40" y1="180" x2="40" y2="36" stroke="#475569" stroke-width="1.5" />
        <text x="440" y="198" text-anchor="end" font-size="11" fill="#94a3b8">底物浓度</text>
        <text x="16" y="34" font-size="11" fill="#94a3b8">速率</text>
        <polyline :points="substrateCurve" fill="none" stroke="#34d399" stroke-width="3" />
        <line :x1="40 + substrate * 5" y1="180" :x2="40 + substrate * 5" :y2="180 - (substrateRate / 100) * 130" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle :cx="40 + substrate * 5" :cy="180 - (substrateRate / 100) * 130" r="6" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
        <text x="250" y="44" font-size="11" fill="#86efac">酶数量有限 → 达到饱和后速率不再增加</text>
      </svg>
      <div class="state ok">
        在酶量一定、其他条件适宜时，底物浓度较低时反应速率随底物浓度增大而加快；底物充足后，受酶数量和活性限制，反应速率达到最大值后不再增加。
      </div>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.wide-svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 10px;
}
.cards b {
  color: #93c5fd;
  font-size: 13px;
}
.cards p {
  margin: 6px 0 0;
  color: #cbd5e1;
  font-size: 12px;
  line-height: 1.75;
}
.slider-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 10px;
}
.slider-row label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: #cbd5e1;
}
.slider-row label b {
  color: #fbbf24;
}
.slider-row input {
  accent-color: #38bdf8;
}
.meter {
  display: grid;
  grid-template-columns: auto 1fr 48px;
  gap: 8px;
  align-items: center;
  font-size: 11.5px;
  color: #94a3b8;
}
.meter b {
  color: #fbbf24;
  font-family: Consolas, monospace;
  text-align: right;
}
.track {
  height: 12px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
}
.track i {
  display: block;
  height: 100%;
  border-radius: 999px;
  transition: width 0.2s ease;
}
.picks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.state {
  margin-top: 10px;
  font-size: 12.5px;
  line-height: 1.7;
  border-radius: 10px;
  padding: 9px 12px;
  border: 1px solid #334155;
  background: #0b1220;
  color: #cbd5e1;
}
.state.ok {
  background: #052e16;
  border-color: #166534;
  color: #bbf7d0;
}
.state.cool {
  background: #0e2a3a;
  border-color: #0e7490;
  color: #bae6fd;
}
.state.hot {
  background: #450a0a;
  border-color: #991b1b;
  color: #fecaca;
}
.state.mid {
  background: #422006;
  border-color: #92400e;
  color: #fde68a;
}
@media (max-width: 720px) {
  .cards,
  .slider-row {
    grid-template-columns: 1fr;
  }
}
</style>
