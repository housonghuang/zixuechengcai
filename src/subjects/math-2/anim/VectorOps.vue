<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialMode?: 'concept' | 'add' | 'dot' | 'coords' }>()
type Mode = 'concept' | 'add' | 'dot' | 'coords'
const mode = ref<Mode>(props.initialMode ?? 'concept')
watch(
  () => props.initialMode,
  (m) => {
    if (m) mode.value = m
  }
)

const ax = ref(3)
const ay = ref(1)
const bx = ref(1)
const by = ref(3)
const lambda = ref(1.5)

const S = 32
const CX = 320
const CY = 210

function px(x: number) {
  return CX + x * S
}
function py(y: number) {
  return CY - y * S
}
function arrow(ax0: number, ay0: number, bx0: number, by0: number) {
  return { x1: px(ax0), y1: py(ay0), x2: px(bx0), y2: py(by0) }
}
const fmt = (n: number) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2))

const vecA = computed(() => arrow(0, 0, ax.value, ay.value))
const vecB = computed(() => arrow(0, 0, bx.value, by.value))
const sumV = computed(() => arrow(0, 0, ax.value + bx.value, ay.value + by.value))
const diffV = computed(() => arrow(bx.value, by.value, ax.value, ay.value))
const scaled = computed(() => arrow(0, 0, lambda.value * ax.value, lambda.value * ay.value))

const gridLines = computed(() => {
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let gx = -9; gx <= 9; gx++) lines.push({ x1: px(gx), y1: py(-6), x2: px(gx), y2: py(6) })
  for (let gy = -6; gy <= 6; gy++) lines.push({ x1: px(-9), y1: py(gy), x2: px(9), y2: py(gy) })
  return lines
})

const info = computed(() => {
  const a: [number, number] = [ax.value, ay.value]
  const b: [number, number] = [bx.value, by.value]
  const dot = a[0] * b[0] + a[1] * b[1]
  const la = Math.hypot(a[0], a[1])
  const lb = Math.hypot(b[0], b[1])
  const cos = la > 1e-9 && lb > 1e-9 ? Math.max(-1, Math.min(1, dot / (la * lb))) : 0
  const deg = (Math.acos(cos) * 180) / Math.PI
  const proj = lb > 1e-9 ? dot / lb : 0
  return {
    a,
    b,
    sum: [a[0] + b[0], a[1] + b[1]] as [number, number],
    diff: [a[0] - b[0], a[1] - b[1]] as [number, number],
    la: fmt(la),
    lb: fmt(lb),
    dot: fmt(dot),
    deg: deg.toFixed(1),
    proj: fmt(proj),
    scaled: [lambda.value * a[0], lambda.value * a[1]] as [number, number],
    λ: fmt(lambda.value),
    perp: Math.abs(dot) < 1e-9,
    parallel: Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-9
  }
})

const tabs: { key: Mode; label: string }[] = [
  { key: 'concept', label: '概念' },
  { key: 'add', label: '加减与数乘' },
  { key: 'dot', label: '数量积' },
  { key: 'coords', label: '坐标' }
]

const presets: Record<string, () => void> = {
  '垂直': () => {
    ax.value = 3; ay.value = 1; bx.value = -1; by.value = 3
  },
  '平行': () => {
    ax.value = 2; ay.value = 2; bx.value = -1; by.value = -1
  },
  '夹角 60°': () => {
    ax.value = 2; ay.value = 0; bx.value = 2; by.value = 3.5
  }
}
</script>

<template>
  <div class="m2-anim vector-ops">
    <div class="m2-head">
      <span class="m2-title">平面向量 · 动态演示</span>
      <span class="m2-sub">拖动滑块改变向量 a、b 的坐标，观察加减、数乘与数量积</span>
    </div>
    <div class="m2-tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: mode === t.key }" @click="mode = t.key">
        {{ t.label }}
      </button>
    </div>

    <svg class="m2-svg" viewBox="0 0 640 420" role="img" aria-label="平面向量动态演示">
      <defs>
        <marker id="vo-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#60a5fa" />
        </marker>
        <marker id="vo-arrow-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#f472b6" />
        </marker>
        <marker id="vo-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#4ade80" />
        </marker>
        <marker id="vo-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
        </marker>
      </defs>
      <g class="m2-grid">
        <line v-for="(l, i) in gridLines" :key="i" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" />
      </g>
      <line class="m2-axis" :x1="px(-9)" :y1="py(0)" :x2="px(9)" :y2="py(0)" />
      <line class="m2-axis" :x1="px(0)" :y1="py(-6)" :x2="px(0)" :y2="py(6)" />
      <text :x="px(9) - 12" :y="py(0) - 6" font-size="12" fill="#94a3b8">x</text>
      <text :x="px(0) + 8" :y="py(6) + 14" font-size="12" fill="#94a3b8">y</text>
      <text :x="px(0) - 12" :y="py(0) + 16" font-size="11" fill="#94a3b8">O</text>

      <!-- 向量 a -->
      <line v-bind="vecA" stroke="#60a5fa" stroke-width="3" marker-end="url(#vo-arrow-blue)" />
      <text :x="px(ax) + 8" :y="py(ay) - 8" font-size="13" font-weight="700" fill="#93c5fd">a</text>
      <!-- 向量 b -->
      <line v-bind="vecB" stroke="#f472b6" stroke-width="3" marker-end="url(#vo-arrow-pink)" />
      <text :x="px(bx) + 8" :y="py(by) - 8" font-size="13" font-weight="700" fill="#f9a8d4">b</text>

      <!-- 加减法：平行四边形与差向量 -->
      <template v-if="mode === 'add'">
        <line :x1="px(ax)" :y1="py(ay)" :x2="px(ax + bx)" :y2="py(ay + by)" stroke="#f472b6" stroke-width="2" stroke-dasharray="5 4" />
        <line :x1="px(bx)" :y1="py(by)" :x2="px(ax + bx)" :y2="py(ay + by)" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 4" />
        <line v-bind="sumV" stroke="#4ade80" stroke-width="3" marker-end="url(#vo-arrow-green)" />
        <text :x="px(ax + bx) + 8" :y="py(ay + by) - 6" font-size="13" font-weight="700" fill="#86efac">a+b</text>
        <line v-bind="diffV" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#vo-arrow-amber)" />
        <text :x="px(ax + 0.15)" :y="py(ay - 0.35)" font-size="12" fill="#fde68a">a−b</text>
        <!-- 数乘：从原点沿 a 方向缩放 -->
        <line v-bind="scaled" stroke="#c084fc" stroke-width="2.5" stroke-dasharray="7 4" marker-end="url(#vo-arrow-blue)" />
        <text :x="px(lambda * ax) + 8" :y="py(lambda * ay) + 16" font-size="12" fill="#d8b4fe">λa</text>
      </template>

      <!-- 数量积：投影 -->
      <template v-if="mode === 'dot'">
        <line
          :x1="px(ax)"
          :y1="py(ay)"
          :x2="px(ax)"
          :y2="py(0)"
          stroke="#94a3b8"
          stroke-width="1.5"
          stroke-dasharray="4 4"
        />
        <line
          :x1="px(0)"
          :y1="py(0)"
          :x2="px((ax * bx + ay * by) / Math.max(1e-9, bx * bx + by * by) * bx)"
          :y2="py((ax * bx + ay * by) / Math.max(1e-9, bx * bx + by * by) * by)"
          stroke="#fbbf24"
          stroke-width="4"
          opacity="0.55"
        />
        <line v-bind="diffV" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#vo-arrow-amber)" />
        <circle :cx="px(ax)" :cy="py(ay)" r="5" fill="#60a5fa" />
        <circle :cx="px(bx)" :cy="py(by)" r="5" fill="#f472b6" />
      </template>

      <template v-if="mode === 'concept'">
        <circle :cx="px(ax)" :cy="py(ay)" r="5" fill="#60a5fa" />
        <circle :cx="px(bx)" :cy="py(by)" r="5" fill="#f472b6" />
        <text x="20" y="30" font-size="12" fill="#94a3b8">a = ({{ fmt(ax) }}, {{ fmt(ay) }})，b = ({{ fmt(bx) }}, {{ fmt(by) }})</text>
        <text x="20" y="52" font-size="12" fill="#94a3b8">|a| = {{ info.la }}，|b| = {{ info.lb }}</text>
        <text x="20" y="74" font-size="12" fill="#94a3b8">
          {{ info.parallel ? 'a 与 b 共线' : 'a 与 b 不共线' }}；{{ info.la === info.lb ? '模相等' : '模不相等' }}
        </text>
      </template>

      <template v-if="mode === 'coords'">
        <line :x1="px(0)" :y1="py(0)" :x2="px(ax)" :y2="py(0)" stroke="#60a5fa" stroke-width="2" />
        <line :x1="px(ax)" :y1="py(0)" :x2="px(ax)" :y2="py(ay)" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4 4" />
        <text :x="px(ax / 2)" :y="py(0) + 18" font-size="11" fill="#93c5fd">x = {{ fmt(ax) }}</text>
        <text :x="px(ax) + 8" :y="py(ay / 2)" font-size="11" fill="#93c5fd">y = {{ fmt(ay) }}</text>
        <text x="20" y="30" font-size="12" fill="#94a3b8">a + b = ({{ fmt(info.sum[0]) }}, {{ fmt(info.sum[1]) }})</text>
        <text x="20" y="52" font-size="12" fill="#94a3b8">a − b = ({{ fmt(info.diff[0]) }}, {{ fmt(info.diff[1]) }})</text>
        <text x="20" y="74" font-size="12" fill="#94a3b8">a·b = x₁x₂ + y₁y₂ = {{ info.dot }}</text>
        <text x="20" y="96" font-size="12" :fill="info.perp ? '#86efac' : '#94a3b8'">
          {{ info.perp ? 'a·b = 0，所以 a⊥b' : info.parallel ? 'a∥b（x₁y₂ − x₂y₁ = 0）' : 'a 与 b 既不垂直也不平行' }}
        </text>
      </template>
    </svg>

    <div class="m2-sliders">
      <label><span>a = ({{ fmt(ax) }}, {{ fmt(ay) }})</span><input v-model.number="ax" type="range" min="-6" max="6" step="0.5" /><input v-model.number="ay" type="range" min="-5" max="5" step="0.5" /></label>
      <label><span>b = ({{ fmt(bx) }}, {{ fmt(by) }})</span><input v-model.number="bx" type="range" min="-6" max="6" step="0.5" /><input v-model.number="by" type="range" min="-5" max="5" step="0.5" /></label>
      <label v-if="mode === 'add'"><span>数乘系数 λ = {{ fmt(lambda) }}</span><input v-model.number="lambda" type="range" min="-2" max="2" step="0.1" /></label>
    </div>
    <div class="m2-picks">
      <button v-for="(fn, label) in presets" :key="label" @click="fn()">{{ label }}</button>
    </div>

    <div class="m2-readout">
      <span>|a| = {{ info.la }}</span>
      <span>|b| = {{ info.lb }}</span>
      <span>a·b = {{ info.dot }}</span>
      <template v-if="mode === 'dot'">
        <span>cosθ = {{ info.deg === '0.0' ? '—' : (Number(info.dot) / (Number(info.la) || 1) / (Number(info.lb) || 1)).toFixed(3) }}</span>
        <span>夹角 θ = {{ info.deg }}°</span>
        <span>a 在 b 上的投影 = {{ info.proj }}</span>
        <span v-if="info.perp" class="ok-text">a ⊥ b</span>
      </template>
      <template v-if="mode === 'add'">
        <span>a + b = ({{ fmt(info.sum[0]) }}, {{ fmt(info.sum[1]) }})</span>
        <span>a − b = ({{ fmt(info.diff[0]) }}, {{ fmt(info.diff[1]) }})</span>
        <span>λa = ({{ fmt(info.scaled[0]) }}, {{ fmt(info.scaled[1]) }})</span>
      </template>
      <template v-if="mode === 'coords'">
        <span>a + b = ({{ fmt(info.sum[0]) }}, {{ fmt(info.sum[1]) }})</span>
        <span>a·b = {{ info.dot }}</span>
        <span v-if="info.perp" class="ok-text">a ⊥ b</span>
        <span v-if="info.parallel" class="ok-text">a ∥ b</span>
      </template>
    </div>
    <div class="m2-note">
      <template v-if="mode === 'concept'">向量既有大小又有方向，用有向线段表示；模相等且方向相同的两个向量才是相等向量，向量可以平移，不能比较大小。</template>
      <template v-else-if="mode === 'add'">三角形法则首尾相接，平行四边形法则共起点；a − b = a + (−b)，共起点时由 b 的终点指向 a 的终点；|λa| = |λ||a|，λ 决定方向是否反转。</template>
      <template v-else-if="mode === 'dot'">a·b = |a||b|cosθ 是实数：正号表示夹角为锐角或 0°，负号表示钝角或 180°，等于 0 表示垂直（或含零向量）；投影数量 = |a|cosθ = a·b/|b|。</template>
      <template v-else>坐标运算：a ± b = (x₁ ± x₂, y₁ ± y₂)，λa = (λx₁, λy₁)，a·b = x₁x₂ + y₁y₂；平行 x₁y₂ − x₂y₁ = 0，垂直 x₁x₂ + y₁y₂ = 0。</template>
    </div>
  </div>
</template>
