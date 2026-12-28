<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const on = ref(false)
const flowOffset = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()
let raf = 0
let last = 0
let offset = 0

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function tick(now: number) {
  if (!on.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  offset = (offset + scalePlaybackDelta((dt / 1000) * 18, playbackSpeed.value)) % 18
  flowOffset.value = -offset
  raf = requestAnimationFrame(tick)
}

function toggle() {
  on.value = !on.value
  if (on.value) {
    last = 0
    raf = requestAnimationFrame(tick)
  } else {
    stopRaf()
    offset = 0
    flowOffset.value = 0
  }
}

function reset() {
  stopRaf()
  on.value = false
  offset = 0
  flowOffset.value = 0
}

onBeforeUnmount(reset)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">实验室制取氯气</span>
      <span class="sub">发生 → 除杂 → 干燥 → 收集 → 尾气</span>
    </div>

    <svg viewBox="0 0 760 340" role="img" aria-label="实验室制取氯气装置">
      <!-- 导管 -->
      <path
        d="M75 100 L75 64 L617 64 L617 140"
        fill="none"
        stroke="#64748b"
        stroke-width="3"
      />
      <path
        v-if="on"
        class="flowline"
        d="M75 100 L75 64 L617 64 L617 140"
        fill="none"
        stroke="#34d399"
        stroke-width="3"
        :stroke-dashoffset="flowOffset"
      />
      <line x1="222" y1="140" x2="222" y2="64" stroke="#64748b" stroke-width="3" />
      <line x1="352" y1="140" x2="352" y2="64" stroke="#64748b" stroke-width="3" />
      <line x1="487" y1="120" x2="487" y2="64" stroke="#64748b" stroke-width="3" />

      <!-- 发生装置 -->
      <rect x="66" y="100" width="18" height="50" fill="#334155" stroke="#94a3b8" stroke-width="2" />
      <circle cx="75" cy="190" r="46" fill="#1e293b" stroke="#94a3b8" stroke-width="3" />
      <circle cx="75" cy="198" r="30" fill="#78350f" opacity="0.45" />
      <g stroke="#f59e0b" stroke-width="2" stroke-linecap="round">
        <path d="M50 252 Q58 244 66 252" fill="none" />
        <path d="M70 252 Q78 244 86 252" fill="none" />
        <path d="M90 252 Q98 244 106 252" fill="none" />
      </g>

      <!-- 饱和食盐水 -->
      <rect x="180" y="140" width="84" height="120" rx="6" fill="#0b1220" stroke="#94a3b8" stroke-width="3" />
      <rect x="188" y="200" width="68" height="52" fill="#1d4ed8" opacity="0.4" />

      <!-- 浓硫酸 -->
      <rect x="310" y="140" width="84" height="120" rx="6" fill="#0b1220" stroke="#94a3b8" stroke-width="3" />
      <rect x="318" y="200" width="68" height="52" fill="#a16207" opacity="0.35" />

      <!-- 收集 -->
      <rect x="445" y="120" width="84" height="140" rx="6" fill="#22c55e" opacity="0.18" />
      <rect x="445" y="120" width="84" height="140" rx="6" fill="none" stroke="#94a3b8" stroke-width="3" />
      <text x="487" y="196" text-anchor="middle" font-size="14" fill="#86efac">Cl₂</text>

      <!-- 尾气 -->
      <rect x="575" y="140" width="84" height="120" rx="6" fill="#0b1220" stroke="#94a3b8" stroke-width="3" />
      <rect x="583" y="200" width="68" height="52" fill="#be185d" opacity="0.35" />

      <!-- 标注 -->
      <text x="75" y="286" text-anchor="middle" font-size="11.5" fill="#cbd5e1">① 发生装置</text>
      <text x="75" y="302" text-anchor="middle" font-size="10.5" fill="#94a3b8">MnO₂ + 浓盐酸</text>
      <text x="222" y="286" text-anchor="middle" font-size="11.5" fill="#cbd5e1">② 饱和食盐水</text>
      <text x="222" y="302" text-anchor="middle" font-size="10.5" fill="#94a3b8">除去 HCl</text>
      <text x="352" y="286" text-anchor="middle" font-size="11.5" fill="#cbd5e1">③ 浓硫酸</text>
      <text x="352" y="302" text-anchor="middle" font-size="10.5" fill="#94a3b8">干燥</text>
      <text x="487" y="286" text-anchor="middle" font-size="11.5" fill="#cbd5e1">④ 收集</text>
      <text x="487" y="302" text-anchor="middle" font-size="10.5" fill="#94a3b8">向上排空气法</text>
      <text x="617" y="286" text-anchor="middle" font-size="11.5" fill="#cbd5e1">⑤ NaOH</text>
      <text x="617" y="302" text-anchor="middle" font-size="10.5" fill="#94a3b8">尾气处理</text>
    </svg>

    <div class="controls">
      <button class="btn" @click="toggle">{{ on ? '停止气流' : '▶ 演示气流' }}</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>
    <p class="note">
      顺序不能乱：先除 HCl（饱和食盐水），再干燥（浓硫酸）；尾气必须用 NaOH 吸收，防止污染。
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
.flowline {
  stroke-dasharray: 9 9;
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
.btn:hover {
  background: #2563eb;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
