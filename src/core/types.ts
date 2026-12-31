import type { Component } from 'vue'

export interface Lesson {
  id: string
  title: string
  body: string
  /** 该小节需要渲染的动画 id（对应学科模块 anims 中的 key） */
  anims?: string[]
  /** 小节思维导图（Markdown 大纲） */
  mindmap?: string
  /** 离子反应方程式对照（默认显示离子方程式） */
  equations?: EquationPair[]
}

export interface EquationPair {
  /** 普通（化学）方程式 */
  molecular: string
  /** 离子方程式 */
  ionic: string
  note?: string
}

export interface Chapter {
  id: string
  title: string
  summary: string
  lessons: Lesson[]
  /** 所属年级/学期，如 g1s1；缺省视为高一上 */
  gradeId?: string
  /** 同时出现在多个年级/学期（如九年级全一册物理），优先于 gradeId 用于筛选 */
  gradeIds?: string[]
  /** 章节思维导图（Markdown 大纲） */
  mindmap?: string
  /** 单元过关练习 */
  exercises?: Exercise[]
}

export interface AnimDef {
  component: Component
  props?: Record<string, unknown>
}

export type ExerciseType = 'single' | 'multiple' | 'judge' | 'fill' | 'short'

export interface Exercise {
  id: string
  type: ExerciseType
  stem: string
  options?: string[]
  /** 单选/多选用字母，如 'A'、'AC'；判断用 '对'/'错'；填空用文本；解答用参考答案 */
  answer: string
  /** 填空题可接受的其它写法 */
  accept?: string[]
  analysis?: string
  /** 题目来源标注，如「高考真题改编」「高考常考」 */
  source?: string
  /** 难度：1 基础，2 中档，3 拔高 */
  difficulty?: 1 | 2 | 3
  /** 知识点标签，用于搜题与薄弱点分析 */
  tags?: string[]
  /** 解答题是否可自动判分（方程式、数值等） */
  autoGradable?: boolean
}

export interface Subject {
  id: string
  /** 学科名，如「化学」 */
  name: string
  /** 单字/短名，用于角标 */
  short: string
  /** emoji 或图标字符 */
  icon: string
  /** 主题色 */
  color: string
  description: string
  chapters: Chapter[]
  /** 该学科可用的动画注册表 */
  anims?: Record<string, AnimDef>
  /** 按 lessonId 组织的练习题 */
  exercises?: Record<string, Exercise[]>
}
