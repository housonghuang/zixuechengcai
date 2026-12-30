<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'power' | 'powerpower' | 'poly' | 'squarediff' | 'perfect'

const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'power', label: '同底数幂相乘' },
  { value: 'powerpower', label: '幂的乘方与积的乘方' },
  { value: 'poly', label: '整式乘法与面积' },
  { value: 'squarediff', label: '平方差公式' },
  { value: 'perfect', label: '完全平方公式' }
]

const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'power')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '整式的乘法实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5400, (p) => {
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
const SUP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
}
const sup = (n: number) => String(n).split('').map((c) => SUP[c] ?? c).join('')

/* ================= 同底数幂相乘 ================= */
const pBase = ref(3)
const pM = ref(3)
const pN = ref(2)
const pShown = computed(() => ({
  base: clamp(Math.round(playing.value ? 2 + 2 * pingPong(t.value) : pBase.value), 2, 4),
  m: clamp(pM.value, 1, 4),
  n: clamp(pN.value, 1, 4)
}))
const powerGeom = computed(() => {
  const { base, m, n } = pShown.value
  const lhs = Math.pow(base, m) * Math.pow(base, n)
  const rhs = Math.pow(base, m + n)
  return { base, m, n, lhs, rhs, expr: `${base}${sup(m)} × ${base}${sup(n)} = ${base}${sup(m + n)} = ${rhs}` }
})

/* ================= 幂的乘方与积的乘方 ================= */
type PPMode = 'power' | 'product' | 'sign'
const ppModes: { value: PPMode; label: string }[] = [
  { value: 'power', label: '幂的乘方' },
  { value: 'product', label: '积的乘方' },
  { value: 'sign', label: '负号的幂' }
]
const ppMode = ref<PPMode>('power')
const ppBase = ref(2)
const ppB = ref(3)
const ppM = ref(2)
const ppN = ref(3)
const ppNShown = computed(() => (playing.value ? 1 + Math.round(3 * pingPong(t.value)) : ppN.value))
const ppView = computed(() => {
  const a = clamp(ppBase.value, 2, 4)
  const b = clamp(ppB.value, 2, 4)
  const m = clamp(ppM.value, 1, 3)
  const n = clamp(ppNShown.value, 1, 4)
  return { a, b, m, n, pp: Math.pow(a, m), powerLhs: Math.pow(Math.pow(a, m), n), powerRhs: Math.pow(a, m * n), prodLhs: Math.pow(a * b, n), prodRhs: Math.pow(a, n) * Math.pow(b, n), signLhs: Math.pow(-a, n), signRhs: (n % 2 === 0 ? 1 : -1) * Math.pow(a, n), even: n % 2 === 0 }
})

/* ================= 整式乘法与面积 ================= */
const polyA = ref(2)
const polyB = ref(3)
const polyGeom = computed(() => {
  const a = clamp(Math.round(polyA.value), 1, 5)
  const b = clamp(Math.round(polyB.value), 1, 5)
  const unit = 34
  const x2 = 150
  const aW = a * unit
  const bW = b * unit
  const ox = 70
  const oy = 54
  return { a, b, unit, x2, aW, bW, ox, oy, mid: a + b, ab: a * b, total: Math.pow(a + b, 2) - a * a - b * b }
})

/* ================= 平方差公式 ================= */
const sqA = ref(6)
const sqB = ref(2)
const sqBShown = computed(() => {
  const a = clamp(Math.round(sqA.value), 3, 10)
  if (playing.value) return Math.max(1, Math.min(a - 1, Math.round(1 + (a - 2) * pingPong(t.value))))
  return clamp(Math.round(sqB.value), 1, a - 1)
})
const sqGeom = computed(() => {
  const a = clamp(Math.round(sqA.value), 3, 10)
  const b = clamp(sqBShown.value, 1, a - 1)
  const u = 20
  const A = a * u
  const B = b * u
  const x0 = 46
  const y0 = 34
  const lshape = [
    { x: x0, y: y0 },
    { x: x0 + A, y: y0 },
    { x: x0 + A, y: y0 + A - B },
    { x: x0 + A - B, y: y0 + A - B },
    { x: x0 + A - B, y: y0 + A },
    { x: x0, y: y0 + A }
  ]
  const rect = { x: 330, y: 96, w: (a + b) * 13, h: (a - b) * 15 }
  return {
    a, b, A, B, x0, y0, lshape, rect,
    sqArea: a * a - b * b,
    rectArea: (a + b) * (a - b),
    lPoly: lshape.map((p) => `${p.x},${p.y}`).join(' ')
  }
})

/* ================= 完全平方公式 ================= */
type PerfMode = 'sum' | 'diff' | 'shift'
const perfModes: { value: PerfMode; label: string }[] = [
  { value: 'sum', label: '和的平方' },
  { value: 'diff', label: '差的平方' },
  { value: 'shift', label: '公式变形' }
]
const perfMode = ref<PerfMode>('sum')
const perfA = ref(5)
const perfB = ref(2)
const perfGeom = computed(() => {
  const a = clamp(Math.round(perfA.value), 3, 7)
  const bRaw = clamp(Math.round(perfB.value), 1, 4)
  const b = Math.min(bRaw, a - 1)
  const u = 26
  const x0 = 64
  const y0 = 56
  const aW = a * u
  const bW = b * u
  const sum = Math.pow(a + b, 2)
  const diff = Math.pow(a - b, 2)
  const a2 = a * a
  const b2 = b * b
  const twoAb = 2 * a * b
  return {
    a, b, u, x0, y0, aW, bW,
    sum, diff, a2, b2, twoAb,
    ax: a + b, bx: a - b,
    rightX: 360
  }
})
</script>

<template>
  <div class="player jm3-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">算指数、拼面积、验公式：把整式的乘法法则“动”起来</span>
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

    <!-- 同底数幂相乘 -->
    <template v-if="tab === 'power'">
      <div class="formula">a{{ sup(powerGeom.m) }} · a{{ sup(powerGeom.n) }} = a{{ sup(powerGeom.m + powerGeom.n) }}；取 a = {{ powerGeom.base }}：{{ powerGeom.expr }}</div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="同底数幂相乘动态演示">
        <g v-for="i in powerGeom.m" :key="'pm' + i">
          <rect :x="52 + (i - 1) * 62" y="72" width="48" height="48" rx="10" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <text :x="76 + (i - 1) * 62" y="102" text-anchor="middle" font-size="18" fill="var(--j3-blue)">{{ powerGeom.base }}</text>
        </g>
        <text :x="52 + powerGeom.m * 62 + 4" y="104" font-size="22" fill="var(--j3-amber)">×</text>
        <g v-for="i in powerGeom.n" :key="'pn' + i">
          <rect :x="52 + powerGeom.m * 62 + 30 + (i - 1) * 62" y="72" width="48" height="48" rx="10" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <text :x="76 + powerGeom.m * 62 + 30 + (i - 1) * 62" y="102" text-anchor="middle" font-size="18" fill="var(--j3-amber)">{{ powerGeom.base }}</text>
        </g>
        <text x="52" y="160" font-size="15" fill="var(--j3-blue)">前 {{ powerGeom.m }} 个 {{ powerGeom.base }} 相乘：{{ powerGeom.base }}{{ sup(powerGeom.m) }} = {{ Math.pow(powerGeom.base, powerGeom.m) }}</text>
        <text x="52" y="188" font-size="15" fill="var(--j3-amber)">后 {{ powerGeom.n }} 个 {{ powerGeom.base }} 相乘：{{ powerGeom.base }}{{ sup(powerGeom.n) }} = {{ Math.pow(powerGeom.base, powerGeom.n) }}</text>
        <text x="52" y="222" font-size="16" fill="var(--j3-green)">合起来共 {{ powerGeom.m + powerGeom.n }} 个 {{ powerGeom.base }} 相乘 = {{ powerGeom.base }}{{ sup(powerGeom.m + powerGeom.n) }} = {{ powerGeom.rhs }}</text>
        <text x="52" y="252" font-size="12" class="lab-faint">同底数幂相乘：底数不变，指数相加；注意 a 与 a + a 合并同类项的区别</text>
      </svg>
      <div class="legend">
        <span><i style="background: #60a5fa"></i>第一个幂的因式（{{ powerGeom.m }} 个）</span>
        <span><i style="background: #fbbf24"></i>第二个幂的因式（{{ powerGeom.n }} 个）</span>
      </div>
      <div class="sliders">
        <label><span>底数 a = {{ powerGeom.base }}</span><input v-model.number="pBase" type="range" min="2" max="4" step="1" /></label>
        <label><span>指数 m = {{ powerGeom.m }}</span><input v-model.number="pM" type="range" min="1" max="4" step="1" /></label>
        <label><span>指数 n = {{ powerGeom.n }}</span><input v-model.number="pN" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>{{ powerGeom.expr }}</span>
        <span>{{ powerGeom.lhs }} = {{ powerGeom.rhs }}</span>
        <span>a{{ sup(powerGeom.m) }} · a{{ sup(powerGeom.n) }} = a{{ sup(powerGeom.m + powerGeom.n) }}</span>
      </div>
      <p class="note">同底数幂相乘的法则：底数不变，指数相加，即 aᵐ · aⁿ = aᵐ⁺ⁿ（m、n 为正整数）。不要把“指数相加”误写成“指数相乘”，也不要与合并同类项混淆：a³ + a³ = 2a³，而 a³ · a³ = a⁶。</p>
    </template>

    <!-- 幂的乘方与积的乘方 -->
    <template v-else-if="tab === 'powerpower'">
      <div class="picks">
        <button v-for="m in ppModes" :key="m.value" type="button" :class="{ on: ppMode === m.value }" @click="ppMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        <template v-if="ppMode === 'power'">(a{{ sup(ppView.m) }}){{ sup(ppView.n) }} = a{{ sup(ppView.m) }}ˣ{{ sup(ppView.n) }} = a{{ sup(ppView.m * ppView.n) }}；取 a = {{ ppView.a }}：({{ ppView.a }}{{ sup(ppView.m) }}){{ sup(ppView.n) }} = {{ ppView.powerLhs }} = {{ ppView.powerRhs }}</template>
        <template v-else-if="ppMode === 'product'">(ab){{ sup(ppView.n) }} = a{{ sup(ppView.n) }} · b{{ sup(ppView.n) }}；取 a = {{ ppView.a }}，b = {{ ppView.b }}：({{ ppView.a }} × {{ ppView.b }}){{ sup(ppView.n) }} = {{ ppView.prodLhs }} = {{ ppView.prodRhs }}</template>
        <template v-else>(-a){{ sup(ppView.n) }} = {{ ppView.even ? '+' : '−' }}a{{ sup(ppView.n) }}；取 a = {{ ppView.a }}：(-{{ ppView.a }}){{ sup(ppView.n) }} = {{ ppView.signLhs }} = {{ ppView.signRhs }}</template>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 270" role="img" aria-label="幂的乘方与积的乘方动态演示">
        <template v-if="ppMode === 'power'">
          <g v-for="row in ppView.n" :key="'r' + row">
            <g v-for="col in ppView.m" :key="'c' + row + '-' + col">
              <rect :x="56 + (row - 1) * (ppView.m * 44 + 24) + (col - 1) * 44" :y="70 + 0" width="36" height="36" rx="8" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
              <text :x="74 + (row - 1) * (ppView.m * 44 + 24) + (col - 1) * 44" y="94" text-anchor="middle" font-size="14" fill="var(--j3-blue)">a</text>
            </g>
            <text :x="56 + (row - 1) * (ppView.m * 44 + 24) + ppView.m * 44 + 2" y="94" font-size="12" class="lab-faint">a{{ sup(ppView.m) }}</text>
          </g>
          <text x="52" y="150" font-size="14" fill="var(--j3-amber)">每一行都是 a{{ sup(ppView.m) }}，共有 {{ ppView.n }} 行，合计 {{ ppView.m * ppView.n }} 个 a 相乘</text>
          <text x="52" y="184" font-size="15" fill="var(--j3-green)">(a{{ sup(ppView.m) }}){{ sup(ppView.n) }} = a{{ sup(ppView.m * ppView.n) }} → 底数不变，指数相乘</text>
          <text x="52" y="224" font-size="13" class="lab-faint">取 a = {{ ppView.a }} 验证：({{ ppView.a }}{{ sup(ppView.m) }}){{ sup(ppView.n) }} = {{ ppView.powerLhs }}，{{ ppView.a }}{{ sup(ppView.m * ppView.n) }} = {{ ppView.powerRhs }}</text>
        </template>
        <template v-else-if="ppMode === 'product'">
          <g v-for="i in ppView.n" :key="'pa' + i">
            <rect :x="52 + (i - 1) * 64" y="70" width="46" height="46" rx="10" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
            <text :x="75 + (i - 1) * 64" y="100" text-anchor="middle" font-size="16" fill="var(--j3-blue)">a</text>
          </g>
          <text :x="52 + ppView.n * 64" y="100" font-size="20" fill="var(--j3-amber)">·</text>
          <g v-for="i in ppView.n" :key="'pb' + i">
            <rect :x="52 + ppView.n * 64 + 22 + (i - 1) * 64" y="70" width="46" height="46" rx="10" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
            <text :x="75 + ppView.n * 64 + 22 + (i - 1) * 64" y="100" text-anchor="middle" font-size="16" fill="var(--j3-amber)">b</text>
          </g>
          <text x="52" y="154" font-size="14" fill="var(--j3-blue)">积的乘方：每个因式分别乘方，再把所得的幂相乘</text>
          <text x="52" y="188" font-size="15" fill="var(--j3-green)">({{ ppView.a }} × {{ ppView.b }}){{ sup(ppView.n) }} = {{ ppView.a }}{{ sup(ppView.n) }} × {{ ppView.b }}{{ sup(ppView.n) }} = {{ ppView.prodRhs }}</text>
          <text x="52" y="226" font-size="13" class="lab-faint">系数也要乘方：(-2x)³ = (-2)³ · x³ = -8x³，不要漏掉系数的符号与乘方</text>
        </template>
        <template v-else>
          <text x="160" y="104" font-size="30" fill="var(--j3-blue)">(-{{ ppView.a }}){{ sup(ppView.n) }}</text>
          <text x="360" y="104" font-size="30" fill="var(--j3-green)">= {{ ppView.signLhs }}</text>
          <rect x="150" y="140" width="330" height="54" rx="12" :class="ppView.even ? 'lab-area-green' : 'lab-area-red'" stroke="var(--j3-amber)" stroke-width="1.5" />
          <text x="315" y="173" text-anchor="middle" font-size="15" :fill="ppView.even ? 'var(--j3-green)' : 'var(--j3-red)'">
            指数 n = {{ ppView.n }} 是{{ ppView.even ? '偶数' : '奇数' }} → 结果为{{ ppView.even ? '正' : '负' }}
          </text>
          <text x="52" y="228" font-size="13" class="lab-faint">负数的偶次幂是正数，奇次幂是负数；0 的任何正整数次幂都是 0</text>
          <text x="52" y="254" font-size="13" class="lab-faint">(-a){{ sup(ppView.n) }} 与 -a{{ sup(ppView.n) }}：前者底数为 -a，后者底数为 a、结果为负</text>
        </template>
      </svg>
      <div class="sliders">
        <label><span>底数 a = {{ ppView.a }}</span><input v-model.number="ppBase" type="range" min="2" max="4" step="1" /></label>
        <label v-if="ppMode === 'product'"><span>底数 b = {{ ppView.b }}</span><input v-model.number="ppB" type="range" min="2" max="4" step="1" /></label>
        <label v-if="ppMode === 'power'"><span>指数 m = {{ ppView.m }}</span><input v-model.number="ppM" type="range" min="1" max="3" step="1" /></label>
        <label><span>指数 n = {{ ppView.n }}</span><input v-model.number="ppN" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <template v-if="ppMode === 'power'">
          <span>(a{{ sup(ppView.m) }}){{ sup(ppView.n) }} = a{{ sup(ppView.m * ppView.n) }}</span>
          <span>{{ ppView.powerLhs }} = {{ ppView.powerRhs }}</span>
        </template>
        <template v-else-if="ppMode === 'product'">
          <span>(ab){{ sup(ppView.n) }} = a{{ sup(ppView.n) }}b{{ sup(ppView.n) }}</span>
          <span>{{ ppView.prodLhs }} = {{ ppView.prodRhs }}</span>
        </template>
        <template v-else>
          <span>n = {{ ppView.n }}（{{ ppView.even ? '偶数' : '奇数' }}）</span>
          <span>(-{{ ppView.a }}){{ sup(ppView.n) }} = {{ ppView.signLhs }}</span>
        </template>
      </div>
      <p class="note">幂的乘方：底数不变，指数相乘，(aᵐ)ⁿ = aᵐⁿ；积的乘方：把积的每个因式分别乘方，再把幂相乘，(ab)ⁿ = aⁿbⁿ。逆用公式时要注意指数拆分与符号。</p>
    </template>

    <!-- 整式乘法与面积 -->
    <template v-else-if="tab === 'poly'">
      <div class="formula">(x + {{ polyGeom.b }})(x + {{ polyGeom.a }}) = x² + {{ polyGeom.mid }}x + {{ polyGeom.b * polyGeom.a }}（把 x² 看作边长 x 的正方形面积）</div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="多项式乘法面积模型动态演示">
        <rect :x="polyGeom.ox" :y="polyGeom.oy" :width="polyGeom.x2 + polyGeom.aW" :height="polyGeom.x2 + polyGeom.bW" fill="none" stroke="var(--j3-border)" stroke-width="1.5" />
        <rect :x="polyGeom.ox" :y="polyGeom.oy" :width="polyGeom.x2" :height="polyGeom.x2" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <rect :x="polyGeom.ox + polyGeom.x2" :y="polyGeom.oy" :width="polyGeom.aW" :height="polyGeom.x2" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <rect :x="polyGeom.ox" :y="polyGeom.oy + polyGeom.x2" :width="polyGeom.x2" :height="polyGeom.bW" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <rect :x="polyGeom.ox + polyGeom.x2" :y="polyGeom.oy + polyGeom.x2" :width="polyGeom.aW" :height="polyGeom.bW" class="lab-area-green" stroke="var(--j3-green)" stroke-width="2" />
        <text :x="polyGeom.ox + polyGeom.x2 / 2" :y="polyGeom.oy + polyGeom.x2 / 2 + 6" text-anchor="middle" font-size="18" fill="var(--j3-blue)">x²</text>
        <text :x="polyGeom.ox + polyGeom.x2 + polyGeom.aW / 2" :y="polyGeom.oy + polyGeom.x2 / 2 + 4" text-anchor="middle" font-size="13" fill="var(--j3-amber)">{{ polyGeom.a }}x</text>
        <text :x="polyGeom.ox + polyGeom.x2 / 2" :y="polyGeom.oy + polyGeom.x2 + polyGeom.bW / 2 + 4" text-anchor="middle" font-size="13" fill="var(--j3-amber)">{{ polyGeom.b }}x</text>
        <text :x="polyGeom.ox + polyGeom.x2 + polyGeom.aW / 2" :y="polyGeom.oy + polyGeom.x2 + polyGeom.bW / 2 + 4" text-anchor="middle" font-size="12" fill="var(--j3-green)">{{ polyGeom.b * polyGeom.a }}</text>
        <text :x="polyGeom.ox + (polyGeom.x2 + polyGeom.aW) / 2" :y="polyGeom.oy - 10" text-anchor="middle" font-size="12" class="lab-faint">宽 x + {{ polyGeom.b }}</text>
        <text :x="polyGeom.ox - 12" :y="polyGeom.oy + (polyGeom.x2 + polyGeom.bW) / 2" text-anchor="middle" font-size="12" class="lab-faint" :transform="`rotate(-90 ${polyGeom.ox - 12} ${polyGeom.oy + (polyGeom.x2 + polyGeom.bW) / 2})`">高 x + {{ polyGeom.a }}</text>
        <text x="378" y="88" font-size="15" fill="var(--j3-blue)">(x + {{ polyGeom.b }})(x + {{ polyGeom.a }})</text>
        <text x="378" y="126" font-size="14" class="lab-faint">= x · x + x · {{ polyGeom.a }} + {{ polyGeom.b }} · x + {{ polyGeom.b }} · {{ polyGeom.a }}</text>
        <text x="378" y="164" font-size="15" fill="var(--j3-green)">= x² + {{ polyGeom.mid }}x + {{ polyGeom.b * polyGeom.a }}</text>
        <text x="52" y="262" font-size="12" class="lab-faint">多项式乘多项式：用第一个多项式的每一项乘第二个多项式的每一项，再把所得的积相加</text>
      </svg>
      <div class="legend">
        <span><i style="background: #60a5fa"></i>x²</span>
        <span><i style="background: #fbbf24"></i>{{ polyGeom.a }}x 与 {{ polyGeom.b }}x</span>
        <span><i style="background: #34d399"></i>常数项 {{ polyGeom.b * polyGeom.a }}</span>
      </div>
      <div class="sliders">
        <label><span>常数 a = {{ polyGeom.a }}</span><input v-model.number="polyA" type="range" min="1" max="5" step="1" /></label>
        <label><span>常数 b = {{ polyGeom.b }}</span><input v-model.number="polyB" type="range" min="1" max="5" step="1" /></label>
      </div>
      <div class="readout">
        <span>(x + {{ polyGeom.b }})(x + {{ polyGeom.a }})</span>
        <span>= x² + {{ polyGeom.mid }}x + {{ polyGeom.b * polyGeom.a }}</span>
        <span>一次项系数 = {{ polyGeom.b }} + {{ polyGeom.a }} = {{ polyGeom.mid }}</span>
        <span>常数项 = {{ polyGeom.b }} × {{ polyGeom.a }} = {{ polyGeom.b * polyGeom.a }}</span>
      </div>
      <p class="note">单项式乘多项式用分配律：m(a + b + c) = ma + mb + mc；多项式乘多项式同样逐项相乘后合并同类项。用面积模型可以直观检查各项系数和符号。</p>
    </template>

    <!-- 平方差公式 -->
    <template v-else-if="tab === 'squarediff'">
      <div class="formula">a² − b² = (a + b)(a − b)；取 a = {{ sqGeom.a }}，b = {{ sqGeom.b }}：{{ sqGeom.a }}² − {{ sqGeom.b }}² = {{ sqGeom.sqArea }} = ({{ sqGeom.a }} + {{ sqGeom.b }})({{ sqGeom.a }} − {{ sqGeom.b }})</div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="平方差公式面积模型动态演示">
        <polygon :points="sqGeom.lPoly" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
        <rect :x="sqGeom.x0 + sqGeom.A - sqGeom.B" :y="sqGeom.y0 + sqGeom.A - sqGeom.B" :width="sqGeom.B" :height="sqGeom.B" fill="var(--j3-red)" fill-opacity="0.22" stroke="var(--j3-red)" stroke-width="1.5" stroke-dasharray="5 4" />
        <text :x="sqGeom.x0 + sqGeom.A - sqGeom.B / 2" :y="sqGeom.y0 + sqGeom.A - sqGeom.B / 2 + 4" text-anchor="middle" font-size="12" fill="var(--j3-red)">b²</text>
        <text :x="sqGeom.x0 + sqGeom.A / 2 - 10" :y="sqGeom.y0 + sqGeom.A / 2" text-anchor="middle" font-size="16" fill="var(--j3-blue)">a² − b²</text>
        <text :x="sqGeom.x0 + sqGeom.A + 16" :y="sqGeom.y0 + 30" font-size="12" class="lab-faint">a = {{ sqGeom.a }}</text>
        <rect :x="sqGeom.rect.x" :y="sqGeom.rect.y" :width="sqGeom.rect.w" :height="sqGeom.rect.h" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
        <text :x="sqGeom.rect.x + sqGeom.rect.w / 2" :y="sqGeom.rect.y + sqGeom.rect.h / 2 + 4" text-anchor="middle" font-size="13" fill="var(--j3-amber)">{{ sqGeom.rectArea }}</text>
        <text :x="sqGeom.rect.x + sqGeom.rect.w / 2" :y="sqGeom.rect.y + sqGeom.rect.h + 20" text-anchor="middle" font-size="12" class="lab-faint">长 = a + b = {{ sqGeom.a + sqGeom.b }}</text>
        <text :x="sqGeom.rect.x + sqGeom.rect.w + 12" :y="sqGeom.rect.y + sqGeom.rect.h / 2" font-size="12" class="lab-faint">宽 = a − b = {{ sqGeom.a - sqGeom.b }}</text>
        <line :x1="sqGeom.x0 + sqGeom.A + 14" :y1="140" :x2="sqGeom.rect.x - 20" :y2="140" class="lab-amber" stroke-dasharray="5 4" />
        <polygon :points="`${sqGeom.rect.x - 20},140 ${sqGeom.rect.x - 32},133 ${sqGeom.rect.x - 32},147`" fill="var(--j3-amber)" />
        <text x="340" y="190" font-size="14" fill="var(--j3-green)">重新拼成长方形：(a + b)(a − b)</text>
        <text x="52" y="266" font-size="12" class="lab-faint">平方差公式：两个数的和与这两个数的差的积，等于这两个数的平方差</text>
      </svg>
      <div class="sliders">
        <label><span>a = {{ sqGeom.a }}</span><input v-model.number="sqA" type="range" min="3" max="10" step="1" /></label>
        <label><span>b = {{ sqGeom.b }}</span><input v-model.number="sqB" type="range" min="1" max="9" step="1" /></label>
      </div>
      <div class="readout">
        <span>a² − b² = {{ sqGeom.sqArea }}</span>
        <span>(a + b)(a − b) = {{ sqGeom.rectArea }}</span>
        <span>a + b = {{ sqGeom.a + sqGeom.b }}</span>
        <span>a − b = {{ sqGeom.a - sqGeom.b }}</span>
        <span>{{ sqGeom.sqArea === sqGeom.rectArea ? '两种算法面积相等' : '' }}</span>
      </div>
      <p class="note">平方差公式 (a + b)(a − b) = a² − b² 适用于“一项相同、一项互为相反数”的两个二项式相乘；简便计算如 102 × 98 = (100 + 2)(100 − 2) = 100² − 4 = 9996。</p>
    </template>

    <!-- 完全平方公式 -->
    <template v-else>
      <div class="picks">
        <button v-for="m in perfModes" :key="m.value" type="button" :class="{ on: perfMode === m.value }" @click="perfMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        <template v-if="perfMode === 'sum'">(a + b)² = a² + 2ab + b²；取 a = {{ perfGeom.a }}，b = {{ perfGeom.b }}：({{ perfGeom.a }} + {{ perfGeom.b }})² = {{ perfGeom.sum }} = {{ perfGeom.a2 }} + {{ perfGeom.twoAb }} + {{ perfGeom.b2 }}</template>
        <template v-else-if="perfMode === 'diff'">(a − b)² = a² − 2ab + b²；取 a = {{ perfGeom.a }}，b = {{ perfGeom.b }}：({{ perfGeom.a }} − {{ perfGeom.b }})² = {{ perfGeom.diff }} = {{ perfGeom.a2 }} − {{ perfGeom.twoAb }} + {{ perfGeom.b2 }}</template>
        <template v-else>(a + b)² − (a − b)² = 4ab；(a + b)² + (a − b)² = 2(a² + b²)；取 a = {{ perfGeom.a }}，b = {{ perfGeom.b }}：{{ perfGeom.sum }} − {{ perfGeom.diff }} = {{ perfGeom.sum - perfGeom.diff }} = 4 × {{ perfGeom.a }} × {{ perfGeom.b }}</template>
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="完全平方公式面积模型动态演示">
        <template v-if="perfMode === 'sum'">
          <rect :x="perfGeom.x0" :y="perfGeom.y0" :width="perfGeom.aW + perfGeom.bW" :height="perfGeom.aW + perfGeom.bW" fill="none" stroke="var(--j3-border)" stroke-width="1.5" />
          <rect :x="perfGeom.x0" :y="perfGeom.y0" :width="perfGeom.aW" :height="perfGeom.aW" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <rect :x="perfGeom.x0 + perfGeom.aW" :y="perfGeom.y0" :width="perfGeom.bW" :height="perfGeom.aW" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <rect :x="perfGeom.x0" :y="perfGeom.y0 + perfGeom.aW" :width="perfGeom.aW" :height="perfGeom.bW" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <rect :x="perfGeom.x0 + perfGeom.aW" :y="perfGeom.y0 + perfGeom.aW" :width="perfGeom.bW" :height="perfGeom.bW" class="lab-area-green" stroke="var(--j3-green)" stroke-width="2" />
          <text :x="perfGeom.x0 + perfGeom.aW / 2" :y="perfGeom.y0 + perfGeom.aW / 2 + 6" text-anchor="middle" font-size="18" fill="var(--j3-blue)">a²</text>
          <text :x="perfGeom.x0 + perfGeom.aW + perfGeom.bW / 2" :y="perfGeom.y0 + perfGeom.aW / 2 + 4" text-anchor="middle" font-size="12" fill="var(--j3-amber)">ab</text>
          <text :x="perfGeom.x0 + perfGeom.aW / 2" :y="perfGeom.y0 + perfGeom.aW + perfGeom.bW / 2 + 4" text-anchor="middle" font-size="12" fill="var(--j3-amber)">ab</text>
          <text :x="perfGeom.x0 + perfGeom.aW + perfGeom.bW / 2" :y="perfGeom.y0 + perfGeom.aW + perfGeom.bW / 2 + 4" text-anchor="middle" font-size="12" fill="var(--j3-green)">b²</text>
          <text :x="perfGeom.x0 + (perfGeom.aW + perfGeom.bW) / 2" :y="perfGeom.y0 - 10" text-anchor="middle" font-size="12" class="lab-faint">a + b = {{ perfGeom.ax }}</text>
        </template>
        <template v-else-if="perfMode === 'diff'">
          <rect :x="perfGeom.x0" :y="perfGeom.y0" :width="perfGeom.aW" :height="perfGeom.aW" fill="none" stroke="var(--j3-border)" stroke-width="1.5" />
          <rect :x="perfGeom.x0 + perfGeom.bW" :y="perfGeom.y0 + perfGeom.bW" :width="perfGeom.aW - perfGeom.bW" :height="perfGeom.aW - perfGeom.bW" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <rect :x="perfGeom.x0" :y="perfGeom.y0" :width="perfGeom.aW" :height="perfGeom.bW" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="1.5" />
          <rect :x="perfGeom.x0" :y="perfGeom.y0 + perfGeom.bW" :width="perfGeom.bW" :height="perfGeom.aW - perfGeom.bW" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="1.5" />
          <text :x="perfGeom.x0 + perfGeom.bW + (perfGeom.aW - perfGeom.bW) / 2" :y="perfGeom.y0 + perfGeom.bW + (perfGeom.aW - perfGeom.bW) / 2 + 6" text-anchor="middle" font-size="16" fill="var(--j3-blue)">(a − b)²</text>
          <text :x="perfGeom.x0 + perfGeom.aW / 2" :y="perfGeom.y0 + perfGeom.bW / 2 + 4" text-anchor="middle" font-size="11" fill="var(--j3-amber)">ab</text>
          <text :x="perfGeom.x0 + perfGeom.bW / 2" :y="perfGeom.y0 + perfGeom.bW + (perfGeom.aW - perfGeom.bW) / 2 + 4" text-anchor="middle" font-size="11" fill="var(--j3-amber)">ab</text>
          <text :x="perfGeom.x0 + perfGeom.aW / 2" :y="perfGeom.y0 - 10" text-anchor="middle" font-size="12" class="lab-faint">a = {{ perfGeom.a }}</text>
        </template>
        <template v-else>
          <rect x="72" y="64" width="150" height="150" class="lab-area" stroke="var(--j3-blue)" stroke-width="2" />
          <rect x="238" y="64" width="150" height="150" class="lab-area-amber" stroke="var(--j3-amber)" stroke-width="2" />
          <text x="147" y="132" text-anchor="middle" font-size="14" fill="var(--j3-blue)">(a + b)²</text>
          <text x="147" y="162" text-anchor="middle" font-size="16" fill="var(--j3-blue)">{{ perfGeom.sum }}</text>
          <text x="313" y="132" text-anchor="middle" font-size="14" fill="var(--j3-amber)">(a − b)²</text>
          <text x="313" y="162" text-anchor="middle" font-size="16" fill="var(--j3-amber)">{{ perfGeom.diff }}</text>
          <text x="320" y="236" text-anchor="middle" font-size="13" fill="var(--j3-green)">差：{{ perfGeom.sum }} − {{ perfGeom.diff }} = {{ perfGeom.sum - perfGeom.diff }} = 4ab = 4 × {{ perfGeom.a }} × {{ perfGeom.b }}</text>
        </template>
        <text :x="perfGeom.rightX" y="86" font-size="14" fill="var(--j3-blue)">(a + b)² = a² + 2ab + b²</text>
        <text :x="perfGeom.rightX" y="120" font-size="14" fill="var(--j3-amber)">(a − b)² = a² − 2ab + b²</text>
        <text :x="perfGeom.rightX" y="156" font-size="13" class="lab-faint">a = {{ perfGeom.a }}，b = {{ perfGeom.b }}</text>
        <text :x="perfGeom.rightX" y="186" font-size="13" fill="var(--j3-green)">(a + b)² = {{ perfGeom.sum }}，a² + 2ab + b² = {{ perfGeom.a2 + perfGeom.twoAb + perfGeom.b2 }}</text>
        <text :x="perfGeom.rightX" y="216" font-size="13" fill="var(--j3-green)">(a − b)² = {{ perfGeom.diff }}，a² − 2ab + b² = {{ perfGeom.a2 - perfGeom.twoAb + perfGeom.b2 }}</text>
        <text x="52" y="268" font-size="12" class="lab-faint">完全平方公式：首平方，尾平方，首尾两倍在中央；中间项符号由括号内的符号决定</text>
      </svg>
      <div class="sliders">
        <label><span>a = {{ perfGeom.a }}</span><input v-model.number="perfA" type="range" min="3" max="7" step="1" /></label>
        <label><span>b = {{ perfGeom.b }}</span><input v-model.number="perfB" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>a² = {{ perfGeom.a2 }}</span>
        <span>2ab = {{ perfGeom.twoAb }}</span>
        <span>b² = {{ perfGeom.b2 }}</span>
        <span>(a + b)² = {{ perfGeom.sum }}</span>
        <span>(a − b)² = {{ perfGeom.diff }}</span>
        <span>(a + b)² − (a − b)² = <span>{{ perfGeom.sum - perfGeom.diff }}</span></span>
      </div>
      <p class="note">完全平方公式不要漏掉中间项 ±2ab；公式变形 (a + b)² − (a − b)² = 4ab、(a + b)² + (a − b)² = 2(a² + b²) 在求值题中经常用到。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
