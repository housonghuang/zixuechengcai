<script setup lang="ts">
import { computed, ref } from 'vue'

interface Case {
  label: string
  desc: string
  domain: string
  min: number
  max: number
  holes?: number[]
  solidStart?: boolean
  solidEnd?: boolean
}

const cases: Case[] = [
  { label: '1/(x−2)', desc: '分母不能为 0', domain: 'x≠2', min: -1, max: 5, holes: [2] },
  { label: '√(x−1)', desc: '偶次根号下非负', domain: 'x≥1', min: 1, max: 6, solidStart: true },
  { label: 'log₂(x+1)', desc: '真数大于 0', domain: 'x>−1', min: -1, max: 5 },
  { label: '√(x−1)/(x−2)', desc: '根号非负且分母不为 0', domain: 'x≥1 且 x≠2', min: 1, max: 6, holes: [2], solidStart: true }
]
const idx = ref(0)
const c = computed(() => cases[idx.value])

const LEFT = 60
const RIGHT = 600
const Y = 110
function px(x: number) {
  return LEFT + ((x - c.value.min) / (c.value.max - c.value.min)) * (RIGHT - LEFT)
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">定义域 · 数轴表示</span>
      <span class="sub">{{ c.label }}</span>
    </div>

    <div class="tabs">
      <button v-for="(k, i) in cases" :key="k.label" :class="{ on: i === idx }" @click="idx = i">
        {{ k.label }}
      </button>
    </div>

    <svg viewBox="0 0 640 180" role="img" aria-label="定义域数轴">
      <line x1="40" :y1="Y" x2="600" :y2="Y" stroke="#64748b" stroke-width="2" />
      <line :x1="px(c.min)" :y1="Y" :x2="px(c.max)" :y2="Y" stroke="#3b82f6" stroke-width="6" opacity="0.5" />
      <g v-if="c.solidStart">
        <circle :cx="px(c.min)" :cy="Y" r="5" fill="#60a5fa" />
      </g>
      <g v-else>
        <circle :cx="px(c.min)" :cy="Y" r="5" fill="#0b1220" stroke="#60a5fa" stroke-width="2" />
      </g>
      <g v-if="c.solidEnd">
        <circle :cx="px(c.max)" :cy="Y" r="5" fill="#60a5fa" />
      </g>
      <g v-else>
        <circle :cx="px(c.max)" :cy="Y" r="5" fill="#0b1220" stroke="#60a5fa" stroke-width="2" />
      </g>
      <circle
        v-for="h in c.holes ?? []"
        :key="h"
        :cx="px(h)"
        :cy="Y"
        r="6"
        fill="#0b1220"
        stroke="#f87171"
        stroke-width="2"
      />
      <text x="320" y="160" text-anchor="middle" font-size="13" fill="#fbbf24">定义域：{{ c.domain }}</text>
    </svg>

    <div class="note">{{ c.desc }}。空心点表示不包含该点。</div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; }
</style>
