export interface CoachOption {
  key: string
  text: string
}

export interface CoachVisual {
  /** 图形类别：数列 / 导数 / 计数 / 概率分布 / 统计 */
  kind: 'seq' | 'deriv' | 'count' | 'prob' | 'stat'
  /** 图形模式 */
  mode: string
  /** 初始参数，供示意图滑块预设 */
  param?: number
}

export interface CoachTab {
  key: string
  /** 标签按钮文字，如「例 1 · 通项公式」 */
  label: string
  /** 题头，如「例 1（通项公式）」 */
  title: string
  /** 题干（Unicode 符号，不使用 LaTeX） */
  quizTitle: string
  options: CoachOption[]
  answer: string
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

/** 按「例 n · 方法」构造精讲标签页数据 */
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
  steps: [string, string, string, string],
  analysis: string,
  method: string,
  visual: CoachVisual
): CoachTab {
  return {
    key: `${lessonId}-t${n}`,
    label: `例 ${n} · ${label}`,
    title: `例 ${n}（${title}）`,
    quizTitle,
    options: opts(...opts4),
    answer,
    wrongTip,
    formula,
    steps,
    analysis,
    answerText: `${answer}。${analysis}`,
    method,
    visual
  }
}
