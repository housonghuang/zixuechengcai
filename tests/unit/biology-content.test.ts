import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'
import { biology } from '../../src/subjects/biology'
import { chapters } from '../../src/subjects/biology/content'
import { exercises } from '../../src/subjects/biology/exercises'
import { exercisesExtra } from '../../src/subjects/biology/exercisesExtra'
import { exercisesMore } from '../../src/subjects/biology/exercisesMore'
import { exercisesHard } from '../../src/subjects/biology/exercisesHard'
import { exercisesComprehensive } from '../../src/subjects/biology/exercisesComprehensive'
import { exercisesCoach } from '../../src/subjects/biology/exercisesCoach'
import { unitExercises } from '../../src/subjects/biology/unitExercises'
import { mindmaps } from '../../src/subjects/biology/mindmaps'
import { lessonMindmaps } from '../../src/subjects/biology/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/biology/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [
  exercises,
  exercisesExtra,
  exercisesMore,
  exercisesHard,
  exercisesCoach,
  exercisesComprehensive
]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}

const comprehensiveList = Object.values(exercisesComprehensive).flat()
const comprehensiveIds = new Set(comprehensiveList.map((e) => e.id))

describe('high school biology compulsory volume 1', () => {
  it('按人教版必修第一册组织 6 章 19 节', () => {
    expect(biology.id).toBe('biology')
    expect(biology.name).toBe('生物')
    expect(chapters).toHaveLength(6)
    expect(chapters.map((c) => c.title)).toEqual([
      '第一章 走近细胞',
      '第二章 组成细胞的分子',
      '第三章 细胞的基本结构',
      '第四章 细胞的物质输入和输出',
      '第五章 细胞的能量供应和利用',
      '第六章 细胞的生命历程'
    ])
    expect(allLessons).toHaveLength(19)
    expect(biology.chapters.every((c) => c.gradeId === 'g1s1')).toBe(true)
    expect(biology.chapters.map((c) => c.id)).toEqual(['b1', 'b2', 'b3', 'b4', 'b5', 'b6'])
  })

  it('每个小节都有正文、导图、标签和练习', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(80)
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id].length, l.id).toBeGreaterThanOrEqual(5)
    }
    expect(Object.keys(allPractice).sort()).toEqual(allLessons.map((l) => l.id).sort())
  })

  it('每个单元都有导图、标签和 10 道单元题', () => {
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(unitExercises[c.id], c.id).toHaveLength(10)
    }
  })

  it('题目 id 全局唯一且答案、选项完整', () => {
    const ids = new Set<string>()
    const lists = [...Object.values(allPractice).flat(), ...Object.values(unitExercises).flat()]
    expect(lists.length).toBeGreaterThanOrEqual(300)
    for (const ex of lists) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.stem.length, ex.id).toBeGreaterThan(0)
      expect(ex.answer.length, ex.id).toBeGreaterThan(0)
      if (ex.type === 'single' || ex.type === 'multiple') {
        expect(ex.options?.length, ex.id).toBe(4)
        const letters = ex.answer.split('')
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
        expect(new Set(letters).size, ex.id).toBe(letters.length)
        if (ex.type === 'single') expect(letters, ex.id).toHaveLength(1)
        if (ex.type === 'multiple') expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
      }
      if (ex.type === 'short' && !ex.autoGradable && comprehensiveIds.has(ex.id)) {
        expect(ex.stem, `${ex.id} 多问综合题应包含小问`).toContain('（1）')
        expect(ex.answer, `${ex.id} 参考答案应分问给出`).toContain('（1）')
      }
    }
  })

  it('每章至少 3 道多问综合题，共 24 道', () => {
    expect(comprehensiveList).toHaveLength(24)
    const lessonToChapter = new Map<string, string>()
    for (const c of chapters) for (const l of c.lessons) lessonToChapter.set(l.id, c.id)
    for (const c of chapters) {
      const list = Object.entries(exercisesComprehensive)
        .filter(([lessonId]) => lessonToChapter.get(lessonId) === c.id)
        .flatMap(([, items]) => items)
      expect(list.length, c.id).toBeGreaterThanOrEqual(3)
      expect(
        list.filter((e) => e.type === 'short' && !e.autoGradable && e.stem.includes('（1）')),
        c.id
      ).toHaveLength(4)
    }
  })

  it('合并后的题目均带难度和知识点标签', () => {
    for (const list of Object.values(biology.exercises ?? {})) {
      for (const ex of list) {
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        expect(ex.tags?.length, ex.id).toBeGreaterThan(0)
      }
    }
    for (const c of biology.chapters) {
      for (const ex of c.exercises ?? []) {
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        expect(ex.tags?.length, ex.id).toBeGreaterThan(0)
      }
    }
  })

  it('小节动画均已注册，共 38 个动画 key、17 个组件', () => {
    const animIds = new Set<string>()
    for (const l of biology.chapters.flatMap((c) => c.lessons)) {
      expect(l.anims?.length, l.id).toBeGreaterThan(0)
      for (const a of l.anims ?? []) {
        animIds.add(a)
        expect(biology.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    expect(animIds.size).toBe(38)
    expect(Object.keys(biology.anims ?? {})).toHaveLength(38)
    const components = new Set(Object.values(biology.anims ?? {}).map((a) => a.component))
    expect(components.size).toBe(17)
  })

  it('复用动画通过 props 指定初始主题', () => {
    expect(biology.anims?.['water-salts'].props).toEqual({ initialTab: 'water' })
    expect(biology.anims?.['sugar-lipid'].props).toEqual({ initialTab: 'lipid' })
    expect(biology.anims?.['passive-transport'].props).toEqual({ initialMode: 'passive' })
    expect(biology.anims?.['active-transport'].props).toEqual({ initialMode: 'active' })
    expect(biology.anims?.['cell-differentiation'].props).toEqual({
      initialTab: 'differentiation'
    })
    expect(biology.anims?.['cell-aging'].props).toEqual({ initialTab: 'aging' })
  })

  it('生物整卷与章节小整卷可按规格生成', () => {
    const paper = buildFullPaper(biology)
    expect(paper.spec).toEqual(PAPER_SPECS.biology)
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([12, 4])
    expect(paper.durationSec).toBe(75 * 60)
    expect(paper.sections[0].pointsPer).toBe(3)
    expect(paper.sections[1].pointsPer).toBe(16)
    for (const ex of paper.sections[1].exercises) {
      expect(ex.type, ex.id).toBe('short')
      expect(ex.stem, ex.id).toContain('（1）')
      expect(ex.difficulty, ex.id).toBe(3)
    }

    for (const c of biology.chapters) {
      const unit = buildUnitPaper(biology, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections.map((s) => s.id), c.id).toEqual(['single', 'non-choice'])
      expect(unit!.sections.map((s) => s.exercises.length), c.id).toEqual([6, 4])
      expect(unit!.durationSec, c.id).toBe(30 * 60)
      expect(unit!.sections[1].exercises.length, c.id).toBe(4)
    }
  })
})
