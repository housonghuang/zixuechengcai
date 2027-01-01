import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../src/core/types'
import { buildFullPaper, buildUnitPaper, PAPER_SPECS } from '../../src/core/paper'
import { physics } from '../../src/subjects/physics'
import { chapters } from '../../src/subjects/physics/content'
import { exercisesComprehensive } from '../../src/subjects/physics/exercisesComprehensive'
import { lessonMindmaps } from '../../src/subjects/physics/lessonMindmaps'
import { lessonTags, chapterTags } from '../../src/subjects/physics/tags'

const allLessons = chapters.flatMap((c) => c.lessons)
const comprehensiveList = exercisesComprehensive['newton-laws-comprehensive']
const allQuestions = [
  ...Object.values(physics.exercises ?? {}).flat(),
  ...physics.chapters.flatMap((c) => c.exercises ?? [])
]

describe('high school physics compulsory volume 1', () => {
  it('按人教版必修第一册组织 4 章 23 节', () => {
    expect(physics.id).toBe('physics')
    expect(physics.name).toBe('物理')
    expect(chapters.map((c) => c.id)).toEqual(['p1', 'p2', 'p3', 'p4'])
    expect(allLessons).toHaveLength(23)
    expect(physics.chapters.every((c) => c.gradeId === 'g1s1')).toBe(true)
    expect(allLessons.every((l) => l.body.length > 80)).toBe(true)
  })

  it('专题「牛顿运动定律综合应用」位于第四章末尾，覆盖图像、传送带、板块、连接体与等时圆', () => {
    const p4 = chapters.find((c) => c.id === 'p4')!
    const lessonIds = p4.lessons.map((l) => l.id)
    expect(lessonIds.indexOf('weightlessness')).toBeGreaterThanOrEqual(0)
    expect(lessonIds.indexOf('newton-laws-comprehensive')).toBe(lessonIds.length - 1)
    const lesson = p4.lessons.find((l) => l.id === 'newton-laws-comprehensive')!
    expect(lesson.title).toBe('专题：牛顿运动定律综合应用')
    expect(lesson.body).toContain('动力学图像问题')
    expect(lesson.body).toContain('传送带模型')
    expect(lesson.body).toContain('滑块—木板模型')
    expect(lesson.body).toContain('连接体模型')
    expect(lesson.body).toContain('等时圆模型')
    expect(lesson.body).toContain('叠放体 A（2m）在 B（m）上')
    expect(lesson.body).toContain('a_B,max = (2μmg − 1.5μmg)/m = 0.5μg')
    expect(lesson.body).toContain('F临 = 3μmg')
    expect(lesson.body).toContain('倾斜传送带双向')
    expect(lesson.body).toContain('解题总思路')
    expect(lesson.body).toContain('高考常考')
    expect(lesson.anims).toEqual(['newton-laws-comprehensive-coach'])
    expect(lessonMindmaps['newton-laws-comprehensive']).toContain('# 牛顿运动定律综合应用')
    expect(lessonMindmaps['newton-laws-comprehensive']).toContain('等时圆')
    expect(lessonMindmaps['newton-laws-comprehensive']).toContain('双向倾斜带')
    expect(lessonTags['newton-laws-comprehensive']).toEqual(
      expect.arrayContaining(['动力学图像', '传送带模型', '滑块—木板模型', '连接体', '等时圆'])
    )
  })

  it('每个小节都有导图、标签和练习，每个单元有导图、标签和 10 道单元题', () => {
    const practice = physics.exercises ?? {}
    for (const l of allLessons) {
      expect(lessonMindmaps[l.id], l.id).toBeTruthy()
      expect(lessonTags[l.id], l.id).toBeTruthy()
      expect(practice[l.id], l.id).toBeTruthy()
      expect(practice[l.id].length, l.id).toBeGreaterThanOrEqual(4)
    }
    expect(Object.keys(practice).sort()).toEqual(allLessons.map((l) => l.id).sort())
    for (const c of physics.chapters) {
      expect(chapterTags[c.id], c.id).toBeTruthy()
      expect(c.mindmap, c.id).toBeTruthy()
      expect(c.exercises, c.id).toHaveLength(10)
    }
  })

  it('专题综合题库共 22 题，素材题统一带「重点题型」标签，答案与选项完整', () => {
    expect(comprehensiveList).toHaveLength(22)
    const ids = new Set<string>()
    let keyCount = 0
    for (const ex of comprehensiveList) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.id).toMatch(/^newton-laws-comprehensive-\d+$/)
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
    expect(keyCount).toBeGreaterThanOrEqual(10)
    expect(comprehensiveList.map((e) => e.type)).toEqual(
      expect.arrayContaining(['single', 'multiple', 'fill', 'short'])
    )
    const materialSources = comprehensiveList.filter((e) => e.source)
    expect(materialSources.length).toBeGreaterThanOrEqual(8)
    for (const ex of materialSources) {
      expect(ex.tags, `${ex.id} 的素材题应带重点题型`).toContain('重点题型')
      expect(ex.source, ex.id).not.toMatch(/中学|学校|期中|期末|月考/)
    }
  })

  it('全学科题目 id 全局唯一，合并后的题目均带难度和知识点标签', () => {
    const ids = new Set<string>()
    for (const ex of allQuestions) {
      expect(ids.has(ex.id), `重复 id: ${ex.id}`).toBe(false)
      ids.add(ex.id)
      expect(ex.difficulty, ex.id).toBeGreaterThanOrEqual(1)
      expect(ex.tags?.length, ex.id).toBeGreaterThan(0)
    }
    const newList = physicalLessonExercises('newton-laws-comprehensive')
    expect(newList).toHaveLength(22)
    for (const ex of newList) expect(ex.tags).toContain('牛顿运动定律综合应用')
    expect(newList.find((e) => e.id === 'newton-laws-comprehensive-2')?.tags).toContain('重点题型')
    const stacking = newList.find((e) => e.id === 'newton-laws-comprehensive-21')
    expect(stacking?.answer).toBe('BCD')
    expect(stacking?.analysis).toContain('a_B,max = 0.5μg')
    expect(stacking?.analysis).toContain('F临 = 3μmg')
    expect(stacking?.tags).toEqual(
      expect.arrayContaining(['重点题型', '滑块—木板模型', '临界问题', '整体法与隔离法'])
    )
    const inclinedBelt = newList.find((e) => e.id === 'newton-laws-comprehensive-22')
    expect(inclinedBelt?.answer).toContain('t₁ = 4 s')
    expect(inclinedBelt?.answer).toContain('t₂ = 2 s')
    expect(inclinedBelt?.analysis).toContain('t₂ = 1 s')
    expect(inclinedBelt?.analysis).toContain('12 m/s')
    expect(inclinedBelt?.tags).toEqual(
      expect.arrayContaining(['重点题型', '传送带模型', '多过程问题', 'v-t图像'])
    )
  })

  it('牛顿定律专题题库解析先完整推导，再统一逐项判断选项或给出结论', () => {
    const apps = physics.exercises?.['newton-second-applications'] ?? []
    const elevator = apps.find((e) => e.id === 'newton-second-applications-8')?.analysis ?? ''
    expect(elevator.indexOf('① 0~4 s')).toBeGreaterThanOrEqual(0)
    expect(elevator.indexOf('21 s 末速度恰好减为 0')).toBeGreaterThan(elevator.indexOf('16~21 s'))
    expect(elevator.indexOf('逐项判断')).toBeGreaterThan(elevator.indexOf('21 s 末速度恰好减为 0'))
    expect(elevator).toContain('故选 BC')

    const checkOrder = (id: string, derivation: string, judge = '逐项判断') => {
      const analysis = comprehensiveList.find((e) => e.id === id)?.analysis ?? ''
      const derivIdx = analysis.indexOf(derivation)
      const judgeIdx = analysis.indexOf(judge)
      expect(derivIdx, id).toBeGreaterThanOrEqual(0)
      expect(judgeIdx, id).toBeGreaterThan(derivIdx)
      return analysis
    }
    const board = checkOrder('newton-laws-comprehensive-9', '④ t = 4t₀')
    expect(board).toContain('故选 ABD')
    checkOrder('newton-laws-comprehensive-12', '④ 讨论间距变化')
    const am = checkOrder('newton-laws-comprehensive-14', '③ 分析曲线形状与极限')
    expect(am).toContain('故选 D')
    const iso = checkOrder('newton-laws-comprehensive-17', '先推导等时圆结论')
    expect(iso).toContain('故选 C')
    const stack = checkOrder('newton-laws-comprehensive-21', '④ 最后看相对滑动阶段')
    expect(stack).toContain('故选 BCD')
    const belt = comprehensiveList.find((e) => e.id === 'newton-laws-comprehensive-22')?.analysis ?? ''
    expect(belt.indexOf('（3）由上述推导')).toBeGreaterThan(belt.indexOf('（2）逆时针转动时'))
  })

  it('斜劈与木块例题解析先用符号列方程，再代入求临界加速度与水平推力范围', () => {
    const apps = physics.exercises?.['newton-second-applications'] ?? []
    const wedge = apps.find((e) => e.id === 'newton-second-applications-22')
    expect(wedge?.answer).toBe('0 ≤ F ≤ 310 N。')
    const analysis = wedge?.analysis ?? ''
    expect(analysis).toContain('N − mg cosθ = ma sinθ')
    expect(analysis).toContain('f − mg sinθ = −ma cosθ')
    expect(analysis).toContain('|g sinθ − a cosθ| ≤ μ(g cosθ + a sinθ)')
    expect(analysis).toContain('a ≤ g(sinθ + μ cosθ)/(cosθ − μ sinθ)')
    expect(analysis).toContain('a ≥ g(sinθ − μ cosθ)/(cosθ + μ sinθ)')
    expect(analysis).toContain('f = −μN')
    expect(analysis).toContain('F = (M+m)a')
    expect(analysis).toContain('38.75 m/s²')
    expect(analysis).toContain('310 N')
    expect(lessonMindmaps['newton-second-applications']).toContain('g(sinθ + μ cosθ)/(cosθ − μ sinθ)')
  })

  it('小节动画均已注册，共 37 个动画 key', () => {
    const referenced = new Set<string>()
    for (const l of allLessons) {
      for (const a of l.anims ?? []) {
        referenced.add(a)
        expect(physics.anims?.[a], `未注册动画 ${a}`).toBeTruthy()
      }
    }
    expect(referenced.size).toBe(37)
    expect(Object.keys(physics.anims ?? {})).toHaveLength(37)
    expect(referenced.size).toBe(Object.keys(physics.anims ?? {}).length)
    expect(physics.anims?.['newton-laws-comprehensive-coach']?.component).toBeTruthy()
  })

  it('第一至四章 20 个非专题小节均有例题精讲动画且正文明显扩充', () => {
    const reference = new Set([
      'newton-second',
      'newton-second-applications',
      'newton-laws-comprehensive'
    ])
    const coachLessons = allLessons.filter((l) => !reference.has(l.id))
    expect(coachLessons).toHaveLength(20)
    for (const l of coachLessons) {
      const key = `${l.id}-coach`
      expect(physics.anims?.[key], `${l.id} 缺少精讲动画`).toBeTruthy()
      expect(l.anims, l.id).toContain(key)
      expect(l.body, l.id).toContain('典型例题')
      expect(l.body, l.id).toContain('例题精讲')
      expect(l.body.length, l.id).toBeGreaterThan(900)
      expect(l.body, l.id).toContain('⚠️')
      expect(l.body, l.id).toContain('🎯')
    }
  })

  it('配套重点题型每题带「重点题型」标签且 id 不与旧题库冲突', () => {
    const lessons = physics.exercises ?? {}
    const reference = new Set([
      'newton-second',
      'newton-second-applications',
      'newton-laws-comprehensive'
    ])
    let total = 0
    for (const l of allLessons) {
      const list = lessons[l.id] ?? []
      const coachIds = list.filter((e) => new RegExp(`^${l.id}-c\\d+$`).test(e.id))
      if (reference.has(l.id)) continue
      expect(coachIds.length, l.id).toBeGreaterThanOrEqual(3)
      for (const ex of coachIds) {
        expect(ex.tags, ex.id).toContain('重点题型')
        expect(ex.tags, ex.id).toContain(lessonTags[l.id]?.[0] ?? l.id)
        expect(ex.analysis?.length, ex.id).toBeGreaterThan(0)
      }
      total += coachIds.length
    }
    expect(total).toBe(60)
    const particle = lessons['particle'].find((e) => e.id === 'particle-c1')
    expect(particle?.answer).toBe('B')
    const newtonThird = lessons['newton-third'].find((e) => e.id === 'newton-third-c3')
    expect(newtonThird?.type).toBe('short')
    expect(newtonThird?.answer).toContain('不正确')
  })

  it('物理整卷与第四章单元小整卷可按规格生成', () => {
    const paper = buildFullPaper(physics)
    expect(paper.spec).toEqual(PAPER_SPECS.physics)
    expect(paper.durationSec).toBe(90 * 60)
    expect(paper.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'experiment', 'calculation'])
    expect(paper.sections.map((s) => s.exercises.length)).toEqual([8, 4, 2, 3])

    const p4 = chapters.find((c) => c.id === 'p4')!
    const unit = buildUnitPaper(physics, p4)
    expect(unit).not.toBeNull()
    expect(unit!.sections.map((s) => s.id)).toEqual(['single', 'multiple', 'calculation'])
    expect(unit!.sections.map((s) => s.exercises.length)).toEqual([6, 2, 2])
    expect(unit!.durationSec).toBe(30 * 60)
    for (const ex of unit!.sections[2].exercises) {
      expect(ex.type).toBe('short')
      expect(ex.stem).toContain('（1）')
      expect(ex.difficulty).toBe(3)
    }
  })
})

function physicalLessonExercises(lessonId: string): Exercise[] {
  return physics.exercises?.[lessonId] ?? []
}
