<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { Exercise } from '../types'

const props = defineProps<{ exercises: Exercise[] }>()

const answers = reactive<Record<string, string>>({})
const submitted = reactive<Record<string, boolean>>({})
const results = reactive<Record<string, boolean>>({})

props.exercises.forEach((e) => {
  answers[e.id] = ''
  submitted[e.id] = false
  results[e.id] = false
})

const submittedCount = computed(() => props.exercises.filter((e) => submitted[e.id]).length)
const correctCount = computed(
  () => props.exercises.filter((e) => submitted[e.id] && results[e.id]).length
)

function letter(i: number) {
  return String.fromCharCode(65 + i)
}

function pick(ex: Exercise, i: number) {
  if (submitted[ex.id]) return
  const L = letter(i)
  if (ex.type === 'multiple') {
    const cur = answers[ex.id] || ''
    answers[ex.id] = cur.includes(L)
      ? cur.replace(L, '')
      : (cur + L).split('').sort().join('')
  } else {
    answers[ex.id] = L
  }
}

function normalize(s: string) {
  return (s || '')
    .trim()
    .replace(/\s+/g, '')
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 65248))
    .replace(/[²³]/g, (c) => (c === '²' ? '2' : '3'))
    .replace(/[⁺⁻]/g, (c) => (c === '⁺' ? '+' : '-'))
    .toLowerCase()
}

function submit(ex: Exercise) {
  if (!answers[ex.id] || submitted[ex.id]) return
  submitted[ex.id] = true
  const ok = normalize(answers[ex.id]) === normalize(ex.answer)
  results[ex.id] = ok
}

function optClass(ex: Exercise, i: number) {
  const L = letter(i)
  const picked = answers[ex.id] || ''
  if (!submitted[ex.id]) return picked.includes(L) ? 'picked' : ''
  const isAnswer = ex.answer.includes(L)
  const isPicked = picked.includes(L)
  if (isAnswer) return 'correct'
  if (isPicked && !isAnswer) return 'wrong'
  return ''
}

function reset() {
  props.exercises.forEach((e) => {
    answers[e.id] = ''
    submitted[e.id] = false
    results[e.id] = false
  })
}
</script>

<template>
  <section class="quiz">
    <div class="quiz-head">
      <h2>随堂练习</h2>
      <div class="head-right">
        <span v-if="submittedCount" class="score">
          已答 {{ submittedCount }} / {{ exercises.length }}，答对 {{ correctCount }}
        </span>
        <button v-if="submittedCount" class="reset" @click="reset">重做</button>
      </div>
    </div>

    <div v-for="(ex, i) in exercises" :key="ex.id" class="q">
      <div class="stem">
        <span class="idx">{{ i + 1 }}.</span>
        <span>{{ ex.stem }}</span>
      </div>

      <div v-if="ex.type === 'fill'" class="fill">
        <input
          v-model="answers[ex.id]"
          :disabled="submitted[ex.id]"
          placeholder="输入答案"
          @keyup.enter="submit(ex)"
        />
      </div>

      <div v-else class="options">
        <button
          v-for="(opt, j) in ex.options"
          :key="j"
          class="opt"
          :class="optClass(ex, j)"
          :disabled="submitted[ex.id]"
          @click="pick(ex, j)"
        >
          <span class="label">{{ letter(j) }}</span>
          <span class="text">{{ opt }}</span>
        </button>
      </div>

      <div class="actions">
        <button
          v-if="!submitted[ex.id]"
          class="submit"
          :disabled="!answers[ex.id]"
          @click="submit(ex)"
        >
          提交
        </button>
        <div v-else class="feedback" :class="results[ex.id] ? 'ok' : 'bad'">
          <div class="verdict">
            {{ results[ex.id] ? '✓ 回答正确' : '✗ 回答错误' }}
            <span class="ans">正确答案：{{ ex.answer }}</span>
          </div>
          <div v-if="ex.analysis" class="analysis">{{ ex.analysis }}</div>
        </div>
      </div>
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
  gap: 12px;
}
.score {
  font-size: 12.5px;
  color: #94a3b8;
}
.reset {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.reset:hover {
  background: #475569;
}
.q {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 16px 18px;
  margin-top: 12px;
}
.stem {
  font-size: 14.5px;
  color: #e2e8f0;
  line-height: 1.8;
}
.idx {
  color: #60a5fa;
  font-weight: 700;
  margin-right: 4px;
}
.options {
  display: grid;
  gap: 8px;
  margin-top: 12px;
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
.fill input {
  margin-top: 12px;
  width: 100%;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 12px;
  color: #e2e8f0;
  font-size: 14px;
  outline: none;
}
.fill input:focus {
  border-color: #3b82f6;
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
}
</style>
