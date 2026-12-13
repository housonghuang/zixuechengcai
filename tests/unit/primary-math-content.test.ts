import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { primaryMath } from '../../src/subjects/primary-math'
import { chapters } from '../../src/subjects/primary-math/content'
import { exercises } from '../../src/subjects/primary-math/exercises'
import { exercisesMore } from '../../src/subjects/primary-math/exercisesMore'
import { exercisesComprehensive } from '../../src/subjects/primary-math/exercisesComprehensive'
import { unitExercises } from '../../src/subjects/primary-math/unitExercises'
import { mindmaps } from '../../src/subjects/primary-math/mindmaps'
import { lessonMindmaps } from '../../src/subjects/primary-math/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/primary-math/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [exercises, exercisesMore, exercisesComprehensive]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}

describe('primary math content', () => {
  it('按 2024 人教版六年级上册组织单元', () => {
    expect(primaryMath.name).toBe('数学')
    expect(chapters).toHaveLength(9)
    expect(chapters.map((c) => c.title)).toEqual([
      '第一单元 确定位置',
      '第二单元 分数乘法',
      '第三单元 分数除法',
      '综合实践 生活中的负数',
      '第四单元 圆',
      '综合实践 体育中的数学',
      '第五单元 百分数',
      '综合实践 水是生命之源',
      '第六单元 复习与关联'
    ])
    expect(allLessons).toHaveLength(31)
    expect(chapters.every((c) => c.gradeId === undefined)).toBe(true)
  })

  it('每个小节都有正文、导图、标签和练习', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(80)
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id], l.id)?.toBeTruthy()
      expect(allPractice[l.id].length, l.id).toBeGreaterThanOrEqual(5)
    }
  })

  it('每个单元都有导图、标签和 10 道单元题', () => {
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(unitExercises[c.id], c.id).toHaveLength(10)
    }
  })

  it('题目 id 全局唯一且答案完整', () => {
    const ids = new Set<string>()
    const lists = [...Object.values(allPractice).flat(), ...Object.values(unitExercises).flat()]
    for (const ex of lists) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.stem.length, ex.id).toBeGreaterThan(0)
      expect(ex.answer.length, ex.id).toBeGreaterThan(0)
      if (ex.type === 'short') {
        if (ex.autoGradable) {
          expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        } else {
          expect(ex.stem, `${ex.id} 多问解答题应包含小问`).toContain('（1）')
        }
      }
      if (ex.type === 'single' || ex.type === 'multiple') {
        expect(ex.options?.length, ex.id).toBeGreaterThanOrEqual(2)
      }
    }
  })

  it('小节正确挂载动画并注册到学科', () => {
    const animIds = new Set<string>()
    for (const l of primaryMath.chapters.flatMap((c) => c.lessons)) {
      for (const a of l.anims ?? []) {
        animIds.add(a)
        expect(primaryMath.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    expect(animIds.size).toBeGreaterThan(10)
  })
})
