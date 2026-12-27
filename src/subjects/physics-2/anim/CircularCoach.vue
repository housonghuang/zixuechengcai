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
    key: 'transmission',
    label: '例 1 · 传动装置比较',
    panel: {
      title: '例 1（名校期中常考）',
      quizTitle: '两轮通过不打滑的皮带传动，大轮半径为 2R，小轮半径为 R。a 为大轮边缘上一点，b 为小轮边缘上一点，c 为小轮上到轴距离为 R/2 的一点，则 a、b、c 三点向心加速度大小之比为（　）',
      options: [
        { key: 'A', text: '1 : 2 : 1' },
        { key: 'B', text: '2 : 2 : 1' },
        { key: 'C', text: '1 : 4 : 1' },
        { key: 'D', text: '2 : 4 : 1' }
      ],
      answer: 'A',
      wrongTip: '先分清哪两点线速度相同（皮带）、哪两点角速度相同（同轴）。',
      rightTip: '皮带边缘 v 相同，同轴 ω 相同，再用 a = vω。',
      answerText: 'A',
      analysis:
        '皮带不打滑，v_a = v_b；小轮与大轮半径比 1 : 2，由 v = ωr 得 ω_b = 2ω_a；c 与 b 同轴，ω_c = ω_b = 2ω_a，v_c = ω_c·(R/2) = v_b/2。由 a = vω 得 a_a : a_b : a_c = (v_aω_a) : (v_bω_b) : (v_cω_c) = 1 : 2 : 1，A 正确。',
      steps: [
        '① 皮带传动（不打滑）：两轮边缘线速度大小相等，v_a = v_b。',
        '② 大轮半径 2R、小轮半径 R：ω_a : ω_b = r_b : r_a = 1 : 2，所以 ω_b = 2ω_a。',
        '③ b、c 同轴：ω_c = ω_b = 2ω_a；v_c = ω_c·(R/2) = (2ω_a)(R/2) = ω_a R = v_b/2。',
        '④ 用 a = vω：a_a = v_aω_a，a_b = v_a·2ω_a = 2a_a，a_c = (v_a/2)·2ω_a = a_a。',
        '⑤ 所以 a_a : a_b : a_c = 1 : 2 : 1，选 A。'
      ],
      method: '传动问题三步：找同轴（ω 相同）、找皮带/齿轮边缘（v 相同）；再用 v = ωr、a = v²/r = ω²r = vω 比较。',
      formula: '皮带：v 相同；同轴：ω 相同；a = v²/r = ω²r',
      diagramLabel: '皮带传动与同轴转动',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="200" cy="115" r="72" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="200" cy="115" r="6" class="p2-dot"/>
        <circle cx="460" cy="115" r="36" fill="none" class="p2-green-s" stroke-width="3"/>
        <circle cx="460" cy="115" r="6" class="p2-dot"/>
        <path d="M200,43 L460,79" class="p2-axis" stroke-width="2"/>
        <path d="M200,187 L460,151" class="p2-axis" stroke-width="2"/>
        <circle cx="200" cy="43" r="5" class="p2-amber"/>
        <text x="180" y="34" class="p2-amber" font-size="12">a</text>
        <circle cx="460" cy="79" r="5" class="p2-amber"/>
        <text x="470" y="72" class="p2-amber" font-size="12">b</text>
        <circle cx="460" cy="97" r="5" class="p2-purple"/>
        <text x="470" y="102" class="p2-purple" font-size="12">c（r = R/2）</text>
        <text x="160" y="208" class="p2-blue" font-size="12">大轮半径 2R</text>
        <text x="440" y="208" class="p2-green" font-size="12">小轮半径 R</text>
        <text x="300" y="48" class="p2-muted" font-size="12">皮带：v 相同</text>
      `)
    }
  },
  {
    key: 'basic',
    label: '例 2 · 圆周运动参量计算',
    panel: {
      title: '例 2（基础常考）',
      quizTitle: '某质点做匀速圆周运动，半径为 0.2 m，转速为 30 r/min，则其线速度大小为（　）',
      options: [
        { key: 'A', text: '0.1π m/s' },
        { key: 'B', text: '0.2π m/s' },
        { key: 'C', text: '0.4π m/s' },
        { key: 'D', text: '2π m/s' }
      ],
      answer: 'B',
      wrongTip: '先把转速单位换算成 r/s，再用 ω = 2πn、v = ωr。',
      rightTip: 'n = 0.5 r/s，ω = π rad/s，v = 0.2π m/s。',
      answerText: 'B',
      analysis: 'n = 30 r/min = 0.5 r/s，ω = 2πn = π rad/s，v = ωr = π×0.2 = 0.2π m/s ≈ 0.63 m/s，B 正确。',
      steps: [
        '① 单位换算：30 r/min = 30/60 r/s = 0.5 r/s。',
        '② 角速度 ω = 2πn = 2π×0.5 = π rad/s。',
        '③ 线速度 v = ωr = π×0.2 = 0.2π m/s。',
        '④ 周期 T = 2π/ω = 2 s，可用来检查：v = 2πr/T = 2π×0.2/2 = 0.2π m/s。',
        '⑤ 注意公式中 n 的单位是 r/s，若给 r/min 要先除以 60。'
      ],
      method: '圆周运动参量换算链：n（r/s）→ ω = 2πn → v = ωr = 2πr/T；遇到 r/min 先换算为 r/s。',
      formula: 'ω = 2πn = 2π/T，v = ωr = 2πr/T',
      diagramLabel: '匀速圆周运动参量',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="260" cy="110" r="76" fill="none" class="p2-axis" stroke-width="2" stroke-dasharray="6 5"/>
        <circle cx="260" cy="110" r="6" class="p2-dot"/>
        <line x1="260" y1="110" x2="316" y2="56" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="316" cy="56" r="7" class="p2-ball"/>
        <line x1="316" y1="56" x2="366" y2="108" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="356" y="124" class="p2-green" font-size="12">v（切线方向）</text>
        <text x="276" y="78" class="p2-blue" font-size="12">r = 0.2 m</text>
        <path d="M260,110 L316,56" class="p2-axis"/>
        <path d="M290,110 A30,30 0 0 0 281,89" fill="none" class="p2-amber-s" stroke-width="2"/>
        <text x="294" y="102" class="p2-amber" font-size="12">θ</text>
        <text x="440" y="90" class="p2-text" font-size="13">n = 30 r/min = 0.5 r/s</text>
        <text x="440" y="116" class="p2-text" font-size="13">ω = 2πn = π rad/s</text>
        <text x="440" y="142" class="p2-green" font-size="13">v = ωr = 0.2π m/s</text>
      `)
    }
  },
  {
    key: 'force',
    label: '例 3 · 向心力来源（圆锥摆）',
    panel: {
      title: '例 3（高考常考）',
      quizTitle: '长为 0.5 m 的细绳一端固定，另一端系一小球在水平面内做圆锥摆运动，绳与竖直方向夹角为 37°，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则小球的角速度为（　）',
      options: [
        { key: 'A', text: '2.5 rad/s' },
        { key: 'B', text: '4 rad/s' },
        { key: 'C', text: '5 rad/s' },
        { key: 'D', text: '10 rad/s' }
      ],
      answer: 'C',
      wrongTip: '圆锥摆的半径是 r = L sinθ，不是绳长 L。',
      rightTip: '竖直方向 T cosθ = mg，水平方向 mg tanθ = mω²L sinθ。',
      answerText: 'C',
      analysis:
        'mg tan37° = mω²L sin37°，ω = √(g/(L cos37°)) = √(10/(0.5×0.8)) = √25 = 5 rad/s，C 正确。',
      steps: [
        '① 受力分析：小球受重力 mg 和绳拉力 T，两力合力水平指向圆心提供向心力。',
        '② 竖直方向平衡：T cos37° = mg。',
        '③ 水平方向：F向 = T sin37° = mg tan37°。',
        '④ 圆周半径 r = L sin37° = 0.5×0.6 = 0.3 m；由 mg tan37° = mω²r 得 ω = √(g tan37°/r) = √(10×0.75/0.3) = √25 = 5 rad/s。',
        '⑤ 也可直接用 ω = √(g/(L cosθ)) = √(10/(0.5×0.8)) = 5 rad/s。'
      ],
      method: '圆锥摆：竖直方向 T cosθ = mg，水平方向 mg tanθ = mω²L sinθ；半径 r = L sinθ，周期 T = 2π√(L cosθ/g)。',
      formula: 'r = L sinθ，mg tanθ = mω²r，ω = √(g/(L cosθ))',
      diagramLabel: '圆锥摆受力与圆周半径',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="150" y1="20" x2="430" y2="20" class="p2-axis" stroke-width="3"/>
        <circle cx="290" cy="20" r="6" class="p2-dot"/>
        <line x1="290" y1="20" x2="370" y2="130" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="370" cy="130" r="10" class="p2-ball"/>
        <ellipse cx="290" cy="130" rx="80" ry="22" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
        <line x1="290" y1="130" x2="370" y2="130" class="p2-axis" stroke-dasharray="4 4"/>
        <text x="322" y="150" class="p2-muted" font-size="12">r = L sinθ</text>
        <line x1="370" y1="130" x2="370" y2="200" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="380" y="192" class="p2-red" font-size="12">mg</text>
        <line x1="370" y1="130" x2="318" y2="59" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="322" y="54" class="p2-green" font-size="12">T（沿绳）</text>
        <line x1="370" y1="130" x2="318" y2="130" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="282" y="152" class="p2-amber" font-size="12">F向 = mg tanθ</text>
        <line x1="290" y1="20" x2="290" y2="130" class="p2-axis" stroke-dasharray="3 4"/>
        <text x="296" y="74" class="p2-muted" font-size="12">θ = 37°</text>
        <text x="480" y="80" class="p2-text" font-size="13">T cosθ = mg</text>
        <text x="480" y="106" class="p2-text" font-size="13">T sinθ = mω²r</text>
        <text x="480" y="132" class="p2-amber" font-size="13">ω = 5 rad/s</text>
      `)
    }
  },
  {
    key: 'accel',
    label: '例 4 · 向心加速度与传动',
    panel: {
      title: '例 4（基础常考）',
      quizTitle: '皮带传动（不打滑）的两个轮子半径之比 r₁ : r₂ = 2 : 1，则两轮边缘上点的向心加速度大小之比 a₁ : a₂ 为（　）',
      options: [
        { key: 'A', text: '2 : 1' },
        { key: 'B', text: '1 : 2' },
        { key: 'C', text: '4 : 1' },
        { key: 'D', text: '1 : 4' }
      ],
      answer: 'B',
      wrongTip: '皮带传动边缘线速度相同，应该用 a = v²/r。',
      rightTip: 'v 相同，a 与 r 成反比。',
      answerText: 'B',
      analysis: '皮带不打滑，两轮边缘线速度大小相同，由 a = v²/r 得 a₁ : a₂ = r₂ : r₁ = 1 : 2，B 正确。',
      steps: [
        '① 皮带不打滑：两轮边缘线速度大小相等，v₁ = v₂ = v。',
        '② 向心加速度 a = v²/r。',
        '③ a₁ : a₂ = (v²/r₁) : (v²/r₂) = r₂ : r₁。',
        '④ 代入 r₁ : r₂ = 2 : 1，得 a₁ : a₂ = 1 : 2，选 B。',
        '⑤ 若是同轴转动（ω 相同），则用 a = ω²r，a 与 r 成正比，注意区分。'
      ],
      method: '向心加速度比例：v 相同（皮带/齿轮）用 a = v²/r，a ∝ 1/r；ω 相同（同轴）用 a = ω²r，a ∝ r。',
      formula: 'v 相同：a ∝ 1/r；ω 相同：a ∝ r',
      diagramLabel: '皮带传动向心加速度比较',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="190" cy="110" r="70" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="440" cy="110" r="35" fill="none" class="p2-green-s" stroke-width="3"/>
        <line x1="190" y1="40" x2="440" y2="75" class="p2-axis" stroke-width="2"/>
        <line x1="190" y1="180" x2="440" y2="145" class="p2-axis" stroke-width="2"/>
        <circle cx="190" cy="40" r="6" class="p2-amber"/>
        <circle cx="440" cy="75" r="6" class="p2-amber"/>
        <line x1="190" y1="40" x2="190" y2="110" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <line x1="440" y1="75" x2="440" y2="110" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="80" y="200" class="p2-blue" font-size="12">r₁ = 2r</text>
        <text x="430" y="200" class="p2-green" font-size="12">r₂ = r</text>
        <text x="260" y="42" class="p2-muted" font-size="12">v 相同（皮带）</text>
        <text x="260" y="202" class="p2-amber" font-size="12">a = v²/r → a₁ : a₂ = 1 : 2</text>
      `)
    }
  },
  {
    key: 'vertical',
    label: '例 5 · 竖直面轻杆模型',
    panel: {
      title: '例 5（高考常考）',
      quizTitle: '长 0.5 m 的轻杆一端固定，另一端系一质量 1 kg 的小球，小球在竖直平面内做圆周运动，通过最高点时速度为 1 m/s，g 取 10 m/s²，则此时轻杆对小球的作用力为（　）',
      options: [
        { key: 'A', text: '8 N，方向向上' },
        { key: 'B', text: '8 N，方向向下' },
        { key: 'C', text: '2 N，方向向上' },
        { key: 'D', text: '2 N，方向向下' }
      ],
      answer: 'A',
      wrongTip: '先比较 v² 与 gL，判断杆提供支持力还是拉力。',
      rightTip: 'v² = 1 < gL = 5，杆提供向上的支持力。',
      answerText: 'A',
      analysis:
        'v² = 1 < gL = 5，重力大于所需向心力，杆对球提供向上的支持力：mg − N = mv²/L，N = 10 − 1×1/0.5 = 8 N，方向向上，A 正确。',
      steps: [
        '① 轻杆最高点临界速度 v_min = 0（杆可提供支持力）。',
        '② 比较：v² = 1，gL = 10×0.5 = 5，v² < gL，所需向心力 mv²/L = 2 N < mg = 10 N。',
        '③ 重力大于所需向心力，杆必须提供向上的支持力 N。',
        '④ 列式：mg − N = mv²/L，N = 10 − 2 = 8 N，方向向上。',
        '⑤ 若 v² > gL（v > √5 m/s），杆对球提供向下的拉力；v = √5 m/s 时杆无作用力。'
      ],
      method: '竖直面圆周：轻绳模型最高点 v ≥ √(gL)；轻杆/管道模型最高点 v ≥ 0。先比较 v² 与 gL，再列 mg ± N = mv²/L。',
      formula: '最高点：mg ± N = mv²/L；v² < gL 时 N 向上，v² > gL 时 N 向下',
      diagramLabel: '轻杆模型最高点受力',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="280" cy="110" r="78" fill="none" class="p2-axis" stroke-width="2" stroke-dasharray="6 5"/>
        <circle cx="280" cy="110" r="6" class="p2-dot"/>
        <line x1="280" y1="110" x2="280" y2="32" class="p2-blue-s" stroke-width="4"/>
        <circle cx="280" cy="32" r="11" class="p2-ball"/>
        <line x1="280" y1="32" x2="280" y2="84" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="292" y="74" class="p2-red" font-size="12">mg</text>
        <line x1="280" y1="32" x2="280" y2="8" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="292" y="16" class="p2-green" font-size="12">N（向上支持）</text>
        <text x="420" y="76" class="p2-text" font-size="13">v = 1 m/s，L = 0.5 m</text>
        <text x="420" y="102" class="p2-text" font-size="13">v² = 1 &lt; gL = 5</text>
        <text x="420" y="128" class="p2-green" font-size="13">N = mg − mv²/L = 8 N</text>
        <text x="420" y="154" class="p2-muted" font-size="12">轻杆模型：v_min = 0</text>
      `)
    }
  },
  {
    key: 'horizontal',
    label: '例 6 · 圆筒内壁临界',
    panel: {
      title: '例 6（模拟题改编）',
      quizTitle: '物块紧贴竖直圆筒内壁随圆筒一起绕竖直轴匀速转动而不滑下，物块到轴的距离 r = 0.2 m，物块与筒壁间动摩擦因数 μ = 0.5，最大静摩擦力等于滑动摩擦力，g 取 10 m/s²，则圆筒角速度至少为（　）',
      options: [
        { key: 'A', text: '5 rad/s' },
        { key: 'B', text: '10 rad/s' },
        { key: 'C', text: '20 rad/s' },
        { key: 'D', text: '2.5 rad/s' }
      ],
      answer: 'B',
      wrongTip: '筒壁支持力提供向心力，竖直方向静摩擦力平衡重力。',
      rightTip: 'mg ≤ μN = μmω²r，解出 ω 的最小值。',
      answerText: 'B',
      analysis:
        'N = mω²r，mg ≤ μN = μmω²r，ω ≥ √(g/(μr)) = √(10/(0.5×0.2)) = √100 = 10 rad/s，B 正确。',
      steps: [
        '① 水平方向：筒壁对物块的支持力提供向心力，N = mω²r。',
        '② 竖直方向：物块不滑下，静摩擦力平衡重力，f = mg。',
        '③ 不滑下条件：f ≤ f_max = μN，即 mg ≤ μmω²r。',
        '④ 解得 ω² ≥ g/(μr) = 10/(0.5×0.2) = 100，ω ≥ 10 rad/s。',
        '⑤ 所以圆筒角速度至少为 10 rad/s，选 B。'
      ],
      method: '圆筒/漏斗临界：分清哪个力提供向心力、哪个力平衡重力；由 f ≤ μN 或 N ≥ 0 列不等式求角速度范围。',
      formula: 'N = mω²r，mg ≤ μN → ω ≥ √(g/(μr))',
      diagramLabel: '圆筒内壁物块受力',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="130" y1="26" x2="130" y2="194" class="p2-axis" stroke-width="3"/>
        <line x1="410" y1="26" x2="410" y2="194" class="p2-axis" stroke-width="3"/>
        <ellipse cx="270" cy="40" rx="140" ry="20" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
        <rect x="372" y="92" width="36" height="36" rx="4" class="p2-fill-blue"/>
        <line x1="372" y1="110" x2="288" y2="110" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="300" y="100" class="p2-green" font-size="12">N = mω²r</text>
        <line x1="390" y1="128" x2="390" y2="180" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="398" y="170" class="p2-red" font-size="12">mg</text>
        <line x1="390" y1="92" x2="390" y2="46" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="398" y="60" class="p2-amber" font-size="12">f</text>
        <line x1="270" y1="110" x2="372" y2="110" class="p2-axis" stroke-dasharray="4 4"/>
        <text x="300" y="132" class="p2-muted" font-size="12">r = 0.2 m</text>
        <text x="460" y="96" class="p2-text" font-size="13">f = mg ≤ μN</text>
        <text x="460" y="122" class="p2-text" font-size="13">N = mω²r</text>
        <text x="460" y="148" class="p2-green" font-size="13">ω ≥ 10 rad/s</text>
      `)
    }
  },
  {
    key: 'car',
    label: '例 7 · 拱形桥临界',
    panel: {
      title: '例 7（基础常考）',
      quizTitle: '一辆质量 1000 kg 的汽车以某一速度通过半径为 40 m 的拱形桥最高点时，恰好对桥面没有压力，g 取 10 m/s²，则汽车的速度为（　）',
      options: [
        { key: 'A', text: '10 m/s' },
        { key: 'B', text: '20 m/s' },
        { key: 'C', text: '30 m/s' },
        { key: 'D', text: '40 m/s' }
      ],
      answer: 'B',
      wrongTip: '恰好对桥面无压力时，重力恰好提供向心力。',
      rightTip: 'mg = mv²/r，v = √(gr)。',
      answerText: 'B',
      analysis: '恰好对桥面无压力时 N = 0，mg = mv²/r，v = √(gr) = √(10×40) = 20 m/s，B 正确。',
      steps: [
        '① 汽车在拱形桥最高点受重力 mg 和桥面支持力 N。',
        '② 向心力：mg − N = mv²/r。',
        '③ 恰好无压力：N = 0，mg = mv²/r。',
        '④ v = √(gr) = √(10×40) = 20 m/s。',
        '⑤ 若 v > 20 m/s，汽车将腾空，非常危险，所以拱形桥要限速。'
      ],
      method: '拱形桥最高点：mg − N = mv²/r，N < mg（失重），临界速度 v = √(gr)；凹形桥最低点：N − mg = mv²/r，N > mg（超重）。',
      formula: '拱桥：mg − N = mv²/r；N = 0 时 v = √(gr)',
      diagramLabel: '汽车过拱形桥最高点',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M80,190 Q280,20 480,190" fill="none" class="p2-axis" stroke-width="4"/>
        <rect x="240" y="52" width="80" height="34" rx="8" class="p2-fill-blue"/>
        <circle cx="262" cy="90" r="10" class="p2-panel" stroke-width="2"/>
        <circle cx="298" cy="90" r="10" class="p2-panel" stroke-width="2"/>
        <line x1="280" y1="52" x2="280" y2="10" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="292" y="26" class="p2-green" font-size="12">N</text>
        <line x1="280" y1="86" x2="280" y2="150" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="292" y="140" class="p2-red" font-size="12">mg</text>
        <line x1="280" y1="120" x2="280" y2="190" class="p2-axis p2-dash"/>
        <text x="290" y="170" class="p2-muted" font-size="12">r = 40 m</text>
        <text x="500" y="86" class="p2-text" font-size="13">mg − N = mv²/r</text>
        <text x="500" y="112" class="p2-text" font-size="13">N = 0 时</text>
        <text x="500" y="138" class="p2-green" font-size="13">v = √(gr) = 20 m/s</text>
      `)
    }
  },
  {
    key: 'comprehensive',
    label: '例 8 · 圆周与平抛结合',
    panel: {
      title: '例 8（高考常考）',
      quizTitle: '小球从半径 R = 0.4 m 的四分之一光滑圆弧轨道顶端由静止滑下，从轨道底端水平飞出，轨道底端距水平地面高 h = 0.8 m，g 取 10 m/s²，不计空气阻力，则小球落地点到飞出点的水平距离为（　）',
      options: [
        { key: 'A', text: '0.4√2 m' },
        { key: 'B', text: '0.8√2 m' },
        { key: 'C', text: '1.6 m' },
        { key: 'D', text: '0.8 m' }
      ],
      answer: 'B',
      wrongTip: '先由机械能守恒求底端速度，再按平抛求时间与水平距离。',
      rightTip: 'v = √(2gR)，t = √(2h/g)，x = vt。',
      answerText: 'B',
      analysis:
        '下滑过程机械能守恒：mgR = ½mv²，v = √(2gR) = √8 = 2√2 m/s；平抛时间 t = √(2h/g) = √(2×0.8/10) = 0.4 s；水平距离 x = vt = 2√2×0.4 = 0.8√2 m ≈ 1.13 m，B 正确。',
      steps: [
        '① 圆弧光滑，只有重力做功，机械能守恒：mgR = ½mv²。',
        '② v = √(2gR) = √(2×10×0.4) = √8 = 2√2 m/s，方向水平。',
        '③ 离开轨道后做平抛运动，竖直方向 h = ½gt²，t = √(2h/g) = 0.4 s。',
        '④ 水平方向匀速：x = vt = 2√2×0.4 = 0.8√2 m。',
        '⑤ 连接点速度是桥梁：圆周最低点速度 = 平抛初速度。'
      ],
      method: '圆周 + 平抛：在轨道末端找速度（机械能守恒或动能定理求大小，沿切线定方向），之后按平抛分解求时间、水平位移、落地速度。',
      formula: 'mgR = ½mv²，h = ½gt²，x = vt',
      diagramLabel: '圆弧轨道与平抛衔接',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M120,40 Q120,130 210,130" fill="none" class="p2-blue-s" stroke-width="4"/>
        <line x1="120" y1="40" x2="120" y2="130" class="p2-axis p2-dash"/>
        <line x1="120" y1="130" x2="210" y2="130" class="p2-axis p2-dash"/>
        <text x="146" y="84" class="p2-blue" font-size="12">R = 0.4 m</text>
        <circle cx="120" cy="40" r="8" class="p2-ball"/>
        <line x1="210" y1="130" x2="430" y2="130" class="p2-axis" stroke-width="3"/>
        <circle cx="210" cy="130" r="8" class="p2-ball"/>
        <line x1="210" y1="130" x2="280" y2="130" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="238" y="120" class="p2-green" font-size="12">v = 2√2 m/s</text>
        <path d="M210,130 Q320,130 360,190" fill="none" class="p2-blue-s" stroke-width="2.5" stroke-dasharray="5 4"/>
        <line x1="360" y1="130" x2="360" y2="190" class="p2-axis p2-dash"/>
        <line x1="210" y1="190" x2="360" y2="190" class="p2-amber-s" stroke-width="2"/>
        <text x="270" y="208" class="p2-amber" font-size="12">x = 0.8√2 m</text>
        <text x="366" y="164" class="p2-muted" font-size="12">h = 0.8 m</text>
        <circle cx="360" cy="190" r="7" class="p2-dot"/>
      `)
    }
  },
  {
    key: 'bike',
    label: '例 3 · 自行车传动与钟表',
    panel: {
      title: '例 3（模拟题改编）',
      quizTitle: '自行车大齿轮有 45 齿，小齿轮有 15 齿，后轮半径为 0.33 m。若大齿轮转速为 1 r/s，链条不打滑，则后轮边缘的线速度约为（　）',
      options: [
        { key: 'A', text: '0.66π m/s' },
        { key: 'B', text: '1.32π m/s' },
        { key: 'C', text: '1.98π m/s' },
        { key: 'D', text: '2.64π m/s' }
      ],
      answer: 'C',
      wrongTip: '大、小齿轮通过链条传动，边缘线速度相同，齿数比等于半径比。',
      rightTip: 'ω小 = 3ω大 = 6π rad/s，后轮与小齿轮同轴，v = ω小R = 1.98π m/s。',
      answerText: 'C',
      analysis:
        '大、小齿轮边缘线速度相同，齿数比等于半径比：ω大×45 = ω小×15，ω小 = 3ω大 = 3×2π = 6π rad/s；后轮与小齿轮同轴，ω后 = 6π rad/s，v = ω后R = 6π×0.33 = 1.98π m/s ≈ 6.22 m/s，C 正确。',
      steps: [
        '① 大齿轮转速 n = 1 r/s，ω大 = 2πn = 2π rad/s。',
        '② 链条传动：大、小齿轮边缘线速度相同，ω大·r大 = ω小·r小，齿数比 45 : 15 = 3 : 1，所以 ω小 = 3ω大 = 6π rad/s。',
        '③ 小齿轮与后轮同轴转动：ω后 = ω小 = 6π rad/s。',
        '④ 后轮边缘线速度：v = ω后R = 6π×0.33 = 1.98π m/s。',
        '⑤ 钟表时针、分针、秒针周期分别为 12 h、1 h、1 min，角速度比 1 : 12 : 720。'
      ],
      method: '传动问题：链条/皮带连接看边缘线速度相同（ω₁r₁ = ω₂r₂），同轴连接看角速度相同；再用 v = ωr、ω = 2πn。',
      formula: '链条：ω₁r₁ = ω₂r₂；同轴：ω 相同；v = ωr = 2πrn',
      diagramLabel: '自行车齿轮与后轮传动',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="150" cy="110" r="56" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="380" cy="110" r="24" fill="none" class="p2-green-s" stroke-width="3"/>
        <circle cx="380" cy="110" r="78" fill="none" class="p2-amber-s" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="150" y1="54" x2="380" y2="86" class="p2-axis" stroke-width="2"/>
        <line x1="150" y1="166" x2="380" y2="134" class="p2-axis" stroke-width="2"/>
        <circle cx="150" cy="110" r="5" class="p2-dot"/>
        <circle cx="380" cy="110" r="5" class="p2-dot"/>
        <text x="90" y="200" class="p2-blue" font-size="12">大齿轮 45 齿</text>
        <text x="330" y="200" class="p2-green" font-size="12">小齿轮 15 齿</text>
        <text x="470" y="90" class="p2-amber" font-size="12">后轮 R = 0.33 m</text>
        <text x="470" y="116" class="p2-text" font-size="12">v = 1.98π m/s</text>
      `)
    }
  },
  {
    key: 'disc-force',
    label: '例 5 · 水平转盘的向心力',
    panel: {
      title: '例 5（基础常考）',
      quizTitle: '质量 1 kg 的物块放在水平转盘上，到转轴的距离为 0.2 m，随转盘以 5 rad/s 的角速度做匀速圆周运动，则物块所需向心力的大小及来源分别是（　）',
      options: [
        { key: 'A', text: '5 N，静摩擦力' },
        { key: 'B', text: '5 N，重力' },
        { key: 'C', text: '1 N，静摩擦力' },
        { key: 'D', text: '25 N，绳的拉力' }
      ],
      answer: 'A',
      wrongTip: '物块随转盘一起转动，向心力由指向圆心的静摩擦力提供。',
      rightTip: 'F = mω²r = 1×25×0.2 = 5 N，由静摩擦力提供。',
      answerText: 'A',
      analysis:
        '物块随转盘一起匀速转动，竖直方向重力与支持力平衡，水平方向由指向圆心的静摩擦力提供向心力：F = mω²r = 1×5²×0.2 = 5 N，A 正确。',
      steps: [
        '① 受力分析：重力、支持力平衡；水平方向只受静摩擦力。',
        '② 物块做匀速圆周运动，静摩擦力指向圆心提供向心力。',
        '③ 计算：F = mω²r = 1×5²×0.2 = 5 N。',
        '④ 静摩擦力最大值决定临界角速度：ω_max = √(μg/r)。',
        '⑤ 向心力是效果力，受力分析时只画静摩擦力，不另画向心力。'
      ],
      method: '向心力来源分析：先找圆周运动的平面和圆心，再看向半径方向的合力由哪个实际力提供（转盘—静摩擦，圆锥摆—重力与拉力合力，漏斗—支持力分量）。',
      formula: 'F = mω²r = mv²/r；转盘：f = mω²r',
      diagramLabel: '水平转盘上物块的向心力',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <ellipse cx="300" cy="120" rx="190" ry="66" fill="none" class="p2-axis" stroke-width="2"/>
        <line x1="300" y1="60" x2="300" y2="180" class="p2-axis p2-dash"/>
        <rect x="410" y="102" width="42" height="32" rx="4" class="p2-fill-blue"/>
        <line x1="410" y1="120" x2="320" y2="120" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="330" y="110" class="p2-amber" font-size="12">f = 5 N</text>
        <text x="300" y="204" class="p2-muted" font-size="12">转轴</text>
        <text x="430" y="80" class="p2-text" font-size="12">r = 0.2 m</text>
        <text x="470" y="140" class="p2-text" font-size="13">F = mω²r = 5 N</text>
      `)
    }
  },
  {
    key: 'funnel',
    label: '例 6 · 圆锥筒内壁的向心力',
    panel: {
      title: '例 6（名校期中常考）',
      quizTitle: '光滑圆锥筒内壁与竖直方向的夹角为 θ，一物块在筒内距轴线 r 处随筒一起在水平面内做匀速圆周运动，重力加速度为 g，则所需向心力的来源和角速度分别为（　）',
      options: [
        { key: 'A', text: '支持力的水平分量，ω = √(g/(r tanθ))' },
        { key: 'B', text: '重力，ω = √(g/r)' },
        { key: 'C', text: '静摩擦力，ω = √(μg/r)' },
        { key: 'D', text: '支持力的竖直分量，ω = √(gr tanθ)' }
      ],
      answer: 'A',
      wrongTip: '支持力垂直于筒壁，分解到水平和竖直方向：竖直分量平衡重力，水平分量提供向心力。',
      rightTip: 'N sinθ = mg，N cosθ = mω²r，相除得 tanθ = g/(ω²r)。',
      answerText: 'A',
      analysis:
        '物块受重力 mg 和支持力 N，支持力垂直于筒壁。竖直方向 N sinθ = mg，水平方向 N cosθ = mω²r，两式相除得 tanθ = g/(ω²r)，所以 ω = √(g/(r tanθ))，向心力由支持力的水平分量提供，A 正确。',
      steps: [
        '① 几何关系：筒壁与竖直方向夹角 θ，支持力垂直于筒壁，与水平方向夹角 θ。',
        '② 竖直方向：N sinθ = mg（平衡重力）。',
        '③ 水平方向：N cosθ = mω²r（提供向心力）。',
        '④ 两式相除：tanθ = g/(ω²r)，解得 ω = √(g/(r tanθ))。',
        '⑤ 注意：筒壁光滑时没有摩擦力，向心力只能由支持力的水平分量提供。'
      ],
      method: '圆锥筒/漏斗模型：支持力垂直于壁，分解到竖直（平衡重力）和水平（提供向心力）；由两式相除消去 N 求 ω，r 是圆周半径不是母线长。',
      formula: 'N sinθ = mg，N cosθ = mω²r → ω = √(g/(r tanθ))',
      diagramLabel: '圆锥筒内壁物块受力',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="170" y1="30" x2="330" y2="190" class="p2-axis" stroke-width="3"/>
        <line x1="430" y1="30" x2="270" y2="190" class="p2-axis" stroke-width="3"/>
        <line x1="300" y1="20" x2="300" y2="200" class="p2-axis p2-dash"/>
        <ellipse cx="300" cy="120" rx="38" ry="10" fill="none" class="p2-axis" stroke-dasharray="5 4"/>
        <circle cx="338" cy="120" r="9" class="p2-ball"/>
        <line x1="338" y1="120" x2="338" y2="176" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="346" y="168" class="p2-red" font-size="12">mg</text>
        <line x1="338" y1="120" x2="282" y2="64" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="276" y="58" class="p2-green" font-size="12">N（垂直于壁）</text>
        <line x1="338" y1="120" x2="282" y2="120" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="282" y="136" class="p2-amber" font-size="11">N cosθ = mω²r</text>
        <line x1="338" y1="120" x2="338" y2="64" class="p2-axis p2-dash"/>
        <text x="344" y="80" class="p2-muted" font-size="11">N sinθ = mg</text>
        <text x="314" y="148" class="p2-muted" font-size="12">r</text>
        <text x="414" y="92" class="p2-muted" font-size="11">壁与竖直夹角 θ</text>
        <text x="430" y="54" class="p2-text" font-size="12">ω = √(g/(r tanθ))</text>
      `)
    }
  },
  {
    key: 'accel-image',
    label: '例 8 · 向心加速度图像',
    panel: {
      title: '例 8（图像题常考）',
      quizTitle: '某质点做匀速圆周运动，作出向心加速度 a 随角速度平方 ω² 变化的图像为过原点的直线，测得斜率为 0.5（均为国际单位）。当 ω = 4 rad/s 时，质点的向心加速度为（　）',
      options: [
        { key: 'A', text: '2 m/s²' },
        { key: 'B', text: '4 m/s²' },
        { key: 'C', text: '8 m/s²' },
        { key: 'D', text: '16 m/s²' }
      ],
      answer: 'C',
      wrongTip: 'a = rω²，a-ω² 图像的斜率等于半径 r，不是 1/r。',
      rightTip: '斜率 k = r = 0.5 m，a = rω² = 0.5×16 = 8 m/s²。',
      answerText: 'C',
      analysis:
        '由 a = ω²r 可知 a-ω² 图像为过原点直线，斜率 k = r = 0.5 m；当 ω = 4 rad/s 时，a = rω² = 0.5×4² = 8 m/s²，C 正确。',
      steps: [
        '① 向心加速度公式：a = ω²r。',
        '② 以 ω² 为横轴、a 为纵轴，图线为过原点直线，斜率 k = r。',
        '③ 由题图斜率 k = 0.5，得半径 r = 0.5 m。',
        '④ 当 ω = 4 rad/s：a = rω² = 0.5×16 = 8 m/s²。',
        '⑤ 对比：a-v² 图像斜率 k = 1/r；a-ω² 图像斜率 k = r；注意横轴物理量。'
      ],
      method: '向心加速度图像：先写 a = v²/r 或 a = ω²r，再看横轴是 v² 还是 ω²——a-v² 斜率 1/r，a-ω² 斜率 r。',
      formula: 'a = v²/r = ω²r；a-ω² 图像斜率 k = r',
      diagramLabel: 'a-ω² 图像',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="110" y1="180" x2="560" y2="180" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="110" y1="180" x2="110" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="548" y="200" class="p2-muted" font-size="12">ω²</text>
        <text x="80" y="34" class="p2-muted" font-size="12">a</text>
        <text x="94" y="196" class="p2-muted" font-size="12">O</text>
        <line x1="110" y1="180" x2="450" y2="60" class="p2-blue-s" stroke-width="3"/>
        <line x1="280" y1="180" x2="280" y2="123" class="p2-axis p2-dash"/>
        <line x1="110" y1="123" x2="280" y2="123" class="p2-axis p2-dash"/>
        <text x="300" y="100" class="p2-text" font-size="12">斜率 k = r = 0.5 m</text>
        <text x="300" y="126" class="p2-green" font-size="12">a = 0.5ω² = 8 m/s²</text>
      `)
    }
  },
  {
    key: 'train',
    label: '例 11 · 火车转弯规定速度',
    panel: {
      title: '例 11（高考常考）',
      quizTitle: '某铁路转弯处的弯道半径为 300 m，内外轨高度差形成的倾角 θ 满足 tanθ = 0.05，g 取 10 m/s²，则火车通过该弯道的设计（规定）速度约为（　）',
      options: [
        { key: 'A', text: '10 m/s' },
        { key: 'B', text: '12.2 m/s' },
        { key: 'C', text: '15 m/s' },
        { key: 'D', text: '20 m/s' }
      ],
      answer: 'B',
      wrongTip: '规定速度时由重力和支持力的合力提供向心力：mg tanθ = mv₀²/r。',
      rightTip: 'v₀ = √(gr tanθ) = √(10×300×0.05) = √150 ≈ 12.2 m/s。',
      answerText: 'B',
      analysis:
        '火车以规定速度转弯时，轮缘对内外轨均无侧向挤压，重力与支持力的合力提供向心力：mg tanθ = m v₀²/r，得 v₀ = √(gr tanθ) = √(10×300×0.05) = √150 ≈ 12.2 m/s，B 正确。',
      steps: [
        '① 规定速度时，火车只受重力 mg 和支持力 N，两者合力水平指向圆心。',
        '② 由几何关系，合力 F = mg tanθ。',
        '③ 向心力：mg tanθ = m v₀²/r。',
        '④ 解得 v₀ = √(gr tanθ) = √(10×300×0.05) = √150 ≈ 12.2 m/s。',
        '⑤ 若 v > v₀，外轨挤压轮缘；若 v < v₀，内轨挤压轮缘；规定速度与火车质量无关。'
      ],
      method: '火车转弯：规定速度 v₀ = √(gr tanθ)，与质量无关；速度偏大外轨受力，偏小内轨受力。',
      formula: 'mg tanθ = mv₀²/r → v₀ = √(gr tanθ)',
      diagramLabel: '火车转弯的受力与倾角',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="100" y1="206" x2="500" y2="126" class="p2-axis" stroke-width="3"/>
        <line x1="100" y1="200" x2="500" y2="120" class="p2-axis" stroke-width="1.5"/>
        <rect x="258" y="133" width="84" height="34" rx="6" class="p2-fill-blue" transform="rotate(-11.3 300 150)"/>
        <circle cx="280" cy="173" r="5" class="p2-panel" stroke-width="2"/>
        <circle cx="327" cy="164" r="5" class="p2-panel" stroke-width="2"/>
        <line x1="300" y1="150" x2="300" y2="206" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="308" y="200" class="p2-red" font-size="12">mg</text>
        <line x1="300" y1="150" x2="289" y2="95" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="296" y="88" class="p2-green" font-size="12">N（垂直于轨道）</text>
        <line x1="300" y1="150" x2="238" y2="150" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="100" y="64" class="p2-amber" font-size="11">F合 = mg tanθ</text>
        <text x="100" y="80" class="p2-amber" font-size="11">（指向圆心，示意放大）</text>
        <line x1="300" y1="150" x2="300" y2="110" class="p2-axis p2-dash"/>
        <text x="360" y="212" class="p2-muted" font-size="11">倾角 θ 示意放大（tanθ = 0.05）</text>
        <text x="390" y="188" class="p2-text" font-size="12">v₀ = √(gr tanθ) ≈ 12.2 m/s</text>
      `)
    }
  },
  {
    key: 'bridge',
    label: '例 12 · 凹形桥与超失重',
    panel: {
      title: '例 12（基础常考）',
      quizTitle: '质量 1000 kg 的汽车以 5 m/s 的速度通过半径为 20 m 的凹形桥最低点，g 取 10 m/s²，则桥面对汽车的支持力为（　）',
      options: [
        { key: 'A', text: '7500 N' },
        { key: 'B', text: '10000 N' },
        { key: 'C', text: '11250 N' },
        { key: 'D', text: '12500 N' }
      ],
      answer: 'C',
      wrongTip: '凹形桥最低点，支持力与重力的合力提供向心力，方向向上。',
      rightTip: 'N − mg = mv²/r，N = 10000 + 1000×25/20 = 11250 N。',
      answerText: 'C',
      analysis:
        '最低点：N − mg = mv²/r，N = mg + mv²/r = 1000×10 + 1000×5²/20 = 10000 + 1250 = 11250 N，C 正确。',
      steps: [
        '① 凹形桥最低点，向心加速度向上，汽车处于超重状态。',
        '② 由牛顿第二定律：N − mg = mv²/r。',
        '③ N = mg + mv²/r = 1000×10 + 1000×5²/20 = 10000 + 1250 = 11250 N。',
        '④ 与拱形桥对比：拱形桥最高点 mg − N = mv²/r，N < mg（失重）。',
        '⑤ 汽车对桥面的压力与桥面对汽车的支持力是一对作用力与反作用力，大小相等。'
      ],
      method: '拱形桥最高点：mg − N = mv²/r，N < mg（失重）；凹形桥最低点：N − mg = mv²/r，N > mg（超重）；临界 v = √(gr)。',
      formula: '凹桥：N = mg + mv²/r；拱桥：N = mg − mv²/r',
      diagramLabel: '汽车通过凹形桥最低点',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M70,40 Q280,200 490,40" fill="none" class="p2-axis" stroke-width="4"/>
        <rect x="240" y="88" width="80" height="30" rx="8" class="p2-fill-blue"/>
        <circle cx="262" cy="120" r="8" class="p2-panel" stroke-width="2"/>
        <circle cx="298" cy="120" r="8" class="p2-panel" stroke-width="2"/>
        <line x1="280" y1="103" x2="280" y2="40" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="290" y="52" class="p2-green" font-size="12">N = 11250 N</text>
        <line x1="280" y1="103" x2="280" y2="159" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="290" y="154" class="p2-red" font-size="12">mg = 10000 N</text>
        <text x="420" y="100" class="p2-text" font-size="12">N − mg = mv²/r</text>
        <text x="420" y="126" class="p2-green" font-size="12">N = 11250 N（超重）</text>
      `)
    }
  },
  {
    key: 'connect',
    label: '例 15 · 转盘连接体临界',
    panel: {
      title: '例 15（高考常考）',
      quizTitle: '质量分别为 m_A = 1 kg、m_B = 2 kg 的物块 A、B 用轻绳连接放在水平转盘上，轻绳过转轴，A、B 到转轴的距离分别为 0.1 m、0.2 m，两物块与转盘间动摩擦因数均为 0.5，最大静摩擦力等于滑动摩擦力，g 取 10 m/s²。轻绳刚要出现拉力时和两物块恰好要滑动时转盘的角速度分别为（　）',
      options: [
        { key: 'A', text: '5 rad/s，√50 rad/s' },
        { key: 'B', text: '√50 rad/s，5 rad/s' },
        { key: 'C', text: '5 rad/s，10 rad/s' },
        { key: 'D', text: '5 rad/s，√30 rad/s' }
      ],
      answer: 'A',
      wrongTip: '先判断哪个物块先达到最大静摩擦；绳出现拉力后，A 所需向心力较小，其静摩擦力会先减小到零再反向（向外）。',
      rightTip: 'B 先达到最大静摩擦：ω₁ = √(μg/r_B) = 5 rad/s；恰好滑动时 B 的摩擦力向内最大、A 的摩擦力向外最大：μm_Bg − μm_Ag = (m_B r_B − m_A r_A)ω₂²，得 ω₂ = √50 rad/s。',
      answerText: 'A',
      analysis:
        '绳无拉力时各自静摩擦力提供向心力，B 所需向心力先达到最大静摩擦：μm_Bg = m_Bω₁²r_B，ω₁ = √(μg/r_B) = √(5/0.2) = 5 rad/s，此时 A 的摩擦力 f_A = m_Aω₁²r_A = 2.5 N < 5 N。继续增大 ω，绳出现拉力：对 B，T + f_B = m_Bω²r_B；对 A，因 A 所需向心力较小而绳拉力较大，A 的静摩擦力方向向外：T − f_A = m_Aω²r_A。恰好滑动时 f_B = μm_Bg = 10 N（向内），f_A = μm_Ag = 5 N（向外），联立得 m_Bω₂²r_B − μm_Bg = m_Aω₂²r_A + μm_Ag，即 0.4ω₂² − 10 = 0.1ω₂² + 5，0.3ω₂² = 15，ω₂ = √50 ≈ 7.07 rad/s；此时 T = 10 N，A 正确。',
      steps: [
        '① 绳无拉力时，各自静摩擦力提供向心力。',
        '② 分别求临界：A：ω_A = √(μg/r_A) = √(5/0.1) = √50 rad/s；B：ω_B = √(μg/r_B) = √(5/0.2) = 5 rad/s，B 先达到最大静摩擦。',
        '③ 所以绳刚要出现拉力时 ω₁ = 5 rad/s，此时 A 所需摩擦力 f_A = 2.5 N < 5 N。',
        '④ 继续增大 ω，绳有拉力。绳过转轴，对两侧物块的拉力都指向转轴：对 B：T + f_B = m_Bω²r_B；对 A：A 所需向心力较小，f_A 先减小到零再反向向外，T − f_A = m_Aω²r_A。',
        '⑤ 恰好滑动时 B 的摩擦力向内最大 10 N、A 的摩擦力向外最大 5 N：T = 0.4ω₂² − 10，且 T = 0.1ω₂² + 5，解得 0.3ω₂² = 15，ω₂ = √50 rad/s ≈ 7.07 rad/s，此时 T = 10 N。'
      ],
      method: '转盘连接体：先判断谁先达到最大静摩擦（比较 μg/r）；绳出现拉力后需分别隔离两物块分析摩擦力方向——本题 B 的摩擦力向内最大、A 的摩擦力向外最大（因 A 所需向心力较小而绳拉力较大），联立两式求临界角速度。',
      formula: 'ω₁ = √(μg/r_B) = 5 rad/s；B：T + μm_Bg = m_Bω₂²r_B；A：T − μm_Ag = m_Aω₂²r_A → ω₂ = √50 rad/s',
      diagramLabel: '转盘上绳联两物块（绳过转轴，A、B 在轴两侧）',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <ellipse cx="300" cy="115" rx="200" ry="68" fill="none" class="p2-axis" stroke-width="2"/>
        <line x1="300" y1="47" x2="300" y2="183" class="p2-axis p2-dash"/>
        <circle cx="300" cy="115" r="4" class="p2-dot"/>
        <rect x="214" y="100" width="36" height="30" rx="4" class="p2-fill-blue"/>
        <rect x="416" y="100" width="36" height="30" rx="4" class="p2-fill-blue"/>
        <line x1="250" y1="115" x2="416" y2="115" class="p2-green-s" stroke-width="2"/>
        <text x="226" y="94" class="p2-text" font-size="11">A</text>
        <text x="428" y="94" class="p2-text" font-size="11">B</text>
        <line x1="250" y1="115" x2="300" y2="115" class="p2-axis" stroke-width="1.5"/>
        <line x1="300" y1="115" x2="416" y2="115" class="p2-axis" stroke-width="1.5"/>
        <text x="226" y="150" class="p2-muted" font-size="11">r_A = 0.1 m</text>
        <text x="370" y="150" class="p2-muted" font-size="11">r_B = 0.2 m</text>
        <text x="160" y="40" class="p2-amber" font-size="12">ω₁ = 5 rad/s，ω₂ = √50 rad/s ≈ 7.07 rad/s</text>
      `)
    }
  },
  {
    key: 'vertical-comp',
    label: '例 16 · 竖直圆综合（轻绳+能量）',
    panel: {
      title: '例 16（高考常考）',
      quizTitle: '质量 m = 0.5 kg 的小球用长 L = 0.4 m 的轻绳系于 O 点，在竖直平面内做圆周运动，小球恰好能通过最高点，g 取 10 m/s²，不计空气阻力，则小球通过最低点时的速度大小和绳的拉力分别为（　）',
      options: [
        { key: 'A', text: '2√5 m/s，30 N' },
        { key: 'B', text: '2 m/s，30 N' },
        { key: 'C', text: '2√5 m/s，15 N' },
        { key: 'D', text: '4 m/s，30 N' }
      ],
      answer: 'A',
      wrongTip: '恰好通过最高点时绳拉力为零，mg = mv₁²/L；从最高点到最低点用机械能守恒求速度。',
      rightTip: 'v₁ = √(gL) = 2 m/s，v₂ = √(v₁² + 4gL) = 2√5 m/s，最低点 T = mg + mv₂²/L = 30 N。',
      answerText: 'A',
      analysis:
        '恰好通过最高点时绳拉力为零，mg = mv₁²/L，v₁ = √(gL) = √4 = 2 m/s；从最高点到最低点机械能守恒：½mv₁² + 2mgL = ½mv₂²，v₂² = v₁² + 4gL = 4 + 16 = 20，v₂ = 2√5 m/s；最低点 T − mg = mv₂²/L = 0.5×20/0.4 = 25 N，T = 25 + 5 = 30 N，A 正确。',
      steps: [
        '① 最高点临界：绳拉力为零，重力提供向心力：mg = mv₁²/L，v₁ = √(gL) = 2 m/s。',
        '② 从最高点到最低点，只有重力做功，机械能守恒：½mv₁² + 2mgL = ½mv₂²。',
        '③ v₂² = v₁² + 4gL = 4 + 16 = 20，v₂ = 2√5 m/s ≈ 4.47 m/s。',
        '④ 最低点：T − mg = mv₂²/L = 0.5×20/0.4 = 25 N。',
        '⑤ T = 25 + 5 = 30 N（恰好等于 6mg）。'
      ],
      method: '竖直圆综合：最高点列向心力方程求临界速度 → 最高点到最低点用机械能守恒（或动能定理）求速度 → 最低点再列向心力方程求拉力。',
      formula: '最高点：mg = mv₁²/L；½mv₁² + 2mgL = ½mv₂²；最低点：T − mg = mv₂²/L',
      diagramLabel: '竖直圆轻绳模型最高点与最低点',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <circle cx="280" cy="110" r="76" fill="none" class="p2-axis" stroke-dasharray="6 5"/>
        <circle cx="280" cy="110" r="5" class="p2-dot"/>
        <line x1="280" y1="110" x2="280" y2="34" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="280" cy="34" r="9" class="p2-ball"/>
        <line x1="280" y1="110" x2="280" y2="186" class="p2-blue-s" stroke-width="2.5"/>
        <circle cx="280" cy="186" r="9" class="p2-ball"/>
        <line x1="280" y1="34" x2="280" y2="70" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="290" y="62" class="p2-red" font-size="12">mg</text>
        <line x1="280" y1="186" x2="280" y2="132" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="290" y="146" class="p2-green" font-size="12">T = 30 N</text>
        <text x="420" y="86" class="p2-text" font-size="12">最高点：v₁ = √(gL) = 2 m/s</text>
        <text x="420" y="112" class="p2-text" font-size="12">最低点：v₂ = 2√5 m/s</text>
        <text x="420" y="138" class="p2-green" font-size="12">T = 6mg = 30 N</text>
      `)
    }
  }
]

const tab = ref(props.initialTab && tabs.some((t) => t.key === props.initialTab) ? props.initialTab : 'transmission')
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
      <span class="title">圆周运动 · 例题精讲</span>
      <span class="sub">传动装置、圆锥摆、向心加速度、竖直面绳杆模型、临界与圆周平抛结合</span>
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
