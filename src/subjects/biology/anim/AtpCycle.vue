<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const phase = ref<'atp' | 'adp'>('atp')
const playing = ref(false)
const cycleCount = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
const INTERVAL_MS = 1700
let raf = 0
let last = 0
let acc = 0

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function stepPhase() {
  phase.value = phase.value === 'atp' ? 'adp' : 'atp'
  cycleCount.value += 1
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= INTERVAL_MS) {
    acc -= INTERVAL_MS
    stepPhase()
  }
  raf = requestAnimationFrame(tick)
}

const uses = [
  { name: '主动运输', icon: '🚪' },
  { name: '肌肉收缩', icon: '💪' },
  { name: '生物大分子合成', icon: '🧬' },
  { name: '神经冲动传导', icon: '⚡' },
  { name: '细胞分裂', icon: '🧫' }
]

const sources = [
  { name: '呼吸作用', desc: '细胞质基质、线粒体', icon: '🫁' },
  { name: '光合作用', desc: '叶绿体（绿色植物）', icon: '🌿' }
]

function toggle() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function step() {
  stepPhase()
}
function reset() {
  playing.value = false
  stopRaf()
  acc = 0
  phase.value = 'atp'
  cycleCount.value = 0
}

onBeforeUnmount(reset)

const isAtp = computed(() => phase.value === 'atp')
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">ATP 与 ADP 的相互转化</span>
      <span class="sub">播放或单步切换，观察能量的释放与储存</span>
    </div>

    <div class="stage">
      <!-- 左侧：ATP/ADP 结构式 -->
      <div class="box molecule">
        <div class="m-title">{{ isAtp ? 'ATP（腺苷三磷酸）' : 'ADP（腺苷二磷酸）' }}</div>
        <div class="formula">
          <span class="adenosine">A</span>
          <template v-if="isAtp">
            <span class="bond high">～</span><span class="p">P</span>
            <span class="bond high">～</span><span class="p">P</span>
            <span class="bond">—</span><span class="p">P</span>
          </template>
          <template v-else>
            <span class="bond high">～</span><span class="p">P</span>
            <span class="bond">—</span><span class="p">P</span>
          </template>
        </div>
        <div class="legend-line">
          <span><b>A</b> 腺苷（腺嘌呤 + 核糖）</span>
          <span><b>P</b> 磷酸基团</span>
          <span><b>～</b> 特殊的化学键（易断裂）</span>
        </div>
        <div v-if="!isAtp" class="pi">脱离的 Pi（磷酸）+ 能量</div>
      </div>

      <!-- 右侧：转化示意 -->
      <div class="cycle">
        <svg viewBox="0 0 330 240" role="img" aria-label="ATP与ADP转化示意">
          <defs>
            <marker id="bio-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" fill="#fbbf24" />
            </marker>
            <marker id="bio-arrow-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" fill="#38bdf8" />
            </marker>
          </defs>

          <ellipse cx="165" cy="70" rx="86" ry="34" :fill="isAtp ? '#1d4ed8' : '#1e293b'" :stroke="isAtp ? '#93c5fd' : '#475569'" stroke-width="2.5" />
          <text x="165" y="66" text-anchor="middle" font-size="15" font-weight="700" :fill="isAtp ? '#ffffff' : '#94a3b8'">ATP</text>
          <text x="165" y="84" text-anchor="middle" font-size="10" :fill="isAtp ? '#bfdbfe' : '#64748b'">腺苷三磷酸</text>

          <ellipse cx="165" cy="180" rx="86" ry="34" :fill="!isAtp ? '#0e7490' : '#1e293b'" :stroke="!isAtp ? '#67e8f9' : '#475569'" stroke-width="2.5" />
          <text x="165" y="176" text-anchor="middle" font-size="15" font-weight="700" :fill="!isAtp ? '#ffffff' : '#94a3b8'">ADP + Pi</text>
          <text x="165" y="194" text-anchor="middle" font-size="10" :fill="!isAtp ? '#a5f3fc' : '#64748b'">腺苷二磷酸 + 磷酸</text>

          <!-- 水解箭头（右） -->
          <path d="M258 80 C 310 100, 310 150, 258 168" fill="none" stroke="#fbbf24" stroke-width="3" marker-end="url(#bio-arrow)" :opacity="isAtp ? 1 : 0.35" />
          <text x="300" y="112" text-anchor="middle" font-size="10" fill="#fde68a" :opacity="isAtp ? 1 : 0.5">水解</text>
          <text x="300" y="128" text-anchor="middle" font-size="10" fill="#fde68a" :opacity="isAtp ? 1 : 0.5">释放能量</text>

          <!-- 合成箭头（左） -->
          <path d="M72 160 C 20 140, 20 100, 72 82" fill="none" stroke="#38bdf8" stroke-width="3" marker-end="url(#bio-arrow-blue)" :opacity="!isAtp ? 1 : 0.35" />
          <text x="30" y="112" text-anchor="middle" font-size="10" fill="#7dd3fc" :opacity="!isAtp ? 1 : 0.5">合成</text>
          <text x="30" y="128" text-anchor="middle" font-size="10" fill="#7dd3fc" :opacity="!isAtp ? 1 : 0.5">储存能量</text>
        </svg>
      </div>
    </div>

    <!-- 能量来源与去路 -->
    <div v-if="isAtp" class="flow-panel">
      <div class="flow-title">ATP 水解释放的能量用于各项生命活动：</div>
      <div class="chips">
        <span v-for="u in uses" :key="u.name">{{ u.icon }} {{ u.name }}</span>
      </div>
    </div>
    <div v-else class="flow-panel">
      <div class="flow-title">合成 ATP 的能量来源：</div>
      <div class="source-grid">
        <div v-for="s in sources" :key="s.name" class="box source">
          <b>{{ s.icon }} {{ s.name }}</b>
          <small>{{ s.desc }}</small>
        </div>
      </div>
    </div>

    <div class="controls">
      <button class="btn" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 自动播放' }}</button>
      <button class="chip" @click="step">单步切换</button>
      <button class="chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="hint">已完成 {{ cycleCount }} 次转化</span>
    </div>

    <div class="notes">
      <p><b>反应式：</b>ATP ⇌ ADP + Pi + 能量（水解时释放能量，合成时消耗能量）。</p>
      <p><b>动态平衡：</b>细胞中 ATP 含量很少，但 ATP 与 ADP 相互转化的速度很快，含量处于动态平衡中。</p>
      <p><b>注意：</b>ATP 与 ADP 的转化不属于可逆反应——所需的酶、场所和能量来源都不同。</p>
    </div>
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
  margin-bottom: 10px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
}
.molecule {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}
.m-title {
  font-size: 14px;
  font-weight: 700;
  color: #fbbf24;
}
.formula {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-wrap: wrap;
  padding: 12px 6px;
  background: #0b1220;
  border-radius: 12px;
}
.adenosine {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #7c3aed;
  color: #fff;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
}
.p {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #0e7490;
  color: #fff;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
}
.bond {
  color: #94a3b8;
  font-weight: 700;
}
.bond.high {
  color: #fbbf24;
  font-size: 18px;
}
.legend-line {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  font-size: 11px;
  color: #94a3b8;
}
.legend-line b {
  color: #93c5fd;
}
.pi {
  font-size: 12px;
  color: #86efac;
  text-align: center;
}
.cycle svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.flow-panel {
  margin-top: 10px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 10px 12px;
}
.flow-title {
  font-size: 12.5px;
  color: #fbbf24;
  margin-bottom: 8px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.chips span {
  font-size: 11.5px;
  color: #bbf7d0;
  background: #052e16;
  border: 1px solid #166534;
  border-radius: 999px;
  padding: 4px 10px;
}
.source-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.source {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.source b {
  color: #7dd3fc;
  font-size: 13px;
}
.source small {
  color: #94a3b8;
  font-size: 11px;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}
.hint {
  font-size: 11.5px;
  color: #94a3b8;
}
.btn {
  border: 0;
  border-radius: 9px;
  padding: 7px 14px;
  font-size: 12.5px;
  font-weight: 700;
  background: #3b82f6;
  color: #fff;
  cursor: pointer;
}
.notes {
  margin-top: 10px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 10px 12px;
}
.notes p {
  margin: 4px 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.7;
}
.notes b {
  color: #93c5fd;
}
@media (max-width: 720px) {
  .stage,
  .source-grid {
    grid-template-columns: 1fr;
  }
}
</style>
