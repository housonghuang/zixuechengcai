import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'
import { juniorBiology2 } from '../../src/subjects/junior-biology-2'
import { chapters } from '../../src/subjects/junior-biology-2/content'
import { exercises } from '../../src/subjects/junior-biology-2/exercises'
import { exercisesExtra } from '../../src/subjects/junior-biology-2/exercisesExtra'
import { exercisesMore } from '../../src/subjects/junior-biology-2/exercisesMore'
import { exercisesHard } from '../../src/subjects/junior-biology-2/exercisesHard'
import { exercisesComprehensive } from '../../src/subjects/junior-biology-2/exercisesComprehensive'
import { exercisesCoach } from '../../src/subjects/junior-biology-2/exercisesCoach'
import { unitExercises } from '../../src/subjects/junior-biology-2/unitExercises'
import { mindmaps } from '../../src/subjects/junior-biology-2/mindmaps'
import { lessonMindmaps } from '../../src/subjects/junior-biology-2/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/junior-biology-2/tags'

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

describe('七年级下生物（junior-biology-2）', () => {
  it('按人教版（2024）七年级下册组织 7 章 18 节', () => {
    expect(juniorBiology2.id).toBe('junior-biology-2')
    expect(juniorBiology2.name).toBe('生物')
    expect(chapters).toHaveLength(7)
    expect(chapters.map((c) => c.title)).toEqual([
      '第一章 被子植物的一生',
      '第二章 植物体内的物质与能量变化',
      '第一章 人的生殖和发育',
      '第二章 人体的营养',
      '第三章 人体的呼吸',
      '第四章 人体内物质的运输',
      '第五章 人体内废物的排出'
    ])
    expect(allLessons).toHaveLength(18)
    expect(juniorBiology2.chapters.every((c) => c.gradeId === 'g7s2')).toBe(true)
    expect(juniorBiology2.chapters.map((c) => c.id)).toEqual([
      'jb2-1',
      'jb2-2',
      'jb2-3',
      'jb2-4',
      'jb2-5',
      'jb2-6',
      'jb2-7'
    ])
    expect(chapters[6].lessons).toHaveLength(1)
  })

  it('每个小节都有正文、导图、标签和练习', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('典型题型与典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯 **中考常考**')
      expect(l.body, l.id).not.toContain('高考')
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id].length, l.id).toBeGreaterThanOrEqual(16)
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
    expect(lists).toHaveLength(379)
    for (const ex of lists) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.id.startsWith('j2') || ex.id.startsWith('jb2-'), ex.id).toBe(true)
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
        expect(ex.analysis ?? '', `${ex.id} 解析应分问给出`).toContain('（1）')
      }
    }
  })

  it('每章 3 道多问综合题，共 21 道，其中 7 道重点综合', () => {
    expect(comprehensiveList).toHaveLength(21)
    expect(comprehensiveList.every((e) => e.type === 'short' && !e.autoGradable)).toBe(true)
    const lessonToChapter = new Map<string, string>()
    for (const c of chapters) for (const l of c.lessons) lessonToChapter.set(l.id, c.id)
    for (const c of chapters) {
      const list = Object.entries(exercisesComprehensive)
        .filter(([lessonId]) => lessonToChapter.get(lessonId) === c.id)
        .flatMap(([, items]) => items)
      expect(list, c.id).toHaveLength(3)
      const key = `${c.id}-c4`
      const ex = list.find((e) => e.id === key)
      expect(ex, key).toBeTruthy()
      expect(ex!.tags, key).toContain('重点题型')
      expect(ex!.answer.length, key).toBeGreaterThan(10)
      expect(ex!.analysis?.length ?? 0, key).toBeGreaterThan(30)
    }
  })

  it('合并后的题目均带难度和知识点标签，重点题型齐全', () => {
    for (const list of Object.values(juniorBiology2.exercises ?? {})) {
      for (const ex of list) {
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        expect(ex.tags?.length, ex.id).toBeGreaterThan(0)
      }
    }
    for (const c of juniorBiology2.chapters) {
      for (const ex of c.exercises ?? []) {
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
        expect(ex.tags?.length, ex.id).toBeGreaterThan(0)
      }
    }
    const keyExercises = Object.values(juniorBiology2.exercises ?? {})
      .flat()
      .filter((e) => e.tags?.includes('重点题型'))
    expect(keyExercises).toHaveLength(79)
  })

  it('小节动画均已注册，共 36 个动画 key、19 个组件', () => {
    const animIds = new Set<string>()
    for (const l of juniorBiology2.chapters.flatMap((c) => c.lessons)) {
      expect(l.anims?.length, l.id).toBeGreaterThan(0)
      expect(l.anims, l.id).toContain(`${l.id}-lab`)
      expect(l.anims, l.id).toContain(`${l.id}-coach`)
      for (const a of l.anims ?? []) {
        animIds.add(a)
        expect(juniorBiology2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    expect(animIds.size).toBe(36)
    expect(Object.keys(juniorBiology2.anims ?? {})).toHaveLength(36)
    const components = new Set(Object.values(juniorBiology2.anims ?? {}).map((a) => a.component))
    expect(components.size).toBe(19)
    for (const l of allLessons) {
      expect(juniorBiology2.anims?.[`${l.id}-coach`].props).toEqual({
        lessonId: l.id,
        title: '例题精讲'
      })
    }
  })

  it('生物整卷与章节小整卷可按规格生成', () => {
    const paper = buildFullPaper(juniorBiology2)
    expect(paper.spec).toEqual(PAPER_SPECS['junior-biology-2'])
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([12, 4])
    expect(paper.durationSec).toBe(75 * 60)
    expect(paper.sections[0].pointsPer).toBe(3)
    expect(paper.sections[1].pointsPer).toBe(16)
    expect(paper.sections[0].exercises.filter((e) => e.difficulty === 1)).toHaveLength(4)
    expect(paper.sections[0].exercises.filter((e) => e.difficulty === 2)).toHaveLength(8)
    for (const ex of paper.sections[1].exercises) {
      expect(ex.type, ex.id).toBe('short')
      expect(ex.stem, ex.id).toContain('（1）')
      expect(ex.difficulty, ex.id).toBe(3)
    }

    for (const c of juniorBiology2.chapters) {
      const unit = buildUnitPaper(juniorBiology2, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections.map((s) => s.id), c.id).toEqual(['single', 'non-choice'])
      expect(unit!.sections.map((s) => s.exercises.length), c.id).toEqual([6, 4])
      expect(unit!.durationSec, c.id).toBe(30 * 60)
    }
  })
})
