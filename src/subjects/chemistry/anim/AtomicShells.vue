<script setup lang="ts">
import { computed, ref } from 'vue'

const elements = [
  { s: 'H', z: 1, shells: [1] },
  { s: 'He', z: 2, shells: [2] },
  { s: 'Li', z: 3, shells: [2, 1] },
  { s: 'C', z: 6, shells: [2, 4] },
  { s: 'O', z: 8, shells: [2, 6] },
  { s: 'Na', z: 11, shells: [2, 8, 1] },
  { s: 'Cl', z: 17, shells: [2, 8, 7] },
  { s: 'K', z: 19, shells: [2, 8, 8, 1] },
  { s: 'Ca', z: 20, shells: [2, 8, 8, 2] }
]

const idx = ref(5)
const el = computed(() => elements[idx.value])

function dots(shellIndex: number, count: number) {
  const r = 54 + shellIndex * 38
  const out: { x: number; y: number }[] = []
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2
    out.push({ x: 300 + r * Math.cos(a), y: 210 + r * Math.sin(a) })
  }
  return out
}

const shells = computed(() =>
  el.value.shells.map((count, i) => ({ r: 54 + i * 38, count, dots: dots(i, count) }))
)
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">核外电子排布</span>
      <span class="sub">选择元素查看电子层</span>
    </div>

    <div class="picks">
      <button
        v-for="(e, i) in elements"
        :key="e.s"
        :class="{ on: i === idx }"
        @click="idx = i"
      >
        {{ e.s }}
      </button>
    </div>

    <svg viewBox="0 0 600 420" role="img" aria-label="核外电子排布">
      <g v-for="(sh, i) in shells" :key="i">
        <circle cx="300" cy="210" :r="sh.r" fill="none" stroke="#334155" stroke-width="1.5" />
        <g
          class="orbit"
          :style="{
            transformOrigin: '300px 210px',
            animationDuration: 16 + i * 7 + 's',
            animationDirection: i % 2 ? 'reverse' : 'normal'
          }"
        >
          <circle
            v-for="(d, j) in sh.dots"
            :key="j"
            :cx="d.x"
            :cy="d.y"
            r="5"
            fill="#fbbf24"
            stroke="#f59e0b"
            stroke-width="1"
          />
        </g>
      </g>

      <circle cx="300" cy="210" r="32" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" />
      <text x="300" y="204" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">
        {{ el.s }}
      </text>
      <text x="300" y="224" text-anchor="middle" font-size="10" fill="#bfdbfe">Z = {{ el.z }}</text>

      <text x="300" y="398" text-anchor="middle" font-size="13" fill="#fbbf24">
        电子排布：{{ el.shells.join(' , ') }}　|　周期 {{ el.shells.length }}　最外层 {{ el.shells[el.shells.length - 1] }}
      </text>
    </svg>

    <p class="note">
      电子由内向外分层排布；K 层最多 2 个，最外层不超过 8 个。周期数 = 电子层数，主族序数 = 最外层电子数。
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
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.picks button {
  width: 40px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0b1220;
  color: #94a3b8;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}
.picks button:hover {
  border-color: #3b82f6;
}
.picks button.on {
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
.orbit {
  animation-name: spin;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.note {
  font-size: 12px;
  color: #94a3b8;
  margin: 10px 0 0;
  line-height: 1.7;
}
</style>
