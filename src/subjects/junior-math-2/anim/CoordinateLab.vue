<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'concept' | 'figure' | 'location' | 'translate' | 'topic'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'concept', label: '坐标系与象限' },
  { value: 'figure', label: '坐标与图形' },
  { value: 'location', label: '用坐标表示位置' },
  { value: 'translate', label: '坐标平移' },
  { value: 'topic', label: '面积与规律' }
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
const displayTitle = computed(() => props.title || '平面直角坐标系实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(6200, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})

const O = { x: 320, y: 160 }
const U = 36
const gx = (x: number) => O.x + x * U
const gy = (y: number) => O.y - y * U
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1))
const pt = (x: number, y: number) => `(${fmt(x)}, ${fmt(y)})`

/* ---------- 点的坐标 ---------- */
const px = ref(2)
const py = ref(3)
const shownP = computed(() =>
  playing.value ? { x: Math.round(-5 + 10 * pingPong(t.value)), y: py.value } : { x: px.value, y: py.value }
)
const quad = computed(() => {
  const { x, y } = shownP.value
  if (x === 0 && y === 0) return '原点'
  if (y === 0) return 'x 轴上'
  if (x === 0) return 'y 轴上'
  if (x > 0 && y > 0) return '第一象限'
  if (x < 0 && y > 0) return '第二象限'
  if (x < 0 && y < 0) return '第三象限'
  return '第四象限'
})
const sym = ref<'x' | 'y' | 'origin'>('x')
const symPoint = computed(() => {
  const { x, y } = shownP.value
  if (sym.value === 'x') return { x, y: -y }
  if (sym.value === 'y') return { x: -x, y }
  return { x: -x, y: -y }
})

/* ---------- 坐标与图形 ---------- */
const cx = ref(1)
const cy = ref(3)
const A = { x: -3, y: 0 }
const B = { x: 2, y: 0 }
const C = computed(() => ({ x: cx.value, y: cy.value }))
const midAC = computed(() => ({ x: (A.x + C.value.x) / 2, y: (A.y + C.value.y) / 2 }))
const midBC = computed(() => ({ x: (B.x + C.value.x) / 2, y: (B.y + C.value.y) / 2 }))
const triArea = computed(() => Math.abs(B.x - A.x) * Math.abs(C.value.y) / 2)

/* ---------- 位置 ---------- */
interface Place {
  name: string
  x: number
  y: number
}
const places: Place[] = [
  { name: '图书馆', x: 2, y: 3 },
  { name: '体育馆', x: -3, y: -1 },
  { name: '实验楼', x: 1, y: -2 },
  { name: '食堂', x: -2, y: 2 }
]
const placeIdx = ref(0)
const place = computed(() => places[placeIdx.value])
const routeT = ref(0.65)
const routeShown = computed(() => (playing.value ? pingPong(t.value) : routeT.value))
const routeDot = computed(() => {
  const p = place.value
  const k = routeShown.value
  // 先沿 x 轴走，再沿竖直方向走，t∈[0,1]
  if (k <= 0.5) return { x: p.x * (k * 2), y: 0 }
  return { x: p.x, y: p.y * ((k - 0.5) * 2) }
})
const routeLen = computed(() => Math.abs(place.value.x) + Math.abs(place.value.y))

/* ---------- 平移 ---------- */
const dx = ref(3)
const dy = ref(2)
const transT = ref(0.55)
const transShown = computed(() => (playing.value ? pingPong(t.value) : transT.value))
const tri2 = [
  { x: -4, y: -1 },
  { x: -2, y: -1 },
  { x: -3, y: 1 }
]
const tri2Moved = computed(() =>
  tri2.map((p) => ({ x: p.x + dx.value * transShown.value, y: p.y + dy.value * transShown.value }))
)
const poly = (pts: { x: number; y: number }[]) => pts.map((p) => `${gx(p.x)},${gy(p.y)}`).join(' ')

/* ---------- 面积与规律 ---------- */
const topicMode = ref<'area' | 'pattern'>('area')
const tc = ref(2)
const tcy = ref(3)
const areaPts = computed(() => [
  { x: -3, y: 0 },
  { x: 2, y: 0 },
  { x: tc.value, y: tcy.value }
])
const areaVal = computed(() => (5 * Math.abs(tcy.value)) / 2)
const dOnY = computed(() => (areaVal.value * 2) / 5)
const patternN = ref(5)
const patternShown = computed(() => (playing.value ? 1 + Math.floor(pingPong(t.value) * 11) : patternN.value))
const patternPt = computed(() => ({ x: patternShown.value, y: patternShown.value % 2 === 1 ? 1 : 0 }))
const patternPts = Array.from({ length: 8 }, (_, i) => ({ x: i + 1, y: (i + 1) % 2 === 1 ? 1 : 0 }))
</script>

<template>
  <div class="player jm2-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">在网格上拖动、平移、扫描：让每个坐标、每个图形都“看得见”</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <div class="formula">
      <template v-if="tab === 'concept'">点 P{{ pt(shownP.x, shownP.y) }} 位于 {{ quad }}；到 x 轴距离 {{ Math.abs(shownP.y) }}，到 y 轴距离 {{ Math.abs(shownP.x) }}</template>
      <template v-else-if="tab === 'figure'">A(−3, 0)，B(2, 0)，C{{ pt(C.x, C.y) }}；AB = 5，高 = {{ C.y }}，S△ABC = {{ fmt(triArea) }}</template>
      <template v-else-if="tab === 'location'">{{ place.name }}{{ pt(place.x, place.y) }}：向东/西、南/北的实际位置见下方</template>
      <template v-else-if="tab === 'translate'">平移向量 ({{ dx }}, {{ dy }})，进度 t = {{ transShown.toFixed(2) }}：右加左减、上加下减</template>
      <template v-else>面积法：底 × 高 ÷ 2；规律法：奇偶序号决定纵坐标</template>
    </div>

    <svg class="lab-svg" viewBox="0 0 640 320" role="img" aria-label="平面直角坐标系动态演示">
      <!-- 网格 -->
      <g>
        <line v-for="x in 13" :key="'gx' + x" :x1="gx(x - 7)" :y1="gy(-4)" :x2="gx(x - 7)" :y2="gy(4)" class="lab-grid" />
        <line v-for="y in 9" :key="'gy' + y" :x1="gx(-6)" :y1="gy(y - 5)" :x2="gx(6)" :y2="gy(y - 5)" class="lab-grid" />
      </g>
      <!-- 坐标轴 -->
      <line :x1="gx(-6) - 12" :y1="gy(0)" :x2="gx(6) + 22" :y2="gy(0)" class="lab-axis" />
      <line :x1="gx(0)" :y1="gy(-4) + 12" :x2="gx(0)" :y2="gy(4) - 22" class="lab-axis" />
      <polygon :points="`${gx(6) + 22},${gy(0)} ${gx(6) + 8},${gy(0) - 6} ${gx(6) + 8},${gy(0) + 6}`" fill="var(--j2-muted)" />
      <polygon :points="`${gx(0)},${gy(4) - 22} ${gx(0) - 6},${gy(4) - 8} ${gx(0) + 6},${gy(4) - 8}`" fill="var(--j2-muted)" />
      <text :x="gx(6) + 18" :y="gy(0) - 10" font-size="12" class="lab-faint">x</text>
      <text :x="gx(0) + 10" :y="gy(4) - 22" font-size="12" class="lab-faint">y</text>
      <text :x="gx(0) - 14" :y="gy(0) + 16" font-size="11" class="lab-faint">O</text>
      <g v-for="x in 11" :key="'tx' + x">
        <text :x="gx(x - 6)" :y="gy(0) + 16" text-anchor="middle" font-size="10" class="lab-faint">{{ x - 6 }}</text>
      </g>
      <g v-for="y in 7" :key="'ty' + y">
        <text :x="gx(0) - 12" :y="gy(y - 4) + 4" text-anchor="end" font-size="10" class="lab-faint">{{ y - 4 }}</text>
      </g>

      <!-- 概念 -->
      <template v-if="tab === 'concept'">
        <line :x1="gx(shownP.x)" :y1="gy(0)" :x2="gx(shownP.x)" :y2="gy(shownP.y)" class="lab-blue lab-dash" />
        <line :x1="gx(0)" :y1="gy(shownP.y)" :x2="gx(shownP.x)" :y2="gy(shownP.y)" class="lab-blue lab-dash" />
        <line :x1="gx(shownP.x)" :y1="gy(shownP.y)" :x2="gx(symPoint.x)" :y2="gy(symPoint.y)" class="lab-amber lab-dash" />
        <circle :cx="gx(shownP.x)" :cy="gy(shownP.y)" r="6" class="lab-dot-blue" />
        <text :x="gx(shownP.x) + 10" :y="gy(shownP.y) - 8" font-size="12" fill="var(--j2-blue)">P{{ pt(shownP.x, shownP.y) }}</text>
        <circle :cx="gx(symPoint.x)" :cy="gy(symPoint.y)" r="6" class="lab-dot-amber" />
        <text :x="gx(symPoint.x) + 10" :y="gy(symPoint.y) + 18" font-size="12" fill="var(--j2-amber)">对称点{{ pt(symPoint.x, symPoint.y) }}</text>
        <circle :cx="gx(0)" :cy="gy(0)" r="4" class="lab-dot-red" />
      </template>

      <!-- 坐标与图形 -->
      <template v-else-if="tab === 'figure'">
        <polygon :points="poly([A, B, C])" class="lab-area" />
        <line :x1="gx(A.x)" :y1="gy(A.y)" :x2="gx(B.x)" :y2="gy(B.y)" class="lab-blue" />
        <line :x1="gx(A.x)" :y1="gy(A.y)" :x2="gx(C.x)" :y2="gy(C.y)" class="lab-amber" />
        <line :x1="gx(B.x)" :y1="gy(B.y)" :x2="gx(C.x)" :y2="gy(C.y)" class="lab-amber" />
        <circle :cx="gx(C.x)" :cy="gy(C.y)" r="6" class="lab-dot-amber" />
        <text :x="gx(C.x) + 10" :y="gy(C.y) - 8" font-size="12">C{{ pt(C.x, C.y) }}</text>
        <circle :cx="gx(A.x)" :cy="gy(A.y)" r="5" class="lab-dot-blue" />
        <text :x="gx(A.x) - 8" :y="gy(A.y) + 20" font-size="11">A(−3, 0)</text>
        <circle :cx="gx(B.x)" :cy="gy(B.y)" r="5" class="lab-dot-blue" />
        <text :x="gx(B.x) - 8" :y="gy(B.y) + 20" font-size="11">B(2, 0)</text>
        <circle :cx="gx(midAC.x)" :cy="gy(midAC.y)" r="4.5" class="lab-dot-green" />
        <text :x="gx(midAC.x) + 8" :y="gy(midAC.y) - 8" font-size="11" fill="var(--j2-green)">AC 中点{{ pt(midAC.x, midAC.y) }}</text>
        <circle :cx="gx(midBC.x)" :cy="gy(midBC.y)" r="4.5" class="lab-dot-green" />
        <text :x="gx(midBC.x) + 8" :y="gy(midBC.y) - 8" font-size="11" fill="var(--j2-green)">BC 中点{{ pt(midBC.x, midBC.y) }}</text>
        <line :x1="gx(C.x)" :y1="gy(C.y)" :x2="gx(C.x)" :y2="gy(0)" class="lab-green lab-dash" />
        <text :x="gx(C.x) + 8" :y="gy(C.y / 2)" font-size="11" fill="var(--j2-green)">高 = {{ C.y }}</text>
      </template>

      <!-- 位置 -->
      <template v-else-if="tab === 'location'">
        <g v-for="(p, i) in places" :key="p.name">
          <circle :cx="gx(p.x)" :cy="gy(p.y)" r="5" :class="i === placeIdx ? 'lab-dot-amber' : 'lab-dot-blue'" />
          <text :x="gx(p.x) + 8" :y="gy(p.y) - 8" font-size="11" :fill="i === placeIdx ? 'var(--j2-amber)' : 'var(--j2-muted)'">{{ p.name }}</text>
        </g>
        <line :x1="gx(0)" :y1="gy(0)" :x2="gx(place.x)" :y2="gy(0)" class="lab-green lab-dash" />
        <line :x1="gx(place.x)" :y1="gy(0)" :x2="gx(place.x)" :y2="gy(place.y)" class="lab-purple lab-dash" />
        <line :x1="gx(0)" :y1="gy(0)" :x2="gx(place.x)" :y2="gy(place.y)" class="lab-amber" />
        <circle :cx="gx(routeDot.x)" :cy="gy(routeDot.y)" r="6" class="lab-dot-green" />
        <circle :cx="gx(place.x)" :cy="gy(place.y)" r="8" fill="none" stroke="var(--j2-amber)" stroke-width="2" />
        <text :x="gx(0) + 10" :y="gy(0) - 10" font-size="11" class="lab-faint">学校（原点）</text>
        <!-- 方位标 -->
        <g transform="translate(560, 60)">
          <circle r="24" fill="none" stroke="var(--j2-border)" />
          <line x1="0" y1="18" x2="0" y2="-18" class="lab-axis" />
          <line x1="-18" y1="0" x2="18" y2="0" class="lab-axis" />
          <text x="0" y="-22" text-anchor="middle" font-size="10" class="lab-faint">北</text>
          <text x="24" y="4" text-anchor="middle" font-size="10" class="lab-faint">东</text>
        </g>
      </template>

      <!-- 平移 -->
      <template v-else-if="tab === 'translate'">
        <polygon :points="poly(tri2)" class="lab-area" stroke="var(--j2-blue)" stroke-width="2" />
        <polygon :points="poly(tri2Moved)" fill="var(--j2-amber)" fill-opacity="0.22" stroke="var(--j2-amber)" stroke-width="2.5" />
        <g v-for="(p, i) in tri2" :key="'t0' + i">
          <circle :cx="gx(p.x)" :cy="gy(p.y)" r="4" class="lab-dot-blue" />
          <text :x="gx(p.x) - 8" :y="gy(p.y) - 10" font-size="11">{{ ['A', 'B', 'C'][i] }}</text>
          <line :x1="gx(p.x)" :y1="gy(p.y)" :x2="gx(tri2Moved[i].x)" :y2="gy(tri2Moved[i].y)" class="lab-faint lab-dash" />
        </g>
        <g v-for="(p, i) in tri2Moved" :key="'t1' + i">
          <circle :cx="gx(p.x)" :cy="gy(p.y)" r="4" class="lab-dot-amber" />
          <text :x="gx(p.x) + 8" :y="gy(p.y) - 10" font-size="11">{{ ["A′", "B′", "C′"][i] }}</text>
        </g>
        <line :x1="gx(-5)" :y1="gy(-3)" :x2="gx(-5 + dx)" :y2="gy(-3)" class="lab-green" />
        <line :x1="gx(-5 + dx)" :y1="gy(-3)" :x2="gx(-5 + dx)" :y2="gy(-3 + dy)" class="lab-green" />
        <text :x="gx(-5) + 4" :y="gy(-3) - 8" font-size="11" fill="var(--j2-green)">向量 ({{ dx }}, {{ dy }})</text>
      </template>

      <!-- 面积与规律 -->
      <template v-else>
        <template v-if="topicMode === 'area'">
          <polygon :points="poly(areaPts)" class="lab-area" />
          <line :x1="gx(-3)" :y1="gy(0)" :x2="gx(2)" :y2="gy(0)" class="lab-blue" />
          <line :x1="gx(-3)" :y1="gy(0)" :x2="gx(tc)" :y2="gy(tcy)" class="lab-amber" />
          <line :x1="gx(2)" :y1="gy(0)" :x2="gx(tc)" :y2="gy(tcy)" class="lab-amber" />
          <line :x1="gx(tc)" :y1="gy(tcy)" :x2="gx(tc)" :y2="gy(0)" class="lab-green lab-dash" />
          <circle :cx="gx(tc)" :cy="gy(tcy)" r="6" class="lab-dot-amber" />
          <text :x="gx(tc) + 10" :y="gy(tcy) - 8" font-size="12">C{{ pt(tc, tcy) }}</text>
          <circle :cx="gx(0)" :cy="gy(dOnY)" r="5" class="lab-dot-green" />
          <text :x="gx(0) + 10" :y="gy(dOnY) + 4" font-size="11" fill="var(--j2-green)">等面积点 D(0, ±{{ fmt(dOnY) }})</text>
          <text :x="gx(-3)" :y="gy(0) + 20" font-size="11">A(−3, 0)</text>
          <text :x="gx(2) - 8" :y="gy(0) + 20" font-size="11">B(2, 0)</text>
        </template>
        <template v-else>
          <g v-for="p in patternPts" :key="'pp' + p.x">
            <circle :cx="gx(p.x)" :cy="gy(p.y)" r="4.5" class="lab-dot-blue" />
            <text :x="gx(p.x)" :y="gy(p.y) - 10" text-anchor="middle" font-size="10" class="lab-faint">A{{ p.x }}{{ pt(p.x, p.y) }}</text>
          </g>
          <circle :cx="gx(patternPt.x)" :cy="gy(patternPt.y)" r="7" class="lab-dot-amber" />
          <text :x="gx(patternPt.x)" :y="gy(patternPt.y) + 22" text-anchor="middle" font-size="12" fill="var(--j2-amber)">A{{ patternShown }}{{ pt(patternPt.x, patternPt.y) }}</text>
        </template>
      </template>
    </svg>

    <!-- 控件区 -->
    <template v-if="tab === 'concept'">
      <div class="picks">
        <button type="button" :class="{ on: sym === 'x' }" @click="sym = 'x'">关于 x 轴对称</button>
        <button type="button" :class="{ on: sym === 'y' }" @click="sym = 'y'">关于 y 轴对称</button>
        <button type="button" :class="{ on: sym === 'origin' }" @click="sym = 'origin'">关于原点对称</button>
      </div>
      <div class="sliders">
        <label><span>点 P 横坐标 x = {{ shownP.x }}</span><input v-model.number="px" type="range" min="-5" max="5" step="1" /></label>
        <label><span>点 P 纵坐标 y = {{ shownP.y }}</span><input v-model.number="py" type="range" min="-4" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>{{ quad }}</span>
        <span>到 x 轴距离 {{ Math.abs(shownP.y) }}</span>
        <span>到 y 轴距离 {{ Math.abs(shownP.x) }}</span>
        <span>对称点{{ pt(symPoint.x, symPoint.y) }}</span>
      </div>
      <p class="note">象限符号：一 (+,+)，二 (−,+)，三 (−,−)，四 (+,−)；坐标轴上的点不属于任何象限。关于 x 轴纵变、关于 y 轴横变、关于原点都变。</p>
    </template>

    <template v-else-if="tab === 'figure'">
      <div class="sliders">
        <label><span>点 C 横坐标 = {{ C.x }}</span><input v-model.number="cx" type="range" min="0" max="5" step="1" /></label>
        <label><span>点 C 纵坐标（高）= {{ C.y }}</span><input v-model.number="cy" type="range" min="1" max="4" step="1" /></label>
      </div>
      <div class="readout">
        <span>AB = 5</span>
        <span>高 = {{ C.y }}</span>
        <span>S△ABC = {{ fmt(triArea) }}</span>
        <span>AC 中点{{ pt(midAC.x, midAC.y) }}</span>
      </div>
      <p class="note">底在 x 轴上时，直接以 AB 为底、C 的纵坐标为高；中点坐标 = 两端点坐标的平均值；坐标变化时图形和面积同步变化。</p>
    </template>

    <template v-else-if="tab === 'location'">
      <div class="picks">
        <button v-for="(p, i) in places" :key="p.name" type="button" :class="{ on: placeIdx === i }" @click="placeIdx = i">
          {{ p.name }}{{ pt(p.x, p.y) }}
        </button>
      </div>
      <div class="sliders">
        <label><span>路线行走进度 = {{ routeShown.toFixed(2) }}</span><input v-model.number="routeT" type="range" min="0" max="1" step="0.01" /></label>
      </div>
      <div class="readout">
        <span>{{ place.name }}：{{ place.x >= 0 ? '东 ' + place.x * 100 : '西 ' + -place.x * 100 }} m，{{ place.y >= 0 ? '北 ' + place.y * 100 : '南 ' + -place.y * 100 }} m</span>
        <span>到原点路线长 = {{ routeLen }} 个单位（{{ routeLen * 100 }} m）</span>
      </div>
      <p class="note">建立坐标系先选原点、定正方向和单位长度；横坐标管东西、纵坐标管南北，实际距离 = 坐标绝对值 × 单位长度。</p>
    </template>

    <template v-else-if="tab === 'translate'">
      <div class="sliders">
        <label><span>向右平移 dx = {{ dx }}</span><input v-model.number="dx" type="range" min="-4" max="4" step="1" /></label>
        <label><span>向上平移 dy = {{ dy }}</span><input v-model.number="dy" type="range" min="-3" max="3" step="1" /></label>
        <label><span>平移进度 t = {{ transShown.toFixed(2) }}</span><input v-model.number="transT" type="range" min="0" max="1" step="0.01" /></label>
      </div>
      <div class="readout">
        <span v-for="(p, i) in tri2" :key="i">{{ ['A', 'B', 'C'][i] }}{{ pt(p.x, p.y) }} → {{ ["A′", "B′", "C′"][i] }}{{ pt(tri2Moved[i].x, tri2Moved[i].y) }}</span>
      </div>
      <p class="note">右加左减横坐标，上加下减纵坐标；图形平移时各顶点按同一规律变化，形状和大小不变。</p>
    </template>

    <template v-else>
      <div class="picks">
        <button type="button" :class="{ on: topicMode === 'area' }" @click="topicMode = 'area'">面积与等面积点</button>
        <button type="button" :class="{ on: topicMode === 'pattern' }" @click="topicMode = 'pattern'">坐标规律</button>
      </div>
      <template v-if="topicMode === 'area'">
        <div class="sliders">
          <label><span>点 C 横坐标 = {{ tc }}</span><input v-model.number="tc" type="range" min="-2" max="5" step="1" /></label>
          <label><span>点 C 纵坐标 = {{ tcy }}</span><input v-model.number="tcy" type="range" min="1" max="4" step="1" /></label>
        </div>
        <div class="readout">
          <span>AB = 5</span>
          <span>高 = {{ tcy }}</span>
          <span>S△ABC = {{ fmt(areaVal) }}</span>
          <span>y 轴上的等面积点 D(0, ±{{ fmt(dOnY) }})</span>
        </div>
        <p class="note">已知面积求点坐标时，高是一个距离，要用绝对值，因此常有两解；本题中 D 可能在 y 轴正半轴或负半轴。</p>
      </template>
      <template v-else>
        <div class="sliders">
          <label><span>序号 n = {{ patternShown }}</span><input v-model.number="patternN" type="range" min="1" max="12" step="1" /></label>
        </div>
        <div class="readout">
          <span>A₁(1, 1)</span>
          <span>A₂(2, 0)</span>
          <span>A₃(3, 1)</span>
          <span>A₄(4, 0)</span>
          <span>当前 A{{ patternShown }}{{ pt(patternPt.x, patternPt.y) }}</span>
        </div>
        <p class="note">横坐标等于序号 n；纵坐标按 1, 0, 1, 0, … 循环，奇数序号为 1，偶数序号为 0。</p>
      </template>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
