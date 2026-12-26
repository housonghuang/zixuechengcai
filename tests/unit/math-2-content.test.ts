import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { math2 } from '../../src/subjects/math-2'
import { chapters } from '../../src/subjects/math-2/content'
import { exercises } from '../../src/subjects/math-2/exercises'
import { exercisesMore } from '../../src/subjects/math-2/exercisesMore'
import { exercisesHard } from '../../src/subjects/math-2/exercisesHard'
import { exercisesCoach } from '../../src/subjects/math-2/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/math-2/exercisesComprehensive'
import { unitExercises } from '../../src/subjects/math-2/unitExercises'
import { mindmaps } from '../../src/subjects/math-2/mindmaps'
import { lessonMindmaps } from '../../src/subjects/math-2/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/math-2/tags'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [exercises, exercisesMore, exercisesHard, exercisesCoach]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}

describe('高一下数学（必修第二册）', () => {
  it('按人教版必修第二册组织五章', () => {
    expect(math2.id).toBe('math-2')
    expect(math2.name).toBe('数学')
    expect(chapters).toHaveLength(5)
    expect(chapters.map((c) => c.id)).toEqual(['m6', 'm7', 'm8', 'm9', 'm10'])
    expect(chapters.map((c) => c.title)).toEqual([
      '第六章 平面向量及其应用',
      '第七章 复数',
      '第八章 立体几何初步',
      '第九章 统计',
      '第十章 概率'
    ])
    expect(allLessons).toHaveLength(24)
  })

  it('每个小节都有正文、导图、标签和练习', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(80)
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id].length, l.id).toBeGreaterThanOrEqual(9)
    }
  })

  it('每个单元都有导图、标签和 10 道单元题', () => {
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(unitExercises[c.id], c.id).toHaveLength(10)
    }
  })

  it('每章至少 2 道多问综合解答题，且覆盖分层', () => {
    for (const c of chapters) {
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
    for (const l of math2.chapters.flatMap((c) => c.lessons)) {
      const anims = l.anims ?? []
      for (const a of anims) {
        animIds.add(a)
        expect(math2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
      const coaches = anims.filter((a) => a.includes('coach'))
      expect(coaches.length, `${l.id} 缺少例题精讲`).toBe(1)
      coachKeys.push(coaches[0])
      const props = math2.anims?.[coaches[0]]?.props as { initialTab?: string; only?: string[] } | undefined
      expect(props?.initialTab, `${l.id} 精讲缺少 initialTab`).toBeTruthy()
      expect(props?.only?.includes(props.initialTab!), `${l.id} 精讲的 only 未包含初始标签`).toBe(true)
      expect(props?.only?.length, `${l.id} 至少应有 2 类常考例题`).toBeGreaterThanOrEqual(2)
    }
    expect(new Set(coachKeys).size, '不同小节应使用独立的精讲配置').toBe(24)
    expect(animIds.size).toBeGreaterThanOrEqual(30)
  })

  it('共用演示组件按小节默认选中对应标签页', () => {
    const expected: Record<string, string> = {
      'vector-ops': 'concept',
      'vector-linear-demo': 'add',
      'vector-dot-demo': 'dot',
      'vector-coords-demo': 'coords',
      'triangle-laws': 'cosine',
      'triangle-laws-app': 'app',
      'complex-plane-concept': 'concept',
      'complex-plane-ops': 'ops',
      'complex-plane-trig': 'trig',
      'solid-figures-shape': 'prism',
      'solid-figures-intuitive': 'pyramid',
      'solid-figures-metric': 'cylinder',
      'solid-figures-relation': 'cone',
      'solid-figures-parallel': 'frustum',
      'solid-figures-perp': 'sphere',
      'stats-sampling': 'sampling',
      'stats-histogram': 'histogram',
      'stats-summary': 'summary',
      'prob-event': 'event',
      'prob-classical': 'classical',
      'prob-independent': 'independent',
      'prob-frequency': 'frequency'
    }
    for (const [key, value] of Object.entries(expected)) {
      const entry = math2.anims?.[key]
      expect(entry, key).toBeTruthy()
      const props = entry?.props as { initialMode?: string; initialTab?: string } | undefined
      expect(props?.initialMode ?? props?.initialTab, key).toBe(value)
    }
  })

  it('章节会注入年级、单元题、导图和小节动画', () => {
    expect(math2.chapters).toHaveLength(5)
    for (const c of math2.chapters) {
      expect(c.gradeId, c.id).toBe('g1s2')
      expect(c.mindmap, c.id).toBeTruthy()
      expect(c.exercises, c.id).toHaveLength(10)
      for (const l of c.lessons) {
        expect(l.mindmap, l.id).toBeTruthy()
        expect((l.anims ?? []).length, l.id).toBeGreaterThan(0)
      }
    }
  })

  it('真实题库可以组出 150 分整卷和每章 60 分单元小整卷', () => {
    const full = buildFullPaper(math2)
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

    for (const c of math2.chapters) {
      const unit = buildUnitPaper(math2, c)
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
    expect(exercisesComprehensive.length).toBeGreaterThanOrEqual(12)
    for (const ex of exercisesComprehensive) {
      expect(ex.type, ex.id).toBe('short')
      expect(ex.autoGradable, ex.id).toBeFalsy()
      expect(ex.answer, ex.id).toContain('（1）')
      expect((ex.analysis ?? '').length, ex.id).toBeGreaterThan(20)
      expect(ex.difficulty, ex.id).toBe(3)
      expect(ex.tags, ex.id).toContain('重点题型')
    }
    expect(exercisesComprehensive.length).toBeGreaterThanOrEqual(15)
  })
})

const lessonOfComprehensive: Record<string, string> = {
  'vec-comp-1': 'vector-dot',
  'vec-comp-2': 'vector-coordinate',
  'tri-comp-1': 'triangle-laws',
  'tri-comp-2': 'triangle-laws',
  'cplx-comp-1': 'complex-concept',
  'cplx-comp-2': 'complex-ops',
  'cplx-comp-3': 'complex-trig',
  'solid-comp-1': 'solid-metric',
  'solid-comp-2': 'solid-metric',
  'solid-comp-3': 'space-perpendicular',
  'stats-comp-1': 'sampling',
  'stats-comp-2': 'sample-distribution',
  'stats-comp-3': 'sample-summary',
  'prob-comp-1': 'classical-prob',
  'prob-comp-2': 'independence',
  'prob-comp-3': 'classical-prob'
}
