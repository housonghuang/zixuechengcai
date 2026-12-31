export interface CoachOption {
  key: string
  text: string
}

export interface CoachVisual {
  kind: 'momentum' | 'oscillation' | 'wave' | 'optics'
  mode: string
  param?: number
  paramLabel?: string
  paramMin?: number
  paramMax?: number
  paramStep?: number
  unit?: string
}

export interface CoachTab {
  key: string
  label: string
  title: string
  quizTitle: string
  options: CoachOption[]
  answer: string
  multiple?: boolean
  wrongTip?: string
  formula?: string
  steps: string[]
  answerText: string
  analysis: string
  method: string
  visual: CoachVisual
}

export function opts(a: string, b: string, c: string, d: string): CoachOption[] {
  return [
    { key: 'A', text: a },
    { key: 'B', text: b },
    { key: 'C', text: c },
    { key: 'D', text: d }
  ]
}

export function tab(
  lessonId: string,
  n: 1 | 2 | 3,
  label: string,
  title: string,
  quizTitle: string,
  opts4: [string, string, string, string],
  answer: string,
  wrongTip: string,
  formula: string,
  steps: [string, string, string, string],
  analysis: string,
  method: string,
  visual: CoachVisual,
  multiple = false
): CoachTab {
  const options = opts(...opts4)
  const answerText = [...answer]
    .map((k) => options.find((o) => o.key === k)?.text ?? k)
    .join('；')
  return {
    key: `${lessonId}-t${n}`,
    label: `例 ${n} · ${label}`,
    title: `例 ${n}（${title}）`,
    quizTitle,
    options,
    answer,
    multiple: multiple || answer.length > 1,
    wrongTip,
    formula,
    steps,
    answerText: `${answer}．${answerText}`,
    analysis,
    method,
    visual
  }
}
