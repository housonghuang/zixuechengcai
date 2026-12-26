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
const rot = ref(35)

const CX = 250
const CY = 300
const S = 62
const K = 0.32

function proj(x: number, y: number, z: number) {
  const t = (rot.value * Math.PI) / 180
  const xr = x * Math.cos(t) - z * Math.sin(t)
  const zr = x * Math.sin(t) + z * Math.cos(t)
  return { x: CX + xr * S, y: CY - y * S + zr * S * K }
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

/** 水平圆在斜二测/斜投影下的椭圆参数：投影中心 (CX, CY - y*S)，横半轴 radius*S，纵半轴 radius*S*K */
function ellipseFull(radius: number, y: number, n = 48) {
  const cx = CX
  const cy = CY - y * S
  const rx = radius * S
  const ry = radius * S * K
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    pts.push({ x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) })
  }
  return pts
}
function ptsStr(list: { x: number; y: number }[]) {
  return list.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
}
/** 上半圈（背面，虚线）或下半圈（正面，实线） */
function halfArc(radius: number, y: number, front: boolean, n = 32) {
  const cx = CX
  const cy = CY - y * S
  const rx = radius * S
  const ry = radius * S * K
  const start = front ? 0 : Math.PI
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i <= n; i++) {
    const a = start + (i / n) * Math.PI
    pts.push({ x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) })
  }
  return ptsStr(pts)
}
/** 在水平圆上取一点（用于显示旋转半径） */
function rimPoint(radius: number, y: number, deg: number) {
  const a = (deg * Math.PI) / 180
  return {
    x: CX + radius * S * Math.cos(a),
    y: CY - y * S - radius * S * K * Math.sin(a)
  }
}

const cylinder = computed(() => {
  const R = 1
  const hh = h.value
  const ly = CY
  const ty = CY - hh * S
  const leftB = { x: CX - R * S, y: ly }
  const rightB = { x: CX + R * S, y: ly }
  const leftT = { x: CX - R * S, y: ty }
  const rightT = { x: CX + R * S, y: ty }
  const centerT = { x: CX, y: ty }
  const centerB = { x: CX, y: ly }
  return {
    bottomFill: ptsStr(ellipseFull(R, 0)),
    bottomFront: halfArc(R, 0, true),
    bottomBack: halfArc(R, 0, false),
    topFill: ptsStr(ellipseFull(R, hh)),
    leftB,
    rightB,
    leftT,
    rightT,
    centerT,
    centerB,
    rimT: rimPoint(R, hh, rot.value),
    rimB: rimPoint(R, 0, rot.value)
  }
})

const cone = computed(() => {
  const R = 1
  const hh = h.value
  const apex = { x: CX, y: CY - hh * S }
  return {
    apex,
    bottomFill: ptsStr(ellipseFull(R, 0)),
    bottomFront: halfArc(R, 0, true),
    bottomBack: halfArc(R, 0, false),
    leftB: { x: CX - R * S, y: CY },
    rightB: { x: CX + R * S, y: CY },
    centerB: { x: CX, y: CY },
    rimB: rimPoint(R, 0, rot.value)
  }
})

const frustum = computed(() => {
  const R = 1.3
  const rr = 0.65
  const hh = h.value
  const ty = CY - hh * S
  return {
    bottomFill: ptsStr(ellipseFull(R, 0)),
    bottomFront: halfArc(R, 0, true),
    bottomBack: halfArc(R, 0, false),
    topFill: ptsStr(ellipseFull(rr, hh)),
    leftB: { x: CX - R * S, y: CY },
    rightB: { x: CX + R * S, y: CY },
    leftT: { x: CX - rr * S, y: ty },
    rightT: { x: CX + rr * S, y: ty },
    centerT: { x: CX, y: ty },
    rimT: rimPoint(rr, hh, rot.value)
  }
})

const spherePts = computed(() => {
  const R = 1.5
  const cy = CY - R * S
  const rx = R * S
  const ry = R * S * K
  const equatorFront: { x: number; y: number }[] = []
  const equatorBack: { x: number; y: number }[] = []
  for (let i = 0; i <= 36; i++) {
    const a = (i / 36) * Math.PI
    equatorFront.push({ x: CX + rx * Math.cos(a), y: cy + ry * Math.sin(a) })
    equatorBack.push({ x: CX + rx * Math.cos(a + Math.PI), y: cy + ry * Math.sin(a + Math.PI) })
  }
  return {
    centerY: cy,
    circleR: R * S,
    equatorFront: ptsStr(equatorFront),
    equatorBack: ptsStr(equatorBack),
    meridianRx: R * S * K,
    meridianRy: R * S,
    rim: rimPoint(R, R, rot.value)
  }
})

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
        <polygon :points="cylinder.bottomFill" fill="#1e293b" stroke="none" opacity="0.55" />
        <polygon :points="cylinder.topFill" fill="#1e293b" stroke="none" opacity="0.55" />
        <polygon :points="`${cylinder.leftB.x},${cylinder.leftB.y} ${cylinder.leftT.x},${cylinder.leftT.y} ${cylinder.rightT.x},${cylinder.rightT.y} ${cylinder.rightB.x},${cylinder.rightB.y}`" fill="#1e293b" stroke="none" opacity="0.45" />
        <polyline :points="cylinder.bottomBack" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
        <polyline :points="cylinder.bottomFront" fill="none" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="cylinder.leftB.x" :y1="cylinder.leftB.y" :x2="cylinder.leftT.x" :y2="cylinder.leftT.y" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="cylinder.rightB.x" :y1="cylinder.rightB.y" :x2="cylinder.rightT.x" :y2="cylinder.rightT.y" stroke="#60a5fa" stroke-width="1.8" />
        <polygon :points="cylinder.topFill" fill="#172554" stroke="#93c5fd" stroke-width="1.8" />
        <line :x1="cylinder.centerT.x" :y1="cylinder.centerT.y" :x2="cylinder.rimT.x" :y2="cylinder.rimT.y" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 3" />
        <line :x1="cylinder.centerB.x" :y1="cylinder.centerB.y" :x2="cylinder.rimB.x" :y2="cylinder.rimB.y" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 3" />
      </template>
      <template v-else-if="shape === 'cone'">
        <polygon :points="cone.bottomFill" fill="#1e293b" stroke="none" opacity="0.55" />
        <polygon :points="`${cone.apex.x},${cone.apex.y} ${cone.leftB.x},${cone.leftB.y} ${cone.rightB.x},${cone.rightB.y}`" fill="#1e293b" stroke="none" opacity="0.45" />
        <polyline :points="cone.bottomBack" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
        <polyline :points="cone.bottomFront" fill="none" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="cone.apex.x" :y1="cone.apex.y" :x2="cone.leftB.x" :y2="cone.leftB.y" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="cone.apex.x" :y1="cone.apex.y" :x2="cone.rightB.x" :y2="cone.rightB.y" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="cone.centerB.x" :y1="cone.centerB.y" :x2="cone.rimB.x" :y2="cone.rimB.y" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 3" />
        <circle :cx="cone.apex.x" :cy="cone.apex.y" r="4" fill="#93c5fd" />
      </template>
      <template v-else-if="shape === 'frustum'">
        <polygon :points="frustum.bottomFill" fill="#1e293b" stroke="none" opacity="0.55" />
        <polygon :points="frustum.topFill" fill="#1e293b" stroke="none" opacity="0.55" />
        <polygon :points="`${frustum.leftB.x},${frustum.leftB.y} ${frustum.leftT.x},${frustum.leftT.y} ${frustum.rightT.x},${frustum.rightT.y} ${frustum.rightB.x},${frustum.rightB.y}`" fill="#1e293b" stroke="none" opacity="0.45" />
        <polyline :points="frustum.bottomBack" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
        <polyline :points="frustum.bottomFront" fill="none" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="frustum.leftB.x" :y1="frustum.leftB.y" :x2="frustum.leftT.x" :y2="frustum.leftT.y" stroke="#60a5fa" stroke-width="1.8" />
        <line :x1="frustum.rightB.x" :y1="frustum.rightB.y" :x2="frustum.rightT.x" :y2="frustum.rightT.y" stroke="#60a5fa" stroke-width="1.8" />
        <polygon :points="frustum.topFill" fill="#172554" stroke="#93c5fd" stroke-width="1.8" />
        <line :x1="frustum.centerT.x" :y1="frustum.centerT.y" :x2="frustum.rimT.x" :y2="frustum.rimT.y" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 3" />
      </template>
      <template v-else>
        <circle :cx="CX" :cy="spherePts.centerY" :r="spherePts.circleR" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <polyline :points="spherePts.equatorBack" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
        <polyline :points="spherePts.equatorFront" fill="none" stroke="#93c5fd" stroke-width="1.8" />
        <ellipse :cx="CX" :cy="spherePts.centerY" :rx="spherePts.meridianRx" :ry="spherePts.meridianRy" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity="0.85" />
        <line :x1="CX" :y1="spherePts.centerY" :x2="spherePts.rim.x" :y2="spherePts.rim.y" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 3" />
        <circle :cx="CX" :cy="spherePts.centerY" r="3.5" fill="#93c5fd" />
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
      <text x="20" y="26" font-size="11" fill="#94a3b8">实线为可见轮廓，虚线为被遮挡的弧或辅助半径；黄色虚线半径随旋转角度转动</text>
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
