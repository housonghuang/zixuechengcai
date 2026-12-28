<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'free' | 'facilitated' | 'active' | 'bulk'

const props = defineProps<{ initialMode?: 'passive' | 'active' }>()
const mode = ref<Mode>(props.initialMode === 'active' ? 'active' : 'free')
const playing = ref(true)
const progress = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
let rafId = 0
let last = 0

const modes: { key: Mode; name: string }[] = [
  { key: 'free', name: '自由扩散' },
  { key: 'facilitated', name: '协助扩散' },
  { key: 'active', name: '主动运输' },
  { key: 'bulk', name: '胞吞 / 胞吐' }
]

const info: Record<
  Mode,
  { title: string; direction: string; carrier: string; energy: string; examples: string; note: string }
> = {
  free: {
    title: '自由扩散',
    direction: '高浓度 → 低浓度（顺浓度梯度）',
    carrier: '不需要转运蛋白',
    energy: '不消耗能量',
    examples: 'O₂、CO₂、甘油、乙醇、苯',
    note: '运输速率主要受膜两侧浓度差和温度影响，浓度差越大扩散越快。'
  },
  facilitated: {
    title: '协助扩散',
    direction: '高浓度 → 低浓度（顺浓度梯度）',
    carrier: '需要转运蛋白（通道蛋白或载体蛋白）',
    energy: '不消耗能量',
    examples: '葡萄糖进入红细胞、水分子通过水通道蛋白',
    note: '转运蛋白数量有限，浓度差增大到一定程度后运输速率达到饱和；载体蛋白转运时构象会改变。'
  },
  active: {
    title: '主动运输',
    direction: '低浓度 → 高浓度（逆浓度梯度）',
    carrier: '需要载体蛋白',
    energy: '消耗细胞内化学反应释放的能量（ATP）',
    examples: '轮藻细胞吸收 K⁺、小肠上皮细胞吸收葡萄糖和氨基酸',
    note: '保证活细胞按生命活动需要主动选择吸收营养、排出废物；载体种类和数量、O₂ 浓度、温度都会影响速率。'
  },
  bulk: {
    title: '胞吞与胞吐',
    direction: '大分子或颗粒物质进出细胞',
    carrier: '需要膜上蛋白质参与，依赖膜的流动性',
    energy: '消耗能量',
    examples: '白细胞吞噬病菌（胞吞）；消化酶、抗体分泌（胞吐）',
    note: '胞吞、胞吐不属于跨膜运输，物质没有直接穿过磷脂双分子层，而是通过囊泡的形成与融合完成。'
  }
}

const current = computed(() => info[mode.value])
const isPassive = computed(() => mode.value === 'free' || mode.value === 'facilitated')

const dotCount = 6

const dots = computed(() => {
  return Array.from({ length: dotCount }, (_, i) => {
    // 每个粒子错开时间相位，形成连续流动
    const raw = (progress.value + i / dotCount) % 1
    const fromLeft = isPassive.value || mode.value === 'free'
    let x: number
    let y: number
    if (mode.value === 'free') {
      const forward = raw < 0.5
      const t = forward ? raw * 2 : (raw - 0.5) * 2
      x = forward ? 90 + t * 240 : 330 - t * 240
      y = 120 + ((i % 3) - 1) * 26
    } else if (mode.value === 'facilitated') {
      x = 90 + raw * 240
      y = 120 + ((i % 3) - 1) * 22
    } else if (mode.value === 'active') {
      x = 330 - raw * 240
      y = 120 + ((i % 3) - 1) * 22
    } else {
      const isOut = i % 2 === 0
      const t = raw
      x = isOut ? 110 + t * 200 : 310 - t * 200
      y = 110 + ((i % 3) - 1) * 14
    }
    return { x, y, dir: fromLeft ? 'right' : 'left', key: i }
  })
})

const bulkVesicle = computed(() => {
  const raw = progress.value
  // 前半段：胞吞（内陷 → 进入）；后半段：胞吐（靠近 → 融合释放）
  return raw
})

function stop() {
  cancelAnimationFrame(rafId)
  rafId = 0
}
function loop(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(now - last, 60)
  last = now
  const sd = scalePlaybackDelta(dt, playbackSpeed.value)
  if (mode.value === 'bulk') {
    progress.value = (progress.value + sd / 3600) % 1
  } else {
    progress.value = (progress.value + sd / 2600) % 1
  }
  rafId = requestAnimationFrame(loop)
}
function togglePlay() {
  playing.value = !playing.value
  if (playing.value) {
    last = 0
    rafId = requestAnimationFrame(loop)
  } else {
    stop()
  }
}
function setMode(m: Mode) {
  mode.value = m
  progress.value = 0
  if (!playing.value) {
    playing.value = true
  }
  stop()
  last = 0
  rafId = requestAnimationFrame(loop)
}

onBeforeUnmount(stop)
if (playing.value) rafId = requestAnimationFrame(loop)
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">物质跨膜运输方式</span>
      <span class="sub">观看粒子运输方向，比较是否需要转运蛋白和能量</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.name }}
      </button>
    </div>

    <div class="stage">
      <svg viewBox="0 0 440 250" role="img" aria-label="物质跨膜运输示意图">
        <!-- 细胞内 / 外背景 -->
        <rect x="0" y="0" width="440" height="90" fill="#0b1220" />
        <rect x="0" y="90" width="440" height="60" fill="#1e293b" />
        <rect x="0" y="150" width="440" height="100" fill="#0b1220" />

        <text x="12" y="20" font-size="11" fill="#94a3b8">细胞外</text>
        <text x="12" y="238" font-size="11" fill="#94a3b8">细胞内</text>

        <!-- 磷脂双分子层 -->
        <g>
          <template v-for="i in 20" :key="i">
            <circle :cx="12 + i * 21" cy="102" r="7" fill="#60a5fa" stroke="#bfdbfe" stroke-width="1" />
            <line :x1="12 + i * 21 - 2" y1="108" :x2="12 + i * 21 - 2" y2="119" stroke="#93c5fd" stroke-width="2.2" />
            <line :x1="12 + i * 21 + 2" y1="108" :x2="12 + i * 21 + 2" y2="119" stroke="#93c5fd" stroke-width="2.2" />
            <circle :cx="12 + i * 21" cy="138" r="7" fill="#60a5fa" stroke="#bfdbfe" stroke-width="1" />
            <line :x1="12 + i * 21 - 2" y1="131" :x2="12 + i * 21 - 2" y2="121" stroke="#93c5fd" stroke-width="2.2" />
            <line :x1="12 + i * 21 + 2" y1="131" :x2="12 + i * 21 + 2" y2="121" stroke="#93c5fd" stroke-width="2.2" />
          </template>
        </g>

        <!-- 通道蛋白 -->
        <g v-if="mode === 'facilitated'">
          <rect x="160" y="82" width="22" height="76" rx="9" fill="#34d399" stroke="#a7f3d0" stroke-width="1.5" />
          <rect x="202" y="82" width="22" height="76" rx="9" fill="#34d399" stroke="#a7f3d0" stroke-width="1.5" />
          <text x="192" y="70" text-anchor="middle" font-size="10" fill="#6ee7b7">通道蛋白 / 载体蛋白</text>
        </g>

        <!-- 载体蛋白（主动运输） -->
        <g v-if="mode === 'active'">
          <path d="M166 84 h52 v30 q-26 14 -52 0 z" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5" />
          <path d="M166 152 h52 v-30 q-26 -14 -52 0 z" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5" />
          <text x="192" y="72" text-anchor="middle" font-size="10" fill="#f9a8d4">载体蛋白</text>
        </g>

        <!-- 浓度标注 -->
        <text x="390" y="42" text-anchor="end" font-size="10" fill="#fbbf24">
          {{ mode === 'active' ? '细胞内浓度高 → 细胞外浓度低' : '细胞外浓度高 → 细胞内浓度低' }}
        </text>

        <!-- 粒子 -->
        <template v-if="mode !== 'bulk'">
          <g v-for="d in dots" :key="d.key">
            <circle :cx="d.x" :cy="d.y" r="8" :fill="mode === 'active' ? '#fbbf24' : '#38bdf8'" stroke="#e2e8f0" stroke-width="1" />
            <text :x="d.x" :y="d.y + 3" text-anchor="middle" font-size="8" fill="#0f172a">
              {{ mode === 'active' ? 'K⁺' : 'O₂' }}
            </text>
          </g>
        </template>

        <!-- 胞吞 / 胞吐囊泡 -->
        <template v-else>
          <text x="220" y="30" text-anchor="middle" font-size="11" fill="#fbbf24">
            胞吞：细胞膜内陷形成囊泡；胞吐：囊泡与细胞膜融合
          </text>
          <circle
            :cx="bulkVesicle < 0.5 ? 110 + bulkVesicle * 2 * 140 : 390 - (bulkVesicle - 0.5) * 2 * 140"
            :cy="bulkVesicle < 0.5 ? 120 + Math.sin(bulkVesicle * Math.PI) * 50 : 175 - Math.sin((bulkVesicle - 0.5) * Math.PI) * 40"
            r="22"
            fill="#a78bfa"
            stroke="#ddd6fe"
            stroke-width="2"
          />
          <text x="220" y="168" text-anchor="middle" font-size="10" fill="#c4b5fd">大分子 / 颗粒</text>
        </template>
      </svg>

      <div class="info">
        <div class="name-row">
          <b>{{ current.title }}</b>
          <span class="tag" :class="mode === 'active' || mode === 'bulk' ? 'hot' : 'cool'">
            {{ current.energy === '不消耗能量' ? '被动运输' : '消耗能量' }}
          </span>
        </div>
        <ul>
          <li><b>方向：</b>{{ current.direction }}</li>
          <li><b>转运蛋白：</b>{{ current.carrier }}</li>
          <li><b>能量：</b>{{ current.energy }}</li>
          <li><b>实例：</b>{{ current.examples }}</li>
        </ul>
        <p class="note">{{ current.note }}</p>
      </div>
    </div>

    <div class="controls">
      <button class="btn" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="hint">
        {{ mode === 'free' || mode === 'facilitated' ? '被动运输：顺浓度梯度，不消耗能量' : '主动运输 / 胞吞胞吐：需要消耗能量' }}
      </span>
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
}
.stage {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 12px;
  align-items: stretch;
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
  font-size: 15px;
  color: #fbbf24;
}
.tag {
  font-size: 10.5px;
  border-radius: 999px;
  padding: 2px 9px;
  border: 1px solid #166534;
  background: #052e16;
  color: #86efac;
}
.tag.hot {
  background: #451a03;
  color: #fde68a;
  border-color: #92400e;
}
.info ul {
  margin: 10px 0 0;
  padding-left: 18px;
  color: #cbd5e1;
  font-size: 12.5px;
  line-height: 1.85;
}
.info ul b {
  color: #93c5fd;
}
.note {
  margin: 10px 0 0;
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.7;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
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
@media (max-width: 720px) {
  .stage {
    grid-template-columns: 1fr;
  }
}
</style>
