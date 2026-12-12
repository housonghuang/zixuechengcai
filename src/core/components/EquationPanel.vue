<script setup lang="ts">
import { ref } from 'vue'
import type { EquationPair } from '../types'

defineProps<{ equations: EquationPair[] }>()

const showMolecular = ref(false)
</script>

<template>
  <section class="eq-panel">
    <div class="head">
      <span class="title">🧪 方程式对照</span>
      <button class="toggle" @click="showMolecular = !showMolecular">
        {{ showMolecular ? '显示离子方程式' : '显示普通方程式' }}
      </button>
    </div>

    <p class="hint">
      默认显示<b>离子方程式</b>；当前为
      <b>{{ showMolecular ? '普通（化学）方程式' : '离子方程式' }}</b>。
    </p>

    <ul class="list">
      <li v-for="(e, i) in equations" :key="i">
        <div class="eq" :class="{ molecular: showMolecular }">
          {{ showMolecular ? e.molecular : e.ionic }}
        </div>
        <div v-if="e.note" class="note">{{ e.note }}</div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.eq-panel {
  margin: 20px 0;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
}
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.toggle {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 9px;
  padding: 7px 14px;
  font-size: 12.5px;
  cursor: pointer;
  transition: 0.2s;
}
.toggle:hover {
  background: #475569;
}
.hint {
  font-size: 12px;
  color: #94a3b8;
  margin: 8px 0 0;
}
.hint b {
  color: #fbbf24;
}
.list {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: grid;
  gap: 8px;
}
.list li {
  background: #0b1220;
  border: 1px solid #1e3a8a;
  border-radius: 10px;
  padding: 10px 14px;
}
.eq {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.8;
  color: #7dd3fc;
  transition: color 0.2s;
}
.eq.molecular {
  color: #c4b5fd;
}
.note {
  margin-top: 4px;
  font-size: 11.5px;
  color: #94a3b8;
}
</style>
