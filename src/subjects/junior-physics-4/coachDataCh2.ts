import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh2: Record<string, CoachTab[]> = {
  'p8-newton-first': [
    {
      key: 'p8-newton-first-t1',
      label: '例 1 · 阻力对物体运动的影响',
      panel: {
        title: '例 1（探究阻力对物体运动的影响）',
        quizTitle: '在“探究阻力对物体运动的影响”实验中，让同一小车从同一斜面的同一高度由静止滑下，其目的是（　　）',
        options: [
          { key: 'A', text: '使小车到达水平面时的初速度相同' },
          { key: 'B', text: '使小车在水平面上滑行得更远' },
          { key: 'C', text: '使小车在不同水平面上受到的阻力相同' },
          { key: 'D', text: '增大斜面的粗糙程度以减小小车速度' }
        ],
        answer: 'A',
        wrongTip: '实验只改变水平面的粗糙程度，必须控制小车到达水平面时的初速度相同，所以要让同一小车从同一斜面同一高度由静止滑下。',
        rightTip: '同一小车、同一斜面、同一高度由静止滑下，到达水平面时初速度相同，选 A。',
        answerText: 'A',
        analysis: '实验中要探究阻力对小车运动的影响，应只改变水平面的粗糙程度（阻力大小），保持小车到达水平面时的初速度相同。让同一小车从同一斜面的同一高度由静止滑下，小车到达水平面时的速度相同，运用了控制变量法，A 正确；该操作并不能使小车滑行更远，也不是为了使阻力相同或减小速度，B、C、D 错误。',
        steps: [
          '①明确实验目的：探究水平面阻力对小车运动的影响。',
          '②控制变量：只改变接触面粗糙程度，保持初速度相同。',
          '③同一小车从同一斜面同一高度由静止滑下，到达水平面初速度相同。',
          '④故操作目的是保证初速度相同，选 A。'
        ],
        method: '阻力对物体运动影响实验三要点：同一小车、同一斜面、同一高度由静止滑下（控制初速度相同）；水平面越光滑，阻力越小，小车滑行越远；在实验基础上科学推理：若不受阻力，小车将做匀速直线运动。',
        diagramLabel: '同一小车从同一斜面同一高度滑下，水平面越光滑滑行越远',
        diagram: svg(`${BG}
          <path d="M60,180 L230,180 L230,64 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="130" y="104" width="52" height="24" rx="5" class="lc-blue" opacity="0.85" transform="rotate(-33 130 104)"/>
          <line x1="230" y1="180" x2="600" y2="180" class="lc-axis" stroke-width="3"/>
          <line x1="270" y1="180" x2="360" y2="180" class="lc-red-s" stroke-width="5"/>
          <text x="316" y="204" text-anchor="middle" font-size="11" class="lc-red">毛巾（阻力大）</text>
          <line x1="400" y1="180" x2="530" y2="180" class="lc-amber-s" stroke-width="5"/>
          <text x="466" y="204" text-anchor="middle" font-size="11" class="lc-amber">棉布（阻力中）</text>
          <line x1="440" y1="116" x2="595" y2="116" class="lc-green-s" stroke-width="5"/>
          <text x="536" y="104" text-anchor="middle" font-size="11" class="lc-green">木板（阻力小，滑行远）</text>
          <line x1="230" y1="170" x2="300" y2="170" class="lc-blue-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-blue)"/>
          <text x="264" y="160" text-anchor="middle" font-size="11" class="lc-blue">初速度相同</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lc-text">水平面越光滑 → 阻力越小 → 速度减小越慢 → 滑行越远</text>`)
      }
    },
    {
      key: 'p8-newton-first-t2',
      label: '例 2 · 惯性概念辨析',
      panel: {
        title: '例 2（惯性的概念与大小）',
        quizTitle: '关于惯性，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '一切物体在任何情况下都有惯性' },
          { key: 'B', text: '惯性的大小只与物体的质量有关' },
          { key: 'C', text: '跳远运动员助跑起跳后能继续前跳，是利用了惯性' },
          { key: 'D', text: '汽车紧急刹车时乘客身体向前倾，是因为乘客受到向前的惯性力' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '惯性是物体本身的性质，不是力，不能说“受到惯性力”；惯性大小只由质量决定，与速度无关。',
        rightTip: 'A、B、C 正确；惯性不是力，乘客前倾是由于惯性，D 错误。',
        answerText: 'ABC',
        analysis: '一切物体在任何情况下都有惯性，A 正确；惯性大小只由物体的质量决定，质量越大惯性越大，B 正确；跳远运动员助跑后起跳，由于惯性身体保持原来向前的运动状态继续前跳，是利用惯性，C 正确；惯性是物体保持原来运动状态的性质，不是力，不能说乘客受到惯性力，乘客前倾是因为乘客由于惯性要保持原来较快的速度继续向前运动，D 错误。',
        steps: [
          '①惯性是一切物体固有的性质，任何情况下都有，A 正确。',
          '②惯性大小唯一量度是质量，B 正确。',
          '③助跑跳远利用惯性，C 正确。',
          '④惯性不是力，不能说受到惯性力，D 错误；选 ABC。'
        ],
        method: '惯性判断三句话：一切物体都有惯性；质量是惯性大小的唯一量度；惯性不是力，只能说“具有惯性”“由于惯性”。解释现象时按“原来状态→突然变化→由于惯性保持原状态→出现现象”作答。',
        diagramLabel: '紧急刹车时乘客由于惯性向前倾',
        diagram: svg(`${BG}
          <rect x="70" y="92" width="190" height="80" rx="14" class="lc-blue" opacity="0.75"/>
          <circle cx="120" cy="150" r="16" class="lc-grid" stroke-width="4"/>
          <circle cx="220" cy="150" r="16" class="lc-grid" stroke-width="4"/>
          <text x="165" y="128" text-anchor="middle" font-size="13" fill="#0b1220">汽车突然减速</text>
          <line x1="100" y1="172" x2="60" y2="172" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="88" y="196" text-anchor="middle" font-size="11" class="lc-red">减速</text>
          <circle cx="380" cy="96" r="14" class="lc-amber"/>
          <line x1="380" y1="110" x2="380" y2="164" class="lc-amber-s" stroke-width="4"/>
          <line x1="380" y1="126" x2="350" y2="152" class="lc-amber-s" stroke-width="3"/>
          <line x1="380" y1="126" x2="408" y2="152" class="lc-amber-s" stroke-width="3"/>
          <line x1="380" y1="164" x2="364" y2="210" class="lc-amber-s" stroke-width="4"/>
          <line x1="380" y1="164" x2="396" y2="210" class="lc-amber-s" stroke-width="4"/>
          <line x1="410" y1="100" x2="470" y2="100" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="500" y="104" font-size="12" class="lc-green">身体上部由于惯性</text>
          <text x="500" y="122" font-size="12" class="lc-green">保持原速度向前</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lc-text">惯性是性质不是力，大小只与质量有关</text>`)
      }
    },
    {
      key: 'p8-newton-first-t3',
      label: '例 3 · 惯性现象解释',
      panel: {
        title: '例 3（惯性现象与安全带）',
        quizTitle: '汽车在行驶中紧急刹车时，乘客身体会向____倾；系安全带可以减小____带来的危害；一切物体都有惯性，惯性大小只与物体的____有关。',
        options: [
          { key: 'A', text: '前；惯性；质量' },
          { key: 'B', text: '后；惯性；质量' },
          { key: 'C', text: '前；重力；速度' },
          { key: 'D', text: '后；重力；速度' }
        ],
        answer: 'A',
        wrongTip: '刹车时汽车减速，乘客由于惯性保持原来较快的速度继续向前，所以向前倾；惯性大小只与质量有关。',
        rightTip: '乘客向前倾；安全带防止惯性危害；惯性大小只与质量有关，选 A。',
        answerText: 'A（前；惯性；质量）',
        analysis: '汽车原来向前行驶，紧急刹车时汽车突然减速，乘客身体上部由于惯性要保持原来较快的速度继续向前运动，所以身体向前倾。系安全带可以阻挡乘客前倾，减小惯性带来的危害，而不是减小惯性。一切物体都有惯性，惯性大小只由物体的质量决定，与速度无关，所以三个空依次填“前”“惯性”“质量”，A 正确。',
        steps: [
          '①明确原来状态：乘客随汽车一起向前运动。',
          '②刹车时汽车突然减速，乘客身体上部由于惯性保持原速度向前。',
          '③所以身体向前倾，安全带用于防止惯性带来的危害。',
          '④惯性大小只与质量有关，选 A。'
        ],
        method: '惯性现象解释模板：①研究对象原来处于什么运动状态；②受力后运动状态突然怎样改变；③研究对象由于惯性要保持原来的运动状态；④于是出现前倾、后仰、飞出、脱落等现象。注意不能说“受到惯性作用”。',
        diagramLabel: '安全带阻挡乘客由于惯性向前倾',
        diagram: svg(`${BG}
          <rect x="120" y="58" width="220" height="130" rx="18" fill="none" class="lc-blue-s" stroke-width="3"/>
          <circle cx="230" cy="98" r="20" class="lc-amber"/>
          <line x1="230" y1="118" x2="230" y2="166" class="lc-amber-s" stroke-width="5"/>
          <line x1="170" y1="96" x2="292" y2="164" class="lc-green-s" stroke-width="5"/>
          <text x="350" y="86" font-size="12" class="lc-green">安全带阻挡前倾</text>
          <line x1="250" y1="98" x2="330" y2="98" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="350" y="122" font-size="12" class="lc-red">惯性：保持原速度向前</text>
          <rect x="430" y="150" width="150" height="48" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="505" y="170" text-anchor="middle" font-size="12" class="lc-blue">惯性大小只由</text>
          <text x="505" y="188" text-anchor="middle" font-size="12" class="lc-amber">质量决定</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-text">惯性不是力：只能说“具有惯性”“由于惯性”</text>`)
      }
    }
  ],
  'p8-balance': [
    {
      key: 'p8-balance-t1',
      label: '例 1 · 平衡状态的判断',
      panel: {
        title: '例 1（平衡状态的判断）',
        quizTitle: '下列物体中，处于平衡状态的是（　　）',
        options: [
          { key: 'A', text: '正在加速下落的苹果' },
          { key: 'B', text: '绕地球匀速转动的卫星' },
          { key: 'C', text: '在水平桌面上静止的书' },
          { key: 'D', text: '正在减速进站的列车' }
        ],
        answer: 'C',
        wrongTip: '平衡状态只有两种：静止或匀速直线运动。速度大小改变或运动方向改变都不属于平衡状态。',
        rightTip: '静止在桌面上的书处于静止状态，是平衡状态，选 C。',
        answerText: 'C',
        analysis: '平衡状态是指物体处于静止状态或匀速直线运动状态。正在加速下落的苹果速度越来越大，运动状态改变，A 错误；绕地球匀速转动的卫星虽然速度大小不变，但运动方向不断改变，运动状态改变，B 错误；在水平桌面上静止的书处于静止状态，是平衡状态，C 正确；正在减速进站的列车速度减小，运动状态改变，D 错误。',
        steps: [
          '①明确平衡状态：静止或匀速直线运动。',
          '②A 加速、D 减速，速度大小改变，不是平衡状态。',
          '③B 卫星运动方向改变，运动状态改变，不是平衡状态。',
          '④C 书静止，是平衡状态，选 C。'
        ],
        method: '判断是否处于平衡状态，只看运动状态是否改变：静止或匀速直线运动→平衡状态，受平衡力；速度大小改变、运动方向改变或两者同时改变→非平衡状态，受非平衡力。注意“匀速圆周运动”方向改变，不是平衡状态。',
        diagramLabel: '平衡状态：静止或匀速直线运动',
        diagram: svg(`${BG}
          <rect x="50" y="50" width="250" height="122" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="175" y="80" text-anchor="middle" font-size="13" class="lc-blue">静止：受平衡力</text>
          <line x1="80" y1="142" x2="270" y2="142" class="lc-axis" stroke-width="3"/>
          <rect x="145" y="110" width="60" height="32" rx="5" class="lc-blue" opacity="0.85"/>
          <line x1="175" y1="110" x2="175" y2="88" class="lc-green-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-green)"/>
          <line x1="175" y1="142" x2="175" y2="166" class="lc-red-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-red)"/>
          <rect x="340" y="50" width="250" height="122" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="465" y="80" text-anchor="middle" font-size="13" class="lc-amber">匀速直线运动：受平衡力</text>
          <line x1="365" y1="132" x2="560" y2="132" class="lc-axis" stroke-width="2" stroke-dasharray="6 5"/>
          <rect x="430" y="108" width="70" height="24" rx="6" class="lc-amber" opacity="0.8"/>
          <line x1="510" y1="120" x2="560" y2="120" class="lc-green-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-green)"/>
          <line x1="420" y1="120" x2="392" y2="120" class="lc-red-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-red)"/>
          <text x="320" y="210" text-anchor="middle" font-size="12" class="lc-text">速度大小改变或运动方向改变 → 运动状态改变 → 受力不平衡</text>`)
      }
    },
    {
      key: 'p8-balance-t2',
      label: '例 2 · 平衡力与相互作用力',
      panel: {
        title: '例 2（二力平衡与相互作用力辨析）',
        quizTitle: '关于二力平衡和相互作用力，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '二力平衡的两个力作用在同一物体上' },
          { key: 'B', text: '相互作用力分别作用在两个不同的物体上' },
          { key: 'C', text: '二力平衡和相互作用力都满足大小相等、方向相反、作用在同一直线上' },
          { key: 'D', text: '书静止在桌面上，书受到的重力与书对桌面的压力是一对平衡力' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '平衡力同体，相互作用力异体；书的重力与对桌面的压力方向相同、作用在不同物体上，既不是平衡力也不是相互作用力。',
        rightTip: 'A、B、C 正确；D 中两力方向相同且不同体，D 错误。',
        answerText: 'ABC',
        analysis: '二力平衡的两个力作用在同一物体上，A 正确；相互作用力分别作用在两个不同物体上，B 正确；二力平衡和相互作用力都满足大小相等、方向相反、作用在同一直线上，C 正确；书静止在桌面上，书受到的重力作用在书上、方向竖直向下，书对桌面的压力作用在桌面上、方向也竖直向下，两个力方向相同且作用在不同物体上，既不是平衡力也不是相互作用力，D 错误。',
        steps: [
          '①平衡力“同体”，相互作用力“异体”，A、B 正确。',
          '②两者都满足等大、反向、共线，C 正确。',
          '③书的重力与书对桌面的压力方向都竖直向下，方向相同。',
          '④两力分别作用在书和桌面上，不是平衡力，D 错误；选 ABC。'
        ],
        method: '区分平衡力与相互作用力分两步：先看是否作用在同一物体上（同体→平衡力，异体→相互作用力）；再看是否符合等大、反向、共线。相互作用力还同时产生、同时消失，作用在不同物体上，不能抵消。',
        diagramLabel: '书静止在桌面上：一对平衡力与一对相互作用力',
        diagram: svg(`${BG}
          <line x1="70" y1="164" x2="570" y2="164" class="lc-axis" stroke-width="4"/>
          <rect x="240" y="114" width="140" height="50" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="310" y="144" text-anchor="middle" font-size="13" fill="#0b1220">书</text>
          <line x1="290" y1="114" x2="290" y2="54" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="304" y="64" font-size="12" class="lc-green">N 支持力</text>
          <line x1="270" y1="114" x2="270" y2="194" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="214" y="190" font-size="12" class="lc-red">G 重力</text>
          <line x1="350" y1="164" x2="350" y2="214" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="364" y="208" font-size="12" class="lc-amber">F 压力</text>
          <text x="440" y="86" font-size="12" class="lc-green">G 与 N：同体 → 平衡力</text>
          <text x="440" y="112" font-size="12" class="lc-amber">N 与 F：异体 → 相互作用力</text>
          <text x="440" y="138" font-size="12" class="lc-red">G 与 F：同向、异体</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">二力平衡条件：同体、等大、反向、共线</text>`)
      }
    },
    {
      key: 'p8-balance-t3',
      label: '例 3 · 平衡条件求力',
      panel: {
        title: '例 3（利用二力平衡求摩擦力）',
        quizTitle: '用弹簧测力计水平拉着木块在水平桌面上做匀速直线运动，弹簧测力计示数为 3 N，则木块受到的摩擦力为____ N，方向____；若拉力增大到 5 N 且木块仍在运动，接触面粗糙程度不变，木块受到的滑动摩擦力为____ N。',
        options: [
          { key: 'A', text: '3；水平向左；3' },
          { key: 'B', text: '3；水平向右；3' },
          { key: 'C', text: '3；水平向左；5' },
          { key: 'D', text: '5；水平向左；5' }
        ],
        answer: 'A',
        wrongTip: '滑动摩擦力大小只与压力和接触面粗糙程度有关，与拉力大小无关；拉力增大到 5 N 时，滑动摩擦力仍为 3 N。',
        rightTip: '匀速时摩擦力等于拉力 3 N，方向与拉力相反（水平向左）；压力、粗糙程度不变，滑动摩擦力仍为 3 N，选 A。',
        answerText: 'A（3；水平向左；3）',
        analysis: '木块做匀速直线运动，处于平衡状态，水平方向上弹簧测力计对木块的拉力与木块受到的滑动摩擦力是一对平衡力，大小相等、方向相反。拉力方向水平向右，所以摩擦力大小为 3 N、方向水平向左。滑动摩擦力的大小只与压力大小和接触面粗糙程度有关，与拉力大小无关；拉力增大到 5 N 时，压力和粗糙程度不变，木块仍在运动，滑动摩擦力仍为 3 N，A 正确。',
        steps: [
          '①匀速直线运动→木块处于平衡状态。',
          '②水平方向拉力与滑动摩擦力是一对平衡力，f = F = 3 N。',
          '③摩擦力方向与拉力方向相反，即水平向左。',
          '④压力、粗糙程度不变，滑动摩擦力仍为 3 N，选 A。'
        ],
        method: '水平匀速拉动物体：拉力与滑动摩擦力平衡，f = F拉；滑动摩擦力大小只由压力和接触面粗糙程度决定，与拉力、速度无关；“拉力增大”时物体做加速运动，滑动摩擦力不变。',
        formula: '匀速直线运动：f = F拉；滑动摩擦力 ∝ 压力、接触面粗糙程度',
        diagramLabel: '水平匀速拉木块：拉力与摩擦力平衡',
        diagram: svg(`${BG}
          <line x1="60" y1="168" x2="580" y2="168" class="lc-axis" stroke-width="4"/>
          <rect x="230" y="116" width="130" height="52" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="295" y="148" text-anchor="middle" font-size="13" fill="#0b1220">木块</text>
          <line x1="360" y1="138" x2="470" y2="138" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#p8b-green)"/>
          <text x="420" y="126" text-anchor="middle" font-size="12" class="lc-green">F拉 = 3 N</text>
          <line x1="230" y1="156" x2="120" y2="156" class="lc-red-s lc-arrow" stroke-width="4" marker-end="url(#p8b-red)"/>
          <text x="170" y="182" text-anchor="middle" font-size="12" class="lc-red">f = 3 N 水平向左</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">拉力增大到 5 N：压力和粗糙程度不变 → 滑动摩擦力仍为 3 N</text>`)
      }
    }
  ],
  'p8-friction': [
    {
      key: 'p8-friction-t1',
      label: '例 1 · 摩擦力实验原理',
      panel: {
        title: '例 1（用二力平衡测滑动摩擦力）',
        quizTitle: '在“探究滑动摩擦力大小与哪些因素有关”的实验中，用弹簧测力计沿水平方向匀速直线拉动木块，其目的是（　　）',
        options: [
          { key: 'A', text: '使木块受到的拉力与滑动摩擦力是一对平衡力，从而测出滑动摩擦力大小' },
          { key: 'B', text: '增大木块与木板之间的压力' },
          { key: 'C', text: '减小木块与木板之间的摩擦力' },
          { key: 'D', text: '使木块的运动速度越来越大' }
        ],
        answer: 'A',
        wrongTip: '只有匀速直线拉动时，拉力与滑动摩擦力才是一对平衡力，测力计示数才等于滑动摩擦力。',
        rightTip: '匀速直线拉动利用二力平衡，使拉力等于滑动摩擦力，选 A。',
        answerText: 'A',
        analysis: '用弹簧测力计沿水平方向匀速直线拉动木块时，木块处于平衡状态，水平方向上弹簧测力计的拉力与木块受到的滑动摩擦力是一对平衡力，大小相等，因此弹簧测力计的示数等于滑动摩擦力的大小，A 正确；该操作与增大压力、减小摩擦力、使速度越来越大无关，B、C、D 错误。',
        steps: [
          '①实验原理：二力平衡。',
          '②水平匀速直线拉动木块，木块处于平衡状态。',
          '③水平方向拉力与滑动摩擦力是一对平衡力，大小相等。',
          '④测力计示数等于滑动摩擦力，选 A。'
        ],
        method: '测量滑动摩擦力原理：水平匀速直线拉动→二力平衡→f = F示。若没有匀速拉动，拉力与摩擦力不是平衡力，测力计示数不等于滑动摩擦力。实验中要水平拉动、调零、平视读数。',
        formula: '匀速直线拉动：f滑 = F示',
        diagramLabel: '弹簧测力计水平匀速拉动木块测滑动摩擦力',
        diagram: svg(`${BG}
          <line x1="70" y1="170" x2="570" y2="170" class="lc-axis" stroke-width="4"/>
          <rect x="260" y="126" width="120" height="44" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="320" y="154" text-anchor="middle" font-size="13" fill="#0b1220">木块</text>
          <rect x="100" y="118" width="110" height="34" rx="8" class="lc-panel" stroke-width="2"/>
          <text x="155" y="140" text-anchor="middle" font-size="11" class="lc-amber">弹簧测力计</text>
          <line x1="210" y1="136" x2="260" y2="136" class="lc-axis" stroke-width="3"/>
          <line x1="380" y1="148" x2="470" y2="148" class="lc-green-s lc-arrow" stroke-width="3.5" marker-end="url(#p8b-green)"/>
          <text x="432" y="134" text-anchor="middle" font-size="12" class="lc-green">匀速直线拉动</text>
          <line x1="260" y1="160" x2="170" y2="160" class="lc-red-s lc-arrow" stroke-width="3.5" marker-end="url(#p8b-red)"/>
          <text x="196" y="190" text-anchor="middle" font-size="12" class="lc-red">f = F示</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-text">水平匀速直线拉动 → 拉力与滑动摩擦力是一对平衡力</text>`)
      }
    },
    {
      key: 'p8-friction-t2',
      label: '例 2 · 摩擦力辨析',
      panel: {
        title: '例 2（摩擦力的方向与大小）',
        quizTitle: '关于摩擦力，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '滑动摩擦力的大小与压力大小和接触面的粗糙程度有关' },
          { key: 'B', text: '在压力和接触面粗糙程度相同时，滑动摩擦力的大小与接触面积无关' },
          { key: 'C', text: '用 5 N 的水平力推静止在地面上的箱子没有推动，箱子受到的摩擦力为 0' },
          { key: 'D', text: '人走路时，地面对脚的摩擦力方向与人前进的方向相同，此时摩擦力是动力' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '推而不动时箱子静止，静摩擦力与推力平衡，大小等于推力，不是 0；摩擦力可以是阻力，也可以是动力。',
        rightTip: 'A、B、D 正确；C 中静摩擦力为 5 N，C 错误。',
        answerText: 'ABD',
        analysis: '滑动摩擦力的大小与压力大小和接触面的粗糙程度有关，A 正确；在压力和接触面粗糙程度相同时，滑动摩擦力大小与接触面积无关，B 正确；用 5 N 的水平力推静止在地面上的箱子没有推动，箱子处于静止状态，水平方向上推力与静摩擦力是一对平衡力，静摩擦力大小为 5 N，不是 0，C 错误；人走路时脚向后蹬地，脚相对地面有向后运动的趋势，地面对脚的摩擦力方向向前，与人前进方向相同，是动力，D 正确。',
        steps: [
          '①滑动摩擦力大小由压力和接触面粗糙程度决定，A 正确。',
          '②滑动摩擦力与接触面积无关，B 正确。',
          '③推而不动：静摩擦力与推力平衡，f静 = 5 N，C 错误。',
          '④走路时摩擦力向前，是动力，D 正确；选 ABD。'
        ],
        method: '摩擦力方向判断：找“相对运动（趋势）”方向，摩擦力与其相反，不是与“运动方向”相反。静摩擦力大小由平衡条件决定（如推而不动 f = F推）；滑动摩擦力大小由压力和接触面粗糙程度决定。',
        diagramLabel: '人走路时地面对脚的摩擦力向前，是动力',
        diagram: svg(`${BG}
          <line x1="60" y1="172" x2="580" y2="172" class="lc-axis" stroke-width="4"/>
          <circle cx="250" cy="76" r="18" class="lc-amber"/>
          <line x1="250" y1="94" x2="250" y2="136" class="lc-amber-s" stroke-width="5"/>
          <line x1="250" y1="112" x2="212" y2="140" class="lc-amber-s" stroke-width="3"/>
          <line x1="250" y1="112" x2="292" y2="140" class="lc-amber-s" stroke-width="3"/>
          <line x1="250" y1="136" x2="226" y2="172" class="lc-amber-s" stroke-width="4"/>
          <line x1="250" y1="136" x2="282" y2="172" class="lc-amber-s" stroke-width="4"/>
          <line x1="282" y1="164" x2="360" y2="164" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#p8b-green)"/>
          <text x="392" y="160" font-size="12" class="lc-green">地面对脚的摩擦力向前（动力）</text>
          <line x1="226" y1="158" x2="160" y2="158" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="176" y="198" text-anchor="middle" font-size="11" class="lc-red">脚向后蹬地</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-text">摩擦力的方向与相对运动（趋势）方向相反，可以是动力</text>`)
      }
    },
    {
      key: 'p8-friction-t3',
      label: '例 3 · 影响因素与接触面积',
      panel: {
        title: '例 3（探究滑动摩擦力的影响因素）',
        quizTitle: '探究滑动摩擦力实验中，用弹簧测力计水平匀速拉动木块，示数为 2.4 N；在木块上加一个砝码后再次匀速拉动，示数变为 3.2 N。由此可知：滑动摩擦力大小与____有关；若把加砝码后的木块由平放改为侧放（接触面积变小），其他条件不变，弹簧测力计的示数将____（选填“变大”“变小”或“不变”）。',
        options: [
          { key: 'A', text: '压力大小；变小' },
          { key: 'B', text: '压力大小；不变' },
          { key: 'C', text: '接触面积；不变' },
          { key: 'D', text: '接触面积；变大' }
        ],
        answer: 'B',
        wrongTip: '加砝码改变了压力，示数变大说明滑动摩擦力与压力大小有关；改为侧放只改变接触面积，滑动摩擦力与接触面积无关，示数不变。',
        rightTip: '压力增大示数由 2.4 N 变为 3.2 N，说明与压力大小有关；侧放接触面积变小，摩擦力不变，选 B。',
        answerText: 'B（压力大小；不变）',
        analysis: '加砝码后接触面粗糙程度不变，压力增大，弹簧测力计示数由 2.4 N 增大到 3.2 N，说明滑动摩擦力大小与压力大小有关。把加砝码后的木块由平放改为侧放，压力和接触面粗糙程度都不变，只是接触面积变小；在初中阶段，滑动摩擦力大小与接触面积无关，所以滑动摩擦力大小不变，匀速拉动时弹簧测力计示数不变。A 错误，B 正确；C、D 误认为与接触面积有关，错误。',
        steps: [
          '①匀速拉动时，测力计示数等于滑动摩擦力。',
          '②加砝码：粗糙程度不变，压力增大，示数变大→与压力大小有关。',
          '③改为侧放：压力和粗糙程度不变，只改变接触面积。',
          '④滑动摩擦力与接触面积无关，示数不变，选 B。'
        ],
        method: '滑动摩擦力实验用控制变量法：探究与压力关系——保持接触面粗糙程度不变，改变压力；探究与粗糙程度关系——保持压力不变，换接触面；探究与接触面积关系——保持压力和粗糙程度不变，改变平放/侧放。结论：滑动摩擦力与压力、粗糙程度有关，与接触面积、速度无关（初中）。',
        diagramLabel: '控制变量：压力越大滑动摩擦力越大，与接触面积无关',
        diagram: svg(`${BG}
          <line x1="60" y1="170" x2="580" y2="170" class="lc-axis" stroke-width="4"/>
          <rect x="110" y="126" width="120" height="44" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="170" y="154" text-anchor="middle" font-size="12" fill="#0b1220">甲：1.2 N</text>
          <rect x="120" y="98" width="100" height="28" rx="6" class="lc-amber" opacity="0.8"/>
          <text x="170" y="117" text-anchor="middle" font-size="11" fill="#0b1220">加砝码</text>
          <rect x="270" y="126" width="120" height="44" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="330" y="154" text-anchor="middle" font-size="12" fill="#0b1220">乙：2.0 N</text>
          <rect x="430" y="126" width="70" height="44" rx="8" class="lc-green" opacity="0.85"/>
          <text x="465" y="154" text-anchor="middle" font-size="12" fill="#0b1220">丙：侧放</text>
          <line x1="465" y1="126" x2="465" y2="112" class="lc-green-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-green)"/>
          <text x="465" y="100" text-anchor="middle" font-size="11" class="lc-green">示数不变</text>
          <text x="320" y="206" text-anchor="middle" font-size="12" class="lc-text">甲→乙：粗糙程度相同，压力越大，滑动摩擦力越大</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lc-amber">接触面积变小，滑动摩擦力不变</text>`)
      }
    }
  ],
  'p8-motion-force-topic': [
    {
      key: 'p8-motion-force-topic-t1',
      label: '例 1 · 惯性现象解释',
      panel: {
        title: '例 1（惯性现象的解释）',
        quizTitle: '下列关于惯性现象的解释，正确的是（　　）',
        options: [
          { key: 'A', text: '用力拍打衣服，灰尘脱落，是因为灰尘受到拍打的力' },
          { key: 'B', text: '锤头松了，把锤柄的一端在地面上撞击几下，锤头就紧套在锤柄上，是因为锤头具有惯性' },
          { key: 'C', text: '汽车行驶时系安全带，是为了减小乘客的惯性' },
          { key: 'D', text: '跳远运动员助跑是为了增大自己的惯性' }
        ],
        answer: 'B',
        wrongTip: '惯性不是力，不能被“受到”；惯性大小只与质量有关，系安全带、助跑都不能改变惯性大小。',
        rightTip: '锤柄撞击后停止，锤头由于惯性继续向下运动而套紧，选 B。',
        answerText: 'B',
        analysis: '用力拍打衣服时，衣服运动，灰尘由于惯性保持原来的静止状态，与衣服分离而脱落，不是因为灰尘受到拍打的力，A 错误；锤柄撞击地面时突然停止，锤头由于惯性要继续向下运动，于是紧套在锤柄上，B 正确；系安全带是为了防止紧急刹车时人由于惯性向前倾造成伤害，不能减小惯性，惯性大小只与质量有关，C 错误；助跑跳远是利用惯性使起跳后跳得更远，不能增大惯性，D 错误。',
        steps: [
          '①拍打衣服：衣服动、灰尘由于惯性保持静止而脱落，A 错误。',
          '②锤柄停、锤头由于惯性继续向下，套紧锤柄，B 正确。',
          '③安全带防止惯性危害，不改变惯性大小，C 错误。',
          '④助跑利用惯性，不增大惯性，D 错误；选 B。'
        ],
        method: '惯性现象解释四步：①研究对象原来处于什么运动状态；②哪部分受力后运动状态突然改变；③哪部分由于惯性保持原来的运动状态；④于是出现什么现象。切记：惯性不是力，不能说“受到惯性作用”；惯性大小只与质量有关。',
        diagramLabel: '锤柄撞击地面停止，锤头由于惯性继续向下',
        diagram: svg(`${BG}
          <line x1="70" y1="190" x2="250" y2="190" class="lc-axis" stroke-width="4"/>
          <rect x="140" y="62" width="26" height="92" rx="5" class="lc-amber" opacity="0.85"/>
          <rect x="126" y="44" width="54" height="26" rx="6" class="lc-blue" opacity="0.85"/>
          <line x1="180" y1="100" x2="180" y2="160" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="194" y="134" font-size="12" class="lc-green">锤头由于惯性继续向下</text>
          <line x1="140" y1="168" x2="140" y2="126" class="lc-red-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-red)"/>
          <text x="56" y="150" font-size="11" class="lc-red">锤柄突然停止</text>
          <text x="420" y="86" font-size="12" class="lc-text">解释模板：</text>
          <text x="420" y="110" font-size="12" class="lc-blue">①原来运动状态</text>
          <text x="420" y="134" font-size="12" class="lc-amber">②受力突然改变</text>
          <text x="420" y="158" font-size="12" class="lc-green">③由于惯性保持原状态</text>
          <text x="420" y="182" font-size="12" class="lc-red">④出现现象（套紧）</text>
          <text x="320" y="222" text-anchor="middle" font-size="11" class="lc-muted">不能说“受到惯性作用”，只能说“由于惯性”</text>`)
      }
    },
    {
      key: 'p8-motion-force-topic-t2',
      label: '例 2 · 平衡力与相互作用力',
      panel: {
        title: '例 2（匀速行驶汽车中的力）',
        quizTitle: '一辆汽车在水平公路上匀速直线行驶，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '汽车受到的牵引力和阻力是一对平衡力' },
          { key: 'B', text: '汽车受到的重力和地面对汽车的支持力是一对平衡力' },
          { key: 'C', text: '汽车对地面的压力和地面对汽车的支持力是一对相互作用力' },
          { key: 'D', text: '汽车受到的重力和汽车对地面的压力是一对相互作用力' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '平衡力同体，相互作用力异体；汽车的重力与对地面的压力方向相同、作用在不同物体上，不是相互作用力。',
        rightTip: 'A、B、C 正确；D 中两力同向且不同体，不是相互作用力，D 错误。',
        answerText: 'ABC',
        analysis: '汽车匀速直线行驶处于平衡状态，水平方向上受到的牵引力和阻力是一对平衡力，A 正确；竖直方向上汽车受到的重力和地面对汽车的支持力都作用在汽车上，大小相等、方向相反、作用在同一直线上，是一对平衡力，B 正确；汽车对地面的压力和地面对汽车的支持力分别作用在地面和汽车上，等大、反向、共线、同时产生，是一对相互作用力，C 正确；汽车受到的重力方向竖直向下，汽车对地面的压力方向也竖直向下，方向相同，且分别作用在汽车和地面上，不是相互作用力，D 错误。',
        steps: [
          '①汽车匀速直线行驶→处于平衡状态。',
          '②水平方向：牵引力与阻力平衡，A 正确。',
          '③竖直方向：重力与支持力平衡，B 正确。',
          '④压力与支持力异体等大反向→相互作用力，C 正确；重力与压力同向，D 错误；选 ABC。'
        ],
        method: '受力分析先找平衡状态：匀速直线运动或静止→合力为零，同一直线上方向相反的力成对平衡。区分平衡力与相互作用力只看作用对象：同一物体→平衡力，两个物体→相互作用力。',
        diagramLabel: '匀速行驶汽车的水平与竖直方向平衡力',
        diagram: svg(`${BG}
          <line x1="60" y1="172" x2="580" y2="172" class="lc-axis" stroke-width="4"/>
          <rect x="210" y="110" width="200" height="48" rx="12" class="lc-blue" opacity="0.85"/>
          <rect x="280" y="82" width="90" height="32" rx="8" class="lc-blue" opacity="0.7"/>
          <circle cx="258" cy="160" r="14" class="lc-grid" stroke-width="4"/>
          <circle cx="362" cy="160" r="14" class="lc-grid" stroke-width="4"/>
          <line x1="420" y1="134" x2="500" y2="134" class="lc-green-s lc-arrow" stroke-width="3.5" marker-end="url(#p8b-green)"/>
          <text x="502" y="126" font-size="12" class="lc-green">F牵</text>
          <line x1="200" y1="150" x2="120" y2="150" class="lc-red-s lc-arrow" stroke-width="3.5" marker-end="url(#p8b-red)"/>
          <text x="128" y="138" font-size="12" class="lc-red">f阻</text>
          <line x1="310" y1="110" x2="310" y2="46" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="324" y="58" font-size="12" class="lc-amber">N 支持力</text>
          <line x1="250" y1="158" x2="250" y2="214" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="150" y="206" font-size="12" class="lc-red">G 重力</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lc-muted">水平：F牵 与 f阻 平衡；竖直：G 与 N 平衡</text>`)
      }
    },
    {
      key: 'p8-motion-force-topic-t3',
      label: '例 3 · 摩擦力实验改进',
      panel: {
        title: '例 3（摩擦力实验装置的改进与误差）',
        quizTitle: '在“探究滑动摩擦力大小与哪些因素有关”的实验中，某同学对实验装置进行了改进：将弹簧测力计固定在竖直墙壁上，另一端与木块相连，水平拉动木块下方的长木板。下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '改进后，弹簧测力计的示数等于木块受到的滑动摩擦力' },
          { key: 'B', text: '改进后，拉动木板时不需要保持木板做匀速直线运动' },
          { key: 'C', text: '改进前必须水平匀速直线拉动木块，是利用二力平衡测滑动摩擦力' },
          { key: 'D', text: '改进后，木块受到的是静摩擦力，其大小随拉力增大而增大' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '改进后木块相对地面静止、相对木板滑动，受到的是滑动摩擦力；大小只与压力、粗糙程度有关，与木板速度、拉力无关。',
        rightTip: 'A、B、C 正确；改进后木块受滑动摩擦力，大小不变，D 错误。',
        answerText: 'ABC',
        analysis: '改进后，木块相对地面静止，处于平衡状态，弹簧测力计对木块的拉力与木板对木块的滑动摩擦力是一对平衡力，大小相等，所以弹簧测力计示数等于木块受到的滑动摩擦力，A 正确；由于木块相对地面静止，其受到的滑动摩擦力大小与木板运动速度无关，因此不需要匀速拉动长木板，B 正确；改进前必须水平匀速直线拉动木块，使拉力与滑动摩擦力平衡，利用二力平衡间接测量滑动摩擦力，C 正确；改进后木块相对木板发生相对滑动，受到的是滑动摩擦力，不是静摩擦力，其大小只与压力大小和接触面粗糙程度有关，不随拉力增大而增大，D 错误。',
        steps: [
          '①改进后木块相对地面静止，拉力与滑动摩擦力平衡，示数等于滑动摩擦力，A 正确。',
          '②滑动摩擦力与木板速度无关，不需要匀速拉动木板，B 正确。',
          '③改进前水平匀速拉动木块，利用二力平衡测摩擦力，C 正确。',
          '④木块相对木板滑动，受滑动摩擦力，大小不变，D 错误；选 ABC。'
        ],
        method: '常规实验误差：很难保持匀速直线运动、运动时读数不稳定。改进思路：让弹簧测力计和木块静止，拉动下方木板，木块始终处于平衡状态，示数稳定且不需要匀速拉动木板。注意改进后木块受到滑动摩擦力，大小与木板运动速度无关。',
        diagramLabel: '改进装置：固定弹簧测力计，水平拉动下方长木板',
        diagram: svg(`${BG}
          <rect x="60" y="52" width="22" height="130" rx="4" class="lc-muted" opacity="0.7"/>
          <rect x="92" y="100" width="96" height="30" rx="7" class="lc-panel" stroke-width="2"/>
          <text x="140" y="120" text-anchor="middle" font-size="11" class="lc-amber">弹簧测力计</text>
          <line x1="188" y1="114" x2="232" y2="114" class="lc-axis" stroke-width="3"/>
          <rect x="232" y="92" width="96" height="46" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="280" y="120" text-anchor="middle" font-size="12" fill="#0b1220">木块</text>
          <line x1="280" y1="92" x2="280" y2="46" class="lc-red-s lc-arrow" stroke-width="2.5" marker-end="url(#p8b-red)"/>
          <text x="296" y="56" font-size="11" class="lc-red">压力</text>
          <rect x="372" y="138" width="200" height="22" rx="5" class="lc-green" opacity="0.8"/>
          <text x="472" y="154" text-anchor="middle" font-size="11" fill="#0b1220">长木板</text>
          <line x1="474" y1="150" x2="560" y2="150" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="520" y="184" text-anchor="middle" font-size="11" class="lc-green">拉动木板（不必匀速）</text>
          <line x1="328" y1="114" x2="400" y2="114" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="400" y="102" font-size="11" class="lc-amber">木块受滑动摩擦力向右</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">木块相对地面静止 → 拉力与滑动摩擦力平衡 → 示数稳定</text>`)
      }
    },
    {
      key: 'p8-motion-force-topic-t4',
      label: '例 4 · 力与运动综合计算',
      panel: {
        title: '例 4（匀速行驶汽车的牵引力计算）',
        quizTitle: '一辆重为 1.2×10⁴ N 的汽车在水平公路上匀速直线行驶，受到的阻力是车重的 0.05 倍，则汽车受到的牵引力为（　　）',
        options: [
          { key: 'A', text: '600 N' },
          { key: 'B', text: '1200 N' },
          { key: 'C', text: '6000 N' },
          { key: 'D', text: '1.2×10⁴ N' }
        ],
        answer: 'A',
        wrongTip: '先由“阻力是车重的 0.05 倍”求阻力，再用二力平衡求牵引力；不要把阻力误算成车重本身。',
        rightTip: 'f = 0.05 × 1.2×10⁴ N = 600 N；匀速行驶牵引力与阻力平衡，F = f = 600 N，选 A。',
        answerText: 'A（600 N）',
        analysis: '汽车受到的阻力 f = 0.05G = 0.05 × 1.2×10⁴ N = 600 N。汽车在水平公路上匀速直线行驶，处于平衡状态，水平方向上受到的牵引力与阻力是一对平衡力，大小相等、方向相反，所以牵引力 F = f = 600 N，A 正确。B 误算为 0.1 倍，C 误算为 0.5 倍，D 误把重力当作牵引力。',
        steps: [
          '①由题意求阻力：f = 0.05 × 1.2×10⁴ N = 600 N。',
          '②汽车匀速直线行驶→水平方向受力平衡。',
          '③牵引力与阻力是一对平衡力，F = f = 600 N。',
          '④选 A。'
        ],
        method: '力与运动综合计算：①根据运动状态判断是否平衡（静止或匀速直线运动→受平衡力）；②水平方向牵引力与阻力平衡，竖直方向支持力与重力平衡；③先求阻力（阻力 = 车重 × 倍数），再由平衡条件得牵引力；④加速时牵引力大于阻力，减速时牵引力小于阻力。',
        formula: '匀速直线运动：F牵 = f阻；竖直方向：N = G',
        diagramLabel: '汽车匀速行驶：牵引力与阻力平衡',
        diagram: svg(`${BG}
          <line x1="60" y1="172" x2="580" y2="172" class="lc-axis" stroke-width="4"/>
          <rect x="200" y="102" width="210" height="50" rx="12" class="lc-blue" opacity="0.85"/>
          <rect x="270" y="74" width="96" height="32" rx="8" class="lc-blue" opacity="0.7"/>
          <circle cx="250" cy="154" r="15" class="lc-grid" stroke-width="4"/>
          <circle cx="360" cy="154" r="15" class="lc-grid" stroke-width="4"/>
          <line x1="412" y1="128" x2="500" y2="128" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#p8b-green)"/>
          <text x="500" y="116" font-size="12" class="lc-green">F牵 = 600 N</text>
          <line x1="198" y1="144" x2="110" y2="144" class="lc-red-s lc-arrow" stroke-width="4" marker-end="url(#p8b-red)"/>
          <text x="120" y="132" font-size="12" class="lc-red">f阻 = 600 N</text>
          <text x="305" y="64" text-anchor="middle" font-size="12" class="lc-amber">G = 1.2×10⁴ N</text>
          <text x="320" y="204" text-anchor="middle" font-size="12" class="lc-text">f = 0.05G = 600 N；匀速行驶受力平衡 → F牵 = f = 600 N</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">若加速：F牵 &gt; f；若减速：F牵 &lt; f</text>`)
      }
    }
  ]
}
