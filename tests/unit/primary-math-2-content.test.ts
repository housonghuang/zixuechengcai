import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { primaryMath2 } from '../../src/subjects/primary-math-2'
import { chapters } from '../../src/subjects/primary-math-2/content'
import { exercises } from '../../src/subjects/primary-math-2/exercises'
import { exercisesMore } from '../../src/subjects/primary-math-2/exercisesMore'
import { exercisesHard } from '../../src/subjects/primary-math-2/exercisesHard'
import { exercisesComprehensive } from '../../src/subjects/primary-math-2/exercisesComprehensive'
import { exercisesComprehensiveMore } from '../../src/subjects/primary-math-2/exercisesComprehensiveMore'
import { unitExercises } from '../../src/subjects/primary-math-2/unitExercises'
import { mindmaps } from '../../src/subjects/primary-math-2/mindmaps'
import { lessonMindmaps } from '../../src/subjects/primary-math-2/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/primary-math-2/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [
  exercises,
  exercisesMore,
  exercisesHard,
  exercisesComprehensive,
  exercisesComprehensiveMore
]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}

describe('primary math grade 6 volume 2', () => {
  it('按 2024 人教版六年级下册组织单元', () => {
    expect(primaryMath2.name).toBe('数学')
    expect(chapters).toHaveLength(6)
    expect(chapters.map((c) => c.title)).toEqual([
      '第一单元 负数',
      '第二单元 百分数（二）',
      '第三单元 圆柱与圆锥',
      '第四单元 比例',
      '第五单元 数学广角——鸽巢问题',
      '第六单元 整理和复习'
    ])
    expect(allLessons).toHaveLength(31)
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
      if (ex.type === 'short' && !ex.autoGradable) {
        expect(ex.stem, `${ex.id} 多问解答题应包含小问`).toContain('（1）')
      }
      if (ex.type === 'single' || ex.type === 'multiple') {
        expect(ex.options?.length, ex.id).toBeGreaterThanOrEqual(2)
      }
    }
  })

  it('小节动画均已注册', () => {
    const animIds = new Set<string>()
    for (const l of primaryMath2.chapters.flatMap((c) => c.lessons)) {
      for (const a of l.anims ?? []) {
        animIds.add(a)
        expect(primaryMath2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    expect(animIds.size).toBeGreaterThanOrEqual(10)
  })
})
