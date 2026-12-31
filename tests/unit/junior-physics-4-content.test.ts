import { describe, expect, it } from 'vitest'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'
import { juniorPhysics4 } from '../../src/subjects/junior-physics-4'
import { chapters } from '../../src/subjects/junior-physics-4/content'
import { coachTabs, coachLessonIds } from '../../src/subjects/junior-physics-4/coachData'
import { exercisesCoach } from '../../src/subjects/junior-physics-4/exercises'
import { unitExercises } from '../../src/subjects/junior-physics-4/unitExercises'
import { lessonMindmaps, mindmaps, lessonTags, chapterTags } from '../../src/subjects/junior-physics-4/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const mergedLessons = juniorPhysics4.chapters.flatMap((c) => c.lessons)
const allQuestions = [
  ...Object.values(juniorPhysics4.exercises ?? {}).flat(),
  ...juniorPhysics4.chapters.flatMap((c) => c.exercises ?? [])
]
const TOPIC_IDS = new Set([
  'p8-force-topic',
  'p8-motion-force-topic',
  'p8-pressure-topic',
  'p8-buoyancy-topic',
  'p8-work-energy-topic',
  'p8-simple-machine-topic'
])

describe('初中物理八年级下（junior-physics-4）内容', () => {
  it('按人教版八年级下册组织 6 章 26 节（20 节新授 + 6 节专题）', () => {
    expect(juniorPhysics4.id).toBe('junior-physics-4')
    expect(juniorPhysics4.name).toBe('物理')
    expect(juniorPhysics4.chapters.every((c) => c.gradeId === 'g8s2')).toBe(true)
    expect(juniorPhysics4.chapters).toHaveLength(6)
    expect(chapters.map((c) => c.id)).toEqual(['p8c7', 'p8c8', 'p8c9', 'p8c10', 'p8c11', 'p8c12'])
    expect(chapters.map((c) => c.title)).toEqual([
      '第七章 力',
      '第八章 运动和力',
      '第九章 压强',
      '第十章 浮力',
      '第十一章 功和机械能',
      '第十二章 简单机械'
    ])
    expect(allLessons).toHaveLength(26)
    expect(allLessons.map((l) => l.id)).toEqual([
      'p8-force', 'p8-elastic', 'p8-gravity', 'p8-force-topic',
      'p8-newton-first', 'p8-balance', 'p8-friction', 'p8-motion-force-topic',
      'p8-pressure', 'p8-liquid-pressure', 'p8-atmosphere', 'p8-fluid-pressure', 'p8-pressure-topic',
      'p8-buoyancy', 'p8-archimedes', 'p8-float-sink', 'p8-buoyancy-topic',
      'p8-work', 'p8-power', 'p8-energy', 'p8-energy-conversion', 'p8-work-energy-topic',
      'p8-lever', 'p8-pulley', 'p8-mechanical-efficiency', 'p8-simple-machine-topic'
    ])
    for (const l of allLessons) {
      expect(TOPIC_IDS.has(l.id), l.id).toBe(l.id.endsWith('-topic'))
    }
  })

  it('每节正文包含知识点、易错、中考常考与典型例题指引，且配有导图、标签和两个动画', () => {
    for (const l of mergedLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(900)
      expect(l.body, l.id).toContain('⚠️')
      expect(l.body, l.id).toContain('中考常考')
      expect(l.body, l.id).toContain('典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.mindmap, l.id).toBeTruthy()
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id]?.length, l.id).toBeGreaterThanOrEqual(3)
      expect(l.anims, l.id).toEqual([`${l.id}-lab`, `${l.id}-coach`])
      for (const a of l.anims ?? []) {
        expect(juniorPhysics4.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    for (const c of juniorPhysics4.chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(c.mindmap, c.id).toBe(mindmaps[c.id])
      expect(chapterTags[c.id]?.length, c.id).toBeGreaterThan(1)
      expect(c.exercises, c.id).toHaveLength(10)
    }
  })

  it('动画注册表恰好 52 个 key（26 个实验台 + 26 个精讲），且实验台 props.title 唯一', () => {
    const keys = Object.keys(juniorPhysics4.anims ?? {})
    expect(keys).toHaveLength(52)
    const referenced = new Set<string>()
    for (const l of allLessons) for (const a of l.anims ?? []) referenced.add(a)
    expect([...referenced].sort()).toEqual([...keys].sort())
    const titles = keys
      .filter((k) => k.endsWith('-lab'))
      .map((k) => String(juniorPhysics4.anims?.[k]?.props?.title ?? ''))
    expect(titles.every((t) => t.length > 0)).toBe(true)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('例题精讲覆盖 26 节共 84 个标签页，题干、选项、解析、步骤、方法与 SVG 完整', () => {
    expect(coachLessonIds.sort()).toEqual(allLessons.map((l) => l.id).sort())
    expect(coachLessonIds).toHaveLength(26)
    const keys = new Set<string>()
    let total = 0
    for (const l of allLessons) {
      const tabs = coachTabs[l.id]
      expect(tabs, l.id).toHaveLength(TOPIC_IDS.has(l.id) ? 4 : 3)
      for (const tab of tabs) {
        total += 1
        expect(keys.has(tab.key), `重复标签 key ${tab.key}`).toBe(false)
        keys.add(tab.key)
        expect(tab.label.length, tab.key).toBeGreaterThan(0)
        const p = tab.panel
        expect(p.title.length, tab.key).toBeGreaterThan(0)
        expect(p.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(p.options, tab.key).toHaveLength(4)
        expect(p.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D'])
        const letters = [...p.answer]
        expect(letters.length, tab.key).toBeGreaterThanOrEqual(1)
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), tab.key).toBe(true)
        expect(new Set(letters).size, tab.key).toBe(letters.length)
        if (p.multiple) expect(letters.length, tab.key).toBeGreaterThanOrEqual(2)
        else expect(letters, tab.key).toHaveLength(1)
        expect(p.answerText.length, tab.key).toBeGreaterThan(0)
        expect(p.answerText, tab.key).toContain(p.answer)
        expect(p.analysis.length, tab.key).toBeGreaterThan(30)
        expect(p.method.length, tab.key).toBeGreaterThan(15)
        expect(p.steps.length, tab.key).toBeGreaterThanOrEqual(3)
        expect(p.diagram, tab.key).toContain('<svg')
        expect(p.diagram, tab.key).toContain('</svg>')
        expect(p.wrongTip?.length, tab.key).toBeGreaterThan(0)
      }
    }
    expect(total).toBe(84)
    expect(keys.size).toBe(84)
  })

  it('全学科题目 id 唯一，重点题型覆盖每节，多问综合题含小问，来源不出现具体学校名', () => {
    const ids = new Set<string>()
    let keyCount = 0
    const forbidden = ['华附', '省实', '执信', '广雅', '深圳中学', '广州二中', '广东实验', '育才中学']
    for (const ex of allQuestions) {
      expect(ids.has(ex.id), `重复 id ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.stem.length, ex.id).toBeGreaterThan(0)
      expect(ex.answer.length, ex.id).toBeGreaterThan(0)
      expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
      expect(ex.tags?.length, ex.id).toBeGreaterThan(0)
      if (ex.tags?.includes('重点题型')) keyCount += 1
      if (ex.source) {
        for (const word of forbidden) expect(ex.source.includes(word), `${ex.id} 来源含学校名`).toBe(false)
      }
      if (ex.type === 'single' || ex.type === 'multiple') {
        expect(ex.options?.length, ex.id).toBe(4)
        const letters = ex.answer.split('')
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), ex.id).toBe(true)
        expect(new Set(letters).size, ex.id).toBe(letters.length)
        if (ex.type === 'single') expect(letters, ex.id).toHaveLength(1)
        if (ex.type === 'multiple') expect(letters.length, ex.id).toBeGreaterThanOrEqual(2)
      }
      if (ex.type === 'short' && !ex.autoGradable) {
        expect(ex.stem, `${ex.id} 题干应包含（1）`).toContain('（1）')
        expect(ex.answer, `${ex.id} 答案应包含（1）`).toContain('（1）')
      }
    }
    expect(keyCount).toBeGreaterThanOrEqual(78)
    for (const l of allLessons) {
      const list = juniorPhysics4.exercises?.[l.id] ?? []
      expect(list.length, l.id).toBeGreaterThanOrEqual(9)
      expect(list.filter((e) => e.tags?.includes('重点题型')).length, l.id).toBeGreaterThanOrEqual(3)
      expect(Object.keys(exercisesCoach)).toContain(l.id)
    }
    for (const c of juniorPhysics4.chapters) {
      expect(unitExercises[c.id], c.id).toHaveLength(10)
    }
  })

  it('整卷按广东中考物理规格生成，单元过关按 60 分/30 分钟生成', () => {
    const paper = buildFullPaper(juniorPhysics4)
    expect(paper.spec).toEqual(PAPER_SPECS['junior-physics-4'])
    expect(paper.durationSec).toBe(80 * 60)
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'fill', 'experiment', 'calculation'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([10, 6, 2, 3])
    const points = paper.sections.reduce(
      (sum, s) => sum + s.exercises.reduce((n, _ex, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(points).toBe(100)
    expect(paper.sections[2].exercises.every((e) => e.type === 'fill' || e.type === 'short')).toBe(true)
    expect(paper.sections[3].exercises.every((e) => e.type === 'short' && e.stem.includes('（1）'))).toBe(true)

    for (const c of juniorPhysics4.chapters) {
      const unit = buildUnitPaper(juniorPhysics4, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.durationSec).toBe(30 * 60)
      const unitPoints = unit!.sections.reduce(
        (sum, s) => sum + s.exercises.reduce((n, _ex, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
        0
      )
      expect(unitPoints).toBe(60)
      expect(unit!.sections.some((s) => s.exercises.some((e) => e.type === 'short'))).toBe(true)
    }
  })
})
