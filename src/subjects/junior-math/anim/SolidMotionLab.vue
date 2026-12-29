<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, useLabLoop } from './useLabLoop'

type Tab = 'motion' | 'net' | 'views'
const ALL_TABS: { value: Tab; label: string }[] = [
  { value: 'motion', label: '点线面体' },
  { value: 'net', label: '立体图形与展开图' },
  { value: 'views', label: '从不同方向看' }
]
const props = defineProps<{ initialTab?: Tab; only?: Tab[]; title?: string }>()
const allowedTabs = computed(() =>
  props.only?.length ? ALL_TABS.filter((t) => props.only!.includes(t.value)) : ALL_TABS
)
const initial =
  props.initialTab && (!props.only?.length || props.only.includes(props.initialTab))
    ? props.initialTab
    : (allowedTabs.value[0]?.value ?? 'motion')
const tab = ref<Tab>(initial)
const displayTitle = computed(() => props.title || '立体图形与点线面体实验室')

const t = ref(0)
const { playing, speed, toggle, reset, stop } = useLabLoop(5400, (p) => {
  t.value = p
})
watch(tab, () => {
  stop()
  t.value = 0
})

const motionT = ref(0.55)
const shownMotionT = computed(() => (playing.value ? pingPong(t.value) : motionT.value))
const netT = ref(0.55)
const shownNetT = computed(() => (playing.value ? pingPong(t.value) : netT.value))

/* ---------- 点线面体 ---------- */
type MotionMode = 'point' | 'line' | 'plane'
const motionMode = ref<MotionMode>('point')
const MOTIONS: { value: MotionMode; label: string }[] = [
  { value: 'point', label: '点动成线' },
  { value: 'line', label: '线动成面' },
  { value: 'plane', label: '面动成体' }
]
const k = computed(() => shownMotionT.value)
const pointX = computed(() => 110 + 410 * k.value)
const lineX = computed(() => 150 + 360 * k.value)
const rotateDeg = computed(() => k.value * 180)
const rectW = computed(() => Math.max(14, 150 * Math.abs(Math.cos((k.value * Math.PI) / 2))))

/* ---------- 展开图 ---------- */
type SolidKey = 'cylinder' | 'cone' | 'cube'
const solid = ref<SolidKey>('cylinder')
const SOLIDS: { value: SolidKey; label: string }[] = [
  { value: 'cylinder', label: '圆柱' },
  { value: 'cone', label: '圆锥' },
  { value: 'cube', label: '正方体' }
]
const nt = computed(() => shownNetT.value)
const cylSideW = computed(() => 110 + 130 * nt.value)
const cylTopY = computed(() => 84 - 40 * nt.value)
const cylBottomY = computed(() => 190 + 40 * nt.value)
const coneAngle = computed(() => 90 + 150 * nt.value)
const coneBaseX = computed(() => 340 + 160 * nt.value)
const cubeCells = computed(() => {
  const netPositions = [
    [1, 1], [2, 1], [3, 1], [4, 1], [2, 0], [2, 2]
  ]
  return netPositions.map(([x, y], i) => {
    const startX = 240 + (i % 2) * 14
    const startY = 105 + Math.floor(i / 2) * 14
    return {
      x: startX + (x * 66 - startX) * nt.value,
      y: startY + (y * 66 - startY) * nt.value
    }
  })
})

/* ---------- 从不同方向看 ---------- */
type ViewKey = 'front' | 'left' | 'top'
const VIEWS: { value: ViewKey; label: string }[] = [
  { value: 'front', label: '主视图（从正面看）' },
  { value: 'left', label: '左视图（从左面看）' },
  { value: 'top', label: '俯视图（从上面看）' }
]
const view = ref<ViewKey>('front')
const shownView = computed<ViewKey>(() => {
  if (!playing.value) return view.value
  return VIEWS[Math.floor(t.value * 3) % 3].value
})
// 由 3 个小正方体组成：底层 (0,0)、(1,0)，第二层 (1,0) 上方
const frontCells = [
  [0, 0], [1, 0], [1, 1]
]
const leftCells = [
  [0, 0], [0, 1]
]
const topCells = [
  [0, 0], [1, 0]
]
const activeCells = computed(() =>
  shownView.value === 'front' ? frontCells : shownView.value === 'left' ? leftCells : topCells
)
const activeSet = computed(() => new Set(activeCells.value.map(([x, y]) => `${x},${y}`)))
const gridW = computed(() => (shownView.value === 'front' ? 2 : shownView.value === 'left' ? 1 : 2))
const gridH = computed(() => (shownView.value === 'top' ? 1 : 2))
</script>

<template>
  <div class="player jm1-lab">
    <div class="head">
      <span class="title">{{ displayTitle }}</span>
      <span class="sub">点动成线、线动成面、面动成体；立体图形展开与三视图</span>
    </div>

    <div v-if="allowedTabs.length > 1" class="tabs">
      <button v-for="tb in allowedTabs" :key="tb.value" type="button" :class="{ on: tab === tb.value }" @click="tab = tb.value">
        {{ tb.label }}
      </button>
    </div>

    <!-- 点线面体 -->
    <template v-if="tab === 'motion'">
      <div class="picks">
        <button v-for="m in MOTIONS" :key="m.value" type="button" :class="{ on: motionMode === m.value }" @click="motionMode = m.value">
          {{ m.label }}
        </button>
      </div>
      <div class="formula">
        {{ motionMode === 'point' ? '点动成线：一个点沿直线运动，留下的轨迹就是一条线' : motionMode === 'line' ? '线动成面：一条线段平移扫过的区域形成一个面' : '面动成体：长方形绕一边旋转一周形成圆柱' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="点动成线、线动成面、面动成体动态演示">
        <template v-if="motionMode === 'point'">
          <line x1="80" y1="170" x2="580" y2="170" class="lab-axis" />
          <line x1="110" y1="170" :x2="pointX" y2="170" class="lab-blue" stroke-width="4" />
          <circle :cx="pointX" cy="170" r="9" class="lab-dot-amber" />
          <circle cx="110" cy="170" r="4" class="lab-dot-blue" />
          <text :x="pointX" y="142" text-anchor="middle" font-size="13" fill="var(--j1-amber)">点运动轨迹 → 线</text>
          <text x="80" y="220" font-size="12" class="lab-muted">点动成线：线是由无数个点组成的，笔尖移动留下笔迹</text>
        </template>

        <template v-else-if="motionMode === 'line'">
          <rect x="150" y="70" :width="Math.max(2, lineX - 150)" height="140" class="lab-area" />
          <line x1="150" y1="70" x2="150" y2="210" class="lab-blue" stroke-width="3" />
          <line :x1="lineX" y1="70" :x2="lineX" y2="210" class="lab-amber" stroke-width="4" />
          <text :x="lineX + 12" y="76" font-size="12" fill="var(--j1-amber)">线段平移</text>
          <text x="80" y="244" font-size="12" class="lab-muted">线动成面：雨刷器左右摆动、长方形平移扫过的区域都是面</text>
        </template>

        <template v-else>
          <ellipse cx="230" cy="92" rx="92" ry="26" class="lab-panel" stroke="var(--j1-amber)" stroke-width="2" />
          <ellipse cx="230" cy="206" rx="92" ry="26" class="lab-panel" stroke="var(--j1-amber)" stroke-width="2" />
          <rect :x="230 - rectW / 2" y="92" :width="rectW" height="114" class="lab-area-amber" stroke="var(--j1-amber)" stroke-width="2.5" />
          <line :x1="230 - rectW / 2" y1="92" :x2="230 - rectW / 2" y2="206" class="lab-amber" stroke-width="4" />
          <text x="380" y="86" font-size="13" fill="var(--j1-amber)">旋转角 = {{ Math.round(rotateDeg) }}°</text>
          <text x="380" y="122" font-size="12">长方形绕一边旋转一周</text>
          <text x="380" y="154" font-size="12" fill="var(--j1-green)">形成的几何体是圆柱</text>
          <text x="80" y="256" font-size="12" class="lab-muted">面动成体：长方形绕边旋转成圆柱，直角三角形绕直角边旋转成圆锥</text>
        </template>
      </svg>
      <div class="sliders">
        <label><span>运动进度 = {{ shownMotionT.toFixed(2) }}</span><input v-model.number="motionT" type="range" min="0" max="1" step="0.01" /></label>
      </div>
      <p class="note">点动成线、线动成面、面动成体；体由面围成，面与面相交成线，线与线相交成点。</p>
    </template>

    <!-- 立体图形与展开图 -->
    <template v-else-if="tab === 'net'">
      <div class="picks">
        <button v-for="s in SOLIDS" :key="s.value" type="button" :class="{ on: solid === s.value }" @click="solid = s.value">
          {{ s.label }}
        </button>
      </div>
      <div class="formula">
        {{ solid === 'cylinder' ? '圆柱：侧面展开图是长方形，两个底面是圆，S表 = 2πr² + 2πrh' : solid === 'cone' ? '圆锥：侧面展开图是扇形，底面是圆' : '正方体：展开图有 11 种，相对面在展开图中隔一个正方形' }}
      </div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="立体图形展开图动态演示">
        <template v-if="solid === 'cylinder'">
          <rect :x="220 - cylSideW / 2" y="86" :width="cylSideW" height="118" class="lab-area" stroke="var(--j1-blue)" stroke-width="2.5" />
          <ellipse cx="220" :cy="cylTopY" rx="58" ry="20" class="lab-panel" stroke="var(--j1-amber)" stroke-width="2.5" />
          <ellipse cx="220" :cy="cylBottomY" rx="58" ry="20" class="lab-panel" stroke="var(--j1-amber)" stroke-width="2.5" />
          <line x1="220" y1="86" x2="220" y2="204" class="lab-amber lab-dash" />
          <text :x="220" y="226" text-anchor="middle" font-size="12" class="lab-muted">底面周长 = 展开长方形的长</text>
          <text x="410" y="110" font-size="13" fill="var(--j1-blue)">圆柱</text>
          <text x="410" y="142" font-size="12">侧面沿高展开 → 长方形</text>
          <text x="410" y="174" font-size="12" class="lab-muted">长方形的长 = 底面圆的周长 2πr</text>
          <text x="410" y="206" font-size="12" class="lab-muted">长方形的宽 = 圆柱的高 h</text>
        </template>

        <template v-else-if="solid === 'cone'">
          <path
            :d="`M 240 132 L ${240 + 150 * Math.cos((-coneAngle * Math.PI) / 360 - Math.PI / 2)} ${132 + 150 * Math.sin((-coneAngle * Math.PI) / 360 - Math.PI / 2)} A 150 150 0 0 1 ${240 + 150 * Math.cos((coneAngle * Math.PI) / 360 - Math.PI / 2)} ${132 + 150 * Math.sin((coneAngle * Math.PI) / 360 - Math.PI / 2)} Z`"
            class="lab-area-amber"
            stroke="var(--j1-amber)"
            stroke-width="2.5"
          />
          <circle :cx="coneBaseX" cy="204" r="46" class="lab-panel" stroke="var(--j1-blue)" stroke-width="2.5" />
          <text x="240" y="48" text-anchor="middle" font-size="13" fill="var(--j1-amber)">侧面展开图是扇形</text>
          <text x="400" y="86" font-size="12" class="lab-muted">扇形的弧长 = 底面圆的周长</text>
          <text x="400" y="118" font-size="12" class="lab-muted">扇形的半径 = 圆锥的母线 l</text>
          <text x="400" y="150" font-size="12" class="lab-muted">底面展开是一个圆</text>
        </template>

        <template v-else>
          <g v-for="(c, i) in cubeCells" :key="'cc' + i">
            <rect :x="c.x" :y="c.y" width="60" height="60" rx="3" class="lab-area" stroke="var(--j1-blue)" stroke-width="2.2" />
          </g>
          <text x="80" y="52" font-size="13" fill="var(--j1-blue)">正方体展开图（动态合拢 / 展开）</text>
          <text x="80" y="250" font-size="12" class="lab-muted">隔一相对：相隔一个正方形的两个面是相对面；相邻面不相对</text>
        </template>
      </svg>
      <div class="sliders">
        <label><span>展开进度 = {{ shownNetT.toFixed(2) }}</span><input v-model.number="netT" type="range" min="0" max="1" step="0.01" /></label>
      </div>
      <p class="note">立体图形由平面图形围成；从不同方向看立体图形，往往得到不同的平面图形，展开图帮助我们把立体问题转化为平面问题。</p>
    </template>

    <!-- 三视图 -->
    <template v-else>
      <div class="picks">
        <button v-for="v in VIEWS" :key="v.value" type="button" :class="{ on: shownView === v.value }" @click="view = v.value">
          {{ v.label }}
        </button>
      </div>
      <div class="formula">当前视图：{{ VIEWS.find((v) => v.value === shownView)?.label }}（由 3 个小正方体摆成，底层 2 个、上层 1 个）</div>
      <svg class="lab-svg" viewBox="0 0 640 280" role="img" aria-label="从不同方向看立体图形动态演示">
        <g transform="translate(60, 56)">
          <rect x="0" y="112" width="70" height="70" rx="4" class="lab-panel" stroke="var(--j1-blue)" stroke-width="2" />
          <rect x="72" y="112" width="70" height="70" rx="4" class="lab-panel" stroke="var(--j1-blue)" stroke-width="2" />
          <rect x="72" y="40" width="70" height="70" rx="4" class="lab-panel" stroke="var(--j1-amber)" stroke-width="2" />
          <text x="72" y="212" text-anchor="middle" font-size="12" class="lab-muted">立体图形（3 个小正方体）</text>
        </g>
        <g :transform="`translate(${330 + (gridW - 1) * 36}, 56)`">
          <text x="35" y="16" text-anchor="middle" font-size="12" fill="var(--j1-amber)">{{ shownView === 'front' ? '主视图' : shownView === 'left' ? '左视图' : '俯视图' }}</text>
          <g v-for="x in gridW" :key="'gx' + x">
            <g v-for="y in gridH" :key="'gy' + x + '-' + y">
              <rect
                :x="(x - 1) * 62"
                :y="(y - 1) * 62"
                width="60"
                height="60"
                rx="3"
                :class="activeSet.has(`${x - 1},${gridH - y}`) ? 'lab-area-amber' : 'lab-panel'"
                :stroke="activeSet.has(`${x - 1},${gridH - y}`) ? 'var(--j1-amber)' : 'var(--j1-border)'"
                stroke-width="2"
              />
            </g>
          </g>
          <circle :cx="gridW * 31" :cy="gridH * 31 + 10" :r="6 + 4 * Math.abs(Math.sin(t * Math.PI * 2))" fill="none" stroke="var(--j1-green)" stroke-width="2" opacity="0.6" />
        </g>
        <text x="330" y="252" font-size="12" class="lab-muted">从正面看得到主视图，从左面看得到左视图，从上面看得到俯视图</text>
      </svg>
      <div class="readout">
        <span>主视图：2 列，左列 1 个、右列 2 个</span>
        <span>左视图：1 列 2 个</span>
        <span>俯视图：1 行 2 个</span>
      </div>
      <p class="note">从不同方向看同一个立体图形，看到的平面图形可能不同；画三视图时要注意小正方形的个数和位置。</p>
    </template>

    <div class="picks">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>
  </div>
</template>
