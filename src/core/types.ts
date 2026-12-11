import type { Component } from 'vue'

export interface Lesson {
  id: string
  title: string
  body: string
  /** 该小节需要渲染的动画 id（对应学科模块 anims 中的 key） */
  anims?: string[]
}

export interface Chapter {
  id: string
  title: string
  summary: string
  lessons: Lesson[]
}

export interface AnimDef {
  component: Component
  props?: Record<string, unknown>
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
}
