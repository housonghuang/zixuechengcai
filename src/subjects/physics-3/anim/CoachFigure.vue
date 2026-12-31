<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CoachVisual } from './coachKit'

const props = defineProps<{
  visual: CoachVisual
  step: number
  playing: boolean
}>()

const localParam = ref<number | undefined>(props.visual.param)
watch(
  () => props.visual,
  (v) => {
    localParam.value = v.param
  }
)
const showSlider = computed(() => props.visual.param !== undefined)
const p = computed(() => {
  const v = localParam.value ?? props.visual.param ?? 0
  return v
})

const kind = computed(() => props.visual.kind)
const mode = computed(() => props.visual.mode)
const step = computed(() => props.step)

/* 光学参数计算 */
const refractionN = computed(() => {
  if (mode.value === 'tir' || mode.value === 'refraction') return 1.5
  return 1.5
})
const incAngle = computed(() => (mode.value === 'tir' ? p.value : p.value))
const incRad = computed(() => (incAngle.value * Math.PI) / 180)
const refractRad = computed(() => Math.asin(Math.min(1, Math.sin(incRad.value) / refractionN.value)))
const refractDeg = computed(() => (refractRad.value * 180) / Math.PI)
const criticalDeg = computed(() => (Math.asin(1 / refractionN.value) * 180) / Math.PI)
const isTIR = computed(() => incAngle.value >= criticalDeg.value)
const incEnd = computed(() => ({
  x: 300 - 130 * Math.sin(incRad.value),
  y: 120 - 130 * Math.cos(incRad.value)
}))
const refrEnd = computed(() => ({
  x: isTIR.value ? 300 + 130 * Math.sin(incRad.value) : 300 + 130 * Math.sin(refractRad.value),
  y: 120 + 130 * Math.cos(refractRad.value)
}))

/* 干涉条纹参数 */
const fringeDx = computed(() => {
  const d = p.value > 0 ? p.value : 0.3
  return Math.max(8, 60 / d)
})
const fringeColor = computed(() => '#60a5fa')
const fringeXs = computed(() => {
  const out: number[] = []
  for (let i = -6; i <= 6; i++) out.push(300 + i * fringeDx.value)
  return out
})

/* 共振曲线 */
const resonanceAmp = computed(() => {
  const f = p.value > 0 ? p.value : 1
  const f0 = 1
  return 1 / Math.sqrt((f0 * f0 - f * f) ** 2 + 0.12 * f * f)
})

/* 多普勒波前 */
const dopplerCircles = computed(() => {
  const v = Math.max(0, p.value)
  const list: { x: number; y: number; r: number; o: number }[] = []
  for (let i = 0; i < 5; i++) {
    const age = i * 0.9 + 0.6
    const x = 320 - v * age * 24
    list.push({ x, y: 120, r: age * 44, o: 0.9 - i * 0.13 })
  }
  return list
})
</script>

<template>
  <div class="p3-figure">
    <div class="p3-figure-label">
      <span>{{ visual.paramLabel || '动态示意图' }}</span>
      <span v-if="visual.param !== undefined" class="p3-figure-p">
        {{ visual.paramLabel }} = {{ p }}{{ visual.unit || '' }}
      </span>
    </div>
    <div class="p3-diagram-body" :class="{ playing }" :data-step="step">
      <svg viewBox="0 0 640 240" role="img">
        <defs>
          <marker id="p3a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p3-fill-blue" />
          </marker>
          <marker id="p3a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p3-fill-green" />
          </marker>
          <marker id="p3a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p3-fill-red" />
          </marker>
          <marker id="p3a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p3-fill-amber" />
          </marker>
        </defs>
        <rect class="p3-bg" x="0" y="0" width="640" height="240" rx="12" />

        <!-- ================= 动量 ================= -->
        <g v-if="kind === 'momentum' && mode === 'p-vector'">
          <line x1="60" y1="180" x2="580" y2="180" class="p3-axis" stroke-width="2" />
          <rect x="190" y="126" width="72" height="50" rx="8" class="p3-fill-blue" />
          <text x="226" y="156" text-anchor="middle" class="p3-text" font-size="13">m</text>
          <line x1="266" y1="150" x2="400" y2="150" class="p3-blue-s p3-arrow" stroke-width="3" marker-end="url(#p3a-blue)" />
          <text x="320" y="138" class="p3-blue" font-size="13">v</text>
          <line x1="190" y1="150" x2="110" y2="150" class="p3-green-s p3-arrow" stroke-width="3" marker-end="url(#p3a-green)" />
          <text x="120" y="138" class="p3-green" font-size="13">p = mv</text>
          <text x="60" y="212" class="p3-muted" font-size="12">动量是矢量，方向与速度方向相同；p = mv，单位 kg·m/s</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'delta-p'">
          <line x1="80" y1="170" x2="560" y2="170" class="p3-axis" stroke-width="2" />
          <rect x="490" y="70" width="26" height="120" class="p3-fill-panel" />
          <circle cx="300" cy="150" r="16" class="p3-ball" />
          <line x1="300" y1="150" x2="410" y2="150" class="p3-red-s p3-arrow" stroke-width="3" marker-end="url(#p3a-red)" />
          <text x="340" y="138" class="p3-red" font-size="13">v₁ 向右</text>
          <line x1="286" y1="150" x2="176" y2="150" class="p3-green-s p3-arrow" stroke-width="3" marker-end="url(#p3a-green)" />
          <text x="170" y="138" class="p3-green" font-size="13">v₂ 向左</text>
          <text x="70" y="212" class="p3-muted" font-size="12">取向右为正：v₁ &gt; 0，v₂ &lt; 0，Δp = mv₂ − mv₁ 方向向左</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'impulse'">
          <line x1="70" y1="190" x2="580" y2="190" class="p3-axis" stroke-width="2" />
          <line x1="70" y1="190" x2="70" y2="40" class="p3-axis" stroke-width="2" />
          <text x="590" y="196" class="p3-muted" font-size="12">t</text>
          <text x="52" y="36" class="p3-muted" font-size="12">F</text>
          <path d="M110,180 L110,70 L350,70 L350,180 Z" class="p3-fill-blue" opacity="0.45" />
          <line x1="110" y1="70" x2="350" y2="70" class="p3-blue-s" stroke-width="3" />
          <line x1="110" y1="70" x2="110" y2="190" class="p3-axis p3-dash" />
          <line x1="350" y1="70" x2="350" y2="190" class="p3-axis p3-dash" />
          <text x="176" y="58" class="p3-blue" font-size="13">F（恒力）</text>
          <text x="182" y="156" class="p3-text" font-size="13">冲量 I = FΔt = 面积</text>
          <text x="400" y="100" class="p3-muted" font-size="12">F-t 图线与 t 轴围成的面积</text>
          <text x="400" y="126" class="p3-muted" font-size="12">表示该力的冲量（矢量）</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'buffer'">
          <line x1="70" y1="190" x2="580" y2="190" class="p3-axis" stroke-width="2" />
          <line x1="70" y1="190" x2="70" y2="40" class="p3-axis" stroke-width="2" />
          <text x="590" y="196" class="p3-muted" font-size="12">t</text>
          <text x="52" y="36" class="p3-muted" font-size="12">F</text>
          <path d="M130,190 Q160,50 190,190" fill="none" class="p3-red-s" stroke-width="3" />
          <path d="M280,190 Q370,105 460,190" fill="none" class="p3-green-s" stroke-width="3" />
          <text x="132" y="44" class="p3-red" font-size="12">无缓冲：Δt 小，F 大</text>
          <text x="338" y="106" class="p3-green" font-size="12">有缓冲：Δt 大，F 小</text>
          <text x="90" y="220" class="p3-muted" font-size="12">两种情况下曲线与 t 轴围成的面积相同，都等于 Δp</text>
        </g>

        <g v-else-if="kind === 'momentum' && (mode === 'two-body' || mode === 'elastic' || mode === 'inelastic')">
          <line x1="60" y1="170" x2="580" y2="170" class="p3-axis" stroke-width="2" />
          <rect x="120" y="122" width="60" height="44" rx="8" class="p3-fill-blue" />
          <text x="150" y="150" text-anchor="middle" class="p3-text" font-size="13">A</text>
          <rect x="410" y="122" width="60" height="44" rx="8" class="p3-fill-red" />
          <text x="440" y="150" text-anchor="middle" class="p3-text" font-size="13">B</text>
          <line x1="184" y1="144" x2="260" y2="144" class="p3-blue-s p3-arrow" stroke-width="3" marker-end="url(#p3a-blue)" />
          <text x="196" y="132" class="p3-blue" font-size="12">v₁</text>
          <line x1="410" y1="144" x2="360" y2="144" class="p3-red-s p3-arrow" stroke-width="3" marker-end="url(#p3a-red)" />
          <text x="366" y="132" class="p3-red" font-size="12">v₂（静止时 v₂ = 0）</text>
          <text x="285" y="112" class="p3-amber" font-size="13">碰前</text>
          <line x1="120" y1="170" x2="120" y2="190" class="p3-axis p3-dash" />
          <g v-if="step >= 1">
            <line x1="300" y1="30" x2="300" y2="70" class="p3-axis p3-dash" />
            <text x="310" y="46" class="p3-green" font-size="12">碰后：m₁v₁′ + m₂v₂′ = m₁v₁ + m₂v₂</text>
          </g>
          <text x="70" y="218" class="p3-muted" font-size="12">系统水平方向不受外力，碰撞过程内力远大于外力，动量守恒</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'human-boat'">
          <line x1="60" y1="190" x2="580" y2="190" class="p3-axis" stroke-width="2" />
          <path d="M170,160 Q300,138 450,160 L430,186 L190,186 Z" class="p3-fill-panel" stroke-width="2" />
          <circle cx="290" cy="116" r="14" class="p3-ball" />
          <line x1="290" y1="130" x2="290" y2="166" class="p3-blue-s" stroke-width="3" />
          <line x1="310" y1="120" x2="390" y2="120" class="p3-blue-s p3-arrow" stroke-width="3" marker-end="url(#p3a-blue)" />
          <text x="342" y="108" class="p3-blue" font-size="12">人向右走</text>
          <line x1="280" y1="172" x2="190" y2="172" class="p3-red-s p3-arrow" stroke-width="3" marker-end="url(#p3a-red)" />
          <text x="180" y="206" class="p3-red" font-size="12">船向左退</text>
          <line x1="170" y1="200" x2="450" y2="200" class="p3-axis p3-dash" />
          <text x="300" y="224" text-anchor="middle" class="p3-muted" font-size="12">m人x人 = M船x船，x人 + x船 = L（位移均相对地面）</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'experiment'">
          <line x1="80" y1="170" x2="560" y2="170" class="p3-axis" stroke-width="2" />
          <rect x="120" y="136" width="70" height="34" rx="6" class="p3-fill-blue" />
          <rect x="360" y="136" width="70" height="34" rx="6" class="p3-fill-red" />
          <text x="155" y="158" text-anchor="middle" class="p3-text" font-size="12">A</text>
          <text x="395" y="158" text-anchor="middle" class="p3-text" font-size="12">B</text>
          <line x1="220" y1="120" x2="220" y2="170" class="p3-amber-s p3-dash" stroke-width="2" />
          <line x1="320" y1="120" x2="320" y2="170" class="p3-amber-s p3-dash" stroke-width="2" />
          <text x="204" y="112" class="p3-amber" font-size="12">光电门 1</text>
          <text x="304" y="112" class="p3-amber" font-size="12">光电门 2</text>
          <line x1="280" y1="153" x2="340" y2="153" class="p3-blue-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-blue)" />
          <text x="290" y="90" class="p3-green" font-size="12">v = d/Δt，验证 m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′</text>
          <text x="80" y="214" class="p3-muted" font-size="12">气垫导轨近似无摩擦；弹性碰撞用弹性圈，完全非弹性碰撞可粘连</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'rocket'">
          <rect x="250" y="70" width="100" height="80" rx="14" class="p3-fill-blue" />
          <path d="M350,80 L400,110 L350,140 Z" class="p3-fill-panel" />
          <line x1="240" y1="110" x2="120" y2="110" class="p3-red-s p3-arrow" stroke-width="3" marker-end="url(#p3a-red)" />
          <line x1="365" y1="110" x2="500" y2="110" class="p3-green-s p3-arrow" stroke-width="3" marker-end="url(#p3a-green)" />
          <text x="100" y="96" class="p3-red" font-size="12">气体向后喷出</text>
          <text x="430" y="96" class="p3-green" font-size="12">火箭向前</text>
          <line x1="365" y1="110" x2="460" y2="196" class="p3-blue-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-blue)" />
          <text x="466" y="214" class="p3-blue" font-size="12">v = mu/M（u 相对火箭）</text>
          <text x="60" y="40" class="p3-muted" font-size="12">反冲：系统初动量为零，0 = m₁v₁ + m₂v₂</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'bullet'">
          <line x1="70" y1="180" x2="570" y2="180" class="p3-axis" stroke-width="2" />
          <rect x="360" y="116" width="120" height="64" rx="8" class="p3-fill-blue" />
          <text x="420" y="154" text-anchor="middle" class="p3-text" font-size="13">木块 M</text>
          <circle cx="210" cy="148" r="8" class="p3-dot" />
          <line x1="226" y1="148" x2="330" y2="148" class="p3-red-s p3-arrow" stroke-width="3" marker-end="url(#p3a-red)" />
          <text x="236" y="134" class="p3-red" font-size="12">子弹 m，v₀</text>
          <path d="M320,160 Q350,150 380,160" fill="none" class="p3-amber-s" stroke-width="2.5" />
          <text x="300" y="206" class="p3-muted" font-size="12">mv₀ = (M + m)v，Q = f·d相对 = ΔE_k</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'spring-blocks'">
          <line x1="70" y1="180" x2="570" y2="180" class="p3-axis" stroke-width="2" />
          <rect x="130" y="132" width="60" height="48" rx="8" class="p3-fill-blue" />
          <rect x="450" y="132" width="60" height="48" rx="8" class="p3-fill-red" />
          <path d="M190,156 L230,138 L270,174 L310,138 L350,174 L390,138 L430,156 L450,156" fill="none" class="p3-green-s" stroke-width="3" />
          <line x1="130" y1="156" x2="80" y2="156" class="p3-blue-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-blue)" />
          <line x1="510" y1="156" x2="560" y2="156" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <text x="130" y="128" text-anchor="middle" class="p3-blue" font-size="12">m₁</text>
          <text x="480" y="128" text-anchor="middle" class="p3-red" font-size="12">m₂</text>
          <text x="90" y="216" class="p3-muted" font-size="12">弹簧最短时共速，弹性势能最大：E_p = E_k初 − ½(m₁ + m₂)v共²</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'board'">
          <line x1="70" y1="190" x2="570" y2="190" class="p3-axis" stroke-width="2" />
          <rect x="160" y="150" width="320" height="26" rx="4" class="p3-fill-panel" />
          <rect x="220" y="116" width="60" height="34" rx="6" class="p3-fill-blue" />
          <text x="250" y="138" text-anchor="middle" class="p3-text" font-size="12">m</text>
          <text x="380" y="170" text-anchor="middle" class="p3-text" font-size="12">木板 M，长 L</text>
          <line x1="282" y1="132" x2="340" y2="132" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <text x="330" y="118" class="p3-red" font-size="12">f = μmg</text>
          <text x="250" y="216" class="p3-muted" font-size="12">Q = f·Δx相对，Δx相对 = L 时为恰好不滑出临界</text>
        </g>

        <g v-else-if="kind === 'momentum' && mode === 'arc-cart'">
          <line x1="70" y1="190" x2="570" y2="190" class="p3-axis" stroke-width="2" />
          <path d="M180,190 L180,110 Q260,180 340,110 L340,190 Z" class="p3-fill-panel" />
          <text x="240" y="172" class="p3-text" font-size="12">小车 M</text>
          <circle cx="226" cy="110" r="12" class="p3-ball" />
          <line x1="226" y1="110" x2="226" y2="142" class="p3-axis p3-dash" />
          <line x1="340" y1="190" x2="400" y2="190" class="p3-green-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-green)" />
          <text x="406" y="196" class="p3-green" font-size="12">车向右</text>
          <text x="380" y="120" class="p3-blue" font-size="12">水平动量守恒</text>
          <text x="380" y="146" class="p3-amber" font-size="12">光滑时机械能守恒</text>
          <text x="380" y="172" class="p3-muted" font-size="12">最高点/不脱离时共速</text>
        </g>

        <!-- ================= 机械振动 ================= -->
        <g v-else-if="kind === 'oscillation' && mode === 'spring-shm'">
          <line x1="70" y1="150" x2="570" y2="150" class="p3-axis" stroke-width="2" />
          <line x1="90" y1="90" x2="90" y2="200" class="p3-axis" stroke-width="3" />
          <path d="M90,150 L130,130 L170,170 L210,130 L250,170 L290,130 L330,150" fill="none" class="p3-green-s" stroke-width="3" />
          <rect x="330" y="120" width="60" height="60" rx="8" class="p3-fill-blue" />
          <line x1="360" y1="70" x2="360" y2="200" class="p3-axis p3-dash" />
          <text x="368" y="66" class="p3-amber" font-size="12">平衡位置</text>
          <line x1="360" y1="105" x2="460" y2="105" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <text x="466" y="110" class="p3-red" font-size="12">x</text>
          <line x1="360" y1="196" x2="300" y2="196" class="p3-blue-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-blue)" />
          <text x="270" y="216" class="p3-blue" font-size="12">F = −kx（指向平衡位置）</text>
          <text x="60" y="44" class="p3-muted" font-size="12">弹簧振子：回复力与位移大小成正比、方向相反</text>
        </g>

        <g v-else-if="kind === 'oscillation' && mode === 'xt-graph'">
          <line x1="70" y1="120" x2="580" y2="120" class="p3-axis" stroke-width="2" />
          <line x1="80" y1="200" x2="80" y2="40" class="p3-axis" stroke-width="2" />
          <text x="590" y="126" class="p3-muted" font-size="12">t</text>
          <text x="58" y="36" class="p3-muted" font-size="12">x</text>
          <path d="M80,120 C120,40 160,40 200,120 C240,200 280,200 320,120 C360,40 400,40 440,120 C480,200 520,200 560,120" fill="none" class="p3-blue-s" stroke-width="3" />
          <line x1="80" y1="60" x2="560" y2="60" class="p3-axis p3-dash" />
          <line x1="80" y1="180" x2="560" y2="180" class="p3-axis p3-dash" />
          <text x="86" y="54" class="p3-amber" font-size="12">+A</text>
          <text x="86" y="196" class="p3-amber" font-size="12">−A</text>
          <text x="192" y="46" class="p3-green" font-size="12">一个周期 T</text>
          <line x1="200" y1="42" x2="320" y2="42" class="p3-green-s" stroke-width="2" marker-start="url(#p3a-green)" marker-end="url(#p3a-green)" />
          <text x="380" y="214" class="p3-muted" font-size="12">x = A sin(ωt + φ)，ω = 2π/T</text>
        </g>

        <g v-else-if="kind === 'oscillation' && mode === 'energy'">
          <line x1="80" y1="190" x2="560" y2="190" class="p3-axis" stroke-width="2" />
          <text x="70" y="212" class="p3-muted" font-size="12">−A</text>
          <text x="300" y="212" class="p3-muted" font-size="12">0</text>
          <text x="540" y="212" class="p3-muted" font-size="12">+A</text>
          <rect x="100" y="70" width="40" height="120" class="p3-fill-blue" opacity="0.75" />
          <text x="120" y="60" text-anchor="middle" class="p3-blue" font-size="12">势能</text>
          <rect x="300" y="130" width="40" height="60" class="p3-fill-green" opacity="0.75" />
          <text x="320" y="120" text-anchor="middle" class="p3-green" font-size="12">动能</text>
          <rect x="500" y="70" width="40" height="120" class="p3-fill-blue" opacity="0.75" />
          <text x="520" y="60" text-anchor="middle" class="p3-blue" font-size="12">势能</text>
          <text x="180" y="100" class="p3-red" font-size="12">最大位移：v = 0，E_p 最大</text>
          <text x="180" y="126" class="p3-green" font-size="12">平衡位置：v 最大，E_k 最大</text>
          <text x="180" y="152" class="p3-amber" font-size="12">E = E_k + E_p = ½kA²（无阻尼）</text>
        </g>

        <g v-else-if="kind === 'oscillation' && mode === 'pendulum'">
          <line x1="110" y1="240" x2="570" y2="240" class="p3-axis" stroke-width="2" />
          <line x1="300" y1="40" x2="300" y2="100" class="p3-axis" stroke-width="2" />
          <circle cx="300" cy="40" r="4" class="p3-dot" />
          <line x1="300" y1="40" x2="430" y2="190" class="p3-blue-s" stroke-width="3" />
          <circle cx="430" cy="190" r="16" class="p3-ball" />
          <line x1="300" y1="40" x2="300" y2="210" class="p3-axis p3-dash" />
          <path d="M300,90 A50,50 0 0 1 325,86" fill="none" class="p3-amber-s" stroke-width="2" />
          <text x="318" y="84" class="p3-amber" font-size="12">θ</text>
          <text x="190" y="130" class="p3-blue" font-size="13">l</text>
          <line x1="430" y1="190" x2="430" y2="230" class="p3-green-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-green)" />
          <text x="440" y="220" class="p3-green" font-size="12">mg sinθ（回复力）</text>
          <text x="120" y="50" class="p3-muted" font-size="12">摆角 θ &lt; 5° 时近似简谐运动：F ≈ −(mg/l)x</text>
        </g>

        <g v-else-if="kind === 'oscillation' && mode === 'g-exp'">
          <line x1="80" y1="200" x2="570" y2="200" class="p3-axis" stroke-width="2" />
          <line x1="110" y1="30" x2="110" y2="200" class="p3-axis" stroke-width="2" />
          <line x1="110" y1="30" x2="150" y2="30" class="p3-axis" stroke-width="4" />
          <line x1="470" y1="30" x2="510" y2="30" class="p3-axis" stroke-width="4" />
          <line x1="290" y1="190" x2="290" y2="70" class="p3-blue-s" stroke-width="3" />
          <circle cx="290" cy="70" r="14" class="p3-ball" />
          <line x1="290" y1="190" x2="290" y2="70" class="p3-blue-s" stroke-width="2.5" />
          <line x1="370" y1="70" x2="370" y2="190" class="p3-amber-s p3-dash" />
          <text x="380" y="150" class="p3-amber" font-size="12">摆长 l = 线长 + 半径</text>
          <text x="160" y="224" class="p3-muted" font-size="12">g = 4π²l/T²，T = t/n（n 次全振动时间 t）</text>
        </g>

        <g v-else-if="kind === 'oscillation' && mode === 't2-l'">
          <line x1="90" y1="190" x2="570" y2="190" class="p3-axis" stroke-width="2" />
          <line x1="110" y1="190" x2="110" y2="40" class="p3-axis" stroke-width="2" />
          <text x="580" y="196" class="p3-muted" font-size="12">l</text>
          <text x="86" y="36" class="p3-muted" font-size="12">T²</text>
          <line x1="110" y1="190" x2="500" y2="64" class="p3-blue-s" stroke-width="3" />
          <circle cx="180" cy="168" r="5" class="p3-dot" />
          <circle cx="260" cy="143" r="5" class="p3-dot" />
          <circle cx="340" cy="118" r="5" class="p3-dot" />
          <circle cx="420" cy="93" r="5" class="p3-dot" />
          <line x1="260" y1="143" x2="260" y2="190" class="p3-axis p3-dash" />
          <line x1="110" y1="143" x2="260" y2="143" class="p3-axis p3-dash" />
          <text x="276" y="138" class="p3-green" font-size="12">斜率 k = 4π²/g</text>
          <text x="270" y="224" class="p3-muted" font-size="12">图线过原点（或带截距时斜率不变），g = 4π²/k</text>
        </g>

        <g v-else-if="kind === 'oscillation' && mode === 'resonance'">
          <line x1="80" y1="190" x2="570" y2="190" class="p3-axis" stroke-width="2" />
          <line x1="100" y1="190" x2="100" y2="40" class="p3-axis" stroke-width="2" />
          <text x="580" y="196" class="p3-muted" font-size="12">f驱</text>
          <text x="76" y="36" class="p3-muted" font-size="12">A</text>
          <path d="M110,180 Q200,172 280,60 Q320,30 360,120 Q420,172 540,182" fill="none" class="p3-blue-s" stroke-width="3" />
          <line x1="300" y1="190" x2="300" y2="40" class="p3-axis p3-dash" />
          <text x="306" y="56" class="p3-amber" font-size="12">f驱 = f固：共振，振幅最大</text>
          <text x="120" y="214" class="p3-muted" font-size="12">受迫振动稳定后 f = f驱；f驱 越接近 f固 振幅越大</text>
        </g>

        <g v-else-if="kind === 'oscillation' && mode === 'vertical-spring'">
          <line x1="80" y1="30" x2="80" y2="230" class="p3-axis" stroke-width="2" />
          <line x1="80" y1="40" x2="200" y2="40" class="p3-axis" stroke-width="4" />
          <path d="M120,40 L120,80 L100,95 L140,115 L100,135 L140,155 L120,170 L120,190" fill="none" class="p3-green-s" stroke-width="3" />
          <rect x="100" y="188" width="40" height="34" rx="6" class="p3-fill-blue" />
          <line x1="180" y1="142" x2="180" y2="240" class="p3-axis p3-dash" />
          <text x="190" y="212" class="p3-amber" font-size="12">平衡位置：kx₀ = mg</text>
          <text x="230" y="80" class="p3-muted" font-size="12">从平衡位置算起，</text>
          <text x="230" y="106" class="p3-muted" font-size="12">向下为正：a = −(k/m)x</text>
          <text x="230" y="132" class="p3-blue" font-size="12">最大加速度 a_max = kA/m</text>
        </g>

        <!-- ================= 机械波 ================= -->
        <g v-else-if="kind === 'wave' && mode === 'wave-sine'">
          <line x1="60" y1="120" x2="590" y2="120" class="p3-axis" stroke-width="2" />
          <line x1="80" y1="200" x2="80" y2="40" class="p3-axis" stroke-width="2" />
          <text x="594" y="126" class="p3-muted" font-size="12">x</text>
          <text x="58" y="36" class="p3-muted" font-size="12">y</text>
          <path d="M80,120 C130,30 180,30 230,120 C280,210 330,210 380,120 C430,30 480,30 530,120" fill="none" class="p3-blue-s" stroke-width="3" />
          <line x1="140" y1="52" x2="300" y2="52" class="p3-green-s" stroke-width="2" marker-start="url(#p3a-green)" marker-end="url(#p3a-green)" />
          <text x="198" y="42" class="p3-green" font-size="12">λ</text>
          <circle cx="230" cy="120" r="6" class="p3-dot" />
          <line x1="230" y1="120" x2="300" y2="120" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <text x="308" y="114" class="p3-red" font-size="12">波沿 x 方向传播</text>
          <text x="360" y="224" class="p3-muted" font-size="12">v = λ/T = λf，波速由介质决定</text>
        </g>

        <g v-else-if="kind === 'wave' && mode === 'wave-pairs'">
          <line x1="50" y1="100" x2="300" y2="100" class="p3-axis" stroke-width="2" />
          <line x1="60" y1="160" x2="60" y2="38" class="p3-axis" stroke-width="2" />
          <path d="M60,100 C100,40 140,40 180,100 C220,160 260,160 290,100" fill="none" class="p3-blue-s" stroke-width="2.5" />
          <text x="110" y="30" class="p3-blue" font-size="12">波形图 y-x（某时刻）</text>
          <text x="150" y="178" class="p3-muted" font-size="11">可读波长 λ</text>
          <line x1="330" y1="100" x2="590" y2="100" class="p3-axis" stroke-width="2" />
          <line x1="340" y1="160" x2="340" y2="38" class="p3-axis" stroke-width="2" />
          <path d="M340,100 C380,40 420,40 460,100 C500,160 540,160 580,100" fill="none" class="p3-amber-s" stroke-width="2.5" />
          <text x="360" y="30" class="p3-amber" font-size="12">振动图像 y-t（某质点）</text>
          <text x="430" y="178" class="p3-muted" font-size="11">可读周期 T</text>
          <text x="60" y="224" class="p3-muted" font-size="12">两图不能混淆：波形图横轴为位置，振动图像横轴为时间</text>
        </g>

        <g v-else-if="kind === 'wave' && mode === 'wave-refract'">
          <line x1="60" y1="130" x2="580" y2="130" class="p3-axis" stroke-width="2" />
          <line x1="320" y1="30" x2="320" y2="210" class="p3-axis p3-dash" />
          <line x1="200" y1="50" x2="320" y2="130" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <line x1="320" y1="130" x2="420" y2="190" class="p3-blue-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-blue)" />
          <line x1="320" y1="130" x2="240" y2="60" class="p3-green-s p3-arrow" stroke-width="2" marker-end="url(#p3a-green)" />
          <text x="130" y="62" class="p3-red" font-size="12">入射波</text>
          <text x="420" y="196" class="p3-blue" font-size="12">折射波</text>
          <text x="214" y="74" class="p3-green" font-size="12">反射波</text>
          <text x="452" y="64" class="p3-muted" font-size="12">介质 1</text>
          <text x="452" y="166" class="p3-muted" font-size="12">介质 2（波速不同）</text>
          <text x="80" y="224" class="p3-muted" font-size="12">折射时频率 f 不变，波速 v 改变，波长 λ = v/f 随之改变</text>
        </g>

        <g v-else-if="kind === 'wave' && mode === 'wave-diffract'">
          <line x1="60" y1="40" x2="60" y2="200" class="p3-axis" stroke-width="2" />
          <rect x="60" y="40" width="16" height="70" class="p3-fill-panel" />
          <rect x="60" y="140" width="16" height="60" class="p3-fill-panel" />
          <line x1="76" y1="110" x2="76" y2="140" class="p3-axis" stroke-width="2" />
          <path d="M76,125 Q160,70 240,125" fill="none" class="p3-blue-s" stroke-width="2.5" />
          <path d="M76,125 Q160,180 240,125" fill="none" class="p3-blue-s" stroke-width="2.5" />
          <path d="M240,125 Q330,60 420,125" fill="none" class="p3-amber-s" stroke-width="2.5" />
          <path d="M240,125 Q330,190 420,125" fill="none" class="p3-amber-s" stroke-width="2.5" />
          <line x1="130" y1="126" x2="130" y2="140" class="p3-green-s" stroke-width="2" marker-start="url(#p3a-green)" marker-end="url(#p3a-green)" />
          <text x="96" y="176" class="p3-green" font-size="12">缝宽 d ≈ λ 或更小</text>
          <text x="360" y="52" class="p3-amber" font-size="12">明显衍射</text>
          <text x="260" y="224" class="p3-muted" font-size="12">缝、孔或障碍物尺寸与波长相差不多或比波长更小时，衍射明显</text>
        </g>

        <g v-else-if="kind === 'wave' && mode === 'wave-interfere'">
          <circle cx="200" cy="120" r="8" class="p3-dot" />
          <circle cx="440" cy="120" r="8" class="p3-dot" />
          <text x="168" y="104" class="p3-amber" font-size="12">S₁</text>
          <text x="448" y="104" class="p3-amber" font-size="12">S₂</text>
          <path d="M200,120 Q260,60 320,120 Q380,60 440,120" fill="none" class="p3-blue-s" stroke-width="2" />
          <path d="M200,120 Q260,180 320,120 Q380,180 440,120" fill="none" class="p3-blue-s" stroke-width="2" />
          <line x1="320" y1="40" x2="320" y2="200" class="p3-green-s p3-dash" stroke-width="2" />
          <text x="330" y="56" class="p3-green" font-size="12">中点：Δr = 0，加强</text>
          <text x="210" y="218" class="p3-muted" font-size="12">加强：Δr = nλ；减弱：Δr = (2n+1)λ/2（两波源同相）</text>
        </g>

        <g v-else-if="kind === 'wave' && mode === 'doppler'">
          <circle v-for="(c, i) in dopplerCircles" :key="i" :cx="c.x" :cy="c.y" :r="c.r" fill="none" class="p3-blue-s" :opacity="c.o" stroke-width="2" />
          <rect x="312" y="104" width="42" height="32" rx="8" class="p3-fill-red" />
          <line x1="354" y1="120" x2="410" y2="120" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <text x="372" y="96" class="p3-red" font-size="12">波源向右运动</text>
          <text x="430" y="60" class="p3-amber" font-size="12">前方波前密集：接收频率升高</text>
          <text x="70" y="60" class="p3-amber" font-size="12">后方波前稀疏：接收频率降低</text>
          <text x="170" y="224" class="p3-muted" font-size="12">多普勒效应：波源频率不变，相对运动使接收频率改变</text>
        </g>

        <!-- ================= 光 ================= -->
        <g v-else-if="kind === 'optics' && mode === 'refraction'">
          <line x1="60" y1="130" x2="580" y2="130" class="p3-axis" stroke-width="2" />
          <line x1="300" y1="30" x2="300" y2="220" class="p3-axis p3-dash" />
          <line :x1="incEnd.x" :y1="incEnd.y" x2="300" y2="130" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <line x1="300" y1="130" :x2="refrEnd.x" :y2="refrEnd.y" class="p3-blue-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-blue)" />
          <text x="110" y="62" class="p3-red" font-size="12">入射角 θ₁ = {{ incAngle }}°</text>
          <text x="392" y="196" class="p3-blue" font-size="12">折射角 θ₂ ≈ {{ refractDeg.toFixed(1) }}°</text>
          <text x="420" y="60" class="p3-muted" font-size="12">空气（n = 1）</text>
          <text x="420" y="168" class="p3-muted" font-size="12">介质（n = {{ refractionN }}）</text>
          <text x="70" y="224" class="p3-muted" font-size="12">n = sinθ₁/sinθ₂ = c/v，光从空气进入介质时向法线偏折</text>
        </g>

        <g v-else-if="kind === 'optics' && mode === 'tir'">
          <line x1="60" y1="130" x2="580" y2="130" class="p3-axis" stroke-width="2" />
          <line x1="300" y1="30" x2="300" y2="220" class="p3-axis p3-dash" />
          <line :x1="incEnd.x" :y1="incEnd.y" x2="300" y2="130" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <line v-if="!isTIR" x1="300" y1="130" :x2="refrEnd.x" :y2="refrEnd.y" class="p3-blue-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-blue)" />
          <line v-if="isTIR" x1="300" y1="130" x2="430" y2="70" class="p3-green-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-green)" />
          <text x="86" y="58" class="p3-red" font-size="12">入射角 θ = {{ incAngle }}°</text>
          <text x="424" y="60" class="p3-muted" font-size="12">空气 n = 1</text>
          <text x="424" y="166" class="p3-muted" font-size="12">介质 n = {{ refractionN }}</text>
          <text x="404" y="196" class="p3-amber" font-size="12">临界角 C = {{ criticalDeg.toFixed(1) }}°</text>
          <text x="404" y="220" class="p3-green" font-size="12">{{ isTIR ? 'θ ≥ C：发生全反射' : 'θ < C：有折射光' }}</text>
          <text x="70" y="224" class="p3-muted" font-size="12">sinC = 1/n</text>
        </g>

        <g v-else-if="kind === 'optics' && mode === 'double-slit'">
          <line x1="80" y1="30" x2="80" y2="210" class="p3-axis" stroke-width="2" />
          <rect x="70" y="70" width="16" height="140" class="p3-fill-panel" />
          <line x1="86" y1="102" x2="86" y2="120" class="p3-axis" />
          <line x1="86" y1="150" x2="86" y2="168" class="p3-axis" />
          <text x="100" y="112" class="p3-muted" font-size="11">双缝</text>
          <line x1="86" y1="110" x2="560" y2="86" class="p3-red-s" stroke-width="1.5" />
          <line x1="86" y1="160" x2="560" y2="170" class="p3-red-s" stroke-width="1.5" />
          <line x1="560" y1="30" x2="560" y2="210" class="p3-axis" stroke-width="2" />
          <g v-for="(x, i) in fringeXs" :key="i">
            <rect :x="x - 5" y="76" width="10" height="24" class="p3-fill-blue" opacity="0.8" />
            <rect :x="x - 5" y="116" width="10" height="24" class="p3-fill-blue" opacity="0.4" />
            <rect :x="x - 5" y="156" width="10" height="24" class="p3-fill-blue" opacity="0.8" />
          </g>
          <text x="230" y="34" class="p3-muted" font-size="12">双缝间距 d，双缝到屏距离 L</text>
          <text x="310" y="224" class="p3-muted" font-size="12">相邻亮纹间距 Δx = Lλ/d</text>
        </g>

        <g v-else-if="kind === 'optics' && mode === 'thin-film'">
          <line x1="60" y1="130" x2="580" y2="130" class="p3-axis" stroke-width="2" />
          <rect x="100" y="150" width="420" height="40" class="p3-fill-blue" opacity="0.4" />
          <text x="270" y="176" class="p3-blue" font-size="12">薄膜（厚度 d）</text>
          <line x1="220" y1="50" x2="300" y2="130" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <line x1="300" y1="130" x2="220" y2="60" class="p3-amber-s p3-arrow" stroke-width="2" marker-end="url(#p3a-amber)" />
          <line x1="300" y1="130" x2="380" y2="150" class="p3-red-s" stroke-width="2" />
          <line x1="380" y1="150" x2="300" y2="70" class="p3-green-s p3-arrow" stroke-width="2" marker-end="url(#p3a-green)" />
          <text x="120" y="42" class="p3-red" font-size="12">入射光</text>
          <text x="150" y="90" class="p3-amber" font-size="12">上表面反射光</text>
          <text x="330" y="70" class="p3-green" font-size="12">下表面反射光</text>
          <text x="360" y="210" class="p3-muted" font-size="12">两束反射光叠加发生干涉；增透膜厚度为 λ/4</text>
        </g>

        <g v-else-if="kind === 'optics' && mode === 'diffraction-slit'">
          <line x1="60" y1="30" x2="60" y2="210" class="p3-axis" stroke-width="2" />
          <rect x="52" y="50" width="16" height="50" class="p3-fill-panel" />
          <rect x="52" y="140" width="16" height="60" class="p3-fill-panel" />
          <line x1="68" y1="100" x2="68" y2="140" class="p3-axis" />
          <path d="M68,120 Q280,50 540,120" fill="none" class="p3-blue-s" stroke-width="2.5" />
          <path d="M68,120 Q280,190 540,120" fill="none" class="p3-blue-s" stroke-width="2.5" />
          <line x1="420" y1="30" x2="420" y2="210" class="p3-axis" stroke-width="2" />
          <rect x="410" y="70" width="20" height="100" class="p3-fill-blue" opacity="0.55" />
          <rect x="410" y="42" width="20" height="16" class="p3-fill-blue" opacity="0.35" />
          <rect x="410" y="182" width="20" height="16" class="p3-fill-blue" opacity="0.35" />
          <text x="310" y="34" class="p3-muted" font-size="12">单缝</text>
          <text x="446" y="70" class="p3-blue" font-size="12">中央亮纹最宽最亮</text>
          <text x="446" y="96" class="p3-muted" font-size="12">两侧亮纹变窄变暗</text>
          <text x="70" y="224" class="p3-muted" font-size="12">明显衍射：缝宽与波长相差不多或更小</text>
        </g>

        <g v-else-if="kind === 'optics' && mode === 'polarization'">
          <line x1="70" y1="110" x2="180" y2="110" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <text x="84" y="90" class="p3-red" font-size="12">自然光</text>
          <rect x="180" y="60" width="22" height="100" class="p3-fill-blue" opacity="0.5" />
          <line x1="191" y1="60" x2="191" y2="160" class="p3-axis" stroke-width="2" />
          <line x1="202" y1="110" x2="330" y2="110" class="p3-green-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-green)" />
          <text x="236" y="92" class="p3-green" font-size="12">偏振光</text>
          <rect x="330" y="60" width="22" height="100" class="p3-fill-amber" opacity="0.5" />
          <line x1="330" y1="60" x2="352" y2="160" class="p3-amber-s" stroke-width="2" />
          <line x1="352" y1="110" x2="500" y2="110" class="p3-amber-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-amber)" />
          <text x="198" y="188" class="p3-blue" font-size="12">偏振片 1（起偏）</text>
          <text x="330" y="188" class="p3-amber" font-size="12">偏振片 2（检偏），透振方向</text>
          <text x="520" y="106" class="p3-text" font-size="12">透射光强弱取决于两片透振方向夹角</text>
          <text x="70" y="224" class="p3-muted" font-size="12">偏振是横波特性；自然光通过一个偏振片后光强减半</text>
        </g>

        <g v-else-if="kind === 'optics' && mode === 'dispersion'">
          <polygon points="250,50 330,180 170,180" class="p3-fill-panel" />
          <line x1="90" y1="95" x2="240" y2="115" class="p3-red-s p3-arrow" stroke-width="2.5" marker-end="url(#p3a-red)" />
          <line x1="300" y1="125" x2="470" y2="80" class="p3-red-s" stroke-width="2" />
          <line x1="300" y1="130" x2="470" y2="112" class="p3-amber-s" stroke-width="2" />
          <line x1="300" y1="135" x2="470" y2="150" class="p3-green-s" stroke-width="2" />
          <line x1="300" y1="140" x2="470" y2="190" class="p3-purple-s" stroke-width="2" />
          <text x="476" y="84" class="p3-red" font-size="12">红光（偏折最小）</text>
          <text x="476" y="194" class="p3-purple" font-size="12">紫光（偏折最大）</text>
          <text x="290" y="216" class="p3-muted" font-size="12">不同色光在同一介质中折射率不同，发生色散</text>
        </g>

        <g v-else>
          <text x="320" y="126" text-anchor="middle" class="p3-muted" font-size="13">示意图</text>
        </g>
      </svg>
    </div>

    <div v-if="showSlider" class="p3-sliders p3-figure-slider">
      <label>
        <span>{{ visual.paramLabel || '参数' }}</span>
        <input
          v-model.number="localParam"
          type="range"
          :min="visual.paramMin ?? 0"
          :max="visual.paramMax ?? 10"
          :step="visual.paramStep ?? 1"
        />
      </label>
    </div>
  </div>
</template>
