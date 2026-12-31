import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { physics3 } from '../../src/subjects/physics-3'
import { chapters } from '../../src/subjects/physics-3/content'
import { exercises } from '../../src/subjects/physics-3/exercises'
import { exercisesMore } from '../../src/subjects/physics-3/exercisesMore'
import { exercisesHard } from '../../src/subjects/physics-3/exercisesHard'
import { exercisesCoach } from '../../src/subjects/physics-3/exercisesCoach'
import { unitExercises } from '../../src/subjects/physics-3/unitExercises'
import { mindmaps } from '../../src/subjects/physics-3/mindmaps'
import { lessonMindmaps } from '../../src/subjects/physics-3/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/physics-3/tags'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'

const allLessons = chapters.flatMap((c) => c.lessons)
const allPractice: Record<string, Exercise[]> = {}
for (const source of [exercises, exercisesMore, exercisesHard, exercisesCoach]) {
  for (const [key, list] of Object.entries(source)) {
    allPractice[key] = [...(allPractice[key] ?? []), ...list]
  }
}

describe('高二上物理（选择性必修第一册）', () => {
  it('按人教版选择性必修第一册组织四章 27 节', () => {
    expect(physics3.id).toBe('physics-3')
    expect(physics3.name).toBe('物理')
    expect(chapters).toHaveLength(4)
    expect(chapters.map((c) => c.id)).toEqual(['p10', 'p11', 'p12', 'p13'])
    expect(chapters.map((c) => c.title)).toEqual([
      '第一章 动量守恒定律',
      '第二章 机械振动',
      '第三章 机械波',
      '第四章 光'
    ])
    expect(allLessons).toHaveLength(27)
    expect(allLessons.map((l) => l.id)).toEqual([
      'momentum',
      'impulse-momentum',
      'momentum-conservation',
      'momentum-experiment',
      'collisions',
      'recoil-rocket',
      'momentum-energy',
      'shm-basics',
      'shm-description',
      'shm-force-energy',
      'pendulum',
      'pendulum-experiment',
      'forced-resonance',
      'oscillation-comprehensive',
      'wave-formation',
      'wave-description',
      'wave-phenomena',
      'wave-interference',
      'doppler',
      'wave-comprehensive',
      'refraction',
      'total-reflection',
      'light-interference',
      'double-slit-experiment',
      'light-diffraction',
      'polarization-laser',
      'optics-comprehensive'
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
      expect(allPractice[l.id].length, l.id).toBeGreaterThanOrEqual(8)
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
        expect(physics3.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
      const demoProps = physics3.anims?.[`${l.id}-demo`]?.props as { lessonId?: string } | undefined
      const coachProps = physics3.anims?.[`${l.id}-coach`]?.props as { lessonId?: string } | undefined
      expect(demoProps?.lessonId, l.id).toBe(l.id)
      expect(coachProps?.lessonId, l.id).toBe(l.id)
    }
    expect(animIds.size).toBe(54)
    expect(Object.keys(physics3.anims ?? {})).toHaveLength(54)
  })

  it('章节会注入年级、单元题、导图和小节动画', () => {
    for (const c of physics3.chapters) {
      expect(c.gradeId, c.id).toBe('g2s1')
      expect(c.mindmap, c.id).toBeTruthy()
      expect(c.exercises, c.id).toHaveLength(10)
      for (const l of c.lessons) {
        expect(l.mindmap, l.id).toBeTruthy()
        expect(l.anims, l.id).toHaveLength(2)
      }
    }
    for (const [key, list] of Object.entries(physics3.exercises ?? {})) {
      const tags = lessonTags[key] ?? []
      for (const ex of list) {
        for (const t of tags) expect(ex.tags, ex.id).toContain(t)
        expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
      }
    }
    expect(Object.keys(physics3.exercises ?? {}).sort()).toEqual(allLessons.map((l) => l.id).sort())
  })

  it('整卷与单元过关配置符合高二物理标准', () => {
    expect(PAPER_SPECS['physics-3']).toEqual({ total: 17, basic: 5, medium: 8, hard: 4, shorts: 3, durationSec: 5400 })
    const paper = buildFullPaper(physics3)
    expect(paper.sections.length).toBeGreaterThan(0)
    expect(paper.spec.total).toBe(17)
    expect(paper.durationSec).toBe(5400)
    expect(paper.sections.reduce((n, s) => n + s.exercises.length, 0)).toBe(17)
    for (const c of physics3.chapters) {
      const unit = buildUnitPaper(physics3, c)
      expect(unit, c.id).toBeTruthy()
      expect(unit!.sections.reduce((n, s) => n + s.exercises.length, 0), c.id).toBe(10)
    }
  })
})
