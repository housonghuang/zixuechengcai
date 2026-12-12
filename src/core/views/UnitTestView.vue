<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getChapter, getSubject } from '../registry'
import ExerciseList from '../components/ExerciseList.vue'

const route = useRoute()
const subject = computed(() => getSubject(String(route.params.subjectId)))
const chapter = computed(() =>
  getChapter(String(route.params.subjectId), String(route.params.chapterId))
)
</script>

<template>
  <div v-if="chapter && subject">
    <div class="crumb">
      <RouterLink :to="`/${subject.id}`">{{ subject.icon }} {{ subject.name }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${subject.id}/${chapter.id}`">{{ chapter.title }}</RouterLink>
      <span>/</span>
      <span>单元过关练习</span>
    </div>

    <h1 class="page-title">📝 单元过关练习</h1>
    <p class="page-sub">
      {{ chapter.title }} · {{ chapter.exercises?.length ?? 0 }} 道题 · 建议正确率 80% 以上
    </p>

    <ExerciseList
      v-if="chapter.exercises?.length"
      :exercises="chapter.exercises"
      :page-size="5"
      title="单元过关"
      :context="{
        subjectId,
        chapterId: chapter.id,
        lessonId: 'unit',
        lessonTitle: '单元过关练习'
      }"
    />
    <div v-else class="empty">本章暂未配置过关练习。</div>

    <div class="back">
      <RouterLink :to="`/${subject.id}/${chapter.id}`">← 返回本章目录</RouterLink>
    </div>
  </div>
  <div v-else class="empty">没有找到该章节。</div>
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
.back {
  margin-top: 28px;
}
.back a {
  color: #60a5fa;
  text-decoration: none;
  font-size: 13px;
}
.back a:hover {
  text-decoration: underline;
}
.empty {
  color: #94a3b8;
}
</style>
