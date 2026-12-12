<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { getChapter, getSubject } from '../registry'
import { getGrade } from '../grades'

const MindMap = defineAsyncComponent(() => import('../components/MindMap.vue'))

const route = useRoute()
const gradeId = computed(() => String(route.params.gradeId))
const grade = computed(() => getGrade(gradeId.value))
const subject = computed(() => getSubject(String(route.params.subjectId)))
const chapter = computed(() =>
  getChapter(String(route.params.subjectId), String(route.params.chapterId))
)
</script>

<template>
  <div v-if="chapter && subject">
    <div class="crumb">
      <RouterLink :to="`/${gradeId}`">{{ grade?.short ?? gradeId }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}`">{{ subject.icon }} {{ subject.name }}</RouterLink>
      <span>/</span>
      <span>{{ chapter.title }}</span>
    </div>

    <h1 class="page-title">{{ chapter.title }}</h1>
    <p class="page-sub">{{ chapter.summary }}</p>

    <MindMap v-if="chapter.mindmap" :markdown="chapter.mindmap" />

    <ul class="lessons">
      <li v-for="l in chapter.lessons" :key="l.id" class="li-anim">
        <RouterLink :to="`/${gradeId}/${subject.id}/${chapter.id}/${l.id}`">
          <span class="dot"></span>
          <span class="name">{{ l.title }}</span>
          <span v-if="l.anims?.length" class="has-anim">含动画</span>
          <span class="arrow">→</span>
        </RouterLink>
      </li>
    </ul>

    <RouterLink
      v-if="chapter.exercises?.length"
      class="unit-link"
      :to="`/${gradeId}/${subject.id}/${chapter.id}/unit`"
    >
      <span class="unit-dot"></span>
      <span class="unit-name">📝 单元过关练习</span>
      <span class="unit-meta">{{ chapter.exercises.length }} 题</span>
      <span class="arrow">→</span>
    </RouterLink>
  </div>
  <div v-else class="empty">没有找到该章节。</div>
</template>

<style scoped>
.crumb {
  font-size: 12px;
  color: #64748b;
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.crumb a {
  color: #60a5fa;
  text-decoration: none;
}
.lessons {
  list-style: none;
  padding: 0;
  margin: 22px 0 0;
}
.lessons li + li {
  margin-top: 10px;
}
.lessons a {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 14px 18px;
  text-decoration: none;
  color: #e2e8f0;
  transition: 0.2s;
}
.lessons a:hover {
  border-color: #3b82f6;
  transform: translateX(3px);
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3b82f6;
}
.name {
  flex: 1;
  font-weight: 600;
}
.has-anim {
  font-size: 11px;
  color: #fbbf24;
  border: 1px solid #92400e;
  background: #451a03;
  padding: 2px 8px;
  border-radius: 999px;
}
.arrow {
  color: #64748b;
}
.empty {
  color: #94a3b8;
}
.unit-link {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 14px;
  background: #1e293b;
  border: 1px dashed #92400e;
  border-radius: 12px;
  padding: 14px 18px;
  text-decoration: none;
  color: #fbbf24;
  transition: 0.2s;
}
.unit-link:hover {
  border-color: #f59e0b;
  background: #2a1a0a;
  transform: translateX(3px);
}
.unit-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #f59e0b;
}
.unit-name {
  font-weight: 700;
}
.unit-meta {
  font-size: 12px;
  color: #94a3b8;
  margin-left: auto;
}
</style>
