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
        <circle cx="120" cy="110" r="18" class="p2-amber"/>
        <text x="96" y="146" class="p2-amber" font-size="12">太阳（焦点）</text>
        <circle cx="480" cy="110" r="8" class="p2-ball"/>
        <text x="486" y="102" class="p2-blue" font-size="12">远日点（v 小）</text>
        <circle cx="120" cy="32" r="8" class="p2-ball"/>
        <text x="128" y="28" class="p2-blue" font-size="12">近日点（v 大）</text>
        <line x1="120" y1="110" x2="120" y2="32" class="p2-axis p2-dash"/>
        <line x1="120" y1="110" x2="480" y2="110" class="p2-axis p2-dash"/>
        <text x="280" y="102" class="p2-muted" font-size="12">2a = 长轴</text>
        <text x="360" y="196" class="p2-text" font-size="12">相等时间扫过相等面积 → 近日点速率最大</text>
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
        '⑤ 结论：只要测出近地卫星周期，就能求中心天体密度，不需要知道 R 和 G。'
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
        <circle cx="270" cy="110" r="42" class="p2-fill-blue"/>
        <text x="250" y="114" class="p2-text" font-size="12">地球</text>
        <circle cx="270" cy="110" r="78" fill="none" class="p2-green-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="270" cy="110" r="130" fill="none" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="348" cy="110" r="7" class="p2-green"/>
        <text x="352" y="94" class="p2-green" font-size="12">r₁（v 大、T 小）</text>
        <circle cx="270" cy="240" r="0" class="p2-amber"/>
        <circle cx="400" cy="110" r="7" class="p2-amber"/>
        <text x="406" y="102" class="p2-amber" font-size="12">r₂ = 4r₁</text>
        <text x="440" y="150" class="p2-text" font-size="13">v₁ : v₂ = 2 : 1</text>
        <text x="440" y="176" class="p2-text" font-size="13">T₁ : T₂ = 1 : 8</text>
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
        <circle cx="280" cy="110" r="58" class="p2-fill-blue"/>
        <ellipse cx="280" cy="110" rx="58" ry="16" fill="none" class="p2-axis" stroke-dasharray="4 4"/>
        <text x="240" y="114" class="p2-text" font-size="12">地球</text>
        <circle cx="338" cy="110" r="7" class="p2-dot"/>
        <text x="330" y="138" class="p2-amber" font-size="12">赤道上物体</text>
        <circle cx="280" cy="10" r="8" class="p2-ball"/>
        <text x="294" y="16" class="p2-blue" font-size="12">同步卫星（T = 24 h）</text>
        <line x1="280" y1="110" x2="280" y2="20" class="p2-axis p2-dash"/>
        <text x="286" y="70" class="p2-muted" font-size="12">r ≈ 6.6R</text>
        <line x1="338" y1="110" x2="400" y2="110" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="404" y="106" class="p2-green" font-size="12">ω 相同</text>
        <text x="420" y="150" class="p2-text" font-size="13">v = ωr：同步卫星大</text>
        <text x="420" y="176" class="p2-text" font-size="13">a = ω²r：同步卫星大</text>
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
        <circle cx="240" cy="110" r="16" class="p2-amber"/>
        <text x="214" y="88" class="p2-amber" font-size="12">m₁</text>
        <circle cx="460" cy="110" r="12" class="p2-blue"/>
        <text x="470" y="90" class="p2-blue" font-size="12">m₂</text>
        <circle cx="387" cy="110" r="6" class="p2-dot"/>
        <text x="378" y="138" class="p2-muted" font-size="12">O（共同圆心）</text>
        <line x1="240" y1="140" x2="387" y2="140" class="p2-amber-s" stroke-width="2"/>
        <text x="290" y="160" class="p2-amber" font-size="12">r₁</text>
        <line x1="387" y1="140" x2="460" y2="140" class="p2-blue-s" stroke-width="2"/>
        <text x="416" y="160" class="p2-blue" font-size="12">r₂</text>
        <line x1="240" y1="68" x2="460" y2="68" class="p2-axis p2-dash"/>
        <text x="330" y="60" class="p2-muted" font-size="12">L = r₁ + r₂</text>
        <text x="120" y="196" class="p2-text" font-size="13">m₁r₁ = m₂r₂，ω 相同，T 相同</text>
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
