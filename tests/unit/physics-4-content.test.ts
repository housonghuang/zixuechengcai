import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'
import { physics4 } from '../../src/subjects/physics-4'
import { chapters } from '../../src/subjects/physics-4/content'
import { exercisesS2 } from '../../src/subjects/physics-4/exercisesS2'
import { exercisesS3 } from '../../src/subjects/physics-4/exercisesS3'
import { unitExercises } from '../../src/subjects/physics-4/unitExercises'
import { mindmaps } from '../../src/subjects/physics-4/mindmaps'
import { lessonMindmaps } from '../../src/subjects/physics-4/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/physics-4/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [exercisesS2, exercisesS3]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}

describe('高二下物理（选择性必修第二册、第三册）', () => {
  it('按人教版选择性必修第二册、第三册组织 10 章 41 节', () => {
    expect(physics4.id).toBe('physics-4')
    expect(physics4.name).toBe('物理')
    expect(chapters.map((c) => c.id)).toEqual(['s1', 's2', 's3', 's4', 's5', 't1', 't2', 't3', 't4', 't5'])
    expect(chapters.map((c) => c.title)).toEqual([
      '第一章 安培力与洛伦兹力',
      '第二章 电磁感应',
      '第三章 交变电流',
      '第四章 电磁振荡与电磁波',
      '第五章 传感器',
      '第一章 分子动理论',
      '第二章 气体、固体和液体',
      '第三章 热力学定律',
      '第四章 原子结构和波粒二象性',
      '第五章 原子核'
    ])
    expect(allLessons).toHaveLength(41)
    expect(allLessons.map((l) => l.id)).toEqual([
      'ampere-force', 'lorentz-force', 'charged-particle-magnetic', 'magnetic-applications',
      'lentz-law', 'faraday-law', 'self-induction', 'eddy-current',
      'ac-generation', 'ac-description', 'transformer', 'power-transmission',
      'em-oscillation', 'em-wave', 'radio-wave', 'em-spectrum',
      'sensor-basics', 'sensor-components', 'sensor-automation',
      'molecular-theory', 'oil-film-experiment', 'molecular-velocity', 'molecular-energy',
      'temperature-scale', 'gas-isothermal', 'gas-laws', 'solid', 'liquid',
      'internal-energy-change', 'thermodynamic-second-law', 'thermo-energy-conservation',
      'blackbody-radiation', 'photoelectric-effect', 'atomic-structure', 'hydrogen-atom', 'matter-wave',
      'nucleus-composition', 'radioactive-decay', 'binding-energy', 'fission-fusion', 'elementary-particles'
    ])
  })

  it('每个小节都有正文、导图、标签和分层练习', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(500)
      expect(l.body, l.id).toContain('### 1.')
      expect(l.body, l.id).toContain('典型题型与典型例题')
      expect(l.body, l.id).toContain('⚠️')
      expect(l.body, l.id).toContain('🎯')
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id], l.id).toBeTruthy()
      expect(allPractice[l.id].length, l.id).toBeGreaterThanOrEqual(10)
      const diffs = new Set(allPractice[l.id].map((e) => e.difficulty))
      expect(diffs.has(1), `${l.id} 缺基础题`).toBe(true)
      expect(diffs.has(2), `${l.id} 缺中档题`).toBe(true)
      expect(diffs.has(3), `${l.id} 缺拔高题`).toBe(true)
      expect(allPractice[l.id].filter((e) => e.tags?.includes('重点题型')).length, l.id).toBeGreaterThanOrEqual(3)
    }
  })

  it('每章都有导图、标签、10 道单元题与至少 2 道多问综合题', () => {
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(unitExercises[c.id], c.id).toHaveLength(10)
      const ids = new Set(c.lessons.map((l) => l.id))
      const pool = [...Object.entries(allPractice)]
        .filter(([key]) => ids.has(key))
        .flatMap(([, list]) => list)
        .concat(unitExercises[c.id] ?? [])
      const multi = pool.filter((e) => e.type === 'short' && !e.autoGradable && e.stem.includes('（1）'))
      expect(multi.length, c.id).toBeGreaterThanOrEqual(2)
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
        if (ex.type === 'multiple') expect(ex.answer.length, ex.id).toBeGreaterThanOrEqual(2)
      }
      if (ex.type === 'judge') expect(['对', '错']).toContain(ex.answer)
    }
  })

  it('每个小节都注册了互动演示与例题精讲两个动画', () => {
    const animIds = new Set<string>()
    for (const l of allLessons) {
      const anims = l.anims ?? []
      expect(anims, l.id).toEqual([`${l.id}-demo`, `${l.id}-coach`])
      for (const a of anims) {
        animIds.add(a)
        expect(physics4.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
      const demoProps = physics4.anims?.[`${l.id}-demo`]?.props as { lessonId?: string } | undefined
      const coachProps = physics4.anims?.[`${l.id}-coach`]?.props as { lessonId?: string } | undefined
      expect(demoProps?.lessonId, l.id).toBe(l.id)
      expect(coachProps?.lessonId, l.id).toBe(l.id)
    }
    expect(animIds.size).toBe(82)
    expect(Object.keys(physics4.anims ?? {})).toHaveLength(82)
  })

  it('章节会注入年级、单元题、导图和小节动画', () => {
    for (const c of physics4.chapters) {
      expect(c.gradeId, c.id).toBe('g2s2')
      expect(c.mindmap, c.id).toBeTruthy()
      expect(c.exercises, c.id).toHaveLength(10)
      for (const l of c.lessons) {
        expect(l.mindmap, l.id).toBeTruthy()
        expect(l.anims, l.id).toHaveLength(2)
      }
    }
    for (const [key, list] of Object.entries(physics4.exercises ?? {})) {
      const tags = lessonTags[key] ?? []
      for (const ex of list) {
        for (const t of tags) expect(ex.tags, ex.id).toContain(t)
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
      }
    }
    expect(Object.keys(physics4.exercises ?? {}).sort()).toEqual(allLessons.map((l) => l.id).sort())
  })

  it('整卷与单元过关配置符合高中物理标准', () => {
    expect(PAPER_SPECS['physics-4']).toEqual({ total: 17, basic: 5, medium: 8, hard: 4, shorts: 3, durationSec: 5400 })
    const paper = buildFullPaper(physics4)
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'experiment', 'calculation'])
    expect(paper.durationSec).toBe(5400)
    expect(paper.sections.reduce((n, s) => n + s.exercises.length, 0)).toBe(17)
    for (const c of physics4.chapters) {
      const unit = buildUnitPaper(physics4, c)
      expect(unit, c.id).toBeTruthy()
      expect(unit!.durationSec, c.id).toBe(30 * 60)
      expect(unit!.sections.reduce((n, s) => n + s.exercises.length, 0), c.id).toBe(10)
    }
  })
})
