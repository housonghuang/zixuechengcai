<script setup lang="ts">
defineProps<{ zoom: number }>()
defineEmits<{ 'zoom-in': []; 'zoom-out': []; reset: []; fit: [] }>()
</script>

<template>
  <div class="zoom-bar">
    <span class="hint">视图</span>
    <button type="button" aria-label="缩小" @click="$emit('zoom-out')">−</button>
    <span class="value">{{ Math.round(zoom * 100) }}%</span>
    <button type="button" aria-label="放大" @click="$emit('zoom-in')">+</button>
    <button type="button" class="fit" @click="$emit('fit')">适应图像</button>
    <button type="button" class="reset" @click="$emit('reset')">重置</button>
    <span class="tip">拖动可平移 · 滚轮 / 触控板缩放</span>
  </div>
</template>

<style scoped>
.zoom-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.hint {
  font-size: 11.5px;
  color: #64748b;
}
.value {
  min-width: 44px;
  text-align: center;
  font-size: 11.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
.zoom-bar button {
  min-width: 30px;
  height: 28px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid #334155;
  background: #0b1220;
  color: #cbd5e1;
  font-size: 13px;
  cursor: pointer;
}
.zoom-bar button:hover {
  border-color: #3b82f6;
  background: #172554;
  color: #dbeafe;
}
.zoom-bar button.fit {
  border-color: #1d4ed8;
  color: #93c5fd;
  font-size: 11.5px;
}
.zoom-bar button.reset {
  font-size: 11.5px;
}
.tip {
  font-size: 11px;
  color: #475569;
}
</style>
