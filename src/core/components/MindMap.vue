<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Transformer } from 'markmap-lib'
import { Markmap } from 'markmap-view'
import { useTheme } from '../storage/theme'

const props = defineProps<{ markdown: string; height?: number; title?: string }>()

const { resolved } = useTheme()

const wrapRef = ref<HTMLDivElement | null>(null)
const svgRef = ref<SVGSVGElement | null>(null)

const transformer = new Transformer()
const palette = ['#60a5fa', '#34d399', '#fbbf24', '#f472b6', '#a78bfa', '#22d3ee']

let mm: Markmap | null = null
let observer: ResizeObserver | null = null
let resizeTimer: number | undefined

async function render() {
  if (!svgRef.value) return
  const { root } = transformer.transform(props.markdown)
  if (!mm) {
    mm = Markmap.create(
      svgRef.value,
      {
        autoFit: true,
        duration: 250,
        initialExpandLevel: 2,
        maxWidth: 280,
        spacingHorizontal: 72,
        spacingVertical: 10,
        paddingX: 12,
        color: (node: any) => palette[(node.state?.depth ?? 0) % palette.length]
      },
      root
    )
  } else {
    await mm.setData(root)
  }
  window.setTimeout(() => mm?.fit(), 80)
}

function fit() {
  mm?.fit()
}

onMounted(() => {
  render()
  if (wrapRef.value) {
    observer = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => mm?.fit(), 200)
    })
    observer.observe(wrapRef.value)
  }
})

watch(
  () => props.markdown,
  () => render()
)

onBeforeUnmount(() => {
  observer?.disconnect()
  window.clearTimeout(resizeTimer)
  mm?.destroy()
  mm = null
})
</script>

<template>
  <div ref="wrapRef" class="mindmap" :class="{ 'markmap-dark': resolved === 'dark' }">
    <div class="mm-head">
      <span class="mm-title">{{ title ?? '🧠 章节思维导图' }}</span>
      <button class="mm-btn" @click="fit">适应视图</button>
    </div>
    <svg ref="svgRef" :style="{ height: (height ?? 520) + 'px' }"></svg>
    <p class="mm-hint">点击节点展开 / 收起，拖动平移，滚轮或双指缩放。</p>
  </div>
</template>

<style scoped>
.mindmap {
  margin: 20px 0;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 12px;
}
.mm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 6px 8px;
}
.mm-title {
  color: #93c5fd;
  font-weight: 700;
  font-size: 14px;
}
.mm-btn {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
}
.mm-btn:hover {
  background: #475569;
}
.mindmap svg {
  width: 100%;
  display: block;
  border-radius: 10px;
}
.mm-hint {
  color: #64748b;
  font-size: 11.5px;
  margin: 8px 4px 0;
}
</style>
