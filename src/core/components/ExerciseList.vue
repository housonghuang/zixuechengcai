<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import type { Exercise } from '../types'
import { recordReview, recordWrong, useWrongBook, type ExerciseContext } from '../storage/wrongbook'
import SymbolPad from './SymbolPad.vue'

interface ExamResult {
  total: number
  correct: number
  score: number
  passed: boolean
  elapsedMs: number
  maxScore?: number
}

const props = defineProps<{
  exercises: Exercise[]
  pageSize?: number
  title?: string
  context?: ExerciseContext
  examMode?: boolean
  examCount?: number
  passScore?: number
  /** 整卷模式：包含综合大题，交卷后自评 */
  paperMode?: boolean
  /** 整卷限时（秒），到时自动交卷 */
  durationSec?: number
  /** 整卷分区：题号 -> 分区标题 / 说明 / 每题分值 */
  sectionMap?: Record<string, { title: string; instruction?: string; pointsPer?: number }>
}>()

const emit = defineEmits<{ finish: [result: ExamResult]; update: [result: ExamResult] }>()

const TYPE_LABELS: Record<string, string> = {
  single: '单选',
  multiple: '多选',
  judge: '判断',
  fill: '填空',
  short: '解答'
}

const DIFF_LABELS: Record<number, string> = {
  1: '基础',
  2: '中档',
  3: '拔高'
}

const pageSize = computed(() => props.pageSize ?? 3)
const order = ref<string[]>([])
const visibleCount = ref(3)
const onlyWrong = ref(false)
const onlyKey = ref(false)
const difficultyFilter = ref(0)
const activePad = ref('')
const inputEls: Record<string, HTMLInputElement | HTMLTextAreaElement | null> = {}

const examPaper = ref<Exercise[]>([])
const examFinished = ref(false)
const examResult = ref<ExamResult | null>(null)
const startedAt = ref(Date.now())
const elapsed = ref(0)
let timer: number | undefined

const store = useWrongBook()

const subjectId = computed(() => props.context?.subjectId ?? '')
const isMath = computed(
  () =>
    subjectId.value === 'math' ||
    subjectId.value === 'math-2' ||
    subjectId.value === 'math-3' ||
    subjectId.value === 'math-4' ||
    subjectId.value === 'junior-math' ||
    subjectId.value === 'junior-math-2' ||
    subjectId.value === 'junior-math-3' ||
    subjectId.value === 'junior-math-4' ||
    subjectId.value === 'junior-math-5' ||
    subjectId.value === 'junior-math-6'
)
const hasSymbolPad = computed(() =>
  [
    'chemistry',
    'chemistry-2',
    'chemistry-3',
    'chemistry-4',
    'junior-chemistry',
    'junior-chemistry-2',
    'physics',
    'physics-2',
    'physics-3',
    'physics-4',
    'junior-physics-3',
    'junior-physics-4',
    'junior-physics-5',
    'math',
    'math-2',
    'math-3',
    'math-4',
    'junior-math',
    'junior-math-2',
    'junior-math-3',
    'junior-math-4',
    'junior-math-5',
    'junior-math-6'
  ].includes(subjectId.value)
)
const fillPlaceholder = computed(() => {
  if (subjectId.value === 'chemistry' || subjectId.value === 'chemistry-2' || subjectId.value === 'chemistry-3' || subjectId.value === 'chemistry-4' || subjectId.value === 'junior-chemistry' || subjectId.value === 'junior-chemistry-2') return '输入答案（可用简写）'
  if (isMath.value) return '输入数值、区间或表达式'
  if (subjectId.value === 'physics' || subjectId.value === 'physics-2' || subjectId.value === 'physics-3' || subjectId.value === 'physics-4' || subjectId.value === 'junior-physics-3' || subjectId.value === 'junior-physics-4' || subjectId.value === 'junior-physics-5') return '输入数值和单位'
  return '输入答案'
})
const fillHint = computed(() => {
  if (subjectId.value === 'chemistry' || subjectId.value === 'chemistry-2' || subjectId.value === 'chemistry-3' || subjectId.value === 'chemistry-4' || subjectId.value === 'junior-chemistry' || subjectId.value === 'junior-chemistry-2') {
    return '可直接输入简写：H2O、Fe3+、SO42-、CO2，系统会自动识别；也可以点上面的符号栏。'
  }
  if (isMath.value) {
    return '可输入数值、集合、区间或表达式，如 {1,2}、x≥1、π/3；也可点符号栏。'
  }
  if (subjectId.value === 'physics' || subjectId.value === 'physics-2' || subjectId.value === 'physics-3' || subjectId.value === 'physics-4' || subjectId.value === 'junior-physics-3' || subjectId.value === 'junior-physics-4' || subjectId.value === 'junior-physics-5') {
    return '可输入数值和单位，如 20 m/s、2.7 g/cm³；也可点符号栏。'
  }
  return '输入答案后提交。'
})
const shortHint = computed(() => {
  if (isMath.value) return '可输入表达式或结论，如 x>2、−1<x<3。'
  if (subjectId.value === 'physics' || subjectId.value === 'physics-2' || subjectId.value === 'physics-3' || subjectId.value === 'physics-4' || subjectId.value === 'junior-physics-3' || subjectId.value === 'junior-physics-4' || subjectId.value === 'junior-physics-5') return '可输入数值、单位和方向，如 20 m/s、2.7 g/cm³。'
  if (subjectId.value === 'chemistry' || subjectId.value === 'chemistry-2' || subjectId.value === 'chemistry-3' || subjectId.value === 'chemistry-4' || subjectId.value === 'junior-chemistry' || subjectId.value === 'junior-chemistry-2') return '可输入化学式、方程式或结论。'
  return '输入答案或结论。'
})

const wrongExercises = computed(() => {
  const ids = new Set(store.items.map((i) => i.id))
  return props.exercises.filter((e) => ids.has(e.id))
})

const keyExercises = computed(() => props.exercises.filter((e) => e.tags?.includes('重点题型')))
const keyCount = computed(() => keyExercises.value.length)

const baseSource = computed(() => {
  if (props.examMode) return examPaper.value
  return onlyWrong.value ? wrongExercises.value : props.exercises
})
const source = computed(() => {
  if (props.examMode) return baseSource.value
  const byDiff =
    difficultyFilter.value === 0
      ? baseSource.value
      : baseSource.value.filter((e) => (e.difficulty ?? 1) === difficultyFilter.value)
  return onlyKey.value ? byDiff.filter((e) => e.tags?.includes('重点题型')) : byDiff
})
const sourceKey = computed(() => source.value.map((e) => e.id).join('|'))

const answers = reactive<Record<string, string>>({})
const submitted = reactive<Record<string, boolean>>({})
const results = reactive<Record<string, boolean>>({})
const selfGrades = reactive<Record<string, boolean | undefined>>({})

const remaining = computed(() =>
  props.durationSec ? Math.max(0, props.durationSec - elapsed.value) : 0
)

const ungradedShorts = computed(() =>
  props.paperMode && examFinished.value
    ? source.value.filter(
        (e) => e.type === 'short' && !e.autoGradable && selfGrades[e.id] === undefined
      ).length
    : 0
)

function resetAll() {
  props.exercises.forEach((e) => {
    answers[e.id] = ''
    submitted[e.id] = false
    results[e.id] = false
    selfGrades[e.id] = undefined
  })
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function rebuild(reset = true) {
  order.value = props.paperMode
    ? source.value.map((e) => e.id)
    : shuffle(source.value.map((e) => e.id))
  visibleCount.value = props.examMode
    ? source.value.length
    : Math.min(pageSize.value, source.value.length)
  if (reset) resetAll()
}

function buildExamPaper() {
  if (props.paperMode) {
    const count = Math.min(props.examCount ?? props.exercises.length, props.exercises.length)
    examPaper.value = props.exercises.slice(0, count)
    return
  }
  const pool = props.exercises.filter((e) => e.type !== 'short' || e.autoGradable)
  examPaper.value = shuffle(pool).slice(0, Math.min(props.examCount ?? pool.length, pool.length))
}

onMounted(() => {
  if (props.examMode) {
    buildExamPaper()
    timer = window.setInterval(() => {
      if (!examFinished.value) {
        elapsed.value = Math.floor((Date.now() - startedAt.value) / 1000)
        if (props.durationSec && elapsed.value >= props.durationSec) finishExam()
      }
    }, 1000)
  }
  rebuild()
})

onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer)
})

watch(
  () => props.exercises,
  () => {
    onlyKey.value = false
    if (props.examMode) {
      examFinished.value = false
      examResult.value = null
      startedAt.value = Date.now()
      elapsed.value = 0
      buildExamPaper()
    }
    rebuild()
  },
  { deep: false }
)
watch(sourceKey, () => rebuild())

function toggleOnlyWrong() {
  if (!onlyWrong.value && !wrongExercises.value.length) return
  onlyWrong.value = !onlyWrong.value
}

function toggleOnlyKey() {
  if (!onlyKey.value && !keyCount.value) return
  onlyKey.value = !onlyKey.value
}

const byId = computed(() => new Map(source.value.map((e) => [e.id, e])))
const visible = computed(() =>
  order.value
    .slice(0, visibleCount.value)
    .map((id) => byId.value.get(id))
    .filter((e): e is Exercise => Boolean(e))
)
const hasMore = computed(() => visibleCount.value < source.value.length)

function pointsFor(ex: Exercise) {
  const p = props.sectionMap?.[ex.id]?.pointsPer
  return p && p > 0 ? p : 1
}

/** 整卷得分：多选按高考规则给部分分，综合大题按自评给分 */
function paperPoints(ex: Exercise) {
  if (!props.paperMode) return 1
  const p = pointsFor(ex)
  if (ex.type === 'multiple') {
    const picked = answers[ex.id] || ''
    if (!picked) return 0
    const correct = new Set(ex.answer.split(''))
    const pickedSet = new Set(picked.split(''))
    if ([...pickedSet].some((c) => !correct.has(c))) return 0
    if ([...correct].every((c) => pickedSet.has(c))) return p
    return Math.max(0, Math.round(p / 2))
  }
  if (ex.type === 'short' && !ex.autoGradable) {
    return selfGrades[ex.id] === true ? p : 0
  }
  return results[ex.id] ? p : 0
}

const totalPoints = computed(() =>
  source.value.reduce((sum, ex) => sum + pointsFor(ex), 0)
)

const passPercent = computed(() => {
  const full = props.paperMode ? totalPoints.value : 100
  if (!full) return props.passScore ?? 80
  return Math.round(((props.passScore ?? 80) / full) * 100)
})

function showSectionHeader(i: number) {
  if (!props.paperMode || !props.sectionMap) return false
  const cur = props.sectionMap[visible.value[i]?.id]
  if (!cur) return false
  if (i === 0) return true
  const prev = props.sectionMap[visible.value[i - 1]?.id]
  return !prev || prev.title !== cur.title
}

const submittedCount = computed(() => visible.value.filter((e) => submitted[e.id]).length)
const correctCount = computed(
  () =>
    visible.value.filter(
      (e) => (e.type !== 'short' || e.autoGradable) && submitted[e.id] && results[e.id]
    ).length
)

function showMore() {
  visibleCount.value = Math.min(visibleCount.value + pageSize.value, source.value.length)
}

function letter(i: number) {
  return String.fromCharCode(65 + i)
}

function pickOption(ex: Exercise, i: number) {
  if (submitted[ex.id]) return
  const L = letter(i)
  if (ex.type === 'multiple') {
    const cur = answers[ex.id] || ''
    answers[ex.id] = cur.includes(L) ? cur.replace(L, '') : (cur + L).split('').sort().join('')
  } else {
    answers[ex.id] = L
  }
}

function pickValue(ex: Exercise, v: string) {
  if (submitted[ex.id]) return
  answers[ex.id] = v
}

function setInputEl(el: unknown, id: string) {
  if (el) inputEls[id] = el as HTMLInputElement | HTMLTextAreaElement
}

function insertSymbol(id: string, text: string) {
  const el = inputEls[id]
  const cur = answers[id] ?? ''
  if (!el) {
    answers[id] = cur + text
    return
  }
  const start = el.selectionStart ?? cur.length
  const end = el.selectionEnd ?? cur.length
  answers[id] = cur.slice(0, start) + text + cur.slice(end)
  nextTick(() => {
    el.focus()
    const pos = start + text.length
    el.setSelectionRange(pos, pos)
  })
}

function normalize(s: string) {
  const sub = '₀₁₂₃₄₅₆₇₈₉'
  const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹'
  return (s || '')
    .trim()
    .replace(/\s+/g, '')
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 65248))
    .replace(/[₀-₉]/g, (c) => String(sub.indexOf(c)))
    .replace(/²/g, '2')
    .replace(/³/g, '3')
    .replace(/¹/g, '1')
    .replace(/[⁰⁴-⁹]/g, (c) => String(sup.indexOf(c)))
    .replace(/[⁺⁻]/g, (c) => (c === '⁺' ? '+' : '-'))
    .replace(/[＋－]/g, (c) => (c === '＋' ? '+' : '-'))
    .replace(/[−–—]/g, '-')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≠/g, '!=')
    .replace(/[\[\]【】{}]/g, '')
    .replace(/[，、]/g, ',')
    .replace(/或/g, ',')
    .replace(/[＝]/g, '=')
    .replace(/[\^_]/g, '')
    .replace(/[()（）]/g, '')
    .replace(/[→⇌]/g, '=')
    .replace(/[↑↓]/g, '')
    .replace(/[Δ△]/g, '')
    .replace(/高温|点燃|光照|催化剂/g, '')
    .replace(/[。；;]/g, '')
    .replace(/=+/g, '=')
    .toLowerCase()
}

function submit(ex: Exercise) {
  if (props.examMode) return
  if (submitted[ex.id]) return
  const gradable = ex.type !== 'short' || Boolean(ex.autoGradable)
  if (gradable && !answers[ex.id]) return
  submitted[ex.id] = true
  if (!gradable) return
  const accepted = [ex.answer, ...(ex.accept ?? [])].map(normalize)
  const ok = accepted.includes(normalize(answers[ex.id]))
  results[ex.id] = ok
  if (props.context) {
    if (ok) {
      recordReview(ex.id, true)
    } else {
      recordWrong(ex, props.context, answers[ex.id])
    }
  }
}

function isCorrect(ex: Exercise) {
  if (ex.type === 'fill' || (ex.type === 'short' && ex.autoGradable)) {
    const accepted = [ex.answer, ...(ex.accept ?? [])].map(normalize)
    return accepted.includes(normalize(answers[ex.id] || ''))
  }
  if (ex.type === 'judge' || ex.type === 'single' || ex.type === 'multiple') {
    return answers[ex.id] === ex.answer
  }
  return false
}

function finishExam() {
  if (!props.examMode || examFinished.value) return
  let correct = 0
  let earned = 0
  const total = source.value.length
  const maxScore = props.paperMode ? totalPoints.value : 100
  source.value.forEach((ex) => {
    submitted[ex.id] = true
    if (ex.type === 'short' && !ex.autoGradable) {
      // 综合大题不自动判分，交卷后由学生自评
      const self = selfGrades[ex.id]
      results[ex.id] = self === true
      if (self === true) correct++
      earned += paperPoints(ex)
      return
    }
    const ok = isCorrect(ex)
    results[ex.id] = ok
    if (ok) correct++
    earned += paperPoints(ex)
    if (props.context) {
      if (ok) recordReview(ex.id, true)
      else recordWrong(ex, props.context, answers[ex.id] || '（未作答）')
    }
  })
  const score = props.paperMode
    ? Math.round(earned)
    : total
      ? Math.round((correct / total) * 100)
      : 0
  const passed = score >= (props.passScore ?? 80)
  examResult.value = { total, correct, score, passed, elapsedMs: Date.now() - startedAt.value, maxScore }
  examFinished.value = true
  emit('finish', examResult.value)
}

function setSelfGrade(ex: Exercise, ok: boolean) {
  if (!props.paperMode) return
  const prev = selfGrades[ex.id]
  selfGrades[ex.id] = ok
  results[ex.id] = ok
  if (props.context && prev !== ok) {
    if (ok) recordReview(ex.id, true)
    else recordWrong(ex, props.context, answers[ex.id] || '（未作答 / 自评未掌握）')
  }
  recomputePaperResult()
}

function recomputePaperResult() {
  if (!props.paperMode || !examFinished.value) return
  const total = source.value.length
  let correct = 0
  let earned = 0
  for (const ex of source.value) {
    const ok =
      ex.type === 'short' && !ex.autoGradable ? selfGrades[ex.id] === true : results[ex.id]
    if (ok) correct++
    earned += paperPoints(ex)
  }
  const score = Math.round(earned)
  const passed = score >= (props.passScore ?? 80)
  examResult.value = {
    total,
    correct,
    score,
    passed,
    elapsedMs: examResult.value?.elapsedMs ?? Date.now() - startedAt.value,
    maxScore: totalPoints.value
  }
  emit('update', examResult.value)
}

function retryExam() {
  examFinished.value = false
  examResult.value = null
  startedAt.value = Date.now()
  elapsed.value = 0
  buildExamPaper()
  rebuild(true)
}

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const addedShort = reactive<Record<string, boolean>>({})

function addShortToWrong(ex: Exercise) {
  if (!props.context || addedShort[ex.id]) return
  recordWrong(ex, props.context, answers[ex.id] || '（未作答 / 自评未掌握）')
  addedShort[ex.id] = true
}

function optClass(ex: Exercise, i: number) {
  const L = letter(i)
  const picked = answers[ex.id] || ''
  if (!submitted[ex.id]) return picked.includes(L) ? 'picked' : ''
  const isAnswer = ex.answer.includes(L)
  const isPicked = picked.includes(L)
  if (isAnswer) return 'correct'
  if (isPicked) return 'wrong'
  return ''
}

function valueClass(ex: Exercise, v: string) {
  const picked = answers[ex.id] || ''
  if (!submitted[ex.id]) return picked === v ? 'picked' : ''
  if (ex.answer === v) return 'correct'
  if (picked === v) return 'wrong'
  return ''
}

function fillClass(ex: Exercise) {
  if (!submitted[ex.id]) return ''
  return results[ex.id] ? 'correct' : 'wrong'
}
</script>

<template>
  <section class="quiz">
    <div class="quiz-head">
      <h2>{{ examMode ? (title ?? '单元过关') : onlyWrong ? '错题重做' : (title ?? '随堂练习') }}</h2>
      <div class="head-right">
        <template v-if="examMode">
          <span class="count">共 {{ source.length }} 题{{ paperMode ? ` · 满分 ${totalPoints}` : '' }}</span>
          <span v-if="!examFinished" class="score">
            ⏱ {{ formatTime(durationSec ? remaining : elapsed) }}
          </span>
        </template>
        <template v-else>
          <span class="count">本批 {{ visible.length }} / {{ source.length }} 题</span>
          <span v-if="submittedCount" class="score">已答 {{ submittedCount }}，答对 {{ correctCount }}</span>
          <select v-model.number="difficultyFilter" class="diff-select">
            <option :value="0">全部难度</option>
            <option :value="1">基础</option>
            <option :value="2">中档</option>
            <option :value="3">拔高</option>
          </select>
          <button class="chip" @click="rebuild(true)">换一批</button>
          <button v-if="hasMore" class="chip" @click="showMore">更多题</button>
          <button
            class="chip key-chip"
            :class="{ on: onlyKey }"
            :disabled="!onlyKey && !keyCount"
            :aria-pressed="onlyKey"
            :title="onlyKey ? '取消重点题筛选，显示全部题目' : '只显示带「重点题型」标签的题目'"
            @click="toggleOnlyKey"
          >
            {{ onlyKey ? '取消重点' : `重点题${keyCount ? ` (${keyCount})` : ''}` }}
          </button>
          <button
            class="chip wrong-chip"
            :class="{ on: onlyWrong }"
            :disabled="!onlyWrong && !wrongExercises.length"
            @click="toggleOnlyWrong"
          >
            {{ onlyWrong ? '做全部' : `做错题${wrongExercises.length ? ` (${wrongExercises.length})` : ''}` }}
          </button>
        </template>
      </div>
    </div>

    <div v-if="!source.length" class="empty-hint">
      {{ examMode ? '当前没有可用的过关题目。' : onlyKey ? '当前筛选条件下没有重点题。' : onlyWrong ? '本节暂时没有错题。' : '当前难度下没有题目。' }}
    </div>

    <div v-for="(ex, i) in visible" :key="ex.id" class="q">
      <div v-if="showSectionHeader(i)" class="section-head">
        <span class="section-title">{{ sectionMap?.[ex.id]?.title }}</span>
        <span class="section-inst">{{ sectionMap?.[ex.id]?.instruction }}</span>
      </div>
      <div class="stem">
        <span class="idx">{{ i + 1 }}.</span>
        <span class="type-tag">{{ TYPE_LABELS[ex.type] }}</span>
        <span class="diff-tag" :class="'d' + (ex.difficulty ?? 1)">
          {{ DIFF_LABELS[ex.difficulty ?? 1] }}
        </span>
        <span v-if="ex.source" class="src">{{ ex.source }}</span>
        <span class="stem-text">{{ ex.stem }}</span>
      </div>

      <div v-if="ex.tags?.length" class="ktags">
        <span v-for="t in ex.tags.slice(0, 4)" :key="t" class="ktag">{{ t }}</span>
        <span v-if="ex.tags.length > 4" class="ktag more">+{{ ex.tags.length - 4 }}</span>
      </div>

      <!-- 判断 -->
      <div v-if="ex.type === 'judge'" class="options judge">
        <button
          v-for="v in ['对', '错']"
          :key="v"
          class="opt"
          :class="valueClass(ex, v)"
          :disabled="submitted[ex.id]"
          @click="pickValue(ex, v)"
        >
          <span class="label">{{ v === '对' ? '✓' : '✗' }}</span>
          <span class="text">{{ v === '对' ? '正确' : '错误' }}</span>
        </button>
      </div>

      <!-- 填空 -->
      <div v-else-if="ex.type === 'fill'" class="fill">
        <div class="fill-row">
          <input
            :ref="(el) => setInputEl(el, ex.id)"
            v-model="answers[ex.id]"
            :class="fillClass(ex)"
            :disabled="submitted[ex.id]"
            :placeholder="fillPlaceholder"
            @focus="activePad = ex.id"
            @keyup.enter="submit(ex)"
          />
          <button
            v-if="!submitted[ex.id] && !examMode"
            class="submit inline"
            :disabled="!answers[ex.id]"
            @click="submit(ex)"
          >
            提交
          </button>
        </div>
        <SymbolPad
          v-if="hasSymbolPad && activePad === ex.id && !submitted[ex.id]"
          :subject="context?.subjectId"
          @insert="(t) => insertSymbol(ex.id, t)"
        />
        <p class="fill-hint">{{ fillHint }}</p>
      </div>

      <!-- 解答 -->
      <div v-else-if="ex.type === 'short'" class="short">
        <div class="short-head">
          <span class="short-tip">
            {{ ex.autoGradable ? '输入答案，提交后自动判分' : '写下你的思路（可选），或直接查看参考答案' }}
          </span>
          <button
            v-if="!submitted[ex.id] && !examMode"
            class="submit inline"
            :disabled="ex.autoGradable && !answers[ex.id]"
            @click="submit(ex)"
          >
            {{ ex.autoGradable ? '提交' : '查看参考答案' }}
          </button>
        </div>
        <textarea
          :ref="(el) => setInputEl(el, ex.id)"
          v-model="answers[ex.id]"
          :disabled="submitted[ex.id]"
          :rows="ex.autoGradable ? 2 : 3"
          :placeholder="ex.autoGradable ? fillPlaceholder : '写下你的思路（可选）'"
          @focus="activePad = ex.id"
        ></textarea>
        <SymbolPad
          v-if="hasSymbolPad && activePad === ex.id && !submitted[ex.id]"
          :subject="context?.subjectId"
          @insert="(t) => insertSymbol(ex.id, t)"
        />
        <p v-if="ex.autoGradable" class="fill-hint">{{ shortHint }}</p>
      </div>

      <!-- 选择 -->
      <div v-else class="options">
        <button
          v-for="(opt, j) in ex.options"
          :key="j"
          class="opt"
          :class="optClass(ex, j)"
          :disabled="submitted[ex.id]"
          @click="pickOption(ex, j)"
        >
          <span class="label">{{ letter(j) }}</span>
          <span class="text">{{ opt }}</span>
        </button>
      </div>

      <div v-if="!examMode || examFinished" class="actions">
        <button
          v-if="!submitted[ex.id] && !examMode && ex.type !== 'fill' && ex.type !== 'short'"
          class="submit"
          :disabled="!answers[ex.id]"
          @click="submit(ex)"
        >
          提交
        </button>

        <template v-else-if="submitted[ex.id]">
          <div v-if="ex.type === 'short' && !ex.autoGradable" class="feedback ref">
            <div class="verdict">参考答案</div>
            <div class="analysis">{{ ex.answer }}</div>
            <div v-if="ex.analysis" class="analysis sub">{{ ex.analysis }}</div>
            <div v-if="paperMode && examFinished" class="self-grade">
              <span class="sg-label">自评：</span>
              <button
                class="sg-btn"
                :class="{ ok: selfGrades[ex.id] === true }"
                @click="setSelfGrade(ex, true)"
              >
                ✓ 答对
              </button>
              <button
                class="sg-btn"
                :class="{ bad: selfGrades[ex.id] === false }"
                @click="setSelfGrade(ex, false)"
              >
                ✗ 未答对
              </button>
            </div>
            <button
              v-if="context && !addedShort[ex.id] && !paperMode"
              class="add-wrong"
              @click="addShortToWrong(ex)"
            >
              加入错题本
            </button>
            <span v-else-if="addedShort[ex.id] && !paperMode" class="added-hint">✓ 已加入错题本</span>
          </div>

          <div v-else class="feedback" :class="results[ex.id] ? 'ok' : 'bad'">
            <div class="verdict">
              {{ results[ex.id] ? '✓ 回答正确' : '✗ 回答错误' }}
              <span class="ans">正确答案：{{ ex.answer }}</span>
            </div>
            <div v-if="ex.analysis" class="analysis">{{ ex.analysis }}</div>
            <div v-if="!results[ex.id] && context" class="wrong-hint">已自动加入错题本</div>
          </div>
        </template>
      </div>
    </div>

    <div v-if="examMode" class="exam-footer">
      <template v-if="!examFinished">
        <button class="submit big" @click="finishExam">交卷</button>
        <span class="exam-hint">共 {{ source.length }} 题 · 建议正确率 {{ passPercent }}% 以上</span>
      </template>
      <div v-else-if="examResult" class="exam-result" :class="examResult.passed ? 'ok' : 'bad'">
        <div class="er-score">{{ examResult.score }} / {{ examResult.maxScore ?? 100 }} 分</div>
        <div class="er-line">
          {{ examResult.passed ? '🎉 通过' : '未通过' }} · 答对
          {{ examResult.correct }}/{{ examResult.total }} · 用时
          {{ formatTime(Math.floor(examResult.elapsedMs / 1000)) }}
        </div>
        <div v-if="ungradedShorts" class="er-line er-warn">
          还有 {{ ungradedShorts }} 道综合大题待自评，点击题目下方“自评”按钮计入总分。
        </div>
        <button class="submit" @click="retryExam">再做一次</button>
      </div>
    </div>

    <div v-if="hasMore" class="more-row">
      <button class="btn-more" @click="showMore">加载更多题目 →</button>
    </div>
  </section>
</template>

<style scoped>
.quiz {
  margin-top: 32px;
  border-top: 1px dashed #334155;
  padding-top: 20px;
}
.quiz-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.quiz-head h2 {
  margin: 0;
  font-size: 18px;
  color: #fbbf24;
}
.head-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.count,
.score {
  font-size: 12.5px;
  color: #94a3b8;
}
.chip {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
  transition: 0.2s;
}
.chip:hover {
  background: #475569;
}
.chip:disabled {
  opacity: 0.5;
  cursor: default;
}
.key-chip {
  border: 1px solid #3b82f6;
  background: #172554;
  color: #93c5fd;
}
.key-chip:hover:not(:disabled) {
  background: #1e3a8a;
}
.key-chip.on {
  background: #3b82f6;
  color: #ffffff;
  border-color: #3b82f6;
  font-weight: 700;
}
.wrong-chip {
  background: #451a03;
  color: #fbbf24;
  border: 1px solid #92400e;
}
.wrong-chip:hover:not(:disabled) {
  background: #5a2306;
}
.wrong-chip.on {
  background: #f59e0b;
  color: #1f2937;
  border-color: #f59e0b;
}
.empty-hint {
  margin-top: 12px;
  background: #1e293b;
  border: 1px dashed #334155;
  border-radius: 10px;
  padding: 18px;
  text-align: center;
  font-size: 13px;
  color: #94a3b8;
}
.exam-footer {
  margin-top: 20px;
  text-align: center;
}
.submit.big {
  padding: 10px 38px;
  font-size: 15px;
}
.exam-hint {
  display: block;
  margin-top: 8px;
  font-size: 12px;
  color: #94a3b8;
}
.exam-result {
  display: inline-block;
  min-width: 280px;
  border-radius: 14px;
  padding: 16px 22px;
  border: 1px solid;
}
.exam-result.ok {
  background: #052e16;
  border-color: #166534;
  color: #bbf7d0;
}
.exam-result.bad {
  background: #450a0a;
  border-color: #991b1b;
  color: #fecaca;
}
.er-score {
  font-size: 30px;
  font-weight: 800;
}
.er-line {
  font-size: 13px;
  margin: 6px 0 14px;
}
.er-warn {
  color: #fbbf24;
}
.self-grade {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.sg-label {
  font-size: 12.5px;
  color: #94a3b8;
}
.sg-btn {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.sg-btn.ok {
  background: #052e16;
  border-color: #16a34a;
  color: #86efac;
  font-weight: 700;
}
.sg-btn.bad {
  background: #450a0a;
  border-color: #b91c1c;
  color: #fca5a5;
  font-weight: 700;
}
.q {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 16px 18px;
  margin-top: 12px;
}
.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #334155;
}
.section-title {
  font-size: 14.5px;
  font-weight: 700;
  color: #fbbf24;
}
.section-inst {
  font-size: 12px;
  color: #94a3b8;
}
.stem {
  font-size: 14.5px;
  color: #e2e8f0;
  line-height: 1.8;
  white-space: pre-wrap;
}
.idx {
  color: #60a5fa;
  font-weight: 700;
  margin-right: 4px;
}
.type-tag {
  display: inline-block;
  font-size: 10.5px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 1px 7px;
  margin-right: 6px;
  vertical-align: middle;
}
.src {
  display: inline-block;
  font-size: 10.5px;
  color: #fbbf24;
  background: #451a03;
  border: 1px solid #92400e;
  border-radius: 999px;
  padding: 1px 7px;
  margin-right: 6px;
  vertical-align: middle;
}
.ktags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.ktag {
  font-size: 11px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 1px 8px;
}
.ktag.more {
  color: #94a3b8;
  background: #0b1220;
  border-color: #334155;
}
.diff-tag {
  display: inline-block;
  font-size: 10.5px;
  border-radius: 999px;
  padding: 1px 7px;
  margin-right: 6px;
  vertical-align: middle;
}
.diff-tag.d1 {
  color: #86efac;
  background: #052e16;
  border: 1px solid #166534;
}
.diff-tag.d2 {
  color: #fbbf24;
  background: #451a03;
  border: 1px solid #92400e;
}
.diff-tag.d3 {
  color: #fca5a5;
  background: #450a0a;
  border: 1px solid #991b1b;
}
.diff-select {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 8px;
  padding: 5px 8px;
  font-size: 12px;
}
.options {
  display: grid;
  gap: 8px;
  margin-top: 12px;
}
.options.judge {
  grid-template-columns: 1fr 1fr;
}
.opt {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  text-align: left;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 12px;
  color: #cbd5e1;
  font-size: 13.5px;
  line-height: 1.6;
  cursor: pointer;
  transition: 0.15s;
}
.opt:hover:not(:disabled) {
  border-color: #3b82f6;
}
.opt:disabled {
  cursor: default;
}
.opt .label {
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: #1e293b;
  color: #94a3b8;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 12px;
}
.opt.picked {
  border-color: #3b82f6;
  background: #172554;
}
.opt.picked .label {
  background: #3b82f6;
  color: #fff;
}
.opt.correct {
  border-color: #16a34a;
  background: #052e16;
  color: #bbf7d0;
}
.opt.correct .label {
  background: #16a34a;
  color: #fff;
}
.opt.wrong {
  border-color: #dc2626;
  background: #450a0a;
  color: #fecaca;
}
.opt.wrong .label {
  background: #dc2626;
  color: #fff;
}
.fill input,
.short textarea {
  margin-top: 12px;
  width: 100%;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 12px;
  color: #e2e8f0;
  font-size: 14px;
  outline: none;
  font-family: inherit;
  resize: vertical;
}
.fill input:focus,
.short textarea:focus {
  border-color: #3b82f6;
}
.fill-row {
  display: flex;
  gap: 8px;
  align-items: stretch;
  margin-top: 12px;
}
.fill-row input {
  margin-top: 0;
  width: auto;
  flex: 1;
  min-width: 0;
}
.submit.inline {
  flex: 0 0 auto;
  align-self: stretch;
  white-space: nowrap;
}
.short-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 12px;
}
.short-tip {
  font-size: 12px;
  color: #64748b;
}
.short-head .submit.inline {
  padding: 6px 12px;
  font-size: 12px;
}
.short textarea {
  margin-top: 8px;
}
.fill input.correct {
  border-color: #16a34a;
  background: #052e16;
}
.fill input.wrong {
  border-color: #dc2626;
  background: #450a0a;
}
.fill-hint {
  margin: 8px 2px 0;
  font-size: 11.5px;
  color: #64748b;
  line-height: 1.6;
}
.actions {
  margin-top: 12px;
}
.submit {
  background: #f59e0b;
  color: #1f2937;
  border: 0;
  border-radius: 9px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.submit:disabled {
  opacity: 0.5;
  cursor: default;
}
.feedback {
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13.5px;
  line-height: 1.8;
}
.feedback.ok {
  background: #052e16;
  border: 1px solid #166534;
  color: #bbf7d0;
}
.feedback.bad {
  background: #450a0a;
  border: 1px solid #991b1b;
  color: #fecaca;
}
.feedback.ref {
  background: #0b1220;
  border: 1px solid #1e3a8a;
  color: #cbd5e1;
}
.verdict {
  font-weight: 700;
}
.ans {
  margin-left: 10px;
  font-weight: 400;
  opacity: 0.85;
}
.analysis {
  margin-top: 6px;
  color: #cbd5e1;
  font-weight: 400;
  white-space: pre-wrap;
}
.analysis.sub {
  color: #94a3b8;
  font-size: 12.5px;
}
.add-wrong {
  margin-top: 10px;
  background: #f59e0b;
  color: #1f2937;
  border: 0;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.add-wrong:hover {
  background: #fbbf24;
}
.added-hint {
  display: inline-block;
  margin-top: 8px;
  font-size: 12px;
  color: #86efac;
}
.wrong-hint {
  margin-top: 8px;
  font-size: 12px;
  color: #fca5a5;
}
.more-row {
  text-align: center;
  margin-top: 16px;
}
.btn-more {
  background: transparent;
  border: 1px dashed #475569;
  color: #93c5fd;
  border-radius: 10px;
  padding: 9px 18px;
  font-size: 13px;
  cursor: pointer;
  transition: 0.2s;
}
.btn-more:hover {
  border-color: #3b82f6;
  color: #bfdbfe;
}
</style>
