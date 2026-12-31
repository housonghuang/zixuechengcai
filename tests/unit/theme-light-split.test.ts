import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const read = (rel: string) => fs.readFileSync(path.join(root, rel), 'utf8')

describe('浅色主题公共样式与各学期学科样式拆分', () => {
  const subjectCss = [
    'src/subjects/math/anim/math.css',
    'src/subjects/math-2/anim/math2.css',
    'src/subjects/physics/anim/physics.css',
    'src/subjects/physics-2/anim/physics2.css',
    'src/subjects/chemistry/anim/chemistry.css',
    'src/subjects/chemistry-2/anim/chemistry2.css',
    'src/subjects/chemistry-3/anim/chemistry3.css',
    'src/subjects/chemistry-4/anim/chemistry4.css',
    'src/subjects/biology/anim/biology.css',
    'src/subjects/biology-2/anim/biology2.css',
    'src/subjects/biology-3/anim/biology3.css',
    'src/subjects/biology-4/anim/biology4.css',
    'src/subjects/math-3/anim/math3.css',
    'src/subjects/math-4/anim/math4.css',
    'src/subjects/physics-3/anim/physics3.css',
    'src/subjects/physics-4/anim/physics4.css',
    'src/subjects/primary-math/anim/primary-math.css',
    'src/subjects/primary-math-2/anim/primary-math2.css',
    'src/subjects/junior-biology/anim/junior-biology.css',
    'src/subjects/junior-biology-2/anim/junior-biology-2.css',
    'src/subjects/junior-math/anim/junior-math.css',
    'src/subjects/junior-math-2/anim/junior-math2.css',
    'src/subjects/junior-math-3/anim/junior-math3.css',
    'src/subjects/junior-math-4/anim/junior-math4.css',
    'src/subjects/junior-math-5/anim/junior-math5.css',
    'src/subjects/junior-math-6/anim/junior-math6.css',
    'src/subjects/junior-biology-3/anim/junior-biology-3.css',
    'src/subjects/junior-biology-4/anim/junior-biology-4.css',
    'src/subjects/junior-physics-3/anim/junior-physics3.css',
    'src/subjects/junior-physics-4/anim/junior-physics4.css',
    'src/subjects/junior-physics-5/anim/junior-physics5.css',
    'src/subjects/junior-chemistry/anim/junior-chemistry.css',
    'src/subjects/junior-chemistry-2/anim/junior-chemistry2.css'
  ]

  it('main.ts 在公共浅色样式之后导入全部 33 个学期学科的 css', () => {
    const main = read('src/main.ts')
    const themeIndex = main.indexOf("import './theme-light.css'")
    expect(themeIndex).toBeGreaterThan(-1)
    for (const rel of subjectCss) {
      const expected = `import './${rel.replace(/^src\//, '')}'`
      expect(main, rel).toContain(expected)
      expect(main.indexOf(expected), rel).toBeGreaterThan(themeIndex)
      expect(fs.existsSync(path.join(root, rel)), rel).toBe(true)
      expect(read(rel).length, rel).toBeGreaterThan(100)
    }
  })

  it('公共样式只保留外壳、通用播放器与练习样式', () => {
    const css = read('src/theme-light.css')
    expect(css).toContain('.app-root.theme-light .sidebar')
    expect(css).toContain('.app-root.theme-light .player .picks button')
    expect(css).toContain('.app-root.theme-light .speed-control .speed-buttons button')
    expect(css).toContain('.app-root.theme-light .player.lesson-coach .tabs button')
    expect(css).toContain('.app-root.theme-light .player svg text')

    const subjectOnly = [
      '.player.bio-player',
      '.player.bio-coach',
      '.player.chem-coach',
      '.player.mole-coach',
      '.player.iron-coach',
      '.player.iron-ab',
      '.player.lab2',
      '.player.primary-coach',
      '.player.cylinder-net',
      '.player.newton-laws',
      '.player.cosdiff',
      '.player.core-coach',
      '.player .dirs button',
      '.mono-band',
      'valence-p3'
    ]
    for (const selector of subjectOnly) {
      expect(css, `公共样式中不应再包含 ${selector}`).not.toContain(selector)
    }
  })

  it('各学期学科专属选择器位于自己的 css 文件中', () => {
    const expectations: Array<[string, string[]]> = [
      ['src/subjects/math/anim/math.css', ['.player.core-coach', '.player.cosdiff', '.features button', '.mono-band', 'simplify-svg']],
      ['src/subjects/math-2/anim/math2.css', ['.m2-anim', '.m2-tabs button', '.m2-svg']],
      ['src/subjects/math-3/anim/math3.css', ['.player.m3-coach', '.m3-tabs button', '.m3-svg', '.app-root.theme-light .player.m3-coach', '.app-root.theme-light .m3-svg .axis']],
      ['src/subjects/math-4/anim/math4.css', ['.player.m4-coach', '.m4-tabs button', '.m4-svg', '.app-root.theme-light .player.m4-coach', '.app-root.theme-light .m4-svg .axis']],
      ['src/subjects/physics/anim/physics.css', ['.player.coach .crit-eq', '.player.coach .wedge-callout', '.player.newton-laws']],
      ['src/subjects/physics-2/anim/physics2.css', ['.p2-player', '.p2-tabs button', '.p2e-player', '.p2e-tabs button', '.app-root.theme-light .p2e-player', '.app-root.theme-light .p2e-player svg .p2e-bg']],
      ['src/subjects/physics-3/anim/physics3.css', ['.p3-player', '.p3-tabs button', '.p3-diagram-body', '.app-root.theme-light .p3-player', '.app-root.theme-light .p3-player svg .p3-bg']],
      ['src/subjects/physics-4/anim/physics4.css', ['.p4-player', '.p4-tabs button', '.p4-diagram-body', '.app-root.theme-light .p4-player', '.app-root.theme-light .p4-player svg .p4-bg']],
      ['src/subjects/chemistry/anim/chemistry.css', ['.player .eqbox', '.player.chem-coach', '.player.mole-coach', '.player.iron-coach', '.player.iron-ab', 'svg.beaker', '.player .grid tbody tr.valence-p3 th']],
      ['src/subjects/chemistry-2/anim/chemistry2.css', ['.player.lab2 .stage', '.player.lab2 .lab-panel', '.player.lab2 .progress i']],
      ['src/subjects/chemistry-3/anim/chemistry3.css', ['.player.chem3-lab', '.player.chem3-lab .stage', '.player.chem3-lab .c3-bg', '.app-root.theme-light .player.chem3-lab', '.app-root.theme-light .player.chem3-lab .c3-bg']],
      ['src/subjects/chemistry-4/anim/chemistry4.css', ['.player.chem4-lab', '.player.chem4-lab .stage', '.player.chem4-lab .c4-bg', '.app-root.theme-light .player.chem4-lab', '.app-root.theme-light .player.chem4-lab .c4-bg']],
      ['src/subjects/biology/anim/biology.css', ['.player.bio-player svg', '.player.bio-coach .lc-diagram-body']],
      ['src/subjects/biology-2/anim/biology2.css', ['.player.bio2-player svg', '.player.bio2-coach .lc-diagram-body']],
      ['src/subjects/biology-3/anim/biology3.css', ['.player.bio3-lab', '.player.bio3-lab .stage', '.player.bio3-lab .b3-bg', '.app-root.theme-light .player.bio3-lab', '.app-root.theme-light .player.bio3-coach .lc-diagram-body']],
      ['src/subjects/biology-4/anim/biology4.css', ['.player.bio4-lab', '.player.bio4-lab .stage', '.player.bio4-lab .b4-bg', '.app-root.theme-light .player.bio4-lab', '.app-root.theme-light .player.bio4-coach .lc-diagram-body']],
      ['src/subjects/primary-math/anim/primary-math.css', ['.player .dirs button', '.player .dirs button.on']],
      ['src/subjects/primary-math-2/anim/primary-math2.css', ['.player.primary-coach .lc-diagram-body', '.player.primary-coach .coach-figure', '.player.pm2-lab', '.player.cylinder-net .cn-text', '.player.cylinder-net .progress i', '.player.cylinder-surface .cys-text', '.player.cylinder-volume .cyv-text', '.player.cone-surface .cns-text', '.player.cone-volume .cnv-text', '.player.cylinder-cone-lab .lab-tabs button']],
      ['src/subjects/junior-biology/anim/junior-biology.css', ['.player.jb-player svg', '.player.jb-coach .lc-diagram-body']],
      ['src/subjects/junior-biology-2/anim/junior-biology-2.css', ['.player.jb2-player svg', '.player.jb2-coach .lc-diagram-body', '--jb2-bg: #f8fafc', '--jb2-bg: #0f172a']],
      ['src/subjects/junior-biology-3/anim/junior-biology-3.css', ['.player.jb3-player svg', '.player.jb3-coach .lc-diagram-body', '--jb3-bg: #f8fafc', '--jb3-bg: #0f172a']],
      ['src/subjects/junior-biology-4/anim/junior-biology-4.css', ['.player.jb4-player svg', '.player.jb4-coach .lc-diagram-body', '--jb4-bg: #f8fafc', '--jb4-bg: #0f172a']],
      ['src/subjects/junior-math/anim/junior-math.css', ['.player .step.active', '.player .picks button:disabled', '.player.junior-coach .lc-diagram-body', '.player.junior-coach .lc-progress', '.player.junior-coach .coach-figure', '.player.jm1-lab', '.jm1-lab svg.lab-svg']],
      ['src/subjects/junior-math-2/anim/junior-math2.css', ['.player .step.active', '.player .picks button:disabled', '.player.junior-coach .lc-diagram-body', '.player.junior-coach .lc-progress', '.player.junior-coach .coach-figure', '.player.jm2-lab', '.jm2-lab svg.lab-svg']],
      ['src/subjects/junior-math-3/anim/junior-math3.css', ['.player .step.active', '.player .picks button:disabled', '.player.junior-coach .lc-diagram-body', '.player.junior-coach .lc-progress', '.player.junior-coach .coach-figure', '.player.jm3-lab', '.jm3-lab svg.lab-svg', '.app-root.theme-light .player.jm3-lab', '.app-root.theme-light .player.junior-coach .coach-figure', '--j3-bg: #ffffff']],
      ['src/subjects/junior-math-4/anim/junior-math4.css', ['.player .step.active', '.player .picks button:disabled', '.player.junior-coach .lc-diagram-body', '.player.junior-coach .lc-progress', '.player.junior-coach .coach-figure', '.player.jm4-lab', '.jm4-lab svg.lab-svg', '.app-root.theme-light .player.jm4-lab', '.app-root.theme-light .player.junior-coach .coach-figure', '--j4-bg: #ffffff']],
      ['src/subjects/junior-math-5/anim/junior-math5.css', ['.player .step.active', '.player .picks button:disabled', '.player.junior-coach .lc-diagram-body', '.player.junior-coach .lc-progress', '.player.junior-coach .coach-figure', '.player.jm5-lab', '.jm5-lab svg.lab-svg', '.app-root.theme-light .player.jm5-lab', '.app-root.theme-light .player.junior-coach .coach-figure', '--j5-bg: #ffffff']],
      ['src/subjects/junior-math-6/anim/junior-math6.css', ['.player .step.active', '.player .picks button:disabled', '.player.junior-coach .lc-diagram-body', '.player.junior-coach .lc-progress', '.player.junior-coach .coach-figure', '.player.jm6-lab', '.jm6-lab svg.lab-svg', '.app-root.theme-light .player.jm6-lab', '.app-root.theme-light .player.junior-coach .coach-figure', '--j6-bg: #ffffff']],
      ['src/subjects/junior-physics-3/anim/junior-physics3.css', ['.player.p8-lab', '.p8-topic-coach .topic-diagram', '.p8-lab .lab-bg', '.app-root.theme-light .player.p8-lab', '--p8-bg: #ffffff', '.app-root.theme-light .player.p8-coach .lc-diagram-body']],
      ['src/subjects/junior-physics-4/anim/junior-physics4.css', ['.player.p8b-lab', '.p8b-topic-coach .topic-diagram', '.p8b-lab .lab-bg', '.app-root.theme-light .player.p8b-lab', '--p8b-bg: #ffffff', '.app-root.theme-light .player.p8b-coach .lc-diagram-body']],
      ['src/subjects/junior-physics-5/anim/junior-physics5.css', ['.player.p9-lab', '.p9-topic-coach .p9-topic-figure', '.p9-lab .lab-bg', '.app-root.theme-light .player.p9-lab', '--p9-bg: #ffffff', '.app-root.theme-light .player.p9-coach .lc-diagram-body']],
      ['src/subjects/junior-chemistry/anim/junior-chemistry.css', ['.player.jc9-lab svg.lab-svg', '.player.jc9-coach .lc-diagram-body', '.player.jc9-coach .coach-figure', '--jc9-bg: #f8fafc', '--jc9-bg: #0f172a']],
      ['src/subjects/junior-chemistry-2/anim/junior-chemistry2.css', ['.player.jc9d-lab svg.lab-svg', '.player.jc9d-coach .lc-diagram-body', '.player.jc9d-coach .coach-figure', '--jc9d-bg: #f8fafc', '--jc9d-bg: #0f172a']]
    ]
    for (const [rel, selectors] of expectations) {
      const css = read(rel)
      for (const selector of selectors) {
        expect(css, `${rel} 应包含 ${selector}`).toContain(selector)
      }
    }
  })
})
