<script setup lang="ts">
import { ref } from 'vue'

const on = ref(false)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">丁达尔效应</span>
      <span class="sub">一束光区分溶液与胶体</span>
    </div>

    <svg viewBox="0 0 640 330" role="img" aria-label="丁达尔效应">
      <rect x="10" y="144" width="44" height="22" rx="6" fill="#475569" />
      <text x="32" y="132" text-anchor="middle" font-size="11" fill="#94a3b8">激光</text>

      <g v-if="on">
        <line x1="54" y1="155" x2="112" y2="155" stroke="#fde68a" stroke-width="3" />
        <line x1="268" y1="155" x2="370" y2="155" stroke="#fde68a" stroke-width="3" />
        <line x1="530" y1="155" x2="600" y2="155" stroke="#fde68a" stroke-width="3" opacity="0.5" />
      </g>

      <!-- 溶液 -->
      <path
        d="M110 80 L110 250 Q110 272 132 272 L248 272 Q270 272 270 250 L270 80"
        fill="none"
        stroke="#64748b"
        stroke-width="3"
      />
      <rect x="118" y="150" width="144" height="112" fill="#1d4ed8" opacity="0.35" />
      <text x="190" y="296" text-anchor="middle" font-size="13" fill="#cbd5e1">NaCl 溶液</text>
      <text x="190" y="314" text-anchor="middle" font-size="11" fill="#64748b">看不到光路</text>

      <!-- 胶体 -->
      <path
        d="M370 80 L370 250 Q370 272 392 272 L508 272 Q530 272 530 250 L530 80"
        fill="none"
        stroke="#64748b"
        stroke-width="3"
      />
      <rect x="378" y="150" width="144" height="112" fill="#7c2d12" opacity="0.55" />
      <g v-if="on">
        <polygon points="378,150 530,150 530,172 378,172" fill="#fde68a" opacity="0.3" />
        <line x1="378" y1="155" x2="530" y2="155" stroke="#fef3c7" stroke-width="4" />
      </g>
      <text x="450" y="296" text-anchor="middle" font-size="13" fill="#cbd5e1">Fe(OH)₃ 胶体</text>
      <text x="450" y="314" text-anchor="middle" font-size="11" fill="#fbbf24">出现明亮光路</text>
    </svg>

    <div class="controls">
      <button class="btn" @click="on = !on">{{ on ? '关闭激光' : '打开激光' }}</button>
    </div>
    <p class="note">丁达尔效应是胶体的特征性质，可用来区分胶体和溶液。</p>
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
