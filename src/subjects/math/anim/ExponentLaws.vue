<script setup lang="ts">
import { computed, ref } from 'vue'

const a = ref(2)
const m = ref(3)
const n = ref(2)

const mul = computed(() => Math.pow(a.value, m.value) * Math.pow(a.value, n.value))
const add = computed(() => Math.pow(a.value, m.value + n.value))
const div = computed(() => Math.pow(a.value, m.value - n.value))
const pow = computed(() => Math.pow(Math.pow(a.value, m.value), n.value))
const powMul = computed(() => Math.pow(a.value, m.value * n.value))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">指数运算律</span>
      <span class="sub">拖动 a、m、n 观察等式</span>
    </div>

    <div class="cards">
      <div class="card">
        <div class="formula">a^m · a^n = a^(m+n)</div>
        <div class="calc">{{ mul.toFixed(0) }} = {{ add.toFixed(0) }}</div>
      </div>
      <div class="card">
        <div class="formula">a^m ÷ a^n = a^(m−n)</div>
        <div class="calc">{{ (Math.pow(a.value, m.value) / Math.pow(a.value, n.value)).toFixed(2) }} = {{ div.toFixed(2) }}</div>
      </div>
      <div class="card">
        <div class="formula">(a^m)^n = a^(mn)</div>
        <div class="calc">{{ pow.toFixed(0) }} = {{ powMul.toFixed(0) }}</div>
      </div>
      <div class="card">
        <div class="formula">a^(−n) = 1/a^n</div>
        <div class="calc">{{ Math.pow(a.value, -n.value).toFixed(3) }} = {{ (1 / Math.pow(a.value, n.value)).toFixed(3) }}</div>
      </div>
    </div>

    <div class="sliders">
      <label><span>a = {{ a }}</span><input v-model.number="a" type="range" min="2" max="5" step="1" /></label>
      <label><span>m = {{ m }}</span><input v-model.number="m" type="range" min="0" max="5" step="1" /></label>
      <label><span>n = {{ n }}</span><input v-model.number="n" type="range" min="0" max="5" step="1" /></label>
    </div>

    <div class="note">同底数幂相乘，底数不变，指数相加；幂的乘方，底数不变，指数相乘。</div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 8px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
.card { background: #0b1220; border: 1px solid #334155; border-radius: 10px; padding: 12px; }
.formula { font-size: 13px; color: #fbbf24; font-family: Consolas, 'Courier New', monospace; }
.calc { margin-top: 8px; font-size: 14px; color: #bfdbfe; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 12px; }
.sliders label { display: grid; grid-template-columns: 100px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; }
</style>
