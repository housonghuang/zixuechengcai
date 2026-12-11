<script setup lang="ts">
import { ref } from 'vue'

const on = ref(false)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">双线桥：电子转移</span>
      <span class="sub">Fe + Cu²⁺ = Fe²⁺ + Cu</span>
    </div>

    <svg viewBox="0 0 640 360" :class="{ on }" role="img" aria-label="双线桥电子转移">
      <defs>
        <marker id="arwG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#86efac" />
        </marker>
        <marker id="arwR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#fca5a5" />
        </marker>
      </defs>

      <!-- 反应物 -->
      <g>
        <circle cx="140" cy="120" r="42" fill="#94a3b8" stroke="#e2e8f0" stroke-width="2" />
        <text x="140" y="120" text-anchor="middle" dominant-baseline="central" font-size="21" fill="#0f172a">Fe</text>
        <text x="140" y="66" text-anchor="middle" font-size="13" fill="#86efac">0</text>
      </g>
      <text x="320" y="126" text-anchor="middle" font-size="20" fill="#64748b">+</text>
      <g>
        <circle cx="500" cy="120" r="42" fill="#60a5fa" stroke="#e2e8f0" stroke-width="2" />
        <text x="500" y="120" text-anchor="middle" dominant-baseline="central" font-size="18" fill="#0f172a">Cu²⁺</text>
        <text x="500" y="66" text-anchor="middle" font-size="13" fill="#fca5a5">+2</text>
      </g>

      <!-- 生成物 -->
      <g>
        <circle cx="140" cy="262" r="42" fill="#16a34a" stroke="#e2e8f0" stroke-width="2" />
        <text x="140" y="262" text-anchor="middle" dominant-baseline="central" font-size="18" fill="#fff">Fe²⁺</text>
        <text x="140" y="318" text-anchor="middle" font-size="13" fill="#86efac">+2</text>
      </g>
      <text x="320" y="268" text-anchor="middle" font-size="20" fill="#64748b">+</text>
      <g>
        <circle cx="500" cy="262" r="42" fill="#b45309" stroke="#e2e8f0" stroke-width="2" />
        <text x="500" y="262" text-anchor="middle" dominant-baseline="central" font-size="21" fill="#fff">Cu</text>
        <text x="500" y="318" text-anchor="middle" font-size="13" fill="#fca5a5">0</text>
      </g>

      <!-- 双线桥 -->
      <path class="bridge" d="M104 92 C 30 150 30 232 104 290" fill="none" stroke="#86efac" stroke-width="3" marker-end="url(#arwG)" pathLength="1" />
      <path class="bridge" d="M536 92 C 610 150 610 232 536 290" fill="none" stroke="#fca5a5" stroke-width="3" marker-end="url(#arwR)" pathLength="1" />

      <text x="38" y="186" font-size="12.5" fill="#86efac">失 2e⁻</text>
      <text x="548" y="186" font-size="12.5" fill="#fca5a5">得 2e⁻</text>
      <text x="320" y="346" text-anchor="middle" font-size="12.5" fill="#cbd5e1">
        升失氧（还原剂）　降得还（氧化剂）
      </text>
    </svg>

    <div class="controls">
      <button class="btn" @click="on = !on">{{ on ? '收起双线桥' : '▶ 画出双线桥' }}</button>
    </div>

    <p class="note">
      Fe 失 2 个电子被氧化，作还原剂；Cu²⁺ 得 2 个电子被还原，作氧化剂。电子转移总数 = 2。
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
  font-family: Consolas, 'Courier New', monospace;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.bridge {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.2s ease;
}
svg.on .bridge {
  stroke-dashoffset: 0;
}
.controls {
  margin-top: 10px;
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
