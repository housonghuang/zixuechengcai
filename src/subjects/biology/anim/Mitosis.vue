<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type StageKey = 'interphase' | 'prophase' | 'metaphase' | 'anaphase' | 'telophase'

const stages: { key: StageKey; name: string; short: string }[] = [
  { key: 'interphase', name: '分裂间期', short: '间期' },
  { key: 'prophase', name: '前期', short: '前期' },
  { key: 'metaphase', name: '中期', short: '中期' },
  { key: 'anaphase', name: '后期', short: '后期' },
  { key: 'telophase', name: '末期', short: '末期' }
]

const stage = ref<StageKey>('interphase')
const cellType = ref<'plant' | 'animal'>('plant')
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const INTERVAL_MS = 1800
let raf = 0
let last = 0
let acc = 0

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= INTERVAL_MS) {
    acc -= INTERVAL_MS
    next()
  }
  raf = requestAnimationFrame(tick)
}

const stageInfo: Record<
  StageKey,
  { feature: string; chromosome: string; dna: string; chromatid: string; tip: string }
> = {
  interphase: {
    feature: '完成 DNA 分子的复制和有关蛋白质的合成，细胞有适度的生长；染色体呈细长丝状的染色质。',
    chromosome: '2N',
    dna: '4N',
    chromatid: '4N',
    tip: '间期占细胞周期的绝大部分时间；DNA 复制后染色体数目不变，每条染色体含两条姐妹染色单体。'
  },
  prophase: {
    feature: '核膜、核仁逐渐消失；染色质螺旋化缩短变粗成为染色体；从细胞两极发出纺锤丝形成纺锤体。',
    chromosome: '2N',
    dna: '4N',
    chromatid: '4N',
    tip: '口诀“膜仁消失现两体”：核膜核仁消失，出现染色体和纺锤体。'
  },
  metaphase: {
    feature: '每条染色体的着丝粒排列在细胞中央的赤道板上；染色体形态稳定、数目清晰，是观察染色体的最佳时期。',
    chromosome: '2N',
    dna: '4N',
    chromatid: '4N',
    tip: '赤道板是虚拟平面，不是真实结构；观察染色体形态和数目选中期。'
  },
  anaphase: {
    feature: '着丝粒分裂，姐妹染色单体分开成为两条子染色体，在纺锤丝牵引下移向细胞两极；染色体数目暂时加倍。',
    chromosome: '4N',
    dna: '4N',
    chromatid: '0',
    tip: '着丝粒分裂发生在后期，此时染色单体消失，染色体数目暂时加倍。'
  },
  telophase: {
    feature: '染色体解螺旋成染色质，纺锤体消失，核膜、核仁重新出现；赤道板位置出现细胞板（植物）或细胞膜向内凹陷（动物）。',
    chromosome: '2N',
    dna: '2N',
    chromatid: '0',
    tip: '末期每个子细胞中染色体数、DNA 数都恢复到与亲代细胞相同。'
  }
}

const current = computed(() => stageInfo[stage.value])
const index = computed(() => stages.findIndex((s) => s.key === stage.value))

function setStage(k: StageKey) {
  stage.value = k
}
function next() {
  stage.value = stages[(index.value + 1) % stages.length].key
}
function prev() {
  stage.value = stages[(index.value - 1 + stages.length) % stages.length].key
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function reset() {
  playing.value = false
  stopRaf()
  acc = 0
  stage.value = 'interphase'
}

onBeforeUnmount(reset)

// 以 2N = 4 条染色体为例绘制
const chromatinPaths = [
  'M90 88 q26 -18 54 0 q26 18 52 0',
  'M96 126 q28 -16 56 0 q28 16 54 0',
  'M94 164 q26 -16 52 0 q26 16 54 0',
  'M102 200 q24 -14 50 0 q24 14 48 0'
]
const prophaseChromosomes = [
  { x: 124, y: 100, rot: -18 },
  { x: 226, y: 96, rot: 24 },
  { x: 146, y: 186, rot: 12 },
  { x: 244, y: 180, rot: -26 }
]
const metaphaseChromosomes = [
  { x: 150, y: 160, rot: -8 },
  { x: 198, y: 146, rot: 14 },
  { x: 238, y: 172, rot: -18 },
  { x: 278, y: 150, rot: 20 }
]
const anaphaseChromosomes = [
  { x: 132, y: 118, rot: -34 },
  { x: 118, y: 150, rot: -14 },
  { x: 142, y: 196, rot: 26 },
  { x: 160, y: 224, rot: 42 },
  { x: 312, y: 118, rot: 34 },
  { x: 326, y: 150, rot: 14 },
  { x: 302, y: 196, rot: -26 },
  { x: 284, y: 224, rot: -42 }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">有丝分裂各时期</span>
      <span class="sub">切换时期，观察染色体行为与数量变化（以 2N = 4 为例）</span>
    </div>

    <div class="picks">
      <button v-for="s in stages" :key="s.key" :class="{ on: stage === s.key }" @click="setStage(s.key)">
        {{ s.short }}
      </button>
      <span class="cell-toggle">
        <button :class="{ on: cellType === 'plant' }" @click="cellType = 'plant'">植物细胞</button>
        <button :class="{ on: cellType === 'animal' }" @click="cellType = 'animal'">动物细胞</button>
      </span>
    </div>

    <div class="stage-wrap">
      <svg viewBox="0 0 420 300" role="img" aria-label="有丝分裂时期示意图">
        <!-- 细胞轮廓 -->
        <template v-if="cellType === 'plant'">
          <rect x="26" y="34" width="368" height="232" rx="22" fill="#0b1220" stroke="#84cc16" stroke-width="5" />
          <rect x="40" y="48" width="340" height="204" rx="18" fill="#0e1726" stroke="#4ade80" stroke-width="2" />
          <text x="210" y="286" text-anchor="middle" font-size="11" fill="#a3e635">植物细胞：细胞壁（纤维素和果胶）</text>
        </template>
        <template v-else>
          <ellipse cx="210" cy="150" rx="184" ry="118" fill="#0b1220" stroke="#f472b6" stroke-width="4" />
          <ellipse cx="210" cy="150" rx="168" ry="102" fill="#0e1726" stroke="#f9a8d4" stroke-width="1.5" />
          <text x="210" y="286" text-anchor="middle" font-size="11" fill="#f9a8d4">动物细胞：无细胞壁，有中心体</text>
        </template>

        <!-- 间期 / 末期：细胞核 + 染色质 -->
        <template v-if="stage === 'interphase' || stage === 'telophase'">
          <template v-if="stage === 'telophase'">
            <rect x="42" y="56" width="146" height="188" rx="16" fill="none" />
            <circle cx="118" cy="150" r="58" fill="#1e1b4b" stroke="#818cf8" stroke-width="2" opacity="0.7" />
            <circle cx="302" cy="150" r="58" fill="#1e1b4b" stroke="#818cf8" stroke-width="2" opacity="0.7" />
            <circle cx="118" cy="150" r="58" fill="none" stroke="#818cf8" stroke-width="2" />
            <circle cx="302" cy="150" r="58" fill="none" stroke="#818cf8" stroke-width="2" />

            <!-- 细胞板 / 缢裂 -->
            <template v-if="cellType === 'plant'">
              <line x1="210" y1="56" x2="210" y2="246" stroke="#fbbf24" stroke-width="5" stroke-dasharray="10 6" />
              <text x="210" y="42" text-anchor="middle" font-size="10" fill="#fbbf24">细胞板 → 细胞壁</text>
            </template>
            <template v-else>
              <path d="M210 44 q-16 34 0 66" fill="none" stroke="#fbbf24" stroke-width="4" />
              <path d="M210 156 q16 34 0 62" fill="none" stroke="#fbbf24" stroke-width="4" />
              <text x="210" y="34" text-anchor="middle" font-size="10" fill="#fbbf24">细胞膜向内凹陷</text>
            </template>

            <!-- 两个子核染色质 -->
            <g v-for="side in [0, 1]" :key="side" :transform="`translate(${side === 0 ? -68 : 118}, ${side === 0 ? 14 : 14}) scale(0.56)`">
              <path v-for="(d, i) in chromatinPaths" :key="i" :d="d" fill="none" stroke="#c084fc" stroke-width="4" stroke-linecap="round" />
            </g>
          </template>

          <template v-else>
            <circle cx="210" cy="150" r="92" fill="#1e1b4b" stroke="#818cf8" stroke-width="2.5" />
            <circle cx="258" cy="116" r="22" fill="#7c2d12" stroke="#fb923c" stroke-width="2" />
            <text x="258" y="120" text-anchor="middle" font-size="9" fill="#fed7aa">核仁</text>
            <g v-for="(d, i) in chromatinPaths" :key="i">
              <path :d="d" fill="none" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round" />
            </g>
            <text x="210" y="62" text-anchor="middle" font-size="10" fill="#c4b5fd">染色质（细长丝状）</text>
          </template>
        </template>

        <!-- 前期：染色体散乱分布 + 纺锤体 -->
        <template v-else-if="stage === 'prophase'">
          <g v-if="cellType === 'animal'">
            <circle cx="104" cy="74" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
            <circle cx="120" cy="66" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
            <circle cx="316" cy="74" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
            <circle cx="300" cy="66" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
          </g>
          <g stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.7">
            <line x1="104" y1="84" x2="210" y2="150" />
            <line x1="104" y1="84" x2="160" y2="210" />
            <line x1="316" y1="84" x2="210" y2="150" />
            <line x1="316" y1="84" x2="260" y2="210" />
            <line x1="104" y1="84" x2="280" y2="120" />
            <line x1="316" y1="84" x2="130" y2="120" />
          </g>
          <text x="104" y="56" text-anchor="middle" font-size="10" fill="#fbbf24">中心体发出星射线</text>

          <g v-for="(c, i) in prophaseChromosomes" :key="i" :transform="`translate(${c.x} ${c.y}) rotate(${c.rot})`">
            <!-- 染色体：两条姐妹染色单体由着丝粒连接 -->
            <line x1="-14" y1="-24" x2="-4" y2="20" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <line x1="4" y1="-20" x2="14" y2="24" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <circle cx="0" cy="0" r="4" fill="#fef3c7" />
          </g>
          <text x="210" y="58" text-anchor="middle" font-size="10" fill="#f9a8d4">染色体散乱分布 · 核膜核仁逐渐消失</text>
        </template>

        <!-- 中期：着丝粒排列在赤道板 -->
        <template v-else-if="stage === 'metaphase'">
          <g v-if="cellType === 'animal'">
            <circle cx="92" cy="92" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
            <circle cx="108" cy="84" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
            <circle cx="328" cy="92" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
            <circle cx="312" cy="84" r="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5" />
          </g>
          <g stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.6">
            <line x1="108" y1="96" x2="150" y2="160" />
            <line x1="108" y1="96" x2="198" y2="146" />
            <line x1="108" y1="96" x2="238" y2="170" />
            <line x1="108" y1="96" x2="278" y2="150" />
            <line x1="312" y1="96" x2="150" y2="160" />
            <line x1="312" y1="96" x2="198" y2="146" />
            <line x1="312" y1="96" x2="238" y2="170" />
            <line x1="312" y1="96" x2="278" y2="150" />
          </g>
          <line x1="210" y1="50" x2="210" y2="250" stroke="#fbbf24" stroke-width="2" stroke-dasharray="8 6" />
          <text x="210" y="42" text-anchor="middle" font-size="11" fill="#fbbf24">赤道板（虚拟平面）</text>

          <g v-for="(c, i) in metaphaseChromosomes" :key="i" :transform="`translate(${c.x} ${c.y}) rotate(${c.rot})`">
            <line :x1="-16" y1="-18" :x2="-6" y2="26" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <line :x1="6" y1="-26" :x2="16" y2="18" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <circle cx="0" cy="0" r="4" fill="#fef3c7" />
          </g>
          <text x="210" y="266" text-anchor="middle" font-size="10" fill="#f9a8d4">形态稳定、数目清晰，是观察染色体的最佳时期</text>
        </template>

        <!-- 后期：着丝粒分裂，染色单体分开移向两极 -->
        <template v-else>
          <g stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.6">
            <line x1="90" y1="150" x2="160" y2="118" />
            <line x1="90" y1="150" x2="148" y2="150" />
            <line x1="90" y1="150" x2="160" y2="196" />
            <line x1="90" y1="150" x2="172" y2="224" />
            <line x1="330" y1="150" x2="284" y2="118" />
            <line x1="330" y1="150" x2="298" y2="150" />
            <line x1="330" y1="150" x2="284" y2="196" />
            <line x1="330" y1="150" x2="272" y2="224" />
          </g>
          <text x="76" y="166" text-anchor="middle" font-size="10" fill="#fbbf24">移向两极</text>
          <text x="344" y="166" text-anchor="middle" font-size="10" fill="#fbbf24">移向两极</text>
          <g v-for="(c, i) in anaphaseChromosomes" :key="i" :transform="`translate(${c.x} ${c.y}) rotate(${c.rot})`">
            <line x1="0" y1="-18" x2="0" y2="18" stroke="#f472b6" stroke-width="8" stroke-linecap="round" />
            <circle cx="0" cy="0" r="4" fill="#fef3c7" />
          </g>
          <text x="210" y="48" text-anchor="middle" font-size="11" fill="#fbbf24">着丝粒分裂 → 染色体数目暂时加倍（4N）</text>
        </template>
      </svg>

      <div class="info">
        <div class="name-row">
          <b>{{ stages[index].name }}</b>
          <span class="tag">2N = 4</span>
        </div>
        <p class="feature">{{ current.feature }}</p>
        <div class="counts">
          <div class="box count"><small>染色体数</small><b>{{ current.chromosome }}</b></div>
          <div class="box count"><small>DNA 数</small><b>{{ current.dna }}</b></div>
          <div class="box count"><small>染色单体数</small><b>{{ current.chromatid }}</b></div>
        </div>
        <p class="tip">{{ current.tip }}</p>
      </div>
    </div>

    <div class="controls">
      <button class="chip" @click="prev">← 上一时期</button>
      <button class="btn" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 自动演示' }}</button>
      <button class="chip" @click="next">下一时期 →</button>
      <button class="chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="notes">
      <p><b>细胞周期：</b>连续分裂的细胞，从一次分裂完成时开始，到下一次分裂完成时为止；包括分裂间期和分裂期，分裂间期占绝大部分时间。</p>
      <p><b>动植物细胞有丝分裂的区别：</b>前期纺锤体来源不同（动物细胞由中心体发出星射线，植物细胞由细胞两极发出纺锤丝）；末期细胞质分裂方式不同（动物细胞膜内陷缢裂，植物细胞形成细胞板）。</p>
      <p><b>根尖实验步骤：</b>解离 → 漂洗 → 染色 → 制片；视野中处于分裂间期的细胞最多。</p>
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
.picks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
  align-items: center;
}
.cell-toggle {
  display: inline-flex;
  gap: 6px;
  margin-left: auto;
}
.stage-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 12px;
}
svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.info {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.name-row b {
  color: #fbbf24;
  font-size: 15px;
}
.tag {
  font-size: 10.5px;
  color: #7dd3fc;
  background: #0e2a3a;
  border: 1px solid #0e7490;
  border-radius: 999px;
  padding: 2px 9px;
}
.feature {
  margin: 10px 0 0;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.8;
}
.counts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 10px;
}
.count {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}
.count small {
  font-size: 10.5px;
  color: #94a3b8;
}
.count b {
  font-size: 17px;
  color: #7dd3fc;
  font-family: Consolas, monospace;
}
.tip {
  margin: 10px 0 0;
  font-size: 11.5px;
  color: #fde68a;
  line-height: 1.7;
  background: #422006;
  border: 1px solid #92400e;
  border-radius: 9px;
  padding: 8px 10px;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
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
  .stage-wrap {
    grid-template-columns: 1fr;
  }
  .cell-toggle {
    margin-left: 0;
  }
}
</style>
