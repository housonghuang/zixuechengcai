<script setup lang="ts">
import { computed, ref } from 'vue'

const n = ref(1)
const M = 18
const m = computed(() => (n.value * M).toFixed(1))
const N = computed(() => (n.value * 6.02).toFixed(2))
const V = computed(() => (n.value * 22.4).toFixed(1))
const c = computed(() => n.value.toFixed(2))
const activeDots = computed(() => Math.round(n.value * 12))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">物质的量：单位换算</span>
      <span class="sub">拖动滑块改变 n</span>
    </div>

    <div class="slider">
      <span>n = {{ n.toFixed(1) }} mol</span>
      <input v-model.number="n" type="range" min="0.5" max="3" step="0.5" />
    </div>

    <div class="chain">
      <div class="box">
        <span class="k">质量 m</span>
        <b>{{ m }} g</b>
        <small>m = n · M（H₂O，M=18）</small>
      </div>
      <div class="arrow">÷ M →</div>
      <div class="box hub">
        <span class="k">物质的量 n</span>
        <b>{{ n.toFixed(1) }} mol</b>
        <small>中心物理量</small>
      </div>
      <div class="arrow">× N<sub>A</sub> →</div>
      <div class="box">
        <span class="k">微粒数 N</span>
        <b>{{ N }} × 10²³</b>
        <small>N = n · N<sub>A</sub></small>
      </div>
    </div>

    <div class="chain two">
      <div class="box">
        <span class="k">气体体积 V</span>
        <b>{{ V }} L</b>
        <small>标准状况 V = n · 22.4</small>
      </div>
      <div class="box">
        <span class="k">物质的量浓度 c</span>
        <b>{{ c }} mol/L</b>
        <small>溶液体积取 1 L，c = n / V</small>
      </div>
    </div>

    <div class="particles">
      <span
        v-for="i in 36"
        :key="i"
        class="dot"
        :class="{ on: i <= activeDots }"
      ></span>
      <span class="p-label">示意：n 越大，微粒数越多</span>
    </div>

    <p class="note">
      22.4 L/mol 只适用于<b>标准状况下的气体</b>；溶液体积不是溶剂体积；离子浓度要乘下标。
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
.slider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
  font-size: 14px;
  color: #fbbf24;
  font-family: Consolas, 'Courier New', monospace;
}
.slider input {
  flex: 1;
  accent-color: #3b82f6;
}
.chain {
  display: flex;
  align-items: stretch;
  gap: 8px;
}
.chain.two {
  margin-top: 10px;
}
.box {
  flex: 1;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.box.hub {
  border-color: #3b82f6;
  background: #172554;
}
.k {
  font-size: 12px;
  color: #94a3b8;
}
.box b {
  font-size: 17px;
  color: #7dd3fc;
  font-family: Consolas, 'Courier New', monospace;
}
.box small {
  font-size: 10.5px;
  color: #64748b;
}
.arrow {
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #fbbf24;
  white-space: nowrap;
  font-family: Consolas, 'Courier New', monospace;
}
.particles {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
}
.particles .dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #1e293b;
  border: 1px solid #334155;
  transition: 0.3s;
}
.particles .dot.on {
  background: #38bdf8;
  border-color: #7dd3fc;
  box-shadow: 0 0 6px rgba(56, 189, 248, 0.6);
}
.p-label {
  font-size: 11px;
  color: #64748b;
  margin-left: 8px;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 12px 0 0;
  line-height: 1.7;
}
@media (max-width: 720px) {
  .chain {
    flex-direction: column;
  }
  .arrow {
    justify-content: center;
  }
}
</style>
