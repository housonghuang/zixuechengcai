import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { juniorMath2 } from '../../src/subjects/junior-math-2'
import { chapters } from '../../src/subjects/junior-math-2/content'
import { exercises } from '../../src/subjects/junior-math-2/exercises'
import { exercisesMore } from '../../src/subjects/junior-math-2/exercisesMore'
import { exercisesHard } from '../../src/subjects/junior-math-2/exercisesHard'
import { exercisesComprehensive } from '../../src/subjects/junior-math-2/exercisesComprehensive'
import { exercisesCoach } from '../../src/subjects/junior-math-2/exercisesCoach'
import { unitExercises } from '../../src/subjects/junior-math-2/unitExercises'
import { mindmaps } from '../../src/subjects/junior-math-2/mindmaps'
import { lessonMindmaps } from '../../src/subjects/junior-math-2/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/junior-math-2/tags'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [exercises, exercisesMore, exercisesHard, exercisesComprehensive, exercisesCoach]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}
const chapterLessonIds: Record<string, string[]> = {}
for (const c of chapters) chapterLessonIds[c.id] = c.lessons.map((l) => l.id)

describe('junior math grade 7 volume 2', () => {
  it('按 2024 人教版七年级下册组织单元', () => {
    expect(juniorMath2.id).toBe('junior-math-2')
    expect(juniorMath2.name).toBe('数学')
    expect(chapters).toHaveLength(6)
    expect(chapters.map((c) => c.title)).toEqual([
      '第七章 相交线与平行线',
      '第八章 实数',
      '第九章 平面直角坐标系',
      '第十章 二元一次方程组',
      '第十一章 不等式与不等式组',
      '第十二章 数据的收集、整理与描述'
    ])
    expect(allLessons).toHaveLength(32)
  })

  it('每个小节都有正文、导图、标签和练习', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('知识梳理')
      expect(l.body, l.id).toContain('### 典型题型与典型例题')
      expect(l.body, l.id).toContain('**典型例题**')
      expect(l.body, l.id).not.toContain('### 典型题型与方法')
      expect(l.body, l.id).not.toContain('### 典型例题\n')
      expect(l.body, l.id).not.toMatch(/示例[：:]/)
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯')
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

  it('每章至少 3 道多问综合解答题，且覆盖分层', () => {
    for (const c of chapters) {
      const ids = new Set(chapterLessonIds[c.id])
      const pool = [...Object.entries(allPractice)]
        .filter(([key]) => ids.has(key))
        .flatMap(([, list]) => list)
        .concat(unitExercises[c.id] ?? [])
      const multi = pool.filter(
        (e) => e.type === 'short' && !e.autoGradable && e.stem.includes('（1）')
      )
      expect(multi.length, c.id).toBeGreaterThanOrEqual(3)
      const diffs = new Set(pool.map((e) => e.difficulty))
      expect(diffs.has(1), `${c.id} 缺基础题`).toBe(true)
      expect(diffs.has(2), `${c.id} 缺中档题`).toBe(true)
      expect(diffs.has(3), `${c.id} 缺拔高题`).toBe(true)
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

  it('小节动画均已注册', () => {
    const animIds = new Set<string>()
    for (const l of juniorMath2.chapters.flatMap((c) => c.lessons)) {
      for (const a of l.anims ?? []) {
        animIds.add(a)
        expect(juniorMath2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    expect(animIds.size).toBeGreaterThanOrEqual(32)
  })

  it('章节会注入年级、单元题、导图和小节动画', () => {
    expect(juniorMath2.chapters).toHaveLength(6)
    for (const c of juniorMath2.chapters) {
      expect(c.gradeId).toBe('g7s2')
      expect(c.mindmap, c.id).toBeTruthy()
      expect(c.exercises, c.id).toHaveLength(10)
      for (const l of c.lessons) {
        expect(l.mindmap, l.id).toBeTruthy()
        expect((l.anims ?? []).length, l.id).toBeGreaterThan(0)
      }
    }
  })

  it('真实题库可以组出 100 分整卷和每章 60 分单元小整卷', () => {
    const full = buildFullPaper(juniorMath2)
    expect(full.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(full.sections.map((s) => s.exercises.length)).toEqual([10, 6, 6])
    const fullIds = full.sections.flatMap((s) => s.exercises.map((e) => e.id))
    expect(new Set(fullIds).size).toBe(22)
    const fullTotal = full.sections.reduce(
      (sum, s) =>
        sum + s.exercises.reduce((n, _e, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(fullTotal).toBe(100)
    expect(full.durationSec).toBe(120 * 60)

    for (const c of juniorMath2.chapters) {
      const unit = buildUnitPaper(juniorMath2, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
      expect(unit!.sections.map((s) => s.exercises.length)).toEqual([6, 4, 2])
      expect(unit!.durationSec).toBe(45 * 60)
      const uTotal = unit!.sections.reduce((sum, s) => sum + s.exercises.length * s.pointsPer, 0)
      expect(uTotal, c.id).toBe(60)
      const uIds = unit!.sections.flatMap((s) => s.exercises.map((e) => e.id))
      expect(new Set(uIds).size, c.id).toBe(12)
    }
  })

  it('多问综合题都有分步答案与解析', () => {
    const comps = Object.values(exercisesComprehensive).flat()
    expect(comps.length).toBeGreaterThanOrEqual(18)
    for (const ex of comps) {
      expect(ex.type, ex.id).toBe('short')
      expect(ex.autoGradable, ex.id).toBeFalsy()
      expect(ex.answer, ex.id).toContain('（1）')
      expect((ex.analysis ?? '').length, ex.id).toBeGreaterThan(50)
      expect(ex.difficulty, ex.id).toBe(3)
    }
  })
})
