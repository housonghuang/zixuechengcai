<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getChaptersForGrade, getSubject } from '../registry'
import { getGrade } from '../grades'

const route = useRoute()
const gradeId = computed(() => String(route.params.gradeId))
const grade = computed(() => getGrade(gradeId.value))
const subject = computed(() => getSubject(String(route.params.subjectId)))
const chapters = computed(() =>
  subject.value ? getChaptersForGrade(subject.value.id, gradeId.value) : []
)
</script>

<template>
  <div v-if="subject && chapters.length">
    <div class="crumb">
      <RouterLink :to="`/${gradeId}`">{{ grade?.short ?? gradeId }}</RouterLink>
      <span>/</span>
      <span>{{ subject.name }}</span>
    </div>

    <h1 class="page-title">{{ subject.icon }} {{ subject.name }}</h1>
    <p class="page-sub">{{ grade?.name }} · {{ subject.description }}</p>

    <RouterLink
      v-if="subject.exercises && Object.keys(subject.exercises).length"
      class="paper-link"
      :to="`/${gradeId}/${subject.id}/paper`"
    >
      <span class="paper-icon">📄</span>
      <span class="paper-name">整卷限时训练</span>
      <span class="paper-meta">
        {{ subject.id === 'primary-math' || subject.id === 'primary-math-2' ? '填空/选择/计算/解决问题 · 60 分钟' : subject.id === 'junior-chemistry' || subject.id === 'junior-chemistry-2' ? '单选/填空/实验与计算 · 60 分钟 · 满分 100' : subject.id === 'junior-biology' || subject.id === 'junior-biology-2' || subject.id === 'junior-biology-3' || subject.id === 'junior-biology-4' ? '单选/非选择 · 75 分钟 · 满分 100' : subject.id === 'junior-math' || subject.id === 'junior-math-2' || subject.id === 'junior-math-3' || subject.id === 'junior-math-4' || subject.id === 'junior-math-5' || subject.id === 'junior-math-6' ? '单选/填空/解答 · 120 分钟 · 满分 100' : subject.id === 'junior-physics-3' || subject.id === 'junior-physics-4' || subject.id === 'junior-physics-5' ? '单选/填空/实验/计算 · 80 分钟 · 满分 100' : subject.id === 'math-2' || subject.id === 'math-3' || subject.id === 'math-4' ? '单选/多选/填空/解答 · 120 分钟 · 满分 150' : '按高考难度比例 · 含综合大题' }}
      </span>
      <span class="paper-arrow">→</span>
    </RouterLink>

    <RouterLink
      v-if="subject.exercises && Object.keys(subject.exercises).length"
      class="paper-link knowledge-link"
      :to="`/${gradeId}/${subject.id}/knowledge`"
    >
      <span class="paper-icon">🧠</span>
      <span class="paper-name">知识点总览</span>
      <span class="paper-meta">按知识点搜题 · 查看薄弱点</span>
      <span class="paper-arrow">→</span>
    </RouterLink>

    <div class="chapters">
      <RouterLink
        v-for="ch in chapters"
        :key="ch.id"
        :to="`/${gradeId}/${subject.id}/${ch.id}`"
        class="chapter"
      >
        <div class="t">{{ ch.title }}</div>
        <div class="s">{{ ch.summary }}</div>
        <div class="m">{{ ch.lessons.length }} 节 →</div>
      </RouterLink>
    </div>
  </div>
  <div v-else class="empty">该年级下暂无此学科内容。</div>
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
.chapters {
  display: grid;
  gap: 12px;
  margin-top: 22px;
  max-width: 760px;
}
.chapter {
  display: block;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 16px 18px;
  text-decoration: none;
  color: inherit;
  transition: 0.2s;
}
.chapter:hover {
  border-color: #3b82f6;
  transform: translateX(3px);
}
.t {
  font-weight: 700;
  color: #e2e8f0;
  font-size: 15px;
}
.s {
  font-size: 13px;
  color: #94a3b8;
  margin-top: 6px;
  line-height: 1.7;
}
.m {
  margin-top: 10px;
  font-size: 12px;
  color: #60a5fa;
}
.paper-link {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 760px;
  margin-top: 16px;
  background: #1e293b;
  border: 1px dashed #92400e;
  border-radius: 14px;
  padding: 16px 18px;
  text-decoration: none;
  color: #fbbf24;
  transition: 0.2s;
}
.paper-link:hover {
  border-color: #f59e0b;
  background: #2a1a0a;
  transform: translateX(3px);
}
.knowledge-link {
  border-color: #1e3a8a;
  color: #93c5fd;
}
.knowledge-link:hover {
  border-color: #3b82f6;
  background: #172554;
}
.paper-icon {
  font-size: 18px;
}
.paper-name {
  font-weight: 700;
}
.paper-meta {
  margin-left: auto;
  font-size: 12px;
  color: #94a3b8;
}
.paper-arrow {
  color: #64748b;
}
.empty {
  color: #94a3b8;
}
</style>
