import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  SUBJECT_UNIT_KEYS,
  fetchSubjectManifest,
  importSubjectsFromManifest,
  loadAllSubjects,
  loadProductionSubjects,
  selectSubjectManifest
} from '../../src/core/subjectLoader'
import type { Subject } from '../../src/core/types'
import type { SubjectManifest } from '../../src/core/updateManifest'

function unit(url: string) {
  return { url, size: 10, gzipSize: 5 }
}

function manifest(version: string, suffix = 'a'): SubjectManifest {
  const units: SubjectManifest['units'] = {}
  for (const key of SUBJECT_UNIT_KEYS) units[key] = unit(`assets/${key.replace('/', '-')}-${suffix}.js`)
  return { version, units }
}

function fakeSubject(key: string): Subject {
  return {
    id: key,
    name: key,
    short: key,
    icon: 'x',
    color: '#000',
    description: '',
    chapters: []
  }
}

describe('subjectLoader', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('selectSubjectManifest 优先同版本远端，其次同版本本机缓存，再退回可用清单', () => {
    const remoteNew = manifest('v2')
    const savedOld = manifest('v1')
    const savedSame = manifest('v2', 'saved')
    expect(selectSubjectManifest(remoteNew, savedOld, 'v2')).toBe(remoteNew)
    expect(selectSubjectManifest(manifest('v3'), savedSame, 'v2')).toBe(savedSame)
    expect(selectSubjectManifest(remoteNew, null, 'v1')).toBe(remoteNew)
    expect(selectSubjectManifest(null, savedOld, 'v1')).toBe(savedOld)
    expect(selectSubjectManifest(null, null, 'v1')).toBeNull()
  })

  it('importSubjectsFromManifest 按固定顺序导入 33 个模块', async () => {
    const m = manifest('v2')
    const called: string[] = []
    const list = await importSubjectsFromManifest(m, async (key, url) => {
      called.push(`${key}:${url}`)
      return { default: fakeSubject(key) }
    })
    expect(list.map((s) => s.id)).toEqual([...SUBJECT_UNIT_KEYS])
    expect(called).toHaveLength(33)
    expect(called[0]).toBe(`g1s1/math:${m.units['g1s1/math'].url}`)
    expect(called[4]).toBe(`g1s2/math:${m.units['g1s2/math'].url}`)
    expect(called[5]).toBe(`g1s2/physics:${m.units['g1s2/physics'].url}`)
    expect(called[6]).toBe(`g1s2/chemistry:${m.units['g1s2/chemistry'].url}`)
    expect(called[7]).toBe(`g1s2/biology:${m.units['g1s2/biology'].url}`)
    expect(called[8]).toBe(`g2s1/math:${m.units['g2s1/math'].url}`)
    expect(called[9]).toBe(`g2s1/physics:${m.units['g2s1/physics'].url}`)
    expect(called[10]).toBe(`g2s1/chemistry:${m.units['g2s1/chemistry'].url}`)
    expect(called[11]).toBe(`g2s1/biology:${m.units['g2s1/biology'].url}`)
    expect(called[12]).toBe(`g2s2/math:${m.units['g2s2/math'].url}`)
    expect(called[13]).toBe(`g2s2/physics:${m.units['g2s2/physics'].url}`)
    expect(called[14]).toBe(`g2s2/chemistry:${m.units['g2s2/chemistry'].url}`)
    expect(called[15]).toBe(`g2s2/biology:${m.units['g2s2/biology'].url}`)
    expect(called[16]).toBe(`g6s1/math:${m.units['g6s1/math'].url}`)
    expect(called[19]).toBe(`g7s1/biology:${m.units['g7s1/biology'].url}`)
    expect(called[20]).toBe(`g7s2/math:${m.units['g7s2/math'].url}`)
    expect(called[21]).toBe(`g7s2/biology:${m.units['g7s2/biology'].url}`)
    expect(called[22]).toBe(`g8s1/math:${m.units['g8s1/math'].url}`)
    expect(called[23]).toBe(`g8s1/physics:${m.units['g8s1/physics'].url}`)
    expect(called[24]).toBe(`g8s1/biology:${m.units['g8s1/biology'].url}`)
    expect(called[25]).toBe(`g8s2/math:${m.units['g8s2/math'].url}`)
    expect(called[26]).toBe(`g8s2/physics:${m.units['g8s2/physics'].url}`)
    expect(called[27]).toBe(`g8s2/biology:${m.units['g8s2/biology'].url}`)
    expect(called[28]).toBe(`g9s1/math:${m.units['g9s1/math'].url}`)
    expect(called[29]).toBe(`g9s2/math:${m.units['g9s2/math'].url}`)
    expect(called[30]).toBe(`g9s1/physics:${m.units['g9s1/physics'].url}`)
    expect(called[31]).toBe(`g9s1/chemistry:${m.units['g9s1/chemistry'].url}`)
    expect(called[32]).toBe(`g9s2/chemistry:${m.units['g9s2/chemistry'].url}`)
  })

  it('importSubjectsFromManifest 默认导入器按清单 URL 动态导入模块', async () => {
    const dataUrl = `data:text/javascript,${encodeURIComponent(
      `export default ${JSON.stringify(fakeSubject('dynamic'))}`
    )}`
    const m = manifest('v2')
    for (const key of SUBJECT_UNIT_KEYS) m.units[key] = unit(dataUrl)
    const list = await importSubjectsFromManifest(m)
    expect(list).toHaveLength(33)
    expect(list[0].id).toBe('dynamic')
  })

  it('importSubjectsFromManifest 缺少条目或默认导出时抛错', async () => {
    const missing = manifest('v2')
    delete missing.units['g1s1/math']
    await expect(importSubjectsFromManifest(missing, async () => ({ default: fakeSubject('x') }))).rejects.toThrow(
      '缺少学科模块：g1s1/math'
    )
    await expect(importSubjectsFromManifest(manifest('v2'), async () => ({}))).rejects.toThrow(
      '学科模块格式错误：g1s1/math'
    )
  })

  it('fetchSubjectManifest 解析合法响应，非法/失败时返回 null', async () => {
    const m = manifest('v2')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => m })
    vi.stubGlobal('fetch', fetchMock)
    expect(await fetchSubjectManifest()).toEqual(m)
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('subjects.json'),
      expect.objectContaining({ cache: 'no-store' })
    )

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))
    expect(await fetchSubjectManifest()).toBeNull()

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ bad: 1 }) }))
    expect(await fetchSubjectManifest()).toBeNull()

    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    expect(await fetchSubjectManifest()).toBeNull()
  })

  it('loadProductionSubjects 远端版本匹配时保存清单并导入', async () => {
    const remote = manifest('v2', 'remote')
    const save = vi.fn()
    const importer = vi.fn(async (key: string) => ({ default: fakeSubject(key) }))
    const list = await loadProductionSubjects({
      fetchRemote: async () => remote,
      loadSaved: () => null,
      save,
      importer,
      version: 'v2'
    })
    expect(save).toHaveBeenCalledWith(remote)
    expect(importer).toHaveBeenCalledTimes(33)
    expect(list).toHaveLength(33)
  })

  it('loadProductionSubjects 远端版本不同且本机缓存匹配时使用本机缓存', async () => {
    const saved = manifest('v1', 'saved')
    const save = vi.fn()
    const importer = vi.fn(async (key: string, url: string) => ({
      default: { ...fakeSubject(key), description: url }
    }))
    const list = await loadProductionSubjects({
      fetchRemote: async () => manifest('v2', 'remote'),
      loadSaved: () => saved,
      save,
      importer,
      version: 'v1'
    })
    expect(save).not.toHaveBeenCalled()
    expect(list[0].description).toBe(saved.units['g1s1/math'].url)
  })

  it('loadAllSubjects 加载失败时抛错并允许重试', async () => {
    await expect(loadAllSubjects(async () => Promise.reject(new Error('boom')))).rejects.toThrow('boom')
    await expect(loadAllSubjects(async () => [])).resolves.toBeUndefined()
  })

  it('loadProductionSubjects 无可用清单时抛出错误', async () => {
    await expect(
      loadProductionSubjects({
        fetchRemote: async () => null,
        loadSaved: () => null,
        save: vi.fn(),
        importer: async () => ({ default: fakeSubject('x') }),
        version: 'v2'
      })
    ).rejects.toThrow('无法加载学科清单')
  })
})
