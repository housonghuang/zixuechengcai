<script setup lang="ts">
import { PLAYBACK_SPEEDS, formatPlaybackSpeed } from '../playback'

withDefaults(defineProps<{ modelValue?: number }>(), { modelValue: 1 })
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <div class="speed-control" role="group" aria-label="播放倍速">
    <span class="speed-label">倍速</span>
    <div class="speed-buttons">
      <button
        v-for="s in PLAYBACK_SPEEDS"
        :key="s"
        type="button"
        :class="{ on: modelValue === s }"
        :aria-pressed="modelValue === s"
        @click="emit('update:modelValue', s)"
      >
        {{ formatPlaybackSpeed(s) }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.speed-control {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.speed-label {
  font-size: 12px;
  color: #94a3b8;
}
.speed-buttons {
  display: inline-flex;
  gap: 4px;
  flex-wrap: wrap;
}
.speed-buttons button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 10px;
  font-size: 12px;
  cursor: pointer;
}
.speed-buttons button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
</style>
