<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { subjects, getSubject } from './core/registry'

const route = useRoute()

const activeId = computed(() => {
  const id = String(route.params.subjectId || '')
  return getSubject(id) ? id : ''
})
const active = computed(() => (activeId.value ? getSubject(activeId.value) : undefined))

const open = reactive<Record<string, boolean>>({})
watch(
  () => active.value?.id,
  () => {
    if (active.value?.chapters[0]) open[active.value.chapters[0].id] = true
  },
  { immediate: true }
)

function toggle(id: string) {
  open[id] = !open[id]
}
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <RouterLink to="/" class="brand">📚 自学成才</RouterLink>

      <div class="subjects">
        <RouterLink
          v-for="s in subjects"
          :key="s.id"
          :to="`/${s.id}`"
          class="pill"
          :class="{ on: activeId === s.id }"
          :style="{ '--c': s.color }"
        >
          <span class="pill-icon">{{ s.icon }}</span>
          <span>{{ s.name }}</span>
        </RouterLink>
      </div>

      <nav v-if="active" class="tree">
        <div v-for="ch in active.chapters" :key="ch.id" class="ch">
          <button class="ch-btn" @click="toggle(ch.id)">
            <span class="ch-title">{{ ch.title }}</span>
            <span class="chev">{{ open[ch.id] ? '▾' : '▸' }}</span>
          </button>
          <ul v-show="open[ch.id]" class="lessons">
            <li v-for="l in ch.lessons" :key="l.id">
              <RouterLink :to="`/${active.id}/${ch.id}/${l.id}`">{{ l.title }}</RouterLink>
            </li>
          </ul>
        </div>
      </nav>
      <p v-else class="hint">选择一个学科查看目录</p>
    </aside>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 286px;
  flex: 0 0 286px;
  background: #0b1220;
  border-right: 1px solid #1e293b;
  padding: 20px 12px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.brand {
  display: block;
  font-weight: 800;
  color: #e2e8f0;
  text-decoration: none;
  font-size: 16px;
  padding: 0 10px 14px;
}
.subjects {
  display: flex;
  gap: 6px;
  padding: 0 6px 14px;
  flex-wrap: wrap;
  border-bottom: 1px solid #1e293b;
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: #94a3b8;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #1e293b;
  transition: 0.2s;
}
.pill:hover {
  color: #e2e8f0;
  border-color: #334155;
}
.pill.on {
  color: #fff;
  background: color-mix(in srgb, var(--c) 24%, transparent);
  border-color: var(--c);
}
.pill-icon {
  font-size: 14px;
}
.tree {
  padding-top: 12px;
}
.ch + .ch {
  margin-top: 6px;
}
.ch-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: none;
  border: 0;
  color: #cbd5e1;
  font-size: 13.5px;
  font-weight: 700;
  padding: 9px 10px;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
}
.ch-btn:hover {
  background: #1e293b;
}
.chev {
  color: #64748b;
}
.lessons {
  list-style: none;
  margin: 2px 0 0;
  padding: 0 0 0 8px;
}
.lessons a {
  display: block;
  color: #94a3b8;
  text-decoration: none;
  font-size: 13px;
  padding: 7px 12px;
  border-radius: 8px;
  border-left: 2px solid transparent;
}
.lessons a:hover {
  color: #e2e8f0;
  background: #1e293b;
}
.lessons a.router-link-active {
  color: #60a5fa;
  background: #172554;
  border-left-color: #3b82f6;
}
.hint {
  color: #64748b;
  font-size: 13px;
  padding: 16px 10px;
}
.content {
  flex: 1;
  min-width: 0;
  padding: 32px 40px 64px;
  max-width: 1000px;
}
@media (max-width: 820px) {
  .layout {
    flex-direction: column;
  }
  .sidebar {
    width: auto;
    flex: none;
    height: auto;
    position: static;
    border-right: 0;
    border-bottom: 1px solid #1e293b;
  }
  .content {
    padding: 22px 18px 48px;
  }
}
</style>
