<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ subject?: string }>()
defineEmits<{ insert: [text: string] }>()

const chemistryGroups = [
  ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'],
  ['⁺', '⁻', '²', '³', '⁴'],
  ['→', '⇌', '↑', '↓', 'Δ'],
  ['+', '=', '(', ')', '·']
]

const physicsGroups = [
  ['α', 'β', 'θ', 'μ', 'ω', 'Δ', 'π'],
  ['²', '³', '⁻¹', '√', '≈'],
  ['≤', '≥', '≠', '×', '÷'],
  ['+', '−', '=', '(', ')']
]

const mathGroups = [
  ['π', 'α', 'β', 'θ', 'ω', 'φ', 'Δ'],
  ['∈', '∉', '∪', '∩', '⊆', '⊇', '∅'],
  ['→', '∥', '⊥', '∠', '△', '·', '°'],
  ['≤', '≥', '≠', '≈', '∞', '√'],
  ['²', '³', '⁻¹', '×', '÷', '±', 'i'],
  ['+', '−', '=', '(', ')', '{', '}']
]

const isMath = computed(
  () =>
    props.subject === 'math' ||
    props.subject === 'math-2' ||
    props.subject === 'math-3' ||
    props.subject === 'math-4' ||
    props.subject === 'junior-math' ||
    props.subject === 'junior-math-2' ||
    props.subject === 'junior-math-3' ||
    props.subject === 'junior-math-4' ||
    props.subject === 'junior-math-5' ||
    props.subject === 'junior-math-6'
)

const groups = computed(() => {
  if (props.subject === 'chemistry' || props.subject === 'chemistry-2' || props.subject === 'chemistry-3' || props.subject === 'chemistry-4' || props.subject === 'junior-chemistry' || props.subject === 'junior-chemistry-2') return chemistryGroups
  if (props.subject === 'physics' || props.subject === 'physics-2' || props.subject === 'physics-3' || props.subject === 'physics-4' || props.subject === 'junior-physics-3' || props.subject === 'junior-physics-4' || props.subject === 'junior-physics-5') return physicsGroups
  if (isMath.value) return mathGroups
  return []
})

const label = computed(() => {
  if (props.subject === 'chemistry' || props.subject === 'chemistry-2' || props.subject === 'chemistry-3' || props.subject === 'chemistry-4' || props.subject === 'junior-chemistry' || props.subject === 'junior-chemistry-2') return '化学符号'
  if (props.subject === 'physics' || props.subject === 'physics-2' || props.subject === 'physics-3' || props.subject === 'physics-4' || props.subject === 'junior-physics-3' || props.subject === 'junior-physics-4' || props.subject === 'junior-physics-5') return '物理符号'
  if (isMath.value) return '数学符号'
  return '符号'
})
</script>

<template>
  <div v-if="groups.length" class="pad" role="toolbar" :aria-label="label">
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
