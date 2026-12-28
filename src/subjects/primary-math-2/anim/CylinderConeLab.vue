<script setup lang="ts">
import { ref } from 'vue'
import CylinderCone from './CylinderCone.vue'
import CylinderNet from './CylinderNet.vue'
import CylinderSurface from './CylinderSurface.vue'
import CylinderVolume from './CylinderVolume.vue'
import ConeSurface from './ConeSurface.vue'
import ConeVolume from './ConeVolume.vue'

type CylinderConeTab =
  | 'cylinder-know'
  | 'cylinder-net'
  | 'cylinder-surface'
  | 'cylinder-volume'
  | 'cone-know'
  | 'cone-surface'
  | 'cone-volume'

const props = defineProps<{ initialTab?: CylinderConeTab }>()

const TABS: { key: CylinderConeTab; label: string }[] = [
  { key: 'cylinder-know', label: '圆柱的认识' },
  { key: 'cylinder-net', label: '圆柱侧面展开图' },
  { key: 'cylinder-surface', label: '圆柱的表面积' },
  { key: 'cylinder-volume', label: '圆柱的体积' },
  { key: 'cone-know', label: '圆锥的认识' },
  { key: 'cone-surface', label: '圆锥的表面积' },
  { key: 'cone-volume', label: '圆锥的体积' }
]

const tab = ref<CylinderConeTab>(props.initialTab ?? 'cylinder-know')
</script>

<template>
  <div class="player cylinder-cone-lab">
    <div class="head">
      <span class="title">圆柱与圆锥 · 动态演示</span>
      <span class="sub">认识图形、展开侧面、割补推导，点击标签切换不同演示</span>
    </div>

    <div class="tabs lab-tabs">
      <button
        v-for="t in TABS"
        :key="t.key"
        type="button"
        :class="{ on: tab === t.key }"
        @click="tab = t.key"
      >
        {{ t.label }}
      </button>
    </div>

    <div class="lab-body">
      <CylinderCone v-if="tab === 'cylinder-know'" key="cyl-know" initial-tab="cylinder" hide-tabs />
      <CylinderNet v-else-if="tab === 'cylinder-net'" key="cyl-net" />
      <CylinderSurface v-else-if="tab === 'cylinder-surface'" key="cyl-surface" />
      <CylinderVolume v-else-if="tab === 'cylinder-volume'" key="cyl-volume" />
      <CylinderCone v-else-if="tab === 'cone-know'" key="cone-know" initial-tab="cone" hide-tabs />
      <ConeSurface v-else-if="tab === 'cone-surface'" key="cone-surface" />
      <ConeVolume v-else-if="tab === 'cone-volume'" key="cone-volume" />
    </div>
  </div>
</template>

<style scoped>
.cylinder-cone-lab { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.lab-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.lab-tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.lab-tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.lab-body { margin-top: 4px; }
.lab-body :deep(.player) { background: transparent !important; border: none !important; border-radius: 0 !important; padding: 0 !important; margin: 0 !important; }
</style>
