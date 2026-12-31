import { describe, expect, it } from 'vitest'
import {
  DEFAULT_PAPER_SPEC,
  PAPER_SPECS,
  buildFullPaper,
  buildUnitPaper,
  getPaperSpec
} from '../../src/core/paper'
import type { Chapter, Exercise, ExerciseType, Lesson, Subject } from '../../src/core/types'
import { math } from '../../src/subjects/math'

function ex(
  id: string,
  type: ExerciseType | 'short',
  difficulty: 1 | 2 | 3 = 1,
  extra: Partial<Exercise> = {}
): Exercise {
  return {
    id,
    type: type as ExerciseType,
    stem: extra.stem ?? `题目 ${id}`,
    answer: 'A',
    difficulty,
    ...extra
  }
}

function short(id: string, difficulty: 1 | 2 | 3 = 3, multi = true): Exercise {
  return ex(id, 'short', difficulty, {
    stem: multi ? `综合题 ${id}（1）第一问（2）第二问` : `简答题 ${id}`,
    autoGradable: !multi
  })
}

function subject(id: string, lessons: Record<string, Exercise[]>, chapters: Chapter[] = []): Subject {
  return {
    id,
    name: id,
    short: id[0],
    icon: 'x',
    color: '#000',
    description: '',
    chapters,
    exercises: lessons
  }
}

function lesson(id: string): Lesson {
  return { id, title: id, body: '' }
}

function chapter(id: string, lessonIds: string[], extras: Exercise[] = []): Chapter {
  return {
    id,
    title: id,
    summary: '',
    lessons: lessonIds.map(lesson),
    exercises: extras
  }
}

function allExercises(paper: ReturnType<typeof buildFullPaper> | NonNullable<ReturnType<typeof buildUnitPaper>>) {
  return paper.sections.flatMap((s) => s.exercises)
}

describe('paper specs', () => {
  it('按学科返回整卷规格', () => {
    expect(getPaperSpec('physics')).toEqual(PAPER_SPECS.physics)
    expect(getPaperSpec('chemistry').durationSec).toBe(75 * 60)
    expect(getPaperSpec('chemistry-2').durationSec).toBe(75 * 60)
    expect(getPaperSpec('chemistry-2').total).toBe(15)
    expect(getPaperSpec('biology')).toEqual(PAPER_SPECS.biology)
    expect(getPaperSpec('biology').total).toBe(16)
    expect(getPaperSpec('biology').durationSec).toBe(75 * 60)
    expect(getPaperSpec('math').total).toBe(19)
    expect(getPaperSpec('primary-math').durationSec).toBe(60 * 60)
    expect(getPaperSpec('primary-math-2').durationSec).toBe(60 * 60)
    expect(getPaperSpec('junior-math')).toEqual(PAPER_SPECS['junior-math'])
    expect(getPaperSpec('junior-math').total).toBe(22)
    expect(getPaperSpec('junior-math').durationSec).toBe(120 * 60)
    expect(getPaperSpec('junior-math-3')).toEqual(PAPER_SPECS['junior-math-2'])
    expect(getPaperSpec('junior-math-3').total).toBe(22)
    expect(getPaperSpec('junior-math-3').durationSec).toBe(120 * 60)
    expect(getPaperSpec('junior-math-4')).toEqual(PAPER_SPECS['junior-math-2'])
    expect(getPaperSpec('junior-math-4').total).toBe(22)
    expect(getPaperSpec('junior-math-4').durationSec).toBe(120 * 60)
    expect(getPaperSpec('junior-math-5')).toEqual(PAPER_SPECS['junior-math-2'])
    expect(getPaperSpec('junior-math-5').total).toBe(22)
    expect(getPaperSpec('junior-math-5').durationSec).toBe(120 * 60)
    expect(getPaperSpec('junior-math-6')).toEqual(PAPER_SPECS['junior-math-2'])
    expect(getPaperSpec('junior-math-6').total).toBe(22)
    expect(getPaperSpec('junior-math-6').durationSec).toBe(120 * 60)
    expect(getPaperSpec('junior-chemistry')).toEqual(PAPER_SPECS['junior-chemistry'])
    expect(getPaperSpec('junior-chemistry').total).toBe(22)
    expect(getPaperSpec('junior-chemistry').durationSec).toBe(60 * 60)
    expect(getPaperSpec('junior-chemistry-2')).toEqual(PAPER_SPECS['junior-chemistry'])
    expect(getPaperSpec('junior-chemistry-2').total).toBe(22)
    expect(getPaperSpec('junior-chemistry-2').durationSec).toBe(60 * 60)
    expect(getPaperSpec('history')).toEqual(DEFAULT_PAPER_SPEC)
  })
})

describe('buildFullPaper', () => {
  it('物理整卷包含单选/多选/实验/计算四部分', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 6 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 6 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 4 }, (_, i) => ex(`m2-${i}`, 'multiple', 2)),
        ex('m3-0', 'multiple', 3)
      ],
      'paper-tape': [ex('exp2', 'fill', 2), ex('exp1', 'fill', 1)],
      l2: Array.from({ length: 4 }, (_, i) => short(`c-${i}`, 3))
    }
    const paper = buildFullPaper(subject('physics', exercises))
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'experiment', 'calculation'])
    expect(paper.sections[0].exercises).toHaveLength(8)
    expect(paper.sections[1].exercises).toHaveLength(4)
    expect(paper.sections[2].exercises).toHaveLength(2)
    expect(paper.sections[3].exercises).toHaveLength(3)
    expect(allExercises(paper)).toHaveLength(17)
    expect(paper.durationSec).toBe(90 * 60)
    expect(paper.spec).toEqual(PAPER_SPECS.physics)
    expect(paper.sections[0].instruction).toContain('8 题')
    expect(paper.sections[0].pointsPer).toBe(4)
  })

  it('物理实验题也接受可自动判分的解答题', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [ex('s1', 'single', 1), ex('s2', 'single', 2)],
      'hooke-law': [ex('short-exp', 'short', 2, { stem: '实验题', autoGradable: true })]
    }
    const paper = buildFullPaper(subject('physics', exercises))
    expect(paper.sections[2].exercises.map((e) => e.id)).toEqual(['short-exp'])
  })

  it('化学整卷包含选择与非选择两部分', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 6 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 6 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 3 }, (_, i) => ex(`f-${i}`, 'fill', 2)),
        ...Array.from({ length: 4 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const paper = buildFullPaper(subject('chemistry', exercises))
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(paper.sections[0].exercises).toHaveLength(10)
    expect(paper.sections[1].exercises).toHaveLength(5)
    expect(paper.durationSec).toBe(75 * 60)
  })

  it('初三化学整卷按广东中考口径分单选/填空/实验与计算三部分，满分 100 分', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 8 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 9 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 5 }, (_, i) => ex(`f-${i}`, 'fill', 2)),
        ...Array.from({ length: 4 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const paper = buildFullPaper(subject('junior-chemistry', exercises))
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper.sections[0].exercises).toHaveLength(15)
    expect(paper.sections[1].exercises).toHaveLength(4)
    expect(paper.sections[2].exercises).toHaveLength(3)
    expect(paper.durationSec).toBe(60 * 60)
    const total = paper.sections.reduce(
      (sum, s) => sum + s.exercises.reduce((n, _e, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(total).toBe(100)

    const paper2 = buildFullPaper(subject('junior-chemistry-2', exercises))
    expect(paper2.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper2.sections[0].exercises).toHaveLength(15)
    expect(paper2.sections[1].exercises).toHaveLength(4)
    expect(paper2.sections[2].exercises).toHaveLength(3)
    expect(paper2.durationSec).toBe(60 * 60)
    const total2 = paper2.sections.reduce(
      (sum, s) => sum + s.exercises.reduce((n, _e, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(total2).toBe(100)
  })

  it('数学整卷包含选择/多选/填空/解答，解答题使用逐题分值', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 5 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 5 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 3 }, (_, i) => ex(`m2-${i}`, 'multiple', 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`m3-${i}`, 'multiple', 3)),
        ...Array.from({ length: 2 }, (_, i) => ex(`f1-${i}`, 'fill', 1)),
        ...Array.from({ length: 3 }, (_, i) => ex(`f2-${i}`, 'fill', 2)),
        ...Array.from({ length: 6 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const paper = buildFullPaper(subject('math', exercises))
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'fill', 'short'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([8, 3, 3, 5])
    expect(paper.sections[3].points).toEqual([13, 15, 15, 17, 17])
    expect(paper.sections[3].instruction).toContain('77 分')
    expect(paper.durationSec).toBe(120 * 60)
  })

  it('生物整卷包含 12 道单选和 4 道多问非选择题', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 5 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 9 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 3 }, (_, i) => ex(`f-${i}`, 'fill', 2)),
        ...Array.from({ length: 5 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const paper = buildFullPaper(subject('biology', exercises))
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(paper.sections[0].exercises).toHaveLength(12)
    expect(paper.sections[1].exercises).toHaveLength(4)
    expect(allExercises(paper)).toHaveLength(16)
    expect(paper.sections[0].pointsPer).toBe(3)
    expect(paper.sections[1].pointsPer).toBe(16)
    expect(paper.sections[0].instruction).toContain('36 分')
    expect(paper.sections[1].instruction).toContain('64 分')
    expect(paper.durationSec).toBe(75 * 60)
    expect(paper.spec).toEqual(PAPER_SPECS.biology)
  })

  it('初中数学整卷包含单选/填空/解答三部分，满分 100 分', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 8 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 6 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 4 }, (_, i) => ex(`f1-${i}`, 'fill', 1)),
        ...Array.from({ length: 5 }, (_, i) => ex(`f2-${i}`, 'fill', 2)),
        ...Array.from({ length: 8 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const paper = buildFullPaper(subject('junior-math', exercises))
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([10, 6, 6])
    expect(paper.sections[0].pointsPer).toBe(3)
    expect(paper.sections[1].pointsPer).toBe(3)
    expect(paper.sections[2].points).toEqual([8, 8, 8, 8, 10, 10])
    expect(paper.sections[2].instruction).toContain('52 分')
    const total = paper.sections.reduce(
      (sum, s) =>
        sum + s.exercises.reduce((n, _ex, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(total).toBe(100)
    expect(paper.durationSec).toBe(120 * 60)
    expect(paper.spec).toEqual(PAPER_SPECS['junior-math'])
    const paper3 = buildFullPaper(subject('junior-math-3', exercises))
    expect(paper3.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper3.sections.map((s) => s.exercises.length)).toEqual([10, 6, 6])
    expect(paper3.durationSec).toBe(120 * 60)
    expect(paper3.spec).toEqual(PAPER_SPECS['junior-math-3'])
    const paper4 = buildFullPaper(subject('junior-math-4', exercises))
    expect(paper4.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper4.sections.map((s) => s.exercises.length)).toEqual([10, 6, 6])
    expect(paper4.durationSec).toBe(120 * 60)
    expect(paper4.spec).toEqual(PAPER_SPECS['junior-math-4'])
    const paper5 = buildFullPaper(subject('junior-math-5', exercises))
    expect(paper5.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper5.sections.map((s) => s.exercises.length)).toEqual([10, 6, 6])
    expect(paper5.durationSec).toBe(120 * 60)
    expect(paper5.spec).toEqual(PAPER_SPECS['junior-math-5'])
    const paper6 = buildFullPaper(subject('junior-math-6', exercises))
    expect(paper6.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper6.sections.map((s) => s.exercises.length)).toEqual([10, 6, 6])
    expect(paper6.durationSec).toBe(120 * 60)
    expect(paper6.spec).toEqual(PAPER_SPECS['junior-math-6'])
  })

  it('初中数学题量不足时按现有题目组卷', () => {
    const paper = buildFullPaper(subject('junior-math', {}))
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(allExercises(paper)).toEqual([])
    expect(paper.sections[2].instruction).toContain('0 分')
  })

  it('其他学科使用通用组卷', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 20 }, (_, i) => ex(`s-${i}`, 'single', 1)),
        ...Array.from({ length: 5 }, (_, i) => ex(`f-${i}`, 'fill', 1)),
        ...Array.from({ length: 3 }, (_, i) => short(`c-${i}`, 2))
      ]
    }
    const paper = buildFullPaper(subject('history', exercises))
    expect(paper.sections).toHaveLength(2)
    expect(paper.sections[0].exercises).toHaveLength(10)
    expect(paper.sections[1].exercises).toHaveLength(6)
    expect(paper.spec).toEqual(DEFAULT_PAPER_SPEC)
  })

  it('小学数学使用填空/选择/计算/解决问题四部分', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 5 }, (_, i) => ex(`f1-${i}`, 'fill', 1)),
        ...Array.from({ length: 12 }, (_, i) => ex(`f2-${i}`, 'fill', 2)),
        ...Array.from({ length: 8 }, (_, i) => ex(`s-${i}`, 'single', 1)),
        ...Array.from({ length: 5 }, (_, i) => short(`c-${i}`, 2))
      ]
    }
    for (const id of ['primary-math', 'primary-math-2']) {
      const paper = buildFullPaper(subject(id, exercises))
      expect(paper.sections.map((s) => s.id), id).toEqual(['fill', 'single', 'calculation', 'solve'])
      expect(paper.sections.map((s) => s.exercises.length), id).toEqual([8, 6, 6, 4])
      expect(allExercises(paper), id).toHaveLength(24)
      expect(paper.sections[3].points, id).toEqual([7, 7, 8, 8])
      expect(paper.durationSec, id).toBe(60 * 60)
      expect(paper.spec.total, id).toBe(24)
    }
  })

  it('题量不足时按现有题目组卷', () => {
    const paper = buildFullPaper(subject('physics', {}))
    expect(allExercises(paper)).toEqual([])
    expect(paper.sections).toHaveLength(4)
  })

  it('相同 id 的题目不会重复出现', () => {
    const dup = ex('same', 'single', 1)
    const exercises: Record<string, Exercise[]> = {
      a: [dup, dup, ex('other', 'single', 1)],
      b: [dup]
    }
    const paper = buildFullPaper(subject('physics', exercises))
    const ids = allExercises(paper).map((e) => e.id)
    expect(ids.filter((id) => id === 'same')).toHaveLength(1)
  })
})

describe('buildUnitPaper', () => {
  it('综合题不足 2 道时回退到普通单元过关', () => {
    const s = subject('math', { l1: [ex('s', 'single', 1), short('c1')] }, [chapter('ch', ['l1'])])
    expect(buildUnitPaper(s, s.chapters[0])).toBeNull()
  })

  it('初中数学章节小整卷使用单选 + 填空 + 解答', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 4 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 4 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 3 }, (_, i) => ex(`f1-${i}`, 'fill', 1)),
        ...Array.from({ length: 3 }, (_, i) => ex(`f2-${i}`, 'fill', 2)),
        ...Array.from({ length: 3 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('junior-math', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper).not.toBeNull()
    expect(paper.sections.map((x) => x.id)).toEqual(['single', 'fill', 'short'])
    expect(paper.sections.map((x) => x.exercises.length)).toEqual([6, 4, 2])
    expect(paper.durationSec).toBe(45 * 60)
    expect(allExercises(paper)).toHaveLength(12)
    const total = paper.sections.reduce((sum, sec) => sum + sec.exercises.length * sec.pointsPer, 0)
    expect(total).toBe(60)
    const s3 = subject('junior-math-3', exercises, [chapter('ch', ['l1'])])
    const paper3 = buildUnitPaper(s3, s3.chapters[0])!
    expect(paper3.sections.map((x) => x.id)).toEqual(['single', 'fill', 'short'])
    expect(paper3.sections.map((x) => x.exercises.length)).toEqual([6, 4, 2])
    expect(paper3.durationSec).toBe(45 * 60)
    expect(paper3.sections.reduce((sum, sec) => sum + sec.exercises.length * sec.pointsPer, 0)).toBe(60)
    const s4 = subject('junior-math-4', exercises, [chapter('ch', ['l1'])])
    const paper4 = buildUnitPaper(s4, s4.chapters[0])!
    expect(paper4.sections.map((x) => x.id)).toEqual(['single', 'fill', 'short'])
    expect(paper4.sections.map((x) => x.exercises.length)).toEqual([6, 4, 2])
    expect(paper4.durationSec).toBe(45 * 60)
    expect(paper4.sections.reduce((sum, sec) => sum + sec.exercises.length * sec.pointsPer, 0)).toBe(60)
    const s5 = subject('junior-math-5', exercises, [chapter('ch', ['l1'])])
    const paper5 = buildUnitPaper(s5, s5.chapters[0])!
    expect(paper5.sections.map((x) => x.id)).toEqual(['single', 'fill', 'short'])
    expect(paper5.sections.map((x) => x.exercises.length)).toEqual([6, 4, 2])
    expect(paper5.durationSec).toBe(45 * 60)
    expect(paper5.sections.reduce((sum, sec) => sum + sec.exercises.length * sec.pointsPer, 0)).toBe(60)
    const s6 = subject('junior-math-6', exercises, [chapter('ch', ['l1'])])
    const paper6 = buildUnitPaper(s6, s6.chapters[0])!
    expect(paper6.sections.map((x) => x.id)).toEqual(['single', 'fill', 'short'])
    expect(paper6.sections.map((x) => x.exercises.length)).toEqual([6, 4, 2])
    expect(paper6.durationSec).toBe(45 * 60)
    expect(paper6.sections.reduce((sum, sec) => sum + sec.exercises.length * sec.pointsPer, 0)).toBe(60)
  })

  it('初中数学高难题不足时用其他综合题补足', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 3 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 3 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`f1-${i}`, 'fill', 1)),
        ...Array.from({ length: 2 }, (_, i) => ex(`f2-${i}`, 'fill', 2)),
        short('c-1', 1),
        short('c-2', 1)
      ]
    }
    const s = subject('junior-math', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper.sections[2].exercises).toHaveLength(2)
    expect(paper.sections[2].exercises.map((e) => e.id).sort()).toEqual(['c-1', 'c-2'])
  })

  it('初中数学题量不足 8 题时返回 null', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 4 }, (_, i) => ex(`s-${i}`, 'single', 1)),
        short('c-1', 3),
        short('c-2', 3)
      ]
    }
    const s = subject('junior-math', exercises, [chapter('ch', ['l1'])])
    expect(buildUnitPaper(s, s.chapters[0])).toBeNull()
  })

  it('数学章节小整卷包含四部分', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 2 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 2 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`m-${i}`, 'multiple', 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`f-${i}`, 'fill', 2)),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('math', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper).not.toBeNull()
    expect(paper.sections.map((x) => x.id)).toEqual(['single', 'multiple', 'fill', 'short'])
    expect(paper.durationSec).toBe(45 * 60)
    expect(allExercises(paper)).toHaveLength(10)
  })

  it('数学高难题不足时用其他综合题补足', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 4 }, (_, i) => ex(`s-${i}`, 'single', 1)),
        ...Array.from({ length: 2 }, (_, i) => ex(`m-${i}`, 'multiple', 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`f-${i}`, 'fill', 2)),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 1))
      ]
    }
    const s = subject('math', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper.sections[3].exercises).toHaveLength(2)
  })

  it('数学题量不足 8 题时返回 null', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 4 }, (_, i) => ex(`s-${i}`, 'single', 1)),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('math', exercises, [chapter('ch', ['l1'])])
    expect(buildUnitPaper(s, s.chapters[0])).toBeNull()
  })

  it('化学章节小整卷使用选择 + 非选择', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 6 }, (_, i) => ex(`s-${i}`, 'single', i % 2 === 0 ? 1 : 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`f-${i}`, 'fill', 2)),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('chemistry', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper.sections.map((x) => x.id)).toEqual(['single', 'non-choice'])
    expect(paper.sections[1].exercises).toHaveLength(4)
    expect(paper.durationSec).toBe(30 * 60)
  })

  it('化学中档填空不足时用其他填空补足', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 4 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 4 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ex('f2', 'fill', 2),
        ex('f1', 'fill', 1),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('chemistry', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper.sections[1].exercises.map((e) => e.id)).toEqual(expect.arrayContaining(['f2', 'f1']))
  })

  it('生物章节小整卷使用选择 + 非选择', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 6 }, (_, i) => ex(`s-${i}`, 'single', i % 2 === 0 ? 1 : 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`f-${i}`, 'fill', 2)),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('biology', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper.sections.map((x) => x.id)).toEqual(['single', 'non-choice'])
    expect(paper.sections[0].exercises).toHaveLength(6)
    expect(paper.sections[1].exercises).toHaveLength(4)
    expect(paper.durationSec).toBe(30 * 60)
  })

  it('生物中档填空不足时用其他填空补足', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 4 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 4 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ex('f2', 'fill', 2),
        ex('f1', 'fill', 1),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('biology', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper.sections[1].exercises.map((e) => e.id)).toEqual(expect.arrayContaining(['f2', 'f1']))
  })

  it('物理章节小整卷使用选择 + 多选 + 计算', () => {
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 6 }, (_, i) => ex(`s-${i}`, 'single', i % 2 === 0 ? 1 : 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`m-${i}`, 'multiple', 2)),
        ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('physics', exercises, [chapter('ch', ['l1'])])
    const paper = buildUnitPaper(s, s.chapters[0])!
    expect(paper.sections.map((x) => x.id)).toEqual(['single', 'multiple', 'calculation'])
    expect(paper.durationSec).toBe(30 * 60)
  })

  it('物理缺少多选题或题量不足时返回 null', () => {
    const noMultiple = subject(
      'physics',
      {
        l1: [
          ...Array.from({ length: 6 }, (_, i) => ex(`s-${i}`, 'single', 1)),
          ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))
        ]
      },
      [chapter('ch', ['l1'])]
    )
    expect(buildUnitPaper(noMultiple, noMultiple.chapters[0])).toBeNull()

    const few = subject(
      'physics',
      {
        l1: [ex('s', 'single', 1), ex('m', 'multiple', 2), ...Array.from({ length: 2 }, (_, i) => short(`c-${i}`, 3))]
      },
      [chapter('ch', ['l1'])]
    )
    expect(buildUnitPaper(few, few.chapters[0])).toBeNull()
  })

  it('三角函数 m5 单元过关使用覆盖各节的加难整卷', () => {
    const chapter = math.chapters.find((c) => c.id === 'm5')!
    const paper = buildUnitPaper(math, chapter)!
    expect(paper).not.toBeNull()
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'fill', 'short'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([8, 3, 4, 4])
    expect(paper.durationSec).toBe(75 * 60)
    const total = paper.sections.reduce(
      (sum, s) => sum + s.exercises.length * s.pointsPer,
      0
    )
    expect(total).toBe(100)
    const ids = allExercises(paper).map((e) => e.id)
    expect(new Set(ids).size).toBe(19)
    expect(ids).toEqual(
      expect.arrayContaining([
        'm5-u1',
        'trig-concept-8',
        'induction-8',
        'trig-graph-7',
        'trig-identity-18',
        'trig-transform-13',
        'trig-comprehensive-3',
        'trig-comprehensive-16'
      ])
    )
    expect(ids).toEqual(
      expect.arrayContaining(['trig-transform-20', 'trig-comprehensive-10', 'trig-comprehensive-11', 'trig-identity-19'])
    )
  })

  it('章节单元过关题也会参与组卷并去重', () => {
    const extras = [ex('unit-1', 'single', 1), short('unit-c', 3), short('unit-c', 3)]
    const exercises: Record<string, Exercise[]> = {
      l1: [
        ...Array.from({ length: 6 }, (_, i) => ex(`s1-${i}`, 'single', 1)),
        ...Array.from({ length: 2 }, (_, i) => ex(`s2-${i}`, 'single', 2)),
        ...Array.from({ length: 2 }, (_, i) => ex(`m-${i}`, 'multiple', 2)),
        ...Array.from({ length: 1 }, (_, i) => short(`c-${i}`, 3))
      ]
    }
    const s = subject('physics', exercises, [chapter('ch', ['l1'], extras)])
    const paper = buildUnitPaper(s, s.chapters[0])!
    const ids = allExercises(paper).map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(paper.sections[2].exercises).toHaveLength(2)
  })
})
