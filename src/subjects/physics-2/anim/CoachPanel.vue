<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface OptionItem {
  key: string
  text: string
}

const props = defineProps<{
  title: string
  quizTitle: string
  options: OptionItem[]
  answer: string
  multiple?: boolean
  wrongTip?: string
  rightTip?: string
  answerText: string
  analysis: string
  steps: string[]
  method: string
  formula?: string
  diagram?: string
  diagramLabel?: string
}>()

const sel = ref<string[]>([])
const checked = ref(false)
const step = ref(0)

watch(
  () => props.quizTitle,
  () => {
    sel.value = []
    checked.value = false
    step.value = 0
  }
)

function pick(key: string) {
  if (props.multiple) {
    const i = sel.value.indexOf(key)
    if (i >= 0) sel.value.splice(i, 1)
    else sel.value.push(key)
  } else {
    sel.value = [key]
  }
  checked.value = false
}

const sortedSel = computed(() => [...sel.value].sort().join(''))
const sortedAnswer = computed(() => [...props.answer].sort().join(''))
const ok = computed(() => sortedSel.value === sortedAnswer.value)

function setStep(i: number) {
  step.value = Math.max(0, Math.min(props.steps.length - 1, i))
}
</script>

<template>
  <div class="p2-example">
    <div class="p2-qbox">
      <div class="p2-qtitle">{{ title }}</div>
      <div class="p2-quiz-title">{{ quizTitle }}</div>
      <div class="p2-picks opts">
        <button
          v-for="o in options"
          :key="o.key"
          type="button"
          :class="{ on: sel.includes(o.key) }"
          @click="pick(o.key)"
        >
          <b>{{ o.key }}.</b> {{ o.text }}
        </button>
      </div>
      <div class="p2-picks">
        <button type="button" :disabled="!sel.length" @click="checked = true">提交答案</button>
      </div>
      <div v-if="checked" class="p2-row" :class="ok ? 'ok' : 'bad'">
        <b>{{ ok ? '回答正确！答案 ' + answer : '再想一想，正确答案是 ' + answer }}</b>
        <span>{{ ok ? rightTip || '思路正确，继续看下面的分步解析。' : wrongTip || '对照受力或运动过程再分析一次。' }}</span>
      </div>
    </div>

    <div v-if="formula" class="p2-formula">{{ formula }}</div>

    <div v-if="diagram" class="p2-diagram">
      <div v-if="diagramLabel" class="p2-diagram-label">{{ diagramLabel }}</div>
      <div class="p2-diagram-body" v-html="diagram"></div>
    </div>
    <slot />

    <div class="p2-analysis-head">答案解析</div>
    <div class="p2-row"><b>答案</b><span>{{ answerText }}</span></div>
    <div class="p2-row"><b>解析</b><span>{{ analysis }}</span></div>

    <div class="p2-steps">
      <div
        v-for="(s, i) in steps"
        :key="i"
        class="p2-step"
        :class="{ active: i === step }"
        @click="setStep(i)"
      >
        {{ s }}
      </div>
    </div>
    <div class="p2-picks">
      <button type="button" :disabled="step === 0" @click="setStep(step - 1)">上一步</button>
      <button type="button" :disabled="step >= steps.length - 1" @click="setStep(step + 1)">下一步</button>
    </div>

    <div class="p2-row p2-method"><b>方法提炼</b><span>{{ method }}</span></div>
  </div>
</template>
