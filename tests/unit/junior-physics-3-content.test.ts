import { describe, expect, it } from 'vitest'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'
import { juniorPhysics3 } from '../../src/subjects/junior-physics-3'
import { chapters } from '../../src/subjects/junior-physics-3/content'
import { coachTabs, coachLessonIds } from '../../src/subjects/junior-physics-3/coachData'
import { exercisesCoach } from '../../src/subjects/junior-physics-3/exercises'
import { unitExercises } from '../../src/subjects/junior-physics-3/unitExercises'
import { lessonMindmaps, mindmaps, lessonTags, chapterTags } from '../../src/subjects/junior-physics-3/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const mergedLessons = juniorPhysics3.chapters.flatMap((c) => c.lessons)
const allQuestions = [
  ...Object.values(juniorPhysics3.exercises ?? {}).flat(),
  ...juniorPhysics3.chapters.flatMap((c) => c.exercises ?? [])
]
const TOPIC_IDS = new Set([
  'p8-motion-topic',
  'p8-sound-topic',
  'p8-thermal-topic',
  'p8-optics-topic',
  'p8-lens-topic',
  'p8-density-topic'
])

describe('初中物理八年级上（junior-physics-3）内容', () => {
  it('按人教版八年级上册组织 6 章 32 节（26 节新授 + 6 节专题）', () => {
    expect(juniorPhysics3.id).toBe('junior-physics-3')
    expect(juniorPhysics3.name).toBe('物理')
    expect(juniorPhysics3.chapters.every((c) => c.gradeId === 'g8s1')).toBe(true)
    expect(juniorPhysics3.chapters).toHaveLength(6)
    expect(chapters.map((c) => c.id)).toEqual(['p8c1', 'p8c2', 'p8c3', 'p8c4', 'p8c5', 'p8c6'])
    expect(chapters.map((c) => c.title)).toEqual([
      '第一章 机械运动',
      '第二章 声现象',
      '第三章 物态变化',
      '第四章 光现象',
      '第五章 透镜及其应用',
      '第六章 质量与密度'
    ])
    expect(allLessons).toHaveLength(32)
    const expectedIds = [
      'p8-length-time', 'p8-motion-desc', 'p8-speed', 'p8-avg-speed', 'p8-motion-topic',
      'p8-sound-produce', 'p8-sound-features', 'p8-sound-use', 'p8-noise', 'p8-sound-topic',
      'p8-temperature', 'p8-melting', 'p8-vaporization', 'p8-sublimation', 'p8-thermal-topic',
      'p8-light-straight', 'p8-reflection', 'p8-plane-mirror', 'p8-refraction', 'p8-dispersion', 'p8-optics-topic',
      'p8-lens', 'p8-lens-life', 'p8-convex-rules', 'p8-eyes-glasses', 'p8-microscope', 'p8-lens-topic',
      'p8-mass', 'p8-density', 'p8-measure-density', 'p8-density-life', 'p8-density-topic'
    ]
    expect(allLessons.map((l) => l.id)).toEqual(expectedIds)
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
        expect(juniorPhysics3.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    for (const c of juniorPhysics3.chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(c.mindmap, c.id).toBe(mindmaps[c.id])
      expect(chapterTags[c.id]?.length, c.id).toBeGreaterThan(1)
      expect(c.exercises, c.id).toHaveLength(10)
    }
  })

  it('动画注册表恰好 64 个 key（32 个实验台 + 32 个精讲），且 props.title 唯一', () => {
    const keys = Object.keys(juniorPhysics3.anims ?? {})
    expect(keys).toHaveLength(64)
    const referenced = new Set<string>()
    for (const l of allLessons) for (const a of l.anims ?? []) referenced.add(a)
    expect([...referenced].sort()).toEqual([...keys].sort())
    const titles = keys
      .filter((k) => k.endsWith('-lab'))
      .map((k) => String(juniorPhysics3.anims?.[k]?.props?.title ?? ''))
    expect(titles.every((t) => t.length > 0)).toBe(true)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('例题精讲覆盖 32 节共 102 个标签页，题干、选项、解析、步骤、方法与 SVG 完整', () => {
    expect(coachLessonIds.sort()).toEqual(allLessons.map((l) => l.id).sort())
    expect(coachLessonIds).toHaveLength(32)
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
        expect(p.analysis.length, tab.key).toBeGreaterThan(30)
        expect(p.method.length, tab.key).toBeGreaterThan(15)
        expect(p.steps.length, tab.key).toBeGreaterThanOrEqual(3)
        expect(p.diagram, tab.key).toContain('<svg')
        expect(p.diagram, tab.key).toContain('</svg>')
        expect(p.wrongTip?.length, tab.key).toBeGreaterThan(0)
      }
    }
    expect(total).toBe(102)
    expect(keys.size).toBe(102)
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
    expect(keyCount).toBeGreaterThanOrEqual(96)
    for (const l of allLessons) {
      const list = juniorPhysics3.exercises?.[l.id] ?? []
      expect(list.length, l.id).toBeGreaterThanOrEqual(9)
      expect(list.filter((e) => e.tags?.includes('重点题型')).length, l.id).toBeGreaterThanOrEqual(3)
      expect(Object.keys(exercisesCoach)).toContain(l.id)
    }
    for (const c of juniorPhysics3.chapters) {
      expect(unitExercises[c.id], c.id).toHaveLength(10)
    }
  })

  it('整卷按广东中考物理规格生成，单元过关按 60 分/30 分钟生成', () => {
    const paper = buildFullPaper(juniorPhysics3)
    expect(paper.spec).toEqual(PAPER_SPECS['junior-physics-3'])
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

    for (const c of juniorPhysics3.chapters) {
      const unit = buildUnitPaper(juniorPhysics3, c)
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
