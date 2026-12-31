import type { Subject } from './types'
import { APP_VERSION } from './version'
import { registerSubjects } from './registry'
import {
  loadSavedSubjectManifest,
  parseSubjectManifest,
  saveSubjectManifest,
  type SubjectManifest
} from './updateManifest'

/** 33 个“年级/学期 + 学科”数据模块的固定加载顺序（与 vite.config.ts SUBJECT_UNITS 对应） */
export const SUBJECT_UNIT_KEYS = [
  'g1s1/math',
  'g1s1/physics',
  'g1s1/chemistry',
  'g1s1/biology',
  'g1s2/math',
  'g1s2/physics',
  'g1s2/chemistry',
  'g1s2/biology',
  'g2s1/math',
  'g2s1/physics',
  'g2s1/chemistry',
  'g2s1/biology',
  'g2s2/math',
  'g2s2/physics',
  'g2s2/chemistry',
  'g2s2/biology',
  'g6s1/math',
  'g6s2/math',
  'g7s1/math',
  'g7s1/biology',
  'g7s2/math',
  'g7s2/biology',
  'g8s1/math',
  'g8s1/physics',
  'g8s1/biology',
  'g8s2/math',
  'g8s2/physics',
  'g8s2/biology',
  'g9s1/math',
  'g9s2/math',
  'g9s1/physics',
  'g9s1/chemistry',
  'g9s2/chemistry'
] as const

const SUBJECT_MANIFEST_TIMEOUT_MS = 6000

/**
 * 选择与当前页面版本匹配的学科清单：优先远端，其次本机缓存；
 * 版本不一致时优先本机缓存（旧页面配合旧 SW 缓存），没有缓存则退回远端。
 */
export function selectSubjectManifest(
  remote: SubjectManifest | null,
  saved: SubjectManifest | null,
  version: string
): SubjectManifest | null {
  if (remote && remote.version === version) return remote
  if (saved && saved.version === version) return saved
  return remote ?? saved
}

export async function fetchSubjectManifest(): Promise<SubjectManifest | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), SUBJECT_MANIFEST_TIMEOUT_MS)
  try {
    const res = await fetch(new URL('subjects.json', document.baseURI).href, {
      cache: 'no-store',
      signal: controller.signal
    })
    if (!res.ok) return null
    return parseSubjectManifest(await res.json())
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

type SubjectModule = { default?: Subject }

/** 按清单中的 URL 动态导入各学科数据模块 */
export async function importSubjectsFromManifest(
  manifest: SubjectManifest,
  importer: (key: string, url: string) => Promise<SubjectModule> = (_key, url) =>
    import(/* @vite-ignore */ new URL(url, document.baseURI).href) as Promise<SubjectModule>
): Promise<Subject[]> {
  return Promise.all(
    SUBJECT_UNIT_KEYS.map(async (key) => {
      const unit = manifest.units[key]
      if (!unit) throw new Error(`缺少学科模块：${key}`)
      const mod = await importer(key, unit.url)
      const subject = mod.default
      if (!subject) throw new Error(`学科模块格式错误：${key}`)
      return subject
    })
  )
}

export interface ProductionLoaderDeps {
  fetchRemote?: () => Promise<SubjectManifest | null>
  loadSaved?: () => SubjectManifest | null
  save?: (manifest: SubjectManifest) => void
  importer?: (key: string, url: string) => Promise<SubjectModule>
  version?: string
}

/** 生产环境加载：读取 subjects.json 清单，按其中 URL 动态导入各学科数据模块 */
export async function loadProductionSubjects(deps: ProductionLoaderDeps = {}): Promise<Subject[]> {
  const fetchRemote = deps.fetchRemote ?? fetchSubjectManifest
  const loadSaved = deps.loadSaved ?? loadSavedSubjectManifest
  const save = deps.save ?? saveSubjectManifest
  const version = deps.version ?? APP_VERSION
  const remote = await fetchRemote()
  const saved = loadSaved()
  const manifest = selectSubjectManifest(remote, saved, version)
  if (!manifest) throw new Error('无法加载学科清单')
  if (remote && remote.version === version) save(remote)
  return importSubjectsFromManifest(manifest, deps.importer)
}

/** 开发/测试环境直接从源码导入，避免依赖构建产物 subjects.json */
async function loadDevSubjects(): Promise<Subject[]> {
  const [math, math2, math3, math4, physics, physics2, physics3, physics4, chemistry, chemistry2, chemistry3, chemistry4, biology, biology2, biology3, biology4, primaryMath, primaryMath2, juniorMath, juniorBiology, juniorMath2, juniorBiology2, juniorMath3, juniorPhysics3, juniorBiology3, juniorMath4, juniorPhysics4, juniorBiology4, juniorMath5, juniorMath6, juniorPhysics5, juniorChemistry, juniorChemistry2] =
    await Promise.all([
      import('../subjects/math'),
      import('../subjects/math-2'),
      import('../subjects/math-3'),
      import('../subjects/math-4'),
      import('../subjects/physics'),
      import('../subjects/physics-2'),
      import('../subjects/physics-3'),
      import('../subjects/physics-4'),
      import('../subjects/chemistry'),
      import('../subjects/chemistry-2'),
      import('../subjects/chemistry-3'),
      import('../subjects/chemistry-4'),
      import('../subjects/biology'),
      import('../subjects/biology-2'),
      import('../subjects/biology-3'),
      import('../subjects/biology-4'),
      import('../subjects/primary-math'),
      import('../subjects/primary-math-2'),
      import('../subjects/junior-math'),
      import('../subjects/junior-biology'),
      import('../subjects/junior-math-2'),
      import('../subjects/junior-biology-2'),
      import('../subjects/junior-math-3'),
      import('../subjects/junior-physics-3'),
      import('../subjects/junior-biology-3'),
      import('../subjects/junior-math-4'),
      import('../subjects/junior-physics-4'),
      import('../subjects/junior-biology-4'),
      import('../subjects/junior-math-5'),
      import('../subjects/junior-math-6'),
      import('../subjects/junior-physics-5'),
      import('../subjects/junior-chemistry'),
      import('../subjects/junior-chemistry-2')
    ])
  return [
    math.math,
    physics.physics,
    chemistry.chemistry,
    biology.biology,
    math2.math2,
    physics2.physics2,
    chemistry2.chemistry2,
    biology2.biology2,
    math3.math3,
    math4.math4,
    physics3.physics3,
    physics4.physics4,
    chemistry3.chemistry3,
    chemistry4.chemistry4,
    biology3.biology3,
    biology4.biology4,
    primaryMath.primaryMath,
    primaryMath2.primaryMath2,
    juniorMath.juniorMath,
    juniorBiology.juniorBiology,
    juniorMath2.juniorMath2,
    juniorBiology2.juniorBiology2,
    juniorMath3.juniorMath3,
    juniorPhysics3.juniorPhysics3,
    juniorBiology3.juniorBiology3,
    juniorMath4.juniorMath4,
    juniorPhysics4.juniorPhysics4,
    juniorBiology4.juniorBiology4,
    juniorMath5.juniorMath5,
    juniorMath6.juniorMath6,
    juniorPhysics5.juniorPhysics5,
    juniorChemistry.juniorChemistry,
    juniorChemistry2.juniorChemistry2
  ]
}

let loadingPromise: Promise<void> | null = null

/** 加载并注册全部学科数据；重复调用复用同一个加载过程 */
export function loadAllSubjects(
  loader: () => Promise<Subject[]> = () => (import.meta.env.PROD ? loadProductionSubjects() : loadDevSubjects())
): Promise<void> {
  if (!loadingPromise) {
    loadingPromise = loader()
      .then((list) => registerSubjects(list))
      .catch((err) => {
        loadingPromise = null
        throw err
      })
  }
  return loadingPromise
}
