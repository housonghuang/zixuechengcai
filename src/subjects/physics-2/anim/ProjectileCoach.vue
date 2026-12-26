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
        <line x1="40" y1="180" x2="520" y2="180" class="p2-axis" stroke-width="2"/>
        <rect x="100" y="152" width="46" height="28" rx="4" class="p2-fill-blue"/>
        <text x="112" y="172" class="p2-text" font-size="12">A</text>
        <line x1="146" y1="166" x2="470" y2="50" class="p2-green-s" stroke-width="2.5"/>
        <line x1="470" y1="50" x2="470" y2="110" class="p2-green-s" stroke-width="2.5"/>
        <circle cx="470" cy="50" r="9" class="p2-panel" stroke-width="2"/>
        <rect x="452" y="110" width="36" height="30" rx="4" class="p2-fill-blue"/>
        <text x="460" y="130" class="p2-text" font-size="12">B</text>
        <line x1="146" y1="166" x2="236" y2="166" class="p2-arrow p2-blue-s" marker-end="url(#p2a-blue)"/>
        <text x="188" y="196" class="p2-blue" font-size="12">v</text>
        <line x1="470" y1="110" x2="470" y2="74" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="482" y="96" class="p2-amber" font-size="12">v_B</text>
        <path d="M230,166 A86,86 0 0 0 222,142" fill="none" class="p2-muted" stroke-width="1.5"/>
        <text x="240" y="150" class="p2-muted" font-size="12">θ = 60°</text>
        <line x1="146" y1="166" x2="236" y2="119" class="p2-arrow p2-purple-s" stroke-dasharray="4 4" marker-end="url(#p2a-purple)"/>
        <text x="236" y="106" class="p2-purple" font-size="12">v cosθ</text>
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
        <line x1="80" y1="180" x2="520" y2="180" class="p2-axis" stroke-width="2"/>
        <line x1="80" y1="180" x2="420" y2="60" class="p2-axis" stroke-width="2"/>
        <text x="120" y="170" class="p2-muted" font-size="12">θ = 37°</text>
        <circle cx="80" cy="180" r="6" class="p2-ball"/>
        <line x1="80" y1="180" x2="170" y2="180" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="120" y="200" class="p2-green" font-size="12">v₀ = 8 m/s</text>
        <path d="M80,180 Q200,180 290,120" fill="none" class="p2-blue-s" stroke-width="3"/>
        <circle cx="290" cy="120" r="6" class="p2-dot"/>
        <line x1="80" y1="180" x2="290" y2="120" class="p2-amber-s" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="180" y="140" class="p2-amber" font-size="12">L（位移沿斜面）</text>
        <line x1="290" y1="120" x2="290" y2="180" class="p2-axis p2-dash"/>
        <text x="298" y="156" class="p2-muted" font-size="12">y</text>
        <text x="200" y="196" class="p2-muted" font-size="12">x</text>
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
