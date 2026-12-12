<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getChapter, getSubject } from '../registry'
import { getGrade } from '../grades'
import ExerciseList from '../components/ExerciseList.vue'
import { useUnitResults, recordUnitResult } from '../storage/unitResults'

const route = useRoute()
const gradeId = computed(() => String(route.params.gradeId))
const grade = computed(() => getGrade(gradeId.value))
const subjectId = computed(() => String(route.params.subjectId))
const subject = computed(() => getSubject(subjectId.value))
const chapter = computed(() =>
  getChapter(subjectId.value, String(route.params.chapterId))
)

const resultKey = computed(
  () => `${gradeId.value}:${subjectId.value}:${route.params.chapterId}`
)
const results = useUnitResults()
const record = computed(() => results[resultKey.value])

function onFinish(r: { score: number; passed: boolean }) {
  recordUnitResult(resultKey.value, r.score, r.passed)
}
</script>

<template>
  <div v-if="chapter && subject">
    <div class="crumb">
      <RouterLink :to="`/${gradeId}`">{{ grade?.short ?? gradeId }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}`">{{ subject.icon }} {{ subject.name }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}/${chapter.id}`">{{ chapter.title }}</RouterLink>
      <span>/</span>
      <span>单元过关练习</span>
    </div>

    <h1 class="page-title">📝 单元过关练习</h1>
    <p class="page-sub">
      {{ chapter.title }} · 随机抽取最多 10 道 · 建议正确率 80% 以上
    </p>

    <div v-if="record" class="record">
      历史最佳 <b>{{ record.bestScore }}</b> 分 · 已练 {{ record.attempts }} 次 ·
      <span :class="record.passed ? 'pass' : 'fail'">{{ record.passed ? '已通过' : '未通过' }}</span>
    </div>

    <ExerciseList
      v-if="chapter.exercises?.length"
      :exercises="chapter.exercises"
      title="单元过关"
      exam-mode
      :exam-count="10"
      :pass-score="80"
      :context="{
        gradeId,
        subjectId,
        chapterId: chapter.id,
        lessonId: 'unit',
        lessonTitle: '单元过关练习'
      }"
      @finish="onFinish"
    />
    <div v-else class="empty">本章暂未配置过关练习。</div>

    <div class="back">
      <RouterLink :to="`/${gradeId}/${subject.id}/${chapter.id}`">← 返回本章目录</RouterLink>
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
.record {
  margin: 12px 0 4px;
  font-size: 12.5px;
  color: #94a3b8;
}
.record b {
  color: #fbbf24;
}
.record .pass {
  color: #86efac;
}
.record .fail {
  color: #fca5a5;
}
</style>
