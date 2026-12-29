<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  lessonId: string
  tabIndex: number
  step: number
  progress: number
  playing: boolean
}>()

type Kind = 'numberline' | 'ops' | 'algebra' | 'equation' | 'geometry'
interface FigCfg {
  kind: Kind
  mode: string
  caption: string
  params: [number, number, number, number]
}
const CONFIG: Record<string, FigCfg> = {
  'jm-positive-negative': { kind: 'numberline', mode: 'point', caption: '正负数与 0 在数轴上的位置', params: [3, -2, 0, 5] },
  'jm-rational': { kind: 'numberline', mode: 'classify', caption: '有理数分类与数轴表示', params: [2, -3, 1, 0] },
  'jm-number-line': { kind: 'numberline', mode: 'point', caption: '数轴三要素与点', params: [-4, 2, 0, 5] },
  'jm-opposite-absolute': { kind: 'numberline', mode: 'opposite', caption: '相反数与绝对值', params: [3, -4, 0, 5] },
  'jm-compare': { kind: 'numberline', mode: 'compare', caption: '数轴上比较大小', params: [2, -3, -5, 4] },
  'jm-topic-number-line': { kind: 'numberline', mode: 'distance', caption: '数轴上的距离与动点', params: [3, -4, 5, 0] },
  'jm-add-sub': { kind: 'ops', mode: 'add', caption: '有理数加法：数轴上的移动', params: [2, 3, -4, 5] },
  'jm-mul-div': { kind: 'ops', mode: 'mul', caption: '有理数乘除：符号与倍数', params: [2, -3, 4, -2] },
  'jm-power': { kind: 'ops', mode: 'power', caption: '乘方：底数、指数与幂的符号', params: [2, 3, -2, 4] },
  'jm-mixed-ops': { kind: 'ops', mode: 'mixed', caption: '混合运算：先乘方再乘除', params: [3, 2, -2, 4] },
  'jm-scientific': { kind: 'ops', mode: 'scale', caption: '科学记数法与近似数', params: [3, 5, 2, 6] },
  'jm-topic-ops': { kind: 'ops', mode: 'pattern', caption: '运算规律：裂项与符号规律', params: [3, 5, 4, 6] },
  'jm-algebraic-expr': { kind: 'algebra', mode: 'expr', caption: '列代数式：用字母表示数', params: [3, 4, 5, 2] },
  'jm-algebraic-value': { kind: 'algebra', mode: 'value', caption: '代数式求值：整体代入', params: [2, 3, 4, 5] },
  'jm-topic-algebra': { kind: 'algebra', mode: 'pattern', caption: '数式与图形规律', params: [3, 4, 5, 6] },
  'jm-monomial': { kind: 'algebra', mode: 'poly', caption: '单项式与多项式：系数与次数', params: [2, 3, 1, 4] },
  'jm-like-terms': { kind: 'algebra', mode: 'like', caption: '合并同类项：系数相加', params: [2, 3, 4, 5] },
  'jm-bracket': { kind: 'algebra', mode: 'bracket', caption: '去括号：括号前是负号要变号', params: [2, 3, 1, 4] },
  'jm-topic-poly': { kind: 'algebra', mode: 'poly', caption: '整式加减与化简求值', params: [3, 2, 4, 1] },
  'jm-equation-concept': { kind: 'equation', mode: 'concept', caption: '方程与方程的解：天平平衡', params: [3, 4, 5, 2] },
  'jm-equation-property': { kind: 'equation', mode: 'property', caption: '等式性质：两边同加同乘', params: [2, 3, 4, 5] },
  'jm-solve-merge': { kind: 'equation', mode: 'balance', caption: '移项与合并：天平平衡', params: [2, 3, 4, 5] },
  'jm-solve-bracket': { kind: 'equation', mode: 'balance', caption: '去括号解方程', params: [2, 3, 4, 5] },
  'jm-solve-denominator': { kind: 'equation', mode: 'balance', caption: '去分母解方程', params: [2, 3, 4, 5] },
  'jm-word-basic': { kind: 'equation', mode: 'word', caption: '一元一次方程应用：配套与工程', params: [10, 15, 20, 25] },
  'jm-word-sales': { kind: 'equation', mode: 'word', caption: '销售与方案应用', params: [20, 30, 40, 50] },
  'jm-topic-equation': { kind: 'equation', mode: 'balance', caption: '含参与行程问题', params: [2, 3, 4, 5] },
  'jm-solid-plane': { kind: 'geometry', mode: 'solid', caption: '立体图形与展开图', params: [4, 6, 5, 8] },
  'jm-point-line-body': { kind: 'geometry', mode: 'solid', caption: '点动成线、线动成面、面动成体', params: [3, 4, 5, 6] },
  'jm-line-segment': { kind: 'geometry', mode: 'segment', caption: '直线、射线、线段：中点', params: [3, 5, 4, 6] },
  'jm-angle': { kind: 'geometry', mode: 'angle', caption: '角的度量与度分秒', params: [35, 60, 90, 120] },
  'jm-angle-compare': { kind: 'geometry', mode: 'angle', caption: '角的比较与角平分线', params: [40, 70, 90, 130] },
  'jm-complement': { kind: 'geometry', mode: 'complement', caption: '余角与补角：和为 90° / 180°', params: [30, 55, 70, 120] },
  'jm-topic-geometry': { kind: 'geometry', mode: 'segment', caption: '线段动点与角平分线分类', params: [2, 3, 4, 5] }
}

const cfg = computed<FigCfg>(
  () =>
    CONFIG[props.lessonId] ?? {
      kind: 'numberline',
      mode: 'point',
      caption: '例题精讲动态示意',
      params: [2, -2, 0, 4]
    }
)
const param = ref(0)
watch(
  () => [props.lessonId, props.tabIndex] as const,
  () => {
    param.value = cfg.value.params[props.tabIndex] ?? 2
  },
  { immediate: true }
)

const RAD = Math.PI / 180
const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const pulse = computed(() => 5 + (props.playing ? 2 * Math.abs(Math.sin(props.progress * Math.PI * 2)) : 0))
const act = computed(() => props.step % 4)
const moving = computed(() => (props.playing ? 0.5 - 0.5 * Math.cos(props.progress * Math.PI * 2) : 0.65))

const sliderCfg = computed<{ min: number; max: number; step: number; label: string } | null>(() => {
  const k = cfg.value.kind
  const m = cfg.value.mode
  if (k === 'numberline') {
    if (m === 'opposite' || m === 'compare' || m === 'distance') return { min: -6, max: 6, step: 1, label: '参数 a' }
    return { min: -6, max: 6, step: 1, label: '点的位置' }
  }
  if (k === 'ops') return { min: 1, max: m === 'power' ? 5 : 8, step: 1, label: '参与运算的数' }
  if (k === 'algebra') return { min: 1, max: 6, step: 1, label: '系数 / 序号' }
  if (k === 'equation') {
    if (m === 'word') return { min: 5, max: 50, step: 5, label: '未知数 x' }
    return { min: 1, max: 8, step: 1, label: '未知数 x' }
  }
  if (k === 'geometry') {
    if (m === 'angle' || m === 'complement') return { min: 15, max: 150, step: 5, label: '角度' }
    if (m === 'solid') return { min: 2, max: 8, step: 1, label: '棱长' }
    return { min: 1, max: 7, step: 1, label: '点 P 位置' }
  }
  return null
})

/* ---------- 数轴 ---------- */
const nlMin = computed(() => Math.min(-8, Math.floor(param.value) - 2))
const nlMax = computed(() => Math.max(8, Math.ceil(param.value) + 2))
const nlX = (v: number) => 50 + ((v - nlMin.value) / (nlMax.value - nlMin.value)) * 540
const nlTicks = computed(() => {
  const out: number[] = []
  const step = nlMax.value - nlMin.value > 16 ? 2 : 1
  for (let v = Math.ceil(nlMin.value); v <= Math.floor(nlMax.value); v += step) out.push(v)
  return out
})

/* ---------- 运算 ---------- */
const opsValue = computed(() => {
  const p = param.value
  const m = cfg.value.mode
  if (m === 'add') return { expr: `${p} + 3`, value: p + 3, target: p + 3 }
  if (m === 'mul') return { expr: `${p} × 2`, value: p * 2, target: p * 2 }
  if (m === 'power') return { expr: `(${p})²`, value: p * p, target: p * p }
  if (m === 'mixed') return { expr: `${p} × 2 − 3`, value: p * 2 - 3, target: p * 2 - 3 }
  if (m === 'scale') return { expr: `${p} × 10^3`, value: p * 1000, target: p * 1000 }
  return { expr: `2n + 1（n = ${p}）`, value: 2 * p + 1, target: 2 * p + 1 }
})
const opsMin = computed(() => Math.min(0, opsValue.value.target) - 2)
const opsMax = computed(() => Math.max(0, opsValue.value.target) + 2)
const opsX = (v: number) => 60 + ((v - opsMin.value) / (opsMax.value - opsMin.value)) * 520
const opsDot = computed(() => {
  const target = opsValue.value.target
  const k = props.playing ? moving.value : 0.65
  const v = target * k
  return { v, x: opsX(v) }
})

/* ---------- 代数式 ---------- */
const algebraTiles = computed(() => {
  const c = clamp(Math.round(param.value), 1, 6)
  return { c, units: props.tabIndex + 2 }
})
const polyExpr = computed(() => {
  const m = cfg.value.mode
  const c = algebraTiles.value.c
  const d = algebraTiles.value.units
  if (m === 'value') return `${c}x − 2，当 x = ${props.tabIndex + 1} 时值为 ${c * (props.tabIndex + 1) - 2}`
  if (m === 'like') return `${c}x + ${d}x = ${c + d}x（合并同类项）`
  if (m === 'bracket') return `${c}(x + 1) = ${c}x + ${c}（去括号）`
  if (m === 'poly') return `${c}x² + ${d}x：系数 ${c}、${d}，次数 2`
  if (m === 'pattern') return `第 n 项：${c}n + ${d}（含整体思想）`
  return `${c}x + ${d}`
})

/* ---------- 方程 ---------- */
const eqLeft = computed(() => {
  const x = clamp(param.value, 1, 8)
  return 2 * x + 3
})
const eqRight = 11
const eqDiff = computed(() => eqLeft.value - eqRight)
const eqTilt = computed(() => clamp(eqDiff.value * 3, -22, 22))
const eqSolution = computed(() => Math.abs(eqDiff.value) < 0.01)
const wordBars = computed(() => {
  const x = clamp(param.value, 5, 50)
  return { x, rest: 60 - x }
})

/* ---------- 图形 ---------- */
const angDeg = computed(() => {
  if (cfg.value.mode === 'complement') return clamp(param.value, 15, 80)
  return clamp(param.value, 15, 150)
})
const angEnd = computed(() => {
  const a = angDeg.value * RAD
  return { x: 220 + 170 * Math.cos(a), y: 180 - 170 * Math.sin(a) }
})
const angEnd2 = computed(() => {
  const a = (cfg.value.mode === 'complement' ? 90 : 180) * RAD
  return { x: 220 + 170 * Math.cos(a), y: 180 - 170 * Math.sin(a) }
})
const angArc = computed(() => {
  const r = 60
  const a = angDeg.value * RAD
  const p1 = { x: 220 + r, y: 180 }
  const p2 = { x: 220 + r * Math.cos(a), y: 180 - r * Math.sin(a) }
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 0 ${p2.x} ${p2.y}`
})
const segA = 110
const segB = 530
const segM = (segA + segB) / 2
const segP = computed(() => segA + clamp(param.value, 1, 7) * ((segB - segA) / 8))
const cubeS = computed(() => 34 + clamp(Math.round(param.value), 2, 8) * 12)
const cubeFaces = computed(() => {
  const s = cubeS.value
  const dx = s * 0.45
  const dy = s * 0.3
  const o = { x: 200, y: 110 }
  return {
    front: `${o.x},${o.y} ${o.x + s},${o.y} ${o.x + s},${o.y + s} ${o.x},${o.y + s}`,
    top: `${o.x},${o.y} ${o.x + dx},${o.y - dy} ${o.x + s + dx},${o.y - dy} ${o.x + s},${o.y}`,
    side: `${o.x + s},${o.y} ${o.x + s + dx},${o.y - dy} ${o.x + s + dx},${o.y + s - dy} ${o.x + s},${o.y + s}`
  }
})
</script>

<template>
  <div class="coach-figure">
    <div class="cf-head">
      <b>例 {{ props.tabIndex + 1 }} · 动态示意 · {{ cfg.caption }}</b>
      <span>随分步播放同步变化{{ sliderCfg ? '，可拖动滑块探索' : '' }}</span>
    </div>

    <svg v-if="cfg.kind === 'numberline'" viewBox="0 0 640 250" role="img" :aria-label="cfg.caption">
      <line x1="34" y1="150" x2="606" y2="150" class="cf-axis" />
      <polygon points="606,150 592,144 592,156" fill="var(--cf-muted)" />
      <g v-for="v in nlTicks" :key="v">
        <line :x1="nlX(v)" y1="142" :x2="nlX(v)" y2="158" class="cf-axis" />
        <text :x="nlX(v)" y="176" text-anchor="middle" font-size="11" class="cf-muted">{{ v }}</text>
      </g>
      <template v-if="cfg.mode === 'opposite'">
        <circle :cx="nlX(param)" cy="150" :r="pulse + 1" class="cf-dot-blue" />
        <circle :cx="nlX(-param)" cy="150" :r="pulse + 1" class="cf-dot-amber" />
        <line :x1="nlX(param)" y1="112" :x2="nlX(-param)" y2="112" class="cf-amber" />
        <text :x="nlX(param)" y="102" text-anchor="middle" font-size="12" fill="var(--cf-blue)">{{ param }}</text>
        <text :x="nlX(-param)" y="102" text-anchor="middle" font-size="12" fill="var(--cf-amber)">{{ -param }}</text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="cf-muted">相反数：只有符号不同，关于原点对称；|-{{ param }}| = |{{ param }}| = {{ Math.abs(param) }}</text>
      </template>
      <template v-else-if="cfg.mode === 'compare'">
        <circle :cx="nlX(param)" cy="150" :r="pulse + 1" class="cf-dot-blue" />
        <circle :cx="nlX(-Math.abs(param) - 1)" cy="150" :r="pulse + 1" class="cf-dot-amber" />
        <text :x="nlX(param)" y="124" text-anchor="middle" font-size="12" fill="var(--cf-blue)">{{ param }}</text>
        <text :x="nlX(-Math.abs(param) - 1)" y="124" text-anchor="middle" font-size="12" fill="var(--cf-amber)">{{ -Math.abs(param) - 1 }}</text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="cf-muted">数轴上右边的数总比左边的数大；两个负数比较，绝对值大的反而小</text>
      </template>
      <template v-else-if="cfg.mode === 'distance'">
        <circle :cx="nlX(-Math.abs(param))" cy="150" r="6" class="cf-dot-blue" />
        <circle :cx="nlX(Math.abs(param))" cy="150" :r="pulse + 1" class="cf-dot-amber" />
        <line :x1="nlX(-Math.abs(param))" y1="112" :x2="nlX(Math.abs(param))" y2="112" class="cf-amber" />
        <text x="320" y="102" text-anchor="middle" font-size="12" fill="var(--cf-amber)">距离 = |{{ Math.abs(param) }} − (−{{ Math.abs(param) }})| = {{ 2 * Math.abs(param) }}</text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="cf-muted">两点距离 = |a − b|；点向右移动用加法，向左移动用减法</text>
      </template>
      <template v-else>
        <line :x1="nlX(0)" y1="150" :x2="nlX(param)" y2="150" class="cf-amber" stroke-dasharray="4 4" />
        <circle :cx="nlX(param)" cy="150" :r="pulse + 1" class="cf-dot-blue" />
        <text :x="nlX(param)" y="124" text-anchor="middle" font-size="12" fill="var(--cf-blue)">点 P = {{ param }}</text>
        <text x="320" y="218" text-anchor="middle" font-size="12" class="cf-muted">原点是 0，向右为正、向左为负；点到原点的距离就是 |{{ param }}| = {{ Math.abs(param) }}</text>
      </template>
    </svg>

    <svg v-else-if="cfg.kind === 'ops'" viewBox="0 0 640 250" role="img" :aria-label="cfg.caption">
      <line x1="40" y1="160" x2="600" y2="160" class="cf-axis" />
      <line :x1="opsX(0)" y1="136" :x2="opsX(0)" y2="184" class="cf-axis" />
      <line :x1="opsX(opsValue.target)" y1="136" :x2="opsX(opsValue.target)" y2="184" class="cf-amber" />
      <rect :x="Math.min(opsX(0), opsX(opsValue.target))" y="146" :width="Math.abs(opsX(opsValue.target) - opsX(0))" height="28" class="cf-area" />
      <circle :cx="opsDot.x" cy="160" :r="pulse + 1" class="cf-dot-amber" />
      <text :x="opsDot.x" y="130" text-anchor="middle" font-size="12" fill="var(--cf-amber)">{{ fmt(opsDot.v) }}</text>
      <text x="320" y="56" text-anchor="middle" font-size="18" fill="var(--cf-blue)">{{ opsValue.expr }} = {{ opsValue.value }}</text>
      <text x="320" y="88" text-anchor="middle" font-size="12" class="cf-muted">
        {{ cfg.mode === 'power' ? '负数的奇次幂为负、偶次幂为正；−2⁴ = −16，(−2)⁴ = 16' : cfg.mode === 'scale' ? '科学记数法：a × 10ⁿ，1 ≤ |a| < 10' : cfg.mode === 'pattern' ? '观察相邻两项的差，写出第 n 项并验证' : '先定符号与运算顺序，再用数轴或运算律计算' }}
      </text>
      <text x="320" y="212" text-anchor="middle" font-size="12" class="cf-muted">从 0 出发，在数轴上移动对应的距离；拖动滑块改变参与运算的数</text>
    </svg>

    <svg v-else-if="cfg.kind === 'algebra'" viewBox="0 0 640 250" role="img" :aria-label="cfg.caption">
      <text x="40" y="42" font-size="15" fill="var(--cf-blue)">{{ polyExpr }}</text>
      <g v-for="i in algebraTiles.c" :key="'xt' + i">
        <rect :x="56 + (i - 1) * 74" :y="86" width="58" height="38" rx="8" class="cf-area" :stroke="i === act + 1 ? 'var(--cf-amber)' : 'var(--cf-blue)'" :stroke-width="i === act + 1 ? 3 : 2" />
        <text :x="85 + (i - 1) * 74" y="110" text-anchor="middle" font-size="13" fill="var(--cf-blue)">x</text>
      </g>
      <g v-for="i in algebraTiles.units" :key="'ut' + i">
        <rect :x="56 + (i - 1) * 44" :y="156" width="34" height="34" rx="6" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text :x="73 + (i - 1) * 44" y="178" text-anchor="middle" font-size="12" fill="var(--cf-amber)">1</text>
      </g>
      <circle :cx="56 + algebraTiles.c * 74" cy="105" :r="pulse + 2" class="cf-dot-amber" opacity="0.75" />
      <text x="40" y="226" font-size="12" class="cf-muted">
        {{ cfg.mode === 'bracket' ? '括号前是负号时，去括号后括号内每一项都要变号' : cfg.mode === 'like' ? '同类项：所含字母相同，并且相同字母的指数也相同；系数相加' : cfg.mode === 'value' ? '代入负数或分数时要加括号；整体代入先配出相同的整体' : '用字母表示数，书写规范：数字在字母前、省略乘号、除法写成分数' }}
      </text>
    </svg>

    <svg v-else-if="cfg.kind === 'equation'" viewBox="0 0 640 250" role="img" :aria-label="cfg.caption">
      <template v-if="cfg.mode === 'word'">
        <text x="40" y="38" font-size="14" fill="var(--cf-blue)">总量关系：x = {{ wordBars.x }}，其余 = {{ wordBars.rest }}（共 60）</text>
        <g v-for="i in 12" :key="'wb' + i">
          <circle :cx="66 + (i - 1) * 42" :cy="94" r="10" :class="i * 5 <= wordBars.x ? 'cf-dot-blue' : 'cf-dot-amber'" />
        </g>
        <rect x="70" y="146" :width="wordBars.x * 7" height="34" rx="8" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="70" y="192" :width="wordBars.rest * 7" height="34" rx="8" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="430" y="168" font-size="12" fill="var(--cf-blue)">x = {{ wordBars.x }}</text>
        <text x="430" y="214" font-size="12" fill="var(--cf-amber)">60 − x = {{ wordBars.rest }}</text>
      </template>
      <template v-else>
        <line x1="320" y1="40" x2="320" y2="178" class="cf-axis" stroke-width="2.5" />
        <line x1="130" :y1="84 + eqTilt" x2="510" :y2="84 - eqTilt" class="cf-amber" stroke-width="3.5" />
        <line x1="130" :y1="84 + eqTilt" x2="130" y2="164" class="cf-axis" />
        <line x1="510" :y1="84 - eqTilt" x2="510" y2="164" class="cf-axis" />
        <rect x="80" :y="164 + eqTilt * 0.4" width="100" height="38" rx="8" class="cf-area" stroke="var(--cf-blue)" stroke-width="2" />
        <rect x="460" :y="164 - eqTilt * 0.4" width="100" height="38" rx="8" class="cf-area-amber" stroke="var(--cf-amber)" stroke-width="2" />
        <text x="130" :y="188 + eqTilt * 0.4" text-anchor="middle" font-size="12" fill="var(--cf-blue)">2x + 3 = {{ eqLeft }}</text>
        <text x="510" :y="188 - eqTilt * 0.4" text-anchor="middle" font-size="12" fill="var(--cf-amber)">11</text>
        <text x="320" y="42" text-anchor="middle" font-size="16" :fill="eqSolution ? 'var(--cf-green)' : 'var(--cf-amber)'">2x + 3 {{ eqSolution ? '=' : eqLeft > eqRight ? '>' : '<' }} 11</text>
        <text x="320" y="228" text-anchor="middle" font-size="12" :fill="eqSolution ? 'var(--cf-green)' : 'var(--cf-muted)'">
          {{ eqSolution ? '天平平衡！x = 4 就是方程 2x + 3 = 11 的解' : '天平倾斜：两边不相等，继续调 x 或按步骤移项、系数化为 1' }}
        </text>
      </template>
    </svg>

    <svg v-else viewBox="0 0 640 250" role="img" :aria-label="cfg.caption">
      <template v-if="cfg.mode === 'solid'">
        <polygon :points="cubeFaces.front" fill="var(--cf-blue)" fill-opacity="0.2" stroke="var(--cf-blue)" stroke-width="2.5" />
        <polygon :points="cubeFaces.top" fill="var(--cf-amber)" fill-opacity="0.18" stroke="var(--cf-amber)" stroke-width="2" />
        <polygon :points="cubeFaces.side" fill="var(--cf-green)" fill-opacity="0.16" stroke="var(--cf-green)" stroke-width="2" />
        <text x="420" y="96" font-size="13" fill="var(--cf-amber)">棱长 = {{ param }}</text>
        <text x="420" y="130" font-size="12" class="cf-muted">立体图形由平面图形围成</text>
        <text x="420" y="162" font-size="12" class="cf-muted">长方形绕边旋转 → 圆柱</text>
        <text x="420" y="194" font-size="12" class="cf-muted">直角三角形绕直角边旋转 → 圆锥</text>
        <circle :cx="250" :cy="180" :r="pulse" class="cf-dot-amber" opacity="0.5" />
      </template>
      <template v-else-if="cfg.mode === 'segment'">
        <line :x1="segA" y1="140" :x2="segB" y2="140" class="cf-axis" stroke-width="3" />
        <circle :cx="segA" cy="140" r="5" class="cf-dot-blue" />
        <circle :cx="segB" cy="140" r="5" class="cf-dot-blue" />
        <circle :cx="segM" cy="140" r="5" class="cf-dot-green" />
        <circle :cx="segP" cy="140" :r="pulse + 1" class="cf-dot-amber" />
        <text :x="segA" y="168" text-anchor="middle" font-size="12">A</text>
        <text :x="segB" y="168" text-anchor="middle" font-size="12">B</text>
        <text :x="segM" y="112" text-anchor="middle" font-size="12" fill="var(--cf-green)">M 中点</text>
        <text :x="segP" y="112" text-anchor="middle" font-size="12" fill="var(--cf-amber)">P</text>
        <line :x1="segA" y1="124" :x2="segM" y2="124" class="cf-green" />
        <line :x1="segM" y1="124" :x2="segB" y2="124" class="cf-green" />
        <text x="320" y="210" text-anchor="middle" font-size="12" class="cf-muted">两点确定一条直线；两点之间线段最短；中点把线段分成相等的两部分</text>
        <text x="320" y="234" text-anchor="middle" font-size="12" class="cf-muted">分类讨论：点 P 在线段上或延长线上时，距离不同</text>
      </template>
      <template v-else>
        <line x1="220" y1="180" x2="460" y2="180" class="cf-axis" />
        <line x1="220" y1="180" :x2="angEnd.x" :y2="angEnd.y" class="cf-blue" />
        <line v-if="cfg.mode === 'complement'" x1="220" y1="180" :x2="angEnd2.x" :y2="angEnd2.y" class="cf-amber" />
        <path :d="angArc" class="cf-amber" stroke-width="2.5" />
        <circle :cx="220" cy="180" r="4" class="cf-dot-amber" />
        <circle :cx="angEnd.x" :cy="angEnd.y" :r="pulse" class="cf-dot-amber" opacity="0.8" />
        <text x="360" y="84" font-size="13" fill="var(--cf-amber)">∠ = {{ angDeg }}°</text>
        <text x="40" y="40" font-size="13" fill="var(--cf-blue)">
          {{ cfg.mode === 'complement' ? `余角 = 90° − ${angDeg}° = ${90 - angDeg}°，补角 = 180° − ${angDeg}° = ${180 - angDeg}°` : `1° = 60′，1′ = 60″；当前角 = ${angDeg}°` }}
        </text>
        <text x="40" y="230" font-size="12" class="cf-muted">
          {{ cfg.mode === 'complement' ? '同角或等角的余角相等，同角或等角的补角相等' : '角平分线：∠AOC = ∠BOC = ½∠AOB；度分秒加减借 1 当 60' }}
        </text>
      </template>
    </svg>

    <div v-if="sliderCfg" class="cf-sliders">
      <label>
        <span>{{ sliderCfg.label }} = {{ fmt(param, sliderCfg.step < 1 ? 1 : 0) }}</span>
        <input v-model.number="param" type="range" :min="sliderCfg.min" :max="sliderCfg.max" :step="sliderCfg.step" />
      </label>
    </div>
    <div class="cf-readout">
      <span>步骤 {{ props.step + 1 }} / 4</span>
      <span>{{ props.playing ? '播放中：动点随进度移动' : '暂停：可拖动滑块或点击步骤' }}</span>
    </div>
  </div>
</template>
