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
    key: 'work',
    label: '例 1 · 恒力做功与总功',
    panel: {
      title: '例 1（高考常考）',
      quizTitle: '质量 2 kg 的物体在水平面上运动，受到与水平方向成 37° 斜向上的拉力 F = 10 N 作用，移动 2 m。已知物体与水平面间动摩擦因数 μ = 0.5，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则合外力做的功为（　）',
      options: [
        { key: 'A', text: '2 J' },
        { key: 'B', text: '4 J' },
        { key: 'C', text: '8 J' },
        { key: 'D', text: '16 J' }
      ],
      answer: 'A',
      wrongTip: '斜向上拉力会减小支持力，从而减小摩擦力，先求支持力再求摩擦力。',
      rightTip: 'W_F = Fl cos37° = 16 J，N = mg − F sin37°，f = μN，W_f = −f·l。',
      answerText: 'A',
      analysis:
        '拉力做功 W_F = Fl cos37° = 10×2×0.8 = 16 J；支持力 N = mg − F sin37° = 20 − 6 = 14 N，摩擦力 f = μN = 7 N，摩擦力做功 W_f = −f·l = −14 J；重力、支持力不做功；W合 = 16 − 14 = 2 J，A 正确。',
      steps: [
        '① 受力分析：拉力 F、重力 mg、支持力 N、滑动摩擦力 f。',
        '② 竖直方向平衡：N + F sin37° = mg，N = 20 − 10×0.6 = 14 N。',
        '③ 摩擦力 f = μN = 0.5×14 = 7 N。',
        '④ 各力做功：W_F = Fl cos37° = 16 J；W_f = −f·l = −14 J；重力、支持力不做功。',
        '⑤ 总功 W合 = 16 − 14 = 2 J（也可先求合力 F cos37° − f = 1 N，再乘位移 2 m）。'
      ],
      method: '总功两种求法：各力做功代数和；或先求合力再用 W合 = F合·l。注意斜向拉力会改变支持力，进而改变摩擦力。',
      formula: 'W = Fl cosα；W合 = W₁ + W₂ + … = F合·l',
      diagramLabel: '斜向拉力做功与受力',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="50" y1="160" x2="590" y2="160" class="p2-axis" stroke-width="2"/>
        <rect x="220" y="112" width="80" height="48" rx="6" class="p2-fill-blue"/>
        <line x1="260" y1="112" x2="340" y2="64" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="344" y="62" class="p2-green" font-size="12">F = 10 N</text>
        <path d="M296,112 A44,44 0 0 0 286,88" fill="none" class="p2-muted" stroke-width="1.5"/>
        <text x="300" y="98" class="p2-muted" font-size="12">37°</text>
        <line x1="260" y1="160" x2="260" y2="196" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="268" y="190" class="p2-red" font-size="12">mg</text>
        <line x1="260" y1="160" x2="260" y2="120" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="268" y="136" class="p2-amber" font-size="12">N</text>
        <line x1="220" y1="146" x2="170" y2="146" class="p2-arrow p2-orange-s" marker-end="url(#p2a-orange)"/>
        <text x="160" y="136" class="p2-orange" font-size="12">f</text>
        <line x1="330" y1="184" x2="450" y2="184" class="p2-arrow p2-blue-s" marker-end="url(#p2a-blue)"/>
        <text x="370" y="204" class="p2-blue" font-size="12">l = 2 m</text>
        <text x="420" y="84" class="p2-text" font-size="13">W_F = 16 J</text>
        <text x="420" y="110" class="p2-text" font-size="13">W_f = −14 J</text>
        <text x="420" y="136" class="p2-green" font-size="13">W合 = 2 J</text>
      `)
    }
  },
  {
    key: 'power',
    label: '例 2 · 机车启动',
    panel: {
      title: '例 2（高考常考）',
      quizTitle: '质量 2000 kg 的机车额定功率为 80 kW，行驶中所受阻力恒为 4000 N，以恒定功率启动，g 取 10 m/s²。当机车速度为 10 m/s 时，其加速度大小为（　）',
      options: [
        { key: 'A', text: '1 m/s²' },
        { key: 'B', text: '2 m/s²' },
        { key: 'C', text: '3 m/s²' },
        { key: 'D', text: '4 m/s²' }
      ],
      answer: 'B',
      wrongTip: '恒定功率启动时牵引力 F = P/v 随速度变化，不是恒力。',
      rightTip: 'F = P/v = 8000 N，a = (F − f)/m = 2 m/s²。',
      answerText: 'B',
      analysis: 'F = P/v = 80000/10 = 8000 N，a = (F − f)/m = (8000 − 4000)/2000 = 2 m/s²，B 正确。',
      steps: [
        '① 恒定功率启动：P = Fv，速度增大时牵引力 F 减小。',
        '② 当 v = 10 m/s 时：F = P/v = 80000/10 = 8000 N。',
        '③ 由牛顿第二定律：F − f = ma。',
        '④ a = (8000 − 4000)/2000 = 2 m/s²。',
        '⑤ 最大速度出现在 F = f 时：v_max = P/f = 80000/4000 = 20 m/s。'
      ],
      method: '机车启动：恒定功率时 F = P/v 随 v 增大而减小，a = (P/v − f)/m 减小，最终 v_max = P/f；恒定加速度时先匀加速到 P额 再转恒定功率。',
      formula: 'P = Fv，a = (F − f)/m，v_max = P额/f',
      diagramLabel: '恒定功率启动的 v-t 图像',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="180" x2="560" y2="180" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="90" y1="180" x2="90" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="560" y="200" class="p2-muted" font-size="12">t</text>
        <text x="58" y="36" class="p2-muted" font-size="12">v</text>
        <line x1="90" y1="60" x2="520" y2="60" class="p2-axis p2-dash"/>
        <text x="500" y="52" class="p2-amber" font-size="12">v_max = 20 m/s</text>
        <path d="M90,180 Q220,120 330,80 Q420,62 520,60" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="250" cy="108" r="5" class="p2-dot"/>
        <text x="250" y="130" class="p2-text" font-size="12">v = 10 m/s 时 a = 2 m/s²</text>
        <text x="120" y="40" class="p2-muted" font-size="12">斜率逐渐减小，a → 0</text>
      `)
    }
  },
  {
    key: 'potential',
    label: '例 3 · 弹性势能',
    panel: {
      title: '例 3（基础常考）',
      quizTitle: '劲度系数为 200 N/m 的弹簧被压缩 0.1 m，则弹簧的弹性势能为（　）',
      options: [
        { key: 'A', text: '0.5 J' },
        { key: 'B', text: '1 J' },
        { key: 'C', text: '2 J' },
        { key: 'D', text: '20 J' }
      ],
      answer: 'B',
      wrongTip: '弹性势能 E_p = ½kx²，注意平方与 ½。',
      rightTip: '½×200×0.1² = 1 J。',
      answerText: 'B',
      analysis: 'E_p = ½kx² = ½×200×0.1² = 1 J，B 正确。',
      steps: [
        '① 弹簧弹性势能公式：E_p = ½kx²。',
        '② k = 200 N/m，x = 0.1 m。',
        '③ E_p = ½×200×0.01 = 1 J。',
        '④ 弹簧压缩和伸长相同形变量时弹性势能相等。',
        '⑤ 弹力做功与弹性势能变化关系：W弹 = −ΔE_p弹。'
      ],
      method: '弹性势能 E_p = ½kx² 与形变量平方成正比；重力势能 E_p = mgh 与高度成正比；注意势能的相对性（参考平面）。',
      formula: 'E_p弹 = ½kx²，W弹 = −ΔE_p弹',
      diagramLabel: '弹簧压缩与弹性势能',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="100" y1="60" x2="100" y2="160" class="p2-axis" stroke-width="4"/>
        <path d="M100,110 L130,90 L160,130 L190,90 L220,130 L250,90 L280,130 L310,110" fill="none" class="p2-blue-s" stroke-width="3"/>
        <rect x="310" y="76" width="60" height="68" rx="6" class="p2-fill-blue"/>
        <text x="322" y="114" class="p2-text" font-size="12">m</text>
        <line x1="370" y1="110" x2="450" y2="110" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="390" y="98" class="p2-amber" font-size="12">x = 0.1 m</text>
        <text x="420" y="160" class="p2-text" font-size="13">E_p = ½kx²</text>
        <text x="420" y="186" class="p2-green" font-size="13">= ½×200×0.01 = 1 J</text>
      `)
    }
  },
  {
    key: 'kinetic',
    label: '例 4 · 动能定理（多过程）',
    panel: {
      title: '例 4（高考常考）',
      quizTitle: '物块以 6 m/s 的初速度在水平面上滑行，物块与水平面间动摩擦因数为 0.2，g 取 10 m/s²，则物块能滑行的最大距离为（　）',
      options: [
        { key: 'A', text: '4.5 m' },
        { key: 'B', text: '9 m' },
        { key: 'C', text: '18 m' },
        { key: 'D', text: '36 m' }
      ],
      answer: 'B',
      wrongTip: '只有摩擦力做功，末动能为零。',
      rightTip: '−μmgx = 0 − ½mv₀²，x = v₀²/(2μg) = 9 m。',
      answerText: 'B',
      analysis: '由动能定理 −μmgx = 0 − ½mv₀²，x = v₀²/(2μg) = 36/(2×0.2×10) = 9 m，B 正确。',
      steps: [
        '① 研究对象：物块；初速度 v₀ = 6 m/s，末速度 v = 0。',
        '② 受力：重力、支持力不做功，只有滑动摩擦力做负功 W_f = −μmgx。',
        '③ 列动能定理：−μmgx = 0 − ½mv₀²。',
        '④ 解得 x = v₀²/(2μg) = 36/4 = 9 m。',
        '⑤ 也可用牛顿第二定律求 a = μg = 2 m/s²，再用运动学 v₀² = 2ax，结果相同。'
      ],
      method: '动能定理不涉及时间，处理“滑行距离、末速度”类问题最直接；只分析做功的力和初末动能。',
      formula: 'W合 = ΔE_k：−μmgx = 0 − ½mv₀²',
      diagramLabel: '粗糙水平面滑行动能定理',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="150" x2="580" y2="150" class="p2-axis" stroke-width="2"/>
        <rect x="110" y="104" width="64" height="46" rx="6" class="p2-fill-blue"/>
        <line x1="142" y1="104" x2="230" y2="104" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="176" y="94" class="p2-green" font-size="12">v₀ = 6 m/s</text>
        <line x1="110" y1="128" x2="60" y2="128" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="40" y="118" class="p2-red" font-size="12">f</text>
        <line x1="174" y1="174" x2="420" y2="174" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="270" y="196" class="p2-amber" font-size="12">x = 9 m（v = 0）</text>
        <text x="420" y="96" class="p2-text" font-size="13">−μmgx = 0 − ½mv₀²</text>
        <text x="420" y="122" class="p2-text" font-size="13">x = v₀²/(2μg)</text>
        <text x="420" y="148" class="p2-green" font-size="13">= 36/4 = 9 m</text>
      `)
    }
  },
  {
    key: 'curve-work',
    label: '例 5 · 曲线运动中的动能定理',
    panel: {
      title: '例 5（高考常考）',
      quizTitle: '从高 5 m 处以 10 m/s 的速度水平抛出一个小球，g 取 10 m/s²，不计空气阻力，小球落地时的速度大小为（　）',
      options: [
        { key: 'A', text: '10 m/s' },
        { key: 'B', text: '10√2 m/s' },
        { key: 'C', text: '10√3 m/s' },
        { key: 'D', text: '20 m/s' }
      ],
      answer: 'B',
      wrongTip: '曲线运动也可以用动能定理，重力做功只与高度差有关。',
      rightTip: 'mgh = ½mv² − ½mv₀²，v = √(v₀² + 2gh) = 10√2 m/s。',
      answerText: 'B',
      analysis: '由动能定理 mgh = ½mv² − ½mv₀²，v = √(v₀² + 2gh) = √(100 + 100) = 10√2 m/s ≈ 14.1 m/s，B 正确。',
      steps: [
        '① 小球做平抛运动，只有重力做功，重力做功 W_G = mgh。',
        '② 由动能定理：mgh = ½mv² − ½mv₀²。',
        '③ v² = v₀² + 2gh = 100 + 2×10×5 = 200。',
        '④ v = √200 = 10√2 m/s，选 B。',
        '⑤ 也可用平抛分解：v_y = gt = 10 m/s，v = √(v₀² + v_y²) = 10√2 m/s，两种方法一致。'
      ],
      method: '动能定理适用于曲线运动：只关心初末动能和各力做功，不涉及方向与轨迹；重力做功只由高度差决定。',
      formula: 'W合 = ΔE_k：mgh = ½mv² − ½mv₀²',
      diagramLabel: '平抛运动与动能定理',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="30" x2="90" y2="190" class="p2-axis" stroke-width="2"/>
        <line x1="90" y1="190" x2="580" y2="190" class="p2-axis" stroke-width="2"/>
        <circle cx="90" cy="40" r="7" class="p2-ball"/>
        <line x1="90" y1="40" x2="180" y2="40" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="104" y="30" class="p2-green" font-size="12">v₀ = 10 m/s</text>
        <path d="M90,40 Q260,42 380,140" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="380" cy="140" r="7" class="p2-ball"/>
        <line x1="380" y1="140" x2="460" y2="140" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="404" y="132" class="p2-green" font-size="12">vₓ = v₀ = 10 m/s</text>
        <line x1="380" y1="140" x2="380" y2="186" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="388" y="172" class="p2-amber" font-size="12">v_y = gt（向下）</text>
        <line x1="90" y1="40" x2="90" y2="190" class="p2-axis p2-dash"/>
        <text x="34" y="120" class="p2-text" font-size="12">h = 5 m</text>
        <text x="450" y="60" class="p2-text" font-size="13">mgh = ½mv² − ½mv₀²</text>
        <text x="450" y="86" class="p2-green" font-size="13">v = 10√2 m/s</text>
      `)
    }
  },
  {
    key: 'conservation',
    label: '例 6 · 连接体机械能守恒',
    panel: {
      title: '例 6（名校期中常考）',
      quizTitle: '轻绳跨过光滑定滑轮，两端分别系质量 3 kg 和 1 kg 的物块 A、B，由静止释放，g 取 10 m/s²，不计阻力，当 A 下降 0.5 m 时速度大小为（　）',
      options: [
        { key: 'A', text: '√5 m/s' },
        { key: 'B', text: '√10 m/s' },
        { key: 'C', text: '2√5 m/s' },
        { key: 'D', text: '5 m/s' }
      ],
      answer: 'A',
      wrongTip: '单个物体机械能不守恒（绳拉力做功），要对 A、B 组成的系统列机械能守恒。',
      rightTip: '(m_A − m_B)gh = ½(m_A + m_B)v²，v = √5 m/s。',
      answerText: 'A',
      analysis: '系统机械能守恒：(m_A − m_B)gh = ½(m_A + m_B)v²，(3 − 1)×10×0.5 = ½×4×v²，10 = 2v²，v = √5 m/s ≈ 2.24 m/s，A 正确。',
      steps: [
        '① 研究对象：A、B 组成的系统（轻绳不可伸长，两者速率相同）。',
        '② 系统内只有重力做功，绳拉力为内力且做功代数和为零，系统机械能守恒。',
        '③ A 下降 h = 0.5 m，B 上升 h = 0.5 m：重力势能减少 (m_A − m_B)gh。',
        '④ 动能增加 ½(m_A + m_B)v²，列式：(3 − 1)×10×0.5 = ½×4×v²。',
        '⑤ 解得 v = √5 m/s，选 A。'
      ],
      method: '连接体机械能守恒：对系统列 ΔE_k = −ΔE_p，注意两物体速度关系（绳联速率相等）和高度变化关系；不要对单个物体用机械能守恒。',
      formula: '(m_A − m_B)gh = ½(m_A + m_B)v²',
      diagramLabel: '定滑轮连接体系统',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="140" y1="20" x2="420" y2="20" class="p2-axis" stroke-width="3"/>
        <circle cx="280" cy="20" r="12" class="p2-panel" stroke-width="2"/>
        <line x1="268" y1="20" x2="268" y2="140" class="p2-green-s" stroke-width="2.5"/>
        <line x1="292" y1="20" x2="292" y2="70" class="p2-green-s" stroke-width="2.5"/>
        <rect x="244" y="140" width="48" height="36" rx="5" class="p2-fill-blue"/>
        <text x="258" y="164" class="p2-text" font-size="12">A</text>
        <rect x="270" y="70" width="44" height="32" rx="5" class="p2-fill-blue"/>
        <text x="282" y="92" class="p2-text" font-size="12">B</text>
        <line x1="268" y1="140" x2="268" y2="196" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="276" y="192" class="p2-amber" font-size="12">h</text>
        <line x1="292" y1="70" x2="292" y2="34" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="300" y="48" class="p2-green" font-size="12">h</text>
        <text x="380" y="110" class="p2-text" font-size="13">系统机械能守恒</text>
        <text x="380" y="136" class="p2-text" font-size="13">(3 − 1)×10×0.5 = ½×4×v²</text>
        <text x="380" y="162" class="p2-green" font-size="13">v = √5 m/s</text>
      `)
    }
  },
  {
    key: 'experiment',
    label: '例 7 · 验证机械能守恒实验',
    panel: {
      title: '例 7（实验题常考）',
      quizTitle: '在“验证机械能守恒定律”实验中，测得重物从 O 点到 P 点下落高度 h = 0.25 m，P 点速度 v = 2.20 m/s，g 取 9.8 m/s²，则（　）',
      options: [
        { key: 'A', text: 'gh = 2.45 m²/s²，½v² = 2.42 m²/s²，在误差范围内机械能守恒' },
        { key: 'B', text: 'gh = 2.45 m²/s²，½v² = 2.42 m²/s²，机械能不守恒' },
        { key: 'C', text: 'gh = 2.42 m²/s²，½v² = 2.45 m²/s²，在误差范围内机械能守恒' },
        { key: 'D', text: '无法判断' }
      ],
      answer: 'A',
      wrongTip: '阻力做负功，动能增加量应略小于重力势能减少量，这是实验误差，不是不守恒。',
      rightTip: 'gh = 2.45，½v² = 2.42，相差约 1.2%，在误差范围内守恒。',
      answerText: 'A',
      analysis:
        'gh = 9.8×0.25 = 2.45 m²/s²，½v² = ½×2.20² = 2.42 m²/s²；两者相差约 1.2%，是阻力做负功使动能增加量略小于重力势能减少量，在误差范围内验证了机械能守恒，A 正确。',
      steps: [
        '① 实验原理：mgh = ½mv²，约去 m 得 gh = ½v²。',
        '② 计算 gh = 9.8×0.25 = 2.45 m²/s²。',
        '③ 计算 ½v² = ½×2.20² = 2.42 m²/s²。',
        '④ 比较：gh 略大于 ½v²，是因为空气阻力和纸带摩擦做负功，部分重力势能转化为内能。',
        '⑤ 两者在误差范围内相等，说明机械能守恒，选 A。'
      ],
      method: '验证机械能守恒：比较 gh 与 ½v²；阻力使 ΔE_k 略小于 ΔE_p；速度用纸带相邻点平均速度求，不能用 v = gt。',
      formula: 'gh = ½v²，vₙ = (xₙ₊₁ − xₙ₋₁)/(2T)',
      diagramLabel: '打点纸带数据处理',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="60" y="80" width="520" height="36" rx="4" class="p2-fill-panel"/>
        <circle cx="110" cy="98" r="5" class="p2-dot"/>
        <circle cx="190" cy="98" r="5" class="p2-dot"/>
        <circle cx="280" cy="98" r="5" class="p2-dot"/>
        <circle cx="390" cy="98" r="5" class="p2-dot"/>
        <circle cx="500" cy="98" r="5" class="p2-dot"/>
        <text x="104" y="72" class="p2-muted" font-size="12">O</text>
        <text x="182" y="72" class="p2-muted" font-size="12">A</text>
        <text x="272" y="72" class="p2-muted" font-size="12">B</text>
        <text x="382" y="72" class="p2-muted" font-size="12">C</text>
        <text x="492" y="72" class="p2-muted" font-size="12">D</text>
        <line x1="190" y1="98" x2="280" y2="98" class="p2-amber-s" stroke-width="2"/>
        <line x1="280" y1="98" x2="390" y2="98" class="p2-amber-s" stroke-width="2"/>
        <text x="212" y="130" class="p2-amber" font-size="12">x_AB</text>
        <text x="312" y="130" class="p2-amber" font-size="12">x_BC</text>
        <text x="80" y="176" class="p2-text" font-size="13">v_B = (x_AB + x_BC)/(2T)（不能用 v = gt）</text>
        <text x="80" y="200" class="p2-green" font-size="13">gh = 2.45，½v² = 2.42 → 误差范围内守恒</text>
      `)
    }
  },
  {
    key: 'relation',
    label: '例 8 · 传送带能量',
    panel: {
      title: '例 8（高考常考）',
      quizTitle: '水平传送带以 3 m/s 的速度匀速运行，将质量 1 kg 的物块无初速度轻放在传送带上，物块与传送带间动摩擦因数为 0.3，g 取 10 m/s²，则物块与传送带达到共同速度前电动机多消耗的电能为（　）',
      options: [
        { key: 'A', text: '4.5 J' },
        { key: 'B', text: '9 J' },
        { key: 'C', text: '13.5 J' },
        { key: 'D', text: '18 J' }
      ],
      answer: 'B',
      wrongTip: '电动机多消耗的电能 = 物块动能增加 + 摩擦生热，摩擦生热用相对位移。',
      rightTip: 'ΔE_k = 4.5 J，Q = fΔx = 4.5 J，ΔE电 = 9 J。',
      answerText: 'B',
      analysis:
        'a = μg = 3 m/s²，t = v/a = 1 s，物块位移 x = ½vt = 1.5 m，传送带位移 x带 = vt = 3 m，相对位移 Δx = 1.5 m；f = μmg = 3 N，Q = fΔx = 4.5 J；ΔE_k = ½mv² = 4.5 J；ΔE电 = ΔE_k + Q = 9 J，B 正确。',
      steps: [
        '① 物块加速度 a = μg = 0.3×10 = 3 m/s²。',
        '② 达到带速时间 t = v/a = 3/3 = 1 s。',
        '③ 物块位移 x物 = ½vt = 1.5 m，传送带位移 x带 = vt = 3 m，相对位移 Δx = x带 − x物 = 1.5 m。',
        '④ 摩擦力 f = μmg = 3 N，摩擦生热 Q = fΔx = 4.5 J；物块动能增加 ΔE_k = ½mv² = 4.5 J。',
        '⑤ 由能量守恒，电动机多消耗的电能 ΔE电 = ΔE_k + Q = 9 J，选 B。'
      ],
      method: '传送带能量：Q = f·Δx相对；电动机多消耗电能 = 物块动能增加 + 摩擦生热（水平带、初速为零时恰为 2ΔE_k）；倾斜带还要加势能增加。',
      formula: 'Q = fΔx相对，ΔE电 = ΔE_k + ΔE_p + Q',
      diagramLabel: '传送带上的相对位移与摩擦生热',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="70" y="130" width="500" height="22" rx="11" class="p2-fill-panel"/>
        <circle cx="90" cy="141" r="16" class="p2-panel" stroke-width="2"/>
        <circle cx="550" cy="141" r="16" class="p2-panel" stroke-width="2"/>
        <rect x="130" y="88" width="48" height="42" rx="5" class="p2-fill-blue"/>
        <line x1="178" y1="108" x2="260" y2="108" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="200" y="80" class="p2-green" font-size="12">v = 3 m/s</text>
        <line x1="130" y1="178" x2="250" y2="178" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="156" y="194" class="p2-amber" font-size="12">x物 = 1.5 m</text>
        <line x1="130" y1="208" x2="370" y2="208" class="p2-blue-s" stroke-width="2" marker-end="url(#p2a-blue)"/>
        <text x="276" y="222" class="p2-blue" font-size="11">x带 = 3 m</text>
        <text x="400" y="70" class="p2-text" font-size="13">Δx = 1.5 m，Q = fΔx = 4.5 J</text>
        <text x="400" y="96" class="p2-green" font-size="13">ΔE电 = 4.5 + 4.5 = 9 J</text>
      `)
    }
  },
  {
    key: 'work-2',
    label: '例 2 · 摩擦力做功与摩擦生热',
    panel: {
      title: '例 2（模拟题改编）',
      quizTitle: '质量 2 kg 的物块在水平面上滑动，所受滑动摩擦力大小为 4 N，物块相对地面滑行 5 m，则摩擦力对物块做的功和产生的内能分别为（　）',
      options: [
        { key: 'A', text: '20 J，20 J' },
        { key: 'B', text: '−20 J，20 J' },
        { key: 'C', text: '−20 J，0' },
        { key: 'D', text: '20 J，0' }
      ],
      answer: 'B',
      wrongTip: '摩擦力方向与位移方向相反，做负功；摩擦生热 Q = f·Δx相对（接触面静止时等于对地位移）。',
      rightTip: 'W_f = −f·x = −20 J；Q = f·Δx相对 = 4×5 = 20 J。',
      answerText: 'B',
      analysis:
        '摩擦力方向与物块位移方向相反，W_f = −f·x = −4×5 = −20 J；接触面（地面）静止，物块相对接触面的位移为 5 m，摩擦生热 Q = f·Δx相对 = 4×5 = 20 J，B 正确。',
      steps: [
        '① 摩擦力方向与物块运动方向相反，α = 180°。',
        '② W_f = f·x·cos180° = −4×5 = −20 J（物块克服摩擦力做功 20 J）。',
        '③ 摩擦生热：Q = f·Δx相对，地面静止，Δx相对 = 5 m。',
        '④ Q = 4×5 = 20 J，即物块减少的动能转化为内能。',
        '⑤ 若物块在运动的传送带上滑动，Δx相对 是物块相对传送带的位移，不等于对地位移。'
      ],
      method: '摩擦力做功 W_f = f·l·cosα（α 为摩擦力与位移夹角）；摩擦生热 Q = f·Δx相对，永远为正；一对滑动摩擦力做功之和等于 −Q。',
      formula: 'W_f = −f·l；Q = f·Δx相对',
      diagramLabel: '物块滑行时的摩擦力做功',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="150" x2="580" y2="150" class="p2-axis" stroke-width="2"/>
        <rect x="110" y="104" width="64" height="46" rx="6" class="p2-fill-blue"/>
        <line x1="142" y1="104" x2="230" y2="104" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="176" y="94" class="p2-green" font-size="12">v</text>
        <line x1="110" y1="128" x2="60" y2="128" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="40" y="118" class="p2-red" font-size="12">f = 4 N</text>
        <line x1="174" y1="174" x2="424" y2="174" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="270" y="196" class="p2-amber" font-size="12">x = 5 m</text>
        <text x="430" y="92" class="p2-text" font-size="12">W_f = −4×5 = −20 J</text>
        <text x="430" y="118" class="p2-green" font-size="12">Q = f·x = 20 J</text>
      `)
    }
  },
  {
    key: 'power-2',
    label: '例 4 · 机车恒定加速度启动',
    panel: {
      title: '例 4（高考常考）',
      quizTitle: '质量 1000 kg 的机车以 0.5 m/s² 的加速度由静止开始做匀加速直线运动，所受阻力恒为 1000 N，额定功率为 30 kW，g 取 10 m/s²，则匀加速运动能维持的时间为（　）',
      options: [
        { key: 'A', text: '20 s' },
        { key: 'B', text: '30 s' },
        { key: 'C', text: '40 s' },
        { key: 'D', text: '60 s' }
      ],
      answer: 'C',
      wrongTip: '匀加速阶段牵引力 F = f + ma 恒定，功率 P = Fv 随速度增大，达到额定功率时匀加速结束。',
      rightTip: 'F = f + ma = 1500 N，v₁ = P额/F = 20 m/s，t₁ = v₁/a = 40 s。',
      answerText: 'C',
      analysis:
        '匀加速阶段牵引力 F = f + ma = 1000 + 1000×0.5 = 1500 N；功率随速度增大，达到额定功率时速度 v₁ = P额/F = 30000/1500 = 20 m/s；匀加速时间 t₁ = v₁/a = 20/0.5 = 40 s，C 正确。',
      steps: [
        '① 匀加速阶段：a 恒定，由牛顿第二定律 F − f = ma 得 F = 1000 + 500 = 1500 N。',
        '② 功率 P = Fv 随 v 增大而增大，当 P = P额 时匀加速阶段结束。',
        '③ 此时速度 v₁ = P额/F = 30000/1500 = 20 m/s。',
        '④ 匀加速时间 t₁ = v₁/a = 20/0.5 = 40 s。',
        '⑤ 之后机车保持额定功率，做加速度减小的加速运动，直到 F = f 时 v_max = P额/f = 30 m/s。'
      ],
      method: '恒定加速度启动：先匀加速（F = f + ma 恒定）到 P额，此时 v₁ = P额/F，t₁ = v₁/a；之后转恒定功率，a 减小，最终 v_max = P额/f。',
      formula: 'F = f + ma，v₁ = P额/F，t₁ = v₁/a，v_max = P额/f',
      diagramLabel: '恒定加速度启动的 v-t 图像',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="180" x2="560" y2="180" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="90" y1="180" x2="90" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="560" y="200" class="p2-muted" font-size="12">t</text>
        <text x="58" y="36" class="p2-muted" font-size="12">v</text>
        <line x1="90" y1="60" x2="520" y2="60" class="p2-axis p2-dash"/>
        <text x="500" y="52" class="p2-amber" font-size="12">v_max = 30 m/s</text>
        <line x1="90" y1="180" x2="330" y2="86" class="p2-blue-s" stroke-width="3"/>
        <path d="M330,86 Q420,66 520,60" fill="none" class="p2-green-s" stroke-width="3"/>
        <line x1="330" y1="86" x2="330" y2="180" class="p2-axis p2-dash"/>
        <line x1="90" y1="86" x2="330" y2="86" class="p2-axis p2-dash"/>
        <text x="310" y="204" class="p2-text" font-size="12">t₁ = 40 s</text>
        <text x="200" y="130" class="p2-blue" font-size="12">匀加速（a = 0.5 m/s²）</text>
        <text x="390" y="104" class="p2-green" font-size="12">恒定功率：a 减小</text>
      `)
    }
  },
  {
    key: 'potential-2',
    label: '例 6 · 重力做功与重力势能变化',
    panel: {
      title: '例 6（基础常考）',
      quizTitle: '质量 1 kg 的物体从高 10 m 处落到高 2 m 处，g 取 10 m/s²，则重力做的功和重力势能的变化量分别为（　）',
      options: [
        { key: 'A', text: '80 J，增加 80 J' },
        { key: 'B', text: '80 J，减少 80 J' },
        { key: 'C', text: '−80 J，增加 80 J' },
        { key: 'D', text: '−80 J，减少 80 J' }
      ],
      answer: 'B',
      wrongTip: 'W_G = mg(h₁ − h₂)，重力做正功重力势能减少。',
      rightTip: 'W_G = 1×10×(10−2) = 80 J；ΔE_p = −80 J，即减少 80 J。',
      answerText: 'B',
      analysis:
        'W_G = mg(h₁ − h₂) = 1×10×(10 − 2) = 80 J；重力做正功，重力势能减少 80 J，ΔE_p = −80 J，B 正确。',
      steps: [
        '① 重力做功只与初末高度差有关：W_G = mg(h₁ − h₂)。',
        '② 代入数据：W_G = 1×10×8 = 80 J，为正功。',
        '③ 重力做正功，重力势能减少，W_G = −ΔE_p。',
        '④ ΔE_p = −80 J，即重力势能减少 80 J。',
        '⑤ 若取高 2 m 处为零势能面，初势能 80 J、末势能 0，变化量仍为 −80 J，与参考平面无关。'
      ],
      method: '重力做功与路径无关，W_G = mg(h₁ − h₂)；W_G = −ΔE_p，重力做正功势能减少，做负功势能增加；势能变化与参考平面无关。',
      formula: 'W_G = mg(h₁ − h₂) = −ΔE_p',
      diagramLabel: '物体下落时重力做功',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="80" y1="190" x2="560" y2="190" class="p2-axis" stroke-width="3"/>
        <rect x="200" y="36" width="70" height="46" rx="6" class="p2-fill-blue"/>
        <text x="212" y="64" class="p2-text" font-size="12">h₁ = 10 m</text>
        <rect x="200" y="112" width="70" height="46" rx="6" class="p2-fill-blue" opacity="0.55"/>
        <text x="212" y="140" class="p2-text" font-size="12">h₂ = 2 m</text>
        <line x1="235" y1="82" x2="235" y2="150" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="246" y="120" class="p2-red" font-size="12">mg</text>
        <text x="360" y="86" class="p2-text" font-size="12">W_G = mg(h₁ − h₂) = 80 J</text>
        <text x="360" y="112" class="p2-green" font-size="12">ΔE_p = −80 J（减少 80 J）</text>
        <text x="360" y="138" class="p2-muted" font-size="12">重力做正功，势能减少</text>
      `)
    }
  },
  {
    key: 'potential-3',
    label: '例 7 · 重力势能图像',
    panel: {
      title: '例 7（图像题常考）',
      quizTitle: '质量 2 kg 的物体从地面竖直上升，以地面为零势能面，其重力势能 E_p 随高度 h 变化的图像为过原点的直线，测得斜率为 20 J/m，g 取 10 m/s²，则 h = 3 m 时物体的重力势能为（　）',
      options: [
        { key: 'A', text: '60 J' },
        { key: 'B', text: '30 J' },
        { key: 'C', text: '20 J' },
        { key: 'D', text: '120 J' }
      ],
      answer: 'A',
      wrongTip: 'E_p = mgh，E_p-h 图像斜率表示重力 mg；图像斜率 20 J/m 对应 mg = 20 N。',
      rightTip: 'E_p = k·h = 20×3 = 60 J（也可由 mgh = 2×10×3 = 60 J）。',
      answerText: 'A',
      analysis:
        'E_p = mgh = 2×10×h = 20h，E_p-h 图像斜率 k = mg = 20 J/m；h = 3 m 时 E_p = 20×3 = 60 J（或 mgh = 2×10×3 = 60 J），A 正确。',
      steps: [
        '① 重力势能公式：E_p = mgh（以地面为零势能面）。',
        '② 以 h 为横轴、E_p 为纵轴，图线为过原点直线，斜率 k = mg = 2×10 = 20 J/m。',
        '③ 当 h = 3 m：E_p = k·h = 20×3 = 60 J。',
        '④ 也可直接用 E_p = mgh = 2×10×3 = 60 J 验证。',
        '⑤ 若纵轴为重力做功 W_G，则 W_G = −mgh，斜率为 −mg；注意坐标轴物理量。'
      ],
      method: '重力势能图像：E_p-h 图像斜率表示重力 mg；由 E_p = mgh 结合图像读数求势能或质量；参考平面取图像中 E_p = 0 处。',
      formula: 'E_p = mgh，E_p-h 图像斜率 k = mg',
      diagramLabel: 'E_p-h 图像',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="110" y1="180" x2="560" y2="180" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="110" y1="180" x2="110" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="548" y="200" class="p2-muted" font-size="12">h/m</text>
        <text x="74" y="34" class="p2-muted" font-size="12">E_p/J</text>
        <text x="94" y="196" class="p2-muted" font-size="12">O</text>
        <line x1="110" y1="180" x2="410" y2="60" class="p2-blue-s" stroke-width="3"/>
        <line x1="320" y1="180" x2="320" y2="96" class="p2-axis p2-dash"/>
        <line x1="110" y1="96" x2="320" y2="96" class="p2-axis p2-dash"/>
        <text x="300" y="204" class="p2-text" font-size="12">h = 3 m</text>
        <text x="380" y="84" class="p2-text" font-size="12">斜率 k = mg = 20 J/m</text>
        <text x="380" y="110" class="p2-green" font-size="12">E_p = 20×3 = 60 J</text>
      `)
    }
  },
  {
    key: 'kinetic-2',
    label: '例 9 · 变力做功与 F-x 图像',
    panel: {
      title: '例 9（高考常考）',
      quizTitle: '一物体在水平面上受水平力 F 作用，F 随位移 x 变化的图像为过原点的直线：x = 0 时 F = 0，x = 4 m 时 F = 10 N。物体质量为 2 kg，从静止开始运动，则 x = 4 m 时物体的速度为（　）',
      options: [
        { key: 'A', text: '2√5 m/s' },
        { key: 'B', text: '4√5 m/s' },
        { key: 'C', text: '10 m/s' },
        { key: 'D', text: '20 m/s' }
      ],
      answer: 'A',
      wrongTip: '变力做功等于 F-x 图线与 x 轴围成的面积，不是 F·x。',
      rightTip: 'W = ½×4×10 = 20 J，由 W = ½mv² 得 v = √20 = 2√5 m/s。',
      answerText: 'A',
      analysis:
        'F-x 图像与 x 轴围成的面积表示功：W = ½×4×10 = 20 J；由动能定理 W = ½mv²，20 = ½×2×v²，得 v = √20 = 2√5 m/s，A 正确。',
      steps: [
        '① 力 F 随位移线性变化，是变力，不能用 W = Fx 直接计算。',
        '② F-x 图线与 x 轴围成的三角形面积等于功：W = ½×4×10 = 20 J。',
        '③ 物体从静止开始，初动能为 0，末动能 E_k = ½×2×v² = v²。',
        '④ 由动能定理 W = ΔE_k：v² = 20，v = √20 = 2√5 m/s。',
        '⑤ 若图线在 x 轴下方，面积取负值，表示力做负功。'
      ],
      method: '变力做功两法：F-x 图像面积法（x 轴上方为正功、下方为负功）；动能定理 W变 = ΔE_k − W其他。',
      formula: 'W = F-x 图线面积；W = ΔE_k = ½mv² − ½mv₀²',
      diagramLabel: 'F-x 图像求变力做功',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="110" y1="180" x2="560" y2="180" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="110" y1="180" x2="110" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="548" y="200" class="p2-muted" font-size="12">x/m</text>
        <text x="74" y="34" class="p2-muted" font-size="12">F/N</text>
        <text x="94" y="196" class="p2-muted" font-size="12">O</text>
        <polygon points="110,180 410,180 410,60" fill="#3b82f6" opacity="0.22"/>
        <line x1="110" y1="180" x2="410" y2="60" class="p2-blue-s" stroke-width="3"/>
        <line x1="410" y1="60" x2="410" y2="180" class="p2-axis p2-dash"/>
        <text x="390" y="204" class="p2-text" font-size="12">4 m</text>
        <text x="416" y="64" class="p2-text" font-size="12">10 N</text>
        <text x="300" y="146" class="p2-blue" font-size="12">面积 = W = 20 J</text>
        <text x="440" y="100" class="p2-green" font-size="12">v = √(2W/m) = 2√5 m/s</text>
      `)
    }
  },
  {
    key: 'conservation-2',
    label: '例 12 · 单体机械能守恒（圆弧轨道）',
    panel: {
      title: '例 12（模拟题改编）',
      quizTitle: '质量为 m 的小球从光滑圆弧轨道顶端由静止滑下，轨道半径为 R，顶端与圆心等高，小球到达最低点时对轨道的压力大小为（　）',
      options: [
        { key: 'A', text: 'mg' },
        { key: 'B', text: '2mg' },
        { key: 'C', text: '3mg' },
        { key: 'D', text: '4mg' }
      ],
      answer: 'C',
      wrongTip: '下滑高度为 R，不是 2R；最低点用向心力方程求支持力，再由牛顿第三定律得压力。',
      rightTip: 'mgR = ½mv²，v² = 2gR；N − mg = mv²/R = 2mg，N = 3mg。',
      answerText: 'C',
      analysis:
        '下滑高度 h = R，机械能守恒：mgR = ½mv²，v² = 2gR；最低点 N − mg = mv²/R = 2mg，N = 3mg；由牛顿第三定律，小球对轨道压力大小为 3mg，C 正确。',
      steps: [
        '① 轨道光滑，只有重力做功，小球机械能守恒。',
        '② 顶端与圆心等高，滑到最低点下降高度 h = R：mgR = ½mv²，v² = 2gR。',
        '③ 最低点受力：支持力 N 向上、重力 mg 向下，合力提供向心力。',
        '④ N − mg = mv²/R = m·2gR/R = 2mg，N = 3mg。',
        '⑤ 由牛顿第三定律，小球对轨道压力大小等于 N = 3mg，方向竖直向下。'
      ],
      method: '机械能守恒求速度（找高度差）→ 最低点/最高点用向心力方程求支持力或拉力 → 牛顿第三定律转换压力/拉力。',
      formula: 'mgR = ½mv²；最低点 N − mg = mv²/R → N = 3mg',
      diagramLabel: '光滑圆弧轨道下滑',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M130,40 A110,110 0 0 1 240,150" fill="none" class="p2-blue-s" stroke-width="4"/>
        <circle cx="130" cy="150" r="3" class="p2-muted"/>
        <line x1="130" y1="40" x2="130" y2="150" class="p2-axis p2-dash"/>
        <line x1="130" y1="150" x2="240" y2="150" class="p2-axis p2-dash"/>
        <text x="160" y="98" class="p2-blue" font-size="12">R</text>
        <circle cx="130" cy="40" r="8" class="p2-ball"/>
        <circle cx="240" cy="150" r="8" class="p2-ball"/>
        <line x1="240" y1="150" x2="240" y2="92" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="250" y="104" class="p2-green" font-size="12">N = 3mg</text>
        <line x1="240" y1="150" x2="240" y2="200" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="250" y="192" class="p2-red" font-size="12">mg</text>
        <text x="400" y="86" class="p2-text" font-size="12">mgR = ½mv²</text>
        <text x="400" y="112" class="p2-text" font-size="12">N − mg = mv²/R = 2mg</text>
        <text x="400" y="138" class="p2-green" font-size="12">N = 3mg</text>
      `)
    }
  },
  {
    key: 'conservation-3',
    label: '例 13 · 弹簧系统机械能守恒',
    panel: {
      title: '例 13（高考常考）',
      quizTitle: '一质量为 m 的物块从距竖直弹簧上端高 h 处由静止自由下落，物块与弹簧接触后继续向下运动，弹簧的最大压缩量为 x。弹簧劲度系数为 k，重力加速度为 g，不计空气阻力，则（　）',
      options: [
        { key: 'A', text: 'mg(h + x) = ½kx²' },
        { key: 'B', text: 'mgh = ½kx²' },
        { key: 'C', text: 'mgx = ½kx²' },
        { key: 'D', text: 'mg(h + x) = kx²' }
      ],
      answer: 'A',
      wrongTip: '全过程重力势能减少量是 mg(h + x)，不是 mgh；弹簧最大压缩时物块速度为零。',
      rightTip: '系统机械能守恒：重力势能减少 mg(h+x) 等于弹性势能增加 ½kx²。',
      answerText: 'A',
      analysis:
        '从释放到弹簧压缩量最大（速度为零）的全过程，只有重力和弹簧弹力做功，系统机械能守恒：重力势能减少量等于弹簧弹性势能增加量，即 mg(h + x) = ½kx²，A 正确。',
      steps: [
        '① 研究对象：物块和弹簧组成的系统。',
        '② 全过程只有重力和弹簧弹力做功，系统机械能守恒。',
        '③ 初状态：物块静止，弹簧原长，总机械能（以最低点为势能零点）为 mg(h + x)。',
        '④ 末状态：物块速度为零，弹簧压缩 x，弹性势能 ½kx²。',
        '⑤ 由机械能守恒：mg(h + x) = ½kx²，选 A。'
      ],
      method: '弹簧系统机械能守恒：初末状态速度为零时，重力势能减少量等于弹性势能增加量；注意下落高度包括“自由下落 h + 压缩 x”，不能漏掉 x。',
      formula: 'mg(h + x) = ½kx²（最大压缩时 v = 0）',
      diagramLabel: '物块自由下落压缩弹簧',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="70" y1="188" x2="580" y2="188" class="p2-axis" stroke-width="3"/>
        <rect x="212" y="24" width="56" height="38" rx="6" class="p2-fill-blue"/>
        <text x="234" y="48" class="p2-text" font-size="12">m</text>
        <line x1="240" y1="62" x2="240" y2="108" class="p2-axis p2-dash"/>
        <text x="248" y="90" class="p2-muted" font-size="12">h（自由下落）</text>
        <line x1="200" y1="108" x2="280" y2="108" class="p2-axis p2-dash"/>
        <text x="286" y="112" class="p2-muted" font-size="11">弹簧原长</text>
        <path d="M240,108 L220,120 L260,132 L220,144 L260,156 L220,168 L240,180" fill="none" class="p2-green-s" stroke-width="3"/>
        <line x1="240" y1="180" x2="240" y2="188" class="p2-axis" stroke-width="3"/>
        <line x1="200" y1="180" x2="280" y2="180" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="286" y="184" class="p2-amber" font-size="11">最大压缩（速度为零）</text>
        <line x1="170" y1="108" x2="170" y2="180" class="p2-amber-s" stroke-width="2"/>
        <text x="144" y="148" class="p2-amber" font-size="12">x</text>
        <text x="340" y="70" class="p2-text" font-size="12">只有重力、弹力做功</text>
        <text x="340" y="96" class="p2-text" font-size="12">系统机械能守恒</text>
        <text x="340" y="122" class="p2-green" font-size="12">mg(h + x) = ½kx²</text>
        <text x="340" y="150" class="p2-muted" font-size="11">下落到最低点：v = 0，弹性势能最大</text>
      `)
    }
  },
  {
    key: 'experiment-2',
    label: '例 15 · 实验数据处理与误差',
    panel: {
      title: '例 15（实验题常考）',
      quizTitle: '在“验证机械能守恒定律”实验中，打点周期为 0.02 s。纸带上某点 P 的相邻两点间距分别为 3.80 cm 和 4.10 cm，P 点距起始点 O 的高度差为 20.0 cm，g 取 9.8 m/s²，则 P 点速度和 gh 分别为（　）',
      options: [
        { key: 'A', text: '1.98 m/s，1.96 m²/s²' },
        { key: 'B', text: '0.99 m/s，1.96 m²/s²' },
        { key: 'C', text: '1.98 m/s，0.98 m²/s²' },
        { key: 'D', text: '3.95 m/s，1.96 m²/s²' }
      ],
      answer: 'A',
      wrongTip: 'P 点速度等于相邻两点间的平均速度，即 v_P = (x₁ + x₂)/(2T)；gh 中 h 用米。',
      rightTip: 'v_P = (0.0380+0.0410)/(0.04) ≈ 1.98 m/s；gh = 9.8×0.200 = 1.96 m²/s²。',
      answerText: 'A',
      analysis:
        'v_P = (0.0380 + 0.0410)/(2×0.02) = 0.079/0.04 = 1.975 m/s ≈ 1.98 m/s，½v_P² ≈ 1.95 m²/s²；gh = 9.8×0.200 = 1.96 m²/s²；½v_P² 略小于 gh，是阻力做负功所致，在误差范围内验证了机械能守恒，A 正确。',
      steps: [
        '① P 点速度用相邻两点间的平均速度代替：v_P = (x_AP + x_PB)/(2T)。',
        '② 代入：v_P = (0.0380 + 0.0410)/(2×0.02) = 1.975 m/s ≈ 1.98 m/s。',
        '③ 计算 gh = 9.8×0.200 = 1.96 m²/s²。',
        '④ 比较：½v_P² ≈ 1.95 m²/s²，略小于 gh = 1.96 m²/s²，相差约 0.5%，在误差范围内相等。',
        '⑤ 误差主要来自空气阻力、纸带与限位孔摩擦，以及测量读数误差；应选密度大、体积小的重物。'
      ],
      method: '验证机械能守恒数据处理：vₙ = (xₙ₊₁ − xₙ₋₁)/(2T)；比较 gh 与 ½v²；阻力使 ½v² 略小于 gh；注意单位换算（cm → m）。',
      formula: 'vₙ = (xₙ₊₁ − xₙ₋₁)/(2T)，gh = ½v²',
      diagramLabel: '纸带数据测量',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="60" y="80" width="520" height="36" rx="4" class="p2-fill-panel"/>
        <circle cx="110" cy="98" r="5" class="p2-dot"/>
        <circle cx="200" cy="98" r="5" class="p2-dot"/>
        <circle cx="330" cy="98" r="5" class="p2-dot"/>
        <circle cx="470" cy="98" r="5" class="p2-dot"/>
        <text x="104" y="72" class="p2-muted" font-size="12">O</text>
        <text x="194" y="72" class="p2-muted" font-size="12">A</text>
        <text x="324" y="72" class="p2-muted" font-size="12">P</text>
        <text x="464" y="72" class="p2-muted" font-size="12">B</text>
        <line x1="200" y1="98" x2="330" y2="98" class="p2-amber-s" stroke-width="2"/>
        <line x1="330" y1="98" x2="470" y2="98" class="p2-amber-s" stroke-width="2"/>
        <text x="242" y="130" class="p2-amber" font-size="12">x_AP = 3.80 cm</text>
        <text x="382" y="130" class="p2-amber" font-size="12">x_PB = 4.10 cm</text>
        <text x="80" y="170" class="p2-text" font-size="13">v_P = (x_AP + x_PB)/(2T) = (0.0380 + 0.0410)/0.04 ≈ 1.98 m/s</text>
        <text x="80" y="194" class="p2-green" font-size="13">½v_P² ≈ 1.95 m²/s² 略小于 gh = 1.96 m²/s²（阻力做负功）</text>
      `)
    }
  },
  {
    key: 'experiment-3',
    label: '例 16 · 摆球与光电门方案',
    panel: {
      title: '例 16（模拟题改编）',
      quizTitle: '用摆球和光电门验证机械能守恒：摆球直径 d = 1.0 cm，通过光电门时间 Δt = 5.0×10⁻³ s，摆球下降高度 h = 0.20 m，g 取 10 m/s²，则（　）',
      options: [
        { key: 'A', text: '½v² = 2.0 J/kg，gh = 2.0 J/kg，验证成立' },
        { key: 'B', text: '½v² = 1.0 J/kg，gh = 2.0 J/kg，验证不成立' },
        { key: 'C', text: '½v² = 4.0 J/kg，gh = 2.0 J/kg，验证不成立' },
        { key: 'D', text: '无法计算' }
      ],
      answer: 'A',
      wrongTip: '摆球速度 v = d/Δt，注意 d 用米、Δt 用秒。',
      rightTip: 'v = 0.01/0.005 = 2 m/s，½v² = 2 J/kg；gh = 10×0.2 = 2 J/kg。',
      answerText: 'A',
      analysis:
        'v = d/Δt = 0.01/0.005 = 2 m/s，½v² = 2 J/kg；gh = 10×0.2 = 2 J/kg；两者在误差范围内相等，验证成立，A 正确。',
      steps: [
        '① 光电门测速原理：v = d/Δt（d 为摆球直径）。',
        '② 代入：v = 1.0×10⁻²/(5.0×10⁻³) = 2 m/s。',
        '③ 计算 ½v² = ½×2² = 2 J/kg。',
        '④ 计算 gh = 10×0.20 = 2 J/kg。',
        '⑤ 比较：½v² ≈ gh，在误差范围内验证了机械能守恒。'
      ],
      method: '其他方案：摆球 + 光电门用 v = d/Δt 求速度；气垫导轨 + 光电门阻力更小；验证原理仍是 mgh = ½mv²（或系统机械能守恒）。',
      formula: 'v = d/Δt，gh = ½v²',
      diagramLabel: '摆球与光电门装置',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="150" y1="20" x2="430" y2="20" class="p2-axis" stroke-width="3"/>
        <line x1="290" y1="20" x2="290" y2="80" class="p2-blue-s" stroke-width="2"/>
        <circle cx="290" cy="88" r="10" class="p2-ball"/>
        <rect x="250" y="104" width="80" height="12" rx="4" class="p2-fill-panel"/>
        <text x="340" y="114" class="p2-text" font-size="12">光电门</text>
        <circle cx="290" cy="170" r="10" class="p2-ball" opacity="0.45"/>
        <line x1="290" y1="98" x2="290" y2="160" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="298" y="140" class="p2-amber" font-size="12">h = 0.20 m</text>
        <text x="430" y="90" class="p2-text" font-size="12">v = d/Δt = 2 m/s</text>
        <text x="430" y="116" class="p2-green" font-size="12">½v² = gh = 2 J/kg</text>
      `)
    }
  },
  {
    key: 'relation-2',
    label: '例 18 · 板块模型摩擦生热',
    panel: {
      title: '例 18（高考常考）',
      quizTitle: '质量 1 kg 的滑块以 4 m/s 的初速度滑上静止在光滑水平面上的质量 1 kg 的木板，滑块与木板间动摩擦因数为 0.2，g 取 10 m/s²，滑块始终未滑离木板。则滑块与木板相对滑动的距离为（　）',
      options: [
        { key: 'A', text: '1 m' },
        { key: 'B', text: '2 m' },
        { key: 'C', text: '4 m' },
        { key: 'D', text: '8 m' }
      ],
      answer: 'B',
      wrongTip: '系统水平方向合外力为零，动量守恒求共同速度；摩擦生热 Q = μmg·Δx相对 = 系统动能减少量。',
      rightTip: 'v共 = 2 m/s；Q = ½×1×4² − ½×2×2² = 4 J；Δx = Q/(μmg) = 4/2 = 2 m。',
      answerText: 'B',
      analysis:
        '系统水平方向合外力为零，动量守恒：mv₀ = (m + M)v，v = 1×4/2 = 2 m/s；由能量守恒，摩擦生热 Q = ½mv₀² − ½(m+M)v² = 8 − 4 = 4 J；Q = μmg·Δx，Δx = 4/(0.2×1×10) = 2 m，B 正确。',
      steps: [
        '① 滑块与木板组成的系统水平方向不受外力，动量守恒：mv₀ = (m+M)v。',
        '② 解得共同速度 v = mv₀/(m+M) = 1×4/2 = 2 m/s。',
        '③ 系统减少的动能全部转化为内能：Q = ½mv₀² − ½(m+M)v² = 8 − 4 = 4 J。',
        '④ 摩擦生热 Q = f·Δx相对 = μmg·Δx。',
        '⑤ Δx = Q/(μmg) = 4/(0.2×1×10) = 2 m。'
      ],
      method: '板块模型：水平面光滑时系统动量守恒求共速；摩擦生热 Q = f·Δx相对 = 系统动能减少量；求相对位移用 Q/f。',
      formula: 'mv₀ = (m+M)v；Q = f·Δx相对 = ΔE_k损失',
      diagramLabel: '滑块滑上木板',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="160" x2="580" y2="160" class="p2-axis" stroke-width="2"/>
        <rect x="150" y="124" width="300" height="32" rx="4" class="p2-fill-panel"/>
        <text x="290" y="146" class="p2-text" font-size="12">木板 M = 1 kg</text>
        <rect x="160" y="88" width="52" height="36" rx="4" class="p2-fill-blue"/>
        <text x="174" y="112" class="p2-text" font-size="12">m</text>
        <line x1="212" y1="106" x2="290" y2="106" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="236" y="96" class="p2-green" font-size="12">v₀ = 4 m/s</text>
        <text x="380" y="76" class="p2-text" font-size="12">共速：v = 2 m/s</text>
        <text x="380" y="102" class="p2-text" font-size="12">Q = 4 J</text>
        <text x="380" y="128" class="p2-green" font-size="12">Δx相对 = Q/(μmg) = 2 m</text>
      `)
    }
  },
  {
    key: 'relation-3',
    label: '例 19 · 多过程能量守恒与弹簧',
    panel: {
      title: '例 19（高考常考）',
      quizTitle: '质量 2 kg 的物块从高 0.8 m 的光滑斜面顶端由静止滑下，进入水平面后滑行 2 m 后压缩一轻弹簧，物块与水平面间动摩擦因数 0.2（弹簧所在区域光滑，压缩过程不计摩擦），弹簧劲度系数 400 N/m，g 取 10 m/s²，则弹簧最大弹性势能和最大压缩量分别为（　）',
      options: [
        { key: 'A', text: '8 J，0.2 m' },
        { key: 'B', text: '16 J，0.2 m' },
        { key: 'C', text: '8 J，0.1 m' },
        { key: 'D', text: '16 J，0.4 m' }
      ],
      answer: 'A',
      wrongTip: '水平粗糙段有摩擦，机械能不守恒；用能量守恒：重力势能减少 = 摩擦生热 + 弹簧弹性势能。',
      rightTip: 'mgh = 16 J，摩擦生热 μmgd = 8 J，E_p = 8 J；x = √(2E_p/k) = 0.2 m。',
      answerText: 'A',
      analysis:
        'mgh = 2×10×0.8 = 16 J；水平面滑行 d = 2 m 克服摩擦做功 W_f = μmgd = 0.2×2×10×2 = 8 J；弹簧区域光滑，压缩过程无摩擦，由能量守恒，弹簧最大弹性势能 E_p = mgh − W_f = 16 − 8 = 8 J；由 E_p = ½kx² 得 x = √(2×8/400) = 0.2 m，A 正确。',
      steps: [
        '① 斜面光滑：下滑过程机械能守恒，到达水平面速度 v = √(2gh) = 4 m/s。',
        '② 水平面粗糙段滑行 d = 2 m，摩擦力做负功：W_f = μmgd = 0.2×2×10×2 = 8 J。',
        '③ 弹簧所在区域光滑，压缩过程不计摩擦；弹簧压缩到最短时物块速度为零，由能量守恒：mgh = W_f + E_p。',
        '④ E_p = 16 − 8 = 8 J。',
        '⑤ 由 E_p = ½kx²：x = √(2E_p/k) = √(16/400) = 0.2 m。'
      ],
      method: '多过程能量问题：分阶段找能量转化（斜面：势能→动能；水平面：动能→内能+弹性势能）；有摩擦时机械能不守恒，用能量守恒或功能关系列式，并明确摩擦力在哪一段做功。',
      formula: 'mgh = μmgd + ½kx²（压缩弹簧过程无摩擦）',
      diagramLabel: '斜面—水平面—弹簧多过程',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <polygon points="70,48 290,178 70,178" class="p2-fill-panel"/>
        <line x1="70" y1="48" x2="290" y2="178" class="p2-axis" stroke-width="2.5"/>
        <line x1="290" y1="178" x2="600" y2="178" class="p2-axis" stroke-width="2.5"/>
        <line x1="70" y1="48" x2="70" y2="178" class="p2-axis p2-dash"/>
        <text x="78" y="124" class="p2-muted" font-size="12">h = 0.8 m</text>
        <text x="130" y="88" class="p2-green" font-size="11">光滑斜面</text>
        <circle cx="86" cy="58" r="7" class="p2-ball"/>
        <circle cx="322" cy="164" r="8" class="p2-ball"/>
        <line x1="322" y1="164" x2="420" y2="164" class="p2-arrow p2-blue-s" marker-end="url(#p2a-blue)"/>
        <line x1="290" y1="194" x2="446" y2="194" class="p2-amber-s" stroke-width="2"/>
        <text x="300" y="202" class="p2-amber" font-size="11">d = 2 m（粗糙，μ = 0.2）</text>
        <path d="M446,164 L462,150 L478,178 L494,150 L510,178 L526,150 L542,178 L558,150 L574,164" fill="none" class="p2-green-s" stroke-width="3"/>
        <line x1="574" y1="144" x2="574" y2="178" class="p2-axis" stroke-width="4"/>
        <line x1="586" y1="178" x2="586" y2="202" class="p2-axis" stroke-width="2"/>
        <text x="450" y="136" class="p2-green" font-size="11">弹簧区光滑</text>
        <text x="334" y="42" class="p2-text" font-size="12">mgh = 16 J</text>
        <text x="334" y="66" class="p2-text" font-size="12">W_f = μmgd = 8 J</text>
        <text x="334" y="90" class="p2-green" font-size="12">E_p = 8 J，x = 0.2 m</text>
      `)
    }
  }
]

const tab = ref(props.initialTab && tabs.some((t) => t.key === props.initialTab) ? props.initialTab : 'work')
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
      <span class="title">机械能 · 例题精讲</span>
      <span class="sub">功与功率、机车启动、势能、动能定理、机械能守恒、验证实验与传送带能量</span>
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
