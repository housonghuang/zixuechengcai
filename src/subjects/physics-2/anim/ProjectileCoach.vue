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
    key: 'curve',
    label: '例 1 · 曲线运动轨迹与受力',
    panel: {
      title: '例 1（模拟题改编）',
      quizTitle: '一物体在恒定合力作用下沿曲线从 A 运动到 B，轨迹向下弯曲。下列说法正确的是（　）',
      options: [
        { key: 'A', text: '物体的速率一定增大' },
        { key: 'B', text: '合力方向可能沿轨迹在 A 点的切线方向' },
        { key: 'C', text: '合力方向一定指向轨迹的凹侧' },
        { key: 'D', text: '物体的加速度一定变化' }
      ],
      answer: 'C',
      wrongTip: '先判断轨迹弯曲方向与合力方向的关系，再判断速率与加速度。',
      rightTip: '合力指向轨迹凹侧，轨迹夹在速度与合力之间。',
      answerText: 'C',
      analysis:
        '做曲线运动的物体所受合力指向轨迹的凹侧，C 正确；合力沿切线方向时物体做直线运动，B 错误；合力恒定则加速度不变，D 错误；合力与速度夹角可锐可钝，速率可能增大、减小或不变，A 错误。',
      steps: [
        '① 在轨迹上任取一点，作切线得到速度方向。',
        '② 轨迹向下弯曲，凹侧在下方，合力必指向下方（凹侧）。',
        '③ 合力与速度夹角未知，只能确定合力指向凹侧；速率不一定增大。',
        '④ 合力恒定，由牛顿第二定律，加速度恒定，物体做匀变速曲线运动。'
      ],
      method: '轨迹判断三句话：速度沿切线、合力指凹侧、轨迹夹在两者之间；速率变化看合力与速度夹角（锐增、钝减、直角不变）。',
      formula: '条件：F合 与 v 不共线；轨迹凹侧 ⇐ 合力方向',
      diagramLabel: '轨迹、速度与合力方向关系',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M60,190 Q320,20 580,70" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="300" cy="93" r="7" class="p2-dot"/>
        <line x1="300" y1="93" x2="430" y2="48" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <line x1="300" y1="93" x2="340" y2="175" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <line x1="300" y1="93" x2="200" y2="128" class="p2-arrow p2-blue-s" stroke-dasharray="4 4" marker-end="url(#p2a-blue)"/>
        <text x="438" y="44" class="p2-green" font-size="13">v（切线方向）</text>
        <text x="346" y="190" class="p2-amber" font-size="13">F合（指向凹侧）</text>
        <text x="110" y="150" class="p2-muted" font-size="12">轨迹</text>
        <text x="60" y="30" class="p2-text" font-size="12">轨迹夹在 v 与 F合 之间</text>
      `)
    }
  },
  {
    key: 'compose',
    label: '例 2 · 小船渡河',
    panel: {
      title: '例 2（名校期中常考）',
      quizTitle: '河宽 120 m，船在静水中的速度为 4 m/s，水流速度为 3 m/s。小船渡河的最短时间和最短位移分别为（　）',
      options: [
        { key: 'A', text: '30 s，120 m' },
        { key: 'B', text: '40 s，120 m' },
        { key: 'C', text: '30 s，150 m' },
        { key: 'D', text: '120/7 s，120 m' }
      ],
      answer: 'A',
      wrongTip: '最短时间看船头垂直河岸；最短位移要先比较 v船 与 v水。',
      rightTip: 'v船 > v水 时最短位移等于河宽。',
      answerText: 'A',
      analysis:
        '最短时间时船头垂直河岸，t_min = d/v船 = 120/4 = 30 s；因为 v船 = 4 m/s > v水 = 3 m/s，船头可偏向上游使合速度垂直河岸，最短位移等于河宽 120 m，A 正确。',
      steps: [
        '① 渡河时间由船头垂直河岸的分速度决定：t_min = d/v船 = 120/4 = 30 s。',
        '② 最短时间渡河时，船随水流向下游漂移 x = v水·t = 3×30 = 90 m，合位移 s = √(120² + 90²) = 150 m（不是最短位移）。',
        '③ 比较速度：v船 = 4 m/s > v水 = 3 m/s，合速度可以垂直河岸。',
        '④ 船头偏向上游，使 v船 沿河分量抵消 v水，合速度 v = √(4² − 3²) = √7 m/s，最短位移 s_min = d = 120 m，t = 120/√7 s。',
        '⑤ 题目问最短时间和最短位移：30 s，120 m。答案 A。'
      ],
      method: '小船渡河两条线：最短时间——船头垂直河岸，t = d/v船；最短位移——先比 v船 与 v水，v船 > v水 时垂直河岸（s = d），v船 < v水 时 s = d·v水/v船。',
      formula: '最短时间：t_min = d/v船\n最短位移：v船 > v水 时 s_min = d',
      diagramLabel: '小船渡河速度合成',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="40" y1="50" x2="600" y2="50" class="p2-axis" stroke-width="2"/>
        <line x1="40" y1="180" x2="600" y2="180" class="p2-axis" stroke-width="2"/>
        <text x="48" y="40" class="p2-muted" font-size="12">对岸</text>
        <text x="48" y="202" class="p2-muted" font-size="12">出发岸</text>
        <line x1="160" y1="140" x2="250" y2="140" class="p2-arrow p2-orange-s" marker-end="url(#p2a-orange)"/>
        <text x="170" y="132" class="p2-orange" font-size="12">v水</text>
        <line x1="140" y1="140" x2="140" y2="60" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="96" y="100" class="p2-green" font-size="12">v船</text>
        <line x1="140" y1="140" x2="250" y2="60" class="p2-arrow p2-blue-s" stroke-dasharray="5 4" marker-end="url(#p2a-blue)"/>
        <text x="256" y="66" class="p2-blue" font-size="12">v合</text>
        <rect x="128" y="132" width="24" height="12" rx="3" class="p2-fill-blue"/>
        <line x1="500" y1="50" x2="500" y2="180" class="p2-axis p2-dash" stroke-width="1.5"/>
        <text x="508" y="120" class="p2-text" font-size="12">d = 120 m</text>
        <text x="360" y="112" class="p2-text" font-size="12">最短时间：船头垂直河岸</text>
        <text x="360" y="134" class="p2-muted" font-size="12">t = d / v船 = 30 s</text>
      `)
    }
  },
  {
    key: 'rope',
    label: '例 3 · 绳联物体速度分解',
    panel: {
      title: '例 3（高考常考）',
      quizTitle: '物体 A 在水平面上以速度 v 向右匀速运动，通过跨过定滑轮的绳拉物体 B 竖直上升。当绳与水平方向夹角为 60° 时，物体 B 的速度大小为（　）',
      options: [
        { key: 'A', text: '0.5v' },
        { key: 'B', text: '√3v/2' },
        { key: 'C', text: 'v' },
        { key: 'D', text: '2v' }
      ],
      answer: 'A',
      wrongTip: '沿绳方向的速度分量相等，不是两物体速度相等。',
      rightTip: '把 A 的速度沿绳和垂直绳分解，沿绳分量等于 B 的速度。',
      answerText: 'A',
      analysis:
        '把 A 的速度沿绳方向和垂直绳方向分解，沿绳方向的分速度等于绳端（B）的速度：v_B = v cos60° = 0.5v，A 正确。',
      steps: [
        '① 明确绳不可伸长：A、B 沿绳方向的速度分量大小相等。',
        '② A 的实际速度 v 水平向右，是合速度；沿绳方向分速度 v绳 = v cosθ。',
        '③ B 沿绳（竖直）运动，速度大小等于沿绳方向分速度。',
        '④ 代入 θ = 60°：v_B = v cos60° = 0.5v。',
        '⑤ 垂直绳方向的分速度 v sinθ 使绳绕滑轮转动，不改变绳长。'
      ],
      method: '关联速度三步：找实际速度（合速度）→ 沿绳（杆）和垂直绳（杆）分解 → 沿绳（杆）方向分量相等列式。',
      formula: '沿绳方向：v_A cosθ = v_B',
      diagramLabel: '绳联物体速度分解',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="40" y1="188" x2="560" y2="188" class="p2-axis" stroke-width="2"/>
        <rect x="128" y="156" width="44" height="28" rx="4" class="p2-fill-blue"/>
        <text x="140" y="175" class="p2-text" font-size="12">A</text>
        <line x1="150" y1="170" x2="240" y2="14" class="p2-green-s" stroke-width="2.5"/>
        <line x1="240" y1="22" x2="240" y2="92" class="p2-green-s" stroke-width="2.5"/>
        <circle cx="240" cy="14" r="8" class="p2-panel" stroke-width="2"/>
        <rect x="222" y="92" width="36" height="30" rx="4" class="p2-fill-blue"/>
        <text x="234" y="112" class="p2-text" font-size="12">B</text>
        <line x1="150" y1="170" x2="230" y2="170" class="p2-arrow p2-blue-s" marker-end="url(#p2a-blue)"/>
        <text x="184" y="164" class="p2-blue" font-size="12">v</text>
        <line x1="240" y1="92" x2="240" y2="64" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="250" y="74" class="p2-amber" font-size="12">v_B = v cos60°</text>
        <path d="M196,170 A46,46 0 0 0 173,130.2" fill="none" class="p2-amber-s" stroke-width="2"/>
        <text x="212" y="154" class="p2-amber" font-size="12">θ = 60°</text>
        <line x1="150" y1="170" x2="170" y2="135.4" class="p2-arrow p2-purple-s" stroke-dasharray="4 4" marker-end="url(#p2a-purple)"/>
        <text x="186" y="122" class="p2-purple" font-size="12">v cosθ = 0.5v</text>
        <text x="350" y="54" class="p2-muted" font-size="12">绳不可伸长：A、B 沿绳方向速度分量相等</text>
      `)
    }
  },
  {
    key: 'experiment',
    label: '例 4 · 平抛实验求初速度',
    panel: {
      title: '例 4（实验题常考）',
      quizTitle: '某同学用描迹法研究平抛运动，以抛出点为坐标原点，得到轨迹上一点 P 的坐标为 (0.4 m, 0.2 m)，g 取 10 m/s²，则小球平抛的初速度为（　）',
      options: [
        { key: 'A', text: '1 m/s' },
        { key: 'B', text: '2 m/s' },
        { key: 'C', text: '4 m/s' },
        { key: 'D', text: '8 m/s' }
      ],
      answer: 'B',
      wrongTip: '先由竖直位移求时间，再由水平位移求初速度。',
      rightTip: 'y = ½gt² 求时间，x = v₀t 求初速度。',
      answerText: 'B',
      analysis:
        '竖直方向 y = ½gt²，t = √(2y/g) = √(2×0.2/10) = 0.2 s；水平方向 v₀ = x/t = 0.4/0.2 = 2 m/s，B 正确。',
      steps: [
        '① 坐标原点为抛出点，y 轴竖直向下。',
        '② 竖直方向做自由落体：y = ½gt²，t = √(2×0.2/10) = 0.2 s。',
        '③ 水平方向做匀速直线运动：x = v₀t。',
        '④ v₀ = x/t = 0.4/0.2 = 2 m/s。',
        '⑤ 若 O 不是抛出点，需先用 Δy = gT² 求时间间隔，再求 v₀。'
      ],
      method: '平抛实验求 v₀：有抛出点时用 t = √(2y/g)、v₀ = x/t；无抛出点时用 Δy = gT² 求 T，再由 x = v₀T 求 v₀。',
      formula: 't = √(2y/g)，v₀ = x/t',
      diagramLabel: '描迹法轨迹与坐标',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="30" x2="90" y2="190" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="90" y1="30" x2="560" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="100" y="196" class="p2-muted" font-size="12">y</text>
        <text x="540" y="24" class="p2-muted" font-size="12">x</text>
        <text x="70" y="24" class="p2-muted" font-size="12">O</text>
        <path d="M90,30 Q250,30 500,160" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="410" cy="115" r="6" class="p2-dot"/>
        <line x1="410" y1="115" x2="410" y2="30" class="p2-axis p2-dash"/>
        <line x1="410" y1="115" x2="90" y2="115" class="p2-axis p2-dash"/>
        <text x="380" y="20" class="p2-text" font-size="12">x = 0.4 m</text>
        <text x="104" y="110" class="p2-text" font-size="12">y = 0.2 m</text>
        <text x="420" y="128" class="p2-blue" font-size="12">P</text>
        <text x="110" y="60" class="p2-green" font-size="12">v₀ 水平</text>
      `)
    }
  },
  {
    key: 'basic',
    label: '例 5 · 平抛基本规律与偏角',
    panel: {
      title: '例 5（高考常考）',
      quizTitle: '从高 20 m 处以 15 m/s 的速度水平抛出一个小球，g 取 10 m/s²，不计空气阻力，小球落地时速度方向与水平方向夹角的正切值为（　）',
      options: [
        { key: 'A', text: '3/4' },
        { key: 'B', text: '4/3' },
        { key: 'C', text: '4/5' },
        { key: 'D', text: '3/5' }
      ],
      answer: 'B',
      wrongTip: '先求飞行时间与竖直分速度，再求速度偏角。',
      rightTip: 'tanθ = v_y/v₀ = gt/v₀。',
      answerText: 'B',
      analysis:
        't = √(2h/g) = √(2×20/10) = 2 s，v_y = gt = 20 m/s，tanθ = v_y/v₀ = 20/15 = 4/3，B 正确。',
      steps: [
        '① 竖直方向自由落体：h = ½gt²，t = √(2h/g) = 2 s。',
        '② 落地时竖直分速度 v_y = gt = 20 m/s。',
        '③ 水平分速度始终为 v₀ = 15 m/s。',
        '④ 速度偏角正切 tanθ = v_y/v₀ = 20/15 = 4/3。',
        '⑤ 若求位移偏角，tanα = gt/(2v₀) = 2/3，注意 tanθ = 2tanα。'
      ],
      method: '平抛分解：水平匀速、竖直自由落体；速度偏角用 v_y/v₀，位移偏角用 y/x，且 tanθ = 2tanα。',
      formula: 't = √(2h/g)，v_y = gt，tanθ = gt/v₀ = 2tanα',
      diagramLabel: '平抛运动速度分解',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="80" y1="30" x2="80" y2="190" class="p2-axis" stroke-width="2"/>
        <line x1="80" y1="190" x2="560" y2="190" class="p2-axis" stroke-width="2"/>
        <path d="M80,30 Q300,30 480,180" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="80" cy="30" r="6" class="p2-ball"/>
        <line x1="80" y1="30" x2="180" y2="30" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="120" y="22" class="p2-green" font-size="12">v₀ = 15 m/s</text>
        <circle cx="480" cy="180" r="6" class="p2-ball"/>
        <line x1="480" y1="180" x2="560" y2="180" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <line x1="480" y1="180" x2="480" y2="90" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <line x1="480" y1="180" x2="560" y2="90" class="p2-arrow p2-blue-s" stroke-dasharray="5 4" marker-end="url(#p2a-blue)"/>
        <text x="490" y="100" class="p2-amber" font-size="12">v_y = gt</text>
        <text x="540" y="80" class="p2-blue" font-size="12">v</text>
        <path d="M530,180 A50,50 0 0 0 520,155" fill="none" class="p2-muted" stroke-width="1.5"/>
        <text x="528" y="170" class="p2-muted" font-size="11">θ</text>
        <line x1="80" y1="30" x2="80" y2="190" class="p2-axis p2-dash"/>
        <text x="44" y="116" class="p2-text" font-size="12">h = 20 m</text>
      `)
    }
  },
  {
    key: 'incline',
    label: '例 6 · 平抛与斜面（落回斜面）',
    panel: {
      title: '例 6（高考常考）',
      quizTitle: '从倾角为 37° 的斜面顶端以 8 m/s 的速度水平抛出一个小球，小球落在斜面上，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则小球在空中运动的时间为（　）',
      options: [
        { key: 'A', text: '0.8 s' },
        { key: 'B', text: '1.0 s' },
        { key: 'C', text: '1.2 s' },
        { key: 'D', text: '1.5 s' }
      ],
      answer: 'C',
      wrongTip: '落回斜面时，位移方向沿斜面，位移偏角等于斜面倾角。',
      rightTip: 'tanθ = gt/(2v₀)，解出 t。',
      answerText: 'C',
      analysis:
        '落回斜面时位移偏角等于 37°，tan37° = y/x = gt/(2v₀)，t = 2v₀tan37°/g = 2×8×0.75/10 = 1.2 s，C 正确。',
      steps: [
        '① 位移方向沿斜面，位移偏角 α = 37°。',
        '② tanα = y/x = (½gt²)/(v₀t) = gt/(2v₀)。',
        '③ 代入数据：0.75 = 10t/(2×8)，得 t = 1.2 s。',
        '④ 若求落点距抛出点距离：x = v₀t = 9.6 m，L = x/cos37° = 12 m。',
        '⑤ 区别：若“垂直撞击斜面”，则看速度偏角，tan37° = v₀/(gt)，不要混用。'
      ],
      method: '平抛与斜面两类模型：落回斜面用位移偏角（tanθ = gt/(2v₀)）；垂直撞斜面用速度偏角（tanθ = v₀/(gt)）。',
      formula: '落回斜面：tanθ = gt/(2v₀) → t = 2v₀tanθ/g',
      diagramLabel: '平抛落回斜面',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <polygon points="80,32 300,197 80,197" class="p2-fill-panel"/>
        <line x1="80" y1="197" x2="520" y2="197" class="p2-axis" stroke-width="2"/>
        <line x1="80" y1="32" x2="300" y2="197" class="p2-axis" stroke-width="2.5"/>
        <line x1="80" y1="32" x2="170" y2="32" class="p2-axis p2-dash"/>
        <text x="175" y="36" class="p2-muted" font-size="12">水平</text>
        <path d="M120,32 A40,40 0 0 1 112,56" fill="none" class="p2-amber-s" stroke-width="2"/>
        <text x="128" y="54" class="p2-amber" font-size="12">位移偏角 α = 37°</text>
        <circle cx="80" cy="32" r="6" class="p2-ball"/>
        <line x1="80" y1="32" x2="170" y2="32" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="100" y="24" class="p2-green" font-size="12">v₀ = 8 m/s</text>
        <path d="M80,32 Q170,32 260,167" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="260" cy="167" r="6" class="p2-dot"/>
        <line x1="80" y1="32" x2="260" y2="167" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="130" y="108" class="p2-amber" font-size="12">L（位移沿斜面）</text>
        <line x1="260" y1="167" x2="260" y2="197" class="p2-axis p2-dash"/>
        <text x="266" y="190" class="p2-muted" font-size="11">y</text>
        <line x1="80" y1="197" x2="260" y2="197" class="p2-axis p2-dash"/>
        <text x="170" y="214" class="p2-muted" font-size="11">x</text>
        <text x="312" y="180" class="p2-text" font-size="12">tan37° = y/x = gt/(2v₀)</text>
        <text x="312" y="206" class="p2-green" font-size="12">t = 1.2 s，L = 12 m</text>
      `)
    }
  },
  {
    key: 'critical',
    label: '例 7 · 平抛临界（球网）',
    panel: {
      title: '例 7（模拟题改编）',
      quizTitle: '在水平地面上方高 0.8 m 处水平击出一个球，球离竖直球网的水平距离为 4 m，网高 0.6 m。若球恰好擦网而过，g 取 10 m/s²，不计空气阻力，则击球的速度大小为（　）',
      options: [
        { key: 'A', text: '10 m/s' },
        { key: 'B', text: '15 m/s' },
        { key: 'C', text: '20 m/s' },
        { key: 'D', text: '30 m/s' }
      ],
      answer: 'C',
      wrongTip: '擦网时球的下落高度等于击球高度与网高之差。',
      rightTip: '先求下落 0.2 m 的时间，再由水平距离求速度。',
      answerText: 'C',
      analysis:
        '球擦网时下落高度 h = 0.8 − 0.6 = 0.2 m，t = √(2h/g) = √(2×0.2/10) = 0.2 s，v₀ = x/t = 4/0.2 = 20 m/s，C 正确。',
      steps: [
        '① 明确临界条件：球到网所在竖直面时，下落高度恰好为 0.8 − 0.6 = 0.2 m。',
        '② 竖直方向自由落体：t = √(2h/g) = 0.2 s。',
        '③ 水平方向匀速：v₀ = L/t = 4/0.2 = 20 m/s。',
        '④ 若 v₀ 更大，同样时间水平位移更大，球在网前高度更高，能过网；若要求“恰好出界”还需比较落点。',
        '⑤ 临界问题套路：找“恰好”对应的几何条件 → 分解列式 → 求速度或范围。'
      ],
      method: '平抛临界：把“恰好擦网/恰好出界/恰好落在边缘”翻译成水平位移与竖直位移的等式，再分解求时间与初速度。',
      formula: 'h = ½gt²，L = v₀t',
      diagramLabel: '恰好擦网临界',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="190" x2="580" y2="190" class="p2-axis" stroke-width="2"/>
        <line x1="420" y1="190" x2="420" y2="120" class="p2-red-s" stroke-width="4"/>
        <text x="430" y="160" class="p2-red" font-size="12">网高 0.6 m</text>
        <circle cx="100" cy="70" r="6" class="p2-ball"/>
        <line x1="100" y1="70" x2="190" y2="70" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="130" y="60" class="p2-green" font-size="12">v₀</text>
        <path d="M100,70 Q300,70 420,120" fill="none" class="p2-blue-s" stroke-width="3" stroke-dasharray="6 4"/>
        <line x1="420" y1="120" x2="560" y2="190" class="p2-blue-s" stroke-width="2" stroke-dasharray="3 5"/>
        <line x1="100" y1="70" x2="100" y2="190" class="p2-axis p2-dash"/>
        <text x="40" y="136" class="p2-text" font-size="12">0.8 m</text>
        <line x1="100" y1="190" x2="420" y2="190" class="p2-amber-s" stroke-width="2"/>
        <text x="230" y="206" class="p2-amber" font-size="12">L = 4 m</text>
        <text x="320" y="104" class="p2-muted" font-size="12">下落 0.2 m，t = 0.2 s</text>
      `)
    }
  },
  {
    key: 'image',
    label: '例 8 · 平抛轨迹图像',
    panel: {
      title: '例 8（图像题常考）',
      quizTitle: '某平抛运动的轨迹方程为 y = gx²/(2v₀²)，作出 y-x² 图像为过原点的直线，测得斜率为 0.05（国际单位），g 取 10 m/s²，则平抛初速度为（　）',
      options: [
        { key: 'A', text: '5 m/s' },
        { key: 'B', text: '10 m/s' },
        { key: 'C', text: '20 m/s' },
        { key: 'D', text: '50 m/s' }
      ],
      answer: 'B',
      wrongTip: 'y-x² 图像的斜率等于 g/(2v₀²)。',
      rightTip: '由斜率 k = g/(2v₀²) 反解 v₀。',
      answerText: 'B',
      analysis:
        'y-x² 图像斜率 k = g/(2v₀²) = 0.05，v₀² = g/(2k) = 10/(2×0.05) = 100，v₀ = 10 m/s，B 正确。',
      steps: [
        '① 平抛轨迹方程：y = gx²/(2v₀²)。',
        '② 令横轴为 x²，则 y = kx²，k = g/(2v₀²)，图像为过原点的直线。',
        '③ 代入 k = 0.05、g = 10：0.05 = 10/(2v₀²)。',
        '④ 解得 v₀² = 100，v₀ = 10 m/s。',
        '⑤ 若作 y-x 图像则为抛物线，不能直接读斜率；图像题先看坐标轴物理量。'
      ],
      method: '平抛图像：先把轨迹方程化为 y = kx² 形式，明确斜率 k = g/(2v₀²)；注意横轴是 x 还是 x²。',
      formula: 'y = gx²/(2v₀²)，y-x² 图像斜率 k = g/(2v₀²)',
      diagramLabel: 'y-x² 图像',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="110" y1="180" x2="560" y2="180" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="110" y1="180" x2="110" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="560" y="200" class="p2-muted" font-size="12">x²</text>
        <text x="80" y="34" class="p2-muted" font-size="12">y</text>
        <text x="94" y="196" class="p2-muted" font-size="12">O</text>
        <line x1="110" y1="180" x2="480" y2="60" class="p2-blue-s" stroke-width="3"/>
        <line x1="290" y1="180" x2="290" y2="123" class="p2-axis p2-dash"/>
        <line x1="110" y1="123" x2="290" y2="123" class="p2-axis p2-dash"/>
        <text x="300" y="140" class="p2-text" font-size="12">斜率 k = g/(2v₀²) = 0.05</text>
        <text x="330" y="80" class="p2-blue" font-size="12">y = kx²</text>
      `)
    }
  },
  {
    key: 'curve-2',
    label: '例 2 · 速率变化与轨迹判断',
    panel: {
      title: '例 2（模拟题改编）',
      quizTitle: '一物体在恒定合力 F 作用下沿曲线从 M 运动到 N，轨迹向下弯曲，其速率先减小后增大。下列说法正确的是（　）',
      options: [
        { key: 'A', text: '合力方向先与速度成钝角，后与速度成锐角' },
        { key: 'B', text: '合力方向始终与速度方向垂直' },
        { key: 'C', text: '物体的加速度先减小后增大' },
        { key: 'D', text: '物体做变加速曲线运动' }
      ],
      answer: 'A',
      wrongTip: '合力恒定则加速度恒定；速率减小对应钝角，增大对应锐角。',
      rightTip: '恒力作用下加速度不变，夹角由钝变锐时速率先减后增。',
      answerText: 'A',
      analysis:
        '合力恒定，由牛顿第二定律加速度恒定，物体做匀变速曲线运动，C、D 错误；速率减小时合力与速度夹角为钝角，速率增大时夹角为锐角，所以夹角由钝角变为锐角（经过直角时速率最小），A 正确；合力与速度始终垂直时速率不变，B 错误。',
      steps: [
        '① 合力恒定 → 加速度恒定 → 匀变速曲线运动。',
        '② 速率减小：合力在速度方向的分量与速度反向，即夹角为钝角。',
        '③ 速率增大：夹角为锐角。',
        '④ 速率先减小后增大，夹角由钝角变为锐角，经过直角时速率最小。',
        '⑤ 轨迹向下弯曲，合力指向凹侧（下方），与“先钝后锐”一致。'
      ],
      method: '速率变化只看合力（加速度）与速度的夹角：锐角加速、钝角减速、直角速率不变；恒力 → 匀变速曲线运动，不是变加速。',
      formula: 'F 恒定 → a 恒定；夹角锐/直/钝 → 加速/速率不变/减速',
      diagramLabel: '恒力作用下曲线运动速率变化',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M70,160 Q300,20 570,150" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="212" cy="100" r="7" class="p2-dot"/>
        <line x1="212" y1="100" x2="280" y2="83" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <line x1="212" y1="100" x2="212" y2="155" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="286" y="80" class="p2-green" font-size="12">v</text>
        <text x="150" y="174" class="p2-amber" font-size="12">F（钝角，减速）</text>
        <circle cx="422" cy="98" r="7" class="p2-dot"/>
        <line x1="422" y1="98" x2="490" y2="112" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <line x1="422" y1="98" x2="422" y2="153" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="436" y="176" class="p2-amber" font-size="12">F（锐角，加速）</text>
        <text x="250" y="30" class="p2-muted" font-size="12">恒力 F 竖直向下，轨迹凹侧向下</text>
      `)
    }
  },
  {
    key: 'compose-kind',
    label: '例 4 · 合运动性质判断',
    panel: {
      title: '例 4（名校期中常考）',
      quizTitle: '一物体同时参与两个分运动：x 方向以 3 m/s 做匀速直线运动，y 方向从静止开始以 4 m/s² 做匀加速直线运动。关于合运动，下列说法正确的是（　）',
      options: [
        { key: 'A', text: '匀变速直线运动' },
        { key: 'B', text: '匀变速曲线运动' },
        { key: 'C', text: '匀速直线运动' },
        { key: 'D', text: '变加速曲线运动' }
      ],
      answer: 'B',
      wrongTip: '合初速度沿 x 方向，合加速度沿 y 方向，两者不共线。',
      rightTip: '初速度与加速度不共线且加速度恒定 → 匀变速曲线运动（类平抛）。',
      answerText: 'B',
      analysis:
        '合初速度 v₀ = 3 m/s 沿 x 方向，合加速度 a = 4 m/s² 沿 y 方向，二者垂直不共线；合加速度恒定，所以合运动是匀变速曲线运动（类平抛运动），B 正确。',
      steps: [
        '① 分运动合成：v₀ = vₓ = 3 m/s（沿 x 方向），a = 4 m/s²（沿 y 方向）。',
        '② 合初速度方向与合加速度方向垂直，不共线 → 曲线运动。',
        '③ 合加速度恒定 → 匀变速曲线运动。',
        '④ 与平抛运动模型相同：沿初速度方向匀速，沿加速度方向匀加速。',
        '⑤ 若两分运动初速度为零且匀加速，合运动为匀加速直线运动，注意条件不同。'
      ],
      method: '合运动性质判断：先求合初速度与合加速度，再看是否共线——共线为直线（同向加速、反向减速），不共线为曲线；加速度恒定则为匀变速。',
      formula: 'v合 = √(vₓ² + v_y²)，a合 = √(aₓ² + a_y²)；共线 → 直线，不共线 → 曲线',
      diagramLabel: '分运动合成与类平抛轨迹',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="90" y1="170" x2="540" y2="170" class="p2-axis" stroke-width="2" marker-end="url(#p2a-axis)"/>
        <line x1="90" y1="170" x2="90" y2="30" class="p2-axis" stroke-width="2"/>
        <text x="544" y="174" class="p2-muted" font-size="12">x</text>
        <text x="74" y="34" class="p2-muted" font-size="12">y</text>
        <circle cx="90" cy="170" r="7" class="p2-ball"/>
        <line x1="90" y1="170" x2="200" y2="170" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="140" y="190" class="p2-green" font-size="12">v₀ = 3 m/s（x）</text>
        <line x1="90" y1="170" x2="90" y2="80" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="100" y="112" class="p2-amber" font-size="12">a = 4 m/s²（y）</text>
        <path d="M90,170 Q230,170 430,60" fill="none" class="p2-blue-s" stroke-width="3" stroke-dasharray="6 4"/>
        <text x="300" y="150" class="p2-blue" font-size="12">类平抛轨迹（向下弯曲）</text>
      `)
    }
  },
  {
    key: 'experiment-2',
    label: '例 6 · 频闪照片与抛出点判断',
    panel: {
      title: '例 6（实验题常考）',
      quizTitle: '某平抛运动频闪照片上相邻像点时间间隔 T = 0.1 s，A、B、C 三点水平间距均为 0.20 m，竖直间距 AB = 0.10 m、BC = 0.20 m，g 取 10 m/s²。下列说法正确的是（　）',
      options: [
        { key: 'A', text: '小球平抛的初速度为 2 m/s' },
        { key: 'B', text: 'B 点竖直分速度为 1.0 m/s' },
        { key: 'C', text: 'A 点就是平抛的抛出点' },
        { key: 'D', text: '相邻像点时间间隔为 0.2 s' }
      ],
      answer: 'A',
      wrongTip: '先用 Δy = gT² 验证时间间隔，再用中间时刻速度求 B 点竖直分速度。',
      rightTip: 'v₀ = x/T = 2 m/s；v_By = (0.10+0.20)/(2T) = 1.5 m/s ≠ 0，A 不是抛出点。',
      answerText: 'A',
      analysis:
        '竖直方向 Δy = 0.20 − 0.10 = 0.10 m = gT²，得 T = 0.1 s，与频闪间隔一致；水平方向 v₀ = x/T = 0.20/0.1 = 2 m/s，A 正确、D 错误；B 点竖直分速度 v_By = (0.10 + 0.20)/(2×0.1) = 1.5 m/s，B 错误；v_Ay = v_By − gT = 0.5 m/s ≠ 0，A 点不是抛出点，C 错误。',
      steps: [
        '① 竖直方向由 Δy = gT² 求 T：0.10 = 10T²，T = 0.1 s。',
        '② 水平方向匀速：v₀ = x/T = 0.20/0.1 = 2 m/s。',
        '③ B 点竖直分速度等于 AC 段竖直平均速度：v_By = (0.10 + 0.20)/(2×0.1) = 1.5 m/s。',
        '④ A 点竖直分速度 v_Ay = v_By − gT = 1.5 − 1.0 = 0.5 m/s，不为零，A 不是抛出点。',
        '⑤ 抛出点在 A 点左上方，A 到抛出点的时间 t = v_Ay/g = 0.05 s。'
      ],
      method: '频闪照片三步：Δy = gT² 求 T；v₀ = x/T；中间点竖直速度 = 该点前后两段竖直位移之和除以 2T；判断抛出点看该点竖直分速度是否为零。',
      formula: 'Δy = gT²，v₀ = x/T，v_By = (y_AB + y_BC)/(2T)',
      diagramLabel: '频闪照片 A、B、C 三点',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="100" y1="30" x2="100" y2="200" class="p2-axis" stroke-width="2"/>
        <line x1="100" y1="30" x2="580" y2="30" class="p2-axis" stroke-width="2"/>
        <circle cx="140" cy="70" r="7" class="p2-dot"/>
        <circle cx="280" cy="90" r="7" class="p2-dot"/>
        <circle cx="420" cy="130" r="7" class="p2-dot"/>
        <line x1="140" y1="70" x2="280" y2="70" class="p2-amber-s" stroke-dasharray="4 4"/>
        <line x1="280" y1="90" x2="420" y2="90" class="p2-amber-s" stroke-dasharray="4 4"/>
        <text x="200" y="62" class="p2-amber" font-size="12">0.20 m</text>
        <text x="340" y="82" class="p2-amber" font-size="12">0.20 m</text>
        <line x1="280" y1="70" x2="280" y2="90" class="p2-blue-s" stroke-width="2"/>
        <text x="288" y="84" class="p2-blue" font-size="11">0.10 m</text>
        <line x1="420" y1="90" x2="420" y2="130" class="p2-blue-s" stroke-width="2"/>
        <text x="428" y="114" class="p2-blue" font-size="11">0.20 m</text>
        <text x="130" y="60" class="p2-text" font-size="12">A</text>
        <text x="270" y="80" class="p2-text" font-size="12">B</text>
        <text x="410" y="120" class="p2-text" font-size="12">C</text>
        <text x="300" y="180" class="p2-text" font-size="12">T = 0.1 s，v₀ = 2 m/s</text>
      `)
    }
  },
  {
    key: 'basic-2',
    label: '例 8 · 平抛落地速度与水平位移',
    panel: {
      title: '例 8（基础常考）',
      quizTitle: '从高 20 m 处以 10 m/s 的速度水平抛出一个小球，g 取 10 m/s²，不计空气阻力，则小球落地时的速度大小和水平位移分别为（　）',
      options: [
        { key: 'A', text: '10 m/s，20 m' },
        { key: 'B', text: '10√5 m/s，20 m' },
        { key: 'C', text: '20 m/s，10 m' },
        { key: 'D', text: '30 m/s，20 m' }
      ],
      answer: 'B',
      wrongTip: '落地速度是水平分速度与竖直分速度的矢量合成，不是简单相加。',
      rightTip: 't = 2 s，x = 20 m，v_y = 20 m/s，v = √(10² + 20²) = 10√5 m/s。',
      answerText: 'B',
      analysis:
        't = √(2h/g) = √(2×20/10) = 2 s；水平位移 x = v₀t = 10×2 = 20 m；落地竖直分速度 v_y = gt = 20 m/s；落地速度 v = √(v₀² + v_y²) = √(100 + 400) = 10√5 m/s，B 正确。',
      steps: [
        '① 竖直方向自由落体：t = √(2h/g) = 2 s。',
        '② 水平方向匀速：x = v₀t = 20 m。',
        '③ 落地竖直分速度：v_y = gt = 20 m/s。',
        '④ 落地速度大小：v = √(v₀² + v_y²) = √500 = 10√5 m/s ≈ 22.4 m/s。',
        '⑤ 落地速度方向与水平夹角 tanθ = v_y/v₀ = 2。'
      ],
      method: '平抛落地速度：先由高度求时间 t = √(2h/g)，再求 v_y = gt、x = v₀t，最后矢量合成 v = √(v₀² + v_y²)。',
      formula: 't = √(2h/g)，x = v₀t，v_y = gt，v = √(v₀² + v_y²)',
      diagramLabel: '平抛落地速度分解',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="80" y1="30" x2="80" y2="190" class="p2-axis" stroke-width="2"/>
        <line x1="80" y1="190" x2="560" y2="190" class="p2-axis" stroke-width="2"/>
        <circle cx="80" cy="30" r="7" class="p2-ball"/>
        <path d="M80,30 Q300,30 480,180" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="480" cy="180" r="7" class="p2-ball"/>
        <line x1="480" y1="180" x2="560" y2="180" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <line x1="480" y1="180" x2="480" y2="100" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <line x1="480" y1="180" x2="560" y2="100" class="p2-arrow p2-blue-s" marker-end="url(#p2a-blue)"/>
        <text x="530" y="196" class="p2-green" font-size="12">v₀ = 10 m/s</text>
        <text x="488" y="116" class="p2-amber" font-size="12">v_y = 20 m/s</text>
        <text x="566" y="96" class="p2-blue" font-size="12">v</text>
        <text x="40" y="114" class="p2-text" font-size="12">h = 20 m</text>
        <text x="260" y="212" class="p2-text" font-size="12">x = 20 m</text>
      `)
    }
  },
  {
    key: 'basic-3',
    label: '例 9 · 斜抛运动射高与射程',
    panel: {
      title: '例 9（模拟题改编）',
      quizTitle: '以 20 m/s 的初速度、与水平方向成 30° 角斜向上抛出一小球，g 取 10 m/s²，不计空气阻力，则小球上升的最大高度和水平射程分别为（　）',
      options: [
        { key: 'A', text: '5 m，20√3 m' },
        { key: 'B', text: '5 m，10√3 m' },
        { key: 'C', text: '10 m，20√3 m' },
        { key: 'D', text: '15 m，40√3 m' }
      ],
      answer: 'A',
      wrongTip: '把斜抛分解为水平匀速和竖直上抛；射程用水平分速度乘总飞行时间。',
      rightTip: 'v_y0 = 10 m/s，H = 5 m，t = 2 s，R = 10√3×2 = 20√3 m。',
      answerText: 'A',
      analysis:
        '水平分速度 vₓ = v₀cos30° = 10√3 m/s，竖直分速度 v_y0 = v₀sin30° = 10 m/s；最大高度 H = v_y0²/(2g) = 100/20 = 5 m；飞行时间 t = 2v_y0/g = 2 s；水平射程 R = vₓt = 10√3×2 = 20√3 m ≈ 34.6 m，A 正确。',
      steps: [
        '① 分解：vₓ = v₀cos30° = 10√3 m/s（水平匀速），v_y0 = v₀sin30° = 10 m/s（竖直上抛）。',
        '② 上升最大高度：H = v_y0²/(2g) = 10²/20 = 5 m。',
        '③ 上升时间 t上 = v_y0/g = 1 s，由对称性总飞行时间 t = 2 s。',
        '④ 水平射程：R = vₓt = 10√3×2 = 20√3 m。',
        '⑤ 也可直接用 R = v₀²sin2θ/g = 400×sin60°/10 = 20√3 m。'
      ],
      method: '斜抛运动分解为水平匀速与竖直上抛：H = v₀²sin²θ/(2g)，t = 2v₀sinθ/g，R = v₀²sin2θ/g；θ = 45° 时射程最大。',
      formula: 'H = v₀²sin²θ/(2g)，t = 2v₀sinθ/g，R = v₀²sin2θ/g',
      diagramLabel: '斜抛运动分解',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="70" y1="190" x2="590" y2="190" class="p2-axis" stroke-width="2"/>
        <path d="M110,190 Q300,10 490,190" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="110" cy="190" r="7" class="p2-ball"/>
        <line x1="110" y1="190" x2="190" y2="144" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="160" y="132" class="p2-green" font-size="12">v₀ = 20 m/s</text>
        <line x1="110" y1="190" x2="170" y2="190" class="p2-amber-s" stroke-dasharray="4 4"/>
        <line x1="300" y1="100" x2="300" y2="190" class="p2-axis p2-dash"/>
        <text x="250" y="34" class="p2-text" font-size="12">最高点 v_y = 0，vₓ = 10√3 m/s</text>
        <text x="210" y="212" class="p2-text" font-size="12">R = 20√3 m</text>
        <text x="308" y="150" class="p2-blue" font-size="12">H = 5 m</text>
      `)
    }
  },
  {
    key: 'perp',
    label: '例 11 · 平抛垂直撞斜面',
    panel: {
      title: '例 11（高考常考）',
      quizTitle: '小球以 6 m/s 的初速度水平抛出后，恰好垂直撞击倾角为 37° 的斜面，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则小球飞行的时间和撞击时的速度大小分别为（　）',
      options: [
        { key: 'A', text: '0.6 s，10 m/s' },
        { key: 'B', text: '0.8 s，10 m/s' },
        { key: 'C', text: '0.8 s，8 m/s' },
        { key: 'D', text: '1.0 s，12 m/s' }
      ],
      answer: 'B',
      wrongTip: '垂直撞斜面看速度偏角：速度方向与斜面垂直，tan37° = v₀/(gt)。',
      rightTip: 't = v₀/(g tan37°) = 0.8 s，v_y = 8 m/s，v = √(6² + 8²) = 10 m/s。',
      answerText: 'B',
      analysis:
        '垂直撞击斜面时速度方向与斜面垂直，速度与水平方向夹角为 90° − 37° = 53°，tan37° = v₀/(gt)（即 gt = v₀/tan37°），t = v₀/(g tan37°) = 6/(10×0.75) = 0.8 s；v_y = gt = 8 m/s，v = √(v₀² + v_y²) = √(36 + 64) = 10 m/s，B 正确。',
      steps: [
        '① 垂直撞斜面 → 速度方向垂直于斜面，速度与水平方向夹角为 90° − θ。',
        '② 由几何关系：tanθ = v₀/v_y = v₀/(gt)（θ 为斜面倾角）。',
        '③ 解得 t = v₀/(g tan37°) = 6/(10×0.75) = 0.8 s。',
        '④ v_y = gt = 8 m/s，v = √(v₀² + v_y²) = √(36 + 64) = 10 m/s。',
        '⑤ 对比：若落回斜面，则用位移偏角 tanθ = gt/(2v₀)，方程不同。'
      ],
      method: '平抛与斜面两类：落回斜面看位移偏角 tanθ = gt/(2v₀)；垂直撞斜面看速度偏角 tanθ = v₀/(gt)。',
      formula: '垂直撞斜面：tanθ = v₀/(gt) → t = v₀/(g tanθ)',
      diagramLabel: '平抛垂直撞击斜面',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="80" y1="208" x2="580" y2="208" class="p2-axis" stroke-width="2"/>
        <line x1="205" y1="205" x2="465" y2="10" class="p2-axis" stroke-width="2.5"/>
        <path d="M245,205 A40,40 0 0 0 237,181" fill="none" class="p2-amber-s" stroke-width="2"/>
        <text x="248" y="199" class="p2-amber" font-size="12">θ = 37°</text>
        <circle cx="100" cy="50" r="7" class="p2-ball"/>
        <line x1="100" y1="50" x2="180" y2="50" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="110" y="42" class="p2-green" font-size="12">v₀ = 6 m/s</text>
        <path d="M100,50 Q209,50 318,120" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="318" cy="120" r="7" class="p2-dot"/>
        <line x1="318" y1="120" x2="366" y2="120" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="322" y="112" class="p2-green" font-size="11">vₓ = 6 m/s</text>
        <line x1="318" y1="120" x2="318" y2="184" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="326" y="160" class="p2-amber" font-size="11">v_y = 8 m/s</text>
        <line x1="366" y1="120" x2="366" y2="184" class="p2-axis p2-dash"/>
        <line x1="318" y1="184" x2="366" y2="184" class="p2-axis p2-dash"/>
        <line x1="318" y1="120" x2="366" y2="184" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="378" y="168" class="p2-red" font-size="12">v = 10 m/s（v ⊥ 斜面）</text>
        <line x1="318" y1="120" x2="318" y2="208" class="p2-axis p2-dash"/>
        <text x="110" y="192" class="p2-muted" font-size="11">落点在斜面上</text>
      `)
    }
  },
  {
    key: 'classify',
    label: '例 15 · 类平抛运动（光滑斜面）',
    panel: {
      title: '例 15（模拟题改编）',
      quizTitle: '在倾角为 30° 的光滑斜面上，从某点沿水平方向以初速度 v₀ 抛出一个小物块，g 取 10 m/s²，则物块沿斜面向下方向的加速度和运动性质分别为（　）',
      options: [
        { key: 'A', text: '10 m/s²，匀变速曲线运动' },
        { key: 'B', text: '5 m/s²，匀变速曲线运动' },
        { key: 'C', text: '5 m/s²，匀速圆周运动' },
        { key: 'D', text: '10 m/s²，变加速曲线运动' }
      ],
      answer: 'B',
      wrongTip: '光滑斜面上物块沿斜面向下的合力是 mg sinθ，不是 mg。',
      rightTip: 'a = g sin30° = 5 m/s²，方向沿斜面向下且恒定，与 v₀ 垂直 → 类平抛。',
      answerText: 'B',
      analysis:
        '物块在光滑斜面上受重力和支持力，沿斜面向下的合力为 mg sin30°，加速度 a = g sin30° = 5 m/s²，方向沿斜面向下且恒定；初速度 v₀ 沿斜面内水平方向，与加速度垂直，物块做类平抛运动（匀变速曲线运动），B 正确。',
      steps: [
        '① 在斜面内建立坐标系：沿初速度 v₀ 方向为 x 轴，沿斜面向下为 y 轴。',
        '② 受力分析：沿斜面向下合力 F = mg sin30°，垂直斜面方向重力分量与支持力平衡。',
        '③ 加速度 a = F/m = g sin30° = 5 m/s²，恒定且与 v₀ 垂直。',
        '④ 沿 x 方向匀速，沿 y 方向匀加速，轨迹为抛物线（类平抛）。',
        '⑤ 因加速度恒定，属于匀变速曲线运动，不是变加速运动。'
      ],
      method: '类平抛条件：初速度与恒定合力垂直；处理方法与平抛完全相同——沿 v₀ 匀速，沿合力匀加速；光滑斜面 a = g sinθ。',
      formula: 'a = F合/m = g sinθ；x = v₀t，y = ½at²',
      diagramLabel: '光滑斜面上的类平抛运动',
      diagram: wrap(`
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <polygon points="180,48 500,48 580,186 260,186" class="p2-fill-panel"/>
        <line x1="180" y1="48" x2="500" y2="48" class="p2-axis" stroke-width="2"/>
        <line x1="260" y1="186" x2="580" y2="186" class="p2-axis" stroke-width="2"/>
        <line x1="180" y1="48" x2="260" y2="186" class="p2-axis" stroke-width="2.5"/>
        <line x1="500" y1="48" x2="580" y2="186" class="p2-axis" stroke-width="2.5"/>
        <text x="204" y="82" class="p2-amber" font-size="11">斜面倾角 θ = 30°</text>
        <circle cx="290" cy="92" r="7" class="p2-ball"/>
        <line x1="290" y1="92" x2="374" y2="92" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="310" y="82" class="p2-green" font-size="11">v₀（斜面内水平）</text>
        <path d="M290,92 Q360,92 402,172" fill="none" class="p2-blue-s" stroke-width="3" stroke-dasharray="5 4"/>
        <circle cx="402" cy="172" r="5" class="p2-dot"/>
        <text x="412" y="172" class="p2-blue" font-size="11">轨迹（向加速度方向弯曲）</text>
        <line x1="290" y1="92" x2="334" y2="174" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="300" y="132" class="p2-amber" font-size="11">a = g sin30° = 5 m/s²</text>
        <text x="338" y="158" class="p2-muted" font-size="11">沿斜面向下</text>
        <text x="420" y="60" class="p2-text" font-size="11">初速度与恒定加速度垂直 → 类平抛</text>
      `)
    }
  }
]

const tab = ref(props.initialTab && tabs.some((t) => t.key === props.initialTab) ? props.initialTab : 'curve')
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
      <span class="title">抛体运动 · 例题精讲</span>
      <span class="sub">曲线运动、运动的合成与分解、平抛实验与规律、斜面与临界：常考题型逐题突破</span>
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
