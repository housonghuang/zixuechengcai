import { describe, expect, it } from 'vitest'
import { biology4 } from '../../src/subjects/biology-4'
import { chapters } from '../../src/subjects/biology-4/content'
import { exercises, unitExercises, comprehensiveExercises } from '../../src/subjects/biology-4/exercises'
import { coachTabs, coachLessonIds } from '../../src/subjects/biology-4/anim/coachData'
import { labSpecs } from '../../src/subjects/biology-4/anim/labData'
import { mindmaps, lessonMindmaps } from '../../src/subjects/biology-4/mindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/biology-4/tags'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'

const allLessons = chapters.flatMap((c) => c.lessons)
const lessonIds = allLessons.map((l) => l.id)

describe('高二下生物（选择性必修第二、三册）内容与题库', () => {
  it('按人教版选择性必修第二、三册组织 8 章 27 节', () => {
    expect(biology4.id).toBe('biology-4')
    expect(biology4.name).toBe('生物')
    expect(chapters.map((c) => c.id)).toEqual(['e1', 'e2', 'e3', 'e4', 't1', 't2', 't3', 't4'])
    expect(lessonIds).toEqual([
      'population-features', 'population-dynamics', 'population-factors',
      'community-structure', 'community-types', 'community-succession',
      'ecosystem-structure', 'energy-flow', 'matter-cycle', 'information-transfer', 'ecosystem-stability',
      'human-impact', 'biodiversity', 'ecological-engineering',
      'traditional-fermentation', 'microbe-culture', 'fermentation-engineering',
      'plant-cell-engineering', 'animal-cell-engineering', 'embryo-engineering',
      'recombinant-tools', 'gene-engineering-steps', 'gene-engineering-apps', 'protein-engineering',
      'gmo-safety', 'reproductive-cloning', 'bioweapon-ban'
    ])
    expect(biology4.chapters.every((c) => c.gradeId === 'g2s2')).toBe(true)
  })

  it('每节正文达到标准且带典型例题、易错、高考与精讲指引', () => {
    for (const l of allLessons) {
      expect(l.body.length, l.id).toBeGreaterThan(1200)
      expect(l.body, l.id).toContain('典型例题')
      expect(l.body, l.id).toContain('📌')
      expect(l.body, l.id).toContain('> ⚠️')
      expect(l.body, l.id).toContain('> 🎯')
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
    }
    for (const c of chapters) {
      expect(mindmaps[c.id], c.id).toBeTruthy()
      expect(chapterTags[c.id], c.id).toBeTruthy()
    }
  })

  it('27 个小节各有 4 页精讲数据，字段完整合法', () => {
    expect([...coachLessonIds].sort()).toEqual([...lessonIds].sort())
    expect(coachLessonIds).toHaveLength(27)
    const keys = new Set<string>()
    let pages = 0
    for (const id of coachLessonIds) {
      const tabs = coachTabs[id]
      expect(tabs, id).toHaveLength(4)
      expect(new Set(tabs.map((t) => t.key)).size, id).toBe(4)
      for (const tab of tabs) {
        pages += 1
        expect(keys.has(tab.key), tab.key).toBe(false)
        keys.add(tab.key)
        expect(tab.quizTitle.length, tab.key).toBeGreaterThan(10)
        expect(tab.options, tab.key).toHaveLength(4)
        expect(tab.options.map((o) => o.key), tab.key).toEqual(['A', 'B', 'C', 'D'])
        expect(tab.options.every((o) => o.text.length > 0), tab.key).toBe(true)
        const letters = [...tab.answer]
        expect(letters.length, tab.key).toBeGreaterThanOrEqual(1)
        expect(letters.every((ch) => /^[A-D]$/.test(ch)), tab.key).toBe(true)
        expect(new Set(letters).size, tab.key).toBe(letters.length)
        if (tab.multiple) expect(letters.length, tab.key).toBeGreaterThanOrEqual(2)
        else expect(letters, tab.key).toHaveLength(1)
        expect(tab.answerText.length, tab.key).toBeGreaterThan(10)
        expect(tab.analysis.length, tab.key).toBeGreaterThan(30)
        expect(tab.method.length, tab.key).toBeGreaterThan(15)
        expect(tab.steps.length, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.diagram?.length ?? 0, tab.key).toBeGreaterThanOrEqual(4)
        expect(tab.wrongTip?.length ?? 0, tab.key).toBeGreaterThan(0)
      }
    }
    expect(pages).toBe(108)
    expect(keys.size).toBe(108)
  })

  it('每节 11 题、每章单元过关与 2 道综合题，编号全局唯一', () => {
    const seen = new Set<string>()
    for (const id of lessonIds) {
      expect(exercises[id], id).toHaveLength(11)
      expect(exercises[id].filter((e) => e.tags?.includes('重点题型')), id).toHaveLength(5)
      for (const ex of exercises[id]) {
        expect(seen.has(ex.id), ex.id).toBe(false)
        seen.add(ex.id)
        expect(ex.stem.length, ex.id).toBeGreaterThan(0)
        expect(ex.answer.length, ex.id).toBeGreaterThan(0)
        if (ex.type === 'single') {
          expect(ex.options, ex.id).toHaveLength(4)
          expect(ex.answer).toMatch(/^[A-D]$/)
        }
        if (ex.type === 'multiple') {
          expect(ex.options, ex.id).toHaveLength(4)
          expect([...ex.answer].length).toBeGreaterThanOrEqual(2)
        }
      }
    }
    for (const c of chapters) {
      expect(unitExercises[c.id], c.id).toHaveLength(8)
      expect(comprehensiveExercises[c.id], c.id).toHaveLength(2)
      for (const ex of [...unitExercises[c.id], ...comprehensiveExercises[c.id]]) {
        expect(seen.has(ex.id), ex.id).toBe(false)
        seen.add(ex.id)
      }
    }
    for (const list of Object.values(comprehensiveExercises)) {
      for (const ex of list) {
        expect(ex.type).toBe('short')
        expect(ex.stem).toContain('（1）')
        expect(ex.answer).toContain('（1）')
        expect(ex.analysis ?? '').toContain('（1）')
        expect(ex.autoGradable).not.toBe(true)
        expect(ex.tags).toContain('重点题型')
      }
    }
    expect(seen.size).toBe(27 * 11 + 8 * 10)
  })

  it('合并后的学科数据含导图、专属实验台和 coach', () => {
    for (const c of biology4.chapters) {
      expect(c.gradeId).toBe('g2s2')
      expect(c.mindmap?.length ?? 0).toBeGreaterThan(20)
      expect(c.exercises?.length ?? 0).toBe(10)
      for (const l of c.lessons) {
        expect(l.mindmap?.length ?? 0).toBeGreaterThan(20)
        expect(l.anims, l.id).toContain(l.id + '-lab')
        expect(l.anims, l.id).toContain(l.id + '-coach')
        expect(new Set(l.anims).size, l.id).toBe(l.anims?.length)
        expect(biology4.anims?.[l.id + '-lab'], l.id).toBeTruthy()
        expect(biology4.anims?.[l.id + '-coach'], l.id).toBeTruthy()
        expect(labSpecs[l.id], l.id).toBeTruthy()
        expect(labSpecs[l.id].tabs, l.id).toHaveLength(3)
      }
    }
    expect(Object.keys(biology4.anims ?? {})).toHaveLength(54)
  })

  it('章节单元过关和整卷可正常组卷', () => {
    for (const c of biology4.chapters) {
      const unit = buildUnitPaper(biology4, c)
      expect(unit, c.id).not.toBeNull()
      expect(unit!.sections.map((s) => s.id), c.id).toEqual(['single', 'non-choice'])
      expect(unit!.sections.map((s) => s.exercises.length), c.id).toEqual([6, 4])
      expect(unit!.durationSec, c.id).toBe(30 * 60)
    }
    const full = buildFullPaper(biology4)
    expect(full.spec).toEqual(PAPER_SPECS['biology-4'])
    expect(full.sections.map((s) => s.id)).toEqual(['single', 'non-choice'])
    expect(full.sections.map((s) => s.exercises.length)).toEqual([12, 4])
    expect(full.durationSec).toBe(75 * 60)
    for (const ex of full.sections[1].exercises) {
      expect(ex.type, ex.id).toBe('short')
      expect(ex.stem, ex.id).toContain('（1）')
    }
  })
})
