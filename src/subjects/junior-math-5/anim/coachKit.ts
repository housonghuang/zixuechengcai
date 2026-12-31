export interface CoachOption {
  key: string
  text: string
}

export interface CoachCase {
  label: string
  detail: string
  formula?: string
  note?: string
}

/** 小学数学通用例题精讲单个标签页的数据 */
export interface CoachTab {
  key: string
  /** 标签按钮文字，如「例 1 · 分类方法」 */
  label: string
  /** 题头，如「例 1（物质分类）」 */
  title: string
  /** 题干 */
  quizTitle: string
  options: CoachOption[]
  /** 单选 'B'，多选 'ACD' */
  answer: string
  multiple?: boolean
  wrongTip?: string
  formula?: string
  /** 示意图每一行的文字，组件渲染为 SVG 步骤卡片 */
  diagram?: string[]
  /** 可切换的情境/案例 */
  cases?: CoachCase[]
  /** 分步演示步骤（可自动播放，支持倍速） */
  steps: string[]
  /** 答案区的详细解析 */
  answerText: string
  /** 解析 */
  analysis: string
  /** 方法提炼 */
  method: string
}

export function opts(a: string, b: string, c: string, d: string): CoachOption[] {
  return [
    { key: 'A', text: a },
    { key: 'B', text: b },
    { key: 'C', text: c },
    { key: 'D', text: d }
  ]
}

export function single(
  t: Omit<CoachTab, 'options' | 'answer' | 'multiple'> & {
    options: CoachOption[]
    answer: string
  }
): CoachTab {
  return { ...t, multiple: false }
}

export function judge(
  t: Omit<CoachTab, 'options' | 'answer' | 'multiple'> & { answer: '对' | '错' }
): CoachTab {
  return {
    ...t,
    options: [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' }
    ],
    answer: t.answer === '对' ? 'A' : 'B',
    multiple: false
  }
}

/** 七年级下册精讲通用构造器：按「例 n · 方法」自动生成标签与题头 */
export function tab(
  lessonId: string,
  n: 1 | 2 | 3 | 4,
  label: string,
  title: string,
  quizTitle: string,
  opts4: [string, string, string, string],
  answer: string,
  wrongTip: string,
  formula: string,
  diagram: [string, string, string, string],
  steps: [string, string, string, string],
  analysis: string,
  method: string
): CoachTab {
  return single({
    key: `${lessonId}-t${n}`,
    label: `例 ${n} · ${label}`,
    title: `例 ${n}（${title}）`,
    quizTitle,
    options: opts(...opts4),
    answer,
    wrongTip,
    formula,
    diagram,
    steps,
    answerText: `${answer}。${analysis}`,
    analysis,
    method
  })
}
