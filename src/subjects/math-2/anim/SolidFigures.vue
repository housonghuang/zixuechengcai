<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  initialTab?: 'prism' | 'pyramid' | 'cylinder' | 'cone' | 'sphere' | 'frustum'
}>()
type Shape = 'prism' | 'pyramid' | 'cylinder' | 'cone' | 'sphere' | 'frustum'
const shape = ref<Shape>(props.initialTab ?? 'prism')
watch(
  () => props.initialTab,
  (s) => {
    if (s) shape.value = s
  }
)
const h = ref(2.4)
const r = ref(1.6)
const rot = ref(35)

const CX = 250
const CY = 300
const S = 62

function proj(x: number, y: number, z: number) {
  const t = (rot.value * Math.PI) / 180
  const xr = x * Math.cos(t) - z * Math.sin(t)
  const zr = x * Math.sin(t) + z * Math.cos(t)
  return { x: CX + xr * S, y: CY - y * S + zr * S * 0.32 }
}
const fmt = (n: number) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2))

const shapes: { key: Shape; label: string }[] = [
  { key: 'prism', label: '四棱柱' },
  { key: 'pyramid', label: '四棱锥' },
  { key: 'cylinder', label: '圆柱' },
  { key: 'cone', label: '圆锥' },
  { key: 'frustum', label: '圆台' },
  { key: 'sphere', label: '球' }
]

const sq = (y: number, half: number) => [
  proj(-half, y, -half),
  proj(half, y, -half),
  proj(half, y, half),
  proj(-half, y, half)
]

const prism = computed(() => {
  const base = sq(0, 1)
  const top = sq(h.value, 1)
  return {
    base,
    top,
    edges: [
      [base[0], base[1]], [base[1], base[2]], [base[2], base[3]], [base[3], base[0]],
      [top[0], top[1]], [top[1], top[2]], [top[2], top[3]], [top[3], top[0]],
      [base[0], top[0]], [base[1], top[1]], [base[2], top[2]], [base[3], top[3]]
    ],
    hidden: [[base[2], base[3]], [base[3], base[0]], [base[0], top[0]]]
  }
})

const pyramid = computed(() => {
  const base = sq(0, 1)
  const apex = proj(0, h.value, 0)
  return {
    base,
    apex,
    edges: [
      [base[0], base[1]], [base[1], base[2]], [base[2], base[3]], [base[3], base[0]],
      [base[0], apex], [base[1], apex], [base[2], apex], [base[3], apex]
    ],
    hidden: [[base[2], base[3]], [base[3], base[0]], [base[0], apex]]
  }
})

function circlePts(radius: number, y: number, n = 32) {
  const out = []
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2
    out.push(proj(radius * Math.cos(t), y, radius * Math.sin(t)))
  }
  return out
}

const cylinder = computed(() => {
  const bottom = circlePts(1, 0)
  const top = circlePts(1, h.value)
  return { bottom: ptsStr(bottom), top: ptsStr(top), side: [bottom[0], top[0], top[16], bottom[16]] }
})
const cone = computed(() => {
  const bottom = circlePts(1, 0)
  const apex = proj(0, h.value, 0)
  const sideL = bottom[0]
  const sideR = bottom[16]
  return { bottom: ptsStr(bottom), apex, sideL, sideR }
})
const frustum = computed(() => {
  const R = 1.3
  const rr = 0.65
  const bottom = circlePts(R, 0)
  const top = circlePts(rr, h.value)
  return { bottom: ptsStr(bottom), top: ptsStr(top), sideL: [bottom[0], top[0]], sideR: [bottom[16], top[16]] }
})
const spherePts = computed(() => {
  const R = 1.5
  const equator = circlePts(R, 0)
  const meridian: { x: number; y: number }[] = []
  for (let i = 0; i <= 32; i++) {
    const t = (i / 32) * Math.PI * 2
    const tRot = (rot.value * Math.PI) / 180
    const xr = R * Math.cos(t) * Math.cos(tRot)
    const zr = R * Math.cos(t) * Math.sin(tRot)
    const yv = R * Math.sin(t)
    meridian.push({ x: CX + xr * S, y: CY - yv * S + zr * S * 0.32 })
  }
  return { circleR: R * S, equator: ptsStr(equator), meridian: meridian.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') }
})
function ptsStr(list: { x: number; y: number }[]) {
  return list.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
}

const metrics = computed(() => {
  if (shape.value === 'prism') {
    const side = 2
    const V = side * side * h.value
    const area = 2 * side * side + 4 * side * h.value
    return { V: fmt(V), S: fmt(area), formula: 'V = S底·h，S表 = 2S底 + 侧面积' }
  }
  if (shape.value === 'pyramid') {
    const a = 2
    const slant = Math.sqrt(h.value * h.value + 1)
    const V = (a * a * h.value) / 3
    const area = a * a + 2 * a * slant
    return { V: fmt(V), S: fmt(area), formula: 'V = ⅓S底·h，侧面积 = ½周长·斜高' }
  }
  if (shape.value === 'cylinder') {
    const V = Math.PI * 1 * 1 * h.value
    const area = 2 * Math.PI * 1 + 2 * Math.PI * 1 * h.value
    return { V: fmt(V), S: fmt(area), formula: 'V = πr²h，S表 = 2πr² + 2πrh' }
  }
  if (shape.value === 'cone') {
    const l = Math.sqrt(1 + h.value * h.value)
    const V = (Math.PI * 1 * 1 * h.value) / 3
    const area = Math.PI * 1 + Math.PI * 1 * l
    return { V: fmt(V), S: fmt(area), formula: 'V = ⅓πr²h，S表 = πr² + πrl，l = √(r²+h²)' }
  }
  if (shape.value === 'frustum') {
    const R = 1.3
    const rr = 0.65
    const l = Math.sqrt(h.value * h.value + (R - rr) * (R - rr))
    const V = (Math.PI * h.value * (R * R + R * rr + rr * rr)) / 3
    const area = Math.PI * R * R + Math.PI * rr * rr + Math.PI * (R + rr) * l
    return { V: fmt(V), S: fmt(area), formula: 'V = ⅓πh(R²+Rr+r²)，S侧 = π(R+r)l' }
  }
  const R = 1.5
  const V = (4 / 3) * Math.PI * R * R * R
  const area = 4 * Math.PI * R * R
  return { V: fmt(V), S: fmt(area), formula: 'V = ⁴⁄₃πR³，S = 4πR²' }
})

const showHeight = computed(() => shape.value !== 'sphere')
</script>

<template>
  <div class="m2-anim solid-figures">
    <div class="m2-head">
      <span class="m2-title">立体几何 · 空间图形动态视图</span>
      <span class="m2-sub">切换几何体、拖动旋转与高度滑块，观察空间结构与表面积、体积公式</span>
    </div>
    <div class="m2-tabs">
      <button v-for="s in shapes" :key="s.key" :class="{ on: shape === s.key }" @click="shape = s.key">
        {{ s.label }}
      </button>
    </div>

    <svg class="m2-svg" viewBox="0 0 640 380" role="img" aria-label="空间几何体动态演示">
      <!-- 底面椭圆虚线提示 -->
      <template v-if="shape === 'prism'">
        <polygon :points="ptsStr(prism.base)" fill="#1e293b" stroke="none" opacity="0.6" />
        <polygon :points="ptsStr(prism.top)" fill="#1e293b" stroke="none" opacity="0.6" />
        <line v-for="(e, i) in prism.edges" :key="i" :x1="e[0].x" :y1="e[0].y" :x2="e[1].x" :y2="e[1].y" stroke="#60a5fa" stroke-width="1.8" />
        <line v-for="(e, i) in prism.hidden" :key="'h' + i" :x1="e[0].x" :y1="e[0].y" :x2="e[1].x" :y2="e[1].y" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
      </template>
      <template v-else-if="shape === 'pyramid'">
        <polygon :points="ptsStr(pyramid.base)" fill="#1e293b" stroke="none" opacity="0.6" />
        <line v-for="(e, i) in pyramid.edges" :key="i" :x1="e[0].x" :y1="e[0].y" :x2="e[1].x" :y2="e[1].y" stroke="#60a5fa" stroke-width="1.8" />
        <line v-for="(e, i) in pyramid.hidden" :key="'h' + i" :x1="e[0].x" :y1="e[0].y" :x2="e[1].x" :y2="e[1].y" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
      </template>
      <template v-else-if="shape === 'cylinder'">
        <polygon :points="cylinder.bottom" fill="#1e293b" stroke="none" opacity="0.5" />
        <line :x1="cylinder.side[0].x" :y1="cylinder.side[0].y" :x2="cylinder.side[1].x" :y2="cylinder.side[1].y" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="cylinder.side[2].x" :y1="cylinder.side[2].y" :x2="cylinder.side[3].x" :y2="cylinder.side[3].y" stroke="#60a5fa" stroke-width="1.8" />
        <polygon :points="cylinder.bottom" fill="none" stroke="#60a5fa" stroke-width="1.8" />
        <polygon :points="cylinder.top" fill="#1e293b" stroke="#93c5fd" stroke-width="1.8" />
      </template>
      <template v-else-if="shape === 'cone'">
        <polygon :points="cone.bottom" fill="#1e293b" stroke="none" opacity="0.5" />
        <line :x1="cone.apex.x" :y1="cone.apex.y" :x2="cone.sideL.x" :y2="cone.sideL.y" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="cone.apex.x" :y1="cone.apex.y" :x2="cone.sideR.x" :y2="cone.sideR.y" stroke="#60a5fa" stroke-width="1.8" />
        <polygon :points="cone.bottom" fill="none" stroke="#60a5fa" stroke-width="1.8" />
        <circle :cx="cone.apex.x" :cy="cone.apex.y" r="4" fill="#93c5fd" />
      </template>
      <template v-else-if="shape === 'frustum'">
        <polygon :points="frustum.bottom" fill="#1e293b" stroke="none" opacity="0.5" />
        <line :x1="frustum.sideL[0].x" :y1="frustum.sideL[0].y" :x2="frustum.sideL[1].x" :y2="frustum.sideL[1].y" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="frustum.sideR[0].x" :y1="frustum.sideR[0].y" :x2="frustum.sideR[1].x" :y2="frustum.sideR[1].y" stroke="#60a5fa" stroke-width="1.8" />
        <polygon :points="frustum.bottom" fill="none" stroke="#60a5fa" stroke-width="1.8" />
        <polygon :points="frustum.top" fill="#1e293b" stroke="#93c5fd" stroke-width="1.8" />
      </template>
      <template v-else>
        <circle :cx="CX" :cy="CY - 1.5 * S * 0.5" :r="spherePts.circleR" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <polygon :points="spherePts.equator" fill="none" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="5 4" />
        <polygon :points="spherePts.meridian" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity="0.8" />
      </template>

      <!-- 右侧公式与读数 -->
      <rect x="420" y="30" width="200" height="150" rx="12" class="m2-cell" />
      <text x="434" y="56" font-size="12" font-weight="700" fill="#93c5fd">{{ shapes.find((s) => s.key === shape)?.label }} 的读数</text>
      <template v-if="showHeight">
        <text x="434" y="82" font-size="12" fill="#cbd5e1">高 h = {{ fmt(h) }}</text>
      </template>
      <text x="434" y="108" font-size="12" fill="#cbd5e1">表面积 S ≈ {{ metrics.S }}</text>
      <text x="434" y="132" font-size="12" fill="#cbd5e1">体积 V ≈ {{ metrics.V }}</text>
      <text x="434" y="158" font-size="10.5" fill="#94a3b8">{{ metrics.formula }}</text>
      <text x="20" y="26" font-size="11" fill="#94a3b8">实线为可见棱/轮廓，虚线为被遮挡的棱或辅助圆</text>
    </svg>

    <div class="m2-sliders">
      <label v-if="showHeight"><span>高 h = {{ fmt(h) }}</span><input v-model.number="h" type="range" min="1" max="4" step="0.1" /></label>
      <label><span>旋转角度 = {{ rot }}°</span><input v-model.number="rot" type="range" min="0" max="360" step="1" /></label>
    </div>
    <div class="m2-readout">
      <span>{{ metrics.formula }}</span>
      <span class="ok-text">S ≈ {{ metrics.S }}</span>
      <span class="ok-text">V ≈ {{ metrics.V }}</span>
    </div>
    <div class="m2-note">
      柱体体积 V = Sh，锥体体积 V = ⅓Sh，台体体积 V = ⅓h(S₁+√(S₁S₂)+S₂)，球体积 V = ⁴⁄₃πR³；表面积常用展开图法：侧面积展开为矩形、扇形或扇环，再加上底面面积。斜二测画法中，平行于 y 轴的线段长度减半，直观图面积是原图面积的 √2/4 倍。
    </div>
  </div>
</template>
