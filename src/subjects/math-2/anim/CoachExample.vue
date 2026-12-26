<script setup lang="ts">
import { ref } from 'vue'

interface OptionItem {
  key: string
  text: string
}

const props = defineProps<{
  title: string
  quizTitle: string
  options: OptionItem[]
  answer: string
  wrongTip: string
  rightTip: string
  answerText: string
  analysis: string
  steps: string[]
  method: string
  formula?: string
}>()

const sel = ref('')
const checked = ref(false)
const step = ref(0)

function pick(key: string) {
  sel.value = key
  checked.value = false
}
function setStep(i: number) {
  step.value = Math.max(0, Math.min(props.steps.length - 1, i))
}
</script>

<template>
  <div class="coach-example">
    <div class="m2-qbox">
      <div class="m2-qtitle">{{ title }}</div>
      <div class="m2-quiz-title">{{ quizTitle }}</div>
      <div class="m2-picks opts">
        <button
          v-for="o in options"
          :key="o.key"
          :class="{ on: sel === o.key }"
          @click="pick(o.key)"
        >
          <b>{{ o.key }}.</b> {{ o.text }}
        </button>
      </div>
      <div class="m2-picks">
        <button :disabled="!sel" @click="checked = true">提交答案</button>
      </div>
      <div v-if="checked" class="m2-row" :class="sel === answer ? 'ok' : 'bad'">
        <b>{{ sel === answer ? '回答正确！' : '再想一想，正确答案是 ' + answer }}</b>
        <span>{{ sel === answer ? rightTip : wrongTip }}</span>
      </div>
    </div>
    <div v-if="formula" class="m2-formula">{{ formula }}</div>
    <slot />
    <div class="m2-analysis-head">答案解析</div>
    <div class="m2-row"><b>答案</b><span>{{ answerText }}</span></div>
    <div class="m2-row"><b>解析</b><span>{{ analysis }}</span></div>
    <div class="m2-steps">
      <div
        v-for="(s, i) in steps"
        :key="i"
        class="m2-step"
        :class="{ active: i === step }"
      >{{ s }}</div>
    </div>
    <div class="m2-picks">
      <button :disabled="step === 0" @click="setStep(step - 1)">上一步</button>
      <button :disabled="step >= steps.length - 1" @click="setStep(step + 1)">下一步</button>
    </div>
    <div class="m2-row"><b>方法提炼</b><span>{{ method }}</span></div>
  </div>
</template>
