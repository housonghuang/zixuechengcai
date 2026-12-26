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
        <line x1="316" y1="56" x2="376" y2="26" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="330" y="42" class="p2-green" font-size="12">v</text>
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
        <line x1="370" y1="130" x2="334" y2="34" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="380" y="72" class="p2-green" font-size="12">T</text>
        <line x1="370" y1="130" x2="290" y2="130" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="300" y="122" class="p2-amber" font-size="12">F向 = mg tanθ</text>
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
      quizTitle: '质量 1000 kg 的汽车以 20 m/s 的速度通过半径为 40 m 的拱形桥最高点时，恰好对桥面没有压力，g 取 10 m/s²，则汽车的速度为（　）',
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
        <line x1="280" y1="20" x2="420" y2="20" class="p2-axis p2-dash"/>
        <text x="330" y="14" class="p2-muted" font-size="12">r = 40 m</text>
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
