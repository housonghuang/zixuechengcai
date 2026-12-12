<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import { getChapter, getLesson, getSubject } from '../registry'
import AnimHost from '../components/AnimHost.vue'
import ExerciseList from '../components/ExerciseList.vue'
import EquationPanel from '../components/EquationPanel.vue'

const MindMap = defineAsyncComponent(() => import('../components/MindMap.vue'))

const route = useRoute()
const subjectId = computed(() => String(route.params.subjectId))
const subject = computed(() => getSubject(subjectId.value))
const chapter = computed(() => getChapter(subjectId.value, String(route.params.chapterId)))
const lesson = computed(() =>
  getLesson(subjectId.value, String(route.params.chapterId), String(route.params.lessonId))
)
const html = computed(() => (lesson.value ? (marked.parse(lesson.value.body) as string) : ''))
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

    <article class="md" v-html="html"></article>

    <EquationPanel v-if="lesson.equations?.length" :equations="lesson.equations" />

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
.empty {
  color: #94a3b8;
}
</style>
