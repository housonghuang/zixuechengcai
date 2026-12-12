<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getSubject } from '../registry'
import { getGrade } from '../grades'
import ExerciseList from '../components/ExerciseList.vue'
import { buildFullPaper, getPaperSpec } from '../paper'
import type { Exercise } from '../types'
import { useUnitResults, recordUnitResult, updateUnitScore } from '../storage/unitResults'

const route = useRoute()
const gradeId = computed(() => String(route.params.gradeId))
const grade = computed(() => getGrade(gradeId.value))
const subjectId = computed(() => String(route.params.subjectId))
const subject = computed(() => getSubject(subjectId.value))
const spec = computed(() => getPaperSpec(subjectId.value))

const paper = ref<Exercise[]>([])
const paperKey = ref(0)

const resultKey = computed(() => `${gradeId.value}:${subjectId.value}:paper`)
const results = useUnitResults()
const record = computed(() => results[resultKey.value])

function regenerate() {
  if (!subject.value) return
  paper.value = buildFullPaper(subject.value)
  paperKey.value += 1
}

regenerate()

function onFinish(r: { score: number; passed: boolean }) {
  recordUnitResult(resultKey.value, r.score, r.passed)
}

function onUpdate(r: { score: number; passed: boolean }) {
  updateUnitScore(resultKey.value, r.score, r.passed)
}

const minutes = computed(() => Math.round(spec.value.durationSec / 60))
const shortCount = computed(
  () => paper.value.filter((e) => e.type === 'short' && !e.autoGradable).length
)
const objectiveCount = computed(() => paper.value.length - shortCount.value)
</script>

<template>
  <div v-if="subject && paper.length">
    <div class="crumb">
      <RouterLink :to="`/${gradeId}`">{{ grade?.short ?? gradeId }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}`">{{ subject.icon }} {{ subject.name }}</RouterLink>
      <span>/</span>
      <span>整卷限时训练</span>
    </div>

    <h1 class="page-title">📄 整卷限时训练</h1>
    <p class="page-sub">
      {{ grade?.name }} · {{ subject.name }} · {{ paper.length }} 题 · {{ minutes }} 分钟 · 满分 100
    </p>

    <div class="blueprint">
      <span class="bp-title">难度配比（约 3:5:2）</span>
      <span class="bp d1">基础 {{ spec.basic }}</span>
      <span class="bp d2">中档 {{ spec.medium }}</span>
      <span class="bp d3">拔高 {{ spec.hard }}</span>
      <span class="bp types">客观题 {{ objectiveCount }} + 综合大题 {{ shortCount }}</span>
    </div>

    <p class="paper-note">
      按高考常见难度比例组卷，覆盖单选、多选、判断、填空与多问综合大题。综合大题交卷后对照参考答案自评，自评结果计入总分。
    </p>

    <div v-if="record" class="record">
      历史最佳 <b>{{ record.bestScore }}</b> 分 · 已练 {{ record.attempts }} 次 ·
      <span :class="record.passed ? 'pass' : 'fail'">{{ record.passed ? '已达标' : '未达标' }}</span>
    </div>

    <div class="paper-actions">
      <button class="btn-regenerate" @click="regenerate">换一套卷</button>
      <span class="hint">交卷前可随时重新组卷；交卷后也可“再做一次”。</span>
    </div>

    <ExerciseList
      :key="paperKey"
      :exercises="paper"
      title="整卷限时训练"
      exam-mode
      paper-mode
      :exam-count="paper.length"
      :duration-sec="spec.durationSec"
      :pass-score="60"
      :context="{
        gradeId,
        subjectId,
        chapterId: 'paper',
        lessonId: 'paper',
        lessonTitle: '整卷限时训练'
      }"
      @finish="onFinish"
      @update="onUpdate"
    />

    <div class="back">
      <RouterLink :to="`/${gradeId}/${subject.id}`">← 返回{{ subject.name }}目录</RouterLink>
    </div>
  </div>
  <div v-else class="empty">没有找到该学科，或题库不足以组卷。</div>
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
.blueprint {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  margin: 14px 0 6px;
}
.bp-title {
  font-size: 12px;
  color: #94a3b8;
}
.bp {
  font-size: 11.5px;
  border-radius: 999px;
  padding: 3px 10px;
  border: 1px solid;
}
.bp.d1 {
  color: #86efac;
  background: #052e16;
  border-color: #166534;
}
.bp.d2 {
  color: #fde68a;
  background: #451a03;
  border-color: #92400e;
}
.bp.d3 {
  color: #fca5a5;
  background: #450a0a;
  border-color: #991b1b;
}
.bp.types {
  color: #93c5fd;
  background: #172554;
  border-color: #1e3a8a;
}
.paper-note {
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.8;
  margin: 8px 0 0;
  max-width: 760px;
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
.paper-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin: 14px 0 4px;
}
.btn-regenerate {
  background: #1d4ed8;
  color: #eff6ff;
  border: 0;
  border-radius: 9px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.btn-regenerate:hover {
  background: #2563eb;
}
.hint {
  font-size: 12px;
  color: #64748b;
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
