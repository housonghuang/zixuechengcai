<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const holes = ref(3)
const pigeons = ref(7)

watch(holes, (v) => {
  if (pigeons.value <= v) pigeons.value = v + 1
})

const q = computed(() => Math.floor(pigeons.value / holes.value))
const r = computed(() => pigeons.value % holes.value)
const least = computed(() => q.value + (r.value > 0 ? 1 : 0))

const groups = computed(() =>
  Array.from({ length: holes.value }, (_, i) => q.value + (i < r.value ? 1 : 0))
)

const holeWidth = computed(() => Math.min(120, 520 / holes.value))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">鸽巢问题</span>
      <span class="sub">把 n 个物体放进 m 个抽屉，总有一个抽屉至少放 ⌈n ÷ m⌉ 个</span>
    </div>

    <svg viewBox="0 0 640 340" role="img" aria-label="鸽巢问题">
      <g v-for="(count, i) in groups" :key="'h' + i">
        <rect
          :x="60 + i * holeWidth"
          y="80"
          :width="holeWidth - 10"
          height="170"
          rx="10"
          fill="#0b1220"
          stroke="#3b82f6"
          stroke-width="2"
        />
        <text
          :x="60 + i * holeWidth + (holeWidth - 10) / 2"
          y="70"
          text-anchor="middle"
          font-size="13"
          fill="#93c5fd"
        >
          第 {{ i + 1 }} 个鸽笼
        </text>
        <g v-for="k in count" :key="'p' + i + '-' + k">
          <circle
            :cx="60 + i * holeWidth + (holeWidth - 10) / 2 + ((k - 1) % 3 - 1) * 16"
            :cy="110 + Math.floor((k - 1) / 3) * 28"
            r="7"
            fill="#fbbf24"
          />
        </g>
        <text
          :x="60 + i * holeWidth + (holeWidth - 10) / 2"
          y="278"
          text-anchor="middle"
          font-size="14"
          fill="#fbbf24"
        >
          {{ count }} 只
        </text>
      </g>

      <text x="320" y="320" text-anchor="middle" font-size="16" fill="#93c5fd">
        {{ pigeons }} ÷ {{ holes }} = {{ q }}……{{ r }}，所以至少有一个鸽笼有 {{ least }} 只
      </text>
    </svg>

    <div class="readout">
      <span>物体数 n = {{ pigeons }}</span>
      <span>抽屉数 m = {{ holes }}</span>
      <span>商 = {{ q }}</span>
      <span>余数 = {{ r }}</span>
      <span>至少 = {{ least }}</span>
    </div>

    <div class="sliders">
      <label><span>鸽笼数 m = {{ holes }}</span><input v-model.number="holes" type="range" min="2" max="6" step="1" /></label>
      <label><span>鸽子数 n = {{ pigeons }}</span><input v-model.number="pigeons" type="range" min="3" max="20" step="1" /></label>
    </div>

    <p class="note">
      先尽量平均分，余下的再放进不同的抽屉。只要有余数，就至少有一个抽屉比商多 1 个。这就是“最不利原则”。
    </p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
svg { width: 100%; height: auto; display: block; background: #0b1220; border-radius: 12px; }
.readout { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.readout span { background: #0b1220; border: 1px solid #334155; border-radius: 8px; padding: 5px 10px; font-size: 12px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
.sliders { display: grid; gap: 8px; margin-top: 10px; }
.sliders label { display: grid; grid-template-columns: 130px 1fr; gap: 10px; align-items: center; font-size: 12.5px; color: #cbd5e1; font-family: Consolas, 'Courier New', monospace; }
input[type='range'] { accent-color: #3b82f6; }
.note { margin-top: 10px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
