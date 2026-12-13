<script setup lang="ts">
import { ref } from 'vue'

const mode = ref<'flower' | 'rings'>('flower')
const size = ref(180)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">利用圆设计图案</span>
      <span class="sub">圆心定位置，半径定大小，对称产生美</span>
    </div>

    <div class="tabs">
      <button :class="{ on: mode === 'flower' }" @click="mode = 'flower'">四瓣花</button>
      <button :class="{ on: mode === 'rings' }" @click="mode = 'rings'">圆环组合</button>
    </div>

    <svg viewBox="0 0 640 380" role="img" aria-label="圆的设计图案">
      <template v-if="mode === 'flower'">
        <rect x="220" y="60" width="200" height="200" fill="none" stroke="#475569" stroke-dasharray="4 4" />
        <path :d="`M 220 260 A ${size} ${size} 0 0 1 420 60`" fill="rgba(59,130,246,0.25)" stroke="#3b82f6" stroke-width="2" />
        <path :d="`M 220 60 A ${size} ${size} 0 0 1 420 260`" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2" />
        <path :d="`M 220 60 A ${size} ${size} 0 0 0 420 260`" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="2" />
        <path :d="`M 420 60 A ${size} ${size} 0 0 0 220 260`" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="2" />
        <circle cx="320" cy="160" r="26" fill="#fbbf24" opacity="0.85" />
        <text x="320" y="300" text-anchor="middle" font-size="14" fill="#93c5fd">
          以正方形的四个顶点为圆心，边长为半径画弧，形成四瓣花
        </text>
      </template>

      <template v-else>
        <circle cx="320" cy="170" r="110" fill="none" stroke="#3b82f6" stroke-width="6" />
        <circle cx="250" cy="130" r="70" fill="none" stroke="#f59e0b" stroke-width="5" />
        <circle cx="390" cy="130" r="70" fill="none" stroke="#22c55e" stroke-width="5" />
        <circle cx="250" cy="220" r="70" fill="none" stroke="#a855f7" stroke-width="5" />
        <circle cx="390" cy="220" r="70" fill="none" stroke="#ec4899" stroke-width="5" />
        <text x="320" y="330" text-anchor="middle" font-size="14" fill="#93c5fd">
          大小不同的圆按对称位置排列，可以组成装饰图案
        </text>
      </template>
    </svg>

    <div class="readout">
      <span>圆心决定位置</span>
      <span>半径决定大小</span>
      <span>先找对称轴</span>
    </div>

    <div class="sliders">
      <label><span>弧半径参考 = {{ size }}</span><input v-model.number="size" type="range" min="150" max="220" step="10" /></label>
    </div>

    <p class="note">
      设计图案时，先确定整体大小和对称轴，再确定每个圆的圆心和半径。求组合图形面积时，可以把图案分解成圆、扇形和正方形，再相加或相减。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 150px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
