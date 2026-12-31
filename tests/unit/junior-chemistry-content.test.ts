import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'
import { juniorChemistry } from '../../src/subjects/junior-chemistry'
import { chapters } from '../../src/subjects/junior-chemistry/content'
import { exercises } from '../../src/subjects/junior-chemistry/exercises'
import { exercisesExtra } from '../../src/subjects/junior-chemistry/exercisesExtra'
import { exercisesMore } from '../../src/subjects/junior-chemistry/exercisesMore'
import { exercisesHard } from '../../src/subjects/junior-chemistry/exercisesHard'
import { exercisesCoach } from '../../src/subjects/junior-chemistry/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/junior-chemistry/exercisesComprehensive'
import { unitExercises } from '../../src/subjects/junior-chemistry/unitExercises'
import { mindmaps } from '../../src/subjects/junior-chemistry/mindmaps'
import { lessonMindmaps } from '../../src/subjects/junior-chemistry/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/junior-chemistry/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const practice: Record<string, Exercise[]> = {}
for (const source of [
  exercises,
  exercisesExtra,
  exercisesMore,
  exercisesHard,
  exercisesCoach,
  exercisesComprehensive
]) {
  for (const [key, list] of Object.entries(source)) {
    practice[key] = [...(practice[key] ?? []), ...list]
  }
}
const comprehensiveIds = new Set(Object.values(exercisesComprehensive).flat().map((e) => e.id))

describe('九年级上册化学（junior-chemistry）', () => {
  it('按人教版（2024）九年级上册组织绪论 + 7 单元共 8 章 19 节', () => {
    expect(juniorChemistry.id).toBe('junior-chemistry')
    expect(juniorChemistry.name).toBe('化学')
    expect(chapters).toHaveLength(8)
    expect(chapters.map((c) => c.title)).toEqual([
      '绪论 化学使世界变得更加绚丽多彩',
      '第一单元 走进化学世界',
      '第二单元 空气和氧气',
      '第三单元 物质构成的奥秘',
      '第四单元 自然界的水',
      '第五单元 化学反应的定量关系',
      '第六单元 碳和碳的氧化物',
      '第七单元 能源的合理利用与开发'
    ])
    expect(allLessons).toHaveLength(19)
    expect(juniorChemistry.chapters.every((c) => c.gradeId === 'g9s1')).toBe(true)
    expect(chapters.map((c) => c.lessons.length)).toEqual([1, 2, 3, 3, 3, 2, 3, 2])
  })

  it('每节正文对齐高一上化学铁三角标准，含易错、中考常考、典型题型与例题精讲指引', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('典型题型与典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯 **中考常考**')
      expect(l.body, l.id).not.toContain('高考')
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(practice[l.id], l.id).toBeTruthy()
      expect(practice[l.id].length, l.id).toBeGreaterThanOrEqual(12)
      const registered = juniorChemistry.chapters
        .flatMap((c) => c.lessons)
        .find((item) => item.id === l.id)
      expect(registered?.anims, l.id).toEqual([`${l.id}-lab`, `${l.id}-coach`])
    }
    expect(Object.keys(allLessons.reduce<Record<string, boolean>>((acc, l) => ({ ...acc, [l.id]: true }), {})).length).toBe(19)
  })

  it('绪论之外的单元都有导图、标签和单元过关题', () => {
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(unitExercises[c.id], c.id).toBeTruthy()
      if (c.id !== 'jc9-0') expect(unitExercises[c.id], c.id).toHaveLength(10)
    }
  })

  it('重点题型覆盖两节旗舰专题，且题目 id 全局唯一、答案选项完整', () => {
    expect(exercisesCoach['jc9-formula'].length).toBeGreaterThanOrEqual(16)
    expect(exercisesCoach['jc9-carbon-oxide'].length).toBeGreaterThanOrEqual(16)
    const ids = new Set<string>()
    const lists = [...Object.values(practice).flat(), ...Object.values(unitExercises).flat()]
    expect(lists).toHaveLength(427)
    for (const ex of lists) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.id.startsWith('j9c') || ex.id.startsWith('jc9-'), ex.id).toBe(true)
      expect(ex.stem.length, ex.id).toBeGreaterThan(0)
      expect(ex.stem, ex.id).not.toContain('高考')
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
    const keyCount = Object.values(exercisesCoach).flat().filter((e) => e.tags?.includes('重点题型')).length
    expect(keyCount).toBeGreaterThanOrEqual(100)
  })

  it('注册 38 个动画 key（19 实验台 + 19 精讲），每个小节各挂一实验台与一精讲', () => {
    const anims = juniorChemistry.anims ?? {}
    expect(Object.keys(anims)).toHaveLength(38)
    for (const l of allLessons) {
      expect(anims[`${l.id}-lab`], l.id).toBeTruthy()
      expect(anims[`${l.id}-coach`], l.id).toBeTruthy()
    }
  })

  it('整卷按广东中考口径 100 分 / 60 分钟，单元小整卷正常组卷', () => {
    const paper = buildFullPaper(juniorChemistry)
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper.durationSec).toBe(60 * 60)
    const total = paper.sections.reduce(
      (sum, s) => sum + s.exercises.reduce((n, _e, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(total).toBe(100)
    const unit = buildUnitPaper(juniorChemistry, juniorChemistry.chapters[5])
    expect(unit).not.toBeNull()
    expect(unit?.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(unit?.durationSec).toBe(30 * 60)
  })
})
