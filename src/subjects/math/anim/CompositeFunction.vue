<script setup lang="ts">
import { computed, ref } from 'vue'

const inner = ref<'up' | 'down'>('up')
const outer = ref<'up' | 'down'>('up')

const result = computed(() => (inner.value === outer.value ? 'up' : 'down'))
const resultText = computed(() => (result.value === 'up' ? '单调递增' : '单调递减'))
const rule = computed(() => (result.value === 'up' ? '同增同减' : '一增一减'))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">复合函数单调性</span>
      <span class="sub">同增异减</span>
    </div>

    <div class="row">
      <span class="label">内层 u = g(x)</span>
      <button :class="{ on: inner === 'up' }" @click="inner = 'up'">递增 ↑</button>
      <button :class="{ on: inner === 'down' }" @click="inner = 'down'">递减 ↓</button>
    </div>

    <div class="row">
      <span class="label">外层 y = f(u)</span>
      <button :class="{ on: outer === 'up' }" @click="outer = 'up'">递增 ↑</button>
      <button :class="{ on: outer === 'down' }" @click="outer = 'down'">递减 ↓</button>
    </div>

    <div class="result" :class="result">
      <div class="r-title">y = f(g(x)) {{ resultText }}</div>
      <div class="r-sub">{{ rule }}</div>
    </div>

    <div class="note">
      内层与外层单调性相同，复合函数递增；一增一减，复合函数递减。前提是复合有意义。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 8px 0; }
.label { font-size: 12.5px; color: #cbd5e1; width: 110px; }
.row button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 8px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.row button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.result { margin-top: 14px; border-radius: 10px; padding: 12px 14px; border: 1px solid; }
.result.up { background: #052e16; border-color: #166534; color: #86efac; }
.result.down { background: #450a0a; border-color: #991b1b; color: #fca5a5; }
.r-title { font-size: 15px; font-weight: 700; }
.r-sub { font-size: 12px; opacity: 0.85; margin-top: 4px; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
