<script setup lang="ts">
import { computed, ref } from 'vue'

function f(x: number) {
  return x * x * x + x - 1
}

const a = ref(0)
const b = ref(1)
const steps = ref(0)

const mid = computed(() => (a.value + b.value) / 2)
const fMid = computed(() => f(mid.value))
const fA = computed(() => f(a.value))
const fB = computed(() => f(b.value))

function bisect() {
  if (Math.abs(b.value - a.value) < 0.0001) return
  if (fA.value * fMid.value < 0) b.value = mid.value
  else a.value = mid.value
  steps.value++
}

function reset() {
  a.value = 0
  b.value = 1
  steps.value = 0
}
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">二分法求零点</span>
      <span class="sub">f(x)=x³+x−1</span>
    </div>

    <div class="interval">
      <span>区间 [{{ a.toFixed(4) }}, {{ b.toFixed(4) }}]</span>
      <span>中点 x₀ = {{ mid.toFixed(4) }}</span>
      <span>f(x₀) = {{ fMid.toFixed(4) }}</span>
      <span>二分 {{ steps }} 次</span>
    </div>

    <div class="bar">
      <div class="track">
        <div class="keep" :style="{ left: `${a * 100}%`, width: `${(b - a) * 100}%` }"></div>
        <div class="mid" :style="{ left: `${mid * 100}%` }"></div>
      </div>
      <div class="ticks"><span>0</span><span>1</span></div>
    </div>

    <div class="signs">
      <span :class="fA < 0 ? 'neg' : 'pos'">f(a) = {{ fA.toFixed(3) }}</span>
      <span :class="fB < 0 ? 'neg' : 'pos'">f(b) = {{ fB.toFixed(3) }}</span>
    </div>

    <div class="actions">
      <button @click="bisect">二分一次</button>
      <button class="ghost" @click="reset">重置</button>
    </div>

    <div class="note">
      若 f(a)·f(mid)&lt;0，零点在左半区间；否则在右半区间。不断缩小区间即可逼近零点。
    </div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 8px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.interval { display: flex; gap: 8px; flex-wrap: wrap; }
.interval span { font-size: 12px; color: #cbd5e1; background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 4px 9px; font-family: Consolas, 'Courier New', monospace; }
.bar { margin-top: 16px; }
.track { position: relative; height: 18px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; }
.keep { position: absolute; top: 0; bottom: 0; background: #3b82f6; opacity: 0.5; }
.mid { position: absolute; top: -3px; bottom: -3px; width: 2px; background: #fbbf24; }
.ticks { display: flex; justify-content: space-between; font-size: 11px; color: #64748b; margin-top: 4px; }
.signs { display: flex; gap: 8px; margin-top: 10px; }
.signs span { font-size: 12px; border-radius: 8px; padding: 4px 9px; font-family: Consolas, 'Courier New', monospace; }
.signs .neg { background: #450a0a; color: #fca5a5; }
.signs .pos { background: #052e16; color: #86efac; }
.actions { display: flex; gap: 8px; margin-top: 12px; }
.actions button { background: #1d4ed8; color: #eff6ff; border: 0; border-radius: 8px; padding: 7px 14px; font-size: 12.5px; font-weight: 700; cursor: pointer; }
.actions button.ghost { background: #0b1220; color: #cbd5e1; border: 1px solid #334155; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
