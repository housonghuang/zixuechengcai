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
const isPrimary = computed(
  () => subjectId.value === 'primary-math' || subjectId.value === 'primary-math-2'
)
const isJunior = computed(
  () => subjectId.value === 'junior-math' || subjectId.value === 'junior-math-2' || subjectId.value === 'junior-math-3' || subjectId.value === 'junior-math-4' || subjectId.value === 'junior-math-5' || subjectId.value === 'junior-math-6'
)
const isJuniorPhysics = computed(() => subjectId.value === 'junior-physics-3' || subjectId.value === 'junior-physics-4' || subjectId.value === 'junior-physics-5')
const subject = computed(() => getSubject(subjectId.value))
const spec = computed(() => getPaperSpec(subjectId.value))

const paper = ref<ReturnType<typeof buildFullPaper> | null>(null)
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

function normalize(r: { score: number; maxScore?: number }) {
  const max = r.maxScore ?? totalPoints.value ?? 100
  return max ? Math.round((r.score / max) * 100) : r.score
}

function onFinish(r: { score: number; passed: boolean; maxScore?: number }) {
  recordUnitResult(resultKey.value, normalize(r), r.passed)
}

function onUpdate(r: { score: number; passed: boolean; maxScore?: number }) {
  updateUnitScore(resultKey.value, normalize(r), r.passed)
}

const allExercises = computed<Exercise[]>(() =>
  paper.value?.sections.flatMap((s) => s.exercises) ?? []
)

const sectionMap = computed<
  Record<string, { title: string; instruction?: string; pointsPer?: number }>
>(() => {
  const map: Record<string, { title: string; instruction?: string; pointsPer?: number }> = {}
  for (const s of paper.value?.sections ?? []) {
    s.exercises.forEach((ex, i) => {
      map[ex.id] = {
        title: s.title,
        instruction: s.instruction,
        pointsPer: s.points?.[i] ?? s.pointsPer
      }
    })
  }
  return map
})

const totalPoints = computed(
  () =>
    paper.value?.sections.reduce(
      (sum, s) =>
        sum +
        s.exercises.reduce((n, _ex, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    ) ?? 0
)
const passScore = computed(() => Math.round(totalPoints.value * 0.6))

function sectionPoints(s: { exercises: unknown[]; points?: number[]; pointsPer: number }) {
  return s.exercises.reduce<number>((n, _ex, i) => n + (s.points?.[i] ?? s.pointsPer), 0)
}
const minutes = computed(() => Math.round(spec.value.durationSec / 60))
const patternNote = computed(() => {
  if (subjectId.value === 'math' || subjectId.value === 'math-2') return '数学为“单选 → 多选 → 填空 → 解答”'
  if (subjectId.value === 'junior-math' || subjectId.value === 'junior-math-2' || subjectId.value === 'junior-math-3' || subjectId.value === 'junior-math-4' || subjectId.value === 'junior-math-5' || subjectId.value === 'junior-math-6') return '初中数学为“单选 → 填空 → 解答”'
  if (subjectId.value === 'physics') return '物理为“单选 → 多选 → 实验 → 计算”'
  if (isJuniorPhysics.value) return '初中物理为“单选 → 填空 → 实验探究 → 计算与综合”'
  if (subjectId.value === 'chemistry' || subjectId.value === 'chemistry-2' || subjectId.value === 'chemistry-3' || subjectId.value === 'chemistry-4' || subjectId.value === 'junior-chemistry' || subjectId.value === 'junior-chemistry-2') return '化学为“选择 → 非选择”'
  if (subjectId.value === 'biology' || subjectId.value === 'biology-2' || subjectId.value === 'biology-3' || subjectId.value === 'biology-4' || subjectId.value === 'junior-biology' || subjectId.value === 'junior-biology-2' || subjectId.value === 'junior-biology-3' || subjectId.value === 'junior-biology-4') return '生物为“单选 → 非选择”'
  if (isPrimary.value) return '小学为“填空 → 选择 → 计算 → 解决问题”'
  return '按“选择 → 非选择”组卷'
})
const shortCount = computed(
  () => allExercises.value.filter((e) => e.type === 'short' && !e.autoGradable).length
)
const solveCount = computed(() => allExercises.value.filter((e) => e.type === 'short').length)
const objectiveCount = computed(() => allExercises.value.length - shortCount.value)
const primaryObjectiveCount = computed(() => allExercises.value.length - solveCount.value)
</script>

<template>
  <div v-if="subject && paper">
    <div class="crumb">
      <RouterLink :to="`/${gradeId}`">{{ grade?.short ?? gradeId }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}`">{{ subject.icon }} {{ subject.name }}</RouterLink>
      <span>/</span>
      <span>整卷限时训练</span>
    </div>

    <h1 class="page-title">📄 整卷限时训练</h1>
    <p class="page-sub">
      {{ grade?.name }} · {{ subject.name }} · {{ allExercises.length }} 题 · {{ minutes }} 分钟 ·
      满分 {{ totalPoints }} · 建议 60% 以上
    </p>

    <div class="blueprint">
      <span class="bp-title">难度配比</span>
      <span class="bp d1">基础 {{ spec.basic }}</span>
      <span class="bp d2">中档 {{ spec.medium }}</span>
      <span class="bp d3">拔高 {{ spec.hard }}</span>
      <span class="bp types">
        {{ isPrimary ? primaryObjectiveCount : objectiveCount }} 客观题 +
        {{ isPrimary ? solveCount : shortCount }}
        {{ isPrimary || isJunior || isJuniorPhysics ? '解答题' : '综合大题' }}
      </span>
    </div>

    <div class="section-plan">
      <span v-for="s in paper.sections" :key="s.id" class="plan-item">
        {{ s.title }} {{ s.exercises.length }} 题 · {{ sectionPoints(s) }} 分
      </span>
    </div>

    <p class="paper-note">
      <template v-if="isPrimary">
        按小学题型与顺序组卷：{{ patternNote }}。填空题和可自动判分的解决问题按标准答案判分；多问解答题交卷后对照参考答案自评，自评结果计入总分。
      </template>
      <template v-else-if="isJunior">
        按中考题型与顺序组卷：{{ patternNote }}。填空题按标准答案判分；解答题交卷后对照参考答案自评，自评结果计入总分。
      </template>
      <template v-else-if="isJuniorPhysics">
        按广东中考物理题型与顺序组卷：{{ patternNote }}。选择题、填空题、实验探究题按标准答案判分；计算与综合题交卷后对照参考答案自评，自评结果计入总分。
      </template>
      <template v-else>
        按高考题型与顺序组卷：{{ patternNote }}。
        多选题漏选给一半分，错选不得分；综合大题交卷后对照参考答案自评，自评结果计入总分。
      </template>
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
      :exercises="allExercises"
      title="整卷限时训练"
      exam-mode
      paper-mode
      :exam-count="allExercises.length"
      :duration-sec="spec.durationSec"
      :pass-score="passScore"
      :section-map="sectionMap"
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
.section-plan {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 10px 0 0;
}
.plan-item {
  font-size: 11.5px;
  color: #cbd5e1;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 4px 10px;
}
.paper-note {
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.8;
  margin: 10px 0 0;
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
