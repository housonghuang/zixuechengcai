<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

const steps = [
  { t: '计算', d: 'm = c·V·M' },
  { t: '称量', d: '托盘天平 / 量筒' },
  { t: '溶解', d: '烧杯中加适量蒸馏水' },
  { t: '冷却', d: '恢复至室温' },
  { t: '转移', d: '玻璃棒引流至容量瓶' },
  { t: '洗涤', d: '洗涤烧杯和玻璃棒 2~3 次' },
  { t: '定容', d: '凹液面最低处与刻度线相切' },
  { t: '摇匀', d: '盖塞、倒转摇匀' }
]

const levels = [0, 0, 40, 40, 72, 92, 120, 120]

const step = ref(0)
const playing = ref(false)
let timer: number | undefined

const liquidHeight = computed(() => levels[step.value])

function play() {
  if (playing.value) return
  playing.value = true
  step.value = 0
  timer = window.setInterval(() => {
    if (step.value >= steps.length - 1) {
      playing.value = false
      window.clearInterval(timer)
      return
    }
    step.value++
  }, 1100)
}

function next() {
  if (step.value < steps.length - 1) step.value++
}

function prev() {
  if (step.value > 0) step.value--
}

function reset() {
  window.clearInterval(timer)
  playing.value = false
  step.value = 0
}

onUnmounted(reset)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">配制一定物质的量浓度的溶液</span>
      <span class="sub">八步操作</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="配制溶液">
      <defs>
        <clipPath id="flaskClip">
          <path d="M300 50 L300 170 L246 262 Q238 280 262 280 L378 280 Q402 280 394 262 L340 170 L340 50 Z" />
        </clipPath>
      </defs>

      <!-- 液体 -->
      <rect
        x="236"
        :y="280 - liquidHeight"
        width="168"
        :height="liquidHeight"
        fill="#60a5fa"
        opacity="0.5"
        clip-path="url(#flaskClip)"
        style="transition: y 0.6s ease, height 0.6s ease"
      />

      <!-- 容量瓶 -->
      <path
        d="M300 50 L300 170 L246 262 Q238 280 262 280 L378 280 Q402 280 394 262 L340 170 L340 50 Z"
        fill="none"
        stroke="#94a3b8"
        stroke-width="4"
      />
      <line x1="300" y1="132" x2="340" y2="132" stroke="#fbbf24" stroke-width="3" />
      <text x="352" y="128" font-size="11" fill="#fbbf24">100 mL</text>
      <text x="320" y="300" text-anchor="middle" font-size="12" fill="#94a3b8">
        容量瓶（使用前检查是否漏水）
      </text>
    </svg>

    <div class="stepbar">
      <button
        v-for="(s, i) in steps"
        :key="s.t"
        class="step"
        :class="{ on: i === step }"
        @click="step = i"
      >
        <span class="n">{{ i + 1 }}</span>
        <span>{{ s.t }}</span>
      </button>
    </div>

    <div class="desc">
      <span class="desc-t">{{ steps[step].t }}</span>
      <span class="desc-d">{{ steps[step].d }}</span>
    </div>

    <div class="controls">
      <button class="btn ghost" @click="prev">上一步</button>
      <button class="btn" :disabled="playing" @click="play">▶ 自动播放</button>
      <button class="btn ghost" @click="next">下一步</button>
      <button class="btn ghost" @click="reset">重置</button>
    </div>

    <p class="note">
      易错：容量瓶<b>不能直接溶解</b>固体；定容时俯视偏高、仰视偏低；未冷却就定容偏高。
    </p>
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
.sub {
  font-size: 12px;
  color: #94a3b8;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.stepbar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.step {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  cursor: pointer;
  transition: 0.2s;
}
.step:hover {
  border-color: #3b82f6;
}
.step.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
}
.step .n {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #1e293b;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
}
.step.on .n {
  background: #3b82f6;
  color: #fff;
}
.desc {
  margin-top: 12px;
  background: #0b1220;
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 13.5px;
}
.desc-t {
  color: #fbbf24;
  font-weight: 700;
  margin-right: 10px;
}
.desc-d {
  color: #cbd5e1;
}
.controls {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.btn {
  appearance: none;
  border: 0;
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 13px;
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
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
