/** 初中物理九年级全一册通用例题精讲：数据类型、SVG 工具与面板构造器 */
export interface CoachOption {
  key: string
  text: string
}

export interface CoachPanelData {
  title: string
  quizTitle: string
  options: CoachOption[]
  answer: string
  multiple?: boolean
  wrongTip?: string
  rightTip?: string
  answerText: string
  analysis: string
  steps: string[]
  method: string
  formula?: string
  diagram: string
  diagramLabel?: string
}

export interface CoachTab {
  key: string
  label: string
  panel: CoachPanelData
}

const DEFS = `<defs>
  <marker id="p9-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa"/></marker>
  <marker id="p9-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24"/></marker>
  <marker id="p9-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399"/></marker>
  <marker id="p9-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171"/></marker>
  <marker id="p9-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker>
</defs>`

export function svg(inner: string, height = 230): string {
  return `<svg viewBox="0 0 640 ${height}" role="img">${DEFS}${inner}</svg>`
}

export const BG = '<rect class="lc-bg" x="0" y="0" width="640" height="230" rx="12"/>'

function diagram(hint: string, index: number): string {
  const i = ((index % 10) + 10) % 10
  let body = ''
  if (i === 0) {
    body = `<circle cx="150" cy="110" r="30" class="lc-amber" opacity="0.8"/><circle cx="210" cy="90" r="22" class="lc-blue" opacity="0.7"/><circle cx="260" cy="126" r="26" class="lc-green" opacity="0.7"/><path d="M110,170 H530" class="lc-axis" stroke-width="3"/><text x="320" y="62" text-anchor="middle" font-size="13" class="lc-blue">分子无规则运动 · 内能与热量</text>`
  } else if (i === 1) {
    body = `<rect x="120" y="58" width="150" height="110" rx="12" class="lc-panel" stroke-width="3"/><rect x="360" y="58" width="150" height="110" rx="12" class="lc-panel" stroke-width="3"/><path d="M270,112 H360" class="lc-blue" stroke-width="4" marker-end="url(#p9-blue)"/><text x="195" y="118" text-anchor="middle" font-size="13" class="lc-amber">燃料化学能</text><text x="435" y="118" text-anchor="middle" font-size="13" class="lc-green">机械能</text>`
  } else if (i === 2) {
    body = `<rect x="100" y="70" width="120" height="90" rx="10" class="lc-panel" stroke-width="2"/><rect x="380" y="70" width="120" height="90" rx="10" class="lc-panel" stroke-width="2"/><path d="M220,100 H380 M220,130 H380" class="lc-blue" stroke-width="3"/><circle cx="300" cy="115" r="22" class="lc-panel" stroke-width="2"/><text x="300" y="120" text-anchor="middle" font-size="12" class="lc-amber">L</text><text x="300" y="40" text-anchor="middle" font-size="13" class="lc-blue">电路与电流规律</text>`
  } else if (i === 3) {
    body = `<rect x="100" y="60" width="140" height="110" rx="10" class="lc-panel" stroke-width="2"/><rect x="400" y="60" width="140" height="110" rx="10" class="lc-panel" stroke-width="2"/><path d="M240,115 H400" class="lc-axis" stroke-width="3"/><text x="170" y="122" text-anchor="middle" font-size="14" class="lc-amber">电压 U</text><text x="470" y="122" text-anchor="middle" font-size="14" class="lc-green">电阻 R</text><text x="320" y="40" text-anchor="middle" font-size="13" class="lc-blue">电压与电阻</text>`
  } else if (i === 4) {
    body = `<path d="M80,180 H560 M80,180 V60" class="lc-axis" stroke-width="3"/><path d="M80,180 L520,68" class="lc-blue" stroke-width="4"/><text x="320" y="48" text-anchor="middle" font-size="13" class="lc-blue">I-U 图像与欧姆定律 I = U/R</text>`
  } else if (i === 5) {
    body = `<path d="M80,180 H560 M80,180 V56" class="lc-axis" stroke-width="3"/><path d="M80,180 Q300,40 560,150" class="lc-amber" stroke-width="4" fill="none"/><text x="320" y="48" text-anchor="middle" font-size="13" class="lc-amber">电功率 P = UI 与焦耳定律 Q = I²Rt</text>`
  } else if (i === 6) {
    body = `<rect x="120" y="60" width="400" height="120" rx="12" class="lc-panel" stroke-width="2"/><path d="M160,120 H480" class="lc-axis" stroke-width="3"/><circle cx="220" cy="120" r="18" class="lc-amber"/><circle cx="340" cy="120" r="18" class="lc-blue"/><path d="M400,86 L430,120 L400,154 Z" class="lc-red"/><text x="320" y="42" text-anchor="middle" font-size="13" class="lc-blue">家庭电路与安全用电</text>`
  } else if (i === 7) {
    body = `<path d="M100,120 H540" class="lc-axis" stroke-width="3"/><path d="M180,78 V162 M260,78 V162 M420,78 V162 M500,78 V162" class="lc-blue" stroke-width="5"/><text x="220" y="60" text-anchor="middle" font-size="13" class="lc-red">N</text><text x="460" y="60" text-anchor="middle" font-size="13" class="lc-blue">S</text><text x="320" y="204" text-anchor="middle" font-size="13" class="lc-blue">电与磁的相互作用</text>`
  } else if (i === 8) {
    body = `<path d="M80,150 Q180,60 280,150 T480,150 T580,150" fill="none" class="lc-blue" stroke-width="4"/><path d="M80,115 Q180,25 280,115 T480,115 T580,115" fill="none" class="lc-amber" stroke-width="3" opacity="0.8"/><text x="320" y="206" text-anchor="middle" font-size="13" class="lc-amber">电磁波与信息传递</text>`
  } else {
    body = `<circle cx="190" cy="120" r="38" class="lc-amber" opacity="0.85"/><g stroke-linecap="round"><path d="M190,62 V178 M132,120 H248 M150,80 L230,160 M230,80 L150,160" class="lc-amber" stroke-width="3" opacity="0.7"/></g><path d="M300,160 H560" class="lc-axis" stroke-width="3"/><rect x="360" y="80" width="46" height="80" rx="8" class="lc-green" opacity="0.8"/><rect x="440" y="60" width="46" height="100" rx="8" class="lc-blue" opacity="0.8"/><text x="320" y="42" text-anchor="middle" font-size="13" class="lc-green">能源与可持续发展</text>`
  }
  return svg(`${BG}${body}<text x="320" y="220" text-anchor="middle" font-size="11" class="lc-muted">${hint}</text>`)
}

export interface PanelSpec {
  quiz: string
  options: [string, string, string, string]
  answer: string
  multiple?: boolean
  analysis: string
  method: string
  formula?: string
  tip?: string
  label?: string
  title?: string
}

const CHAPTER_LABELS = [
  '内能 · 分子热运动 · 比热容',
  '内能的利用 · 热机 · 能量守恒',
  '电流和电路 · 串联并联 · 电流规律',
  '电压 电阻 · 变阻器',
  '欧姆定律 · 电阻测量 · 串并联应用',
  '电功率 · 焦耳定律',
  '生活用电 · 家庭电路 · 安全用电',
  '电与磁 · 电磁铁 · 电动机 · 磁生电',
  '信息的传递 · 电磁波',
  '能源与可持续发展 · 核能 · 太阳能'
]

export function mkTabs(
  lessonId: string,
  chapter: number,
  specs: Array<PanelSpec & { tab: string }>
): CoachTab[] {
  return specs.map((s, i) => {
    const opts: CoachOption[] = s.options.map((text, j) => ({ key: 'ABCD'[j], text }))
    const right = opts.find((o) => s.answer.includes(o.key))?.text ?? ''
    const parts = s.analysis
      .split(/[。；]/)
      .map((x) => x.trim())
      .filter(Boolean)
    const steps =
      parts.length >= 4
        ? parts.slice(0, 4).map((x, j) => `${'①②③④'[j]}${x}。`)
        : [...parts.map((x, j) => `${'①②③④'[j]}${x}。`), '④带回选项逐一核对，排除单位或条件不符的干扰项。'].slice(0, 4)
    while (steps.length < 4) steps.push(`${'①②③④'[steps.length]}结合题意检查结果与单位是否合理。`)
    return {
      key: `${lessonId}-t${i + 1}`,
      label: s.tab,
      panel: {
        title: s.title ?? `例 ${i + 1}（${s.label ?? '核心题型'}）`,
        quizTitle: s.quiz,
        options: opts,
        answer: s.answer,
        ...(s.multiple ? { multiple: true } : {}),
        wrongTip: s.tip ?? '先明确物理规律与公式，再统一单位代入；注意题目问的是“正确”还是“错误”。',
        rightTip: `正确答案 ${s.answer}：${right}`,
        answerText: `${s.answer}（${right}）`,
        analysis: s.analysis,
        steps,
        method: s.method,
        ...(s.formula ? { formula: s.formula } : {}),
        diagramLabel: s.label ?? CHAPTER_LABELS[chapter % 10],
        diagram: diagram(CHAPTER_LABELS[chapter % 10], chapter)
      }
    }
  })
}
