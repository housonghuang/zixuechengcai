<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { coachVisuals, type CoachVisual } from './coachVisuals'
import { pingPong } from './useLabLoop'

const props = defineProps<{
  lessonId: string
  tabIndex: number
  step: number
  progress: number
  playing: boolean
}>()

const visual = computed<CoachVisual>(() => {
  const list = coachVisuals[props.lessonId] ?? []
  return list[props.tabIndex] ?? list[0] ?? { kind: 'radical', mode: 'concept', caption: '动态示意', param: 4 }
})
const param = ref(0)
watch(
  () => [props.lessonId, props.tabIndex] as const,
  () => {
    param.value = visual.value.param ?? 0
  },
  { immediate: true }
)

const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const p = computed(() => (props.playing ? pingPong(props.progress) : 0.65))
const pulseR = computed(() => 5 + (props.playing ? 2 * Math.abs(Math.sin(props.progress * Math.PI * 2)) : 0))

const sliderCfg = computed<{ min: number; max: number; step: number; label: string }>(() => {
  const k = visual.value.kind
  if (k === 'radical') return { min: 2, max: 12, step: 1, label: '被开方数 n' }
  if (k === 'pyth') return { min: 3, max: 9, step: 1, label: '直角边 a' }
  if (k === 'quad') return visual.value.mode === 'polygon'
    ? { min: 3, max: 8, step: 1, label: '边数 n' }
    : { min: 20, max: 120, step: 5, label: '顶角 / 夹角' }
  if (k === 'func') return { min: -4, max: 4, step: 1, label: '自变量 x' }
  if (k === 'linear') return { min: -3, max: 3, step: 1, label: '斜率 k' }
  return { min: 2, max: 9, step: 1, label: '数据上限' }
})

/* ================= 二次根式 ================= */
const radical = computed(() => {
  const n = clamp(Math.round(visual.value.mode === 'concept' && props.playing ? 2 + Math.round(10 * p.value) : param.value), 2, 12)
  return { n, root: Math.sqrt(n), squared: n * n, cells: Array.from({ length: n }, (_, i) => i) }
})

/* ================= 勾股定理 ================= */
const pyth = computed(() => {
  const a = clamp(Math.round(param.value), 3, 9)
  const b = visual.value.mode === 'converse' ? a + 1 : 4
  const c = Math.hypot(a, b)
  return { a, b, c, a2: a * a, b2: b * b, c2: c * c, sum: a * a + b * b }
})

/* ================= 四边形 ================= */
const quad = computed(() => {
  const mode = visual.value.mode
  if (mode === 'polygon') {
    const n = clamp(Math.round(param.value), 3, 8)
    const R = 74
    const pts = Array.from({ length: n }, (_, i) => {
      const ang = (-90 + (360 / n) * i) * (Math.PI / 180)
      return { x: 170 + R * Math.cos(ang), y: 112 + R * Math.sin(ang) }
    })
    return { n, pts, inner: (n - 2) * 180, outer: 360 }
  }
  const angle = clamp(Math.round(param.value), 20, 120)
  const isRect = mode === 'rectangle'
  const isRhombus = mode === 'rhombus' || mode === 'square' || mode === 'topic'
  const w = isRect ? 130 : 118
  const h = mode === 'square' ? 118 : 82
  const skew = isRhombus ? 26 : 14
  return {
    n: 4,
    angle,
    w,
    h,
    skew,
    pts: [
      { x: 80, y: 180 },
      { x: 80 + w, y: 180 },
      { x: 80 + w + skew, y: 52 },
      { x: 80 + skew, y: 52 }
    ],
    diagonal: mode === 'rhombus' || mode === 'square' || mode === 'topic',
    right: isRect || mode === 'square'
  }
})

/* ================= 函数 ================= */
const func = computed(() => {
  const x = clamp(Math.round(param.value), -4, 4)
  const y = visual.value.mode === 'graph' ? x * x - 4 : 2 * x - 1
  const mapX = (v: number) => 320 + v * 46
  const mapY = (v: number) => 118 - v * 16
  const segments: string[] = []
  let current: string[] = []
  for (let i = 0; i <= 100; i++) {
    const xv = -4 + (8 * i) / 100
    const yv = visual.value.mode === 'graph' ? xv * xv - 4 : 2 * xv - 1
    if (yv >= -7 && yv <= 7) {
      current.push(`${mapX(xv)},${mapY(yv)}`)
    } else if (current.length) {
      if (current.length > 1) segments.push(current.join(' '))
      current = []
    }
  }
  if (current.length > 1) segments.push(current.join(' '))
  return { x, y, px: mapX(x), py: mapY(clamp(y, -7, 7)), curve: segments }
})

/* ================= 一次函数 ================= */
const linear = computed(() => {
  const k = clamp(Math.round(param.value), -3, 3) || 1
  const b = 2
  const mapX = (v: number) => 310 + v * 46
  const mapY = (v: number) => 118 - v * 18
  const x1 = -4
  const x2 = 4
  const y1 = k * x1 + b
  const y2 = k * x2 + b
  return {
    k,
    b,
    x1: mapX(x1),
    y1: mapY(clamp(y1, -6, 6)),
    x2: mapX(x2),
    y2: mapY(clamp(y2, -6, 6)),
    zero: -b / k,
    rising: k > 0
  }
})

/* ================= 数据的分析 ================= */
const stats = computed(() => {
  const max = clamp(Math.round(param.value), 2, 9)
  const data = [2, 4, 4, 6, Math.min(9, max)].sort((a, b) => a - b)
  const sum = data.reduce((a, b) => a + b, 0)
  const mean = sum / data.length
  const median = data[Math.floor(data.length / 2)]
  const variance = data.reduce((a, b) => a + (b - mean) ** 2, 0) / data.length
  const q1 = data[1]
  const q3 = data[3]
  return { data, max, mean, median, variance, q1, q3 }
})
</script>

<template>
  <div class="coach-figure">
    <svg viewBox="0 0 640 240" role="img" :aria-label="visual.caption">
      <!-- 二次根式 -->
      <template v-if="visual.kind === 'radical'">
        <text x="24" y="34" font-size="15" fill="var(--cf-blue)">{{ visual.caption }}</text>
        <g v-for="i in radical.cells" :key="i">
          <rect
            :x="32 + (i % 6) * 48"
            :y="56 + Math.floor(i / 6) * 48"
            width="38"
            height="38"
            rx="7"
            class="cf-area-blue"
            stroke="var(--cf-blue)"
            stroke-width="1.5"
          />
          <text :x="51 + (i % 6) * 48" :y="81 + Math.floor(i / 6) * 48" text-anchor="middle" font-size="12" fill="var(--cf-blue)">
            {{ i + 1 }}
          </text>
        </g>
        <text x="390" y="86" font-size="24" fill="var(--cf-amber)">√{{ radical.n }} ≈ {{ fmt(radical.root, 3) }}</text>
        <text x="390" y="124" font-size="15" fill="var(--cf-green)">(√{{ radical.n }})² = {{ radical.n }}</text>
        <text x="390" y="156" font-size="15" fill="var(--cf-purple)">n 个面积为 1 的小正方形</text>
        <text x="390" y="188" font-size="13" fill="var(--cf-muted)">√a 表示面积为 a 的正方形边长</text>
        <circle cx="540" cy="62" :r="pulseR" class="cf-dot-blue" />
        <text x="24" y="228" font-size="12" class="cf-muted">二次根式有意义的条件：被开方数大于或等于 0</text>
      </template>

      <!-- 勾股定理 -->
      <template v-else-if="visual.kind === 'pyth'">
        <text x="24" y="34" font-size="15" fill="var(--cf-blue)">{{ visual.caption }}</text>
        <polygon points="90,184 300,184 90,60" class="cf-area-blue" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="90" y="170" width="14" height="14" fill="none" stroke="var(--cf-amber)" stroke-width="1.5" />
        <text x="195" y="206" text-anchor="middle" font-size="15" fill="var(--cf-blue)">b = {{ pyth.b }}</text>
        <text x="60" y="126" text-anchor="middle" font-size="15" fill="var(--cf-blue)">a = {{ pyth.a }}</text>
        <text x="218" y="110" text-anchor="middle" font-size="15" fill="var(--cf-amber)">c ≈ {{ fmt(pyth.c, 2) }}</text>
        <text x="372" y="80" font-size="16" fill="var(--cf-green)">a² + b² = {{ pyth.a2 }} + {{ pyth.b2 }} = {{ pyth.sum }}</text>
        <text x="372" y="116" font-size="16" fill="var(--cf-amber)">c² = {{ fmt(pyth.c2, 1) }}</text>
        <text x="372" y="154" font-size="15" fill="var(--cf-blue)">c = √(a² + b²) ≈ {{ fmt(pyth.c, 2) }}</text>
        <circle cx="300" cy="184" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="228" font-size="12" class="cf-muted">直角三角形两直角边的平方和等于斜边的平方</text>
      </template>

      <!-- 四边形 -->
      <template v-else-if="visual.kind === 'quad'">
        <text x="24" y="34" font-size="15" fill="var(--cf-blue)">{{ visual.caption }}</text>
        <template v-if="visual.mode === 'polygon'">
          <polygon :points="quad.pts.map((q) => q.x + ',' + q.y).join(' ')" class="cf-area-green" stroke="var(--cf-green)" stroke-width="2" />
          <circle v-for="(q, i) in quad.pts" :key="i" :cx="q.x" :cy="q.y" r="4" class="cf-dot-blue" />
          <text x="390" y="84" font-size="17" fill="var(--cf-green)">{{ quad.n }} 边形内角和 = (n − 2) × 180°</text>
          <text x="390" y="120" font-size="16" fill="var(--cf-amber)">= {{ quad.inner }}°</text>
          <text x="390" y="156" font-size="15" fill="var(--cf-blue)">外角和恒为 {{ quad.outer }}°</text>
          <text x="390" y="188" font-size="13" class="cf-muted">从同一顶点出发可分成 (n − 2) 个三角形</text>
        </template>
        <template v-else>
          <polygon :points="quad.pts.map((q) => q.x + ',' + q.y).join(' ')" class="cf-area-blue" stroke="var(--cf-blue)" stroke-width="2" />
          <line v-if="quad.diagonal" x1="80" y1="180" :x2="80 + quad.w + quad.skew" y2="52" stroke="var(--cf-amber)" stroke-dasharray="6 5" />
          <line v-if="quad.diagonal" :x1="80 + quad.w" y1="180" x2="80 + quad.skew" y2="52" stroke="var(--cf-amber)" stroke-dasharray="6 5" />
          <text x="400" y="84" font-size="16" fill="var(--cf-green)">{{ visual.mode }}：对边平行且相等</text>
          <text x="400" y="118" font-size="15" fill="var(--cf-amber)">对角线互相平分 / 垂直</text>
          <text x="400" y="152" font-size="15" fill="var(--cf-blue)">当前夹角参数 = {{ quad.angle }}°</text>
          <text x="400" y="186" font-size="13" class="cf-muted">特殊平行四边形在平行四边形基础上增加条件</text>
        </template>
        <circle cx="80" cy="180" :r="pulseR" class="cf-dot-green" />
        <text x="24" y="228" font-size="12" class="cf-muted">四边形：内角和 360°，外角和 360°；平行四边形是中心对称图形</text>
      </template>

      <!-- 函数 -->
      <template v-else-if="visual.kind === 'func'">
        <text x="24" y="34" font-size="15" fill="var(--cf-blue)">{{ visual.caption }}</text>
        <line x1="320" y1="16" x2="320" y2="214" stroke="var(--cf-muted)" stroke-width="1" />
        <line x1="100" y1="118" x2="540" y2="118" stroke="var(--cf-muted)" stroke-width="1" />
        <text x="544" y="114" font-size="11" fill="var(--cf-muted)">x</text>
        <text x="326" y="22" font-size="11" fill="var(--cf-muted)">y</text>
        <polyline
          v-for="(seg, i) in func.curve"
          :key="'func-curve-' + i"
          :points="seg"
          fill="none"
          stroke="var(--cf-purple)"
          stroke-width="2"
        />
        <line :x1="func.px" y1="118" :x2="func.px" :y2="func.py" stroke="var(--cf-amber)" stroke-dasharray="4 4" />
        <circle :cx="func.px" :cy="func.py" :r="pulseR" class="cf-dot-amber" />
        <text x="560" y="70" font-size="15" fill="var(--cf-blue)">x = {{ func.x }}</text>
        <text x="560" y="100" font-size="15" fill="var(--cf-green)">y = {{ fmt(func.y, 1) }}</text>
        <text x="24" y="228" font-size="12" class="cf-muted">对每一个确定的 x，都有唯一的 y 与之对应；图象上的点满足解析式</text>
      </template>

      <!-- 一次函数 -->
      <template v-else-if="visual.kind === 'linear'">
        <text x="24" y="34" font-size="15" fill="var(--cf-blue)">{{ visual.caption }}</text>
        <line x1="310" y1="16" x2="310" y2="214" stroke="var(--cf-muted)" stroke-width="1" />
        <line x1="90" y1="118" x2="520" y2="118" stroke="var(--cf-muted)" stroke-width="1" />
        <line :x1="linear.x1" :y1="linear.y1" :x2="linear.x2" :y2="linear.y2" stroke="var(--cf-purple)" stroke-width="2.5" />
        <circle cx="310" :cy="118 - linear.b * 18" :r="pulseR" class="cf-dot-amber" />
        <text x="548" y="66" font-size="15" fill="var(--cf-blue)">y = {{ linear.k }}x + {{ linear.b }}</text>
        <text x="548" y="98" font-size="13" fill="var(--cf-green)">{{ linear.rising ? 'k > 0，y 随 x 增大而增大' : 'k < 0，y 随 x 增大而减小' }}</text>
        <text x="548" y="130" font-size="13" fill="var(--cf-amber)">与 x 轴交点 x = {{ fmt(linear.zero, 2) }}</text>
        <text x="548" y="162" font-size="13" class="cf-muted">b = {{ linear.b }} 是直线与 y 轴交点纵坐标</text>
        <text x="24" y="228" font-size="12" class="cf-muted">一次函数 y = kx + b（k ≠ 0）的图象是一条直线</text>
      </template>

      <!-- 数据的分析 -->
      <template v-else>
        <text x="24" y="34" font-size="15" fill="var(--cf-blue)">{{ visual.caption }}</text>
        <g v-for="(v, i) in stats.data" :key="i">
          <rect :x="66 + i * 66" :y="186 - v * 15" width="40" :height="v * 15" rx="5" class="cf-area-green" stroke="var(--cf-green)" stroke-width="1.5" />
          <text :x="86 + i * 66" :y="180 - v * 15" text-anchor="middle" font-size="12" fill="var(--cf-green)">{{ v }}</text>
          <text :x="86 + i * 66" y="206" text-anchor="middle" font-size="11" fill="var(--cf-muted)">第{{ i + 1 }}个</text>
        </g>
        <line x1="430" y1="18" x2="430" y2="214" stroke="var(--cf-border)" stroke-dasharray="4 4" />
        <text x="446" y="60" font-size="14" fill="var(--cf-blue)">平均数 x̄ = {{ fmt(stats.mean, 2) }}</text>
        <text x="446" y="88" font-size="14" fill="var(--cf-amber)">中位数 = {{ stats.median }}</text>
        <text x="446" y="116" font-size="14" fill="var(--cf-green)">方差 s² = {{ fmt(stats.variance, 2) }}</text>
        <text x="446" y="144" font-size="13" fill="var(--cf-purple)">四分位数 Q1 = {{ stats.q1 }}，Q3 = {{ stats.q3 }}</text>
        <text x="446" y="172" font-size="12" class="cf-muted">方差越小，数据越稳定</text>
        <circle cx="86" cy="186 - stats.max * 15" :r="pulseR" class="cf-dot-amber" />
        <text x="24" y="228" font-size="12" class="cf-muted">平均数受极端值影响大；中位数、众数由数据位置或出现次数决定</text>
      </template>
    </svg>

    <div class="cf-sliders">
      <label>
        <span>{{ sliderCfg.label }} = {{ fmt(param, 0) }}</span>
        <input v-model.number="param" type="range" :min="sliderCfg.min" :max="sliderCfg.max" :step="sliderCfg.step" />
      </label>
    </div>
    <div class="cf-readout">
      <span>步骤 {{ props.step + 1 }} / 4</span>
      <span>{{ props.playing ? '播放中：参数随时间变化' : '暂停：可拖动滑块或点击步骤' }}</span>
      <span>{{ visual.caption }}</span>
    </div>
  </div>
</template>

<style scoped>
.coach-figure {
  --cf-bg: #0b1220;
  --cf-panel: #0f172a;
  --cf-border: #334155;
  --cf-text: #e2e8f0;
  --cf-muted: #94a3b8;
  --cf-blue: #60a5fa;
  --cf-amber: #fbbf24;
  --cf-green: #34d399;
  --cf-red: #f87171;
  --cf-purple: #c084fc;
  margin-top: 10px;
  padding: 10px;
  border: 1px solid var(--cf-border);
  border-radius: 12px;
  background: var(--cf-panel);
}
.coach-figure svg {
  display: block;
  width: 100%;
  height: auto;
  background: var(--cf-bg);
  border-radius: 8px;
}
.coach-figure .cf-area-blue {
  fill: var(--cf-blue);
  opacity: 0.18;
}
.coach-figure .cf-area-green {
  fill: var(--cf-green);
  opacity: 0.18;
}
.coach-figure .cf-dot-blue {
  fill: var(--cf-blue);
}
.coach-figure .cf-dot-amber {
  fill: var(--cf-amber);
}
.coach-figure .cf-dot-green {
  fill: var(--cf-green);
}
.coach-figure .cf-muted {
  fill: var(--cf-muted);
}
.coach-figure .cf-sliders {
  display: grid;
  gap: 6px;
  margin-top: 8px;
}
.coach-figure .cf-sliders label {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12px;
  color: var(--cf-muted);
  font-family: Consolas, 'Courier New', monospace;
}
.coach-figure .cf-sliders input[type='range'] {
  accent-color: var(--cf-blue);
  width: 100%;
}
.coach-figure .cf-readout {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.coach-figure .cf-readout span {
  padding: 4px 8px;
  border-radius: 7px;
  border: 1px solid var(--cf-border);
  background: var(--cf-panel);
  color: var(--cf-text);
  font-size: 11.5px;
  font-family: Consolas, 'Courier New', monospace;
}
</style>
