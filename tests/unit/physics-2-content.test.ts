import { describe, expect, it } from 'vitest'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'
import { physics2 } from '../../src/subjects/physics-2'
import { chapters } from '../../src/subjects/physics-2/content'
import { exercisesCoach } from '../../src/subjects/physics-2/exercisesCoach'
import { exercisesCoachMore } from '../../src/subjects/physics-2/exercisesCoachMore'
import { lessonMindmaps } from '../../src/subjects/physics-2/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/physics-2/tags'
import { emLessonTags, emChapterTags } from '../../src/subjects/physics-2/emTags'
import { emLessonMindmaps } from '../../src/subjects/physics-2/emLessonMindmaps'

const allLessons = chapters.flatMap((c) => c.lessons)
const allLessonMindmaps = { ...lessonMindmaps, ...emLessonMindmaps }
const allLessonTags = { ...lessonTags, ...emLessonTags }
const allChapterTags = { ...chapterTags, ...emChapterTags }
const allQuestions = [
  ...Object.values(physics2.exercises ?? {}).flat(),
  ...physics2.chapters.flatMap((c) => c.exercises ?? [])
]

describe('high school physics compulsory volume 2 and 3', () => {
  it('按人教版必修第二册、第三册组织 9 章 44 节', () => {
    expect(physics2.id).toBe('physics-2')
    expect(physics2.name).toBe('物理')
    expect(chapters.map((c) => c.id)).toEqual(['p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12', 'p13'])
    expect(chapters.map((c) => c.title)).toEqual([
      '第五章 抛体运动',
      '第六章 圆周运动',
      '第七章 万有引力与宇宙航行',
      '第八章 机械能守恒定律',
      '第九章 静电场及其应用',
      '第十章 静电场中的能量',
      '第十一章 电路及其应用',
      '第十二章 电能 能量守恒定律',
      '第十三章 电磁感应与电磁波初步'
    ])
    expect(allLessons).toHaveLength(44)
    expect(physics2.chapters.every((c) => c.gradeId === 'g1s2')).toBe(true)
    expect(allLessons.every((l) => l.body.length > 80)).toBe(true)
    for (const id of [
      'curve-motion',
      'motion-composition',
      'projectile-experiment',
      'projectile-motion',
      'projectile-comprehensive',
      'circular-motion',
      'centripetal-force',
      'centripetal-acceleration',
      'circular-applications',
      'circular-comprehensive',
      'planet-motion',
      'gravitation',
      'gravitation-achievements',
      'spaceflight',
      'relativity',
      'gravitation-comprehensive',
      'work-power',
      'gravitational-potential',
      'kinetic-energy',
      'mechanical-energy',
      'mechanical-energy-experiment',
      'energy-comprehensive',
      'charge-conservation',
      'coulomb-law',
      'electric-field',
      'electrostatic-applications',
      'electric-potential-energy',
      'potential-difference',
      'capacitor',
      'charged-particle-field',
      'electric-current',
      'resistance-law',
      'series-parallel',
      'resistance-measurement',
      'multimeter',
      'circuit-energy',
      'closed-circuit-ohm',
      'battery-experiment',
      'energy-sustainability',
      'magnetic-field',
      'magnetic-flux',
      'em-induction-intro',
      'em-waves-intro',
      'energy-quantization'
    ]) {
      expect(allLessons.some((l) => l.id === id), id).toBe(true)
    }
  })

  it('每个小节都有知识点总结、导图、标签、练习和动画', () => {
    const practice = physics2.exercises ?? {}
    for (const l of allLessons) {
      expect(l.body, l.id).toMatch(/🎯 \*\*高考常考\*\*/)
      expect(allLessonMindmaps[l.id], l.id).toBeTruthy()
      expect(allLessonTags[l.id], l.id).toBeTruthy()
      expect(practice[l.id], l.id).toBeTruthy()
      expect(practice[l.id].length, l.id).toBeGreaterThanOrEqual(4)
      expect(l.anims?.length, l.id).toBeGreaterThanOrEqual(2)
      for (const a of l.anims ?? []) {
        expect(physics2.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    expect(Object.keys(practice).sort()).toEqual(allLessons.map((l) => l.id).sort())
    for (const c of physics2.chapters) {
      expect(allChapterTags[c.id], c.id).toBeTruthy()
      expect(c.mindmap, c.id).toBeTruthy()
      expect(c.exercises, c.id).toHaveLength(10)
    }
  })

  it('全部动画 key 均被小节引用，共 88 个', () => {
    const referenced = new Set<string>()
    for (const l of allLessons) for (const a of l.anims ?? []) referenced.add(a)
    expect(referenced.size).toBe(88)
    expect(Object.keys(physics2.anims ?? {})).toHaveLength(88)
    expect(referenced.size).toBe(Object.keys(physics2.anims ?? {}).length)
    expect(physics2.anims?.['projectile-coach-comprehensive']?.component).toBeTruthy()
    expect(physics2.anims?.['circular-coach-comprehensive']?.component).toBeTruthy()
    expect(physics2.anims?.['gravitation-coach-comprehensive']?.component).toBeTruthy()
    expect(physics2.anims?.['energy-coach-comprehensive']?.component).toBeTruthy()
  })

  it('每节都有带「重点题型」标签的练习', () => {
    for (const l of allLessons) {
      const list = [...(physics2.exercises?.[l.id] ?? [])]
      if (l.id in exercisesCoach || l.id in exercisesCoachMore) {
        list.push(...(exercisesCoach[l.id] ?? []), ...(exercisesCoachMore[l.id] ?? []))
      }
      const keyList = list.filter((ex) => ex.tags?.includes('重点题型'))
      expect(keyList.length, l.id).toBeGreaterThanOrEqual(2)
    }
  })

  it('全学科题目 id 唯一，选择题选项与答案完整，多问解答题含小问', () => {
    const ids = new Set<string>()
    let keyCount = 0
    for (const ex of allQuestions) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.stem.length, ex.id).toBeGreaterThan(0)
      expect(ex.answer.length, ex.id).toBeGreaterThan(0)
      expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
      expect(ex.tags?.length, ex.id).toBeGreaterThan(0)
      if (ex.tags?.includes('重点题型')) keyCount++
      if (ex.type === 'single' || ex.type === 'multiple') {
        expect(ex.options?.length, ex.id).toBe(4)
        const letters = ex.answer.split('')
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
        expect(new Set(letters).size, ex.id).toBe(letters.length)
        if (ex.type === 'single') expect(letters, ex.id).toHaveLength(1)
        if (ex.type === 'multiple') expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
      }
      if (ex.type === 'short' && !ex.autoGradable) {
        expect(ex.stem, `${ex.id} 应包含小问（1）`).toContain('（1）')
        expect(ex.answer, `${ex.id} 答案应按小问给出`).toContain('（1）')
      }
    }
    expect(keyCount).toBeGreaterThanOrEqual(60)
  })

  it('物理（高一下）整卷与各章单元小整卷可按规格生成', () => {
    const paper = buildFullPaper(physics2)
    expect(paper.spec).toEqual(PAPER_SPECS['physics-2'])
    expect(paper.durationSec).toBe(90 * 60)
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'experiment', 'calculation'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([8, 4, 2, 3])
    expect(paper.sections[2].exercises.every((e) => ['projectile-experiment', 'mechanical-energy-experiment', 'resistance-measurement', 'battery-experiment'].some((id) => e.id.startsWith(id)) || e.tags?.includes('抛体运动') || e.tags?.includes('机械能守恒定律') || e.tags?.includes('电路') || e.tags?.includes('实验'))).toBe(true)

    for (const c of physics2.chapters) {
      const unit = buildUnitPaper(physics2, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'calculation'])
      expect(unit!.sections.map((s) => s.exercises.length)).toEqual([6, 2, 2])
      expect(unit!.durationSec).toBe(30 * 60)
      for (const ex of unit!.sections[2].exercises) {
        expect(ex.type).toBe('short')
        expect(ex.stem).toContain('（1）')
        expect(ex.difficulty).toBe(3)
      }
    }
  })
})
