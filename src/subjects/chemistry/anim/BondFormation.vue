<script setup lang="ts">
import { computed, ref } from 'vue'

type Mode = 'ionic' | 'polar' | 'nonpolar'

const mode = ref<Mode>('ionic')
const playing = ref(false)

function pick(m: Mode) {
  mode.value = m
  playing.value = false
}

/** 环形排布价电子 */
function ring(cx: number, cy: number, r: number, count: number) {
  const out: { x: number; y: number }[] = []
  for (let i = 0; i < count; i++) {
    const a = (-150 + (300 * i) / (count - 1)) * (Math.PI / 180)
    out.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) })
  }
  return out
}

const clStatic = computed(() => ring(430, 190, 54, mode.value === 'polar' ? 6 : 7))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">化学键的形成</span>
      <span class="sub">离子键 vs 共价键</span>
    </div>

    <div class="modes">
      <button :class="{ on: mode === 'ionic' }" @click="pick('ionic')">NaCl 离子键</button>
      <button :class="{ on: mode === 'polar' }" @click="pick('polar')">HCl 极性共价键</button>
      <button :class="{ on: mode === 'nonpolar' }" @click="pick('nonpolar')">H₂ 非极性共价键</button>
    </div>

    <svg viewBox="0 0 620 340" :class="{ playing }" role="img" aria-label="化学键形成">
      <!-- 离子键 -->
      <template v-if="mode === 'ionic'">
        <circle cx="170" cy="190" r="52" fill="#94a3b8" stroke="#e2e8f0" stroke-width="2" />
        <text x="170" y="190" text-anchor="middle" dominant-baseline="central" font-size="20" fill="#0f172a">Na</text>
        <circle cx="430" cy="190" r="52" fill="#60a5fa" stroke="#e2e8f0" stroke-width="2" />
        <text x="430" y="190" text-anchor="middle" dominant-baseline="central" font-size="20" fill="#0f172a">Cl</text>

        <circle v-for="(d, i) in clStatic" :key="'c' + i" :cx="d.x" :cy="d.y" r="4" fill="#fbbf24" />
        <g
          :transform="playing ? 'translate(378,190)' : 'translate(224,190)'"
          style="transition: transform 0.9s ease"
        >
          <circle r="5" fill="#fbbf24" stroke="#f59e0b" stroke-width="1" />
        </g>

        <text v-if="playing" x="170" y="122" text-anchor="middle" font-size="18" fill="#86efac">Na⁺</text>
        <text v-if="playing" x="430" y="122" text-anchor="middle" font-size="18" fill="#fca5a5">Cl⁻</text>
        <text x="300" y="300" text-anchor="middle" font-size="13" fill="#cbd5e1">
          Na 失去 1 个电子，Cl 得到 1 个电子 → 形成离子键
        </text>
      </template>

      <!-- HCl 极性共价键 -->
      <template v-else-if="mode === 'polar'">
        <circle cx="190" cy="190" r="46" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" />
        <text x="190" y="190" text-anchor="middle" dominant-baseline="central" font-size="19" fill="#0f172a">H</text>
        <circle cx="430" cy="190" r="54" fill="#60a5fa" stroke="#e2e8f0" stroke-width="2" />
        <text x="430" y="190" text-anchor="middle" dominant-baseline="central" font-size="20" fill="#0f172a">Cl</text>

        <circle v-for="(d, i) in clStatic" :key="'p' + i" :cx="d.x" :cy="d.y" r="4" fill="#fbbf24" />
        <g
          :transform="playing ? 'translate(312,190)' : 'translate(240,190)'"
          style="transition: transform 0.9s ease"
        >
          <circle r="5" fill="#fbbf24" stroke="#f59e0b" stroke-width="1" />
        </g>
        <g
          :transform="playing ? 'translate(338,190)' : 'translate(378,190)'"
          style="transition: transform 0.9s ease"
        >
          <circle r="5" fill="#fbbf24" stroke="#f59e0b" stroke-width="1" />
        </g>

        <text v-if="playing" x="190" y="122" text-anchor="middle" font-size="15" fill="#fca5a5">δ+</text>
        <text v-if="playing" x="430" y="122" text-anchor="middle" font-size="15" fill="#86efac">δ−</text>
        <text x="300" y="300" text-anchor="middle" font-size="13" fill="#cbd5e1">
          共用电子对偏向 Cl → 极性共价键
        </text>
      </template>

      <!-- H2 非极性共价键 -->
      <template v-else>
        <circle cx="200" cy="190" r="46" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" />
        <text x="200" y="190" text-anchor="middle" dominant-baseline="central" font-size="19" fill="#0f172a">H</text>
        <circle cx="420" cy="190" r="46" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" />
        <text x="420" y="190" text-anchor="middle" dominant-baseline="central" font-size="19" fill="#0f172a">H</text>

        <g
          :transform="playing ? 'translate(298,190)' : 'translate(250,190)'"
          style="transition: transform 0.9s ease"
        >
          <circle r="5" fill="#fbbf24" stroke="#f59e0b" stroke-width="1" />
        </g>
        <g
          :transform="playing ? 'translate(322,190)' : 'translate(370,190)'"
          style="transition: transform 0.9s ease"
        >
          <circle r="5" fill="#fbbf24" stroke="#f59e0b" stroke-width="1" />
        </g>

        <text x="300" y="300" text-anchor="middle" font-size="13" fill="#cbd5e1">
          共用电子对不偏移 → 非极性共价键
        </text>
      </template>

      <text x="300" y="326" text-anchor="middle" font-size="11.5" fill="#64748b">
        黄色小点表示最外层电子
      </text>
    </svg>

    <div class="controls">
      <button class="btn" @click="playing = !playing">{{ playing ? '重置' : '▶ 演示成键' }}</button>
    </div>

    <p class="note">
      离子键：阴阳离子间的静电作用；共价键：原子间共用电子对。共价键中电子对偏移的是极性键，不偏移的是非极性键。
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
.modes {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.modes button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
  transition: 0.2s;
}
.modes button:hover {
  border-color: #3b82f6;
}
.modes button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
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
