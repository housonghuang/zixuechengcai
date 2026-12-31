import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh1: Record<string, CoachTab[]> = {
  'p8-force': [
    {
      key: 'p8-force-t1',
      label: '例 1 · 力的作用效果',
      panel: {
        title: '例 1（力的作用效果辨析）',
        quizTitle: '下列现象中，不能说明“力可以改变物体运动状态”的是（　　）',
        options: [
          { key: 'A', text: '用力踢静止的足球，足球飞出去' },
          { key: 'B', text: '汽车紧急刹车后停下' },
          { key: 'C', text: '运动员将球踢出后球改变飞行方向' },
          { key: 'D', text: '用手捏橡皮泥，橡皮泥变扁' }
        ],
        answer: 'D',
        wrongTip: '运动状态改变包括速度大小改变和运动方向改变；使物体变扁属于改变形状。',
        rightTip: 'A、B、C 中物体速度大小或方向发生变化，D 中橡皮泥形状改变，选 D。',
        answerText: 'D',
        analysis: '力的作用效果有两种：改变物体的形状、改变物体的运动状态。A 中足球由静止变为运动，B 中汽车由运动变为静止，C 中球的运动方向改变，都属于运动状态改变；D 中用手捏橡皮泥使其变扁，是力改变了物体的形状，不能说明力改变运动状态，选 D。',
        steps: [
          '①明确运动状态改变的标志：速度大小改变或运动方向改变。',
          '②A、B、C 三项中物体的速度大小或方向发生了变化。',
          '③D 项中橡皮泥的形状改变，属于力改变物体形状。',
          '④故选 D。'
        ],
        method: '判断力的作用效果：看物体“形状”是否改变、看“速度大小或方向”是否改变。一个力可以同时产生两种效果，但题目问“不能说明”时要找只体现形状改变的一项。',
        diagramLabel: '力可以改变物体的运动状态或形状',
        diagram: svg(`${BG}
          <rect x="50" y="56" width="240" height="122" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="170" y="86" text-anchor="middle" font-size="13" class="lc-blue">改变运动状态</text>
          <circle cx="110" cy="136" r="18" class="lc-blue" opacity="0.85"/>
          <line x1="138" y1="136" x2="222" y2="136" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="180" y="164" text-anchor="middle" font-size="11" class="lc-muted">速度大小或方向改变</text>
          <rect x="350" y="56" width="240" height="122" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="470" y="86" text-anchor="middle" font-size="13" class="lc-amber">改变物体形状</text>
          <ellipse cx="470" cy="138" rx="46" ry="24" class="lc-amber" opacity="0.7"/>
          <ellipse cx="470" cy="138" rx="30" ry="12" class="lc-grid"/>
          <text x="470" y="176" text-anchor="middle" font-size="11" class="lc-muted">橡皮泥变扁、弹簧伸长</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lc-text">力的两种作用效果：改变运动状态、改变形状</text>`)
      }
    },
    {
      key: 'p8-force-t2',
      label: '例 2 · 力的相互性',
      panel: {
        title: '例 2（物体间力的作用是相互的）',
        quizTitle: '关于物体间力的作用是相互的，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '一个物体不能产生力的作用' },
          { key: 'B', text: '不直接接触的物体之间也可能有力的作用' },
          { key: 'C', text: '相互作用的一对力分别作用在两个物体上' },
          { key: 'D', text: '相互作用的一对力可以相互抵消' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '力是物体对物体的作用；相互作用力作用在不同物体上，不能求合力、不能抵消。',
        rightTip: 'A、B、C 正确；相互作用力作用在两个物体上，不能抵消，D 错误。',
        answerText: 'ABC',
        analysis: '力是物体对物体的作用，至少需要施力物体和受力物体，一个物体不能产生力，A 正确；磁铁吸引铁钉、地球吸引物体等不接触也能产生力，B 正确；相互作用力分别作用在两个不同物体上，同时产生、同时消失，C 正确；由于作用在不同物体上，不能求合力，也不能说相互抵消，D 错误。',
        steps: [
          '①力是物体对物体的作用，A 正确。',
          '②不接触的物体也可能产生力（磁力、重力），B 正确。',
          '③相互作用力异体、等大、反向、共线、同时，C 正确。',
          '④相互作用力作用在不同物体上，不能抵消，D 错误，选 ABC。'
        ],
        method: '判断相互作用力记“异体”二字：两个力必须分别作用在两个物体上，且同时产生、同时消失、等大反向共线。只要作用在同一物体上，就绝不是相互作用力。',
        diagramLabel: '划船：桨推水，水推船',
        diagram: svg(`${BG}
          <line x1="40" y1="160" x2="600" y2="160" class="lc-blue-s" stroke-width="2"/>
          <path d="M200,160 L500,160 L470,184 L230,184 Z" class="lc-amber" opacity="0.7"/>
          <text x="350" y="178" text-anchor="middle" font-size="12" fill="#0b1220">船</text>
          <line x1="430" y1="140" x2="560" y2="200" class="lc-green-s" stroke-width="4" marker-end="url(#p8b-green)"/>
          <text x="520" y="150" font-size="12" class="lc-green">桨对水向后推</text>
          <line x1="260" y1="130" x2="120" y2="130" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="180" y="112" font-size="12" class="lc-red">水对船向前推</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">一对相互作用力：异体、等大、反向、共线、同时</text>`)
      }
    },
    {
      key: 'p8-force-t3',
      label: '例 3 · 力的示意图',
      panel: {
        title: '例 3（力的示意图与三要素）',
        quizTitle: '用 20 N 的力水平向右拉小车，下列力的示意图画法正确的是（　　）',
        options: [
          { key: 'A', text: '作用点画在施力物体手上，箭头水平向右，标 F = 20 N' },
          { key: 'B', text: '作用点画在小车上，箭头水平向右，标 F = 20 N' },
          { key: 'C', text: '作用点画在小车上，箭头水平向左，标 F = 20 N' },
          { key: 'D', text: '作用点画在小车上，箭头水平向右，只标 20' }
        ],
        answer: 'B',
        wrongTip: '力的示意图作用点要画在受力物体上，箭头方向与力的方向一致，还要标出符号、数值和单位。',
        rightTip: '拉力作用在小车上，方向水平向右，标 F = 20 N，选 B。',
        answerText: 'B',
        analysis: '力的示意图应把作用点画在受力物体（小车）上，A 错误；拉力方向水平向右，箭头应水平向右，C 方向错误；标度要标出力的符号、数值和单位“F = 20 N”，D 缺少符号和单位；B 完全正确。',
        steps: [
          '①确定受力物体：小车，作用点画在小车上。',
          '②确定力的方向：水平向右，箭头向右。',
          '③标注力的符号、数值和单位：F = 20 N。',
          '④对照选项，B 正确。'
        ],
        method: '力的示意图三步：定受力物体（作用点）→ 画箭头（方向）→ 标符号数值单位。同一图中多个力时，力越大线段越长；注意重力竖直向下、支持力和压力垂直于接触面。',
        diagramLabel: '水平向右拉小车的力的示意图',
        diagram: svg(`${BG}
          <line x1="60" y1="160" x2="580" y2="160" class="lc-axis" stroke-width="3"/>
          <rect x="240" y="104" width="150" height="42" rx="10" class="lc-blue" opacity="0.85"/>
          <circle cx="270" cy="160" r="14" class="lc-grid" stroke-width="4"/>
          <circle cx="362" cy="160" r="14" class="lc-grid" stroke-width="4"/>
          <circle cx="260" cy="126" r="5" class="lc-amber"/>
          <line x1="260" y1="126" x2="430" y2="126" class="lc-amber-s lc-arrow" stroke-width="4" marker-end="url(#p8b-amber)"/>
          <text x="434" y="118" font-size="14" class="lc-amber">F = 20 N</text>
          <text x="320" y="206" text-anchor="middle" font-size="12" class="lc-muted">作用点在小车上，箭头水平向右，标符号、数值和单位</text>`)
      }
    }
  ],
  'p8-elastic': [
    {
      key: 'p8-elastic-t1',
      label: '例 1 · 弹簧测力计使用',
      panel: {
        title: '例 1（弹簧测力计的使用）',
        quizTitle: '使用弹簧测力计测量物体重力时，下列操作正确的是（　　）',
        options: [
          { key: 'A', text: '直接测量，不用观察量程' },
          { key: 'B', text: '测量前观察量程、分度值并调零，测量时弹簧轴线与拉力方向一致' },
          { key: 'C', text: '为了测出更大重力，可以超过量程使用' },
          { key: 'D', text: '读数时俯视刻度盘更清楚' }
        ],
        answer: 'B',
        wrongTip: '使用前要观察量程和分度值、调零；拉力不能超过量程；读数视线与指针相平。',
        rightTip: 'B 正确；A 未看量程，C 超量程会损坏弹簧，D 俯视读数有误差。',
        answerText: 'B',
        analysis: '使用弹簧测力计前必须观察量程和分度值，明确测量范围并调零，A 错误；测量时弹簧测力计的轴线方向要与所测力方向一致，B 正确；所测力不能超过量程，否则会损坏弹簧测力计，C 错误；读数时视线要与指针所指刻度线相平，俯视或仰视都会造成读数误差，D 错误。',
        steps: [
          '①使用前：看量程、分度值，检查并调零。',
          '②使用时：弹簧轴线与拉力方向一致，力作用在挂钩上。',
          '③不能超过量程；读数时视线与指针相平。',
          '④B 符合全部要求。'
        ],
        method: '弹簧测力计使用口诀：看量程、看分度、先调零、轴一致、不超程、平视读。弹簧测力计可竖直、水平或倾斜使用，但弹簧轴线必须与拉力方向一致。',
        diagramLabel: '弹簧测力计使用要点',
        diagram: svg(`${BG}
          <rect x="80" y="34" width="120" height="162" rx="14" class="lc-panel" stroke-width="2"/>
          <line x1="140" y1="52" x2="140" y2="168" class="lc-amber-s" stroke-width="4"/>
          <rect x="126" y="104" width="28" height="34" rx="5" class="lc-amber" opacity="0.8"/>
          <text x="140" y="90" text-anchor="middle" font-size="11" class="lc-text">2.4 N</text>
          <text x="140" y="186" text-anchor="middle" font-size="10" class="lc-muted">分度值 0.2 N</text>
          <g class="lc-text" font-size="12">
            <text x="260" y="66" class="lc-blue">① 看量程、分度值</text>
            <text x="260" y="98" class="lc-green">② 检查指针、调零</text>
            <text x="260" y="130" class="lc-amber">③ 轴线与拉力方向一致</text>
            <text x="260" y="162" class="lc-red">④ 不超量程、平视读数</text>
          </g>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-text">弹簧测力计原理：弹性限度内，伸长量与拉力成正比</text>`)
      }
    },
    {
      key: 'p8-elastic-t2',
      label: '例 2 · 弹力方向与形变',
      panel: {
        title: '例 2（弹力的产生与方向）',
        quizTitle: '关于弹力，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '弹力产生需要物体直接接触且发生弹性形变' },
          { key: 'B', text: '放在水平桌面上的书受到的支持力是弹力，方向竖直向上' },
          { key: 'C', text: '放在斜面上的物体受到的支持力方向垂直于斜面向下' },
          { key: 'D', text: '绳对物体的拉力属于弹力，方向沿绳指向绳收缩的方向' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '支持力指向被支持的物体，斜面上支持力垂直于斜面向上，不是向下。',
        rightTip: 'A、B、D 正确；C 中支持力应垂直于斜面向上，C 错误。',
        answerText: 'ABD',
        analysis: '弹力产生的条件是两物体直接接触且发生弹性形变，A 正确；书放在水平桌面上，桌面发生微小形变而对书产生支持力，属于弹力，方向竖直向上，B 正确；斜面对物体的支持力垂直于斜面并指向被支持的物体，应垂直于斜面向上，C 错误；绳的拉力属于弹力，方向沿绳指向绳收缩的方向，D 正确。',
        steps: [
          '①弹力条件：直接接触 + 弹性形变，A 正确。',
          '②支持力垂直接触面指向被支持物体，水平面竖直向上，B 正确。',
          '③斜面上支持力垂直于斜面向上，C 错误。',
          '④绳的拉力是弹力，沿绳收缩方向，D 正确；选 ABD。'
        ],
        method: '弹力方向判断：支持力、压力垂直于接触面，且支持力指向被支持的物体、压力指向被压的物体；绳的拉力沿绳指向绳收缩方向。弹力有无看“接触 + 形变”，微小形变常用转换法观察。',
        diagramLabel: '水平面与斜面上支持力的方向',
        diagram: svg(`${BG}
          <line x1="50" y1="170" x2="280" y2="170" class="lc-axis" stroke-width="3"/>
          <rect x="120" y="134" width="86" height="36" rx="6" class="lc-blue" opacity="0.8"/>
          <line x1="163" y1="134" x2="163" y2="70" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="180" y="78" font-size="12" class="lc-green">N 竖直向上</text>
          <path d="M340,170 L580,170 L580,80 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="418" y="122" width="70" height="30" rx="6" class="lc-amber" opacity="0.8" transform="rotate(-19 418 122)"/>
          <line x1="445" y1="132" x2="420" y2="70" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="412" y="58" font-size="12" class="lc-green">N 垂直于斜面向上</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-text">支持力、压力垂直于接触面，指向被支持或被压的物体</text>`)
      }
    },
    {
      key: 'p8-elastic-t3',
      label: '例 3 · 伸长量与拉力图像',
      panel: {
        title: '例 3（弹簧伸长量与拉力的关系）',
        quizTitle: '一根弹簧原长 8 cm，在弹性限度内受到 4 N 拉力时伸长 2 cm，则受到 6 N 拉力时伸长量和弹簧长度分别为（　　）',
        options: [
          { key: 'A', text: '2 cm，10 cm' },
          { key: 'B', text: '3 cm，11 cm' },
          { key: 'C', text: '3 cm，8 cm' },
          { key: 'D', text: '4 cm，12 cm' }
        ],
        answer: 'B',
        wrongTip: '弹簧伸长量与拉力成正比，不是弹簧总长度与拉力成正比；弹簧长度 = 原长 + 伸长量。',
        rightTip: '4 N 伸长 2 cm，则 6 N 伸长 3 cm，弹簧长 8 + 3 = 11 cm，选 B。',
        answerText: 'B（3 cm，11 cm）',
        analysis: '在弹性限度内，弹簧的伸长量与所受拉力成正比。4 N 对应伸长 2 cm，比值为 0.5 cm/N；6 N 对应伸长量 ΔL = 0.5 cm/N × 6 N = 3 cm。弹簧长度 L = 原长 + 伸长量 = 8 cm + 3 cm = 11 cm，B 正确。A 误把 6 N 当作 4 N；C 忘记加原长；D 计算错误。',
        steps: [
          '①求单位拉力对应的伸长量：ΔL/F = 2 cm ÷ 4 N = 0.5 cm/N。',
          '②6 N 时伸长量 ΔL = 0.5 cm/N × 6 N = 3 cm。',
          '③弹簧长度 L = L₀ + ΔL = 8 cm + 3 cm = 11 cm。',
          '④对照选项，选 B。'
        ],
        method: '弹簧问题两注意：①“伸长量”ΔL = L − L₀，不是总长度 L；②弹性限度内 ΔL 与 F 成正比，可用比例式 ΔL₁/F₁ = ΔL₂/F₂ 求解。作 ΔL-F 图像时，图线为过原点倾斜直线。',
        formula: 'ΔL = L − L₀；ΔL ∝ F（弹性限度内）',
        diagramLabel: '弹簧伸长量 ΔL 与拉力 F 成正比',
        diagram: svg(`${BG}
          <line x1="90" y1="190" x2="560" y2="190" class="lc-axis" stroke-width="2"/>
          <line x1="90" y1="190" x2="90" y2="36" class="lc-axis" stroke-width="2"/>
          <text x="540" y="214" font-size="12" class="lc-muted">F/N</text>
          <text x="60" y="42" font-size="12" class="lc-muted">ΔL/cm</text>
          <line x1="90" y1="190" x2="510" y2="46" class="lc-blue-s" stroke-width="3"/>
          <line x1="370" y1="190" x2="370" y2="118" class="lc-amber-s" stroke-dasharray="5 4"/>
          <line x1="90" y1="118" x2="370" y2="118" class="lc-amber-s" stroke-dasharray="5 4"/>
          <circle cx="370" cy="118" r="6" class="lc-amber"/>
          <text x="382" y="114" font-size="12" class="lc-amber">F = 6 N，ΔL = 3 cm</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-green">弹簧长度 L = 原长 8 cm + 伸长 3 cm = 11 cm</text>`)
      }
    }
  ],
  'p8-gravity': [
    {
      key: 'p8-gravity-t1',
      label: '例 1 · 重力计算',
      panel: {
        title: '例 1（重力计算与质量关系）',
        quizTitle: '质量为 2 kg 的物体受到的重力为（g 取 10 N/kg）（　　）',
        options: [
          { key: 'A', text: '2 N' },
          { key: 'B', text: '10 N' },
          { key: 'C', text: '20 N' },
          { key: 'D', text: '200 N' }
        ],
        answer: 'C',
        wrongTip: 'G = mg，质量单位 kg，重力单位 N，不要把质量数值直接当重力。',
        rightTip: 'G = 2 kg × 10 N/kg = 20 N，选 C。',
        answerText: 'C（20 N）',
        analysis: '由重力公式 G = mg，代入 m = 2 kg、g = 10 N/kg，得 G = 2 kg × 10 N/kg = 20 N，C 正确。A 误把质量数值当作重力；B 误用 g；D 数量级错误。',
        steps: [
          '①写出公式 G = mg。',
          '②确认单位：m = 2 kg，g = 10 N/kg。',
          '③代入计算：G = 2 × 10 N = 20 N。',
          '④选 C。'
        ],
        method: '重力计算：G = mg，变形 m = G/g；g 取 9.8 N/kg 还是 10 N/kg 看题目要求。牢记质量单位 kg、重力单位 N，计算结束检查数量级。',
        formula: 'G = mg（g = 9.8 N/kg，题目常取 10 N/kg）',
        diagramLabel: 'G 与 m 成正比，图线斜率 g = 10 N/kg',
        diagram: svg(`${BG}
          <line x1="90" y1="190" x2="560" y2="190" class="lc-axis" stroke-width="2"/>
          <line x1="90" y1="190" x2="90" y2="36" class="lc-axis" stroke-width="2"/>
          <text x="540" y="214" font-size="12" class="lc-muted">m/kg</text>
          <text x="60" y="42" font-size="12" class="lc-muted">G/N</text>
          <line x1="90" y1="190" x2="510" y2="46" class="lc-blue-s" stroke-width="3"/>
          <line x1="370" y1="190" x2="370" y2="94" class="lc-amber-s" stroke-dasharray="5 4"/>
          <line x1="90" y1="94" x2="370" y2="94" class="lc-amber-s" stroke-dasharray="5 4"/>
          <circle cx="370" cy="94" r="6" class="lc-amber"/>
          <text x="382" y="88" font-size="12" class="lc-amber">m = 2 kg，G = 20 N</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-green">G/m = g = 10 N/kg，图线为过原点倾斜直线</text>`)
      }
    },
    {
      key: 'p8-gravity-t2',
      label: '例 2 · 重力方向与重心',
      panel: {
        title: '例 2（重力方向、重心与稳度）',
        quizTitle: '关于重力和重心，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '重力的施力物体是地球' },
          { key: 'B', text: '重力的方向总是竖直向下' },
          { key: 'C', text: '物体的重心一定在物体上' },
          { key: 'D', text: '降低重心、增大支承面可以提高物体的稳度' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '重心是等效作用点，不一定在物体上，如圆环重心在圆心。',
        rightTip: 'A、B、D 正确；圆环重心不在圆环上，C 错误。',
        answerText: 'ABD',
        analysis: '重力是由于地球吸引而受到的力，施力物体是地球，A 正确；重力的方向总是竖直向下，B 正确；质量分布均匀、形状规则的物体重心在几何中心，但重心不一定在物体上，如圆环的重心在圆心，C 错误；降低重心、增大支承面可以提高稳度，D 正确。',
        steps: [
          '①重力施力物体是地球，A 正确。',
          '②重力方向竖直向下，B 正确。',
          '③重心不一定在物体上（圆环、空心球壳），C 错误。',
          '④降低重心、增大支承面可提高稳度，D 正确；选 ABD。'
        ],
        method: '重力三要素：大小 G = mg、方向竖直向下、作用点重心。重心位置与质量分布和形状有关；稳度与重心高低、支承面大小有关。注意“竖直向下”不是“垂直向下”。',
        diagramLabel: '重垂线检查墙壁是否竖直',
        diagram: svg(`${BG}
          <rect x="80" y="40" width="22" height="160" class="lc-muted" opacity="0.6"/>
          <line x1="91" y1="40" x2="91" y2="150" class="lc-amber-s" stroke-width="2"/>
          <circle cx="91" cy="156" r="10" class="lc-amber"/>
          <text x="150" y="80" font-size="12" class="lc-amber">重垂线</text>
          <text x="150" y="104" font-size="12" class="lc-text">方向：竖直向下</text>
          <rect x="360" y="120" width="120" height="70" rx="8" class="lc-blue" opacity="0.8"/>
          <circle cx="420" cy="160" r="8" class="lc-amber"/>
          <text x="420" y="112" text-anchor="middle" font-size="12" class="lc-blue">重心</text>
          <line x1="420" y1="160" x2="420" y2="214" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="470" y="206" font-size="12" class="lc-green">G = mg</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lc-muted">重垂线、水平仪都利用重力方向竖直向下</text>`)
      }
    },
    {
      key: 'p8-gravity-t3',
      label: '例 3 · 质量与重力',
      panel: {
        title: '例 3（质量与重力的区别）',
        quizTitle: '某物体的质量为 300 g，g 取 9.8 N/kg，则它受到的重力为____ N；若把该物体带到月球上，它的质量____，重力____（后两空选填“变大”“变小”或“不变”）。',
        options: [
          { key: 'A', text: '2.94，不变，变小' },
          { key: 'B', text: '2.94，变小，不变' },
          { key: 'C', text: '29.4，不变，变小' },
          { key: 'D', text: '2.94，不变，不变' }
        ],
        answer: 'A',
        wrongTip: '先把 300 g 化成 0.3 kg；质量不随位置改变，月球上 g 变小所以重力变小。',
        rightTip: 'G = 0.3 × 9.8 = 2.94 N；质量不变，月球重力约为地球 1/6，变小，选 A。',
        answerText: 'A（2.94；不变；变小）',
        analysis: 'm = 300 g = 0.3 kg，G = mg = 0.3 kg × 9.8 N/kg = 2.94 N。质量是物体本身的一种属性，不随位置、形状、状态改变，带到月球上质量不变；月球上 g 约为地球的 1/6，由 G = mg 可知重力变小，A 正确。',
        steps: [
          '①单位换算：300 g = 0.3 kg。',
          '②G = mg = 0.3 kg × 9.8 N/kg = 2.94 N。',
          '③质量是物体属性，位置改变质量不变。',
          '④月球上 g 变小，重力变小，选 A。'
        ],
        method: '区分质量与重力：质量是“所含物质的多少”，单位 kg，不随位置改变；重力是“由于地球吸引受到的力”，单位 N，随 g 改变。月球上同一物体重力约为地球的 1/6。',
        formula: 'G = mg；m = G/g',
        diagramLabel: '地球与月球：质量不变，重力变小',
        diagram: svg(`${BG}
          <circle cx="170" cy="112" r="62" class="lc-blue" opacity="0.7"/>
          <text x="170" y="118" text-anchor="middle" font-size="14" fill="#0b1220">地球</text>
          <text x="170" y="198" text-anchor="middle" font-size="12" class="lc-blue">G地 = mg地 = 2.94 N</text>
          <circle cx="460" cy="112" r="40" class="lc-amber" opacity="0.75"/>
          <text x="460" y="118" text-anchor="middle" font-size="14" fill="#0b1220">月球</text>
          <text x="460" y="198" text-anchor="middle" font-size="12" class="lc-amber">G月 ≈ G地/6</text>
          <text x="320" y="56" text-anchor="middle" font-size="13" class="lc-green">质量 m = 0.3 kg 保持不变</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lc-muted">质量不随位置改变，重力随 g 改变</text>`)
      }
    }
  ],
  'p8-force-topic': [
    {
      key: 'p8-force-topic-t1',
      label: '例 1 · 相互作用力与平衡力',
      panel: {
        title: '例 1（平衡力与相互作用力辨析）',
        quizTitle: '一本书静止在水平桌面上，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '书受到的重力与桌面对书的支持力是一对相互作用力' },
          { key: 'B', text: '书对桌面的压力与桌面对书的支持力是一对相互作用力' },
          { key: 'C', text: '书受到的重力与书对桌面的压力是一对相互作用力' },
          { key: 'D', text: '桌面受到的压力施力物体是地球' }
        ],
        answer: 'B',
        wrongTip: '相互作用力作用在两个物体上；书的重力与支持力都作用在书上，是平衡力。',
        rightTip: '书对桌面的压力与桌面对书的支持力分别作用在桌面和书上，是一对相互作用力。',
        answerText: 'B',
        analysis: '书受到的重力与桌面对书的支持力都作用在书这一物体上，是一对平衡力，A 错误；书对桌面的压力作用在桌面上，桌面对书的支持力作用在书上，二者等大、反向、共线、同时产生，是一对相互作用力，B 正确；书受到的重力方向竖直向下，书对桌面的压力方向也竖直向下，方向相同，不是相互作用力，C 错误；桌面受到压力的施力物体是书，不是地球，D 错误。',
        steps: [
          '①相互作用力必须作用在两个不同物体上。',
          '②书的重力与支持力同体，是平衡力，A 错误。',
          '③书对桌面的压力与桌面对书的支持力异体、等大、反向，是相互作用力，B 正确。',
          '④重力与压力同向，不是相互作用力；压力施力物体是书，C、D 错误。'
        ],
        method: '区分两对力只看“是否同体”：作用在同一物体上→平衡力；分别作用在两个物体上→相互作用力。二者都满足等大、反向、共线；相互作用力还同时产生、同时消失。',
        diagramLabel: '书静止在桌面上：平衡力与相互作用力',
        diagram: svg(`${BG}
          <line x1="80" y1="170" x2="560" y2="170" class="lc-axis" stroke-width="4"/>
          <rect x="250" y="120" width="140" height="50" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="320" y="150" text-anchor="middle" font-size="13" fill="#0b1220">书</text>
          <line x1="320" y1="120" x2="320" y2="54" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="336" y="64" font-size="12" class="lc-green">N 支持力</text>
          <line x1="280" y1="120" x2="280" y2="186" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="230" y="200" font-size="12" class="lc-red">G 重力</text>
          <line x1="360" y1="170" x2="360" y2="218" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="374" y="208" font-size="12" class="lc-amber">F 压力</text>
          <text x="470" y="88" font-size="12" class="lc-text">G 与 N：同体 → 平衡力</text>
          <text x="450" y="118" font-size="12" class="lc-text">N 与 F：异体 → 相互作用力</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lc-muted">压力施力物体是书，受力物体是桌面</text>`)
      }
    },
    {
      key: 'p8-force-topic-t2',
      label: '例 2 · 受力分析与计算',
      panel: {
        title: '例 2（重力、支持力与压力计算）',
        quizTitle: '一个物体静止在水平桌面上，质量为 3 kg，g 取 10 N/kg，则下列结果正确的是（　　）',
        options: [
          { key: 'A', text: '重力 30 N，支持力 30 N，压力 30 N' },
          { key: 'B', text: '重力 3 N，支持力 30 N，压力 30 N' },
          { key: 'C', text: '重力 30 N，支持力 0 N，压力 30 N' },
          { key: 'D', text: '重力 300 N，支持力 300 N，压力 300 N' }
        ],
        answer: 'A',
        wrongTip: '水平面上静止且只受重力和支持力时，支持力等于重力，压力与支持力是相互作用力，大小也相等。',
        rightTip: 'G = mg = 30 N；N = G = 30 N；F = N = 30 N，选 A。',
        answerText: 'A（重力、支持力、压力均为 30 N）',
        analysis: 'G = mg = 3 kg × 10 N/kg = 30 N。物体静止在水平桌面上，受到的重力与桌面的支持力是一对平衡力，N = G = 30 N。物体对桌面的压力与桌面对物体的支持力是一对相互作用力，F = N = 30 N。因此三者大小均为 30 N，A 正确。注意三个力施力物体和受力物体不同，不是同一个力。',
        steps: [
          '①求重力：G = mg = 3 kg × 10 N/kg = 30 N。',
          '②静止受力平衡：支持力 N = G = 30 N。',
          '③压力与支持力是相互作用力：F = N = 30 N。',
          '④选 A。'
        ],
        method: '水平面上静止物体：G = N = F压（大小相等），但三者不是同一个力，施力物体、受力物体不同。若物体沿水平方向受其他力匀速运动，竖直方向仍有 N = G。',
        formula: 'G = mg；水平面静止：N = G，F压 = N',
        diagramLabel: '水平面上静止物体三力大小关系',
        diagram: svg(`${BG}
          <line x1="70" y1="172" x2="570" y2="172" class="lc-axis" stroke-width="4"/>
          <rect x="250" y="116" width="140" height="56" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="320" y="150" text-anchor="middle" font-size="13" fill="#0b1220">m = 3 kg</text>
          <line x1="320" y1="116" x2="320" y2="48" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="338" y="60" font-size="12" class="lc-green">N = 30 N</text>
          <line x1="280" y1="172" x2="280" y2="224" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="232" y="212" font-size="12" class="lc-red">G = 30 N</text>
          <line x1="360" y1="172" x2="360" y2="224" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="374" y="212" font-size="12" class="lc-amber">F压 = 30 N</text>
          <text x="320" y="38" text-anchor="middle" font-size="12" class="lc-muted">G 与 N 是平衡力（同体）；N 与 F压 是相互作用力（异体）</text>`)
      }
    },
    {
      key: 'p8-force-topic-t3',
      label: '例 3 · 力的示意图规范',
      panel: {
        title: '例 3（力的示意图作图规范）',
        quizTitle: '关于力的示意图和重力方向，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '力的示意图中，作用点一般画在受力物体上' },
          { key: 'B', text: '箭头表示力的方向，还要标出力的符号、数值和单位' },
          { key: 'C', text: '斜面上物体受到的重力方向垂直于斜面向下' },
          { key: 'D', text: '同一图中画多个力时，力越大对应的线段应越长' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '重力方向永远是竖直向下，不随接触面倾斜而改变。',
        rightTip: 'A、B、D 正确；C 中重力应竖直向下，垂直于斜面向下的是压力。',
        answerText: 'ABD',
        analysis: '力的示意图要把作用点画在受力物体上，A 正确；箭头表示力的方向，线段旁要标出力的符号、数值和单位，B 正确；重力的方向总是竖直向下，在斜面上也竖直向下，垂直于斜面向下的是物体对斜面的压力，C 错误；同一图中力越大线段应越长，D 正确。',
        steps: [
          '①作用点在受力物体上，A 正确。',
          '②箭头表方向，标符号、数值、单位，B 正确。',
          '③重力方向总是竖直向下，C 错误。',
          '④力越大线段越长，D 正确；选 ABD。'
        ],
        method: '力的示意图检查清单：作用点是否在受力物体上？箭头方向是否正确？是否标符号数值单位？同一图线段长度是否与力的大小匹配？记住重力“竖直向下”、压力/支持力“垂直接触面”。',
        diagramLabel: '斜面上物体受力的方向辨析',
        diagram: svg(`${BG}
          <path d="M90,180 L560,180 L560,72 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="340" y="126" width="90" height="38" rx="8" class="lc-blue" opacity="0.85" transform="rotate(-21 340 126)"/>
          <line x1="380" y1="144" x2="380" y2="218" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="394" y="210" font-size="12" class="lc-red">G 竖直向下</text>
          <line x1="410" y1="130" x2="456" y2="84" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="440" y="76" font-size="12" class="lc-green">N 垂直于斜面向上</text>
          <line x1="340" y1="150" x2="296" y2="196" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="228" y="206" font-size="12" class="lc-amber">F压 垂直于斜面向下</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-muted">重力竖直向下；压力、支持力垂直于接触面</text>`)
      }
    },
    {
      key: 'p8-force-topic-t4',
      label: '例 4 · 实验探究综合',
      panel: {
        title: '例 4（弹簧伸长实验与 G-m 图像）',
        quizTitle: '在“探究弹簧伸长量与拉力的关系”和“探究重力与质量的关系”两个实验中，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '弹簧实验中应记录弹簧原长，并计算伸长量 ΔL = L − L₀' },
          { key: 'B', text: '弹簧实验中应保证所挂钩码不超过弹簧的弹性限度' },
          { key: 'C', text: '重力实验中用弹簧测力计测重力前要观察量程、分度值并调零' },
          { key: 'D', text: '两个实验都可以只测一组数据就得出结论' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '实验探究要多次测量寻找普遍规律，一组数据具有偶然性。',
        rightTip: 'A、B、C 正确；只测一组数据不能得出普遍规律，D 错误。',
        answerText: 'ABC',
        analysis: '弹簧伸长量 ΔL = L − L₀，实验中要先测原长并记录各次长度以计算伸长量，A 正确；弹簧必须在弹性限度内使用，超过弹性限度伸长量与拉力不再成正比，B 正确；使用弹簧测力计测重力前要观察量程、分度值并调零，C 正确；物理探究实验应多测几组数据，寻找普遍规律、避免偶然性，只测一组数据不能得出结论，D 错误。',
        steps: [
          '①弹簧实验：测原长 L₀，记录 L，算 ΔL = L − L₀，A 正确。',
          '②不超过弹性限度，B 正确。',
          '③弹簧测力计使用前看量程、分度值、调零，C 正确。',
          '④多次测量才能寻找普遍规律，D 错误；选 ABC。'
        ],
        method: '两个实验共同点：多次测量、作图像、寻找正比关系。弹簧实验作 ΔL-F 图像（过原点倾斜直线）；重力实验作 G-m 图像（过原点倾斜直线，斜率 g）。注意区分“弹簧长度”和“伸长量”。',
        diagramLabel: '弹簧伸长实验与重力实验的数据处理',
        diagram: svg(`${BG}
          <rect x="50" y="42" width="250" height="50" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="175" y="73" text-anchor="middle" font-size="12" class="lc-blue">弹簧：ΔL = L − L₀，ΔL ∝ F</text>
          <rect x="340" y="42" width="250" height="50" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="465" y="73" text-anchor="middle" font-size="12" class="lc-amber">重力：G = mg，G ∝ m</text>
          <line x1="90" y1="180" x2="290" y2="180" class="lc-axis" stroke-width="2"/>
          <line x1="90" y1="180" x2="90" y2="106" class="lc-axis" stroke-width="2"/>
          <line x1="90" y1="180" x2="260" y2="116" class="lc-blue-s" stroke-width="3"/>
          <text x="190" y="208" text-anchor="middle" font-size="11" class="lc-muted">ΔL-F 图像</text>
          <line x1="370" y1="180" x2="570" y2="180" class="lc-axis" stroke-width="2"/>
          <line x1="370" y1="180" x2="370" y2="106" class="lc-axis" stroke-width="2"/>
          <line x1="370" y1="180" x2="540" y2="116" class="lc-amber-s" stroke-width="3"/>
          <text x="470" y="208" text-anchor="middle" font-size="11" class="lc-muted">G-m 图像（斜率 g）</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-text">多次测量寻找普遍规律，不能只测一组数据</text>`)
      }
    }
  ]
}
