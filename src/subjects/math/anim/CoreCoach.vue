<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { coreExamples } from './examplesCore'

const props = defineProps<{ lessonId: string }>()
const pack = computed(() => coreExamples[props.lessonId])
const tab = ref(0)
const step = ref(0)
const revealed = ref(false)

const example = computed(() => pack.value?.examples[tab.value] ?? null)
const steps = computed(() => example.value?.steps ?? [])

watch(
  () => props.lessonId,
  () => {
    tab.value = 0
    step.value = 0
    revealed.value = false
  }
)

function selectTab(i: number) {
  tab.value = i
  step.value = 0
  revealed.value = false
}
function reveal() {
  revealed.value = true
  step.value = 0
}
function nextStep() {
  revealed.value = true
  step.value = Math.min(steps.value.length - 1, step.value + 1)
}
function prevStep() {
  step.value = Math.max(0, step.value - 1)
}
function reset() {
  step.value = 0
  revealed.value = false
}
</script>

<template>
  <div v-if="pack && example" class="player coach core-coach">
    <div class="head">
      <span class="title">{{ pack.title }} · 例题精讲</span>
      <span class="sub">{{ pack.subtitle }}</span>
    </div>
    <div class="tabs">
      <button
        v-for="(ex, i) in pack.examples"
        :key="ex.tab"
        :class="{ on: tab === i }"
        @click="selectTab(i)"
      >
        例 {{ i + 1 }} · {{ ex.tab }}
      </button>
    </div>

    <div class="qbox">
      <div class="qtitle">{{ example.question }}</div>
      <div class="picks">
        <button v-if="!revealed" @click="reveal">显示解析</button>
        <template v-else>
          <button @click="prevStep" :disabled="step === 0">上一步</button>
          <button @click="nextStep" :disabled="step === steps.length - 1">下一步</button>
          <button @click="reset">↺ 重新思考</button>
        </template>
      </div>
    </div>

    <template v-if="revealed">
      <div class="analysis-head">答案解析</div>
      <div class="steps">
        <div
          v-for="(s, i) in steps"
          :key="i"
          class="step"
          :class="{ active: i <= step }"
        >
          {{ s }}
        </div>
      </div>
      <div v-if="step === steps.length - 1" class="result-box">
        <div class="answer-line"><b>答案：</b>{{ example.answer }}</div>
        <div class="method-line"><b>方法提炼：</b>{{ example.method }}</div>
      </div>
    </template>

    <p v-else class="note">
      先独立完成，再点「显示解析」按步骤核对；每道例题都配有方法提炼，做完后回到课后练习巩固同类题型。
    </p>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  white-space: pre-wrap;
  font-size: 13.5px;
  line-height: 1.85;
  color: #e2e8f0;
  margin-bottom: 8px;
}
.picks {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 6px;
}
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12.5px;
  cursor: pointer;
}
.picks button:hover:not(:disabled) {
  border-color: #3b82f6;
  color: #bfdbfe;
}
.picks button:disabled {
  opacity: 0.45;
  cursor: default;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid #f59e0b;
  font-size: 13.5px;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.5px;
}
.steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}
.step {
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.75;
  color: #cbd5e1;
  opacity: 0.55;
  white-space: pre-wrap;
}
.step.active {
  opacity: 1;
  border-color: #3b82f6;
  background: #172554;
  color: #e2e8f0;
}
.result-box {
  margin-top: 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.8;
  color: #cbd5e1;
  white-space: pre-wrap;
}
.result-box b {
  color: #93c5fd;
}
.answer-line {
  color: #fde68a;
}
.method-line {
  margin-top: 4px;
}
.note {
  margin-top: 10px;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
}
</style>
