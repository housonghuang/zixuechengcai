<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'property' | 'linear' | 'system' | 'topic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '不等式与解集' },
  { value: 'property', label: '不等式性质' },
  { value: 'linear', label: '解一元一次不等式' },
  { value: 'system', label: '一元一次不等式组' },
  { value: 'topic', label: '含参与方案' }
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
const displayTitle = computed(() => props.title || '不等式与不等式组实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5600, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})
const fmt = (n: number, d = 1) => {
  const v = Number(n.toFixed(d))
  return Object.is(v, -0) ? '0' : String(v)
}

/* ---------- 数轴 ---------- */
const XMIN = -5
const XMAX = 5
const L = 60
const R = 580
const Y = 160
const px = (v: number) => L + ((v - XMIN) / (XMAX - XMIN)) * (R - L)
const probe = computed(() => (playing.value ? XMIN + (XMAX - XMIN) * pingPong(t.value) : 1.8))

/* ---------- 概念 ---------- */
const a = ref(1)
const inclusive = ref(true)
const conceptMatch = computed(() => (inclusive.value ? probe.value >= a.value : probe.value > a.value))

/* ---------- 性质 ---------- */
const left = ref(3)
const right = ref(1)
const history = ref<string[]>([])
const signFlip = ref(false)
const scaleNote = ref('初始：3 > 1')
function applyOp(op: string) {
  if (op === '+2') {
    left.value += 2
    right.value += 2
    history.value.unshift('两边同加 2：方向不变')
    scaleNote.value = `3 + 2 > 1 + 2 ⇒ ${left.value} > ${right.value}`
  } else if (op === '-3') {
    left.value -= 3
    right.value -= 3
    history.value.unshift('两边同减 3：方向不变')
    scaleNote.value = `3 − 3 > 1 − 3 ⇒ ${left.value} > ${right.value}`
  } else if (op === '×2') {
    left.value *= 2
    right.value *= 2
    history.value.unshift('两边同乘 2：方向不变')
    scaleNote.value = `3 × 2 > 1 × 2 ⇒ ${left.value} > ${right.value}`
  } else if (op === '÷2') {
    left.value /= 2
    right.value /= 2
    history.value.unshift('两边同除以 2：方向不变')
    scaleNote.value = `3 ÷ 2 > 1 ÷ 2 ⇒ ${fmt(left.value, 2)} > ${fmt(right.value, 2)}`
  } else if (op === '×(-1)') {
    const l = -left.value
    const r = -right.value
    left.value = r
    right.value = l
    signFlip.value = !signFlip.value
    history.value.unshift('两边同乘 −1：不等号方向改变')
    scaleNote.value = `两边同乘 −1：不等号方向改变（3 × (−1) < 1 × (−1) ⇒ −3 < −1）`
  } else if (op === '÷(-1)') {
    const l = -left.value
    const r = -right.value
    left.value = r
    right.value = l
    signFlip.value = !signFlip.value
    history.value.unshift('两边同除以 −1：不等号方向改变')
    scaleNote.value = `两边同除以 −1：不等号方向改变`
  }
}
function resetProp() {
  left.value = 3
  right.value = 1
  history.value = []
  signFlip.value = false
  scaleNote.value = '初始：3 > 1'
  signFlip.value = false
}
const propSign = computed(() => {
  const base = signFlip.value ? '<' : '>'
  return base
})
const propBars = computed(() => {
  const max = Math.max(1, Math.abs(left.value), Math.abs(right.value))
  return { l: (Math.abs(left.value) / max) * 150, r: (Math.abs(right.value) / max) * 150 }
})

/* ---------- 解一元一次不等式 ---------- */
const linSteps = [
  '原不等式：2x − 1 > 3',
  '移项：2x > 3 + 1',
  '合并：2x > 4',
  '系数化为 1：x > 2',
  '数轴上表示解集：2 处空心，方向向右'
]
const linStep = ref(0)
const linShown = computed(() => (playing.value ? Math.floor(t.value * linSteps.length) % linSteps.length : linStep.value))
const linBound = 2
const linMatch = computed(() => probe.value > linBound)

/* ---------- 不等式组 ---------- */
const sysA = ref(1)
const sysB = ref(3)
const sysAStrict = ref(true)
const sysBInclusive = ref(true)
const sysValid = computed(() => sysA.value < sysB.value || (sysA.value === sysB.value && false))
const sysLower = computed(() => (sysAStrict.value ? `${sysA.value}` : `${sysA.value}`))
const sysMatch = computed(() => {
  if (!sysValid.value) return false
  const okA = sysAStrict.value ? probe.value > sysA.value : probe.value >= sysA.value
  const okB = sysBInclusive.value ? probe.value <= sysB.value : probe.value < sysB.value
  return okA && okB
})

/* ---------- 主题：方案 / 阶梯 / 含参 ---------- */
const topicMode = ref<'plan' | 'step' | 'param'>('plan')
const planX = ref(8)
const planShown = computed(() => (playing.value ? Math.round(24 * pingPong(t.value)) : planX.value))
const planA = computed(() => 180 + 10 * planShown.value)
const planB = computed(() => 25 * planShown.value)
const waterX = ref(22)
const waterShown = computed(() => (playing.value ? Math.round(40 * pingPong(t.value)) : waterX.value))
const waterFee = computed(() => (waterShown.value <= 20 ? 2.5 * waterShown.value : 50 + 3.5 * (waterShown.value - 20)))
const paramA = ref(2.8)
const paramBound = 2
const paramCase = computed(() => {
  if (Math.abs(paramA.value - 2) < 1e-6) return 'coefficientZero'
  return paramA.value > 2 ? 'greater' : 'less'
})
</script>

<template>
  <div class="player jm2-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">数轴上的解集、天平上的变号、方案中的最优：把不等式“画”出来</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <div class="formula">
      <template v-if="tab === 'concept'">解集：x {{ inclusive ? '≥' : '>' }} {{ a }}；动点 x = {{ fmt(probe) }} {{ conceptMatch ? '在解集内' : '不在解集内' }}</template>
      <template v-else-if="tab === 'property'">{{ scaleNote }}；当前不等号：{{ propSign }}</template>
      <template v-else-if="tab === 'linear'">{{ linSteps[linShown] }}</template>
      <template v-else-if="tab === 'system'">
        {{ sysValid ? `公共部分：${sysAStrict ? '' : ''}${sysA} ${sysAStrict ? '<' : '≤'} x ${sysBInclusive ? '≤' : '<'} ${sysB}` : '两个解集没有公共部分：无解' }}
      </template>
      <template v-else>
        <template v-if="topicMode === 'plan'">游泳 {{ planShown }} 次：方式一 {{ planA }} 元，方式二 {{ planB }} 元</template>
        <template v-else-if="topicMode === 'step'">用水 {{ waterShown }} 吨：水费 {{ fmt(waterFee) }} 元（不超过 85 元最多可用 30 吨）</template>
        <template v-else>含参不等式：(a − 2)x &gt; a − 2，当前 a = {{ fmt(paramA) }}</template>
      </template>
    </div>

    <!-- 数轴类标签 -->
    <template v-if="tab === 'concept' || tab === 'linear' || tab === 'system'">
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="不等式解集数轴动态演示">
        <line :x1="L - 26" :y1="Y" :x2="R + 26" :y2="Y" class="lab-axis" />
        <polygon :points="`${R + 26},${Y} ${R + 12},${Y - 6} ${R + 12},${Y + 6}`" fill="var(--j2-muted)" />
        <g v-for="v in 11" :key="'tick' + v">
          <line :x1="px(v - 6)" :y1="Y - 7" :x2="px(v - 6)" :y2="Y + 7" class="lab-axis" />
          <text :x="px(v - 6)" :y="Y + 26" text-anchor="middle" font-size="11" class="lab-faint">{{ v - 6 }}</text>
        </g>

        <template v-if="tab === 'concept'">
          <line :x1="px(a)" :y1="Y" :x2="px(XMAX)" :y2="Y" class="lab-blue" stroke-width="4" />
          <line :x1="px(a)" :y1="Y - 34" :x2="px(a)" :y2="Y + 34" class="lab-blue lab-dash" />
          <circle :cx="px(a)" :cy="Y" r="7" :class="inclusive ? 'lab-dot-blue' : ''" :fill="inclusive ? '' : 'var(--j2-bg)'" stroke="var(--j2-blue)" stroke-width="2.5" />
          <polygon :points="`${px(XMAX) + 16},${Y - 36} ${px(XMAX) + 2},${Y - 42} ${px(XMAX) + 2},${Y - 30}`" fill="var(--j2-blue)" />
          <line :x1="px(a)" :y1="Y - 36" :x2="px(XMAX) + 10" :y2="Y - 36" class="lab-blue" />
          <line :x1="px(probe)" :y1="Y - 20" :x2="px(probe)" :y2="Y + 20" :class="conceptMatch ? 'lab-green' : 'lab-red'" />
          <circle :cx="px(probe)" :cy="Y" r="6" :class="conceptMatch ? 'lab-dot-green' : 'lab-dot-red'" />
          <text :x="px(probe)" :y="Y - 28" text-anchor="middle" font-size="11" :fill="conceptMatch ? 'var(--j2-green)' : 'var(--j2-red)'">x = {{ fmt(probe) }}</text>
          <text :x="px(a)" :y="Y + 52" text-anchor="middle" font-size="12" fill="var(--j2-blue)">x {{ inclusive ? '≥' : '>' }} {{ a }}</text>
        </template>

        <template v-else-if="tab === 'linear'">
          <rect :x="px(linBound)" :y="Y - 44" :width="px(XMAX) - px(linBound)" height="52" class="lab-area-green" />
          <line :x1="px(linBound)" :y1="Y" :x2="px(XMAX)" :y2="Y" class="lab-green" stroke-width="4" />
          <line :x1="px(linBound)" :y1="Y - 36" :x2="px(linBound)" :y2="Y + 36" class="lab-green lab-dash" />
          <circle :cx="px(linBound)" :cy="Y" r="7" fill="var(--j2-bg)" stroke="var(--j2-green)" stroke-width="2.5" />
          <polygon :points="`${px(XMAX) + 16},${Y - 36} ${px(XMAX) + 2},${Y - 42} ${px(XMAX) + 2},${Y - 30}`" fill="var(--j2-green)" />
          <line :x1="px(linBound)" :y1="Y - 36" :x2="px(XMAX) + 10" :y2="Y - 36" class="lab-green" />
          <line :x1="px(probe)" :y1="Y - 20" :x2="px(probe)" :y2="Y + 20" :class="linMatch ? 'lab-green' : 'lab-red'" />
          <circle :cx="px(probe)" :cy="Y" r="6" :class="linMatch ? 'lab-dot-green' : 'lab-dot-red'" />
          <text :x="px(probe)" :y="Y - 28" text-anchor="middle" font-size="11" :fill="linMatch ? 'var(--j2-green)' : 'var(--j2-red)'">x = {{ fmt(probe) }}</text>
          <text x="320" y="262" text-anchor="middle" font-size="12" class="lab-faint">2x − 1 &gt; 3 ⇒ 2x &gt; 4 ⇒ x &gt; 2</text>
        </template>

        <template v-else>
          <line v-if="sysValid" :x1="px(sysA)" :y1="Y" :x2="px(sysB)" :y2="Y" class="lab-green" stroke-width="6" />
          <line :x1="px(sysA)" :y1="Y" :x2="px(XMAX)" :y2="Y" class="lab-blue" stroke-width="3" />
          <line :x1="px(XMIN)" :y1="Y" :x2="px(sysB)" :y2="Y" class="lab-amber" stroke-width="3" />
          <line :x1="px(sysA)" :y1="Y - 32" :x2="px(sysA)" :y2="Y + 32" class="lab-blue lab-dash" />
          <line :x1="px(sysB)" :y1="Y - 32" :x2="px(sysB)" :y2="Y + 32" class="lab-amber lab-dash" />
          <circle :cx="px(sysA)" :cy="Y" r="7" :fill="sysAStrict ? 'var(--j2-bg)' : 'var(--j2-blue)'" stroke="var(--j2-blue)" stroke-width="2.5" />
          <circle :cx="px(sysB)" :cy="Y" r="7" :fill="sysBInclusive ? 'var(--j2-amber)' : 'var(--j2-bg)'" stroke="var(--j2-amber)" stroke-width="2.5" />
          <line :x1="px(probe)" :y1="Y - 20" :x2="px(probe)" :y2="Y + 20" :class="sysMatch ? 'lab-green' : 'lab-red'" />
          <circle :cx="px(probe)" :cy="Y" r="6" :class="sysMatch ? 'lab-dot-green' : 'lab-dot-red'" />
          <text :x="px(sysA)" :y="Y - 46" text-anchor="middle" font-size="12" fill="var(--j2-blue)">x {{ sysAStrict ? '>' : '≥' }} {{ sysA }}</text>
          <text :x="px(sysB)" :y="Y + 58" text-anchor="middle" font-size="12" fill="var(--j2-amber)">x {{ sysBInclusive ? '≤' : '<' }} {{ sysB }}</text>
          <text v-if="sysValid" :x="px((sysA + sysB) / 2)" :y="Y - 22" text-anchor="middle" font-size="12" fill="var(--j2-green)">公共部分</text>
          <text v-else x="320" y="242" text-anchor="middle" font-size="12" fill="var(--j2-red)">没有公共部分，不等式组无解</text>
        </template>
      </svg>
      <div class="legend">
        <span><i style="background: #3b82f6"></i>第一个不等式</span>
        <span><i style="background: #f59e0b"></i>第二个不等式</span>
        <span><i style="background: #34d399"></i>公共解集 / 动点</span>
      </div>
    </template>

    <!-- 不等式性质：天平 -->
    <template v-else-if="tab === 'property'">
      <svg class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="不等式性质天平动态演示">
        <line x1="320" y1="70" x2="320" y2="220" class="lab-axis" stroke-width="3" />
        <line x1="150" :y1="90 + (left - right) * 6" x2="490" :y2="90 - (left - right) * 6" class="lab-amber" stroke-width="4" />
        <polygon points="320,220 250,258 390,258" class="lab-panel" stroke="var(--j2-blue)" stroke-width="2" />
        <line x1="150" :y1="90 + (left - right) * 6" x2="150" :y2="170" class="lab-axis" />
        <line x1="490" :y1="90 - (left - right) * 6" x2="490" :y2="170" class="lab-axis" />
        <rect x="100" :y="170 + Math.max(0, (left - right) * 6)" width="100" height="36" rx="8" class="lab-area" stroke="var(--j2-blue)" stroke-width="2" />
        <rect x="440" :y="170 - Math.min(0, (left - right) * 6) + Math.max(0, (left - right) * 0) + 0" width="100" height="36" rx="8" class="lab-area-amber" stroke="var(--j2-amber)" stroke-width="2" />
        <text x="150" :y="152 + (left - right) * 6" text-anchor="middle" font-size="13" fill="var(--j2-blue)">左边 = {{ fmt(left) }}</text>
        <text x="490" :y="152 - (left - right) * 6" text-anchor="middle" font-size="13" fill="var(--j2-amber)">右边 = {{ fmt(right) }}</text>
        <text x="320" y="46" text-anchor="middle" font-size="20" fill="var(--j2-amber)">{{ left }} {{ propSign }} {{ right }}</text>
        <text x="320" y="284" text-anchor="middle" font-size="12" class="lab-faint">天平两边作相同运算；乘除负数时不等号方向改变</text>
      </svg>
      <div class="picks">
        <button v-for="op in ['+2', '-3', '×2', '÷2', '×(-1)', '÷(-1)']" :key="op" type="button" @click="applyOp(op)">{{ op }}</button>
        <button type="button" @click="resetProp">↺ 重置</button>
      </div>
      <div class="readout">
        <span>{{ left }} {{ propSign }} {{ right }}</span>
        <span v-for="(h, i) in history.slice(0, 3)" :key="i">{{ h }}</span>
      </div>
      <p class="note">不等式两边加（减）同一个数或式子，乘（除以）同一个正数，不等号方向不变；乘（除以）同一个负数，不等号方向改变。</p>
    </template>

    <!-- 主题：方案 / 阶梯 / 含参 -->
    <template v-else>
      <div class="picks">
        <button type="button" :class="{ on: topicMode === 'plan' }" @click="topicMode = 'plan'">方案比较</button>
        <button type="button" :class="{ on: topicMode === 'step' }" @click="topicMode = 'step'">阶梯计费</button>
        <button type="button" :class="{ on: topicMode === 'param' }" @click="topicMode = 'param'">含参不等式</button>
      </div>
      <svg v-if="topicMode !== 'param'" class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="方案与计费动态演示">
        <template v-if="topicMode === 'plan'">
          <line x1="80" y1="240" x2="580" y2="240" class="lab-axis" />
          <line x1="80" y1="240" x2="80" y2="40" class="lab-axis" />
          <line x1="80" y1="240" x2="580" y2="60" class="lab-blue" />
          <line x1="80" y1="240" x2="560" y2="100" class="lab-amber" />
          <line :x1="80 + planShown * 20" :y1="240" :x2="80 + planShown * 20" :y2="40" class="lab-purple lab-dash" />
          <circle :cx="80 + planShown * 20" :y="240 - (planA - 0) * 0.55" r="6" class="lab-dot-blue" />
          <circle :cx="80 + planShown * 20" :y="240 - planB * 0.55" r="6" class="lab-dot-amber" />
          <text x="92" y="48" font-size="12" fill="var(--j2-blue)">方式一：180 + 10x</text>
          <text x="92" y="70" font-size="12" fill="var(--j2-amber)">方式二：25x</text>
          <text x="330" y="270" text-anchor="middle" font-size="13" fill="var(--j2-green)">
            {{ planShown === 12 ? 'x = 12 时两方案费用相同（300 元）' : planA < planB ? '方式一更合算' : '方式二更合算' }}
          </text>
        </template>
        <template v-else>
          <line x1="80" y1="230" x2="580" y2="230" class="lab-axis" />
          <line x1="80" y1="230" x2="80" y2="40" class="lab-axis" />
          <line x1="80" y1="124" x2="580" y2="124" class="lab-red lab-dash" />
          <text x="500" y="114" font-size="11" fill="var(--j2-red)">水费 85 元上限</text>
          <rect x="80" :y="230 - waterFee * 1.2" :width="waterShown * 12" :height="waterFee * 1.2" class="lab-area" stroke="var(--j2-blue)" stroke-width="2" />
          <line :x1="80 + waterShown * 12" :y1="230" :x2="80 + waterShown * 12" :y2="60" class="lab-purple lab-dash" />
          <text :x="80 + waterShown * 12" y="52" text-anchor="middle" font-size="12" fill="var(--j2-purple)">{{ waterShown }} 吨</text>
          <text x="330" y="270" text-anchor="middle" font-size="13" :fill="waterFee <= 85 ? 'var(--j2-green)' : 'var(--j2-red)'">
            水费 = {{ fmt(waterFee) }} 元 {{ waterFee <= 85 ? '（不超过 85 元）' : '（超过 85 元）' }}
          </text>
        </template>
      </svg>
      <svg v-else class="lab-svg" viewBox="0 0 640 300" role="img" aria-label="含参不等式动态演示">
        <line :x1="L - 26" :y1="Y" :x2="R + 26" :y2="Y" class="lab-axis" />
        <g v-for="v in 11" :key="'pt' + v">
          <line :x1="px(v - 6)" :y1="Y - 7" :x2="px(v - 6)" :y2="Y + 7" class="lab-axis" />
          <text :x="px(v - 6)" :y="Y + 26" text-anchor="middle" font-size="11" class="lab-faint">{{ v - 6 }}</text>
        </g>
        <template v-if="paramCase === 'greater'">
          <line :x1="px(1)" :y1="Y" :x2="px(XMAX)" :y2="Y" class="lab-green" stroke-width="4" />
          <circle :cx="px(1)" :cy="Y" r="7" fill="var(--j2-bg)" stroke="var(--j2-green)" stroke-width="2.5" />
          <text x="460" :y="Y - 30" font-size="13" fill="var(--j2-green)">x &gt; 1（方向不变）</text>
        </template>
        <template v-else-if="paramCase === 'less'">
          <line :x1="px(XMIN)" :y1="Y" :x2="px(1)" :y2="Y" class="lab-blue" stroke-width="4" />
          <circle :cx="px(1)" :cy="Y" r="7" fill="var(--j2-bg)" stroke="var(--j2-blue)" stroke-width="2.5" />
          <text x="410" :y="Y - 30" font-size="13" fill="var(--j2-blue)">x &lt; 1（除以负数，方向改变）</text>
        </template>
        <template v-else>
          <text x="320" y="Y - 14" text-anchor="middle" font-size="14" fill="var(--j2-red)">0 · x &gt; 0 不成立，无解</text>
        </template>
        <text x="320" y="260" text-anchor="middle" font-size="12" class="lab-faint">(a − 2)x &gt; a − 2：a &gt; 2 时 x &gt; 1；a &lt; 2 时 x &lt; 1；a = 2 时无解</text>
      </svg>

      <template v-if="topicMode === 'plan'">
        <div class="sliders">
          <label><span>游泳次数 x = {{ planShown }}</span><input v-model.number="planX" type="range" min="0" max="24" step="1" /></label>
        </div>
        <div class="readout">
          <span>方式一 = 180 + 10×{{ planShown }} = {{ planA }} 元</span>
          <span>方式二 = 25×{{ planShown }} = {{ planB }} 元</span>
          <span>{{ planShown < 12 ? '方式二合算' : planShown > 12 ? '方式一合算' : '费用相同' }}</span>
        </div>
        <p class="note">方案选择：列出两种方案的费用表达式，令它们相等求分界点，再在分界点两侧比较大小；本题 x = 12 时费用相同，x &gt; 12 选方式一，x &lt; 12 选方式二。</p>
      </template>

      <template v-else-if="topicMode === 'step'">
        <div class="sliders">
          <label><span>用水量 x = {{ waterShown }} 吨</span><input v-model.number="waterX" type="range" min="0" max="40" step="1" /></label>
        </div>
        <div class="readout">
          <span>{{ waterShown <= 20 ? `水费 = 2.5 × ${waterShown} = ${fmt(waterFee)} 元` : `水费 = 50 + 3.5×(${waterShown} − 20) = ${fmt(waterFee)} 元` }}</span>
          <span>{{ waterFee <= 85 ? '符合不超过 85 元' : '超过 85 元' }}</span>
          <span>最多用水 30 吨</span>
        </div>
        <p class="note">阶梯计费先判断用水落在哪一档：20 吨水费为 50 元；超过 20 吨时解 50 + 3.5(x − 20) ≤ 85，得 x ≤ 30。</p>
      </template>

      <template v-else>
        <div class="sliders">
          <label><span>参数 a = {{ fmt(paramA) }}</span><input v-model.number="paramA" type="range" min="0.5" max="4" step="0.1" /></label>
        </div>
        <div class="readout">
          <span>系数 a − 2 = {{ fmt(paramA - 2) }}</span>
          <span>{{ paramCase === 'greater' ? 'a > 2：解集 x > 1' : paramCase === 'less' ? 'a < 2：解集 x < 1' : 'a = 2：0·x > 0，无解' }}</span>
        </div>
        <p class="note">含参不等式两边同除以含参数的式子时，必须讨论它的正负：正数不变号，负数要变号，等于 0 时单独判断。</p>
      </template>
    </template>

    <!-- 控件 -->
    <template v-if="tab === 'concept'">
      <div class="picks">
        <button type="button" :class="{ on: inclusive }" @click="inclusive = true">x ≥ a（实心）</button>
        <button type="button" :class="{ on: !inclusive }" @click="inclusive = false">x &gt; a（空心）</button>
      </div>
      <div class="sliders">
        <label><span>边界值 a = {{ a }}</span><input v-model.number="a" type="range" min="-4" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>解集：x {{ inclusive ? '≥' : '>' }} {{ a }}</span>
        <span>动点 x = {{ fmt(probe) }}</span>
        <span>{{ conceptMatch ? '满足不等式' : '不满足不等式' }}</span>
      </div>
      <p class="note">不等式的解集是所有解的集合，用数轴表示时：大于向右、小于向左，有等号实心、无等号空心。拖动滑块改变边界，观察解集范围变化。</p>
    </template>

    <template v-else-if="tab === 'linear'">
      <div class="picks">
        <button v-for="(s, i) in linSteps" :key="s" type="button" :class="{ on: linShown === i }" @click="linStep = i">第 {{ i + 1 }} 步</button>
      </div>
      <div class="readout">
        <span>解集 x &gt; 2</span>
        <span>动点 x = {{ fmt(probe) }}</span>
        <span>{{ linMatch ? '在解集内' : '不在解集内' }}</span>
      </div>
      <p class="note">解一元一次不等式按去分母、去括号、移项、合并同类项、系数化为 1 的步骤进行；系数化为 1 时，除以负数一定要改变不等号方向。</p>
    </template>

    <template v-else-if="tab === 'system'">
      <div class="picks">
        <button type="button" :class="{ on: sysAStrict }" @click="sysAStrict = true">x &gt; a</button>
        <button type="button" :class="{ on: !sysAStrict }" @click="sysAStrict = false">x ≥ a</button>
        <button type="button" :class="{ on: sysBInclusive }" @click="sysBInclusive = true">x ≤ b</button>
        <button type="button" :class="{ on: !sysBInclusive }" @click="sysBInclusive = false">x &lt; b</button>
      </div>
      <div class="sliders">
        <label><span>左边界 a = {{ sysA }}</span><input v-model.number="sysA" type="range" min="-4" max="4" step="1" /></label>
        <label><span>右边界 b = {{ sysB }}</span><input v-model.number="sysB" type="range" min="-4" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>第一个不等式：x {{ sysAStrict ? '>' : '≥' }} {{ sysA }}</span>
        <span>第二个不等式：x {{ sysBInclusive ? '≤' : '<' }} {{ sysB }}</span>
        <span>{{ sysValid ? `解集 ${sysA} ${sysAStrict ? '<' : '≤'} x ${sysBInclusive ? '≤' : '<'} ${sysB}` : '无解' }}</span>
      </div>
      <p class="note">求不等式组的解集：分别解出每个不等式，在同一个数轴上画出解集，取公共部分；没有公共部分就写“无解”。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
