import { beforeAll, describe, expect, it } from 'vitest'
import {
  getChapter,
  getChaptersForGrade,
  getLesson,
  getSubject,
  getSubjectsForGrade,
  getAvailableGrades,
  gradeOf,
  subjects
} from '../../src/core/registry'
import { loadAllSubjects } from '../../src/core/subjectLoader'
import { DEFAULT_GRADE } from '../../src/core/grades'
import type { Chapter } from '../../src/core/types'

describe('registry', () => {
  beforeAll(async () => {
    await loadAllSubjects()
    // 重复调用复用同一加载结果
    await loadAllSubjects()
  })

  it('注册了高中数学（高一上、高一下）、物理（高一上、高一下）、化学（高一上、高一下、高二上下）、生物（高一上、高一下、高二上下）、小学六年级数学、初一上下册数学、初一上下册生物、初二上下册数学、初三上下册数学与初三上下册化学', () => {
    expect(subjects.map((s) => s.id)).toEqual([
      'math',
      'physics',
      'chemistry',
      'biology',
      'math-2',
      'physics-2',
      'chemistry-2',
      'biology-2',
      'math-3',
      'math-4',
      'physics-3',
      'physics-4',
      'chemistry-3',
      'chemistry-4',
      'biology-3',
      'biology-4',
      'primary-math',
      'primary-math-2',
      'junior-math',
      'junior-biology',
      'junior-math-2',
      'junior-biology-2',
      'junior-math-3',
      'junior-physics-3',
      'junior-biology-3',
      'junior-math-4',
      'junior-physics-4',
      'junior-biology-4',
      'junior-math-5',
      'junior-math-6',
      'junior-physics-5',
      'junior-chemistry',
      'junior-chemistry-2'
    ])
    expect(getSubject('math')?.name).toBe('数学')
    expect(getSubject('biology')?.name).toBe('生物')
    expect(getSubject('biology')?.chapters.every((c) => c.gradeId === 'g1s1')).toBe(true)
    expect(getSubject('math-2')?.name).toBe('数学')
    expect(getSubject('math-2')?.chapters.every((c) => c.gradeId === 'g1s2')).toBe(true)
    expect(getSubject('math-2')?.chapters).toHaveLength(5)
    expect(getSubject('physics-2')?.name).toBe('物理')
    expect(getSubject('physics-2')?.chapters.every((c) => c.gradeId === 'g1s2')).toBe(true)
    expect(getSubject('physics-2')?.chapters).toHaveLength(9)
    expect(getSubject('chemistry-2')?.name).toBe('化学')
    expect(getSubject('chemistry-2')?.chapters.every((c) => c.gradeId === 'g1s2')).toBe(true)
    expect(getSubject('chemistry-2')?.chapters).toHaveLength(4)
    expect(getSubject('biology-2')?.name).toBe('生物')
    expect(getSubject('biology-2')?.chapters.every((c) => c.gradeId === 'g1s2')).toBe(true)
    expect(getSubject('biology-2')?.chapters).toHaveLength(6)
    expect(getSubject('math-3')?.name).toBe('数学')
    expect(getSubject('math-3')?.chapters.every((c) => c.gradeId === 'g2s1')).toBe(true)
    expect(getSubject('math-3')?.chapters).toHaveLength(3)
    expect(getSubject('math-4')?.name).toBe('数学')
    expect(getSubject('math-4')?.chapters.every((c) => c.gradeId === 'g2s2')).toBe(true)
    expect(getSubject('math-4')?.chapters).toHaveLength(5)
    expect(getSubject('physics-3')?.name).toBe('物理')
    expect(getSubject('physics-3')?.chapters.every((c) => c.gradeId === 'g2s1')).toBe(true)
    expect(getSubject('physics-3')?.chapters).toHaveLength(4)
    expect(getSubject('physics-4')?.name).toBe('物理')
    expect(getSubject('physics-4')?.chapters.every((c) => c.gradeId === 'g2s2')).toBe(true)
    expect(getSubject('physics-4')?.chapters).toHaveLength(10)
    expect(getSubject('chemistry-3')?.name).toBe('化学')
    expect(getSubject('chemistry-3')?.chapters.every((c) => c.gradeId === 'g2s1')).toBe(true)
    expect(getSubject('chemistry-3')?.chapters).toHaveLength(4)
    expect(getSubject('chemistry-4')?.name).toBe('化学')
    expect(getSubject('chemistry-4')?.chapters.every((c) => c.gradeId === 'g2s2')).toBe(true)
    expect(getSubject('chemistry-4')?.chapters).toHaveLength(8)
    expect(getSubject('biology-3')?.name).toBe('生物')
    expect(getSubject('biology-3')?.chapters.every((c) => c.gradeId === 'g2s1')).toBe(true)
    expect(getSubject('biology-3')?.chapters).toHaveLength(5)
    expect(getSubject('biology-4')?.name).toBe('生物')
    expect(getSubject('biology-4')?.chapters.every((c) => c.gradeId === 'g2s2')).toBe(true)
    expect(getSubject('biology-4')?.chapters).toHaveLength(8)
    expect(getSubject('primary-math')?.name).toBe('数学')
    expect(getSubject('primary-math')?.chapters.every((c) => c.gradeId === 'g6s1')).toBe(true)
    expect(getSubject('primary-math-2')?.chapters.every((c) => c.gradeId === 'g6s2')).toBe(true)
    expect(getSubject('junior-math')?.name).toBe('数学')
    expect(getSubject('junior-math')?.chapters.every((c) => c.gradeId === 'g7s1')).toBe(true)
    expect(getSubject('junior-math')?.chapters).toHaveLength(6)
    expect(getSubject('junior-biology')?.name).toBe('生物')
    expect(getSubject('junior-biology')?.chapters.every((c) => c.gradeId === 'g7s1')).toBe(true)
    expect(getSubject('junior-biology')?.chapters).toHaveLength(7)
    expect(getSubject('junior-math-2')?.name).toBe('数学')
    expect(getSubject('junior-math-2')?.chapters.every((c) => c.gradeId === 'g7s2')).toBe(true)
    expect(getSubject('junior-math-2')?.chapters).toHaveLength(6)
    expect(getSubject('junior-biology-2')?.name).toBe('生物')
    expect(getSubject('junior-biology-2')?.chapters.every((c) => c.gradeId === 'g7s2')).toBe(true)
    expect(getSubject('junior-biology-2')?.chapters).toHaveLength(7)
    expect(getSubject('junior-math-3')?.name).toBe('数学')
    expect(getSubject('junior-math-3')?.chapters.every((c) => c.gradeId === 'g8s1')).toBe(true)
    expect(getSubject('junior-math-3')?.chapters).toHaveLength(6)
    expect(getSubject('junior-physics-3')?.name).toBe('物理')
    expect(getSubject('junior-physics-3')?.chapters.every((c) => c.gradeId === 'g8s1')).toBe(true)
    expect(getSubject('junior-physics-3')?.chapters).toHaveLength(6)
    expect(getSubject('junior-biology-3')?.name).toBe('生物')
    expect(getSubject('junior-biology-3')?.chapters.every((c) => c.gradeId === 'g8s1')).toBe(true)
    expect(getSubject('junior-biology-3')?.chapters).toHaveLength(4)
    expect(getSubject('junior-math-4')?.name).toBe('数学')
    expect(getSubject('junior-math-4')?.chapters.every((c) => c.gradeId === 'g8s2')).toBe(true)
    expect(getSubject('junior-math-4')?.chapters).toHaveLength(6)
    expect(getSubject('junior-physics-4')?.name).toBe('物理')
    expect(getSubject('junior-physics-4')?.chapters.every((c) => c.gradeId === 'g8s2')).toBe(true)
    expect(getSubject('junior-physics-4')?.chapters).toHaveLength(6)
    expect(getSubject('junior-biology-4')?.name).toBe('生物')
    expect(getSubject('junior-biology-4')?.chapters.every((c) => c.gradeId === 'g8s2')).toBe(true)
    expect(getSubject('junior-biology-4')?.chapters).toHaveLength(4)
    expect(getSubject('junior-math-5')?.name).toBe('数学')
    expect(getSubject('junior-math-5')?.chapters.every((c) => c.gradeId === 'g9s1')).toBe(true)
    expect(getSubject('junior-math-5')?.chapters).toHaveLength(6)
    expect(getSubject('junior-math-6')?.name).toBe('数学')
    expect(getSubject('junior-math-6')?.chapters.every((c) => c.gradeId === 'g9s2')).toBe(true)
    expect(getSubject('junior-math-6')?.chapters).toHaveLength(4)
    expect(getSubject('junior-physics-5')?.name).toBe('物理')
    expect(getSubject('junior-physics-5')?.chapters).toHaveLength(10)
    expect(getSubject('junior-physics-5')?.chapters.every((c) => c.gradeIds?.includes('g9s1') && c.gradeIds?.includes('g9s2'))).toBe(true)
    expect(getSubject('junior-chemistry')?.name).toBe('化学')
    expect(getSubject('junior-chemistry')?.chapters.every((c) => c.gradeId === 'g9s1')).toBe(true)
    expect(getSubject('junior-chemistry')?.chapters).toHaveLength(8)
    expect(getSubject('junior-chemistry-2')?.name).toBe('化学')
    expect(getSubject('junior-chemistry-2')?.chapters.every((c) => c.gradeId === 'g9s2')).toBe(true)
    expect(getSubject('junior-chemistry-2')?.chapters).toHaveLength(4)
  })

  it('gradeOf 缺省使用默认年级', () => {
    const withGrade = { gradeId: 'g2s1' } as Chapter
    const withoutGrade = {} as Chapter
    expect(gradeOf(withGrade)).toBe('g2s1')
    expect(gradeOf(withoutGrade)).toBe(DEFAULT_GRADE)
  })

  it('按年级筛选学科', () => {
    const list = getSubjectsForGrade('g1s1')
    expect(list.map((s) => s.id)).toEqual(
      expect.arrayContaining(['math', 'physics', 'chemistry', 'biology'])
    )
    expect(getSubjectsForGrade('g9s9')).toEqual([])
    expect(getSubjectsForGrade('g7s1').map((s) => s.id)).toEqual(['junior-math', 'junior-biology'])
    expect(getSubjectsForGrade('g7s2').map((s) => s.id)).toEqual(['junior-math-2', 'junior-biology-2'])
    expect(getSubjectsForGrade('g8s1').map((s) => s.id)).toEqual([
      'junior-math-3',
      'junior-physics-3',
      'junior-biology-3'
    ])
    expect(getSubjectsForGrade('g8s2').map((s) => s.id)).toEqual([
      'junior-math-4',
      'junior-physics-4',
      'junior-biology-4'
    ])
    expect(getSubjectsForGrade('g9s1').map((s) => s.id)).toEqual(['junior-math-5', 'junior-physics-5', 'junior-chemistry'])
    expect(getSubjectsForGrade('g9s2').map((s) => s.id)).toEqual(['junior-math-6', 'junior-physics-5', 'junior-chemistry-2'])
    expect(getSubjectsForGrade('g2s1').map((s) => s.id)).toEqual(['math-3', 'physics-3', 'chemistry-3', 'biology-3'])
    expect(getSubjectsForGrade('g2s2').map((s) => s.id)).toEqual(['math-4', 'physics-4', 'chemistry-4', 'biology-4'])
  })

  it('只返回有内容的年级', () => {
    const available = getAvailableGrades()
    expect(available.length).toBeGreaterThan(0)
    expect(available.map((g) => g.id)).toEqual(expect.arrayContaining(['g1s1', 'g1s2', 'g2s1', 'g2s2', 'g6s1', 'g7s1', 'g7s2', 'g8s1', 'g8s2', 'g9s1', 'g9s2']))
  })

  it('按学科和年级取章节', () => {
    const chapters = getChaptersForGrade('math', 'g1s1')
    expect(chapters.length).toBeGreaterThan(0)
    expect(chapters.every((c) => (c.gradeId ?? DEFAULT_GRADE) === 'g1s1')).toBe(true)
    expect(getChaptersForGrade('math', 'g9s9')).toEqual([])
    const chemistry2 = getChaptersForGrade('chemistry-2', 'g1s2')
    expect(chemistry2).toHaveLength(4)
    expect(chemistry2.map((c) => c.id)).toEqual(['ch5', 'ch6', 'ch7', 'ch8'])
    expect(getSubjectsForGrade('g1s2').map((s) => s.id)).toEqual(['math-2', 'physics-2', 'chemistry-2', 'biology-2'])
    const biologyChapters = getChaptersForGrade('biology', 'g1s1')
    expect(biologyChapters).toHaveLength(6)
    expect(biologyChapters.every((c) => (c.gradeId ?? DEFAULT_GRADE) === 'g1s1')).toBe(true)
    const biology2Chapters = getChaptersForGrade('biology-2', 'g1s2')
    expect(biology2Chapters).toHaveLength(6)
    expect(biology2Chapters.map((c) => c.id)).toEqual(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
    expect(getChaptersForGrade('history', 'g1s1')).toEqual([])
  })

  it('取章节与小节', () => {
    expect(getChapter('math-3', 's1')?.title).toBe('第一章 空间向量与立体几何')
    expect(getChaptersForGrade('math-3', 'g2s1')).toHaveLength(3)
    expect(getLesson('math-3', 's1', 'space-vector-ops')?.title).toBe('空间向量及其运算')
    expect(getLesson('math-3', 's3', 'ellipse')?.title).toContain('椭圆')
    expect(getChapter('math-4', 's4')?.title).toBe('第四章 数列')
    expect(getChaptersForGrade('math-4', 'g2s2')).toHaveLength(5)
    expect(getLesson('math-4', 's4', 'seq-concept')?.title).toBe('数列的概念')
    expect(getLesson('math-4', 's8', 'independence-test')?.title).toBe('列联表与独立性检验')
    expect(getChapter('math', 'm1')?.title).toContain('集合')
    expect(getChapter('math', 'missing')).toBeUndefined()
    expect(getChapter('biology', 'b1')?.title).toContain('走近细胞')
    expect(getChapter('biology', 'm1')).toBeUndefined()
    expect(getChapter('junior-math', 'jm1')?.title).toBe('第一章 有理数')
    expect(getChaptersForGrade('junior-math', 'g7s1')).toHaveLength(6)
    expect(getChapter('junior-math-2', 'jm7')?.title).toBe('第七章 相交线与平行线')
    expect(getChaptersForGrade('junior-math-2', 'g7s2')).toHaveLength(6)
    expect(getLesson('junior-math-2', 'jm10', 'j2-system-substitution')?.title).toBe('代入消元法')
    expect(getChapter('junior-math-3', 'jm13')?.title).toBe('第十三章 三角形')
    expect(getChaptersForGrade('junior-math-3', 'g8s1')).toHaveLength(6)
    expect(getLesson('junior-math-3', 'jm14', 'j3-congruent-sas')?.title).toBe('三角形全等的判定（SAS）')
    expect(getChapter('junior-physics-3', 'p8c1')?.title).toBe('第一章 机械运动')
    expect(getChaptersForGrade('junior-physics-3', 'g8s1')).toHaveLength(6)
    expect(getLesson('junior-physics-3', 'p8c5', 'p8-convex-rules')?.title).toContain('凸透镜成像')
    expect(getChapter('junior-biology-3', 'jb3-1')?.title).toBe('第六章 人体生命活动的调节')
    expect(getLesson('junior-biology-3', 'jb3-4', 'jb3-eco-security')?.title).toContain('维护生态安全')
    expect(getChapter('junior-math-4', 'jm19')?.title).toBe('第十九章 二次根式')
    expect(getChaptersForGrade('junior-math-4', 'g8s2')).toHaveLength(6)
    expect(getLesson('junior-math-4', 'jm20', 'j4-pythagoras-theorem')?.title).toBe('勾股定理')
    expect(getChapter('junior-physics-4', 'p8c7')?.title).toBe('第七章 力')
    expect(getChaptersForGrade('junior-physics-4', 'g8s2')).toHaveLength(6)
    expect(getLesson('junior-physics-4', 'p8c10', 'p8-archimedes')?.title).toContain('阿基米德原理')
    expect(getChapter('junior-biology-4', 'jb4-4')?.title).toBe('第四章 生物多样性及其保护')
    expect(getLesson('junior-biology-4', 'jb4-3', 'jb4-natural-selection')?.title).toContain('生物进化的原因')
    expect(getChapter('junior-math-5', 'jm25')?.title).toBe('第二十五章 一元二次方程')
    expect(getChaptersForGrade('junior-math-5', 'g9s1')).toHaveLength(6)
    expect(getLesson('junior-math-5', 'jm27', 'j5-inverse-concept')?.title).toBe('反比例函数的概念')
    expect(getChapter('junior-math-6', 'jm31')?.title).toBe('第三十一章 相似')
    expect(getChaptersForGrade('junior-math-6', 'g9s2')).toHaveLength(4)
    expect(getLesson('junior-math-6', 'jm31', 'j6-similar-judge')?.title).toBe('相似三角形的判定')
    expect(getChapter('junior-physics-5', 'p9c1')?.title).toBe('第十三章 内能')
    expect(getChaptersForGrade('junior-physics-5', 'g9s1')).toHaveLength(10)
    expect(getChaptersForGrade('junior-physics-5', 'g9s2')).toHaveLength(10)
    expect(getLesson('junior-physics-5', 'p9c5', 'p9-ohm-law')?.title).toContain('欧姆定律')
    expect(getChapter('junior-chemistry', 'jc9-6')?.title).toBe('第六单元 碳和碳的氧化物')
    expect(getChaptersForGrade('junior-chemistry', 'g9s1')).toHaveLength(8)
    expect(getLesson('junior-chemistry', 'jc9-6', 'jc9-carbon-oxide')?.title).toBe('碳的氧化物')
    expect(getChapter('junior-chemistry-2', 'jc9d-2')?.title).toBe('第十单元 常见的酸、碱、盐')
    expect(getChaptersForGrade('junior-chemistry-2', 'g9s2')).toHaveLength(4)
    expect(getLesson('junior-chemistry-2', 'jc9d-2', 'jc9d-acid-base')?.title).toBe('常见的酸和碱')
    expect(getLesson('junior-chemistry-2', 'jc9d-2', 'jc9d-salt')?.title).toBe('常见的盐')
    expect(getLesson('math', 'm1', 'sets')?.title).toBe('集合的概念与表示')
    expect(getLesson('biology', 'b1', 'cell-unit')?.title).toBe('细胞是生命活动的基本单位')
    expect(getChapter('biology-2', 'h1')?.title).toContain('遗传因子的发现')
    expect(getLesson('biology-2', 'h1', 'mendel-one')?.title).toContain('孟德尔的豌豆杂交实验')
    expect(getChapter('junior-biology', 'jb1')?.title).toBe('第一章 认识生物')
    expect(getLesson('junior-biology', 'jb2', 'jb-microscope')?.title).toContain('显微镜')
    expect(getChapter('junior-biology-2', 'jb2-1')?.title).toBe('第一章 被子植物的一生')
    expect(getLesson('junior-biology-2', 'jb2-6', 'jb2-heart')?.title).toContain('心脏')
    expect(getLesson('junior-math', 'jm5', 'jm-solve-merge')?.title).toContain('移项')
    expect(getLesson('math', 'm1', 'missing')).toBeUndefined()
    expect(getLesson('math', 'missing', 'sets')).toBeUndefined()
  })
})
