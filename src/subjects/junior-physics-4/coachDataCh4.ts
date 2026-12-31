import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh4: Record<string, CoachTab[]> = {
  'p8-buoyancy': [
    {
      key: 'p8-buoyancy-t1',
      label: '例 1 · 浮力的概念与方向',
      panel: {
        title: '例 1（浮力的概念、方向与施力物体）',
        quizTitle: '关于浮力，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '浮力的方向总是垂直向上' },
          { key: 'B', text: '浸在液体或气体中的物体受到向上的托力叫浮力' },
          { key: 'C', text: '浮力的施力物体是地球' },
          { key: 'D', text: '只有漂浮的物体才受到浮力' }
        ],
        answer: 'B',
        wrongTip: '浮力方向是“竖直向上”不是“垂直向上”；施力物体是液体或气体，不是地球；沉底的物体也可能受浮力。',
        rightTip: '浸在液体或气体中的物体受到向上托的力叫浮力，B 正确。',
        answerText: 'B',
        analysis: '浸在液体或气体中的物体受到液体或气体对它向上托的力叫做浮力，浮力的方向总是竖直向上，与接触面是否倾斜无关，A 错误、B 正确；浮力的施力物体是液体或气体，重力的施力物体才是地球，C 错误；浸没、悬浮、下沉的物体只要受到液体对上下表面的压力差，同样受到浮力，D 错误。',
        steps: [
          '①浮力的定义：浸在液体或气体中受到向上托的力，B 正确。',
          '②浮力方向总是竖直向上，不是垂直向上，A 错误。',
          '③浮力的施力物体是液体或气体，不是地球，C 错误。',
          '④沉底物体只要下表面与液体接触也受浮力，D 错误。'
        ],
        method: '浮力概念抓住三点：谁施力（液体或气体）、方向如何（竖直向上）、谁受力（浸在其中的物体）。判断物体是否受浮力，关键看它下方是否有液体或气体对它产生向上的压力。',
        formula: 'F浮 = F向上 − F向下，方向竖直向上',
        diagramLabel: '浸在液体中的物体受到竖直向上的浮力',
        diagram: svg(`${BG}
          <rect x="70" y="96" width="290" height="108" rx="10" class="lc-blue" opacity="0.25"/>
          <rect x="70" y="96" width="290" height="108" rx="10" fill="none" class="lc-blue-s" stroke-width="2"/>
          <line x1="70" y1="98" x2="360" y2="98" class="lc-blue-s" stroke-width="2"/>
          <rect x="160" y="108" width="90" height="64" rx="8" class="lc-amber" opacity="0.85"/>
          <line x1="205" y1="140" x2="205" y2="42" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#p8b-green)"/>
          <text x="218" y="56" font-size="13" class="lc-green">F浮 竖直向上</text>
          <line x1="205" y1="172" x2="205" y2="214" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="218" y="208" font-size="12" class="lc-red">G 竖直向下</text>
          <text x="465" y="74" text-anchor="middle" font-size="12" class="lc-muted">施力物体：液体或气体</text>
          <text x="465" y="106" text-anchor="middle" font-size="12" class="lc-blue">方向：竖直向上</text>
          <text x="465" y="138" text-anchor="middle" font-size="12" class="lc-amber">受力物体：浸在其中的物体</text>
          <text x="465" y="170" text-anchor="middle" font-size="12" class="lc-green">沉底物体也可能受浮力</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">浮力不是重力，施力物体不是地球</text>`)
      }
    },
    {
      key: 'p8-buoyancy-t2',
      label: '例 2 · 浮力大小的影响因素',
      panel: {
        title: '例 2（探究影响浮力大小的因素）',
        quizTitle: '关于浮力大小的影响因素，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '浮力大小与物体排开液体的体积有关' },
          { key: 'B', text: '浮力大小与液体的密度有关' },
          { key: 'C', text: '物体浸没后继续下沉，所受浮力增大' },
          { key: 'D', text: '浮力大小与物体的密度、形状无关（初中阶段）' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '物体浸没后继续下沉，V排 不变，浮力不变；浮力与深度无关。',
        rightTip: '浮力只与液体密度和排开液体的体积有关，A、B、D 正确；C 错误。',
        answerText: 'ABD',
        analysis: '大量实验表明，浸在液体中的物体受到的浮力大小只与液体的密度和物体排开液体的体积有关，液体密度越大、排开液体体积越大，浮力越大，A、B 正确；物体完全浸没后继续下沉，排开液体的体积不变，液体密度不变，由 F浮 = ρ液gV排 可知浮力不变，C 错误；体积相同的不同金属块或形状不同的同一物体完全浸没在同种液体中，浮力相同，说明浮力与物体密度、形状无关，D 正确。',
        steps: [
          '①浮力大小与排开液体的体积有关，A 正确。',
          '②浮力大小与液体密度有关，B 正确。',
          '③浸没后 V排 不变，浮力不变，C 错误。',
          '④浮力与物体密度、形状无关，D 正确；选 ABD。'
        ],
        method: '探究浮力影响因素用控制变量法：同一物体同种液体改变浸入体积；同一物体浸没后改变深度；同一物体完全浸没改变液体种类。结论：F浮 = ρ液gV排，与深度、物体密度、形状无关。',
        formula: 'F浮 = ρ液gV排（只与 ρ液、V排 有关）',
        diagramLabel: '浸入体积越大、液体密度越大，浮力越大',
        diagram: svg(`${BG}
          <rect x="60" y="88" width="160" height="112" rx="8" class="lc-blue" opacity="0.22"/>
          <rect x="60" y="88" width="160" height="112" rx="8" fill="none" class="lc-blue-s" stroke-width="2"/>
          <rect x="116" y="96" width="48" height="48" rx="5" class="lc-amber" opacity="0.85"/>
          <text x="140" y="176" text-anchor="middle" font-size="11" class="lc-muted">部分浸入 V排 较小</text>
          <text x="140" y="196" text-anchor="middle" font-size="11" class="lc-blue">F浮 较小</text>
          <rect x="250" y="88" width="160" height="112" rx="8" class="lc-blue" opacity="0.22"/>
          <rect x="250" y="88" width="160" height="112" rx="8" fill="none" class="lc-blue-s" stroke-width="2"/>
          <rect x="306" y="116" width="48" height="70" rx="5" class="lc-amber" opacity="0.85"/>
          <text x="330" y="176" text-anchor="middle" font-size="11" class="lc-muted">完全浸没 V排 较大</text>
          <text x="330" y="196" text-anchor="middle" font-size="11" class="lc-green">F浮 较大</text>
          <line x1="330" y1="116" x2="330" y2="64" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <rect x="450" y="60" width="150" height="140" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="525" y="86" text-anchor="middle" font-size="12" class="lc-amber">影响因素</text>
          <text x="525" y="114" text-anchor="middle" font-size="12" class="lc-text">① 液体密度</text>
          <text x="525" y="142" text-anchor="middle" font-size="12" class="lc-text">② 排开液体体积</text>
          <text x="525" y="172" text-anchor="middle" font-size="11" class="lc-green">浸没后与深度无关</text>
          <text x="320" y="222" text-anchor="middle" font-size="11" class="lc-muted">控制变量法：同一物体、同种液体，改变浸入体积</text>`)
      }
    },
    {
      key: 'p8-buoyancy-t3',
      label: '例 3 · 称重法测浮力',
      panel: {
        title: '例 3（称重法计算浮力）',
        quizTitle: '弹簧测力计下挂一重 4 N 的物体，将物体浸没在水中静止时，弹簧测力计示数为 3 N，则物体受到的浮力为（　　）',
        options: [
          { key: 'A', text: '1 N，方向竖直向上' },
          { key: 'B', text: '3 N，方向竖直向上' },
          { key: 'C', text: '4 N，方向竖直向下' },
          { key: 'D', text: '7 N，方向竖直向上' }
        ],
        answer: 'A',
        wrongTip: '弹簧测力计示数 3 N 是拉力，不是浮力；浮力等于“空气中示数减去液体中示数”。',
        rightTip: 'F浮 = G − F示 = 4 N − 3 N = 1 N，方向竖直向上，选 A。',
        answerText: 'A（1 N，方向竖直向上）',
        analysis: '物体浸没在水中静止时，受到竖直向下的重力 G = 4 N、竖直向上的弹簧测力计拉力 F示 = 3 N 和竖直向上的浮力 F浮。由平衡条件得 F浮 + F示 = G，所以 F浮 = G − F示 = 4 N − 3 N = 1 N，方向竖直向上，A 正确。B 误把拉力当浮力，C 误把重力当浮力，D 把两数相加，均错误。',
        steps: [
          '①对浸没静止的物体进行受力分析：重力向下，拉力、浮力向上。',
          '②列平衡式：F浮 + F示 = G。',
          '③代入数据：F浮 = 4 N − 3 N = 1 N。',
          '④浮力方向总是竖直向上，选 A。'
        ],
        method: '称重法：F浮 = G − F示。G 是物体在空气中的重力（空气中测力计示数），F示 是物体浸入液体静止时的示数。测量时物体不能接触容器底和侧壁，读数时视线与指针相平。',
        formula: 'F浮 = G − F示',
        diagramLabel: '称重法：F浮 = G − F示 = 4 N − 3 N = 1 N',
        diagram: svg(`${BG}
          <line x1="150" y1="30" x2="150" y2="52" class="lc-axis" stroke-width="3"/>
          <rect x="134" y="52" width="32" height="56" rx="6" class="lc-panel" stroke-width="2"/>
          <line x1="150" y1="64" x2="150" y2="96" class="lc-amber-s" stroke-width="3"/>
          <text x="184" y="76" font-size="12" class="lc-amber">F示 = 3 N</text>
          <line x1="150" y1="108" x2="150" y2="132" class="lc-axis" stroke-width="2"/>
          <rect x="112" y="132" width="76" height="48" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="150" y="160" text-anchor="middle" font-size="11" fill="#0b1220">物块</text>
          <line x1="150" y1="132" x2="150" y2="72" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <line x1="150" y1="180" x2="150" y2="220" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="164" y="214" font-size="12" class="lc-red">G = 4 N</text>
          <line x1="150" y1="132" x2="150" y2="96" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="164" y="106" font-size="12" class="lc-amber">F浮 = 1 N</text>
          <rect x="330" y="52" width="260" height="128" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="460" y="82" text-anchor="middle" font-size="13" class="lc-green">称重法</text>
          <text x="460" y="112" text-anchor="middle" font-size="13" class="lc-text">F浮 = G − F示</text>
          <text x="460" y="140" text-anchor="middle" font-size="13" class="lc-amber">= 4 N − 3 N = 1 N</text>
          <text x="460" y="168" text-anchor="middle" font-size="11" class="lc-muted">方向：竖直向上</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">示数减小的数值就是浮力大小</text>`)
      }
    }
  ],
  'p8-archimedes': [
    {
      key: 'p8-archimedes-t1',
      label: '例 1 · 阿基米德原理的理解',
      panel: {
        title: '例 1（阿基米德原理的内容与适用范围）',
        quizTitle: '关于阿基米德原理，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '浸在液体中的物体受到的浮力大小等于它排开液体所受的重力' },
          { key: 'B', text: '浮力大小等于物体自身的重力' },
          { key: 'C', text: '阿基米德原理只适用于液体，不适用于气体' },
          { key: 'D', text: '物体浸没越深，排开液体的重力越大' }
        ],
        answer: 'A',
        wrongTip: '浮力等于排开液体的重力，不一定等于物体重力；原理对气体同样适用。',
        rightTip: '阿基米德原理：F浮 = G排 = ρ液gV排，液体和气体都适用，选 A。',
        answerText: 'A',
        analysis: '阿基米德原理指出：浸在液体中的物体受到向上的浮力，浮力的大小等于它排开液体所受的重力，公式为 F浮 = G排 = m排g = ρ液gV排，A 正确；只有物体漂浮或悬浮时才有 F浮 = G，其他情况下浮力不一定等于自身重力，B 错误；阿基米德原理也适用于气体，C 错误；物体浸没后 V排 不变，排开液体的重力不变，D 错误。',
        steps: [
          '①阿基米德原理内容：F浮 = G排，A 正确。',
          '②F浮 不一定等于 G，只有漂浮、悬浮时相等，B 错误。',
          '③原理适用于液体和气体，C 错误。',
          '④浸没后 V排 不变，G排 不变，D 错误。'
        ],
        method: '理解阿基米德原理抓“排开”二字：浮力等于物体排开的液体（或气体）所受的重力，而不是物体本身的重力。公式 F浮 = G排 = m排g = ρ液gV排 对液体和气体都适用。',
        formula: 'F浮 = G排 = m排g = ρ液gV排',
        diagramLabel: '溢水杯实验：排开水的重力等于浮力',
        diagram: svg(`${BG}
          <path d="M90,92 L250,92 L250,186 L90,186 Z" fill="none" class="lc-blue-s" stroke-width="3"/>
          <path d="M250,108 L300,108 L300,120 L250,120" fill="none" class="lc-blue-s" stroke-width="3"/>
          <rect x="94" y="112" width="152" height="70" class="lc-blue" opacity="0.3"/>
          <line x1="94" y1="112" x2="246" y2="112" class="lc-blue-s" stroke-width="2"/>
          <rect x="140" y="120" width="54" height="46" rx="5" class="lc-amber" opacity="0.85"/>
          <line x1="167" y1="120" x2="167" y2="48" class="lc-axis" stroke-width="2"/>
          <rect x="300" y="150" width="54" height="40" rx="5" class="lc-panel" stroke-width="2"/>
          <rect x="302" y="158" width="50" height="30" class="lc-blue" opacity="0.45"/>
          <text x="327" y="212" text-anchor="middle" font-size="11" class="lc-muted">小桶 G总 − G桶</text>
          <rect x="405" y="54" width="205" height="126" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="507" y="84" text-anchor="middle" font-size="13" class="lc-green">阿基米德原理</text>
          <text x="507" y="112" text-anchor="middle" font-size="13" class="lc-text">F浮 = G排</text>
          <text x="507" y="138" text-anchor="middle" font-size="12" class="lc-amber">G排 = G总 − G桶</text>
          <text x="507" y="164" text-anchor="middle" font-size="11" class="lc-muted">适用于液体和气体</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">浮力大小等于排开液体所受的重力</text>`)
      }
    },
    {
      key: 'p8-archimedes-t2',
      label: '例 2 · V排 与 V物 的关系',
      panel: {
        title: '例 2（V排 的准确理解）',
        quizTitle: '关于阿基米德原理的理解，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '物体完全浸没时，V排 = V物' },
          { key: 'B', text: '物体部分浸入时，V排 等于浸入部分的体积' },
          { key: 'C', text: '由 F浮 = ρ液gV排 可知，浮力大小只与液体密度和排开液体的体积有关' },
          { key: 'D', text: '阿基米德原理只适用于浸没在液体中的物体' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: 'V排 是排开液体的体积，不一定等于物体体积；阿基米德原理对部分浸入、漂浮的物体也适用。',
        rightTip: 'A、B、C 正确；阿基米德原理适用于所有浸在液体或气体中的物体，D 错误。',
        answerText: 'ABC',
        analysis: '物体完全浸没时，物体全部进入液体，排开液体的体积等于物体体积，V排 = V物，A 正确；物体部分浸入时，只有浸入部分排开液体，V排 等于浸入部分的体积，B 正确；由 F浮 = ρ液gV排 可知，浮力只由液体密度和排开液体的体积决定，C 正确；阿基米德原理适用于浸在液体或气体中的所有物体，包括部分浸入、漂浮的物体，D 错误。',
        steps: [
          '①完全浸没：V排 = V物，A 正确。',
          '②部分浸入：V排 等于浸入部分体积，B 正确。',
          '③F浮 = ρ液gV排，浮力只与 ρ液、V排 有关，C 正确。',
          '④原理对部分浸入和气体也适用，D 错误；选 ABC。'
        ],
        method: '分清“排开液体的体积”与“物体体积”：完全浸没两者相等；部分浸入 V排 等于浸入部分的体积；漂浮时 V排 等于液面以下那部分体积。浸没后继续下沉 V排 不变。',
        formula: 'F浮 = ρ液gV排；浸没时 V排 = V物，部分浸入时 V排 < V物',
        diagramLabel: '完全浸没 V排 = V物，部分浸入 V排 < V物',
        diagram: svg(`${BG}
          <rect x="60" y="80" width="180" height="120" rx="8" class="lc-blue" opacity="0.22"/>
          <rect x="60" y="80" width="180" height="120" rx="8" fill="none" class="lc-blue-s" stroke-width="2"/>
          <rect x="110" y="108" width="80" height="70" rx="6" class="lc-amber" opacity="0.85"/>
          <text x="150" y="150" text-anchor="middle" font-size="11" fill="#0b1220">V物</text>
          <text x="150" y="218" text-anchor="middle" font-size="12" class="lc-green">完全浸没：V排 = V物</text>
          <rect x="330" y="80" width="180" height="120" rx="8" class="lc-blue" opacity="0.22"/>
          <rect x="330" y="80" width="180" height="120" rx="8" fill="none" class="lc-blue-s" stroke-width="2"/>
          <rect x="380" y="46" width="80" height="92" rx="6" fill="none" class="lc-muted" stroke-width="2" stroke-dasharray="5 4"/>
          <rect x="380" y="80" width="80" height="58" rx="6" class="lc-amber" opacity="0.85"/>
          <text x="420" y="114" text-anchor="middle" font-size="11" fill="#0b1220">V排</text>
          <text x="420" y="218" text-anchor="middle" font-size="12" class="lc-amber">部分浸入：V排 &lt; V物</text>
          <text x="320" y="34" text-anchor="middle" font-size="11" class="lc-muted">虚线为物体总体积，阴影为排开液体的体积</text>`)
      }
    },
    {
      key: 'p8-archimedes-t3',
      label: '例 3 · 阿基米德原理计算',
      panel: {
        title: '例 3（利用 F浮 = ρ液gV排 计算）',
        quizTitle: '体积为 100 cm³ 的物体浸没在水中，g 取 10 N/kg，ρ水 = 1.0×10³ kg/m³，则它受到的浮力为（　　）',
        options: [
          { key: 'A', text: '0.1 N' },
          { key: 'B', text: '0.5 N' },
          { key: 'C', text: '1 N' },
          { key: 'D', text: '10 N' }
        ],
        answer: 'C',
        wrongTip: '先把 100 cm³ 换算成 1×10⁻⁴ m³，再代入 F浮 = ρ液gV排，避免数量级出错。',
        rightTip: 'V排 = 100 cm³ = 1×10⁻⁴ m³，F浮 = 1.0×10³ × 10 × 1×10⁻⁴ N = 1 N，选 C。',
        answerText: 'C（1 N）',
        analysis: '物体浸没在水中，排开水的体积等于物体体积：V排 = V物 = 100 cm³ = 100×10⁻⁶ m³ = 1×10⁻⁴ m³。由阿基米德原理得 F浮 = ρ水gV排 = 1.0×10³ kg/m³ × 10 N/kg × 1×10⁻⁴ m³ = 1 N，C 正确。A 单位换算错误，B、D 数量级错误。',
        steps: [
          '①单位换算：100 cm³ = 1×10⁻⁴ m³。',
          '②物体浸没，V排 = V物 = 1×10⁻⁴ m³。',
          '③代入公式：F浮 = ρ水gV排 = 1.0×10³ × 10 × 1×10⁻⁴ N。',
          '④计算得 F浮 = 1 N，选 C。'
        ],
        method: '阿基米德原理计算三步：①统一单位（ρ 用 kg/m³，V 用 m³）；②确定 V排（浸没时等于 V物，部分浸入时取浸入部分体积）；③代入 F浮 = ρ液gV排。常用变形：V排 = F浮/(ρ液g)，ρ液 = F浮/(gV排)。',
        formula: 'F浮 = ρ液gV排；1 cm³ = 1×10⁻⁶ m³',
        diagramLabel: '100 cm³ 物体浸没水中受到 1 N 浮力',
        diagram: svg(`${BG}
          <rect x="70" y="72" width="260" height="132" rx="10" class="lc-blue" opacity="0.22"/>
          <rect x="70" y="72" width="260" height="132" rx="10" fill="none" class="lc-blue-s" stroke-width="2"/>
          <line x1="70" y1="74" x2="330" y2="74" class="lc-blue-s" stroke-width="2"/>
          <rect x="156" y="104" width="84" height="72" rx="8" class="lc-amber" opacity="0.85"/>
          <text x="198" y="146" text-anchor="middle" font-size="12" fill="#0b1220">100 cm³</text>
          <line x1="198" y1="104" x2="198" y2="44" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#p8b-green)"/>
          <text x="212" y="58" font-size="13" class="lc-green">F浮 = 1 N</text>
          <rect x="400" y="56" width="210" height="128" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="505" y="84" text-anchor="middle" font-size="12" class="lc-amber">单位换算</text>
          <text x="505" y="110" text-anchor="middle" font-size="12" class="lc-text">100 cm³ = 1×10⁻⁴ m³</text>
          <text x="505" y="138" text-anchor="middle" font-size="12" class="lc-blue">F浮 = ρ水gV排</text>
          <text x="505" y="164" text-anchor="middle" font-size="12" class="lc-green">= 1.0×10³ × 10 × 1×10⁻⁴ N = 1 N</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">浸没时 V排 = V物；计算前先统一单位</text>`)
      }
    }
  ],
  'p8-float-sink': [
    {
      key: 'p8-float-sink-t1',
      label: '例 1 · 物体的浮沉条件',
      panel: {
        title: '例 1（受力比较判断浮沉）',
        quizTitle: '一个物体浸没在水中时受到的浮力大于重力，松手后物体将（　　）',
        options: [
          { key: 'A', text: '上浮，最终漂浮在水面上' },
          { key: 'B', text: '下沉，最终沉到水底' },
          { key: 'C', text: '悬浮在水中' },
          { key: 'D', text: '静止在水中不动' }
        ],
        answer: 'A',
        wrongTip: '浸没时 F浮 > G 物体上浮；上浮过程中 V排 减小、浮力减小，最终漂浮时 F浮 = G。',
        rightTip: 'F浮 > G 时合力向上，物体上浮，最终漂浮在水面上，选 A。',
        answerText: 'A',
        analysis: '物体浸没在水中时受到竖直向上的浮力 F浮 和竖直向下的重力 G。当 F浮 > G 时，物体受到的合力竖直向上，物体上浮；上浮过程中物体逐渐露出液面，排开水的体积减小，浮力减小，当浮力减小到等于重力时，物体静止在水面上，即最终漂浮，此时 F浮 = G，A 正确，B、C、D 错误。',
        steps: [
          '①浸没时受力：浮力竖直向上，重力竖直向下。',
          '②F浮 > G，合力向上，物体上浮。',
          '③上浮露出液面，V排 减小，浮力减小。',
          '④最终漂浮，F浮 = G，选 A。'
        ],
        method: '浮沉条件（浸没时受力比较）：F浮 > G 上浮→最终漂浮 F浮 = G；F浮 = G 悬浮；F浮 < G 下沉→沉底，受支持力 F浮 + N = G。注意区分“上浮过程”和“最终漂浮状态”。',
        formula: '浸没时比较 F浮 与 G；漂浮、悬浮时 F浮 = G',
        diagramLabel: 'F浮 > G 上浮，F浮 = G 悬浮，F浮 < G 下沉',
        diagram: svg(`${BG}
          <rect x="40" y="50" width="170" height="130" rx="10" class="lc-panel" stroke-width="2"/>
          <circle cx="125" cy="112" r="24" class="lc-amber" opacity="0.8"/>
          <line x1="125" y1="112" x2="125" y2="62" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <line x1="125" y1="112" x2="125" y2="158" class="lc-red-s lc-arrow" stroke-width="2" marker-end="url(#p8b-red)"/>
          <text x="125" y="174" text-anchor="middle" font-size="11" class="lc-green">F浮 &gt; G 上浮</text>
          <rect x="235" y="50" width="170" height="130" rx="10" class="lc-panel" stroke-width="2"/>
          <circle cx="320" cy="112" r="24" class="lc-blue" opacity="0.8"/>
          <line x1="320" y1="112" x2="320" y2="62" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <line x1="320" y1="112" x2="320" y2="162" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="320" y="174" text-anchor="middle" font-size="11" class="lc-blue">F浮 = G 悬浮</text>
          <rect x="430" y="50" width="170" height="130" rx="10" class="lc-panel" stroke-width="2"/>
          <circle cx="515" cy="112" r="24" class="lc-muted" opacity="0.8"/>
          <line x1="515" y1="112" x2="515" y2="70" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <line x1="515" y1="112" x2="515" y2="158" class="lc-red-s lc-arrow" stroke-width="4" marker-end="url(#p8b-red)"/>
          <text x="515" y="174" text-anchor="middle" font-size="11" class="lc-red">F浮 &lt; G 下沉</text>
          <text x="320" y="210" text-anchor="middle" font-size="11" class="lc-muted">漂浮与悬浮都是平衡状态：F浮 = G</text>`)
      }
    },
    {
      key: 'p8-float-sink-t2',
      label: '例 2 · 浮沉条件的应用',
      panel: {
        title: '例 2（轮船、潜水艇、密度计原理）',
        quizTitle: '关于物体的浮沉条件及应用，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '浸没时 F浮 = G，物体悬浮，此时实心均匀物体 ρ物 = ρ液' },
          { key: 'B', text: '轮船从河里驶入海里，受到的浮力不变，排开海水体积变小' },
          { key: 'C', text: '潜水艇浸没时靠改变自身重力实现上浮和下潜' },
          { key: 'D', text: '密度计的刻度是均匀的' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '密度计漂浮时 F浮 = G，V排 与 ρ液 成反比，所以刻度不均匀，且上小下大。',
        rightTip: 'A、B、C 正确；密度计刻度不均匀，D 错误。',
        answerText: 'ABC',
        analysis: '物体悬浮时全部浸没且处于平衡状态，F浮 = G；对实心均匀物体，由 ρ液gV物 = ρ物gV物 得 ρ物 = ρ液，A 正确；轮船始终漂浮，F浮 = G 不变，海水密度大于河水密度，由 V排 = F浮/(ρ液g) 可知 V排 变小，船身上浮一些，B 正确；潜水艇浸没时 V排 不变、浮力几乎不变，靠水舱充排水改变自身重力实现浮沉，C 正确；密度计漂浮时浮力不变，V排 与 ρ液 成反比，刻度不均匀且上小下大，D 错误。',
        steps: [
          '①悬浮：F浮 = G，实心均匀物体 ρ物 = ρ液，A 正确。',
          '②轮船河到海：漂浮浮力不变，ρ液 变大则 V排 变小，B 正确。',
          '③潜水艇：浮力几乎不变，改变自身重力，C 正确。',
          '④密度计刻度不均匀、上小下大，D 错误；选 ABC。'
        ],
        method: '三类应用对比：轮船—空心增大 V排，漂浮 F浮 = G，河到海浮力不变、V排 变小；潜水艇—浸没浮力不变，改变自身重力；密度计—漂浮 F浮 = G，刻度上小下大且不均匀，液体密度越大越上浮。',
        diagramLabel: '轮船、潜水艇、密度计的原理对比',
        diagram: svg(`${BG}
          <rect x="36" y="44" width="180" height="150" rx="10" class="lc-panel" stroke-width="2"/>
          <path d="M72,104 L184,104 L166,132 L90,132 Z" class="lc-amber" opacity="0.8"/>
          <rect x="102" y="82" width="46" height="22" rx="4" class="lc-blue" opacity="0.8"/>
          <line x1="66" y1="104" x2="190" y2="104" class="lc-blue-s" stroke-width="2"/>
          <text x="126" y="158" text-anchor="middle" font-size="11" class="lc-amber">轮船：空心增 V排</text>
          <text x="126" y="180" text-anchor="middle" font-size="10" class="lc-muted">漂浮 F浮 = G</text>
          <rect x="230" y="44" width="180" height="150" rx="10" class="lc-panel" stroke-width="2"/>
          <ellipse cx="320" cy="108" rx="52" ry="24" class="lc-blue" opacity="0.8"/>
          <rect x="300" y="86" width="40" height="18" rx="5" class="lc-amber" opacity="0.85"/>
          <line x1="320" y1="130" x2="320" y2="156" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <text x="320" y="178" text-anchor="middle" font-size="11" class="lc-blue">潜水艇：改自身重力</text>
          <text x="320" y="202" text-anchor="middle" font-size="10" class="lc-muted">浸没浮力几乎不变</text>
          <rect x="424" y="44" width="180" height="150" rx="10" class="lc-panel" stroke-width="2"/>
          <rect x="504" y="58" width="18" height="84" rx="8" class="lc-amber" opacity="0.85"/>
          <circle cx="513" cy="142" r="13" class="lc-amber" opacity="0.85"/>
          <line x1="486" y1="132" x2="548" y2="132" class="lc-blue-s" stroke-width="2"/>
          <text x="540" y="80" font-size="10" class="lc-text">上小</text>
          <text x="540" y="122" font-size="10" class="lc-text">下大</text>
          <text x="514" y="178" font-size="11" class="lc-green">密度计：漂浮 F浮 = G</text>
          <text x="514" y="202" text-anchor="middle" font-size="10" class="lc-muted">刻度不均匀</text>
          <text x="320" y="222" text-anchor="middle" font-size="11" class="lc-muted">轮船河到海：浮力不变，V排 变小，上浮一些</text>`)
      }
    },
    {
      key: 'p8-float-sink-t3',
      label: '例 3 · 漂浮计算',
      panel: {
        title: '例 3（漂浮时浮力与排开体积的计算）',
        quizTitle: '把重 5 N 的木块放入水中，木块静止后漂浮在水面上，则木块受到的浮力及排开水的体积分别为（g 取 10 N/kg，ρ水 = 1.0×10³ kg/m³）（　　）',
        options: [
          { key: 'A', text: '5 N，5×10⁻⁴ m³' },
          { key: 'B', text: '5 N，1×10⁻³ m³' },
          { key: 'C', text: '0 N，0 m³' },
          { key: 'D', text: '10 N，1×10⁻³ m³' }
        ],
        answer: 'A',
        wrongTip: '漂浮时 F浮 = G = 5 N，不是 0；再由 V排 = F浮/(ρ水g) 求体积，注意单位可换算为 cm³。',
        rightTip: '漂浮 F浮 = G = 5 N；V排 = 5/(1.0×10³×10) m³ = 5×10⁻⁴ m³ = 500 cm³，选 A。',
        answerText: 'A（5 N，5×10⁻⁴ m³）',
        analysis: '木块静止后漂浮在水面上，处于平衡状态，受到的浮力与重力平衡，F浮 = G = 5 N。由阿基米德原理 F浮 = ρ水gV排 得 V排 = F浮/(ρ水g) = 5 N/(1.0×10³ kg/m³ × 10 N/kg) = 5×10⁻⁴ m³ = 500 cm³，A 正确。B 体积计算错误，C 误认为漂浮不受浮力，D 误把浮力当作 2G。',
        steps: [
          '①木块漂浮，二力平衡：F浮 = G = 5 N。',
          '②由 F浮 = ρ水gV排 变形得 V排 = F浮/(ρ水g)。',
          '③代入数据：V排 = 5/(1.0×10³ × 10) m³ = 5×10⁻⁴ m³。',
          '④换算为 500 cm³，对照选项选 A。'
        ],
        method: '漂浮（悬浮）计算：先由平衡条件得 F浮 = G，再由阿基米德原理求 V排 = G/(ρ液g)；若求物体密度，用 ρ物 = G/(gV物)，漂浮时还有 V排/V物 = ρ物/ρ液。',
        formula: '漂浮：F浮 = G；V排 = F浮/(ρ液g)；V排/V物 = ρ物/ρ液',
        diagramLabel: '木块漂浮：F浮 = G = 5 N，V排 = 500 cm³',
        diagram: svg(`${BG}
          <rect x="80" y="100" width="300" height="110" rx="10" class="lc-blue" opacity="0.22"/>
          <rect x="80" y="100" width="300" height="110" rx="10" fill="none" class="lc-blue-s" stroke-width="2"/>
          <line x1="80" y1="102" x2="380" y2="102" class="lc-blue-s" stroke-width="2"/>
          <rect x="170" y="52" width="110" height="82" rx="8" class="lc-amber" opacity="0.85"/>
          <rect x="170" y="102" width="110" height="32" class="lc-amber" opacity="0.4"/>
          <line x1="225" y1="100" x2="225" y2="40" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#p8b-green)"/>
          <text x="240" y="56" font-size="13" class="lc-green">F浮 = G = 5 N</text>
          <line x1="225" y1="102" x2="225" y2="162" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="240" y="150" font-size="12" class="lc-red">G = 5 N</text>
          <rect x="420" y="56" width="190" height="124" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="515" y="84" text-anchor="middle" font-size="12" class="lc-amber">漂浮条件</text>
          <text x="515" y="112" text-anchor="middle" font-size="12" class="lc-text">F浮 = G = 5 N</text>
          <text x="515" y="140" text-anchor="middle" font-size="12" class="lc-blue">V排 = F浮/(ρ水g)</text>
          <text x="515" y="166" text-anchor="middle" font-size="11" class="lc-green">= 5×10⁻⁴ m³ = 500 cm³</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">阴影部分为浸入水中的体积 V排</text>`)
      }
    }
  ],
  'p8-buoyancy-topic': [
    {
      key: 'p8-buoyancy-topic-t1',
      label: '例 1 · 称重法与浮力图像',
      panel: {
        title: '例 1（称重法、F示-h 图像与密度计算）',
        quizTitle: '弹簧测力计下挂一金属块，在空气中静止时示数为 10 N，将金属块逐渐浸入水中，浸没后示数变为 6 N（g 取 10 N/kg，ρ水 = 1.0×10³ kg/m³）。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '金属块浸没前，弹簧测力计示数随浸入深度增大而增大' },
          { key: 'B', text: '金属块浸没后继续下沉，弹簧测力计示数保持 6 N 不变' },
          { key: 'C', text: '金属块受到的浮力为 6 N' },
          { key: 'D', text: '金属块的密度为 4×10³ kg/m³' }
        ],
        answer: 'B',
        wrongTip: '浸入过程中示数减小，浸没后示数不变；浮力是 G − F示 = 4 N，不是 6 N；求密度别忘 V物 = V排。',
        rightTip: '浸没后 V排 不变，浮力不变，示数保持 6 N，B 正确；F浮 = 4 N，ρ = 2.5×10³ kg/m³。',
        answerText: 'B',
        analysis: '金属块逐渐浸入水中时，排开水的体积增大，浮力增大，弹簧测力计示数 F示 = G − F浮 逐渐减小，A 错误；完全浸没后继续下沉，V排 不变，浮力不变，示数保持 6 N 不变，B 正确；金属块受到的浮力 F浮 = G − F示 = 10 N − 6 N = 4 N，C 错误；由 F浮 = ρ水gV排 得 V物 = V排 = 4 N/(1.0×10³ kg/m³ × 10 N/kg) = 4×10⁻⁴ m³，质量 m = G/g = 1 kg，密度 ρ = m/V物 = 1 kg/(4×10⁻⁴ m³) = 2.5×10³ kg/m³，D 错误。',
        steps: [
          '①浸入过程 V排 增大 → F浮 增大 → 示数减小；浸没后 V排 不变，示数不变，A 错误。',
          '②浸没后继续下沉浮力不变，示数保持 6 N，B 正确。',
          '③F浮 = G − F示 = 10 N − 6 N = 4 N，C 错误。',
          '④V物 = V排 = F浮/(ρ水g) = 4×10⁻⁴ m³，m = G/g = 1 kg，ρ = 2.5×10³ kg/m³，D 错误。'
        ],
        method: 'F示-h 图像三段：未接触液面水平（示数 = G）；逐渐浸入时线性减小（V排 增大）；浸没后水平（示数 = G − F浮，最小但不为零）。由图像可读出 G 和完全浸没时的 F浮，再求 V物 = F浮/(ρ液g) 和 ρ物 = Gρ液/(G − F示)。',
        formula: 'F浮 = G − F示；V物 = V排 = F浮/(ρ液g)；ρ物 = Gρ液/(G − F示)',
        diagramLabel: 'F示-h 图像：先水平、再减小、浸没后不变',
        diagram: svg(`${BG}
          <line x1="90" y1="190" x2="560" y2="190" class="lc-axis" stroke-width="2" marker-end="url(#p8b-axis)"/>
          <line x1="90" y1="190" x2="90" y2="34" class="lc-axis" stroke-width="2" marker-end="url(#p8b-axis)"/>
          <text x="552" y="212" font-size="12" class="lc-muted">h</text>
          <text x="60" y="42" font-size="12" class="lc-muted">F示/N</text>
          <polyline points="90,60 210,60 380,140 540,140" fill="none" class="lc-amber-s" stroke-width="3"/>
          <line x1="90" y1="60" x2="540" y2="60" class="lc-muted" stroke-dasharray="4 4" opacity="0.5"/>
          <line x1="90" y1="140" x2="540" y2="140" class="lc-muted" stroke-dasharray="4 4" opacity="0.5"/>
          <text x="68" y="64" font-size="11" class="lc-amber">10</text>
          <text x="74" y="144" font-size="11" class="lc-green">6</text>
          <circle cx="210" cy="60" r="4" class="lc-blue"/>
          <circle cx="380" cy="140" r="4" class="lc-blue"/>
          <text x="210" y="46" text-anchor="middle" font-size="10" class="lc-muted">刚接触液面</text>
          <text x="380" y="164" text-anchor="middle" font-size="10" class="lc-muted">刚好浸没</text>
          <rect x="420" y="44" width="170" height="70" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="505" y="68" text-anchor="middle" font-size="11" class="lc-text">浸入：F浮 增大</text>
          <text x="505" y="92" text-anchor="middle" font-size="11" class="lc-green">浸没后：F浮 不变</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">浸没后继续下沉，下表面压强变大，但浮力不变</text>`)
      }
    },
    {
      key: 'p8-buoyancy-topic-t2',
      label: '例 2 · 阿基米德原理实验误差',
      panel: {
        title: '例 2（溢水杯实验步骤与误差分析）',
        quizTitle: '在“探究浮力大小与排开液体所受重力的关系”实验中，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '实验前应将溢水杯中的水装满至溢水口' },
          { key: 'B', text: '应先测空桶的重力，再测桶和溢出水的总重力' },
          { key: 'C', text: '若溢水杯未装满水，测得排开水的重力比实际浮力偏小' },
          { key: 'D', text: '物体浸入后可以接触溢水杯底部和侧壁' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '溢水杯未装满水、先测总重后测空桶都会使 G排 偏小；物体接触杯底或杯壁会使测力计示数不准。',
        rightTip: 'A、B、C 正确；物体不能接触杯底和杯壁，D 错误。',
        answerText: 'ABC',
        analysis: '实验前溢水杯中的水必须装满至溢水口，否则物体浸入后先有部分水留在杯内而没有溢出，收集到的溢出水偏少，由 G排 = G总 − G桶 可知测得排开水的重力偏小，A、C 正确；应先测空桶的重力，再测桶和溢出水的总重力，若先测总重后倒出水测空桶，桶壁残留的水会使 G桶 偏大，算出的 G排 偏小，B 正确；物体浸入后不能接触溢水杯底部和侧壁，细线应竖直，否则弹簧测力计示数不准确，D 错误。',
        steps: [
          '①溢水杯装满水至溢水口，保证溢出的水等于排开的水，A 正确。',
          '②先测空桶 G桶，再测桶和水总重 G总，B 正确。',
          '③未装满水时溢出水偏少，G排 偏小，C 正确。',
          '④物体不能接触杯底、杯壁，D 错误；选 ABC。'
        ],
        method: '溢水杯实验顺序：测空桶 G桶 → 测物块 G物 → 溢水杯装满水至溢水口，物块缓慢浸没读 F示 → 测桶和水总重 G总。计算 F浮 = G物 − F示，G排 = G总 − G桶，比较两者。误差口诀：杯不满、先总后桶，G排 偏小。',
        formula: 'F浮 = G物 − F示；G排 = G总 − G桶',
        diagramLabel: '溢水杯实验：杯要满、先测空桶、物块不碰杯',
        diagram: svg(`${BG}
          <path d="M70,80 L230,80 L230,180 L70,180 Z" fill="none" class="lc-blue-s" stroke-width="3"/>
          <path d="M230,96 L284,96 L284,108 L230,108" fill="none" class="lc-blue-s" stroke-width="3"/>
          <rect x="74" y="100" width="152" height="76" class="lc-blue" opacity="0.3"/>
          <line x1="74" y1="100" x2="226" y2="100" class="lc-blue-s" stroke-width="2"/>
          <rect x="124" y="108" width="52" height="44" rx="5" class="lc-amber" opacity="0.85"/>
          <line x1="150" y1="108" x2="150" y2="40" class="lc-axis" stroke-width="2"/>
          <rect x="282" y="146" width="52" height="38" rx="5" class="lc-panel" stroke-width="2"/>
          <rect x="284" y="156" width="48" height="26" class="lc-blue" opacity="0.45"/>
          <text x="308" y="204" text-anchor="middle" font-size="10" class="lc-muted">小桶 G总−G桶</text>
          <rect x="376" y="46" width="234" height="146" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="493" y="72" text-anchor="middle" font-size="12" class="lc-green">正确顺序</text>
          <text x="493" y="96" text-anchor="middle" font-size="11" class="lc-text">① 测空桶 G桶</text>
          <text x="493" y="118" text-anchor="middle" font-size="11" class="lc-text">② 测物块 G物</text>
          <text x="493" y="140" text-anchor="middle" font-size="11" class="lc-text">③ 杯装满水，浸没读 F示</text>
          <text x="493" y="162" text-anchor="middle" font-size="11" class="lc-text">④ 测桶和水总重 G总</text>
          <text x="493" y="182" text-anchor="middle" font-size="10" class="lc-red">杯未满 / 先总后桶 → G排 偏小</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">结论：F浮 = G排，即阿基米德原理</text>`)
      }
    },
    {
      key: 'p8-buoyancy-topic-t3',
      label: '例 3 · 轮船、潜水艇与密度计',
      panel: {
        title: '例 3（浮力应用综合辨析）',
        quizTitle: '关于轮船、潜水艇和密度计，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '轮船从长江驶入东海，受到的浮力变大' },
          { key: 'B', text: '潜水艇浸没后继续下潜，受到的浮力变大' },
          { key: 'C', text: '密度计漂浮在液体中，液体密度越大，浸入液体的体积越小' },
          { key: 'D', text: '气球升空过程中，受到空气的浮力方向竖直向下' }
        ],
        answer: 'C',
        wrongTip: '轮船、密度计都是漂浮，F浮 = G 不变；潜水艇浸没后 V排 不变，浮力不变；浮力方向总是竖直向上。',
        rightTip: '密度计漂浮 F浮 = G，ρ液 越大 V排 越小，C 正确。',
        answerText: 'C',
        analysis: '轮船从长江驶入东海始终漂浮，F浮 = G，重力不变，浮力不变，A 错误；潜水艇浸没后继续下潜，排开水的体积和液体密度都不变，由 F浮 = ρ液gV排 可知浮力不变，它靠改变自身重力实现下潜，B 错误；密度计漂浮在液体中，F浮 = G 不变，由 F浮 = ρ液gV排 可知液体密度越大，排开液体的体积越小，即浸入液体的体积越小，C 正确；浮力的方向总是竖直向上，D 错误。',
        steps: [
          '①轮船始终漂浮，浮力等于重力，不变，A 错误。',
          '②潜水艇浸没后 V排 不变，浮力不变，B 错误。',
          '③密度计漂浮 F浮 = G，ρ液 越大 V排 越小，C 正确。',
          '④浮力方向总是竖直向上，D 错误。'
        ],
        method: '浮力应用三模型：轮船—漂浮 F浮 = G，河到海浮力不变、V排 变小、上浮一些；潜水艇—浸没时 F浮 不变，靠改变自身重力上浮下潜；密度计—漂浮 F浮 = G，刻度上小下大、不均匀，密度越大越上浮。',
        formula: '漂浮：F浮 = G；V排 = F浮/(ρ液g)，V排 与 ρ液 成反比',
        diagramLabel: '密度计刻度上小下大，液体密度越大越上浮',
        diagram: svg(`${BG}
          <rect x="70" y="74" width="210" height="136" rx="10" class="lc-blue" opacity="0.22"/>
          <rect x="70" y="74" width="210" height="136" rx="10" fill="none" class="lc-blue-s" stroke-width="2"/>
          <line x1="70" y1="76" x2="280" y2="76" class="lc-blue-s" stroke-width="2"/>
          <rect x="162" y="44" width="20" height="140" rx="9" class="lc-amber" opacity="0.85"/>
          <circle cx="172" cy="172" r="16" class="lc-amber" opacity="0.85"/>
          <line x1="142" y1="128" x2="204" y2="128" class="lc-green-s" stroke-width="2"/>
          <text x="132" y="100" text-anchor="end" font-size="10" class="lc-text">小</text>
          <text x="132" y="166" text-anchor="end" font-size="10" class="lc-text">大</text>
          <text x="172" y="224" text-anchor="middle" font-size="11" class="lc-muted">密度计：刻度上小下大、不均匀</text>
          <rect x="340" y="50" width="120" height="130" rx="10" class="lc-panel" stroke-width="2"/>
          <path d="M362,102 L438,102 L424,128 L376,128 Z" class="lc-blue" opacity="0.8"/>
          <text x="400" y="86" text-anchor="middle" font-size="11" class="lc-blue">轮船</text>
          <text x="400" y="152" text-anchor="middle" font-size="10" class="lc-muted">漂浮 F浮 = G</text>
          <text x="400" y="170" text-anchor="middle" font-size="10" class="lc-muted">河→海 V排 变小</text>
          <rect x="480" y="50" width="130" height="130" rx="10" class="lc-panel" stroke-width="2"/>
          <ellipse cx="545" cy="108" rx="40" ry="20" class="lc-green" opacity="0.75"/>
          <text x="545" y="88" text-anchor="middle" font-size="11" class="lc-green">潜水艇</text>
          <text x="545" y="152" text-anchor="middle" font-size="10" class="lc-muted">浸没浮力不变</text>
          <text x="545" y="170" text-anchor="middle" font-size="10" class="lc-muted">改变自身重力</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">密度计液体密度越大，V排 越小，越上浮</text>`)
      }
    },
    {
      key: 'p8-buoyancy-topic-t4',
      label: '例 4 · 浮力与压强综合',
      panel: {
        title: '例 4（压力差、液体压强与浮力综合）',
        quizTitle: '一个边长为 0.1 m 的正方体浸没在水中，上表面距水面 0.2 m，g 取 10 N/kg，ρ水 = 1.0×10³ kg/m³，下列计算结果正确的是（　　）',
        options: [
          { key: 'A', text: '上表面受到水的压强为 1×10³ Pa' },
          { key: 'B', text: '下表面受到水的压强为 2×10³ Pa' },
          { key: 'C', text: '上、下表面受到的压力差为 10 N' },
          { key: 'D', text: '浮力等于上表面受到的压力' }
        ],
        answer: 'C',
        wrongTip: '下表面深度 = 上表面深度 + 边长 = 0.3 m；压力差等于浮力，不是上表面压力。注意面积 S = (0.1 m)² = 0.01 m²。',
        rightTip: 'p上 = 2000 Pa，p下 = 3000 Pa，压力差 = (3000−2000)×0.01 N = 10 N，选 C。',
        answerText: 'C（压力差为 10 N）',
        analysis: '上表面深度 h上 = 0.2 m，受到水的压强 p上 = ρ水gh上 = 1.0×10³ kg/m³ × 10 N/kg × 0.2 m = 2×10³ Pa，A 错误；下表面深度 h下 = 0.2 m + 0.1 m = 0.3 m，受到水的压强 p下 = 1.0×10³ × 10 × 0.3 Pa = 3×10³ Pa，B 错误；正方体一个面的面积 S = (0.1 m)² = 0.01 m²，上表面受到向下的压力 F向下 = p上S = 2×10³ Pa × 0.01 m² = 20 N，下表面受到向上的压力 F向上 = p下S = 3×10³ Pa × 0.01 m² = 30 N，压力差即浮力 F浮 = F向上 − F向下 = 30 N − 20 N = 10 N，C 正确；浮力等于上下表面压力差，不等于上表面受到的压力，D 错误。也可由 F浮 = ρ水gV排 = 1.0×10³ × 10 × 1×10⁻³ N = 10 N 验证。',
        steps: [
          '①上表面深度 0.2 m：p上 = ρgh上 = 2×10³ Pa，A 错误。',
          '②下表面深度 0.3 m：p下 = ρgh下 = 3×10³ Pa，B 错误。',
          '③面积 S = 0.01 m²，F向下 = 20 N，F向上 = 30 N。',
          '④F浮 = F向上 − F向下 = 10 N，C 正确、D 错误。'
        ],
        method: '柱体浸没的压力差法：p下 = ρ液g(h上 + a)，p上 = ρ液gh上，S = a²；F浮 = (p下 − p上)S = ρ液ga·a² = ρ液gV。浮力也可以用阿基米德原理直接求，两种方法结果应一致，可用来检验。',
        formula: 'p = ρ液gh；F = pS；F浮 = F向上 − F向下 = ρ液gV排',
        diagramLabel: '正方体上下表面压力差等于浮力',
        diagram: svg(`${BG}
          <rect x="70" y="38" width="290" height="170" rx="10" class="lc-blue" opacity="0.2"/>
          <rect x="70" y="38" width="290" height="170" rx="10" fill="none" class="lc-blue-s" stroke-width="2"/>
          <line x1="70" y1="40" x2="360" y2="40" class="lc-blue-s" stroke-width="2"/>
          <rect x="140" y="98" width="90" height="90" rx="6" class="lc-amber" opacity="0.85"/>
          <text x="185" y="148" text-anchor="middle" font-size="11" fill="#0b1220">边长 0.1 m</text>
          <line x1="185" y1="98" x2="185" y2="76" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="200" y="82" font-size="11" class="lc-red">F向下 = 20 N</text>
          <line x1="185" y1="188" x2="185" y2="212" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="200" y="212" font-size="11" class="lc-green">F向上 = 30 N</text>
          <line x1="360" y1="40" x2="360" y2="98" class="lc-axis" stroke-dasharray="4 4"/>
          <text x="372" y="70" font-size="10" class="lc-muted">0.2 m</text>
          <line x1="360" y1="40" x2="360" y2="188" class="lc-axis" stroke-dasharray="4 4"/>
          <text x="372" y="122" font-size="10" class="lc-muted">0.3 m</text>
          <rect x="430" y="46" width="180" height="142" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="520" y="72" text-anchor="middle" font-size="12" class="lc-amber">压力差法</text>
          <text x="520" y="96" text-anchor="middle" font-size="11" class="lc-text">p上 = 2000 Pa</text>
          <text x="520" y="118" text-anchor="middle" font-size="11" class="lc-text">p下 = 3000 Pa</text>
          <text x="520" y="142" text-anchor="middle" font-size="11" class="lc-blue">ΔF = Δp·S</text>
          <text x="520" y="166" text-anchor="middle" font-size="12" class="lc-green">F浮 = 10 N</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lc-muted">F浮 = F向上 − F向下 = 30 N − 20 N = 10 N</text>`)
      }
    }
  ]
}
