import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { buildFullPaper, buildUnitPaper } from '../../src/core/paper'
import { juniorChemistry2 } from '../../src/subjects/junior-chemistry-2'
import { chapters } from '../../src/subjects/junior-chemistry-2/content'
import { exercises } from '../../src/subjects/junior-chemistry-2/exercises'
import { exercisesExtra } from '../../src/subjects/junior-chemistry-2/exercisesExtra'
import { exercisesMore } from '../../src/subjects/junior-chemistry-2/exercisesMore'
import { exercisesHard } from '../../src/subjects/junior-chemistry-2/exercisesHard'
import { exercisesCoach } from '../../src/subjects/junior-chemistry-2/exercisesCoach'
import { exercisesComprehensive } from '../../src/subjects/junior-chemistry-2/exercisesComprehensive'
import { unitExercises } from '../../src/subjects/junior-chemistry-2/unitExercises'
import { mindmaps } from '../../src/subjects/junior-chemistry-2/mindmaps'
import { lessonMindmaps } from '../../src/subjects/junior-chemistry-2/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/junior-chemistry-2/tags'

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
const ALLOWED_SOURCES = new Set([
  '广东中考常考',
  '广东中考题型改编',
  '广州深圳中考题型改编',
  '广东各地市模拟改编',
  '名校期中期末改编',
  '教材改编'
])

describe('九年级下册化学（junior-chemistry-2）', () => {
  it('按人教版（2024）九年级下册组织 4 单元共 4 章 11 节', () => {
    expect(juniorChemistry2.id).toBe('junior-chemistry-2')
    expect(juniorChemistry2.name).toBe('化学')
    expect(chapters).toHaveLength(4)
    expect(chapters.map((c) => c.title)).toEqual([
      '第八单元 金属和金属材料',
      '第九单元 溶液',
      '第十单元 常见的酸、碱、盐',
      '第十一单元 化学与社会'
    ])
    expect(allLessons.map((l) => l.id)).toEqual([
      'jc9d-metal',
      'jc9d-metal-props',
      'jc9d-metal-res',
      'jc9d-solution',
      'jc9d-solubility',
      'jc9d-concentration',
      'jc9d-ph',
      'jc9d-acid-base',
      'jc9d-salt',
      'jc9d-health',
      'jc9d-sustain'
    ])
    expect(allLessons).toHaveLength(11)
    expect(juniorChemistry2.chapters.every((c) => c.gradeId === 'g9s2')).toBe(true)
    expect(chapters.map((c) => c.lessons.length)).toEqual([3, 3, 3, 2])
  })

  it('每节正文对齐高一上化学酸碱盐标准，含易错、中考常考、典型题型与例题精讲指引', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('典型题型与典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯 **中考常考**')
      expect(l.body, l.id).not.toContain('高考')
      expect(l.body, l.id).toContain(`${l.id}-coach`)
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(practice[l.id], l.id).toBeTruthy()
      expect(practice[l.id].length, `${l.id} 练习题应不少于 16 道`).toBeGreaterThanOrEqual(16)
      const registered = juniorChemistry2.chapters
        .flatMap((c) => c.lessons)
        .find((item) => item.id === l.id)
      expect(registered?.anims, l.id).toEqual([`${l.id}-lab`, `${l.id}-coach`])
    }
    const flagship = allLessons.find((l) => l.id === 'jc9d-acid-base')!
    const flagshipSalt = allLessons.find((l) => l.id === 'jc9d-salt')!
    expect(flagship.body.length).toBeGreaterThanOrEqual(3200)
    expect(flagshipSalt.body.length).toBeGreaterThanOrEqual(3200)
  })

  it('每个单元都有导图、标签和单元过关题', () => {
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(unitExercises[c.id], c.id).toHaveLength(10)
      expect(unitExercises[c.id].filter((e) => e.type === 'fill').length, c.id).toBeGreaterThanOrEqual(2)
    }
  })

  it('重点题型覆盖酸和碱、盐两节旗舰专题，且题目 id 全局唯一、答案选项完整', () => {
    expect(exercisesCoach['jc9d-acid-base'].length).toBeGreaterThanOrEqual(16)
    expect(exercisesCoach['jc9d-salt'].length).toBeGreaterThanOrEqual(16)
    const ids = new Set<string>()
    const lists = [...Object.values(practice).flat(), ...Object.values(unitExercises).flat()]
    expect(lists).toHaveLength(252)
    for (const ex of lists) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.id.startsWith('j9c2') || ex.id.startsWith('jc9d-'), ex.id).toBe(true)
      expect(ex.stem.length, ex.id).toBeGreaterThan(0)
      expect(ex.stem + (ex.analysis ?? ''), ex.id).not.toContain('高考')
      expect(ex.answer.length, ex.id).toBeGreaterThan(0)
      if (ex.source) expect(ALLOWED_SOURCES.has(ex.source), `${ex.id} 来源不规范: ${ex.source}`).toBe(true)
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
    expect(keyCount).toBeGreaterThanOrEqual(68)
  })

  it('注册 22 个动画 key（11 实验台 + 11 精讲），每个小节各挂一实验台与一精讲', () => {
    const anims = juniorChemistry2.anims ?? {}
    expect(Object.keys(anims)).toHaveLength(22)
    for (const l of allLessons) {
      expect(anims[`${l.id}-lab`], l.id).toBeTruthy()
      expect(anims[`${l.id}-coach`], l.id).toBeTruthy()
    }
  })

  it('整卷按广东中考口径 100 分 / 60 分钟，单元小整卷正常组卷', () => {
    const paper = buildFullPaper(juniorChemistry2)
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'fill', 'short'])
    expect(paper.durationSec).toBe(60 * 60)
    const total = paper.sections.reduce(
      (sum, s) => sum + s.exercises.reduce((n, _e, i) => n + (s.points?.[i] ?? s.pointsPer), 0),
      0
    )
    expect(total).toBe(100)
    const unit = buildUnitPaper(juniorChemistry2, juniorChemistry2.chapters[2])
    expect(unit).not.toBeNull()
    expect(unit?.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(unit?.durationSec).toBe(30 * 60)
  })
})
