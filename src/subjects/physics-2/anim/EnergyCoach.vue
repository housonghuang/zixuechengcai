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
        <line x1="90" y1="40" x2="90" y2="190" class="p2-axis" stroke-width="2"/>
        <line x1="90" y1="190" x2="560" y2="190" class="p2-axis" stroke-width="2"/>
        <circle cx="90" cy="40" r="7" class="p2-ball"/>
        <line x1="90" y1="40" x2="180" y2="40" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="130" y="30" class="p2-green" font-size="12">v₀ = 10 m/s</text>
        <path d="M90,40 Q300,40 450,180" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="450" cy="180" r="7" class="p2-ball"/>
        <line x1="450" y1="180" x2="540" y2="180" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <line x1="450" y1="180" x2="450" y2="110" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="460" y="120" class="p2-amber" font-size="12">v_y = gt</text>
        <line x1="90" y1="40" x2="90" y2="190" class="p2-axis p2-dash"/>
        <text x="42" y="120" class="p2-text" font-size="12">h = 5 m</text>
        <text x="460" y="60" class="p2-text" font-size="13">mgh = ½mv² − ½mv₀²</text>
        <text x="460" y="86" class="p2-green" font-size="13">v = 10√2 m/s</text>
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
        <line x1="280" y1="98" x2="390" y2="98" class="p2-amber-s" stroke-width="2"/>
        <line x1="390" y1="98" x2="500" y2="98" class="p2-amber-s" stroke-width="2"/>
        <text x="310" y="130" class="p2-amber" font-size="12">x₁</text>
        <text x="430" y="130" class="p2-amber" font-size="12">x₂</text>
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
        <line x1="130" y1="170" x2="250" y2="170" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="160" y="192" class="p2-amber" font-size="12">x物 = 1.5 m</text>
        <line x1="130" y1="206" x2="370" y2="206" class="p2-blue-s" stroke-width="2" marker-end="url(#p2a-blue)"/>
        <text x="280" y="220" class="p2-blue" font-size="12">x带 = 3 m</text>
        <text x="400" y="70" class="p2-text" font-size="13">Δx = 1.5 m，Q = fΔx = 4.5 J</text>
        <text x="400" y="96" class="p2-green" font-size="13">ΔE电 = 4.5 + 4.5 = 9 J</text>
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
