<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'property' | 'multiply' | 'add' | 'exponent' | 'equation'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '分式的概念与取值' },
  { value: 'property', label: '基本性质与约分通分' },
  { value: 'multiply', label: '乘除与乘方' },
  { value: 'add', label: '加减运算' },
  { value: 'exponent', label: '整数指数幂' },
  { value: 'equation', label: '分式方程' }
]

const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'concept')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '分式实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})

const fmt = (n: number, d = 2) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const frac = (n: number, d: number) => {
  if (!d) return '—'
  const g = (a: number, b: number): number => (b ? g(b, a % b) : Math.abs(a))
  const k = g(n, d) || 1
  let nn = n / k
  let dd = d / k
  if (dd < 0) {
    nn = -nn
    dd = -dd
  }
  return dd === 1 ? String(nn) : `${nn}/${dd}`
}

/* ================= 分式的概念与取值 ================= */
const cX = ref(2)
const cA = ref(3)
const cShown = computed(() => (playing.value ? -3 + 9 * pingPong(t.value) : cX.value))
const conceptGeom = computed(() => {
  const x = clamp(cShown.value, -3, 6)
  const a = clamp(cA.value, 1, 5)
  // (x + a) / (x - 2)
  const den = x - 2
  const num = x + a
  const defined = Math.abs(den) > 1e-6
  const zero = defined && Math.abs(num) < 1e-6
  return { x, a, num, den, defined, zero, value: defined ? num / den : NaN }
})

/* ================= 基本性质与约分通分 ================= */
const propK = ref(2)
const propShown = computed(() => (playing.value ? 1 + Math.round(3 * pingPong(t.value)) : clamp(Math.round(propK.value), 1, 4)))
const propGeom = computed(() => {
  const k = propShown.value
  // (x + 1) / (x² - 1) = 1 / (x - 1)（x ≠ ±1）
  const x = 3
  const numerator = (x + 1) * k
  const denominator = (x - 1) * (x + 1) * k
  const simplifiedNum = 1 * k
  const simplifiedDen = (x - 1) * k
  return { k, x, numerator, denominator, simplifiedNum, simplifiedDen }
})

/* ================= 乘除与乘方 ================= */
const mulA = ref(2)
const mulB = ref(3)
const mulC = ref(4)
const mulShown = computed(() => {
  if (playing.value) {
    return {
      a: clamp(Math.round(1 + 3 * pingPong(t.value)), 1, 4),
      b: clamp(Math.round(1 + 3 * pingPong(t.value * 1.2 + 0.2)), 1, 4),
      c: clamp(Math.round(2 + 2 * pingPong(t.value * 0.8 + 0.4)), 2, 4)
    }
  }
  return { a: clamp(Math.round(mulA.value), 1, 4), b: clamp(Math.round(mulB.value), 1, 4), c: clamp(Math.round(mulC.value), 2, 4) }
})
const mulGeom = computed(() => {
  const { a, b, c } = mulShown.value
  // (a/b) · (b/c) = a/c；再算 (a/b)² = a²/b²
  const lhsNum = a * b
  const lhsDen = b * c
  const sqNum = a * a
  const sqDen = b * b
  return { a, b, c, lhsNum, lhsDen, product: frac(lhsNum, lhsDen), sqNum, sqDen, square: frac(sqNum, sqDen) }
})

/* ================= 加减运算 ================= */
const addM = ref(3)
const addN = ref(4)
const addK = ref(2)
const addShown = computed(() => {
  if (playing.value) {
    return {
      m: clamp(Math.round(2 + 4 * pingPong(t.value)), 2, 6),
      n: clamp(Math.round(2 + 4 * pingPong(t.value * 1.1 + 0.3)), 2, 6),
      k: clamp(Math.round(1 + 2 * pingPong(t.value * 0.9 + 0.1)), 1, 3)
    }
  }
  return { m: clamp(Math.round(addM.value), 2, 6), n: clamp(Math.round(addN.value), 2, 6), k: clamp(Math.round(addK.value), 1, 3) }
})
const addGeom = computed(() => {
  const { m, n, k } = addShown.value
  // 1/m + k/n = (n + km)/(mn)
  const num = n + k * m
  const den = m * n
  // 1/m - k/n = (n - km)/(mn)
  const numSub = n - k * m
  const lcm = m * n
  return { m, n, k, num, den, sum: frac(num, den), numSub, sub: frac(numSub, den), lcm, diff: num - n }
})

/* ================= 整数指数幂 ================= */
const expBase = ref(2)
const expN = ref(3)
const expShown = computed(() => ({
  base: clamp(Math.round(playing.value ? 2 + 2 * pingPong(t.value) : expBase.value), 2, 4),
  n: clamp(Math.round(playing.value ? 1 + 3 * pingPong(t.value * 1.2 + 0.1) : expN.value), 1, 4)
}))
const expGeom = computed(() => {
  const { base, n } = expShown.value
  return {
    base, n,
    positive: Math.pow(base, n),
    negative: 1 / Math.pow(base, n),
    zero: 1,
    mul: frac(1, Math.pow(base, n)),
    div: Math.pow(base, n)
  }
})

/* ================= 分式方程 ================= */
const eqA = ref(3)
const eqShown = computed(() => ({
  a: clamp(Math.round(playing.value ? 1 + 3 * pingPong(t.value) : eqA.value), 1, 4)
}))
const eqGeom = computed(() => {
  const a = eqShown.value.a
  // 解方程 2/(x - 1) = a/(x + 1) → 2(x + 1) = a(x - 1) → x = (2 + a)/(a - 2)（a ≠ 2）
  const xNum = 2 + a
  const xDen = a - 2
  const root = xDen === 0 ? NaN : xNum / xDen
  const validRoot = Number.isFinite(root) && Math.abs(root - 1) > 1e-6 && Math.abs(root + 1) > 1e-6
  return { a, xNum, xDen, root, validRoot, rootText: xDen === 0 ? '无解' : frac(xNum, xDen) }
})
</script>

<template>
  <div class="player jm3-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">看分母、约公因式、去分母验根：把分式的概念、运算与方程“动”起来</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button
        v-for="tb in allowedTabs"
        :key="tb.value"
        type="button"
        :class="{ on: tab === tb.value }"
        @click="tab = tb.value"
      >
        {{ tb.label }}
      </button>
    </div>

    <!-- 分式的概念与取值 -->
    <template v-if="tab === 'concept'">
      <div class="formula">
        分式 (x + {{ conceptGeom.a }}) / (x − 2)：当 x = {{ fmt(conceptGeom.x, 1) }} 时，分母 = {{ fmt(conceptGeom.den, 1) }} → {{ conceptGeom.defined ? (conceptGeom.zero ? '值为 0' : '有意义，值为 ' + fmt(conceptGeom.value, 2)) : '无意义' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="分式概念与取值动态演示">
        <line x1="56" y1="196" x2="584" y2="196" class="lab-axis" />
        <line x1="320" y1="36" x2="320" y2="248" class="lab-axis" />
        <line x1="120" y1="48" x2="120" y2="244" class="lab-red" stroke-dasharray="5 4" />
        <line x1="220" y1="48" x2="220" y2="244" class="lab-faint lab-dash" />
        <text x="112" y="40" font-size="11" fill="var(--j3-red)">x = 2（无意义）</text>
        <text x="182" y="40" font-size="11" fill="var(--j3-green)">x = -{{ conceptGeom.a }}（值为 0）</text>
        <rect x="386" y="66" width="196" height="104" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <text x="484" y="106" text-anchor="middle" font-size="20" fill="var(--j3-blue)">(x + {{ conceptGeom.a }}) / (x − 2)</text>
        <text x="484" y="142" text-anchor="middle" font-size="13" class="lab-faint">分式有意义 ⇔ 分母 ≠ 0</text>
        <circle :cx="120 + (conceptGeom.x + 3) * 54" :cy="196" r="6" :class="conceptGeom.zero ? 'lab-dot-green' : 'lab-dot-blue'" />
        <text :x="120 + (conceptGeom.x + 3) * 54" y="222" text-anchor="middle" font-size="13" :fill="conceptGeom.defined ? 'var(--j3-blue)' : 'var(--j3-red)'">x = {{ fmt(conceptGeom.x, 1) }}</text>
        <text x="56" y="264" font-size="12" class="lab-faint">分式的值为 0：分子 = 0 且分母 ≠ 0（缺一不可）</text>
      </svg>
      <div class="sliders">
        <label><span>x = {{ fmt(conceptGeom.x, 1) }}</span><input v-model.number="cX" type="range" min="-3" max="6" step="0.5" /></label>
        <label><span>常数 a = {{ conceptGeom.a }}</span><input v-model.number="cA" type="range" min="1" max="5" step="1" /></label>
      </div>
      <div class="readout">
        <span>分子 = {{ fmt(conceptGeom.num, 1) }}</span>
        <span>分母 = {{ fmt(conceptGeom.den, 1) }}</span>
        <span>{{ conceptGeom.defined ? '分式有意义' : '分式无意义' }}</span>
        <span>{{ fmt(conceptGeom.x, 1) === '2' ? '分母为 0，无意义' : conceptGeom.zero ? '分子为 0，分式值为 0' : '一般取值' }}</span>
      </div>
      <p class="note">判断分式有无意义、值为 0，关键看分母：分母不为 0 才有意义；分式值为 0 需分子为 0 且分母不为 0。整式与分式的区别在于分母中是否含有字母。</p>
    </template>

    <!-- 基本性质与约分通分 -->
    <template v-else-if="tab === 'property'">
      <div class="formula">
        (x + 1) / (x² − 1) = (x + 1)(x − 1) / [(x + 1)(x − 1)(x − 1)]... 约分：分子分母同乘 k = {{ propGeom.k }}；(x + 1) / (x² − 1) = 1 / (x − 1)（x ≠ ±1）
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="分式基本性质与约分动态演示">
        <rect x="60" y="62" width="230" height="112" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <text x="175" y="102" text-anchor="middle" font-size="16" fill="var(--j3-blue)">同乘 k = {{ propGeom.k }}</text>
        <text x="175" y="138" text-anchor="middle" font-size="14" class="lab-faint">{{ propGeom.numerator }} / {{ propGeom.denominator }}</text>
        <line x1="330" y1="118" x2="390" y2="118" class="lab-amber" stroke-width="3" />
        <polygon points="390,118 372,108 372,128" fill="var(--j3-amber)" />
        <rect x="406" y="62" width="186" height="112" rx="12" class="lab-area-green" stroke="var(--j3-green)" stroke-width="2" />
        <text x="499" y="102" text-anchor="middle" font-size="16" fill="var(--j3-green)">约分后</text>
        <text x="499" y="138" text-anchor="middle" font-size="14" fill="var(--j3-green)">{{ propGeom.simplifiedNum }} / {{ propGeom.simplifiedDen }}</text>
        <text x="60" y="206" font-size="14" fill="var(--j3-blue)">分式基本性质：分子与分母同乘（或除以）同一个不等于 0 的整式，分式的值不变</text>
        <text x="60" y="238" font-size="13" class="lab-faint">约分：把分子分母的公因式约去；通分：把异分母化为同分母（找最简公分母）</text>
        <text x="60" y="264" font-size="12" class="lab-faint">系数看最大公约数，字母看最低次幂、整体因式看最低次幂；约分前先分解因式</text>
      </svg>
      <div class="sliders">
        <label><span>同乘的因式 k = {{ propGeom.k }}</span><input v-model.number="propK" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>取 x = {{ propGeom.x }}</span>
        <span>原式 = {{ propGeom.numerator }} / {{ propGeom.denominator }}</span>
        <span>约分后 = {{ propGeom.simplifiedNum }} / {{ propGeom.simplifiedDen }}</span>
        <span>分子分母同乘 k 值不变</span>
      </div>
      <p class="note">分式基本性质是约分与通分的依据：分子、分母同乘或同除以同一个不为 0 的整式。约分的关键是找公因式，通分的关键是找最简公分母，结果要化为最简分式。</p>
    </template>

    <!-- 乘除与乘方 -->
    <template v-else-if="tab === 'multiply'">
      <div class="formula">
        ({{ mulGeom.a }}/{{ mulGeom.b }}) × ({{ mulGeom.b }}/{{ mulGeom.c }}) = ({{ mulGeom.lhsNum }}) / ({{ mulGeom.lhsDen }}) = {{ mulGeom.product }}；乘方 ({{ mulGeom.a }}/{{ mulGeom.b }})² = {{ mulGeom.sqNum }}/{{ mulGeom.sqDen }} = {{ mulGeom.square }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="分式乘除与乘方动态演示">
        <g transform="translate(56,70)">
          <text x="30" y="-8" text-anchor="middle" font-size="17" fill="var(--j3-blue)">{{ mulGeom.a }}</text>
          <line x1="4" y1="4" x2="56" y2="4" stroke="var(--j3-blue)" stroke-width="2" />
          <text x="30" y="28" text-anchor="middle" font-size="17" fill="var(--j3-blue)">{{ mulGeom.b }}</text>
        </g>
        <text x="136" y="100" font-size="22" fill="var(--j3-amber)">×</text>
        <g transform="translate(178,70)">
          <text x="30" y="-8" text-anchor="middle" font-size="17" fill="var(--j3-amber)">{{ mulGeom.b }}</text>
          <line x1="4" y1="4" x2="56" y2="4" stroke="var(--j3-amber)" stroke-width="2" />
          <text x="30" y="28" text-anchor="middle" font-size="17" fill="var(--j3-amber)">{{ mulGeom.c }}</text>
        </g>
        <text x="260" y="100" font-size="22" fill="var(--j3-blue)">=</text>
        <g transform="translate(304,70)">
          <text x="40" y="-8" text-anchor="middle" font-size="17" fill="var(--j3-blue)">{{ mulGeom.a }} × {{ mulGeom.b }}</text>
          <line x1="4" y1="4" x2="76" y2="4" stroke="var(--j3-blue)" stroke-width="2" />
          <text x="40" y="28" text-anchor="middle" font-size="17" fill="var(--j3-blue)">{{ mulGeom.b }} × {{ mulGeom.c }}</text>
        </g>
        <text x="410" y="100" font-size="22" fill="var(--j3-green)">=</text>
        <rect x="466" y="54" width="118" height="64" rx="12" class="lab-area-green" stroke="var(--j3-green)" stroke-width="2" />
        <text x="525" y="94" text-anchor="middle" font-size="22" fill="var(--j3-green)">{{ mulGeom.product }}</text>
        <text x="60" y="176" font-size="14" fill="var(--j3-blue)">分式乘法：分子乘分子作分子，分母乘分母作分母；有公因式先约分再计算</text>
        <text x="60" y="210" font-size="14" fill="var(--j3-amber)">分式乘方：(a/b)ⁿ = aⁿ / bⁿ（n 为正整数），负号看指数奇偶</text>
        <text x="60" y="244" font-size="14" fill="var(--j3-green)">取 a = {{ mulGeom.a }}，b = {{ mulGeom.b }}：({{ mulGeom.a }}/{{ mulGeom.b }})² = {{ mulGeom.a * mulGeom.a }}/{{ mulGeom.b * mulGeom.b }} = {{ mulGeom.square }}</text>
        <text x="60" y="268" font-size="12" class="lab-faint">除法：除以一个分式等于乘它的倒数；注意运算顺序与符号</text>
      </svg>
      <div class="sliders">
        <label><span>a = {{ mulGeom.a }}</span><input v-model.number="mulA" type="range" min="1" max="4" step="1" /></label>
        <label><span>b = {{ mulGeom.b }}</span><input v-model.number="mulB" type="range" min="1" max="4" step="1" /></label>
        <label><span>c = {{ mulGeom.c }}</span><input v-model.number="mulC" type="range" min="2" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>(a/b)(b/c) = {{ mulGeom.product }}</span>
        <span>未约分：{{ mulGeom.lhsNum }}/{{ mulGeom.lhsDen }}</span>
        <span>(a/b)² = {{ mulGeom.square }}</span>
        <span>平方：{{ mulGeom.sqNum }}/{{ mulGeom.sqDen }}</span>
      </div>
      <p class="note">分式乘除先把分子分母分别相乘（除式取倒数），再约分；分式乘方要把分子、分母分别乘方，注意系数和负号的乘方。结果要化成最简分式。</p>
    </template>

    <!-- 加减运算 -->
    <template v-else-if="tab === 'add'">
      <div class="formula">
        1/{{ addGeom.m }} + {{ addGeom.k }}/{{ addGeom.n }} = ({{ addGeom.n }} + {{ addGeom.k * addGeom.m }}) / {{ addGeom.den }} = {{ addGeom.sum }}；1/{{ addGeom.m }} − {{ addGeom.k }}/{{ addGeom.n }} = {{ addGeom.sub }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="分式加减运算动态演示">
        <rect x="52" y="58" width="250" height="112" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <text x="177" y="96" text-anchor="middle" font-size="15" fill="var(--j3-blue)">同分母：分母不变，分子相加减</text>
        <text x="177" y="132" text-anchor="middle" font-size="14" class="lab-faint">例如 2/x + 3/x = 5/x</text>
        <rect x="52" y="186" width="250" height="66" rx="12" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <text x="177" y="214" text-anchor="middle" font-size="14" fill="var(--j3-amber)">异分母：先通分</text>
        <text x="177" y="238" text-anchor="middle" font-size="12" class="lab-faint">最简公分母 {{ addGeom.m * addGeom.n }}</text>
        <text x="330" y="94" font-size="15" fill="var(--j3-blue)">1/{{ addGeom.m }} + {{ addGeom.k }}/{{ addGeom.n }}</text>
        <text x="330" y="128" font-size="14" class="lab-faint">= {{ addGeom.n }}/{{ addGeom.den }} + {{ addGeom.k * addGeom.m }}/{{ addGeom.den }}</text>
        <text x="330" y="162" font-size="16" fill="var(--j3-green)">= {{ addGeom.num }}/{{ addGeom.den }} = {{ addGeom.sum }}</text>
        <text x="330" y="202" font-size="13" fill="var(--j3-red)">1/{{ addGeom.m }} − {{ addGeom.k }}/{{ addGeom.n }} = {{ addGeom.sub }}</text>
        <text x="330" y="232" font-size="12" class="lab-faint">分子相减后注意去括号变号</text>
        <text x="52" y="270" font-size="12" class="lab-faint">分式加减：同分母直接加减分子；异分母先通分变为同分母；结果约分为最简分式</text>
      </svg>
      <div class="sliders">
        <label><span>分母 m = {{ addGeom.m }}</span><input v-model.number="addM" type="range" min="2" max="6" step="1" /></label>
        <label><span>分母 n = {{ addGeom.n }}</span><input v-model.number="addN" type="range" min="2" max="6" step="1" /></label>
        <label><span>系数 k = {{ addGeom.k }}</span><input v-model.number="addK" type="range" min="1" max="3" step="1" /></label>
      </div>
      <div class="readout">
        <span>公分母 = {{ addGeom.den }}</span>
        <span>和 = {{ addGeom.sum }}</span>
        <span>差 = {{ addGeom.sub }}</span>
        <span>通分：{{ addGeom.n }}/{{ addGeom.den }} 与 {{ addGeom.k * addGeom.m }}/{{ addGeom.den }}</span>
      </div>
      <p class="note">分式加减的关键是通分：分母是多项式时先分解因式，找最简公分母（系数最小公倍数 × 各因式最高次幂）。分子相减时要把整个分子加上括号，避免漏变号。</p>
    </template>

    <!-- 整数指数幂 -->
    <template v-else-if="tab === 'exponent'">
      <div class="formula">
        a⁻ⁿ = 1/aⁿ；取 a = {{ expGeom.base }}，n = {{ expGeom.n }}：{{ expGeom.base }}⁻{{ '⁰¹²³⁴'[expGeom.n] || expGeom.n }} = 1/{{ expGeom.base }}{{ '⁰¹²³⁴'[expGeom.n] || expGeom.n }} = 1/{{ expGeom.positive }} = {{ fmt(expGeom.negative, 4) }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="整数指数幂动态演示">
        <rect x="54" y="58" width="166" height="96" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <text x="137" y="92" text-anchor="middle" font-size="16" fill="var(--j3-blue)">aⁿ</text>
        <text x="137" y="128" text-anchor="middle" font-size="18" fill="var(--j3-blue)">{{ expGeom.base }}{{ '⁰¹²³⁴'[expGeom.n] || expGeom.n }} = {{ expGeom.positive }}</text>
        <rect x="240" y="58" width="166" height="96" rx="12" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <text x="323" y="92" text-anchor="middle" font-size="16" fill="var(--j3-amber)">a⁻ⁿ = 1/aⁿ</text>
        <text x="323" y="128" text-anchor="middle" font-size="18" fill="var(--j3-amber)">1/{{ expGeom.positive }} = {{ fmt(expGeom.negative, 4) }}</text>
        <rect x="426" y="58" width="166" height="96" rx="12" class="lab-area-green" stroke="var(--j3-green)" stroke-width="2" />
        <text x="509" y="92" text-anchor="middle" font-size="16" fill="var(--j3-green)">a⁰ = 1（a ≠ 0）</text>
        <text x="509" y="128" text-anchor="middle" font-size="18" fill="var(--j3-green)">{{ expGeom.base }}⁰ = {{ expGeom.zero }}</text>
        <text x="54" y="196" font-size="14" fill="var(--j3-blue)">同底数幂相除：aᵐ ÷ aⁿ = aᵐ⁻ⁿ（a ≠ 0）；当 m = n 时得到 a⁰ = 1；当 m &lt; n 时得到负整数指数幂</text>
        <text x="54" y="230" font-size="14" fill="var(--j3-amber)">a⁻ⁿ = 1/aⁿ（a ≠ 0，n 为正整数）；负指数幂不是负数，而是正数 aⁿ 的倒数</text>
        <text x="54" y="264" font-size="12" class="lab-faint">用科学记数法表示较小数：0.000 025 = 2.5 × 10⁻⁵；绝对值小于 1 的数也可用 a × 10⁻ⁿ（1 ≤ |a| &lt; 10）</text>
      </svg>
      <div class="sliders">
        <label><span>底数 a = {{ expGeom.base }}</span><input v-model.number="expBase" type="range" min="2" max="4" step="1" /></label>
        <label><span>指数 n = {{ expGeom.n }}</span><input v-model.number="expN" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>{{ expGeom.base }}{{ '⁰¹²³⁴'[expGeom.n] || expGeom.n }} = {{ expGeom.positive }}</span>
        <span>{{ expGeom.base }}⁻{{ expGeom.n }} = 1/{{ expGeom.positive }} = {{ fmt(expGeom.negative, 4) }}</span>
        <span>{{ expGeom.base }}⁰ = 1</span>
        <span>a⁻ⁿ = 1/aⁿ</span>
      </div>
      <p class="note">负整数指数幂的意义是倒数：a⁻ⁿ = 1/aⁿ（a ≠ 0）。注意 a⁰ = 1 的条件是 a ≠ 0；把负指数化成正指数时，先改变指数符号，再取底数的倒数。</p>
    </template>

    <!-- 分式方程 -->
    <template v-else>
      <div class="formula">
        解分式方程 2/(x − 1) = a/(x + 1)（a = {{ eqGeom.a }}）：去分母得 2(x + 1) = a(x − 1) → x = {{ eqGeom.rootText }}；检验 {{ eqGeom.validRoot ? '成立，是原方程的解' : '是增根，原方程无解' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="分式方程与验根动态演示">
        <rect x="54" y="56" width="250" height="106" rx="12" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <text x="179" y="90" text-anchor="middle" font-size="16" fill="var(--j3-blue)">2/(x − 1) = a/(x + 1)</text>
        <text x="179" y="120" text-anchor="middle" font-size="13" class="lab-faint">最简公分母：(x − 1)(x + 1)</text>
        <text x="179" y="146" text-anchor="middle" font-size="13" class="lab-faint">两边同乘 (x − 1)(x + 1)</text>
        <text x="340" y="88" font-size="15" fill="var(--j3-amber)">2(x + 1) = {{ eqGeom.a }}(x − 1)</text>
        <text x="340" y="122" font-size="15" fill="var(--j3-amber)">2x + 2 = {{ eqGeom.a }}x − {{ eqGeom.a }}</text>
        <text x="340" y="156" font-size="15" fill="var(--j3-blue)">({{ 2 - eqGeom.a }})x = {{ -2 - eqGeom.a }}</text>
        <rect x="340" y="176" width="214" height="58" rx="12" :class="eqGeom.validRoot ? 'lab-area-green' : 'lab-area-red'" stroke="var(--j3-blue)" stroke-width="1.5" />
        <text x="447" y="200" text-anchor="middle" font-size="15" :fill="eqGeom.validRoot ? 'var(--j3-green)' : 'var(--j3-red)'">x = {{ eqGeom.rootText }}</text>
        <text x="447" y="222" text-anchor="middle" font-size="11" class="lab-faint">{{ eqGeom.validRoot ? '代入最简公分母 ≠ 0，是原方程的解' : '最简公分母 = 0 或系数为 0，原方程无解' }}</text>
        <text x="54" y="250" font-size="12" class="lab-faint">解分式方程：去分母 → 解整式方程 → 检验（最简公分母是否为 0）→ 写出结论</text>
        <text x="54" y="272" font-size="12" class="lab-faint">增根产生的原因：去分母时两边同乘了可能为 0 的式子，因此必须验根</text>
      </svg>
      <div class="sliders">
        <label><span>a = {{ eqGeom.a }}</span><input v-model.number="eqA" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>去分母：2(x + 1) = {{ eqGeom.a }}(x − 1)</span>
        <span>x = {{ eqGeom.rootText }}</span>
        <span>{{ eqGeom.validRoot ? '验根：代入最简公分母不为 0' : '验根：增根 / 无解' }}</span>
        <span>{{ eqGeom.validRoot ? '原方程的解为 x = ' + eqGeom.rootText : '原方程无解' }}</span>
      </div>
      <p class="note">解分式方程的步骤：找最简公分母、去分母化为整式方程、解整式方程、验根。若最简公分母为 0，则该解是增根，必须舍去；若整式方程无解，则原分式方程也无解。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
