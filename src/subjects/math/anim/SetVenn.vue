<script setup lang="ts">
import { computed, ref } from 'vue'

type Op = 'intersection' | 'union' | 'onlyA' | 'complementA'

const op = ref<Op>('intersection')

const OPS: { id: Op; label: string; formula: string }[] = [
  { id: 'intersection', label: '交集', formula: 'A ∩ B' },
  { id: 'union', label: '并集', formula: 'A ∪ B' },
  { id: 'onlyA', label: 'A 中不在 B', formula: 'A ∩ (∁U B)' },
  { id: 'complementA', label: 'A 的补集', formula: '∁U A' }
]

const current = computed(() => OPS.find((o) => o.id === op.value)!)

const description = computed(() => {
  switch (op.value) {
    case 'intersection':
      return '阴影部分是既属于 A 又属于 B 的元素。'
    case 'union':
      return '阴影部分是至少属于 A 或 B 中一个的元素。'
    case 'onlyA':
      return '阴影部分是属于 A 但不属于 B 的元素。'
    case 'complementA':
      return '阴影部分是全集中不属于 A 的元素。'
  }
})
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">集合运算 · Venn 图</span>
      <span class="sub">{{ current.formula }}</span>
    </div>

    <div class="tabs">
      <button v-for="o in OPS" :key="o.id" :class="{ on: op === o.id }" @click="op = o.id">
        {{ o.label }}
      </button>
    </div>

    <svg viewBox="0 0 520 300" role="img" aria-label="集合韦恩图">
      <defs>
        <clipPath id="clip-b">
          <circle cx="300" cy="150" r="85" />
        </clipPath>
      </defs>

      <rect x="30" y="30" width="460" height="240" rx="12" fill="#0b1220" stroke="#475569" stroke-width="1.5" />
      <text x="42" y="52" font-size="13" fill="#94a3b8">U</text>

      <!-- 全集底色 -->
      <rect
        v-if="op === 'complementA'"
        x="30"
        y="30"
        width="460"
        height="240"
        rx="12"
        fill="#3b82f6"
        opacity="0.35"
      />

      <!-- 并集：两个圆都填 -->
      <template v-if="op === 'union'">
        <circle cx="220" cy="150" r="85" fill="#3b82f6" opacity="0.35" />
        <circle cx="300" cy="150" r="85" fill="#3b82f6" opacity="0.35" />
      </template>

      <!-- 交集：A 被 B 裁剪 -->
      <circle
        v-if="op === 'intersection'"
        cx="220"
        cy="150"
        r="85"
        fill="#3b82f6"
        opacity="0.45"
        clip-path="url(#clip-b)"
      />

      <!-- A 中不在 B：A 填色，再用背景色盖住 B -->
      <template v-if="op === 'onlyA'">
        <circle cx="220" cy="150" r="85" fill="#3b82f6" opacity="0.4" />
        <circle cx="300" cy="150" r="85" fill="#0b1220" />
      </template>

      <!-- 补集：A 用背景色挖空 -->
      <circle
        v-if="op === 'complementA'"
        cx="220"
        cy="150"
        r="85"
        fill="#0b1220"
      />

      <circle cx="220" cy="150" r="85" fill="none" stroke="#60a5fa" stroke-width="2" />
      <circle cx="300" cy="150" r="85" fill="none" stroke="#f472b6" stroke-width="2" />

      <text x="170" y="155" font-size="18" fill="#bfdbfe" font-weight="700">A</text>
      <text x="330" y="155" font-size="18" fill="#fbcfe8" font-weight="700">B</text>
    </svg>

    <div class="desc">{{ description }}</div>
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
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12.5px;
  color: #fbbf24;
  font-family: Consolas, 'Courier New', monospace;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
}
.desc {
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
}
</style>
