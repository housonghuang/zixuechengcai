import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh3: Record<string, CoachTab[]> = {
  'p8-pressure': [
    {
      key: 'p8-pressure-t1',
      label: '例 1 · 压力与重力',
      panel: {
        title: '例 1（压力与重力的区别）',
        quizTitle: '关于压力，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '压力就是重力' },
          { key: 'B', text: '压力的方向总是竖直向下' },
          { key: 'C', text: '压力的方向总是垂直于接触面并指向被压物体' },
          { key: 'D', text: '压力的大小总是等于物体受到的重力' }
        ],
        answer: 'C',
        wrongTip: '压力是垂直作用在物体表面上的力，方向垂直于接触面；只有水平面上且只受重力和支持力时，压力大小才等于重力。',
        rightTip: '压力方向垂直于接触面指向被压物体，C 正确；压力不是重力，也不一定竖直向下或等于重力。',
        answerText: 'C',
        analysis: '压力是垂直作用在物体表面上的力，方向总是垂直于接触面并指向被压物体，C 正确。压力与重力产生原因、施力物体、作用点都不同，压力不是重力，A 错误；压力的方向不一定竖直向下，例如压在竖直墙面上的压力沿水平方向，B 错误；压力大小由物体间挤压程度决定，只有放在水平面上且只受重力和支持力的物体，压力大小才等于重力，D 错误。',
        steps: [
          '①压力是物体之间相互挤压产生的力，属于弹力，不是重力。',
          '②压力的方向垂直于接触面，指向被压物体，不一定竖直向下。',
          '③压力大小由挤压程度决定，与重力没有必然相等关系。',
          '④只有水平面上且只受重力和支持力时 F = G，故选 C。'
        ],
        method: '压力与重力“三看”：看产生原因（挤压 vs 地球吸引）、看方向（垂直接触面 vs 竖直向下）、看施力物体（被压物体 vs 地球）。只有“水平面静止且只受重力和支持力”时，压力大小才等于重力，但压力仍然不是重力。',
        formula: '水平面静止且只受重力和支持力：F压 = G = mg',
        diagramLabel: '压力垂直于接触面，重力竖直向下',
        diagram: svg(`${BG}
          <line x1="70" y1="158" x2="570" y2="158" class="lc-axis" stroke-width="4"/>
          <rect x="220" y="104" width="150" height="54" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="295" y="136" text-anchor="middle" font-size="13" fill="#0b1220">物体</text>
          <line x1="262" y1="131" x2="262" y2="202" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="176" y="198" font-size="12" class="lc-red">G 重力</text>
          <line x1="342" y1="158" x2="342" y2="206" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="354" y="200" font-size="12" class="lc-amber">F 压力</text>
          <text x="320" y="32" text-anchor="middle" font-size="13" class="lc-text">压力方向：垂直于接触面指向被压物体</text>
          <text x="440" y="82" font-size="12" class="lc-green">压力不是重力</text>
          <text x="440" y="108" font-size="12" class="lc-green">方向垂直于接触面</text>
          <text x="440" y="134" font-size="12" class="lc-green">水平面静止 F = G</text>
          <text x="440" y="160" font-size="12" class="lc-muted">施力物体：挤压的物体</text>`)
      }
    },
    {
      key: 'p8-pressure-t2',
      label: '例 2 · 探究压力作用效果',
      panel: {
        title: '例 2（探究压力的作用效果）',
        quizTitle: '在探究“压力的作用效果与哪些因素有关”的实验中，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '通过海绵的凹陷程度反映压力的作用效果，运用了转换法' },
          { key: 'B', text: '受力面积相同时，压力越大，压力的作用效果越明显' },
          { key: 'C', text: '压力相同时，受力面积越小，压力的作用效果越明显' },
          { key: 'D', text: '实验只需改变压力大小，不需要控制变量' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '压力的作用效果与压力和受力面积两个因素都有关，实验必须使用控制变量法；海绵凹陷程度是转换法。',
        rightTip: 'A、B、C 正确；实验必须控制变量，D 错误。',
        answerText: 'ABC',
        analysis: '实验中通过海绵的凹陷程度来反映压力的作用效果，运用了转换法，A 正确；受力面积相同时，压力越大，海绵凹陷越深，作用效果越明显，B 正确；压力相同时，受力面积越小，海绵凹陷越深，作用效果越明显，C 正确；探究压力作用效果与压力、受力面积的关系时必须使用控制变量法，D 错误。',
        steps: [
          '①海绵容易发生明显形变，凹陷程度越大表示压力作用效果越明显，属于转换法，A 正确。',
          '②控制受力面积相同，改变压力大小：压力越大，凹陷越深，B 正确。',
          '③控制压力相同，改变受力面积：受力面积越小，凹陷越深，C 正确。',
          '④实验涉及压力和受力面积两个变量，必须使用控制变量法，D 错误，选 ABC。'
        ],
        method: '实验探究题抓住两个方法：转换法（用海绵、细沙的凹陷程度显示压力作用效果）和控制变量法（研究一个因素时保持另一个因素相同）。结论表述要带“受力面积一定时”或“压力一定时”的前提。',
        formula: '压力作用效果由压力大小和受力面积共同决定',
        diagramLabel: '转换法看海绵凹陷，控制变量法比较压力与受力面积',
        diagram: svg(`${BG}
          <text x="165" y="42" text-anchor="middle" font-size="11" class="lc-blue">受力面积相同：压力越大，效果越明显</text>
          <rect x="50" y="150" width="230" height="42" rx="6" class="lc-panel" stroke-width="2"/>
          <rect x="110" y="112" width="110" height="10" rx="3" class="lc-blue"/>
          <rect x="116" y="122" width="12" height="30" class="lc-blue"/>
          <rect x="202" y="122" width="12" height="30" class="lc-blue"/>
          <rect x="145" y="88" width="40" height="22" rx="4" class="lc-amber"/>
          <rect x="145" y="64" width="40" height="22" rx="4" class="lc-amber" opacity="0.8"/>
          <line x1="165" y1="52" x2="165" y2="76" class="lc-red-s lc-arrow" stroke-width="2" marker-end="url(#p8b-red)"/>
          <text x="165" y="212" text-anchor="middle" font-size="11" class="lc-muted">桌腿朝下，加两个砝码</text>
          <text x="475" y="42" text-anchor="middle" font-size="11" class="lc-amber">压力相同：受力面积越小，效果越明显</text>
          <rect x="360" y="150" width="230" height="42" rx="6" class="lc-panel" stroke-width="2"/>
          <rect x="412" y="136" width="126" height="12" rx="3" class="lc-blue"/>
          <rect x="420" y="106" width="12" height="30" class="lc-blue"/>
          <rect x="518" y="106" width="12" height="30" class="lc-blue"/>
          <rect x="455" y="78" width="40" height="24" rx="4" class="lc-amber"/>
          <text x="475" y="212" text-anchor="middle" font-size="11" class="lc-muted">桌面朝下，受力面积大，凹陷浅</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lc-green">转换法：看海绵凹陷程度；控制变量法：只改变一个因素</text>`)
      }
    },
    {
      key: 'p8-pressure-t3',
      label: '例 3 · 固体压强计算',
      panel: {
        title: '例 3（中学生双脚站立的压强）',
        quizTitle: '质量为 60 kg 的中学生双脚站立在水平地面上，每只脚与地面的接触面积为 150 cm²，g 取 10 N/kg。他对地面的压力为____ N，对地面的压强为____ Pa。',
        options: [
          { key: 'A', text: '600，2×10⁴' },
          { key: 'B', text: '600，2×10³' },
          { key: 'C', text: '60，2×10⁴' },
          { key: 'D', text: '600，1×10⁴' }
        ],
        answer: 'A',
        wrongTip: '先由 G = mg 求重力得压力；双脚站立总面积为 2 × 150 cm² = 300 cm² = 0.03 m²，注意 cm² 到 m² 换算。',
        rightTip: 'F = G = 600 N，S = 0.03 m²，p = F/S = 2×10⁴ Pa，选 A。',
        answerText: 'A（600 N；2×10⁴ Pa）',
        analysis: '中学生受到的重力 G = mg = 60 kg × 10 N/kg = 600 N；站在水平地面上，对地面的压力 F = G = 600 N。双脚站立时总受力面积 S = 2 × 150 cm² = 300 cm² = 300 × 10⁻⁴ m² = 0.03 m²，对地面的压强 p = F/S = 600 N ÷ 0.03 m² = 2×10⁴ Pa，A 正确。B 数量级错误，C 误把质量当重力，D 受力面积或计算错误。',
        steps: [
          '①求重力：G = mg = 60 kg × 10 N/kg = 600 N。',
          '②水平地面静止：压力 F = G = 600 N。',
          '③双脚总面积：S = 2 × 150 cm² = 300 cm² = 0.03 m²。',
          '④压强 p = F/S = 600 N ÷ 0.03 m² = 2×10⁴ Pa，选 A。'
        ],
        method: '固体压强计算三步：定压力（水平面静止 F = G = mg）→ 定受力面积（注意双脚、多轮、多腿以及 cm² 换算为 m²，1 cm² = 10⁻⁴ m²）→ 代入 p = F/S。',
        formula: 'F = G = mg；p = F/S；1 cm² = 10⁻⁴ m²',
        diagramLabel: '双脚站立的总受力面积为两只脚面积之和',
        diagram: svg(`${BG}
          <text x="320" y="34" text-anchor="middle" font-size="13" class="lc-text">双脚站立：F = G = mg，p = F/S</text>
          <line x1="80" y1="180" x2="430" y2="180" class="lc-axis" stroke-width="4"/>
          <circle cx="200" cy="64" r="16" class="lc-amber"/>
          <rect x="182" y="82" width="36" height="54" rx="8" class="lc-blue" opacity="0.85"/>
          <rect x="186" y="136" width="10" height="36" class="lc-blue"/>
          <rect x="204" y="136" width="10" height="36" class="lc-blue"/>
          <rect x="176" y="172" width="30" height="8" rx="3" class="lc-amber"/>
          <rect x="204" y="172" width="30" height="8" rx="3" class="lc-amber"/>
          <line x1="200" y1="136" x2="200" y2="204" class="lc-red-s lc-arrow" stroke-width="2" marker-end="url(#p8b-red)"/>
          <text x="214" y="204" font-size="11" class="lc-red">G = 600 N</text>
          <text x="300" y="76" font-size="12" class="lc-blue">G = mg = 600 N</text>
          <text x="300" y="104" font-size="12" class="lc-blue">F压 = G = 600 N</text>
          <text x="300" y="132" font-size="12" class="lc-amber">S = 0.03 m²</text>
          <text x="300" y="160" font-size="12" class="lc-green">p = F/S = 2×10⁴ Pa</text>
          <text x="320" y="222" text-anchor="middle" font-size="11" class="lc-muted">两只脚总面积：2 × 150 cm² = 300 cm² = 0.03 m²</text>`)
      }
    }
  ],
  'p8-liquid-pressure': [
    {
      key: 'p8-liquid-pressure-t1',
      label: '例 1 · 液体压强的特点',
      panel: {
        title: '例 1（液体内部压强的特点）',
        quizTitle: '关于液体压强，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '液体对容器底部有压强，对容器侧壁没有压强' },
          { key: 'B', text: '液体内部同一深度，向各个方向的压强相等' },
          { key: 'C', text: '液体压强只与液体的密度有关' },
          { key: 'D', text: '公式 p = ρgh 中的 h 是该点到容器底的距离' }
        ],
        answer: 'B',
        wrongTip: '液体受重力且具有流动性，对容器底部和侧壁都有压强；h 是到自由液面的竖直深度。',
        rightTip: '液体内部同一深度向各个方向压强相等，B 正确。',
        answerText: 'B',
        analysis: '液体受重力且具有流动性，对容器底部和侧壁都有压强，A 错误；液体内部同一深度向各个方向的压强相等，B 正确；液体压强与液体密度和深度都有关，C 错误；公式 p = ρgh 中的 h 是从自由液面到该点的竖直深度，不是该点到容器底的距离，D 错误。',
        steps: [
          '①液体受重力且具有流动性，对容器底和侧壁都有压强，A 错误。',
          '②液体内部同一深度向各个方向压强相等，B 正确。',
          '③液体压强由液体密度和深度共同决定，C 错误。',
          '④h 是到自由液面的竖直距离，不是到容器底的距离，D 错误。'
        ],
        method: '液体压强特点口诀：各个方向都有压强，同一深度各向相等，深度越深压强越大，密度越大压强越大。公式 p = ρgh 中 h 一定取“到自由液面的竖直深度”。',
        formula: 'p = ρgh（h 为到自由液面的竖直深度）',
        diagramLabel: '同一深度处向各个方向的压强相等',
        diagram: svg(`${BG}
          <text x="320" y="32" text-anchor="middle" font-size="13" class="lc-text">液体内部同一深度，向各个方向的压强相等</text>
          <path d="M200,58 L200,180 L440,180 L440,58" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="202" y="96" width="236" height="82" class="lc-blue" opacity="0.25"/>
          <line x1="202" y1="96" x2="438" y2="96" class="lc-blue-s" stroke-width="2"/>
          <text x="452" y="100" font-size="11" class="lc-blue">自由液面</text>
          <line x1="202" y1="136" x2="438" y2="136" class="lc-amber-s" stroke-dasharray="5 4"/>
          <circle cx="320" cy="136" r="6" class="lc-amber"/>
          <line x1="320" y1="130" x2="320" y2="104" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <line x1="320" y1="142" x2="320" y2="168" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <line x1="314" y1="136" x2="288" y2="136" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <line x1="326" y1="136" x2="352" y2="136" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <text x="452" y="140" font-size="11" class="lc-amber">同一深度 h</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-muted">深度越深压强越大；同一深度液体密度越大压强越大</text>`)
      }
    },
    {
      key: 'p8-liquid-pressure-t2',
      label: '例 2 · U 形管压强计实验',
      panel: {
        title: '例 2（探究液体内部压强特点）',
        quizTitle: '在“探究液体内部压强特点”的实验中，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: 'U 形管压强计通过 U 形管两侧液面高度差反映探头处压强大小，运用了转换法' },
          { key: 'B', text: '使用前用手轻压橡皮膜，若两侧液面出现高度差，说明装置不漏气' },
          { key: 'C', text: '同种液体中，探头所处深度越深，U 形管两侧液面高度差越大' },
          { key: 'D', text: '探头在同一深度改变朝向，U 形管两侧液面高度差会明显变化' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '同一深度液体向各个方向压强相等，改变橡皮膜朝向高度差不变；轻压橡皮膜液面出现高度差说明气密性好。',
        rightTip: 'A、B、C 正确；同一深度改变朝向高度差不变，D 错误。',
        answerText: 'ABC',
        analysis: 'U 形管压强计通过 U 形管两侧液面高度差反映探头处液体压强的大小，运用了转换法，A 正确；使用前用手轻压橡皮膜，若两侧液面出现高度差，说明装置气密性良好、不漏气，B 正确；同种液体中深度越深压强越大，U 形管两侧液面高度差越大，C 正确；探头在同一深度改变朝向，液体向各个方向压强相等，高度差不会明显变化，D 错误。',
        steps: [
          '①压强计通过 U 形管两侧液面高度差显示压强大小，属于转换法，A 正确。',
          '②轻压橡皮膜，液面出现高度差说明装置密封、不漏气，B 正确。',
          '③同种液体深度越深压强越大，高度差越大，C 正确。',
          '④同一深度各方向压强相等，改变朝向高度差不明显变化，D 错误，选 ABC。'
        ],
        method: 'U 形管压强计实验三看：一看气密性（轻压橡皮膜液面是否出现高度差）、二看转换法（高度差反映压强大小）、三看控制变量（研究深度控制密度相同，研究密度控制深度相同）。',
        diagramLabel: 'U 形管压强计：液面高度差反映压强大小',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="13" class="lc-text">U 形管两侧液面高度差越大，液体压强越大（转换法）</text>
          <rect x="50" y="88" width="160" height="102" rx="4" class="lc-panel" stroke-width="2"/>
          <rect x="54" y="112" width="152" height="74" class="lc-blue" opacity="0.25"/>
          <circle cx="128" cy="146" r="22" class="lc-panel" stroke-width="2"/>
          <circle cx="128" cy="146" r="4" class="lc-amber"/>
          <text x="128" y="208" text-anchor="middle" font-size="11" class="lc-muted">探头</text>
          <path d="M150,146 C 210,146 220,112 270,112" fill="none" class="lc-amber-s" stroke-width="2"/>
          <path d="M280,76 L280,164 Q280,184 300,184 L360,184 Q380,184 380,164 L380,76" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="282" y="136" width="12" height="40" class="lc-blue" opacity="0.75"/>
          <rect x="366" y="96" width="12" height="80" class="lc-blue" opacity="0.75"/>
          <rect x="282" y="170" width="96" height="10" class="lc-blue" opacity="0.75"/>
          <line x1="260" y1="136" x2="420" y2="136" class="lc-amber-s" stroke-dasharray="5 4"/>
          <line x1="260" y1="96" x2="420" y2="96" class="lc-amber-s" stroke-dasharray="5 4"/>
          <line x1="420" y1="96" x2="420" y2="136" class="lc-red-s lc-arrow" stroke-width="2" marker-end="url(#p8b-red)"/>
          <text x="434" y="120" font-size="12" class="lc-red">高度差 Δh</text>
          <text x="470" y="80" font-size="11" class="lc-blue">深度越深或密度越大</text>
          <text x="470" y="102" font-size="11" class="lc-blue">高度差越大</text>
          <text x="470" y="146" font-size="11" class="lc-green">使用前检查气密性</text>
          <text x="470" y="168" font-size="11" class="lc-green">并调平两侧液面</text>
          <text x="320" y="216" text-anchor="middle" font-size="11" class="lc-muted">同一深度改变橡皮膜朝向，两侧液面高度差不变</text>`)
      }
    },
    {
      key: 'p8-liquid-pressure-t3',
      label: '例 3 · 液体压强与压力计算',
      panel: {
        title: '例 3（水对容器底的压强和压力）',
        quizTitle: '一个盛有水的圆柱形容器，水深 20 cm，容器底面积为 50 cm²，ρ水 = 1.0×10³ kg/m³，g 取 10 N/kg。水对容器底的压强为____ Pa，水对容器底的压力为____ N。',
        options: [
          { key: 'A', text: '2000，10' },
          { key: 'B', text: '2000，20' },
          { key: 'C', text: '200，10' },
          { key: 'D', text: '2000，5' }
        ],
        answer: 'A',
        wrongTip: '先由 p = ρgh 求液体压强，再由 F = pS 求压力；h = 20 cm = 0.2 m，S = 50 cm² = 0.005 m²。',
        rightTip: 'p = 2000 Pa，F = pS = 2000 × 0.005 N = 10 N，选 A。',
        answerText: 'A（2000 Pa；10 N）',
        analysis: '水深 h = 20 cm = 0.2 m，水对容器底的压强 p = ρgh = 1.0×10³ kg/m³ × 10 N/kg × 0.2 m = 2000 Pa；容器底面积 S = 50 cm² = 50 × 10⁻⁴ m² = 0.005 m²，水对容器底的压力 F = pS = 2000 Pa × 0.005 m² = 10 N，A 正确。',
        steps: [
          '①统一单位：h = 20 cm = 0.2 m，S = 50 cm² = 0.005 m²。',
          '②求液体压强：p = ρgh = 1.0×10³ × 10 × 0.2 Pa = 2000 Pa。',
          '③求液体压力：F = pS = 2000 Pa × 0.005 m² = 10 N。',
          '④对照选项，选 A。'
        ],
        method: '液体对容器底“先压强后压力”：先用 p = ρgh 求压强（h 为到自由液面的竖直深度），再用 F = pS 求压力。柱形容器中还可由 F = G液 检验：水的体积 V = Sh = 0.005 × 0.2 m³ = 10⁻³ m³，G水 = ρVg = 10 N，与 F 相等。',
        formula: 'p = ρgh；F = pS',
        diagramLabel: '圆柱形容器：先求 p = ρgh，再求 F = pS',
        diagram: svg(`${BG}
          <text x="320" y="34" text-anchor="middle" font-size="13" class="lc-text">水对容器底：先 p = ρgh，再 F = pS</text>
          <path d="M210,58 L210,182 L390,182 L390,58" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="212" y="98" width="176" height="82" class="lc-blue" opacity="0.3"/>
          <line x1="212" y1="98" x2="388" y2="98" class="lc-blue-s" stroke-width="2"/>
          <line x1="408" y1="98" x2="408" y2="180" class="lc-amber-s lc-arrow" stroke-width="2" marker-end="url(#p8b-amber)"/>
          <line x1="398" y1="98" x2="418" y2="98" class="lc-amber-s"/>
          <text x="420" y="140" font-size="11" class="lc-amber">h = 0.2 m</text>
          <text x="300" y="206" text-anchor="middle" font-size="11" class="lc-muted">底面积 S = 50 cm² = 0.005 m²</text>
          <text x="458" y="76" font-size="11" class="lc-blue">h = 20 cm = 0.2 m</text>
          <text x="458" y="102" font-size="11" class="lc-blue">p = ρgh = 2000 Pa</text>
          <text x="458" y="128" font-size="11" class="lc-green">S = 0.005 m²</text>
          <text x="458" y="154" font-size="11" class="lc-green">F = pS = 10 N</text>
          <text x="458" y="180" font-size="11" class="lc-muted">柱形容器 F = G水 = 10 N</text>`)
      }
    }
  ],
  'p8-atmosphere': [
    {
      key: 'p8-atmosphere-t1',
      label: '例 1 · 托里拆利实验',
      panel: {
        title: '例 1（大气压的测量）',
        quizTitle: '首先用实验测出大气压强值的科学家是（　　）',
        options: [
          { key: 'A', text: '托里拆利' },
          { key: 'B', text: '帕斯卡' },
          { key: 'C', text: '牛顿' },
          { key: 'D', text: '伽利略' }
        ],
        answer: 'A',
        wrongTip: '马德堡半球实验证明大气压存在且很大；托里拆利实验首次测出大气压的值。',
        rightTip: '托里拆利首先用实验测出大气压强值，选 A。',
        answerText: 'A',
        analysis: '意大利科学家托里拆利首先用实验测出了大气压强的值，这个实验被称为托里拆利实验，A 正确。帕斯卡研究液体压强，牛顿总结运动定律，伽利略研究摆和运动规律，均不符合题意。马德堡半球实验只证明大气压存在且很大，没有测出大气压的值。',
        steps: [
          '①马德堡半球实验：证明大气压存在且很大。',
          '②托里拆利实验：用玻璃管和水银测出大气压的值。',
          '③标准大气压等于 760 mm 高水银柱产生的压强。',
          '④首先测出大气压值的是托里拆利，选 A。'
        ],
        method: '记清两个经典实验：马德堡半球实验证明大气压“存在且很大”；托里拆利实验测出大气压“有多大”。托里拆利实验中管内水银面上方是真空，管内外水银面高度差约 760 mm。',
        formula: 'p₀ = ρ水银gh = 1.013×10⁵ Pa（760 mm 高水银柱）',
        diagramLabel: '托里拆利实验：管内外水银面高度差约 760 mm',
        diagram: svg(`${BG}
          <text x="320" y="24" text-anchor="middle" font-size="13" class="lc-text">托里拆利实验：大气压 = 760 mm 高水银柱产生的压强</text>
          <rect x="160" y="160" width="300" height="42" rx="4" class="lc-panel" stroke-width="2"/>
          <rect x="164" y="172" width="292" height="26" class="lc-blue" opacity="0.55"/>
          <rect x="288" y="34" width="34" height="140" class="lc-panel" stroke-width="2"/>
          <rect x="290" y="74" width="30" height="98" class="lc-blue" opacity="0.75"/>
          <text x="305" y="60" text-anchor="middle" font-size="10" class="lc-text">真空</text>
          <line x1="230" y1="74" x2="230" y2="172" class="lc-amber-s lc-arrow" stroke-width="2" marker-end="url(#p8b-amber)"/>
          <line x1="220" y1="74" x2="240" y2="74" class="lc-amber-s"/>
          <line x1="220" y1="172" x2="240" y2="172" class="lc-amber-s"/>
          <text x="178" y="128" font-size="12" class="lc-amber">760 mm</text>
          <text x="350" y="66" font-size="11" class="lc-muted">管内水银面上方为真空</text>
          <line x1="500" y1="88" x2="500" y2="164" class="lc-red-s lc-arrow" stroke-width="2" marker-end="url(#p8b-red)"/>
          <text x="512" y="128" font-size="12" class="lc-red">大气压 p₀</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" class="lc-muted">p₀ = ρ水银gh = 13.6×10³ kg/m³ × 9.8 N/kg × 0.76 m ≈ 1.013×10⁵ Pa</text>`)
      }
    },
    {
      key: 'p8-atmosphere-t2',
      label: '例 2 · 托里拆利实验分析',
      panel: {
        title: '例 2（托里拆利实验操作与现象）',
        quizTitle: '关于托里拆利实验和大气压强，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '实验中管内水银面上方是真空' },
          { key: 'B', text: '将玻璃管稍微倾斜，管内外水银面高度差不变' },
          { key: 'C', text: '换用更粗的玻璃管，管内外水银面高度差变大' },
          { key: 'D', text: '海拔越高的地方，大气压强越小' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '大气压不变时，玻璃管倾斜、换粗细管、上提下压（管口不离开液面）高度差都不变；换粗管不会使高度差变大。',
        rightTip: 'A、B、D 正确；换更粗的玻璃管高度差不变，C 错误。',
        answerText: 'ABD',
        analysis: '托里拆利实验中玻璃管灌满水银后倒插，水银下降后管内水银面上方是真空，A 正确；大气压不变时，管内外水银面高度差由大气压决定，将玻璃管稍微倾斜，管内水银柱变长但竖直高度差不变，B 正确；换用更粗的玻璃管，高度差不变，C 错误；海拔越高的地方空气越稀薄，大气压强越小，D 正确。',
        steps: [
          '①玻璃管事先灌满水银，倒插后管内水银面上方为真空，A 正确。',
          '②玻璃管倾斜时管内水银柱变长，但竖直高度差不变，B 正确。',
          '③换用更粗的玻璃管，高度差不变，C 错误。',
          '④海拔越高大气越稀薄、气压越小，D 正确，选 ABD。'
        ],
        method: '托里拆利实验“三不变一偏小”：管倾斜、换粗细管、上提下压（管口不离开液面）高度差都不变；管内混入空气时高度差偏小；管顶破损或拔出后管内外成连通器，液面下降至与槽面相平。',
        diagramLabel: '玻璃管倾斜时，管内水银柱变长但竖直高度差不变',
        diagram: svg(`${BG}
          <text x="320" y="26" text-anchor="middle" font-size="13" class="lc-text">大气压不变：倾斜后管内水银柱变长，竖直高度差不变</text>
          <rect x="130" y="166" width="380" height="40" rx="4" class="lc-panel" stroke-width="2"/>
          <rect x="134" y="178" width="372" height="24" class="lc-blue" opacity="0.55"/>
          <rect x="210" y="36" width="30" height="142" class="lc-panel" stroke-width="2"/>
          <rect x="212" y="76" width="26" height="102" class="lc-blue" opacity="0.75"/>
          <g transform="rotate(-16 450 166)">
            <rect x="435" y="36" width="30" height="142" class="lc-panel" stroke-width="2"/>
            <rect x="437" y="76" width="26" height="102" class="lc-blue" opacity="0.75"/>
          </g>
          <line x1="180" y1="76" x2="490" y2="76" class="lc-amber-s" stroke-dasharray="5 4"/>
          <line x1="150" y1="178" x2="490" y2="178" class="lc-amber-s" stroke-dasharray="5 4"/>
          <text x="528" y="72" font-size="11" class="lc-blue">倾斜水银柱变长</text>
          <text x="528" y="96" font-size="11" class="lc-green">竖直高度差不变</text>
          <text x="150" y="120" font-size="11" class="lc-amber">高度差 760 mm</text>
          <text x="320" y="222" text-anchor="middle" font-size="11" class="lc-muted">换粗细管、上提下压（管口不离开液面）高度差也不变</text>`)
      }
    },
    {
      key: 'p8-atmosphere-t3',
      label: '例 3 · 标准大气压与沸点',
      panel: {
        title: '例 3（标准大气压的数值）',
        quizTitle: '做托里拆利实验时，若外界为标准大气压，则管内外水银面的高度差为____ mm，此时大气压约为____ Pa；若将玻璃管稍微倾斜，管内外水银面的高度差将____（选填“变大”“变小”或“不变”）。',
        options: [
          { key: 'A', text: '760，1.013×10⁵，不变' },
          { key: 'B', text: '760，1.013×10⁵，变大' },
          { key: 'C', text: '750，1.013×10⁵，不变' },
          { key: 'D', text: '760，1.0×10⁴，不变' }
        ],
        answer: 'A',
        wrongTip: '标准大气压为 760 mm 高水银柱，约 1.013×10⁵ Pa；玻璃管倾斜只改变水银柱长度，不改变竖直高度差。',
        rightTip: '760 mm、1.013×10⁵ Pa，倾斜后高度差不变，选 A。',
        answerText: 'A（760 mm；1.013×10⁵ Pa；不变）',
        analysis: '标准大气压等于 760 mm 高水银柱产生的压强，p₀ = ρ水银gh = 13.6×10³ kg/m³ × 9.8 N/kg × 0.76 m ≈ 1.013×10⁵ Pa。大气压不变时，将玻璃管稍微倾斜，管内水银柱长度变长，但管内外水银面的竖直高度差不变，仍为 760 mm，A 正确。',
        steps: [
          '①标准大气压对应 760 mm 高水银柱。',
          '②p₀ = ρ水银gh = 13.6×10³ × 9.8 × 0.76 Pa ≈ 1.013×10⁵ Pa。',
          '③玻璃管倾斜时管内水银柱变长，但竖直高度差不变。',
          '④选 A。'
        ],
        method: '标准大气压三种表述：760 mm 高水银柱、1.013×10⁵ Pa、约 10.34 m 高水柱。大气压随海拔升高而减小，液体沸点随气压减小而降低，高压锅利用增大气压提高沸点。',
        formula: 'p₀ = 760 mmHg = 1.013×10⁵ Pa ≈ 10.34 m 水柱',
        diagramLabel: '标准大气压的数值与等效水柱高度',
        diagram: svg(`${BG}
          <text x="320" y="36" text-anchor="middle" font-size="13" class="lc-text">标准大气压：760 mmHg = 1.013×10⁵ Pa ≈ 10.34 m 水柱</text>
          <rect x="40" y="62" width="170" height="108" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="125" y="88" text-anchor="middle" font-size="12" class="lc-blue">托里拆利实验</text>
          <text x="125" y="122" text-anchor="middle" font-size="15" class="lc-amber">760 mm Hg</text>
          <text x="125" y="150" text-anchor="middle" font-size="11" class="lc-muted">管内外水银面高度差</text>
          <rect x="235" y="62" width="170" height="108" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="320" y="88" text-anchor="middle" font-size="12" class="lc-blue">标准大气压</text>
          <text x="320" y="122" text-anchor="middle" font-size="15" class="lc-green">1.013×10⁵ Pa</text>
          <text x="320" y="150" text-anchor="middle" font-size="11" class="lc-muted">粗略计算可取 1.0×10⁵ Pa</text>
          <rect x="430" y="62" width="170" height="108" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="515" y="88" text-anchor="middle" font-size="12" class="lc-blue">等效水柱高度</text>
          <text x="515" y="122" text-anchor="middle" font-size="15" class="lc-amber">约 10.34 m</text>
          <text x="515" y="150" text-anchor="middle" font-size="11" class="lc-muted">由 p₀ = ρ水gh水 求得</text>
          <text x="320" y="204" text-anchor="middle" font-size="11" class="lc-muted">倾斜玻璃管高度差不变；混入空气高度差偏小；管顶破损液面下降至与槽面相平</text>`)
      }
    }
  ],
  'p8-fluid-pressure': [
    {
      key: 'p8-fluid-pressure-t1',
      label: '例 1 · 流速与压强',
      panel: {
        title: '例 1（站台安全线的物理原理）',
        quizTitle: '列车高速驶过站台时，站台上的人若离列车过近容易被推向列车，这是因为（　　）',
        options: [
          { key: 'A', text: '列车周围空气流速大、压强小' },
          { key: 'B', text: '列车周围空气流速大、压强大' },
          { key: 'C', text: '列车对人有力的吸引作用' },
          { key: 'D', text: '列车周围空气不流动、压强大' }
        ],
        answer: 'A',
        wrongTip: '流体流速越大的位置压强越小；靠近列车一侧流速大、压强小，人背后压强大，形成指向列车的压力差。',
        rightTip: '靠近列车一侧空气流速大、压强小，A 正确。',
        answerText: 'A',
        analysis: '列车高速驶过时，靠近列车一侧的空气流速大、压强小，人背后空气流速小、压强大，人身体两侧存在压强差，从而受到指向列车的压力差，容易被推向列车，A 正确。不是流速大压强大，也不是列车有吸引力或空气不流动，B、C、D 错误。',
        steps: [
          '①列车高速驶过，带动靠近列车一侧空气快速流动，流速大。',
          '②根据流速与压强的关系：流速大的位置压强小。',
          '③人背后空气流速小、压强大，两侧产生压强差和压力差。',
          '④压力差指向列车，人容易被推向列车，选 A。'
        ],
        method: '流体现象解释模板：哪一侧流速大 → 该侧压强小 → 另一侧流速小压强大 → 存在压强差 → 产生指向流速大一侧的压力差 → 物体被压向该侧或发生相应运动。',
        formula: '流速大 → 压强小；流速小 → 压强大',
        diagramLabel: '列车附近流速大、压强小，人背后压强大',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="13" class="lc-text">列车高速驶过：靠近列车一侧流速大、压强小</text>
          <line x1="30" y1="168" x2="610" y2="168" class="lc-axis" stroke-width="3"/>
          <rect x="40" y="150" width="230" height="18" rx="4" class="lc-panel" stroke-width="2"/>
          <line x1="270" y1="120" x2="270" y2="196" class="lc-amber-s" stroke-dasharray="5 4" stroke-width="2"/>
          <text x="270" y="212" text-anchor="middle" font-size="10" class="lc-amber">安全线</text>
          <circle cx="210" cy="74" r="13" class="lc-amber"/>
          <rect x="198" y="90" width="24" height="44" rx="6" class="lc-amber" opacity="0.85"/>
          <rect x="202" y="134" width="7" height="28" class="lc-amber" opacity="0.85"/>
          <rect x="211" y="134" width="7" height="28" class="lc-amber" opacity="0.85"/>
          <line x1="70" y1="122" x2="184" y2="122" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="64" y="110" font-size="11" class="lc-red">人背后压强大</text>
          <text x="110" y="144" font-size="11" class="lc-red">压力差把人推向列车</text>
          <rect x="370" y="98" width="220" height="56" rx="16" class="lc-blue" opacity="0.8"/>
          <rect x="392" y="110" width="34" height="18" rx="4" fill="#0b1220" opacity="0.5"/>
          <rect x="438" y="110" width="34" height="18" rx="4" fill="#0b1220" opacity="0.5"/>
          <rect x="484" y="110" width="34" height="18" rx="4" fill="#0b1220" opacity="0.5"/>
          <circle cx="420" cy="158" r="10" class="lc-grid"/>
          <circle cx="540" cy="158" r="10" class="lc-grid"/>
          <line x1="380" y1="76" x2="570" y2="76" class="lc-blue-s lc-arrow" stroke-width="2" marker-end="url(#p8b-blue)"/>
          <text x="380" y="62" font-size="11" class="lc-blue">流速大 → 压强小</text>
          <text x="480" y="150" text-anchor="middle" font-size="12" fill="#0b1220">列车</text>`)
      }
    },
    {
      key: 'p8-fluid-pressure-t2',
      label: '例 2 · 流体压强现象',
      panel: {
        title: '例 2（流体压强与流速现象辨析）',
        quizTitle: '下列现象能用“流体流速越大、压强越小”解释的是（　　）（多选）',
        options: [
          { key: 'A', text: '飞机机翼获得升力' },
          { key: 'B', text: '向两张平行纸片中间吹气，纸片靠拢' },
          { key: 'C', text: '用吸管把饮料吸入口中' },
          { key: 'D', text: '两艘船并排行驶时不能靠得太近' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '用吸管吸饮料是管内气压减小、外界大气压把饮料压入口中，属于大气压的应用，不是流速与压强的关系。',
        rightTip: 'A、B、D 都与流体流速大压强小有关；C 是大气压应用。',
        answerText: 'ABD',
        analysis: '飞机机翼上凸下平，上方空气流速大、压强小，下方流速小、压强大，获得升力，A 正确；向两张平行纸片中间吹气，中间空气流速大、压强小，纸片靠拢，B 正确；用吸管吸饮料是管内气压减小、外界大气压把饮料压入口中，属于大气压的应用，C 错误；两艘船并排行驶时中间水流速度大、压强小，容易相撞，不能靠得太近，D 正确。',
        steps: [
          '①机翼上方流速大、压强小，产生升力，A 正确。',
          '②两张纸中间吹气，中间流速大、压强小，纸片靠拢，B 正确。',
          '③吸管吸饮料靠内外气压差，属于大气压，C 错误。',
          '④两船之间水流速度大、压强小，易相撞，D 正确，选 ABD。'
        ],
        method: '区分两类现象：涉及“吹气、气流、水流、高速行驶”且两侧流速不同的，多用流体压强与流速的关系；涉及“吸盘、吸管、钢笔、注射器”等靠减小内部气压的，多属于大气压的应用。',
        diagramLabel: '向两张纸中间吹气：中间流速大、压强小，纸片靠拢',
        diagram: svg(`${BG}
          <text x="320" y="24" text-anchor="middle" font-size="13" class="lc-text">向两张纸中间吹气：中间流速大、压强小，外侧压强大</text>
          <rect x="250" y="54" width="12" height="132" rx="4" class="lc-amber" opacity="0.9"/>
          <rect x="378" y="54" width="12" height="132" rx="4" class="lc-amber" opacity="0.9"/>
          <line x1="320" y1="42" x2="320" y2="130" class="lc-blue-s lc-arrow" stroke-width="3" marker-end="url(#p8b-blue)"/>
          <text x="332" y="66" font-size="11" class="lc-blue">吹气</text>
          <line x1="110" y1="120" x2="236" y2="120" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <line x1="530" y1="120" x2="404" y2="120" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="74" y="106" font-size="11" class="lc-red">外侧压强大</text>
          <text x="454" y="106" font-size="11" class="lc-red">外侧压强大</text>
          <text x="320" y="160" text-anchor="middle" font-size="11" class="lc-amber">中间流速大、压强小</text>
          <text x="320" y="210" text-anchor="middle" font-size="12" class="lc-green">两侧压强差产生指向中间的压力差，纸片靠拢</text>`)
      }
    },
    {
      key: 'p8-fluid-pressure-t3',
      label: '例 3 · 压力差计算与解释',
      panel: {
        title: '例 3（流体压强与压力差）',
        quizTitle: '高铁站台设置了安全线。列车高速驶过时，靠近列车一侧空气流速大，压强____（选填“大”或“小”），人身体两侧存在压强差，容易被压向列车；若人离列车过近，压强差产生的压力差可能达到 80 N，相当于质量为____ kg 的物体受到的重力（g 取 10 N/kg）。',
        options: [
          { key: 'A', text: '小，8' },
          { key: 'B', text: '大，8' },
          { key: 'C', text: '小，80' },
          { key: 'D', text: '小，0.8' }
        ],
        answer: 'A',
        wrongTip: '流速大的位置压强小；由 G = mg 得 m = G/g = 80 N ÷ 10 N/kg = 8 kg。',
        rightTip: '流速大压强小；m = 80/10 kg = 8 kg，选 A。',
        answerText: 'A（小；8 kg）',
        analysis: '根据流体压强与流速的关系，流速越大的位置压强越小，所以靠近列车一侧空气流速大、压强小；压强差产生的压力差 F = 80 N，由 G = mg 得 m = G/g = 80 N ÷ 10 N/kg = 8 kg，A 正确。',
        steps: [
          '①判断压强：靠近列车一侧空气流速大，压强小。',
          '②压力差相当于重为 80 N 的物体所受重力。',
          '③由 G = mg 变形得 m = G/g = 80 N ÷ 10 N/kg = 8 kg。',
          '④选 A。'
        ],
        method: '流体压强题常把“流速—压强—压力差”与重力计算结合：先判断流速大的位置压强小，再由压力差等效为重力 G = mg 求质量。注意解释现象时不能写成“吸力”。',
        formula: 'G = mg；m = G/g',
        diagramLabel: '压强差产生压力差，等效为 8 kg 物体重力',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="13" class="lc-text">流速大 → 压强小 → 压强差 → 压力差</text>
          <line x1="30" y1="168" x2="610" y2="168" class="lc-axis" stroke-width="3"/>
          <rect x="40" y="150" width="220" height="18" rx="4" class="lc-panel" stroke-width="2"/>
          <line x1="250" y1="112" x2="250" y2="196" class="lc-amber-s" stroke-dasharray="5 4" stroke-width="2"/>
          <circle cx="182" cy="76" r="13" class="lc-amber"/>
          <rect x="170" y="92" width="24" height="44" rx="6" class="lc-amber" opacity="0.85"/>
          <rect x="174" y="136" width="7" height="28" class="lc-amber" opacity="0.85"/>
          <rect x="183" y="136" width="7" height="28" class="lc-amber" opacity="0.85"/>
          <line x1="60" y1="124" x2="158" y2="124" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="58" y="110" font-size="11" class="lc-red">压力差 F = 80 N</text>
          <rect x="380" y="98" width="210" height="56" rx="16" class="lc-blue" opacity="0.8"/>
          <text x="485" y="132" text-anchor="middle" font-size="13" fill="#0b1220">高速列车</text>
          <line x1="390" y1="74" x2="570" y2="74" class="lc-blue-s lc-arrow" stroke-width="2" marker-end="url(#p8b-blue)"/>
          <text x="392" y="62" font-size="11" class="lc-blue">空气流速大、压强小</text>
          <rect x="330" y="184" width="280" height="36" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="470" y="207" text-anchor="middle" font-size="12" class="lc-green">F = 80 N → m = G/g = 8 kg</text>
          <text x="110" y="214" text-anchor="middle" font-size="11" class="lc-muted">人背后压强大，受到指向列车的压力差</text>`)
      }
    }
  ],
  'p8-pressure-topic': [
    {
      key: 'p8-pressure-topic-t1',
      label: '例 1 · 固体切割与叠放',
      panel: {
        title: '例 1（实心均匀正方体的压强与压力）',
        quizTitle: '甲、乙两个实心均匀正方体放在水平桌面上，边长之比为 1∶2，密度之比为 2∶1，则它们对桌面的压强之比 p甲∶p乙 和压力之比 F甲∶F乙 分别为（　　）',
        options: [
          { key: 'A', text: '1∶1，1∶4' },
          { key: 'B', text: '1∶2，1∶4' },
          { key: 'C', text: '1∶1，1∶2' },
          { key: 'D', text: '2∶1，1∶4' }
        ],
        answer: 'A',
        wrongTip: '实心均匀正方体对水平面的压强 p = F/S = ρga，与边长和密度都有关系；压力 F = G = ρga³。',
        rightTip: 'p甲∶p乙 = 2×1∶1×2 = 1∶1；F甲∶F乙 = 2×1³∶1×2³ = 1∶4，选 A。',
        answerText: 'A（1∶1；1∶4）',
        analysis: '实心均匀正方体对水平桌面的压强 p = F/S = G/S = ρgSh/S = ρga，a 为正方体边长。p甲∶p乙 = ρ甲a甲∶ρ乙a乙 = 2×1∶1×2 = 1∶1。压力 F = G = ρga³，F甲∶F乙 = ρ甲a甲³∶ρ乙a乙³ = 2×1³∶1×2³ = 2∶8 = 1∶4，A 正确。',
        steps: [
          '①推导均匀柱体压强：p = F/S = G/S = ρgSh/S = ρgh，正方体 h = a。',
          '②p甲∶p乙 = ρ甲a甲∶ρ乙a乙 = (2×1)∶(1×2) = 1∶1。',
          '③压力 F = G = ρga³，F甲∶F乙 = (2×1³)∶(1×2³) = 2∶8 = 1∶4。',
          '④选 A。'
        ],
        method: '均匀实心柱体（含正方体、圆柱体、长方体）对水平面的压强 p = ρgh，只与密度和高度有关；压力 F = G = ρgV = ρgSh。比例问题先写公式再代入比值，注意长度、面积、体积的次方关系。',
        formula: 'p = ρgh；F = G = ρgSh',
        diagramLabel: '甲、乙正方体：p 相等，压力之比 1∶4',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="13" class="lc-text">实心均匀正方体：p = ρga，F = G = ρga³</text>
          <line x1="60" y1="182" x2="580" y2="182" class="lc-axis" stroke-width="4"/>
          <rect x="110" y="122" width="60" height="60" rx="4" class="lc-blue" opacity="0.85"/>
          <text x="140" y="158" text-anchor="middle" font-size="14" fill="#0b1220">甲</text>
          <text x="140" y="112" text-anchor="middle" font-size="11" class="lc-blue">边长 a，密度 2ρ</text>
          <rect x="320" y="62" width="120" height="120" rx="4" class="lc-amber" opacity="0.8"/>
          <text x="380" y="128" text-anchor="middle" font-size="16" fill="#0b1220">乙</text>
          <text x="380" y="50" text-anchor="middle" font-size="11" class="lc-amber">边长 2a，密度 ρ</text>
          <text x="320" y="206" text-anchor="middle" font-size="11" class="lc-green">p甲∶p乙 = 2ρga∶ρg·2a = 1∶1</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-green">F甲∶F乙 = 2ρa³∶ρ·8a³ = 1∶4</text>`)
      }
    },
    {
      key: 'p8-pressure-topic-t2',
      label: '例 2 · 液体压强与容器形状',
      panel: {
        title: '例 2（液体压强、压力与容器形状）',
        quizTitle: '甲、乙、丙三个底面积相同、质量相同的容器放在水平桌面上，分别装入同种液体至相同深度，容器形状分别为柱形、口大底小、口小底大。下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '液体对容器底部的压强相等' },
          { key: 'B', text: '液体对容器底部的压力相等' },
          { key: 'C', text: '口小底大的容器中，液体对容器底部的压力大于液体重力' },
          { key: 'D', text: '三个容器对桌面的压强相等' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '液体对容器底先由 p = ρgh 比较压强，再由 F = pS 比较压力；容器对桌面先比较总重力，再比较压强。',
        rightTip: '同种液体同深度 p 相等、同底面积 F 相等；丙口小底大 F＞G液；三容器总重力不同，对桌面压强不等，选 ABC。',
        answerText: 'ABC',
        analysis: '由 p = ρgh 可知，同种液体深度相同时液体对容器底部的压强相等，A 正确；三个容器底面积相同，由 F = pS 可知液体对容器底部的压力相等，B 正确；丙容器口小底大，液体对容器底部的压力大于液体重力，C 正确；三个容器中液体体积丙最大、乙最小，总重力不同，容器对桌面的压力不同，而接触面积相同，所以容器对桌面的压强不相等，D 错误。',
        steps: [
          '①同种液体、深度相同：p = ρgh 相同，液体对容器底压强相等，A 正确。',
          '②底面积 S 相同：F = pS 相同，液体对容器底压力相等，B 正确。',
          '③丙口小底大，F ＞ G液，C 正确。',
          '④液体体积丙最大、乙最小，总重力不同，对桌面压强不等，D 错误，选 ABC。'
        ],
        method: '容器形状与液体压力：柱形 F = G液，口大底小 F ＜ G液，口小底大 F ＞ G液。液体对容器底“先压强后压力”；容器对桌面“先总压力后压强”，两者不能混淆。',
        formula: '液体对底：p = ρgh，F = pS；容器对桌面：F = G容 + G液，p = F/S',
        diagramLabel: '三种容器：液体对底压强、压力相等，压力与重力关系不同',
        diagram: svg(`${BG}
          <text x="320" y="28" text-anchor="middle" font-size="13" class="lc-text">同种液体、相同深度、相同底面积：p 相等，F液 相等</text>
          <line x1="80" y1="72" x2="570" y2="72" class="lc-blue-s" stroke-dasharray="5 4"/>
          <rect x="95" y="72" width="90" height="100" class="lc-blue" opacity="0.25"/>
          <rect x="95" y="72" width="90" height="100" fill="none" class="lc-blue-s" stroke-width="2"/>
          <polygon points="275,172 365,172 405,72 235,72" class="lc-blue" opacity="0.25"/>
          <polygon points="275,172 365,172 405,72 235,72" fill="none" class="lc-blue-s" stroke-width="2"/>
          <polygon points="455,172 545,172 520,72 480,72" class="lc-blue" opacity="0.25"/>
          <polygon points="455,172 545,172 520,72 480,72" fill="none" class="lc-blue-s" stroke-width="2"/>
          <text x="140" y="196" text-anchor="middle" font-size="12" class="lc-blue">甲：F = G液</text>
          <text x="320" y="196" text-anchor="middle" font-size="12" class="lc-amber">乙：F ＜ G液</text>
          <text x="500" y="196" text-anchor="middle" font-size="12" class="lc-green">丙：F ＞ G液</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" class="lc-muted">三个容器对桌面的压强：p丙 ＞ p甲 ＞ p乙（液体体积不同）</text>`)
      }
    },
    {
      key: 'p8-pressure-topic-t3',
      label: '例 3 · U 形管压强计实验',
      panel: {
        title: '例 3（U 形管压强计的操作与原理）',
        quizTitle: '在“探究液体内部压强特点”的实验中，U 形管压强计使用前应检查装置的____；若用手轻压探头橡皮膜，U 形管两侧液面出现高度差，说明装置气密性良好。实验中通过 U 形管两侧液面的____来反映液体压强的大小，这种方法叫做____法。',
        options: [
          { key: 'A', text: '气密性，高度差，转换' },
          { key: 'B', text: '气密性，高度差，控制变量' },
          { key: 'C', text: '是否漏气，液面高度，转换' },
          { key: 'D', text: '气密性，液面高度，转换' }
        ],
        answer: 'A',
        wrongTip: 'U 形管压强计使用前要检查气密性；用两侧液面高度差反映压强大小是转换法，不是控制变量法。',
        rightTip: '检查气密性，通过两侧液面高度差反映压强大小，属于转换法，选 A。',
        answerText: 'A（气密性；高度差；转换）',
        analysis: 'U 形管压强计使用前应检查装置气密性，用手轻压橡皮膜，若 U 形管两侧液面出现高度差，说明装置密封、不漏气；实验中液体压强大小无法直接观察，通过 U 形管两侧液面的高度差来反映，高度差越大表示压强越大，这种方法叫转换法，A 正确。',
        steps: [
          '①使用前检查装置气密性，轻压橡皮膜观察两侧液面是否出现高度差。',
          '②实验中通过 U 形管两侧液面的高度差反映液体压强大小。',
          '③把不易直接观察的压强大小转换为易观察的高度差，是转换法。',
          '④选 A。'
        ],
        method: 'U 形管压强计实验要点：使用前检查气密性并调平两侧液面；用高度差反映压强大小（转换法）；研究压强与深度、密度关系时用控制变量法；同一深度改变朝向高度差不变。',
        formula: '高度差越大 → 液体压强越大（转换法）',
        diagramLabel: 'U 形管压强计：检查气密性，高度差反映压强大小',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="13" class="lc-text">U 形管压强计：高度差反映液体压强大小（转换法）</text>
          <rect x="46" y="94" width="146" height="86" rx="4" class="lc-panel" stroke-width="2"/>
          <rect x="50" y="118" width="138" height="60" class="lc-blue" opacity="0.25"/>
          <circle cx="118" cy="146" r="18" class="lc-panel" stroke-width="2"/>
          <circle cx="118" cy="146" r="4" class="lc-amber"/>
          <path d="M136,146 C 190,146 200,112 260,112" fill="none" class="lc-amber-s" stroke-width="2"/>
          <path d="M268,80 L268,164 Q268,182 286,182 L338,182 Q356,182 356,164 L356,80" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="270" y="132" width="11" height="38" class="lc-blue" opacity="0.75"/>
          <rect x="343" y="100" width="11" height="70" class="lc-blue" opacity="0.75"/>
          <rect x="270" y="170" width="84" height="10" class="lc-blue" opacity="0.75"/>
          <line x1="250" y1="132" x2="380" y2="132" class="lc-amber-s" stroke-dasharray="5 4"/>
          <line x1="250" y1="100" x2="380" y2="100" class="lc-amber-s" stroke-dasharray="5 4"/>
          <text x="378" y="122" font-size="11" class="lc-amber">Δh</text>
          <text x="404" y="76" font-size="11" class="lc-blue">① 使用前检查气密性</text>
          <text x="404" y="102" font-size="11" class="lc-blue">② 高度差越大，压强越大</text>
          <text x="404" y="128" font-size="11" class="lc-green">③ 方法：转换法</text>
          <text x="404" y="154" font-size="11" class="lc-green">④ 实验前调平两侧液面</text>
          <text x="320" y="216" text-anchor="middle" font-size="11" class="lc-muted">轻压橡皮膜两侧液面出现高度差说明不漏气；同一深度改变朝向高度差不变</text>`)
      }
    },
    {
      key: 'p8-pressure-topic-t4',
      label: '例 4 · 大气压与流体压强综合',
      panel: {
        title: '例 4（大气压与流体压强现象辨析）',
        quizTitle: '下列现象及其原因对应关系正确的是（　　）',
        options: [
          { key: 'A', text: '吸盘挂钩能吸在墙上——墙面对吸盘有吸引力' },
          { key: 'B', text: '用吸管吸饮料——管内气压减小，外界大气压把饮料压入口中' },
          { key: 'C', text: '火车站站台设安全线——列车周围流速大、压强大' },
          { key: 'D', text: '飞机机翼产生升力——机翼上方流速小、压强大' }
        ],
        answer: 'B',
        wrongTip: '吸盘和吸管都利用内外气压差，不是“吸引力”；机翼上方流速大、压强小；站台安全线是列车附近流速大、压强小。',
        rightTip: '吸管吸饮料是管内气压减小、外界大气压把饮料压入口中，B 正确。',
        answerText: 'B',
        analysis: '吸盘挂钩贴在墙上，是挤出空气后外界大气压把吸盘压在墙上，不是墙面有吸引力，A 错误；用吸管吸饮料时，管内空气被吸走，气压减小，外界大气压把饮料压入口中，B 正确；火车站台设安全线，是因为列车驶过时周围空气流速大、压强小，C 错误；飞机机翼上方空气流速大、压强小，下方流速小、压强大，产生升力，D 错误。',
        steps: [
          '①吸盘、吸管都利用内外气压差，本质是大气压，A 错误、B 正确。',
          '②站台安全线：靠近列车一侧流速大、压强小，C 错误。',
          '③机翼升力：上方流速大、压强小，下方流速小、压强大，D 错误。',
          '④故选 B。'
        ],
        method: '现象辨析先分类：靠“减小内部气压、外界大气压压入或压紧”的属于大气压应用（吸盘、吸管、钢笔吸墨水、注射器吸药液）；靠“流体流速不同产生压强差”的属于流体压强（机翼、站台安全线、两船不能靠近、纸片靠拢、香蕉球）。',
        formula: '大气压：内外气压差；流体：流速大 → 压强小',
        diagramLabel: '大气压应用与流体压强现象对比',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="13" class="lc-text">大气压应用与流体压强现象辨析</text>
          <rect x="40" y="46" width="270" height="76" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="58" y="74" font-size="12" class="lc-blue">吸盘挂钩</text>
          <text x="58" y="100" font-size="11" class="lc-muted">挤出空气，外界大气压把吸盘压紧在墙上</text>
          <rect x="330" y="46" width="270" height="76" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="348" y="74" font-size="12" class="lc-green">吸管吸饮料</text>
          <text x="348" y="100" font-size="11" class="lc-muted">管内气压减小，外界大气压把饮料压入口中</text>
          <rect x="40" y="134" width="270" height="76" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="58" y="162" font-size="12" class="lc-amber">站台安全线</text>
          <text x="58" y="188" font-size="11" class="lc-muted">列车附近空气流速大、压强小</text>
          <rect x="330" y="134" width="270" height="76" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="348" y="162" font-size="12" class="lc-purple">飞机机翼升力</text>
          <text x="348" y="188" font-size="11" class="lc-muted">上方流速大、压强小，下方流速小、压强大</text>`)
      }
    }
  ]
}
