<script setup lang="ts">
import { computed, ref } from 'vue'

const fresh = ref(true)
const wet = ref(true)

const bleached = computed(() => fresh.value && wet.value)

const liquidColor = computed(() => (fresh.value ? '#d9f99d' : '#e2e8f0'))
const clothColor = computed(() => (bleached.value ? '#e2e8f0' : '#7c3aed'))

const components = computed(() =>
  fresh.value
    ? ['Cl₂', 'H₂O', 'HClO', 'H⁺', 'Cl⁻', 'ClO⁻', 'OH⁻（少量）']
    : ['H₂O', 'H⁺', 'Cl⁻', 'OH⁻（少量）']
)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">氯水的成分与漂白</span>
      <span class="sub">Cl₂ + H₂O ⇌ HCl + HClO</span>
    </div>

    <svg viewBox="0 0 640 300" role="img" aria-label="氯水漂白实验">
      <path
        d="M180 50 L180 240 Q180 264 204 264 L356 264 Q380 264 380 240 L380 50"
        fill="none"
        stroke="#94a3b8"
        stroke-width="4"
      />
      <rect x="190" y="140" width="180" height="116" rx="4" :fill="liquidColor" style="transition: fill 0.8s" />
      <text x="280" y="120" text-anchor="middle" font-size="12" fill="#94a3b8">
        {{ fresh ? '新制氯水' : '久置氯水' }}
      </text>

      <rect x="240" y="170" width="80" height="42" rx="4" :fill="clothColor" style="transition: fill 0.8s" />
      <text x="280" y="230" text-anchor="middle" font-size="11" fill="#cbd5e1">
        {{ wet ? '湿润有色布条' : '干燥有色布条' }}
      </text>

      <text x="280" y="286" text-anchor="middle" font-size="12" :fill="bleached ? '#86efac' : '#fca5a5'">
        {{ bleached ? '布条褪色：HClO 起漂白作用' : wet ? '未褪色' : '干燥布条不褪色' }}
      </text>

      <text x="470" y="90" font-size="12" fill="#94a3b8">主要微粒：</text>
      <text
        v-for="(c, i) in components"
        :key="c"
        x="470"
        :y="118 + i * 26"
        font-size="13"
        fill="#7dd3fc"
      >
        {{ c }}
      </text>
    </svg>

    <div class="controls">
      <button class="chip" :class="{ on: fresh }" @click="fresh = true">新制氯水</button>
      <button class="chip" :class="{ on: !fresh }" @click="fresh = false">久置氯水</button>
      <button class="chip" :class="{ on: wet }" @click="wet = true">湿润布条</button>
      <button class="chip" :class="{ on: !wet }" @click="wet = false">干燥布条</button>
    </div>

    <p class="note">
      干燥 Cl₂ 不能漂白；真正起漂白作用的是 HClO。久置氯水中 HClO 分解，最终变成稀盐酸。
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
.controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 10px;
}
.chip {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12.5px;
  cursor: pointer;
}
.chip.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 12px 0 0;
  line-height: 1.7;
}
</style>
