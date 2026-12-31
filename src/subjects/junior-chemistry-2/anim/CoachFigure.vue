<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    lines: string[]
    step: number
    playing?: boolean
  }>(),
  { playing: false }
)

const safeStep = computed(() => Math.max(0, Math.min(props.step, Math.max(0, props.lines.length - 1))))
const height = computed(() => Math.max(140, props.lines.length * 56 + 44))
const progressWidth = computed(() => {
  const n = Math.max(1, props.lines.length)
  return Math.round((568 * (safeStep.value + 1)) / n)
})
const particleX = computed(() => 36 + progressWidth.value)
</script>

<template>
  <figure class="coach-figure" :class="{ playing }">
    <svg
      :viewBox="`0 0 640 ${height}`"
      role="img"
      aria-label="分步动态示意图"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="0" y="0" width="640" :height="height" class="lc-bg cf9d-bg" />

      <!-- 步骤卡片与连接线 -->
      <g v-for="(line, i) in lines" :key="i" class="cf9d-node">
        <g v-if="i > 0" class="cf9d-connector">
          <line
            x1="46"
            :y1="14 + (i - 1) * 56 + 42"
            x2="46"
            :y2="14 + i * 56"
            class="cf9d-link"
            :class="{ 'cf9d-link-on': i <= safeStep }"
          />
          <circle
            :cx="46"
            :cy="14 + (i - 1) * 56 + 42"
            r="3.5"
            class="cf9d-flow"
            :class="{ 'cf9d-flow-on': i === safeStep || (playing && i <= safeStep) }"
          />
        </g>

        <rect
          x="20"
          :y="14 + i * 56"
          width="600"
          height="42"
          rx="10"
          class="lc-panel cf9d-card"
          :class="{
            'lc-panel-on': i === safeStep,
            'cf9d-card-on': i === safeStep,
            'cf9d-card-done': i < safeStep
          }"
        />
        <circle
          cx="46"
          :cy="35 + i * 56"
          r="11"
          class="lc-blue cf9d-num"
          :class="{ 'cf9d-num-on': i === safeStep }"
        />
        <text
          x="46"
          :y="39 + i * 56"
          text-anchor="middle"
          font-size="11"
          font-weight="700"
          class="lc-white cf9d-num-text"
        >
          {{ i + 1 }}
        </text>
        <text x="70" :y="40 + i * 56" class="lc-text cf9d-label" font-size="13">{{ line }}</text>
        <circle
          v-if="i === safeStep"
          cx="604"
          :cy="35 + i * 56"
          r="4"
          class="cf9d-pulse"
          :class="{ 'cf9d-pulse-play': playing }"
        />
      </g>

      <!-- 随步骤推进的进度条与流动粒子 -->
      <rect x="36" :y="height - 20" width="568" height="7" rx="3.5" class="cf9d-track" />
      <rect
        x="36"
        :y="height - 20"
        :width="progressWidth"
        height="7"
        rx="3.5"
        class="cf9d-fill"
      />
      <circle
        :cx="particleX"
        :cy="height - 16.5"
        r="5"
        class="cf9d-beam"
        :class="{ 'cf9d-beam-play': playing }"
      />
    </svg>
  </figure>
</template>

<style scoped>
.coach-figure {
  margin: 0;
  padding: 0;
  display: block;
}
.coach-figure svg {
  width: 100%;
  height: auto;
  display: block;
}
.cf9d-bg {
  fill: var(--jc9d-bg, #0b1220);
}
.cf9d-card {
  fill: var(--jc9d-panel, #0f172a);
  stroke: var(--jc9d-border, #334155);
  stroke-width: 1.5;
  transition: stroke 0.2s, fill 0.2s;
}
.cf9d-card-on {
  fill: var(--jc9d-panel-on, #172554);
  stroke: var(--jc9d-blue, #3b82f6);
  stroke-width: 2;
}
.cf9d-card-done {
  stroke: var(--jc9d-green, #22c55e);
}
.cf9d-num {
  fill: var(--jc9d-blue, #3b82f6);
  transition: fill 0.2s;
}
.cf9d-num-on {
  fill: var(--jc9d-amber, #f59e0b);
}
.cf9d-num-text {
  fill: var(--jc9d-on-accent, #ffffff);
}
.cf9d-label {
  fill: var(--jc9d-text, #e2e8f0);
}
.cf9d-link {
  stroke: var(--jc9d-border, #334155);
  stroke-width: 2;
  stroke-dasharray: 4 4;
}
.cf9d-link-on {
  stroke: var(--jc9d-blue, #3b82f6);
}
.cf9d-flow {
  fill: var(--jc9d-amber, #f59e0b);
  opacity: 0.25;
}
.cf9d-flow-on {
  opacity: 1;
  animation: cf9d-drop 1.4s ease-in-out infinite;
}
.cf9d-pulse {
  fill: var(--jc9d-amber, #f59e0b);
  opacity: 0.85;
}
.cf9d-pulse-play {
  animation: cf9d-blink 1s ease-in-out infinite;
}
.cf9d-track {
  fill: var(--jc9d-border, #334155);
}
.cf9d-fill {
  fill: var(--jc9d-blue, #3b82f6);
  transition: width 0.18s linear;
}
.cf9d-beam {
  fill: var(--jc9d-amber, #f59e0b);
}
.cf9d-beam-play {
  animation: cf9d-blink 0.9s ease-in-out infinite;
}
@keyframes cf9d-drop {
  0% {
    opacity: 0.2;
    transform: translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateY(14px);
  }
  100% {
    opacity: 0.2;
    transform: translateY(0);
  }
}
@keyframes cf9d-blink {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 1;
  }
}
</style>
