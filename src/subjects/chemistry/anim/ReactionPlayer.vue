<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'
import type { Reaction, Species } from '../types'

const props = defineProps<{ reaction: Reaction }>()

const W = 640
const H = 320
const DURATION = 1500

interface ElectronDef {
  id: string
  d: string
  delay: number
}

/** 根据两个粒子自动生成一条电子转移曲线 */
function makePath(a: Species, b: Species, i: number, count: number): string {
  const ra = a.r ?? 46
  const rb = b.r ?? 46
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const sx = a.x + ux * (ra + 10)
  const sy = a.y + uy * (ra + 10)
  const ex = b.x - ux * (rb + 10)
  const ey = b.y - uy * (rb + 10)
  const mx = (sx + ex) / 2
  const my = (sy + ey) / 2
  const nx = -uy
  const ny = ux
  const off = (i - (count - 1) / 2) * 34
  const cx = mx + nx * off * 1.5
  const cy = my + ny * off * 1.5
  return `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`
}

const electronDefs = computed<ElectronDef[]>(() => {
  const list: ElectronDef[] = []
  props.reaction.transfers.forEach((tr, ti) => {
    const a = props.reaction.species.find((s) => s.id === tr.from)
    const b = props.reaction.species.find((s) => s.id === tr.to)
    if (!a || !b) return
    for (let i = 0; i < tr.count; i++) {
      list.push({
        id: `${tr.from}-${tr.to}-${ti}-${i}`,
        d: makePath(a, b, i, tr.count),
        delay: ti * 160 + i * 130
      })
    }
  })
  return list
})

const pathEls: SVGPathElement[] = []
const dotEls: SVGCircleElement[] = []
const setPath = (el: unknown, i: number) => {
  if (el) pathEls[i] = el as SVGPathElement
}
const setDot = (el: unknown, i: number) => {
  if (el) dotEls[i] = el as SVGCircleElement
}

const playing = ref(false)
const done = ref(false)
const showMolecular = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
let runId = 0
let raf = 0
let last = 0
let elapsed = 0

const displayedEquation = computed(() =>
  showMolecular.value && props.reaction.molecularEquation
    ? props.reaction.molecularEquation
    : props.reaction.equation
)

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function pathLength(p: SVGPathElement): number {
  return typeof p.getTotalLength === 'function' ? p.getTotalLength() : 100
}

function pathPoint(p: SVGPathElement, at: number) {
  if (typeof p.getPointAtLength === 'function') return p.getPointAtLength(at)
  return { x: 0, y: 0 } as DOMPoint
}

function resetDots() {
  electronDefs.value.forEach((_, i) => {
    const p = pathEls[i]
    const d = dotEls[i]
    if (!p || !d) return
    const pt = pathPoint(p, 0)
    d.setAttribute('cx', String(pt.x))
    d.setAttribute('cy', String(pt.y))
    d.style.opacity = '1'
  })
}

function reset() {
  runId++
  stopRaf()
  playing.value = false
  done.value = false
  elapsed = 0
  nextTick(resetDots)
}

function play() {
  if (playing.value) return
  if (done.value) reset()
  const my = ++runId
  if (elapsed === 0) resetDots()
  playing.value = true
  last = 0

  const step = (now: number) => {
    if (my !== runId || !playing.value) return
    if (!last) last = now
    const dt = Math.min(100, now - last)
    last = now
    elapsed += scalePlaybackDelta(dt, playbackSpeed.value)
    let allDone = true
    electronDefs.value.forEach((e, i) => {
      const p = pathEls[i]
      const d = dotEls[i]
      if (!p || !d) return
      const L = pathLength(p)
      let t = (elapsed - e.delay) / DURATION
      if (t < 0) {
        t = 0
        d.style.opacity = '0'
        allDone = false
      } else if (t >= 1) {
        t = 1
        d.style.opacity = '1'
      } else {
        d.style.opacity = '1'
        allDone = false
      }
      const k = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      const pt = pathPoint(p, k * L)
      d.setAttribute('cx', String(pt.x))
      d.setAttribute('cy', String(pt.y))
    })
    if (!allDone) {
      raf = requestAnimationFrame(step)
    } else {
      stopRaf()
      done.value = true
      playing.value = false
    }
  }
  raf = requestAnimationFrame(step)
}

function pause() {
  playing.value = false
  stopRaf()
}

function toggle() {
  if (playing.value) pause()
  else play()
}

onMounted(() => {
  nextTick(resetDots)
})

watch(
  () => props.reaction,
  () => reset()
)

onBeforeUnmount(() => {
  runId++
  stopRaf()
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">{{ reaction.title }}</span>
      <span class="eq-inline">{{ displayedEquation }}</span>
    </div>

    <svg :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="reaction.title">
      <!-- 电子轨迹提示 -->
      <path
        v-for="e in electronDefs"
        :key="'guide-' + e.id"
        :d="e.d"
        fill="none"
        stroke="#334155"
        stroke-width="2"
        stroke-dasharray="4 6"
      />
      <!-- 取点用路径（不可见） -->
      <path
        v-for="(e, i) in electronDefs"
        :key="'p-' + e.id"
        :ref="(el) => setPath(el, i)"
        :d="e.d"
        fill="none"
        stroke="none"
      />

      <!-- 反应粒子 -->
      <g v-for="s in reaction.species" :key="s.id">
        <circle
          :cx="s.x"
          :cy="s.y"
          :r="s.r ?? 46"
          :fill="done ? s.colorAfter : s.color"
          stroke="#e2e8f0"
          stroke-width="3"
          style="transition: fill 0.5s ease"
        />
        <text
          :x="s.x"
          :y="s.y"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="19"
          font-weight="700"
          fill="#0f172a"
        >
          {{ done ? s.labelAfter : s.label }}
        </text>
      </g>

      <!-- 电子 -->
      <circle
        v-for="(e, i) in electronDefs"
        :key="'dot-' + e.id"
        :ref="(el) => setDot(el, i)"
        r="7"
        fill="#fbbf24"
        stroke="#f59e0b"
        stroke-width="2"
      />

      <!-- 标注 -->
      <text x="160" y="244" text-anchor="middle" font-size="13" fill="#86efac">
        失去电子（被氧化）
      </text>
      <text x="480" y="244" text-anchor="middle" font-size="13" fill="#fca5a5">
        得到电子（被还原）
      </text>
      <text
        v-if="reaction.species.length >= 2"
        :x="W / 2"
        :y="H - 16"
        text-anchor="middle"
        font-size="12"
        fill="#64748b"
      >
        化合价：{{ reaction.species[0].label }} {{ reaction.species[0].valence }} →
        {{ reaction.species[0].valenceAfter }}　　{{ reaction.species[1].label }}
        {{ reaction.species[1].valence }} → {{ reaction.species[1].valenceAfter }}
      </text>
    </svg>

    <div class="controls">
      <button class="btn" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button class="btn ghost" @click="reset">重置</button>
      <button
        v-if="reaction.molecularEquation"
        class="btn ghost"
        @click="showMolecular = !showMolecular"
      >
        {{ showMolecular ? '显示离子方程式' : '显示普通方程式' }}
      </button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="eq" :class="{ show: done }">
      <div v-if="reaction.oxidation" class="ox">氧化：{{ reaction.oxidation }}</div>
      <div v-if="reaction.reduction" class="red">还原：{{ reaction.reduction }}</div>
      <div class="total">总反应：{{ displayedEquation }}</div>
    </div>

    <p v-if="reaction.note" class="note">{{ reaction.note }}</p>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.eq-inline {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13px;
  color: #7dd3fc;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  padding: 4px;
}
.controls {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.btn {
  appearance: none;
  border: 0;
  border-radius: 10px;
  padding: 9px 18px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  background: #3b82f6;
  color: #fff;
  transition: 0.2s;
}
.btn:hover:not(:disabled) {
  background: #2563eb;
}
.btn:disabled {
  opacity: 0.6;
  cursor: default;
}
.btn.ghost {
  background: #334155;
  color: #cbd5e1;
}
.btn.ghost:hover {
  background: #475569;
}
.eq {
  margin-top: 12px;
  background: #0b1220;
  border: 1px solid #1e3a8a;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.9;
  font-family: Consolas, 'Courier New', monospace;
  opacity: 0;
  transform: translateY(6px);
  transition: 0.35s;
}
.eq.show {
  opacity: 1;
  transform: none;
}
.eq .ox {
  color: #86efac;
}
.eq .red {
  color: #fca5a5;
}
.eq .total {
  color: #7dd3fc;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
