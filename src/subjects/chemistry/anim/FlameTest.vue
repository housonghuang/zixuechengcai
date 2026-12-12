<script setup lang="ts">
import { computed, ref } from 'vue'

const samples = [
  { sym: 'Na', name: '钠', color: '#fde047', label: '黄色' },
  { sym: 'K', name: '钾', color: '#a78bfa', label: '紫色', needsGlass: true },
  { sym: 'Ca', name: '钙', color: '#fb923c', label: '橙红色' },
  { sym: 'Sr', name: '锶', color: '#f43f5e', label: '洋红色' },
  { sym: 'Ba', name: '钡', color: '#86efac', label: '黄绿色' },
  { sym: 'Cu', name: '铜', color: '#34d399', label: '绿色' }
]

const idx = ref(0)
const glass = ref(false)
const current = computed(() => samples[idx.value])
const displayColor = computed(() =>
  current.value.needsGlass && !glass.value ? '#fde047' : current.value.color
)
const note = computed(() =>
  current.value.needsGlass && !glass.value
    ? '黄光干扰，需透过蓝色钴玻璃才能看到紫色'
    : `焰色：${current.value.label}`
)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">焰色试验</span>
      <span class="sub">物理变化，用铂丝蘸取试样灼烧</span>
    </div>

    <svg viewBox="0 0 640 320" role="img" aria-label="焰色试验">
      <circle :cx="320" cy="200" r="70" :fill="displayColor" opacity="0.18" />
      <path
        d="M320 270 C 270 220 292 168 320 110 C 348 168 370 220 320 270 Z"
        :fill="displayColor"
        opacity="0.85"
      />
      <path
        d="M320 250 C 296 220 308 190 320 160 C 332 190 344 220 320 250 Z"
        fill="#fff"
        opacity="0.35"
      />
      <line x1="320" y1="110" x2="320" y2="40" stroke="#cbd5e1" stroke-width="3" />
      <circle cx="320" cy="38" r="7" :fill="current.color" />

      <text x="320" y="300" text-anchor="middle" font-size="14" font-weight="700" fill="#fbbf24">
        {{ current.name }}（{{ current.sym }}）
      </text>
      <text x="320" y="318" text-anchor="middle" font-size="11.5" fill="#94a3b8">
        {{ note }}
      </text>
    </svg>

    <div class="picks">
      <button
        v-for="(s, i) in samples"
        :key="s.sym"
        :class="{ on: i === idx }"
        @click="idx = i"
      >
        {{ s.sym }}
      </button>
    </div>

    <label v-if="current.needsGlass" class="glass">
      <input v-model="glass" type="checkbox" />
      透过蓝色钴玻璃观察
    </label>

    <p class="note">
      焰色试验是<b>物理变化</b>；每次实验前用稀盐酸洗涤铂丝并灼烧至无色。钠黄色、钾紫色（需蓝色钴玻璃）。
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
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 10px;
}
.picks button {
  width: 44px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0b1220;
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
}
.glass {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  font-size: 13px;
  color: #cbd5e1;
}
.glass input {
  accent-color: #3b82f6;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 12px 0 0;
  line-height: 1.7;
}
</style>
