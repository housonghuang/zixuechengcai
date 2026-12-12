<script setup lang="ts">
defineEmits<{ insert: [text: string] }>()

const groups = [
  ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'],
  ['⁺', '⁻', '²', '³', '⁴'],
  ['→', '⇌', '↑', '↓', 'Δ'],
  ['+', '=', '(', ')', '·']
]
</script>

<template>
  <div class="pad" role="toolbar" aria-label="化学符号">
    <span v-for="(g, i) in groups" :key="i" class="group">
      <button
        v-for="s in g"
        :key="s"
        type="button"
        class="key"
        @pointerdown.prevent="$emit('insert', s)"
      >
        {{ s }}
      </button>
    </span>
  </div>
</template>

<style scoped>
.pad {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
  padding: 8px;
  background: #0b1220;
  border: 1px solid #1e3a8a;
  border-radius: 10px;
}
.group {
  display: inline-flex;
  gap: 4px;
  padding-right: 8px;
  border-right: 1px solid #1e293b;
}
.group:last-child {
  border-right: 0;
  padding-right: 0;
}
.key {
  min-width: 30px;
  height: 30px;
  padding: 0 6px;
  border-radius: 7px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #e2e8f0;
  font-size: 14px;
  cursor: pointer;
  touch-action: manipulation;
}
.key:hover {
  border-color: #3b82f6;
  background: #172554;
}
.key:active {
  background: #1d4ed8;
  color: #fff;
}
</style>
