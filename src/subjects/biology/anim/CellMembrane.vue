<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const tab = ref<'structure' | 'functions' | 'communication'>('structure')
const showLabels = ref(true)
const flowing = ref(false)
const flowPhase = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
let raf = 0
let last = 0

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function tick(now: number) {
  if (!flowing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  flowPhase.value += scalePlaybackDelta(dt / 1000, playbackSpeed.value)
  raf = requestAnimationFrame(tick)
}

function toggleFlow() {
  flowing.value = !flowing.value
  if (flowing.value) {
    last = 0
    raf = requestAnimationFrame(tick)
  } else {
    stopRaf()
    flowPhase.value = 0
  }
}

function setTab(t: 'structure' | 'functions' | 'communication') {
  tab.value = t
  if (t !== 'structure' && flowing.value) toggleFlow()
}

function lipidStyle(i: number) {
  if (!flowing.value) return undefined
  return { transform: `translateX(${Math.sin(flowPhase.value * 2.1 + i * 0.6) * 5}px)` }
}
function proteinStyle(i: number) {
  if (!flowing.value) return undefined
  return { transform: `translateY(${Math.sin(flowPhase.value * 1.8 + i * 0.8) * 3}px)` }
}

onBeforeUnmount(() => {
  stopRaf()
})

const functions = [
  { icon: '🛡️', name: '将细胞与外界环境分隔开', desc: '细胞膜保障了细胞内部环境的相对稳定，使细胞成为一个相对独立的系统。' },
  { icon: '🚪', name: '控制物质进出细胞', desc: '营养物质进入细胞，代谢废物排出细胞；对细胞有害的物质一般不能进入。' },
  { icon: '📡', name: '进行细胞间的信息交流', desc: '通过化学物质、细胞膜直接接触或细胞通道等方式传递信息。' }
]

const comms = [
  { name: '化学物质传递', example: '内分泌细胞分泌激素 → 随血液运输 → 与靶细胞膜上受体结合', tag: '间接交流' },
  { name: '直接接触传递', example: '精子与卵细胞通过细胞膜上的受体相互识别', tag: '接触识别' },
  { name: '细胞通道传递', example: '高等植物细胞之间通过胞间连丝相互连接，交换物质和信息', tag: '胞间连丝' }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞膜的结构与功能</span>
      <span class="sub">流动镶嵌模型 · 结构特点与功能特点</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'structure' }" @click="setTab('structure')">流动镶嵌模型</button>
      <button :class="{ on: tab === 'functions' }" @click="setTab('functions')">三大功能</button>
      <button :class="{ on: tab === 'communication' }" @click="setTab('communication')">信息交流</button>
    </div>

    <template v-if="tab === 'structure'">
      <div class="controls">
        <button class="chip" :class="{ on: showLabels }" @click="showLabels = !showLabels">
          {{ showLabels ? '隐藏标注' : '显示标注' }}
        </button>
        <button class="chip" :class="{ on: flowing }" @click="toggleFlow">
          {{ flowing ? '停止模拟' : '模拟膜流动' }}
        </button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="hint">结构特点：具有一定的流动性</span>
      </div>

      <svg viewBox="0 0 660 270" role="img" aria-label="细胞膜流动镶嵌模型" :class="{ flowing }">
        <!-- 细胞外 -->
        <text x="16" y="26" font-size="12" fill="#94a3b8">细胞外（外表面有糖蛋白）</text>
        <text x="16" y="262" font-size="12" fill="#94a3b8">细胞内</text>

        <!-- 磷脂双分子层 -->
        <g class="lipids">
          <g v-for="i in 11" :key="i" class="lipid" :style="lipidStyle(i)">
            <circle :cx="70 + (i - 1) * 52" cy="86" r="12" fill="#60a5fa" stroke="#bfdbfe" stroke-width="1.5" />
            <line :x1="70 + (i - 1) * 52 - 4" y1="98" :x2="70 + (i - 1) * 52 - 5" y2="124" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" />
            <line :x1="70 + (i - 1) * 52 + 4" y1="98" :x2="70 + (i - 1) * 52 + 5" y2="124" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" />
            <circle :cx="70 + (i - 1) * 52" cy="164" r="12" fill="#60a5fa" stroke="#bfdbfe" stroke-width="1.5" />
            <line :x1="70 + (i - 1) * 52 - 4" y1="152" :x2="70 + (i - 1) * 52 - 5" y2="126" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" />
            <line :x1="70 + (i - 1) * 52 + 4" y1="152" :x2="70 + (i - 1) * 52 + 5" y2="126" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" />
          </g>
        </g>

        <!-- 蛋白质 -->
        <g class="proteins">
          <rect x="196" y="62" width="42" height="126" rx="20" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5" :style="proteinStyle(0)" />
          <rect x="296" y="96" width="58" height="58" rx="18" fill="#34d399" stroke="#a7f3d0" stroke-width="1.5" :style="proteinStyle(1)" />
          <rect x="420" y="112" width="40" height="46" rx="16" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5" :style="proteinStyle(2)" />
          <rect x="516" y="70" width="36" height="110" rx="16" fill="#a78bfa" stroke="#ddd6fe" stroke-width="1.5" :style="proteinStyle(3)" />
          <circle cx="394" cy="166" r="14" fill="#fbbf24" stroke="#fde68a" stroke-width="1.5" :style="proteinStyle(4)" />
        </g>

        <!-- 糖链 / 糖蛋白 -->
        <g class="sugar">
          <line x1="217" y1="62" x2="217" y2="36" stroke="#fbbf24" stroke-width="3" />
          <line x1="217" y1="48" x2="204" y2="36" stroke="#fbbf24" stroke-width="3" />
          <circle cx="217" cy="30" r="7" fill="#fbbf24" />
          <circle cx="200" cy="31" r="6" fill="#fde68a" />
          <circle cx="230" cy="40" r="5" fill="#fde68a" />
        </g>

        <template v-if="showLabels">
          <line x1="217" y1="30" x2="290" y2="22" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="296" y="26" font-size="11" fill="#fbbf24">糖蛋白（糖被）</text>

          <line x1="290" y1="86" x2="352" y2="54" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="356" y="56" font-size="11" fill="#f9a8d4">蛋白质</text>

          <line x1="330" y1="86" x2="392" y2="86" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="396" y="84" font-size="11" fill="#93c5fd">磷脂双分子层</text>
          <text x="396" y="99" font-size="10" fill="#64748b">膜的基本支架</text>

          <line x1="534" y1="180" x2="592" y2="210" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="556" y="226" font-size="11" fill="#c4b5fd">贯穿蛋白</text>

          <line x1="70" y1="86" x2="52" y2="54" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
          <text x="18" y="48" font-size="11" fill="#93c5fd">磷脂分子</text>
        </template>
      </svg>

      <p class="note">
        磷脂双分子层构成膜的基本支架，磷脂分子可以侧向自由移动；大多数蛋白质分子可以运动。糖蛋白主要分布在细胞膜的外表面，与细胞识别、信息交流有关。
      </p>
    </template>

    <template v-else-if="tab === 'functions'">
      <div class="fn-grid">
        <div v-for="f in functions" :key="f.name" class="box fn-card">
          <div class="fn-icon">{{ f.icon }}</div>
          <b>{{ f.name }}</b>
          <p>{{ f.desc }}</p>
        </div>
      </div>
      <div class="compare">
        <div class="box"><b>结构特点：一定流动性</b><p>磷脂分子和大多数蛋白质分子可以运动，使细胞膜具有一定的流动性。</p></div>
        <div class="box"><b>功能特点：选择透过性</b><p>细胞膜能让某些物质通过，而把另一些物质挡在外面，体现了选择透过性。</p></div>
      </div>
      <p class="note">植物细胞壁的主要成分是纤维素和果胶，起支持和保护作用，具有全透性，不能控制物质进出细胞。</p>
    </template>

    <template v-else>
      <div class="comm-grid">
        <div v-for="c in comms" :key="c.name" class="box comm">
          <div class="comm-head">
            <b>{{ c.name }}</b>
            <span class="cat">{{ c.tag }}</span>
          </div>
          <p>{{ c.example }}</p>
        </div>
      </div>
      <p class="note">
        细胞间的信息交流大多与细胞膜的结构和功能有关；受体一般是糖蛋白，化学信号分子与靶细胞膜上的受体结合后，将信息传递给靶细胞。
      </p>
    </template>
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
.controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 8px;
}
.hint {
  font-size: 11.5px;
  color: #94a3b8;
}
svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.lipid,
.proteins rect,
.proteins circle {
  transition: transform 0.08s linear;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
  margin: 10px 0 0;
}
.fn-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.fn-card b {
  color: #93c5fd;
  font-size: 13px;
}
.fn-icon {
  font-size: 22px;
}
.fn-card p {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.7;
}
.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 10px;
}
.compare b {
  color: #fbbf24;
  font-size: 12.5px;
}
.compare p {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.7;
}
.comm-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.comm-head {
  display: flex;
  justify-content: space-between;
  gap: 6px;
  align-items: center;
  flex-wrap: wrap;
}
.comm-head b {
  color: #fbbf24;
  font-size: 13px;
}
.cat {
  font-size: 10px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 1px 7px;
}
.comm p {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.7;
}
@media (max-width: 720px) {
  .fn-grid,
  .compare,
  .comm-grid {
    grid-template-columns: 1fr;
  }
}
</style>
