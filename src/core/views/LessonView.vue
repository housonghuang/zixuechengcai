<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import { getChapter, getLesson, getSubject } from '../registry'
import AnimHost from '../components/AnimHost.vue'
import ExerciseList from '../components/ExerciseList.vue'

const MindMap = defineAsyncComponent(() => import('../components/MindMap.vue'))

const route = useRoute()
const subjectId = computed(() => String(route.params.subjectId))
const subject = computed(() => getSubject(subjectId.value))
const chapter = computed(() => getChapter(subjectId.value, String(route.params.chapterId)))
const lesson = computed(() =>
  getLesson(subjectId.value, String(route.params.chapterId), String(route.params.lessonId))
)

const articleRef = ref<HTMLElement | null>(null)
const showMolecular = ref(false)

function escapeAttr(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

const html = computed(() => {
  if (!lesson.value) return ''
  let out = marked.parse(lesson.value.body) as string
  for (const pair of lesson.value.equations ?? []) {
    if (!pair.molecular) continue
    const span =
      `<span class="eq-pair" data-ionic="${escapeAttr(pair.ionic)}" ` +
      `data-molecular="${escapeAttr(pair.molecular)}">${escapeHtml(pair.ionic)}</span>`
    out = out.split(pair.molecular).join(span)
  }
  return out
})

const hasEqPairs = computed(() => html.value.includes('class="eq-pair"'))

async function applyEqMode() {
  await nextTick()
  const root = articleRef.value
  if (!root) return
  root.querySelectorAll<HTMLElement>('.eq-pair').forEach((el) => {
    const text = showMolecular.value ? el.dataset.molecular : el.dataset.ionic
    if (text) el.textContent = text
  })
}

function toggleEq() {
  showMolecular.value = !showMolecular.value
  applyEqMode()
}

watch(html, () => {
  applyEqMode()
})

onMounted(() => {
  applyEqMode()
})

const exercises = computed(() => {
  const id = String(route.params.lessonId)
  return getSubject(subjectId.value)?.exercises?.[id] ?? []
})
</script>

<template>
  <div v-if="lesson && chapter && subject">
    <div class="crumb">
      <RouterLink :to="`/${subject.id}`">{{ subject.name }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${subject.id}/${chapter.id}`">{{ chapter.title }}</RouterLink>
      <span>/</span>
      <span>{{ lesson.title }}</span>
    </div>

    <h1 class="page-title">{{ lesson.title }}</h1>

    <MindMap
      v-if="lesson.mindmap"
      :markdown="lesson.mindmap"
      :height="360"
      title="🧠 本节思维导图"
    />

    <div v-if="hasEqPairs" class="eq-switch">
      <span class="eq-switch-label">方程式显示</span>
      <button class="eq-switch-btn" @click="toggleEq">
        {{ showMolecular ? '显示离子方程式' : '显示普通方程式' }}
      </button>
    </div>

    <article ref="articleRef" class="md" v-html="html"></article>

    <AnimHost v-for="a in lesson.anims" :key="a" :subject-id="subjectId" :name="a" />

    <ExerciseList v-if="exercises.length" :exercises="exercises" />
  </div>
  <div v-else class="empty">没有找到该内容。</div>
</template>

<style scoped>
.crumb {
  font-size: 12px;
  color: #64748b;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.crumb a {
  color: #60a5fa;
  text-decoration: none;
}
.eq-switch {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 14px 0 2px;
  font-size: 12.5px;
  color: #94a3b8;
}
.eq-switch-btn {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
  transition: 0.2s;
}
.eq-switch-btn:hover {
  background: #475569;
}
.md :deep(.eq-pair) {
  font-family: Consolas, 'Courier New', monospace;
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(59, 130, 246, 0.35);
  border-radius: 6px;
  padding: 1px 6px;
  color: #7dd3fc;
  line-height: 1.6;
}
.empty {
  color: #94a3b8;
}
</style>
