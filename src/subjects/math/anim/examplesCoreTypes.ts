export interface CoachExample {
  /** 标签页短名 */
  tab: string
  /** 例题题干（Unicode 数学符号） */
  question: string
  /** 分步解析 */
  steps: string[]
  /** 答案 */
  answer: string
  /** 方法提炼 */
  method: string
}

export interface CoachPack {
  title: string
  subtitle: string
  examples: CoachExample[]
}
