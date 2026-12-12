<script setup lang="ts">
import { computed, ref } from 'vue'

const base = ref(2)
const M = ref(8)
const N = ref(4)

const logM = computed(() => Math.log(M.value) / Math.log(base.value))
const logN = computed(() => Math.log(N.value) / Math.log(base.value))
const logMN = computed(() => Math.log(M.value * N.value) / Math.log(base.value))
const logDiv = computed(() => Math.log(M.value / N.value) / Math.log(base.value))
const logPow = computed(() => Math.log(Math.pow(M.value, 2)) / Math.log(base.value))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">对数运算律</span>
      <span class="sub">拖动 M、N 观察结果</span>
    </div>

    <div class="cards">
      <div class="card">
        <div class="formula">log_a(MN) = log_aM + log_aN</div>
        <div class="calc">{{ logMN.toFixed(2) }} = {{ (logM + logN).toFixed(2) }}</div>
      </div>
      <div class="card">
        <div class="formula">log_a(M/N) = log_aM − log_aN</div>
        <div class="calc">{{ logDiv.toFixed(2) }} = {{ (logM - logN).toFixed(2) }}</div>
      </div>
      <div class="card">
        <div class="formula">log_a(M²) = 2 log_aM</div>
        <div class="calc">{{ logPow.toFixed(2) }} = {{ (2 * logM).toFixed(2) }}</div>
      </div>
      <div class="card">
        <div class="formula">log_a1 = 0，log_a a = 1</div>
        <div class="calc">恒成立</div>
      </div>
    </div>

    <div class="sliders">
      <label><span>底数 a = {{ base }}</span><input v-model.number="base" type="range" min="2" max="5" step="1" /></label>
      <label><span>M = {{ M }}</span><input v-model.number="M" type="range" min="2" max="16" step="1" /></label>
      <label><span>N = {{ N }}</span><input v-model.number="N" type="range" min="1" max="8" step="1" /></label>
    </div>

    <div class="note">真数必须大于 0；底数必须大于 0 且不等于 1。换底公式：log_a b = log_c b / log_c a。</div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 8px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 10px; }
.card { background: #0b1220; border: 1px solid #334155; border-radius: 10px; padding: 12px; }
.formula { font-size: 13px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.calc { margin-top: 8px; font-size: 14px; color: #bfdbfe; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 12px; }
.sliders label { display: grid; grid-template-columns: 110px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
