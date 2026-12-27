<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import CoachPanel from './CoachPanel.vue'

const props = defineProps<{ initialTab?: string; only?: string[] }>()

const defs = `<defs>
  <marker id="p2a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa"/></marker>
  <marker id="p2a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24"/></marker>
  <marker id="p2a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399"/></marker>
  <marker id="p2a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171"/></marker>
  <marker id="p2a-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fb923c"/></marker>
  <marker id="p2a-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker>
  <marker id="p2a-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker>
</defs>`
const wrap = (inner: string) => `<svg viewBox="0 0 640 220" role="img">${defs}${inner}</svg>`

interface OptionItem {
  key: string
  text: string
}
interface PanelData {
  title: string
  quizTitle: string
  options: OptionItem[]
  answer: string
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
interface TabItem {
  key: string
  label: string
  panel: PanelData
}

const tabs: TabItem[] = [
  {
    key: 'kepler',
    label: '例 1 · 开普勒第三定律',
    panel: {
      title: '例 1（基础常考）',
      quizTitle: '两颗行星绕太阳做椭圆运动，轨道半长轴之比为 1 : 4，则它们的公转周期之比为（　）',
      options: [
        { key: 'A', text: '1 : 2' },
        { key: 'B', text: '1 : 4' },
        { key: 'C', text: '1 : 8' },
        { key: 'D', text: '1 : 16' }
      ],
      answer: 'C',
      wrongTip: 'a³/T² = k，所以 T 与 a 的 3/2 次方成正比。',
      rightTip: 'T ∝ a^(3/2)，4^(3/2) = 8。',
      answerText: 'C',
      analysis: '由开普勒第三定律 a³/T² = k 得 T ∝ a^(3/2)，T₁ : T₂ = 1^(3/2) : 4^(3/2) = 1 : 8，C 正确。',
      steps: [
        '① 两颗行星都绕太阳运动，中心天体相同，k 相同。',
        '② 由 a³/T² = k 得 T² ∝ a³，T ∝ a^(3/2)。',
        '③ T₁ : T₂ = a₁^(3/2) : a₂^(3/2) = 1 : 4^(3/2)。',
        '④ 4^(3/2) = (√4)³ = 2³ = 8，所以 T₁ : T₂ = 1 : 8。',
        '⑤ 注意 a 是椭圆轨道的半长轴，不是近日点或远日点距离。'
      ],
      method: '开普勒第三定律比例法：同一中心天体 a³/T² = k，T ∝ a^(3/2)；不同中心天体需用 k = GM/(4π²) 比较。',
      formula: 'a³/T² = k = GM/(4π²)（k 只与中心天体有关）',
      diagramLabel: '开普勒第一、第二定律',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <ellipse cx="300" cy="110" rx="180" ry="78" fill="none" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="138" cy="110" r="16" class="p2-amber"/>
        <text x="126" y="150" class="p2-amber" font-size="12">太阳（焦点）</text>
        <circle cx="480" cy="110" r="8" class="p2-ball"/>
        <text x="486" y="102" class="p2-blue" font-size="12">远日点（v 小）</text>
        <circle cx="120" cy="110" r="8" class="p2-ball"/>
        <text x="100" y="82" class="p2-blue" font-size="12">近日点（v 大）</text>
        <line x1="120" y1="110" x2="480" y2="110" class="p2-axis p2-dash"/>
        <text x="290" y="102" class="p2-muted" font-size="12">2a = 长轴</text>
        <text x="350" y="196" class="p2-text" font-size="12">相等时间扫过相等面积 → 近日点速率最大</text>
      `)
    }
  },
  {
    key: 'law',
    label: '例 2 · 黄金代换与重力加速度',
    panel: {
      title: '例 2（高考常考）',
      quizTitle: '已知地球半径为 R，表面重力加速度为 g，忽略地球自转，则距地面高度为 R 处的重力加速度为（　）',
      options: [
        { key: 'A', text: 'g/2' },
        { key: 'B', text: 'g/4' },
        { key: 'C', text: 'g/8' },
        { key: 'D', text: 'g/16' }
      ],
      answer: 'B',
      wrongTip: '距地面高度 R 处，到地心距离是 2R，不是 R。',
      rightTip: 'GM = gR²，g′ = GM/(2R)² = g/4。',
      answerText: 'B',
      analysis: '由 GM = gR²，高度 R 处 g′ = GM/(R + R)² = gR²/(4R²) = g/4，B 正确。',
      steps: [
        '① 地面处忽略自转：mg = GMm/R²，得 GM = gR²（黄金代换）。',
        '② 距地面高度 R 处，到地心距离 r = R + R = 2R。',
        '③ 该处重力加速度 g′ = GM/(2R)² = gR²/(4R²) = g/4。',
        '④ 也可写成 g′ = GM/r²，r 越大 g′ 越小，与 r² 成反比。',
        '⑤ 常见错误：把高度 R 直接代入 g′ = GM/R² 得到 g，忽略了“距地面高度”要加地球半径。'
      ],
      method: '黄金代换 GM = gR² 把未知的 GM 换成已知的 g、R；求高空重力加速度时先求到地心距离 r = R + h，再用 g′ = GM/r²。',
      formula: 'GM = gR²，g′ = GM/(R + h)²',
      diagramLabel: '地球与高空重力加速度',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="260" cy="110" r="70" class="p2-fill-blue"/>
        <circle cx="260" cy="110" r="5" class="p2-dot"/>
        <text x="238" y="126" class="p2-text" font-size="12">O</text>
        <line x1="260" y1="110" x2="330" y2="110" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="282" y="102" class="p2-amber" font-size="12">R</text>
        <circle cx="400" cy="110" r="7" class="p2-dot"/>
        <line x1="260" y1="110" x2="400" y2="110" class="p2-axis p2-dash"/>
        <text x="320" y="132" class="p2-muted" font-size="12">r = 2R</text>
        <line x1="400" y1="110" x2="400" y2="160" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="408" y="152" class="p2-green" font-size="12">g′ = g/4</text>
        <text x="456" y="88" class="p2-text" font-size="13">地面：GM = gR²</text>
        <text x="456" y="114" class="p2-text" font-size="13">高空：g′ = GM/(2R)²</text>
        <text x="456" y="140" class="p2-green" font-size="13">g′ = g/4</text>
      `)
    }
  },
  {
    key: 'weigh',
    label: '例 3 · 黄金代换比质量',
    panel: {
      title: '例 3（模拟题改编）',
      quizTitle: '某行星的半径是地球半径的 2 倍，表面重力加速度是地球表面重力加速度的 1/2，忽略自转，则该行星质量与地球质量之比为（　）',
      options: [
        { key: 'A', text: '1 : 2' },
        { key: 'B', text: '1 : 1' },
        { key: 'C', text: '2 : 1' },
        { key: 'D', text: '4 : 1' }
      ],
      answer: 'C',
      wrongTip: '由 GM = gR² 得 M = gR²/G，质量与 g、R² 都有关。',
      rightTip: 'M星/M地 = (g星/g地)(R星/R地)² = (1/2)×4 = 2。',
      answerText: 'C',
      analysis: '由 GM = gR² 得 M ∝ gR²，M星/M地 = (g星/g地)·(R星/R地)² = (1/2)×2² = 2，即 2 : 1，C 正确。',
      steps: [
        '① 忽略自转，表面物体重力等于万有引力：mg = GMm/R²。',
        '② 解得 M = gR²/G，即 M ∝ gR²。',
        '③ 代入比值：g星/g地 = 1/2，R星/R地 = 2。',
        '④ M星/M地 = (1/2)×2² = 2，即 2 : 1，选 C。',
        '⑤ 若用密度 ρ = M/V，还可得 ρ ∝ g/R，密度比为 (1/2)/2 = 1/4。'
      ],
      method: '黄金代换的比值应用：M = gR²/G，M ∝ gR²；ρ = 3g/(4πGR)，ρ ∝ g/R。',
      formula: 'M = gR²/G，M ∝ gR²；ρ ∝ g/R',
      diagramLabel: '行星与地球表面重力比较',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="170" cy="110" r="56" class="p2-fill-blue"/>
        <text x="140" y="114" class="p2-text" font-size="12">地球</text>
        <circle cx="450" cy="110" r="96" class="p2-fill-blue"/>
        <text x="424" y="114" class="p2-text" font-size="12">行星</text>
        <text x="112" y="196" class="p2-muted" font-size="12">半径 R，重力 g</text>
        <text x="370" y="214" class="p2-muted" font-size="12">半径 2R，重力 g/2</text>
        <text x="270" y="72" class="p2-amber" font-size="13">M星 / M地 = (1/2)×2² = 2</text>
        <text x="270" y="96" class="p2-text" font-size="12">M = gR²/G</text>
      `)
    }
  },
  {
    key: 'mass',
    label: '例 4 · 天体质量与密度',
    panel: {
      title: '例 4（高考常考）',
      quizTitle: '一颗卫星贴近某行星表面做匀速圆周运动，周期为 T，引力常量为 G，则该行星的平均密度为（　）',
      options: [
        { key: 'A', text: '3π/(GT²)' },
        { key: 'B', text: '3π/(2GT²)' },
        { key: 'C', text: '6π/(GT²)' },
        { key: 'D', text: 'GT²/(3π)' }
      ],
      answer: 'A',
      wrongTip: '近地卫星 r ≈ R，先求 M，再用 V = (4/3)πR³ 求密度。',
      rightTip: 'M = 4π²R³/(GT²)，ρ = M/V = 3π/(GT²)。',
      answerText: 'A',
      analysis: '近地卫星 r ≈ R，M = 4π²R³/(GT²)，V = (4/3)πR³，ρ = M/V = 3π/(GT²)，A 正确。',
      steps: [
        '① 万有引力提供向心力：GMm/R² = m(4π²/T²)R。',
        '② 解得中心天体质量 M = 4π²R³/(GT²)。',
        '③ 行星体积 V = (4/3)πR³。',
        '④ 密度 ρ = M/V = [4π²R³/(GT²)] / [(4/3)πR³] = 3π/(GT²)。',
        '⑤ 结论：只要测出近地卫星周期 T（G 为已知常量），就能求中心天体密度 ρ = 3π/(GT²)，不需要知道天体半径 R。'
      ],
      method: '天体质量密度：环绕法 M = 4π²r³/(GT²)；密度 ρ = 3πr³/(GT²R³)；近地卫星 r ≈ R 时 ρ = 3π/(GT²)。',
      formula: 'M = 4π²r³/(GT²)，ρ = 3πr³/(GT²R³)',
      diagramLabel: '卫星环绕与中心天体',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="270" cy="110" r="52" class="p2-fill-blue"/>
        <text x="250" y="114" class="p2-text" font-size="12">行星 M</text>
        <circle cx="270" cy="110" r="92" fill="none" class="p2-blue-s" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="362" cy="110" r="8" class="p2-ball"/>
        <line x1="270" y1="110" x2="362" y2="110" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="304" y="100" class="p2-amber" font-size="12">r ≈ R</text>
        <text x="400" y="80" class="p2-text" font-size="13">GMm/r² = m(4π²/T²)r</text>
        <text x="400" y="106" class="p2-text" font-size="13">M = 4π²R³/(GT²)</text>
        <text x="400" y="132" class="p2-green" font-size="13">ρ = M/V = 3π/(GT²)</text>
      `)
    }
  },
  {
    key: 'launch',
    label: '例 5 · 卫星运行参量比较',
    panel: {
      title: '例 5（名校期中常考）',
      quizTitle: '两颗人造卫星绕地球做匀速圆周运动，轨道半径之比 r₁ : r₂ = 1 : 4，则它们的线速度大小之比 v₁ : v₂ 为（　）',
      options: [
        { key: 'A', text: '1 : 2' },
        { key: 'B', text: '2 : 1' },
        { key: 'C', text: '1 : 4' },
        { key: 'D', text: '4 : 1' }
      ],
      answer: 'B',
      wrongTip: '由万有引力提供向心力得 v = √(GM/r)，v 与 √r 成反比。',
      rightTip: 'v ∝ 1/√r，r 之比 1 : 4 则 v 之比 2 : 1。',
      answerText: 'B',
      analysis: '由 G Mm/r² = mv²/r 得 v = √(GM/r)，所以 v₁ : v₂ = √(r₂/r₁) = √4 = 2 : 1，B 正确。',
      steps: [
        '① 万有引力提供向心力：G Mm/r² = mv²/r。',
        '② 约去 m、r 得 v² = GM/r，v = √(GM/r)。',
        '③ v 与 √r 成反比：v₁ : v₂ = √(r₂/r₁)。',
        '④ 代入 r₁ : r₂ = 1 : 4，得 v₁ : v₂ = √4 : 1 = 2 : 1，选 B。',
        '⑤ 同理由 ω = √(GM/r³)、T = 2π√(r³/GM)、a = GM/r² 可比较其他参量：高轨低速大周期。'
      ],
      method: '卫星参量比较：先写万有引力提供向心力，解出 v = √(GM/r)、ω = √(GM/r³)、T = 2π√(r³/GM)、a = GM/r²，再按比例判断“高轨低速大周期”。',
      formula: 'v = √(GM/r)，ω = √(GM/r³)，T = 2π√(r³/GM)，a = GM/r²',
      diagramLabel: '高轨低速大周期',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="250" cy="110" r="14" class="p2-fill-blue"/>
        <text x="232" y="88" class="p2-text" font-size="12">地球</text>
        <circle cx="250" cy="110" r="26" fill="none" class="p2-green-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="250" cy="110" r="104" fill="none" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="276" cy="110" r="6" class="p2-green"/>
        <text x="282" y="104" class="p2-green" font-size="12">r₁（v 大、T 小）</text>
        <circle cx="354" cy="110" r="6" class="p2-amber"/>
        <text x="360" y="104" class="p2-amber" font-size="12">r₂ = 4r₁（v 小、T 大）</text>
        <text x="360" y="146" class="p2-text" font-size="13">v₁ : v₂ = 2 : 1</text>
        <text x="360" y="172" class="p2-text" font-size="13">T₁ : T₂ = 1 : 8</text>
        <text x="360" y="198" class="p2-muted" font-size="11">轨道半径按比例示意</text>
      `)
    }
  },
  {
    key: 'geostationary',
    label: '例 6 · 同步卫星与赤道物体',
    panel: {
      title: '例 6（高考常考）',
      quizTitle: '地球同步卫星与静止在地球赤道上的物体相比，下列说法正确的是（　）',
      options: [
        { key: 'A', text: '两者角速度相同，同步卫星的线速度较大' },
        { key: 'B', text: '两者线速度相同，同步卫星的角速度较大' },
        { key: 'C', text: '两者向心加速度相同' },
        { key: 'D', text: '同步卫星的周期小于赤道上物体的自转周期' }
      ],
      answer: 'A',
      wrongTip: '赤道上物体不是卫星，它与同步卫星一样随地球自转，ω 相同。',
      rightTip: 'ω 相同，r 大则 v = ωr、a = ω²r 都大。',
      answerText: 'A',
      analysis: '同步卫星与地球自转同步，角速度、周期相同；同步卫星轨道半径大于地球半径，v = ωr、a = ω²r 均更大，A 正确。',
      steps: [
        '① 同步卫星周期 24 h，与地球自转同步；赤道上物体随地球自转周期也是 24 h。',
        '② 两者角速度相同：ω = 2π/T。',
        '③ 同步卫星轨道半径 r ≈ 6.6R，远大于地球半径 R。',
        '④ 由 v = ωr 得 v_syn > v_ground；由 a = ω²r 得 a_syn > a_ground。',
        '⑤ 注意：赤道上物体不是卫星，不能用 GMm/R² = mω²R 求其向心加速度（万有引力大部分是重力）。'
      ],
      method: '同步卫星 vs 赤道物体：同 ω、同 T，用 v = ωr、a = ω²r 比较；近地卫星 vs 同步卫星：都由万有引力提供向心力，用“高轨低速大周期”比较。',
      formula: '同步卫星：T = 24 h，h ≈ 3.6×10⁴ km；赤道物体：ω 同，r = R',
      diagramLabel: '同步卫星与赤道上物体',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="250" cy="110" r="18" class="p2-fill-blue"/>
        <ellipse cx="250" cy="110" rx="18" ry="6" fill="none" class="p2-axis" stroke-dasharray="4 4"/>
        <circle cx="250" cy="110" r="96" fill="none" class="p2-blue-s" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="226" y="114" class="p2-text" font-size="12">地球</text>
        <circle cx="268" cy="110" r="5" class="p2-dot"/>
        <text x="272" y="132" class="p2-amber" font-size="12">赤道上物体（r = R）</text>
        <circle cx="250" cy="14" r="7" class="p2-ball"/>
        <text x="262" y="18" class="p2-blue" font-size="12">同步卫星（T = 24 h）</text>
        <line x1="250" y1="110" x2="250" y2="22" class="p2-axis p2-dash"/>
        <text x="256" y="70" class="p2-muted" font-size="12">r ≈ 6.6R（示意）</text>
        <text x="330" y="150" class="p2-text" font-size="13">ω 相同：v = ωr、a = ω²r</text>
        <text x="330" y="176" class="p2-green" font-size="13">同步卫星的 v、a 都更大</text>
      `)
    }
  },
  {
    key: 'binary',
    label: '例 7 · 双星模型',
    panel: {
      title: '例 7（高考常考）',
      quizTitle: '双星系统中两星质量之比 m₁ : m₂ = 1 : 2，则两星的轨道半径之比 r₁ : r₂ 和线速度大小之比 v₁ : v₂ 分别为（　）',
      options: [
        { key: 'A', text: '1 : 2，1 : 2' },
        { key: 'B', text: '2 : 1，2 : 1' },
        { key: 'C', text: '1 : 2，2 : 1' },
        { key: 'D', text: '2 : 1，1 : 2' }
      ],
      answer: 'B',
      wrongTip: '双星角速度相同，质量大的半径小；半径与质量成反比。',
      rightTip: 'm₁r₁ = m₂r₂，r₁ : r₂ = m₂ : m₁；v = ωr。',
      answerText: 'B',
      analysis: '双星角速度相同，由 m₁ω²r₁ = m₂ω²r₂ 得 m₁r₁ = m₂r₂，r₁ : r₂ = m₂ : m₁ = 2 : 1；v = ωr，v₁ : v₂ = r₁ : r₂ = 2 : 1，B 正确。',
      steps: [
        '① 双星绕连线上同一点转动，周期、角速度相同：ω₁ = ω₂ = ω。',
        '② 万有引力提供向心力：m₁ω²r₁ = m₂ω²r₂，得 m₁r₁ = m₂r₂。',
        '③ r₁ : r₂ = m₂ : m₁ = 2 : 1。',
        '④ 由 v = ωr，ω 相同，v₁ : v₂ = r₁ : r₂ = 2 : 1。',
        '⑤ 注意 r₁ + r₂ = L（两星间距），不能把 L 当成某一颗星的轨道半径。'
      ],
      method: '双星模型：同 ω、同 T，r₁ + r₂ = L，m₁r₁ = m₂r₂；G m₁m₂/L² = m₁ω²r₁ = m₂ω²r₂；T = 2π√(L³/(G(m₁+m₂)))。',
      formula: 'm₁r₁ = m₂r₂，r₁ + r₂ = L，T = 2π√(L³/(G(m₁+m₂)))',
      diagramLabel: '双星绕共同圆心转动',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="110" x2="550" y2="110" class="p2-axis" stroke-width="2"/>
        <circle cx="240" cy="110" r="12" class="p2-amber"/>
        <text x="236" y="88" class="p2-amber" font-size="12">m₁</text>
        <circle cx="460" cy="110" r="16" class="p2-blue"/>
        <text x="466" y="86" class="p2-blue" font-size="12">m₂</text>
        <circle cx="387" cy="110" r="6" class="p2-dot"/>
        <text x="378" y="138" class="p2-muted" font-size="12">O（共同圆心）</text>
        <line x1="240" y1="146" x2="387" y2="146" class="p2-amber-s" stroke-width="2"/>
        <text x="290" y="164" class="p2-amber" font-size="12">r₁（大）</text>
        <line x1="387" y1="146" x2="460" y2="146" class="p2-blue-s" stroke-width="2"/>
        <text x="404" y="164" class="p2-blue" font-size="12">r₂（小）</text>
        <line x1="240" y1="68" x2="460" y2="68" class="p2-axis p2-dash"/>
        <text x="330" y="60" class="p2-muted" font-size="12">L = r₁ + r₂</text>
        <text x="120" y="196" class="p2-text" font-size="13">m₁r₁ = m₂r₂，ω 相同，T 相同；质量大半径小</text>
      `)
    }
  },
  {
    key: 'relativity',
    label: '例 8 · 相对论长度收缩',
    panel: {
      title: '例 8（基础常考）',
      quizTitle: '一飞船以 0.8c 的速度相对地面匀速飞行，飞船上有一根沿运动方向放置、静止长度为 1 m 的杆，则地面上测得该杆的长度为（　）',
      options: [
        { key: 'A', text: '0.6 m' },
        { key: 'B', text: '0.8 m' },
        { key: 'C', text: '1 m' },
        { key: 'D', text: '0.4 m' }
      ],
      answer: 'A',
      wrongTip: '长度收缩公式 l = l₀√(1 − v²/c²)，只沿运动方向收缩。',
      rightTip: '√(1 − 0.8²) = 0.6，l = 0.6 m。',
      answerText: 'A',
      analysis: 'l = l₀√(1 − v²/c²) = 1×√(1 − 0.8²) = √0.36 = 0.6 m，A 正确。',
      steps: [
        '① 狭义相对论长度收缩公式：l = l₀√(1 − v²/c²)。',
        '② 杆沿运动方向放置，长度会收缩；l₀ = 1 m 为静止长度。',
        '③ 代入 v = 0.8c：√(1 − 0.64) = √0.36 = 0.6。',
        '④ l = 1×0.6 = 0.6 m，选 A。',
        '⑤ 若杆垂直于运动方向放置，则长度不变；低速时该效应可忽略。'
      ],
      method: '相对论效应：长度收缩 l = l₀√(1 − v²/c²)（沿运动方向）；时间延缓 Δt = Δt₀/√(1 − v²/c²)；低速 v ≪ c 时回到经典力学。',
      formula: 'l = l₀√(1 − v²/c²)，Δt = Δt₀/√(1 − v²/c²)',
      diagramLabel: '高速飞船与长度收缩',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="120" y="70" width="200" height="30" rx="8" class="p2-fill-blue"/>
        <text x="180" y="90" class="p2-text" font-size="12">静止长度 l₀ = 1 m</text>
        <line x1="120" y1="128" x2="320" y2="128" class="p2-amber-s" stroke-width="3" marker-end="url(#p2a-amber)"/>
        <text x="340" y="132" class="p2-amber" font-size="13">v = 0.8c</text>
        <rect x="120" y="150" width="120" height="24" rx="6" class="p2-fill-panel"/>
        <text x="250" y="166" class="p2-green" font-size="12">地面测得 l = 0.6 m</text>
        <text x="120" y="40" class="p2-muted" font-size="12">沿运动方向收缩，垂直方向不变</text>
      `)
    }
  },
  {
    key: 'kepler-area',
    label: '例 2 · 面积定律与近日远日点',
    panel: {
      title: '例 2（基础常考）',
      quizTitle: '某行星沿椭圆轨道绕太阳运动，近日点到太阳的距离为 r₁，远日点到太阳的距离为 r₂，则行星在近日点与远日点的速率之比以及从近日点到远日点速率的变化分别为（　）',
      options: [
        { key: 'A', text: 'r₂ : r₁，一直减小' },
        { key: 'B', text: 'r₁ : r₂，一直增大' },
        { key: 'C', text: 'r₂ : r₁，先减小后增大' },
        { key: 'D', text: 'r₁ : r₂，先增大后减小' }
      ],
      answer: 'A',
      wrongTip: '开普勒第二定律：相等时间扫过相等面积，近日点速率最大、远日点速率最小。',
      rightTip: 'v₁r₁ = v₂r₂，v₁ : v₂ = r₂ : r₁；从近日点到远日点速率一直减小。',
      answerText: 'A',
      analysis:
        '由开普勒第二定律，行星与太阳连线在相等时间内扫过相等面积，近日点和远日点附近有 v₁r₁ = v₂r₂，所以 v₁ : v₂ = r₂ : r₁；从近日点到远日点，行星到太阳的距离不断增大，速率一直减小，A 正确。',
      steps: [
        '① 面积定律：相等时间扫过相等面积，近日点附近弧长与距离乘积相等。',
        '② 取极短时间 Δt：v₁Δt·r₁ = v₂Δt·r₂，得 v₁r₁ = v₂r₂。',
        '③ 所以 v₁ : v₂ = r₂ : r₁。',
        '④ 从近日点到远日点，距离 r 逐渐增大，由 v ∝ 1/r 知速率一直减小。',
        '⑤ 近日点速率最大，远日点速率最小；但面积定律不给出具体数值，只用于比较。'
      ],
      method: '开普勒第二定律：近日点速率最大、远日点速率最小，v₁r₁ = v₂r₂；从近日点到远日点速率一直减小，反之一直增大。',
      formula: 'v₁r₁ = v₂r₂，v₁ : v₂ = r₂ : r₁',
      diagramLabel: '椭圆轨道近日点与远日点',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <ellipse cx="300" cy="110" rx="180" ry="78" fill="none" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="138" cy="110" r="14" class="p2-amber"/>
        <text x="122" y="146" class="p2-amber" font-size="12">太阳</text>
        <circle cx="120" cy="110" r="7" class="p2-ball"/>
        <text x="100" y="82" class="p2-blue" font-size="12">近日点 v₁ 最大</text>
        <circle cx="480" cy="110" r="7" class="p2-ball"/>
        <text x="486" y="102" class="p2-blue" font-size="12">远日点 v₂ 最小</text>
        <line x1="138" y1="110" x2="120" y2="110" class="p2-axis p2-dash"/>
        <line x1="138" y1="110" x2="480" y2="110" class="p2-axis p2-dash"/>
        <text x="270" y="70" class="p2-muted" font-size="12">r₁ 短、r₂ 长</text>
        <text x="320" y="196" class="p2-text" font-size="12">v₁r₁ = v₂r₂，r₁ &lt; r₂，v₁ &gt; v₂</text>
      `)
    }
  },
  {
    key: 'law-patch',
    label: '例 4 · 割补法求万有引力',
    panel: {
      title: '例 4（模拟题改编）',
      quizTitle: '一半径为 R、质量为 M 的均匀球体，在球内挖去一个半径为 R/2、与球心相切的球形空腔，则剩余部分对球心处一质量为 m 的质点的万有引力大小为（　）',
      options: [
        { key: 'A', text: 'GMm/(8R²)' },
        { key: 'B', text: 'GMm/(4R²)' },
        { key: 'C', text: 'GMm/(2R²)' },
        { key: 'D', text: 'GMm/R²' }
      ],
      answer: 'C',
      wrongTip: '完整球对球心处质点的引力为零；挖去的小球可视为质量集中在球心的质点。',
      rightTip: '挖去小球质量 M/8、球心距原球心 R/2，F挖 = G(M/8)m/(R/2)² = GMm/(2R²)。',
      answerText: 'C',
      analysis:
        '完整球体对球心处质点的引力为零。挖去的球半径 R/2，体积为原来的 1/8，质量 M/8，其球心到原球心距离 R/2，对球心处质点引力 F挖 = G(M/8)m/(R/2)² = GMm/(2R²)。剩余部分引力与 F挖 大小相等、方向相反（背离空腔），大小为 GMm/(2R²)，C 正确。',
      steps: [
        '① 补全法：先把空腔填满，视为完整均匀球体。',
        '② 完整球体对球心处质点的引力为零（对称性，各方向引力抵消）。',
        '③ 挖去部分：半径 R/2，体积是原球 1/8，质量 M′ = M/8。',
        '④ 挖去部分球心距原球心 R/2，对球心处质点引力 F挖 = G(M/8)m/(R/2)² = GMm/(2R²)。',
        '⑤ 剩余部分引力 F剩 = F完整 − F挖 = 0 − (−F挖) = GMm/(2R²)，方向背离空腔，大小 GMm/(2R²)。'
      ],
      method: '割补法：不完整球体 → 补成完整球，先求完整球引力（球心处为零），再减去填补部分的引力（填补部分视为球心处质点）。',
      formula: 'F = G m₁m₂/r²；F剩 = F完整 − F挖',
      diagramLabel: '割补法求剩余球体引力',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="260" cy="110" r="76" class="p2-fill-blue"/>
        <circle cx="298" cy="110" r="38" class="p2-bg"/>
        <circle cx="298" cy="110" r="38" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
        <circle cx="260" cy="110" r="6" class="p2-dot"/>
        <text x="248" y="138" class="p2-text" font-size="12">O（质点 m）</text>
        <line x1="260" y1="110" x2="298" y2="110" class="p2-amber-s" stroke-width="2"/>
        <text x="266" y="102" class="p2-amber" font-size="11">R/2</text>
        <text x="420" y="84" class="p2-text" font-size="12">完整球对 O 处质点：F = 0</text>
        <text x="420" y="110" class="p2-text" font-size="12">挖去球：质量 M/8，球心距 R/2</text>
        <text x="420" y="136" class="p2-green" font-size="12">F剩 = GMm/(2R²)</text>
      `)
    }
  },
  {
    key: 'law-rotation',
    label: '例 5 · 重力与地球自转',
    panel: {
      title: '例 5（模拟题改编）',
      quizTitle: '已知地球质量为 M、半径为 R、自转周期为 T，引力常量为 G，则地球赤道上物体的重力加速度为（　）',
      options: [
        { key: 'A', text: 'GM/R²' },
        { key: 'B', text: 'GM/R² − 4π²R/T²' },
        { key: 'C', text: 'GM/R² + 4π²R/T²' },
        { key: 'D', text: '4π²R/T²' }
      ],
      answer: 'B',
      wrongTip: '考虑自转时，万有引力一个分力提供随地球自转的向心力，剩下的才是重力。',
      rightTip: 'GMm/R² − mg = m(4π²/T²)R，g = GM/R² − 4π²R/T²。',
      answerText: 'B',
      analysis:
        '赤道上物体随地球自转，万有引力与支持力的合力提供向心力：GMm/R² − mg = m(4π²/T²)R，得 g = GM/R² − 4π²R/T²，B 正确。',
      steps: [
        '① 赤道上物体随地球自转做圆周运动，半径 r = R，周期 T。',
        '② 万有引力指向地心，一个分力提供向心力 F向 = m(4π²/T²)R，另一个分力为重力 mg。',
        '③ 列式：GMm/R² − mg = m(4π²/T²)R。',
        '④ 解得 g = GM/R² − 4π²R/T²。',
        '⑤ 两极处物体不随地球自转，重力最大：g极 = GM/R²；随纬度升高，g 略有增大。'
      ],
      method: '考虑自转：万有引力 = 重力 + 随地球自转的向心力（矢量关系）；赤道重力最小，两极重力最大；忽略自转时 GM = gR²。',
      formula: '赤道：GMm/R² − mg = m(4π²/T²)R；两极：g = GM/R²',
      diagramLabel: '地球自转与重力',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="260" cy="110" r="72" class="p2-fill-blue"/>
        <ellipse cx="260" cy="110" rx="72" ry="20" fill="none" class="p2-axis" stroke-dasharray="4 4"/>
        <line x1="260" y1="110" x2="332" y2="110" class="p2-amber-s" stroke-width="2"/>
        <text x="292" y="100" class="p2-amber" font-size="12">R</text>
        <circle cx="332" cy="110" r="7" class="p2-dot"/>
        <line x1="332" y1="104" x2="270" y2="104" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="272" y="94" class="p2-red" font-size="12">mg（指向地心）</text>
        <line x1="332" y1="118" x2="292" y2="118" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="280" y="136" class="p2-green" font-size="12">F向</text>
        <text x="380" y="176" class="p2-muted" font-size="11">F万 = GMm/R² 指向地心</text>
        <text x="400" y="86" class="p2-text" font-size="12">GMm/R² = mg + m(4π²/T²)R</text>
        <text x="400" y="112" class="p2-green" font-size="12">g = GM/R² − 4π²R/T²</text>
      `)
    }
  },
  {
    key: 'density',
    label: '例 8 · 环绕法求天体密度',
    panel: {
      title: '例 8（高考常考）',
      quizTitle: '一颗卫星绕某行星做匀速圆周运动，轨道半径为行星半径的 2 倍，周期为 T，引力常量为 G，则该行星的平均密度为（　）',
      options: [
        { key: 'A', text: '3π/(GT²)' },
        { key: 'B', text: '24π/(GT²)' },
        { key: 'C', text: '32π/(GT²)' },
        { key: 'D', text: '96π/(GT²)' }
      ],
      answer: 'B',
      wrongTip: '先用环绕法求中心天体质量 M = 4π²r³/(GT²)，注意 r = 2R，再除以体积 (4/3)πR³。',
      rightTip: 'M = 32π²R³/(GT²)，ρ = M/[(4/3)πR³] = 24π/(GT²)。',
      answerText: 'B',
      analysis:
        'r = 2R，由 GMm/r² = m(4π²/T²)r 得 M = 4π²(2R)³/(GT²) = 32π²R³/(GT²)；行星体积 V = (4/3)πR³，密度 ρ = M/V = 24π/(GT²)，B 正确。',
      steps: [
        '① 环绕法：GMm/r² = m(4π²/T²)r。',
        '② 注意 r = 2R，解得 M = 4π²r³/(GT²) = 4π²×8R³/(GT²) = 32π²R³/(GT²)。',
        '③ 行星体积 V = (4/3)πR³。',
        '④ ρ = M/V = [32π²R³/(GT²)] / [(4/3)πR³] = 24π/(GT²)。',
        '⑤ 特例：近地卫星 r = R 时 ρ = 3π/(GT²)。'
      ],
      method: '环绕法：M = 4π²r³/(GT²)；ρ = M/[(4/3)πR³] = 3πr³/(GT²R³)；注意轨道半径 r 与中心天体半径 R 的区别。',
      formula: 'M = 4π²r³/(GT²)，ρ = 3πr³/(GT²R³)',
      diagramLabel: '卫星轨道半径与行星半径',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="250" cy="110" r="40" class="p2-fill-blue"/>
        <circle cx="250" cy="110" r="80" fill="none" class="p2-green-s" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="330" cy="110" r="7" class="p2-ball"/>
        <line x1="250" y1="110" x2="290" y2="110" class="p2-amber-s" stroke-width="2"/>
        <text x="258" y="102" class="p2-amber" font-size="12">R</text>
        <line x1="250" y1="140" x2="330" y2="140" class="p2-green-s" stroke-width="2"/>
        <text x="280" y="156" class="p2-green" font-size="12">r = 2R</text>
        <text x="410" y="84" class="p2-text" font-size="12">M = 4π²(2R)³/(GT²)</text>
        <text x="410" y="110" class="p2-text" font-size="12">ρ = M / [(4/3)πR³]</text>
        <text x="410" y="136" class="p2-green" font-size="12">ρ = 24π/(GT²)</text>
      `)
    }
  },
  {
    key: 'cosmic',
    label: '例 10 · 宇宙速度与第一宇宙速度',
    panel: {
      title: '例 10（基础常考）',
      quizTitle: '已知地球半径 R = 6.4×10⁶ m，地球表面重力加速度 g = 9.8 m/s²，则地球的第一宇宙速度约为（　）',
      options: [
        { key: 'A', text: '3.2 km/s' },
        { key: 'B', text: '7.9 km/s' },
        { key: 'C', text: '11.2 km/s' },
        { key: 'D', text: '16.7 km/s' }
      ],
      answer: 'B',
      wrongTip: '第一宇宙速度是近地卫星的环绕速度：mg = mv₁²/R。',
      rightTip: 'v₁ = √(gR) = √(9.8×6.4×10⁶) ≈ 7.9×10³ m/s = 7.9 km/s。',
      answerText: 'B',
      analysis:
        '近地卫星轨道半径 r ≈ R，万有引力（重力）提供向心力：mg = m v₁²/R，得 v₁ = √(gR) = √(9.8×6.4×10⁶) ≈ 7.9×10³ m/s = 7.9 km/s，B 正确。11.2 km/s 是第二宇宙速度，16.7 km/s 是第三宇宙速度。',
      steps: [
        '① 第一宇宙速度：物体在地面附近绕地球做匀速圆周运动的速度。',
        '② 轨道半径 r ≈ R，重力（万有引力）提供向心力：mg = m v₁²/R。',
        '③ 解得 v₁ = √(gR) = √(9.8×6.4×10⁶) ≈ 7.9×10³ m/s。',
        '④ 也可用 v₁ = √(GM/R)，结果相同。',
        '⑤ 第一宇宙速度是最小发射速度，也是最大环绕速度；v₂ = 11.2 km/s 脱离地球，v₃ = 16.7 km/s 脱离太阳。'
      ],
      method: '第一宇宙速度两种推导：mg = mv²/R → v = √(gR)；GMm/R² = mv²/R → v = √(GM/R)；数值约 7.9 km/s。',
      formula: 'v₁ = √(gR) = √(GM/R) ≈ 7.9 km/s',
      diagramLabel: '三个宇宙速度与发射轨迹',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="180" cy="120" r="46" class="p2-fill-blue"/>
        <text x="156" y="124" class="p2-text" font-size="12">地球</text>
        <path d="M226,120 Q330,30 520,40" fill="none" class="p2-blue-s" stroke-width="2.5"/>
        <text x="360" y="34" class="p2-blue" font-size="12">v₁ = 7.9 km/s：绕地球</text>
        <path d="M226,120 Q380,100 560,140" fill="none" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="360" y="160" class="p2-amber" font-size="12">v₂ = 11.2 km/s：脱离地球</text>
        <path d="M226,120 Q420,170 600,90" fill="none" class="p2-green-s" stroke-width="2" stroke-dasharray="3 5"/>
        <text x="380" y="196" class="p2-green" font-size="12">v₃ = 16.7 km/s：脱离太阳</text>
      `)
    }
  },
  {
    key: 'transfer',
    label: '例 12 · 卫星变轨',
    panel: {
      title: '例 12（高考常考）',
      quizTitle: '卫星在半径为 r 的圆轨道上运行，要变轨到半径为 3r 的圆轨道，下列说法正确的是（　）',
      options: [
        { key: 'A', text: '在半径 r 轨道上加速，做离心运动进入转移轨道' },
        { key: 'B', text: '在半径 r 轨道上减速，做近心运动进入转移轨道' },
        { key: 'C', text: '变轨后卫星的机械能减小' },
        { key: 'D', text: '变轨前后卫星在同一点的加速度变大' }
      ],
      answer: 'A',
      wrongTip: '低轨到高轨需要加速做离心运动；同一点万有引力不变，加速度不变。',
      rightTip: '加速使所需向心力大于万有引力，做离心运动；发动机做功，机械能增大。',
      answerText: 'A',
      analysis:
        '在半径 r 轨道上加速，速度增大，所需向心力大于万有引力，卫星做离心运动进入更高轨道，A 正确、B 错误；变轨过程中发动机对卫星做正功，机械能增大，C 错误；同一点到地心距离相同，万有引力相同，加速度相同，D 错误。',
      steps: [
        '① 在半径 r 圆轨道上：G Mm/r² = m v²/r，v = √(GM/r)。',
        '② 若在切点加速，v 增大，所需向心力 mv²/r 大于万有引力，卫星做离心运动。',
        '③ 卫星沿椭圆转移轨道运动到远地点（距地心 3r 处），再加速进入半径 3r 的圆轨道。',
        '④ 变轨过程中发动机做功，卫星机械能增大；同一点万有引力相同，加速度相同。',
        '⑤ 反之，从高轨到低轨需在切点减速，做近心运动，机械能减小。'
      ],
      method: '变轨口诀：加速离心（低轨→高轨），减速近心（高轨→低轨）；同一点加速度相同，但速度、机械能不同；转移轨道为椭圆，切点是其端点。',
      formula: '低轨加速 → 离心 → 高轨；高轨减速 → 近心 → 低轨',
      diagramLabel: '卫星变轨与椭圆转移轨道',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="250" cy="110" r="16" class="p2-fill-blue"/>
        <text x="232" y="114" class="p2-text" font-size="10">地球</text>
        <circle cx="250" cy="110" r="32" fill="none" class="p2-green-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="250" cy="110" r="96" fill="none" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <ellipse cx="282" cy="110" rx="64" ry="55.4" fill="none" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="218" cy="110" r="5" class="p2-dot"/>
        <text x="164" y="140" class="p2-text" font-size="11">P（加速）</text>
        <circle cx="346" cy="110" r="5" class="p2-dot"/>
        <text x="352" y="132" class="p2-text" font-size="11">Q（再加速）</text>
        <text x="300" y="40" class="p2-green" font-size="11">内圆 r</text>
        <text x="360" y="40" class="p2-amber" font-size="11">外圆 3r</text>
        <text x="300" y="188" class="p2-text" font-size="12">P、Q 分别是转移椭圆与内、外圆的切点</text>
        <text x="400" y="160" class="p2-green" font-size="12">低轨加速 → 高轨再加速（圆化）</text>
      `)
    }
  },
  {
    key: 'relativity-2',
    label: '例 14 · 时间延缓与质能方程',
    panel: {
      title: '例 14（模拟题改编）',
      quizTitle: '一艘飞船以 0.6c 的速度相对地面匀速飞行，飞船上时钟测得经过的时间为 1 年；若 1 g 质量完全转化为能量，则地面观察者测得的时间和释放的能量约为（c = 3.0×10⁸ m/s）（　）',
      options: [
        { key: 'A', text: '1.25 年，9×10¹³ J' },
        { key: 'B', text: '0.8 年，9×10¹³ J' },
        { key: 'C', text: '1.25 年，9×10¹⁶ J' },
        { key: 'D', text: '1.67 年，9×10¹³ J' }
      ],
      answer: 'A',
      wrongTip: '运动时钟变慢，地面测得时间 Δt = Δt₀/√(1−v²/c²)；E = mc² 中质量用 kg。',
      rightTip: 'Δt = 1/√(1−0.6²) = 1.25 年；E = 1×10⁻³×(3×10⁸)² = 9×10¹³ J。',
      answerText: 'A',
      analysis:
        '时间延缓：Δt = Δt₀/√(1 − v²/c²) = 1/√(1 − 0.6²) = 1/0.8 = 1.25 年；质能方程：E = mc² = 1×10⁻³×(3.0×10⁸)² = 9×10¹³ J，A 正确。',
      steps: [
        '① 时间延缓公式：Δt = Δt₀/√(1 − v²/c²)。',
        '② 代入 v = 0.6c：√(1 − 0.36) = 0.8，Δt = 1/0.8 = 1.25 年。',
        '③ 质能方程：E = mc²，m = 1 g = 1×10⁻³ kg。',
        '④ E = 1×10⁻³×(3.0×10⁸)² = 9×10¹³ J。',
        '⑤ 低速时相对论效应可忽略，回到牛顿力学。'
      ],
      method: '相对论计算：先算 γ = 1/√(1−v²/c²)，则 Δt = γΔt₀，l = l₀/γ；质能方程 E = mc²，注意质量单位换算为 kg。',
      formula: 'Δt = Δt₀/√(1−v²/c²)，l = l₀√(1−v²/c²)，E = mc²',
      diagramLabel: '高速飞船与时间延缓',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="110" y="70" width="180" height="34" rx="10" class="p2-fill-blue"/>
        <text x="150" y="92" class="p2-text" font-size="12">飞船 v = 0.6c</text>
        <circle cx="290" cy="88" r="18" fill="none" class="p2-amber-s" stroke-width="2.5"/>
        <line x1="290" y1="88" x2="290" y2="76" class="p2-amber-s" stroke-width="2"/>
        <line x1="290" y1="88" x2="300" y2="94" class="p2-amber-s" stroke-width="2"/>
        <text x="120" y="130" class="p2-muted" font-size="12">飞船时钟：Δt₀ = 1 年</text>
        <text x="400" y="86" class="p2-text" font-size="12">地面测得：Δt = γΔt₀ = 1.25 年</text>
        <text x="400" y="112" class="p2-green" font-size="12">E = mc² = 9×10¹³ J</text>
        <text x="400" y="138" class="p2-muted" font-size="12">γ = 1/0.8 = 1.25</text>
      `)
    }
  },
  {
    key: 'binary-calc',
    label: '例 16 · 双星轨道半径与周期',
    panel: {
      title: '例 16（高考常考）',
      quizTitle: '双星系统中两星质量分别为 m₁ = 3m、m₂ = m，相距 L，在相互万有引力作用下绕连线上某点做匀速圆周运动，引力常量为 G，则两星的轨道半径和双星周期分别为（　）',
      options: [
        { key: 'A', text: 'L/4、3L/4，π√(L³/(Gm))' },
        { key: 'B', text: '3L/4、L/4，π√(L³/(Gm))' },
        { key: 'C', text: 'L/4、3L/4，2π√(L³/(Gm))' },
        { key: 'D', text: 'L/2、L/2，π√(L³/(3Gm))' }
      ],
      answer: 'A',
      wrongTip: '双星角速度相同，m₁r₁ = m₂r₂，r₁ + r₂ = L；周期用 G(m₁+m₂)/L² = ω²L 求。',
      rightTip: 'r₁ = L/4，r₂ = 3L/4；ω = √(4Gm/L³)，T = 2π/ω = π√(L³/(Gm))。',
      answerText: 'A',
      analysis:
        '双星角速度相同，m₁r₁ = m₂r₂，即 3m·r₁ = m·r₂，又 r₁ + r₂ = L，得 r₁ = L/4，r₂ = 3L/4。对系统：G·(3m·m)/L² = 3m·(4π²/T²)·(L/4)，化简得 3Gm/L² = 3π²L/T²，T² = π²L³/(Gm)，T = π√(L³/(Gm))，A 正确。',
      steps: [
        '① 双星角速度、周期相同，万有引力提供各自向心力：m₁ω²r₁ = m₂ω²r₂。',
        '② 得 m₁r₁ = m₂r₂，3m·r₁ = m·r₂，r₂ = 3r₁。',
        '③ 又 r₁ + r₂ = L，解得 r₁ = L/4，r₂ = 3L/4。',
        '④ 对 m₁：G·3m·m/L² = 3m·(4π²/T²)·(L/4)，化简得 3Gm/L² = 3π²L/T²。',
        '⑤ T² = π²L³/(Gm)，T = π√(L³/(Gm))，选 A。'
      ],
      method: '双星：同 ω、同 T，r₁ + r₂ = L，m₁r₁ = m₂r₂；G(m₁+m₂)/L² = ω²L，T = 2π√(L³/(G(m₁+m₂)))。',
      formula: 'r₁ : r₂ = m₂ : m₁，T = 2π√(L³/(G(m₁+m₂)))',
      diagramLabel: '双星轨道半径与共同圆心',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="110" x2="550" y2="110" class="p2-axis" stroke-width="2"/>
        <circle cx="220" cy="110" r="16" class="p2-amber"/>
        <text x="190" y="84" class="p2-amber" font-size="12">m₁ = 3m（离 O 近）</text>
        <circle cx="460" cy="110" r="12" class="p2-blue"/>
        <text x="438" y="84" class="p2-blue" font-size="12">m₂ = m（离 O 远）</text>
        <circle cx="280" cy="110" r="6" class="p2-dot"/>
        <text x="268" y="136" class="p2-muted" font-size="12">O</text>
        <line x1="220" y1="146" x2="280" y2="146" class="p2-amber-s" stroke-width="2"/>
        <text x="216" y="166" class="p2-amber" font-size="12">r₁ = L/4</text>
        <line x1="280" y1="146" x2="460" y2="146" class="p2-blue-s" stroke-width="2"/>
        <text x="330" y="166" class="p2-blue" font-size="12">r₂ = 3L/4</text>
        <text x="120" y="198" class="p2-green" font-size="12">T = π√(L³/(Gm))，L = r₁ + r₂</text>
      `)
    }
  },
  {
    key: 'chase',
    label: '例 17 · 卫星追及问题',
    panel: {
      title: '例 17（模拟题改编）',
      quizTitle: '两颗卫星绕同一中心天体在同一平面内同向做匀速圆周运动，周期分别为 T₁、T₂（T₁ < T₂），则两卫星相邻两次相距最近的时间间隔为（　）',
      options: [
        { key: 'A', text: 'T₁T₂/(T₂ − T₁)' },
        { key: 'B', text: 'T₁T₂/(T₁ + T₂)' },
        { key: 'C', text: '(T₂ − T₁)/2' },
        { key: 'D', text: '2T₁T₂/(T₂ − T₁)' }
      ],
      answer: 'A',
      wrongTip: '相距最近时，两卫星转过的角度之差为 2π 的整数倍。',
      rightTip: '(ω₁ − ω₂)t = 2π，ω₁ = 2π/T₁，ω₂ = 2π/T₂，解得 t = T₁T₂/(T₂ − T₁)。',
      answerText: 'A',
      analysis:
        '两卫星角速度 ω₁ = 2π/T₁，ω₂ = 2π/T₂，因为 T₁ < T₂，所以 ω₁ > ω₂。相邻两次相距最近时，内圈卫星比外圈卫星多转一圈：(ω₁ − ω₂)t = 2π，即 2π(1/T₁ − 1/T₂)t = 2π，解得 t = T₁T₂/(T₂ − T₁)，A 正确。',
      steps: [
        '① 由周期求角速度：ω₁ = 2π/T₁，ω₂ = 2π/T₂，ω₁ > ω₂。',
        '② 相距最近：两卫星与中心天体共线且在同侧，角度差为 2π。',
        '③ 列式：(ω₁ − ω₂)t = 2π。',
        '④ 代入：2π(1/T₁ − 1/T₂)t = 2π，得 t = T₁T₂/(T₂ − T₁)。',
        '⑤ 相距最远：角度差为 π 的奇数倍，(ω₁ − ω₂)t = (2n+1)π，n = 0 时 t = T₁T₂/[2(T₂ − T₁)]。'
      ],
      method: '卫星追及：同向转动用角度差列式——相距最近 (ω₁−ω₂)t = 2πn，相距最远 (ω₁−ω₂)t = (2n+1)π；ω = 2π/T。',
      formula: '(ω₁ − ω₂)t = 2π → t = T₁T₂/(T₂ − T₁)',
      diagramLabel: '两卫星同向追及',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="280" cy="110" r="36" class="p2-fill-blue"/>
        <text x="258" y="114" class="p2-text" font-size="12">中心天体</text>
        <circle cx="280" cy="110" r="72" fill="none" class="p2-green-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="280" cy="110" r="120" fill="none" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="352" cy="110" r="7" class="p2-green"/>
        <text x="358" y="102" class="p2-green" font-size="11">卫星 1（T₁ 小）</text>
        <circle cx="400" cy="110" r="7" class="p2-amber"/>
        <text x="406" y="102" class="p2-amber" font-size="11">卫星 2（T₂ 大）</text>
        <text x="420" y="150" class="p2-text" font-size="12">(ω₁ − ω₂)t = 2π</text>
        <text x="420" y="176" class="p2-green" font-size="12">t = T₁T₂/(T₂ − T₁)</text>
      `)
    }
  },
  {
    key: 'compare',
    label: '例 18 · 近地卫星、同步卫星与赤道物体',
    panel: {
      title: '例 18（名校期中常考）',
      quizTitle: '关于近地卫星、地球同步卫星和静止在赤道上随地球自转的物体，三者线速度大小关系正确的是（　）',
      options: [
        { key: 'A', text: 'v近 > v同 > v赤' },
        { key: 'B', text: 'v近 > v赤 > v同' },
        { key: 'C', text: 'v同 > v近 > v赤' },
        { key: 'D', text: 'v赤 > v同 > v近' }
      ],
      answer: 'A',
      wrongTip: '先分清谁由万有引力提供向心力（近地、同步卫星），谁与地球同轴转动（赤道物体）。',
      rightTip: '近地卫星 v ≈ 7.9 km/s，同步卫星 v ≈ 3.1 km/s，赤道物体 v ≈ 0.47 km/s。',
      answerText: 'A',
      analysis:
        '近地卫星和同步卫星都由万有引力提供向心力，由 v = √(GM/r) 知轨道半径越大线速度越小，所以 v近 > v同；同步卫星与赤道上物体角速度相同，由 v = ωr 知半径越大线速度越大，同步卫星轨道半径远大于地球半径，所以 v同 > v赤。因此 v近 > v同 > v赤，A 正确。',
      steps: [
        '① 近地卫星：r ≈ R，v近 = √(GM/R) ≈ 7.9 km/s（最大环绕速度）。',
        '② 同步卫星：r ≈ 6.6R，由 v = √(GM/r) 得 v同 ≈ 3.1 km/s，v近 > v同。',
        '③ 赤道上物体随地球自转，与同步卫星角速度相同（T = 24 h）。',
        '④ 由 v = ωr，同步卫星半径远大于地球半径，所以 v同 > v赤（v赤 ≈ 0.47 km/s）。',
        '⑤ 综合得 v近 > v同 > v赤，选 A；向心加速度同理 a近 > a同 > a赤。'
      ],
      method: '三类对象比较：近地卫星、同步卫星由万有引力提供向心力（用 v = √(GM/r)）；赤道物体与同步卫星同轴转动（用 v = ωr）；先分组再比较。',
      formula: '卫星：v = √(GM/r)；同轴：v = ωr',
      diagramLabel: '近地卫星、同步卫星与赤道物体',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="220" cy="110" r="20" class="p2-fill-blue"/>
        <text x="200" y="114" class="p2-text" font-size="10">地球</text>
        <circle cx="220" cy="110" r="30" fill="none" class="p2-green-s" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="250" cy="110" r="5" class="p2-green"/>
        <text x="256" y="104" class="p2-green" font-size="11">近地卫星</text>
        <circle cx="220" cy="110" r="96" fill="none" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="220" cy="14" r="5" class="p2-amber"/>
        <text x="230" y="18" class="p2-amber" font-size="11">同步卫星</text>
        <circle cx="240" cy="110" r="4" class="p2-dot"/>
        <text x="244" y="132" class="p2-text" font-size="11">赤道物体</text>
        <text x="360" y="86" class="p2-text" font-size="12">v近 ≈ 7.9 km/s</text>
        <text x="360" y="112" class="p2-text" font-size="12">v同 ≈ 3.1 km/s</text>
        <text x="360" y="138" class="p2-green" font-size="12">v赤 ≈ 0.47 km/s</text>
        <text x="360" y="164" class="p2-amber" font-size="12">v近 &gt; v同 &gt; v赤</text>
        <text x="360" y="190" class="p2-muted" font-size="11">同步轨道按示意画，非严格比例</text>
      `)
    }
  }
]

const tab = ref(props.initialTab && tabs.some((t) => t.key === props.initialTab) ? props.initialTab : 'kepler')
const visibleTabs = computed(() => tabs.filter((t) => !props.only || props.only.includes(t.key)))
const active = computed(() => visibleTabs.value.find((t) => t.key === tab.value) ?? visibleTabs.value[0])

watch(
  () => [props.initialTab, props.only?.join(',')],
  () => {
    if (props.initialTab && visibleTabs.value.some((t) => t.key === props.initialTab)) {
      tab.value = props.initialTab
    } else if (visibleTabs.value.length) {
      tab.value = visibleTabs.value[0].key
    }
  }
)
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">万有引力与航天 · 例题精讲</span>
      <span class="sub">开普勒定律、黄金代换、天体质量密度、卫星参量、同步卫星、双星与相对论</span>
    </div>
    <div class="p2-tabs">
      <button
        v-for="t in visibleTabs"
        :key="t.key"
        type="button"
        :class="{ on: active?.key === t.key }"
        @click="tab = t.key"
      >
        {{ t.label }}
      </button>
    </div>
    <CoachPanel v-if="active" :key="active.key" v-bind="active.panel" />
  </div>
</template>
