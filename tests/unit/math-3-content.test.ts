import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { math3 } from '../../src/subjects/math-3'
import { chapters } from '../../src/subjects/math-3/content'
import { exercises } from '../../src/subjects/math-3/exercises'
import { exercisesMore } from '../../src/subjects/math-3/exercisesMore'
import { exercisesHard } from '../../src/subjects/math-3/exercisesHard'
import { exercisesCoach } from '../../src/subjects/math-3/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/math-3/exercisesComprehensive'
import { unitExercises } from '../../src/subjects/math-3/unitExercises'
import { mindmaps } from '../../src/subjects/math-3/mindmaps'
import { lessonMindmaps } from '../../src/subjects/math-3/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/math-3/tags'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [exercises, exercisesMore, exercisesHard, exercisesCoach]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}

const lessonOfComprehensive: Record<string, string> = {
  'sv-comp-1': 'space-vector-apply',
  'sv-comp-2': 'space-vector-apply',
  'ls-comp-1': 'circle-position',
  'ls-comp-2': 'circle-position',
  'cl-comp-1': 'conic-line',
  'cl-comp-2': 'conic-line'
}

describe('高二上数学（选择性必修第一册）', () => {
  it('按人教版选择性必修第一册组织三章 13 节', () => {
    expect(math3.id).toBe('math-3')
    expect(math3.name).toBe('数学')
    expect(chapters).toHaveLength(3)
    expect(chapters.map((c) => c.id)).toEqual(['s1', 's2', 's3'])
    expect(chapters.map((c) => c.title)).toEqual([
      '第一章 空间向量与立体几何',
      '第二章 直线和圆的方程',
      '第三章 圆锥曲线的方程'
    ])
    expect(allLessons).toHaveLength(13)
    expect(allLessons.map((l) => l.id)).toEqual([
      'space-vector-ops',
      'space-vector-basis',
      'space-vector-coord',
      'space-vector-apply',
      'line-slope',
      'line-equation',
      'line-distance',
      'circle-equation',
      'circle-position',
      'ellipse',
      'hyperbola',
      'parabola',
      'conic-line'
    ])
  })

  it('每个小节都有正文、导图、标签和至少 9 道分层练习', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(500)
      expect(l.body, l.id).toContain('### 1.')
      expect(l.body, l.id).toContain('典型题型与典型例题')
      expect(l.body, l.id).toContain('⚠️')
      expect(l.body, l.id).toContain('🎯')
      expect(l.body, l.id).toContain('📌')
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id].length, l.id).toBeGreaterThanOrEqual(9)
      const diffs = new Set(allPractice[l.id].map((e) => e.difficulty))
      expect(diffs.has(1), `${l.id} 缺基础题`).toBe(true)
      expect(diffs.has(2), `${l.id} 缺中档题`).toBe(true)
      expect(diffs.has(3), `${l.id} 缺拔高题`).toBe(true)
    }
  })

  it('每个单元都有导图、标签、10 道单元题与至少 2 道多问综合题', () => {
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(unitExercises[c.id], c.id).toHaveLength(10)
      const ids = new Set(c.lessons.map((l) => l.id))
      const pool = [...Object.entries(allPractice)]
        .filter(([key]) => ids.has(key))
        .flatMap(([, list]) => list)
        .concat(unitExercises[c.id] ?? [])
        .concat(exercisesComprehensive.filter((e) => ids.has(lessonOfComprehensive[e.id] ?? '')))
      const multi = pool.filter(
        (e) => e.type === 'short' && !e.autoGradable && e.stem.includes('（1）')
      )
      expect(multi.length, c.id).toBeGreaterThanOrEqual(2)
      const diffs = new Set(pool.map((e) => e.difficulty))
      expect(diffs.has(1), `${c.id} 缺基础题`).toBe(true)
      expect(diffs.has(2), `${c.id} 缺中档题`).toBe(true)
      expect(diffs.has(3), `${c.id} 缺拔高题`).toBe(true)
    }
  })

  it('题目 id 全局唯一且答案完整', () => {
    const ids = new Set<string>()
    const lists = [
      ...Object.values(allPractice).flat(),
      ...Object.values(unitExercises).flat(),
      ...exercisesComprehensive
    ]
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
        for (const ch of ex.answer) {
          expect('ABCD'.includes(ch), `${ex.id} 答案 ${ex.answer} 越界`).toBe(true)
        }
        if (ex.type === 'single') expect(ex.answer.length, ex.id).toBe(1)
      }
      if (ex.type === 'judge') {
        expect(['对', '错']).toContain(ex.answer)
      }
    }
  })

  it('小节动画均已注册，且每个小节都有独立的例题精讲配置', () => {
    const animIds = new Set<string>()
    const coachKeys: string[] = []
    for (const l of math3.chapters.flatMap((c) => c.lessons)) {
      const anims = l.anims ?? []
      expect(anims.length, `${l.id} 应有专属动画`).toBeGreaterThan(0)
      for (const a of anims) {
        animIds.add(a)
        expect(math3.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
      const coaches = anims.filter((a) => a.includes('coach'))
      expect(coaches.length, `${l.id} 缺少例题精讲`).toBe(1)
      coachKeys.push(coaches[0])
      const props = math3.anims?.[coaches[0]]?.props as { lessonId?: string } | undefined
      expect(props?.lessonId, `${l.id} 精讲缺少 lessonId`).toBe(l.id)
    }
    expect(new Set(coachKeys).size, '不同小节应使用独立的精讲配置').toBe(13)
    expect(animIds.size).toBe(13)
    expect(Object.keys(math3.anims ?? {})).toHaveLength(13)
  })

  it('章节会注入年级、单元题、导图和小节动画', () => {
    expect(math3.chapters).toHaveLength(3)
    for (const c of math3.chapters) {
      expect(c.gradeId, c.id).toBe('g2s1')
      expect(c.mindmap, c.id).toBeTruthy()
      expect(c.exercises, c.id).toHaveLength(10)
      for (const l of c.lessons) {
        expect(l.mindmap, l.id).toBeTruthy()
        expect((l.anims ?? []).length, l.id).toBeGreaterThan(0)
      }
    }
    for (const l of allLessons) {
      const merged = math3.exercises?.[l.id] ?? []
      expect(merged.length, l.id).toBeGreaterThanOrEqual(9)
      expect(merged.filter((e) => e.tags?.includes('重点题型')).length, l.id).toBeGreaterThanOrEqual(3)
    }
  })

  it('真实题库可以组出 150 分整卷和每章 60 分单元小整卷', () => {
    const full = buildFullPaper(math3)
    expect(full.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'fill', 'short'])
    expect(full.sections.map((s) => s.exercises.length)).toEqual([8, 3, 3, 5])
    const fullIds = full.sections.flatMap((s) => s.exercises.map((e) => e.id))
    expect(new Set(fullIds).size).toBe(19)
    const fullTotal = full.sections.reduce(
      (sum, s) =>
        sum + s.exercises.reduce((n, _e, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(fullTotal).toBe(150)
    expect(full.durationSec).toBe(120 * 60)

    for (const c of math3.chapters) {
      const unit = buildUnitPaper(math3, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'fill', 'short'])
      expect(unit!.sections.map((s) => s.exercises.length)).toEqual([4, 2, 2, 2])
      expect(unit!.durationSec).toBe(45 * 60)
      const uTotal = unit!.sections.reduce((sum, s) => sum + s.exercises.length * s.pointsPer, 0)
      expect(uTotal, c.id).toBe(60)
      const uIds = unit!.sections.flatMap((s) => s.exercises.map((e) => e.id))
      expect(new Set(uIds).size, c.id).toBe(10)
    }
  })

  it('多问综合题都有分步答案与解析', () => {
    expect(exercisesComprehensive).toHaveLength(6)
    for (const ex of exercisesComprehensive) {
      expect(ex.type, ex.id).toBe('short')
      expect(ex.autoGradable, ex.id).toBeFalsy()
      expect(ex.answer, ex.id).toContain('（1）')
      expect((ex.analysis ?? '').length, ex.id).toBeGreaterThan(20)
      expect(ex.difficulty, ex.id).toBe(3)
      expect(ex.tags, ex.id).toContain('重点题型')
    }
  })
})
