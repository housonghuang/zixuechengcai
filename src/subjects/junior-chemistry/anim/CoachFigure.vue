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
      <rect x="0" y="0" width="640" :height="height" class="lc-bg cf9-bg" />

      <!-- 步骤卡片与连接线 -->
      <g v-for="(line, i) in lines" :key="i" class="cf9-node">
        <g v-if="i > 0" class="cf9-connector">
          <line
            x1="46"
            :y1="14 + (i - 1) * 56 + 42"
            x2="46"
            :y2="14 + i * 56"
            class="cf9-link"
            :class="{ 'cf9-link-on': i <= safeStep }"
          />
          <circle
            :cx="46"
            :cy="14 + (i - 1) * 56 + 42"
            r="3.5"
            class="cf9-flow"
            :class="{ 'cf9-flow-on': i === safeStep || (playing && i <= safeStep) }"
          />
        </g>

        <rect
          x="20"
          :y="14 + i * 56"
          width="600"
          height="42"
          rx="10"
          class="lc-panel cf9-card"
          :class="{
            'lc-panel-on': i === safeStep,
            'cf9-card-on': i === safeStep,
            'cf9-card-done': i < safeStep
          }"
        />
        <circle
          cx="46"
          :cy="35 + i * 56"
          r="11"
          class="lc-blue cf9-num"
          :class="{ 'cf9-num-on': i === safeStep }"
        />
        <text
          x="46"
          :y="39 + i * 56"
          text-anchor="middle"
          font-size="11"
          font-weight="700"
          class="lc-white cf9-num-text"
        >
          {{ i + 1 }}
        </text>
        <text x="70" :y="40 + i * 56" class="lc-text cf9-label" font-size="13">{{ line }}</text>
        <circle
          v-if="i === safeStep"
          cx="604"
          :cy="35 + i * 56"
          r="4"
          class="cf9-pulse"
          :class="{ 'cf9-pulse-play': playing }"
        />
      </g>

      <!-- 随步骤推进的进度条与流动粒子 -->
      <rect x="36" :y="height - 20" width="568" height="7" rx="3.5" class="cf9-track" />
      <rect
        x="36"
        :y="height - 20"
        :width="progressWidth"
        height="7"
        rx="3.5"
        class="cf9-fill"
      />
      <circle
        :cx="particleX"
        :cy="height - 16.5"
        r="5"
        class="cf9-beam"
        :class="{ 'cf9-beam-play': playing }"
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
.cf9-bg {
  fill: var(--jc9-bg, #0b1220);
}
.cf9-card {
  fill: var(--jc9-panel, #0f172a);
  stroke: var(--jc9-border, #334155);
  stroke-width: 1.5;
  transition: stroke 0.2s, fill 0.2s;
}
.cf9-card-on {
  fill: var(--jc9-panel-on, #172554);
  stroke: var(--jc9-blue, #3b82f6);
  stroke-width: 2;
}
.cf9-card-done {
  stroke: var(--jc9-green, #22c55e);
}
.cf9-num {
  fill: var(--jc9-blue, #3b82f6);
  transition: fill 0.2s;
}
.cf9-num-on {
  fill: var(--jc9-amber, #f59e0b);
}
.cf9-num-text {
  fill: var(--jc9-on-accent, #ffffff);
}
.cf9-label {
  fill: var(--jc9-text, #e2e8f0);
}
.cf9-link {
  stroke: var(--jc9-border, #334155);
  stroke-width: 2;
  stroke-dasharray: 4 4;
}
.cf9-link-on {
  stroke: var(--jc9-blue, #3b82f6);
}
.cf9-flow {
  fill: var(--jc9-amber, #f59e0b);
  opacity: 0.25;
}
.cf9-flow-on {
  opacity: 1;
  animation: cf9-drop 1.4s ease-in-out infinite;
}
.cf9-pulse {
  fill: var(--jc9-amber, #f59e0b);
  opacity: 0.85;
}
.cf9-pulse-play {
  animation: cf9-blink 1s ease-in-out infinite;
}
.cf9-track {
  fill: var(--jc9-border, #334155);
}
.cf9-fill {
  fill: var(--jc9-blue, #3b82f6);
  transition: width 0.18s linear;
}
.cf9-beam {
  fill: var(--jc9-amber, #f59e0b);
}
.cf9-beam-play {
  animation: cf9-blink 0.9s ease-in-out infinite;
}
@keyframes cf9-drop {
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
@keyframes cf9-blink {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 1;
  }
}
</style>
