import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh1: Record<string, CoachTab[]> = {
  'p8-length-time': [
    {
      key: 'p8-length-time-t1',
      label: '例 1 · 刻度尺读数',
      panel: {
        title: '例 1（刻度尺读数）',
        quizTitle: '小明用分度值为 1 mm 的刻度尺测量一块橡皮的长度，橡皮左端与 1.00 cm 刻度线对齐，右端与 3.45 cm 刻度线对齐，则橡皮的长度应记为（　　）',
        options: [
          { key: 'A', text: '2.45 cm' },
          { key: 'B', text: '2.4 cm' },
          { key: 'C', text: '3.45 cm' },
          { key: 'D', text: '2.450 cm' }
        ],
        answer: 'A',
        wrongTip: '长度 = 右端读数 − 左端读数；分度值 1 mm = 0.1 cm，要估读到 0.01 cm，不能多估读也不能不估读。',
        rightTip: '3.45 cm − 1.00 cm = 2.45 cm，估读到分度值下一位，选 A。',
        answerText: 'A（2.45 cm）',
        analysis: '橡皮左端对齐 1.00 cm，右端对齐 3.45 cm，长度 = 3.45 cm − 1.00 cm = 2.45 cm。刻度尺分度值为 1 mm = 0.1 cm，测量结果应估读到分度值下一位，即 0.01 cm，故 2.45 cm 正确。2.4 cm 没有估读，2.450 cm 多估读了一位，3.45 cm 是右端刻度而不是长度。',
        steps: [
          '①明确刻度尺分度值为 1 mm = 0.1 cm，读数应到 0.01 cm。',
          '②读出左端刻度 1.00 cm、右端刻度 3.45 cm。',
          '③长度 = 3.45 cm − 1.00 cm = 2.45 cm。',
          '④检查记录：数字 + 单位，估读到分度值下一位，选 A。'
        ],
        method: '刻度尺读数四步：看分度值 → 读两端刻度 → 相减求长度 → 估读到分度值下一位并带单位。注意“起点不是零刻度”时一定要减去起点读数。',
        formula: '物体长度 = 末端刻度 − 始端刻度（估读到分度值下一位）',
        diagramLabel: '刻度尺测量橡皮长度：左端 1.00 cm，右端 3.45 cm',
        diagram: svg(`${BG}
          <line x1="70" y1="150" x2="570" y2="150" class="lc-axis" stroke-width="3"/>
          <g class="lc-text" font-size="11">
            <text x="100" y="176" text-anchor="middle">1.00</text>
            <text x="165" y="176" text-anchor="middle">1.50</text>
            <text x="230" y="176" text-anchor="middle">2.00</text>
            <text x="295" y="176" text-anchor="middle">2.50</text>
            <text x="360" y="176" text-anchor="middle">3.00</text>
            <text x="425" y="176" text-anchor="middle">3.50</text>
            <text x="490" y="176" text-anchor="middle">4.00</text>
          </g>
          <g class="lc-muted" stroke-width="2">
            <line x1="100" y1="150" x2="100" y2="132"/><line x1="165" y1="150" x2="165" y2="136"/>
            <line x1="230" y1="150" x2="230" y2="132"/><line x1="295" y1="150" x2="295" y2="136"/>
            <line x1="360" y1="150" x2="360" y2="132"/><line x1="425" y1="150" x2="425" y2="136"/>
            <line x1="490" y1="150" x2="490" y2="132"/>
          </g>
          <rect x="100" y="98" width="319" height="34" rx="8" class="lc-blue" opacity="0.8"/>
          <text x="260" y="120" text-anchor="middle" font-size="13" fill="#0b1220">橡皮</text>
          <line x1="100" y1="78" x2="100" y2="140" class="lc-amber-s lc-dash" stroke-dasharray="5 4"/>
          <line x1="419" y1="78" x2="419" y2="140" class="lc-amber-s lc-dash" stroke-dasharray="5 4"/>
          <text x="130" y="68" font-size="12" class="lc-amber">1.00 cm</text>
          <text x="430" y="68" font-size="12" class="lc-amber">3.45 cm</text>
          <text x="320" y="210" text-anchor="middle" font-size="13" class="lc-green">长度 = 3.45 − 1.00 = 2.45 cm</text>`)
      }
    },
    {
      key: 'p8-length-time-t2',
      label: '例 2 · 停表读数',
      panel: {
        title: '例 2（停表读数）',
        quizTitle: '某同学用停表测量小车运动时间，停表小盘分针指在 1 和 2 之间且已过半格，大盘秒针指在 40 s 处，则停表的读数为（　　）',
        options: [
          { key: 'A', text: '40 s' },
          { key: 'B', text: '70 s' },
          { key: 'C', text: '100 s' },
          { key: 'D', text: '140 s' }
        ],
        answer: 'C',
        wrongTip: '小盘读分钟，大盘读秒；小盘分针过半格时，大盘读 30 s 以后，本题为 1 min 40 s。',
        rightTip: '1 min = 60 s，60 s + 40 s = 100 s，选 C。',
        answerText: 'C（100 s）',
        analysis: '停表读数先看小盘：分针在 1 和 2 之间表示 1 min 多；分针已过半格，说明秒针已走过 30 s，大盘读 40 s。总时间 t = 1 min + 40 s = 60 s + 40 s = 100 s，C 正确。若不看小盘分钟会误选 A；若小盘未过半格而读 40 s 则会得到错误结果。',
        steps: [
          '①读小盘：分针在 1 和 2 之间，整数分钟为 1 min。',
          '②判断分针是否过半格：已过半格，大盘秒数直接读 30 s 以后的数值。',
          '③读大盘：秒针指在 40 s 处。',
          '④总时间 = 1 min + 40 s = 60 s + 40 s = 100 s。'
        ],
        method: '停表读数口诀：小盘读分看半格，大盘读秒看前后；分针过半读大数，分针未过读小数；分钟化秒再相加，停表读数不估读。',
        formula: '停表读数 = 小盘分钟数 × 60 s + 大盘秒数',
        diagramLabel: '停表：小盘 1 min 过半格，大盘 40 s',
        diagram: svg(`${BG}
          <circle cx="210" cy="118" r="82" class="lc-panel" stroke-width="4"/>
          <circle cx="210" cy="118" r="68" fill="none" class="lc-muted" stroke-width="1.5"/>
          <circle cx="210" cy="118" r="7" class="lc-amber"/>
          <line x1="210" y1="118" x2="160" y2="76" class="lc-amber-s lc-arrow" stroke-width="4" marker-end="url(#p8-amber)"/>
          <text x="210" y="216" text-anchor="middle" font-size="12" class="lc-muted">小盘：1 min 过半格</text>
          <circle cx="450" cy="118" r="82" class="lc-panel" stroke-width="4"/>
          <circle cx="450" cy="118" r="68" fill="none" class="lc-muted" stroke-width="1.5"/>
          <circle cx="450" cy="118" r="7" class="lc-amber"/>
          <line x1="450" y1="118" x2="498" y2="62" class="lc-blue-s lc-arrow" stroke-width="4" marker-end="url(#p8-blue)"/>
          <text x="450" y="37" text-anchor="middle" font-size="13" class="lc-blue">大盘：40 s</text>
          <text x="450" y="216" text-anchor="middle" font-size="12" class="lc-muted">大盘读 40 s</text>
          <text x="330" y="118" text-anchor="middle" font-size="16" class="lc-green">1 min + 40 s = 100 s</text>`)
      }
    },
    {
      key: 'p8-length-time-t3',
      label: '例 3 · 误差与平均值',
      panel: {
        title: '例 3（误差与平均值）',
        quizTitle: '某同学用同一把刻度尺对物理课本的宽度进行了 4 次测量，结果为 18.52 cm、18.53 cm、18.51 cm、18.93 cm。下列分析正确的是（　　）',
        options: [
          { key: 'A', text: '18.93 cm 是错误数据，应剔除' },
          { key: 'B', text: '四次测量结果不同，说明刻度尺的分度值发生了变化' },
          { key: 'C', text: '课本宽度应记为 18.6225 cm' },
          { key: 'D', text: '误差可以通过多次测量完全消除' }
        ],
        answer: 'A',
        wrongTip: '偏差明显过大的数据是错误数据；有效数据求平均值后应与原测量值位数一致，误差只能减小不能消除。',
        rightTip: '18.93 cm 与其余数据相差 0.4 cm 以上，是错误数据；剔除后平均值约为 18.52 cm，选 A。',
        answerText: 'A（18.93 cm 是错误数据，应剔除）',
        analysis: '前三次数据都在 18.51～18.53 cm 之间，18.93 cm 明显偏离，属于错误数据，应剔除，A 正确；同一把刻度尺分度值不变，B 错误；剔除错误数据后平均值 = (18.52 + 18.53 + 18.51) ÷ 3 cm = 18.52 cm，应与原数据一样保留到 0.01 cm，C 错误；误差不可避免，只能减小不能消除，D 错误。',
        steps: [
          '①观察数据：18.52、18.53、18.51 很接近，18.93 偏差过大。',
          '②判断 18.93 cm 为错误数据并剔除。',
          '③余下三次求平均：(18.52 + 18.53 + 18.51) ÷ 3 = 18.52 cm。',
          '④平均值保留位数与原测量值一致；误差只能减小，不能消除。'
        ],
        method: '数据处理三步：一看异常值并剔除错误数据；二求剩余数据的平均值；三保持有效数字位数与原测量值一致。区分“误差”与“错误”：误差不可避免，错误可以避免。',
        formula: '平均值 = 有效测量值之和 ÷ 有效测量次数',
        diagramLabel: '四次测量数据对比：18.93 cm 偏离过大',
        diagram: svg(`${BG}
          <line x1="100" y1="170" x2="560" y2="170" class="lc-axis" stroke-width="2"/>
          <g text-anchor="middle">
            <rect x="126" y="118" width="64" height="52" rx="6" class="lc-blue" opacity="0.85"/>
            <text x="158" y="150" font-size="12" fill="#0b1220">18.52</text>
            <text x="158" y="194" font-size="11" class="lc-muted">第 1 次</text>
            <rect x="246" y="112" width="64" height="58" rx="6" class="lc-blue" opacity="0.85"/>
            <text x="278" y="150" font-size="12" fill="#0b1220">18.53</text>
            <text x="278" y="194" font-size="11" class="lc-muted">第 2 次</text>
            <rect x="366" y="122" width="64" height="48" rx="6" class="lc-blue" opacity="0.85"/>
            <text x="398" y="152" font-size="12" fill="#0b1220">18.51</text>
            <text x="398" y="194" font-size="11" class="lc-muted">第 3 次</text>
            <rect x="466" y="62" width="64" height="108" rx="6" class="lc-red" opacity="0.85"/>
            <text x="498" y="122" font-size="12" fill="#0b1220">18.93</text>
            <text x="498" y="194" font-size="11" class="lc-red">错误数据</text>
          </g>
          <text x="330" y="42" text-anchor="middle" font-size="13" class="lc-green">有效数据平均值：18.52 cm（保留到 0.01 cm）</text>`)
      }
    }
  ],
  'p8-motion-desc': [
    {
      key: 'p8-motion-desc-t1',
      label: '例 1 · 古诗词参照物',
      panel: {
        title: '例 1（古诗词中的参照物）',
        quizTitle: '“两岸青山相对出，孤帆一片日边来”中，“青山相对出”所选择的参照物是（　　）',
        options: [
          { key: 'A', text: '青山' },
          { key: 'B', text: '孤帆（船）' },
          { key: 'C', text: '太阳' },
          { key: 'D', text: '河岸' }
        ],
        answer: 'B',
        wrongTip: '“青山相对出”说明青山相对于某个物体向后退去，这个物体就是参照物，不能选青山本身。',
        rightTip: '诗人站在船上，看到青山相对船向后退，参照物是船（孤帆）。',
        answerText: 'B（孤帆/船）',
        analysis: '“青山相对出”描述青山在运动，是以诗人乘坐的船（孤帆）为参照物：船向前行，青山相对船向后退，所以感觉青山迎面而来、相对而出。若以青山本身、太阳或河岸为参照物，青山的位置不变，是静止的。故选 B。',
        steps: [
          '①明确研究对象：描述的是“青山”的运动。',
          '②抓住“相对出”：青山相对观察者（船）位置在变化。',
          '③参照物是观察者所在的船（孤帆），不能选青山本身。',
          '④以船为参照物，青山向后运动，选 B。'
        ],
        method: '判断参照物：先找研究对象，再看它相对谁的位置发生变化，那个“谁”就是参照物。参照物不能选研究对象本身；古诗词题要结合诗人所处位置理解。',
        diagramLabel: '以船为参照物，青山相对船向后退',
        diagram: svg(`${BG}
          <line x1="40" y1="166" x2="600" y2="166" class="lc-blue-s" stroke-width="2"/>
          <path d="M60,170 L130,80 L190,170 Z" class="lc-green" opacity="0.65"/>
          <path d="M200,170 L280,60 L350,170 Z" class="lc-green" opacity="0.5"/>
          <text x="130" y="192" text-anchor="middle" font-size="12" class="lc-green">青山</text>
          <text x="280" y="192" text-anchor="middle" font-size="12" class="lc-green">青山</text>
          <path d="M410,156 L510,156 L485,174 L430,174 Z" class="lc-amber"/>
          <line x1="460" y1="156" x2="460" y2="90" class="lc-amber-s" stroke-width="2"/>
          <path d="M460,94 L500,146 L460,146 Z" fill="#fde68a" opacity="0.85"/>
          <line x1="380" y1="120" x2="300" y2="120" class="lc-red-s lc-arrow" marker-end="url(#p8-red)"/>
          <text x="330" y="104" text-anchor="middle" font-size="12" class="lc-red">青山相对船向后</text>
          <line x1="520" y1="140" x2="580" y2="140" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)"/>
          <text x="550" y="126" text-anchor="middle" font-size="11" class="lc-blue">船向前</text>
          <text x="320" y="216" text-anchor="middle" font-size="13" class="lc-text">参照物：孤帆（船）→ 青山相对船运动</text>`)
      }
    },
    {
      key: 'p8-motion-desc-t2',
      label: '例 2 · 三车相对运动',
      panel: {
        title: '例 2（多物体相对运动）',
        quizTitle: '甲、乙、丙三辆汽车在平直公路上同向行驶，甲车中乘客看到乙车向西运动，乙车中乘客看到丙车向西运动，丙车中乘客看到路旁树木向西运动。若以地面为参照物，则三辆车的运动情况是（　　）',
        options: [
          { key: 'A', text: '三车都向东运动，且 v甲 > v乙 > v丙' },
          { key: 'B', text: '三车都向东运动，且 v丙 > v乙 > v甲' },
          { key: 'C', text: '甲、乙向东，丙向西' },
          { key: 'D', text: '无法判断' }
        ],
        answer: 'A',
        wrongTip: '先由丙看树木向西判断丙向东，再由“看到谁向西”说明自己比对方更快。',
        rightTip: '丙向东；乙看到丙向西说明乙向东且 v乙 > v丙；甲看到乙向西说明甲向东且 v甲 > v乙。',
        answerText: 'A（三车都向东，v甲 > v乙 > v丙）',
        analysis: '丙车乘客看到路旁树木向西运动，以地面为参照物，树木静止，说明丙车相对地面向东运动。乙车乘客看到丙车向西，说明乙车相对丙车向东运动；由于两车都向东，乙车速度大于丙车，即 v乙 > v丙。同理，甲车乘客看到乙车向西，说明甲车向东且 v甲 > v乙。故三车均向东，速度关系 v甲 > v乙 > v丙，A 正确。',
        steps: [
          '①丙看树木向西 → 以地面为参照物，丙车向东运动。',
          '②乙看丙向西 → 乙相对丙向东，故乙向东且 v乙 > v丙。',
          '③甲看乙向西 → 甲相对乙向东，故甲向东且 v甲 > v乙。',
          '④综合：三车都向东，v甲 > v乙 > v丙，选 A。'
        ],
        method: '多物体相对运动：先找“看静止物体”的突破口确定绝对运动方向，再根据“看到某物体向西（后）”判断自己比对方更快。可用“同向运动，快者看慢者后退”快速判断。',
        diagramLabel: '三车同向向东行驶，速度依次减小',
        diagram: svg(`${BG}
          <line x1="60" y1="160" x2="580" y2="160" class="lc-axis" stroke-width="4"/>
          <g>
            <rect x="96" y="106" width="110" height="42" rx="12" class="lc-blue"/>
            <text x="151" y="132" text-anchor="middle" font-size="13" fill="#0b1220">甲车</text>
            <rect x="256" y="106" width="110" height="42" rx="12" class="lc-amber"/>
            <text x="311" y="132" text-anchor="middle" font-size="13" fill="#0b1220">乙车</text>
            <rect x="416" y="106" width="110" height="42" rx="12" class="lc-green"/>
            <text x="471" y="132" text-anchor="middle" font-size="13" fill="#0b1220">丙车</text>
          </g>
          <line x1="200" y1="88" x2="290" y2="88" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)"/>
          <line x1="360" y1="88" x2="430" y2="88" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="520" y1="88" x2="570" y2="88" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="80" y="76" font-size="12" class="lc-blue">最快</text>
          <text x="300" y="76" font-size="12" class="lc-amber">居中</text>
          <text x="500" y="76" font-size="12" class="lc-green">最慢</text>
          <text x="320" y="204" text-anchor="middle" font-size="13" class="lc-text">以地面为参照物：三车均向东，v甲 &gt; v乙 &gt; v丙</text>`)
      }
    },
    {
      key: 'p8-motion-desc-t3',
      label: '例 3 · 相对静止',
      panel: {
        title: '例 3（相对静止的应用）',
        quizTitle: '下列关于运动和静止的说法，正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '空中加油时，受油机相对加油机是静止的' },
          { key: 'B', text: '地球同步卫星相对地面是静止的' },
          { key: 'C', text: '坐在行驶汽车里的乘客相对座椅是运动的' },
          { key: 'D', text: '“旭日东升”是以地面为参照物描述太阳的运动' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '相对静止的条件是两物体运动方向相同、速度大小相同；乘客相对座椅位置不变。',
        rightTip: '受油机与加油机、同步卫星与地面保持相对静止；乘客相对座椅静止；“旭日东升”以地面为参照物。',
        answerText: 'ABD',
        analysis: '空中加油时受油机与加油机同向同速，相对位置不变，A 正确；地球同步卫星绕地球转动周期与地球自转周期相同，相对地面位置不变，B 正确；乘客坐在座椅上相对座椅位置不变，是静止的，C 错误；“旭日东升”描述太阳相对地面上升，参照物是地面，D 正确。',
        steps: [
          '①相对静止的两物体必须同向同速、相对位置不变，A、B 正确。',
          '②乘客相对座椅位置不变，是静止的，C 错误。',
          '③“旭日东升”以地面为参照物，太阳位置相对地面变化，D 正确。',
          '④答案：ABD。'
        ],
        method: '相对静止模型：空中加油、同步卫星、列车内乘客与座位、传送带上的物块与传送带（匀速阶段）等。判断时先明确“相对谁”，再看位置是否变化。',
        diagramLabel: '空中加油：受油机与加油机相对静止',
        diagram: svg(`${BG}
          <path d="M70,150 C160,80 300,76 380,118 L440,118 L470,142 L380,142 C300,176 160,176 70,150 Z" class="lc-blue" opacity="0.75"/>
          <text x="180" y="132" text-anchor="middle" font-size="12" fill="#0b1220">加油机</text>
          <path d="M330,178 C390,142 470,140 530,160 L560,176 L500,184 C440,196 380,194 330,178 Z" class="lc-amber" opacity="0.85"/>
          <text x="446" y="172" text-anchor="middle" font-size="11" fill="#0b1220">受油机</text>
          <line x1="290" y1="142" x2="350" y2="174" class="lc-amber-s lc-arrow" stroke-width="2"/>
          <line x1="500" y1="60" x2="570" y2="60" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="534" y="48" text-anchor="middle" font-size="12" class="lc-green">同向同速</text>
          <text x="320" y="220" text-anchor="middle" font-size="13" class="lc-text">相对加油机：受油机静止；相对地面：两者都运动</text>`)
      }
    }
  ],
  'p8-speed': [
    {
      key: 'p8-speed-t1',
      label: '例 1 · 限速标志',
      panel: {
        title: '例 1（交通标志与限速）',
        quizTitle: '某高速公路入口处有“限速 100”的标志，一辆汽车通过前方 6 km 路段用时 4 min，则该汽车（　　）',
        options: [
          { key: 'A', text: '超速，因为 4 min 太短' },
          { key: 'B', text: '未超速，实际速度为 90 km/h' },
          { key: 'C', text: '未超速，实际速度为 100 km/h' },
          { key: 'D', text: '无法判断是否超速' }
        ],
        answer: 'B',
        wrongTip: '先把 4 min 化成小时，再用 v = s/t 求速度，与限速比较；不能直接比较时间长短。',
        rightTip: '4 min = 1/15 h，v = 6 ÷ 1/15 km/h = 90 km/h < 100 km/h，未超速。',
        answerText: 'B（未超速，实际速度 90 km/h）',
        analysis: '汽车行驶时间 t = 4 min = 4/60 h = 1/15 h，路程 s = 6 km，速度 v = s/t = 6 km ÷ (1/15 h) = 90 km/h。限速标志“100”表示最高速度 100 km/h，90 km/h < 100 km/h，所以未超速，B 正确。也可以求允许最短时间 t_min = 6 km ÷ 100 km/h = 0.06 h = 3.6 min，实际用时 4 min > 3.6 min，同样说明未超速。',
        steps: [
          '①统一单位：t = 4 min = 4/60 h = 1/15 h。',
          '②由 v = s/t 得 v = 6 km ÷ (1/15 h) = 90 km/h。',
          '③限速 100 km/h，90 km/h < 100 km/h。',
          '④结论：未超速，选 B。'
        ],
        method: '交通标志题三看：看限速单位（km/h）、看距离单位（km）、看时间单位（min 化成 h）。判断超速可用“实际速度与限速比”或“实际时间与最短时间比”。',
        formula: 'v = s/t；t_min = s/v_max',
        diagramLabel: '限速 100 km/h，6 km 用时 4 min，实际 90 km/h',
        diagram: svg(`${BG}
          <rect x="80" y="48" width="92" height="92" rx="46" fill="none" class="lc-red-s" stroke-width="8"/>
          <text x="126" y="104" text-anchor="middle" font-size="30" class="lc-red">100</text>
          <text x="126" y="166" text-anchor="middle" font-size="12" class="lc-muted">限速 100 km/h</text>
          <rect x="260" y="56" width="150" height="64" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="335" y="84" text-anchor="middle" font-size="13" class="lc-text">前方 6 km</text>
          <text x="335" y="106" text-anchor="middle" font-size="12" class="lc-amber">用时 4 min</text>
          <line x1="250" y1="150" x2="570" y2="150" class="lc-axis" stroke-width="3"/>
          <rect x="300" y="128" width="90" height="22" rx="6" class="lc-blue"/>
          <text x="345" y="144" text-anchor="middle" font-size="11" fill="#0b1220">汽车</text>
          <line x1="410" y1="150" x2="520" y2="150" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="466" y="132" text-anchor="middle" font-size="12" class="lc-green">v = 90 km/h</text>
          <text x="320" y="206" text-anchor="middle" font-size="13" class="lc-green">90 km/h &lt; 100 km/h → 未超速</text>`)
      }
    },
    {
      key: 'p8-speed-t2',
      label: '例 2 · s-t 图像',
      panel: {
        title: '例 2（s-t 图像信息）',
        quizTitle: '甲、乙两车同时同地同向出发，其 s-t 图像为两条过原点的倾斜直线。经过 4 s，甲通过的路程为 8 m，乙通过的路程为 4 m。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '甲、乙均做匀速直线运动，v甲 = 2 m/s，v乙 = 1 m/s' },
          { key: 'B', text: '甲做加速运动，乙做匀速直线运动' },
          { key: 'C', text: '经过 2 s，甲、乙相距 4 m' },
          { key: 'D', text: '甲、乙的速度之比为 1∶2' }
        ],
        answer: 'A',
        wrongTip: 's-t 图像是倾斜直线表示匀速直线运动，速度用 v = s/t 求；图线越陡速度越大。',
        rightTip: 'v甲 = 8/4 = 2 m/s，v乙 = 4/4 = 1 m/s；2 s 时相距 (2−1)×2 = 2 m；速度比 2∶1，A 正确。',
        answerText: 'A',
        analysis: 's-t 图像中过原点的倾斜直线表示物体做匀速直线运动。由 v = s/t 得 v甲 = 8 m ÷ 4 s = 2 m/s，v乙 = 4 m ÷ 4 s = 1 m/s，A 正确、B 错误。经过 2 s，s甲 = 2 m/s × 2 s = 4 m，s乙 = 1 m/s × 2 s = 2 m，两车相距 2 m，C 错误。v甲∶v乙 = 2∶1，D 错误。',
        steps: [
          '①图线为过原点的倾斜直线 → 甲、乙都做匀速直线运动。',
          '②由 v = s/t 求速度：v甲 = 8/4 = 2 m/s，v乙 = 4/4 = 1 m/s。',
          '③计算 2 s 时距离差：Δs = (2 − 1) × 2 = 2 m。',
          '④判断选项：A 正确。'
        ],
        method: 's-t 图像三看：一看图线形状（倾斜直线→匀速，水平→静止）；二看斜率（越陡速度越大）；三看交点（相遇）。v-t 图像中水平直线表示匀速，图线与 t 轴围成面积表示路程。',
        formula: 's-t 图像：v = Δs/Δt；v-t 图像：路程 = 图线与 t 轴围成面积',
        diagramLabel: '甲、乙的 s-t 图像：4 s 时甲 8 m，乙 4 m',
        diagram: svg(`${BG}
          <line x1="100" y1="180" x2="570" y2="180" class="lc-axis" stroke-width="2"/>
          <line x1="100" y1="180" x2="100" y2="40" class="lc-axis" stroke-width="2"/>
          <text x="560" y="206" font-size="12" class="lc-muted">t/s</text>
          <text x="76" y="48" font-size="12" class="lc-muted">s/m</text>
          <line x1="100" y1="180" x2="500" y2="40" class="lc-blue-s" stroke-width="3"/>
          <line x1="100" y1="180" x2="500" y2="110" class="lc-amber-s" stroke-width="3"/>
          <line x1="500" y1="180" x2="500" y2="40" class="lc-muted" stroke-dasharray="5 4"/>
          <line x1="100" y1="40" x2="500" y2="40" class="lc-muted" stroke-dasharray="5 4"/>
          <line x1="100" y1="110" x2="500" y2="110" class="lc-muted" stroke-dasharray="5 4"/>
          <text x="512" y="48" font-size="12" class="lc-blue">甲</text>
          <text x="512" y="114" font-size="12" class="lc-amber">乙</text>
          <text x="520" y="190" font-size="12" class="lc-muted">4 s</text>
          <text x="66" y="46" font-size="11" class="lc-muted">8</text>
          <text x="66" y="114" font-size="11" class="lc-muted">4</text>
          <text x="300" y="220" text-anchor="middle" font-size="13" class="lc-green">v甲 = 8/4 = 2 m/s，v乙 = 4/4 = 1 m/s</text>`)
      }
    },
    {
      key: 'p8-speed-t3',
      label: '例 3 · 过桥问题',
      panel: {
        title: '例 3（过桥问题）',
        quizTitle: '一列长 200 m 的火车以 20 m/s 的速度匀速完全通过一座长 1000 m 的大桥，需要的时间是（　　）',
        options: [
          { key: 'A', text: '50 s' },
          { key: 'B', text: '55 s' },
          { key: 'C', text: '60 s' },
          { key: 'D', text: '70 s' }
        ],
        answer: 'C',
        wrongTip: '“完全通过”指车头上桥到车尾离桥，路程 = 桥长 + 车长，不能只用桥长。',
        rightTip: 's = 1000 m + 200 m = 1200 m，t = 1200 ÷ 20 s = 60 s。',
        answerText: 'C（60 s）',
        analysis: '火车完全通过大桥，是从车头刚上桥到车尾刚离开桥，车头行驶的路程等于桥长加车长，即 s = 1000 m + 200 m = 1200 m。由 v = s/t 得 t = s/v = 1200 m ÷ 20 m/s = 60 s，C 正确。若只算桥长会得到 50 s，误选 A。',
        steps: [
          '①明确“完全通过”的起点和终点：车头上桥 → 车尾离桥。',
          '②画示意图，路程 s = 桥长 + 车长 = 1000 + 200 = 1200 m。',
          '③由 t = s/v 得 t = 1200 m ÷ 20 m/s = 60 s。',
          '④对照选项，选 C。'
        ],
        method: '过桥（隧道）模型：完全通过路程 = 桥（隧道）长 + 车长；车全部在桥上路程 = 桥长 − 车长。解题先画“车头—车尾”位置图，再列路程关系，注意单位统一。',
        formula: '完全通过：s = L桥 + L车，t = (L桥 + L车)/v',
        diagramLabel: '火车完全通过大桥：车头路程 = 桥长 + 车长',
        diagram: svg(`${BG}
          <rect x="120" y="104" width="360" height="26" rx="4" class="lc-grid" opacity="0.8"/>
          <text x="300" y="122" text-anchor="middle" font-size="12" class="lc-text">桥长 1000 m</text>
          <rect x="70" y="146" width="130" height="28" rx="6" class="lc-blue"/>
          <text x="135" y="165" text-anchor="middle" font-size="12" fill="#0b1220">车长 200 m</text>
          <line x1="70" y1="94" x2="480" y2="94" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <text x="270" y="82" text-anchor="middle" font-size="12" class="lc-amber">车头到达桥尾时，车尾还在桥上 → 还需再走一个车长</text>
          <line x1="70" y1="196" x2="480" y2="196" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="275" y="220" text-anchor="middle" font-size="13" class="lc-green">总路程 s = 1000 + 200 = 1200 m，t = 1200/20 = 60 s</text>`)
      }
    }
  ],
  'p8-avg-speed': [
    {
      key: 'p8-avg-speed-t1',
      label: '例 1 · 实验操作',
      panel: {
        title: '例 1（测平均速度实验操作）',
        quizTitle: '在“测量小车的平均速度”实验中，下列操作正确的是（　　）',
        options: [
          { key: 'A', text: '斜面坡度越大越好，便于小车运动' },
          { key: 'B', text: '小车可以从任意位置释放' },
          { key: 'C', text: '小车每次从同一位置由静止释放，金属片便于确定终点时刻' },
          { key: 'D', text: '测下半程时间时，可以直接让小车从中点由静止释放' }
        ],
        answer: 'C',
        wrongTip: '坡度要小便于计时；必须从同一位置由静止释放；下半程时间用全程时间减上半程时间。',
        rightTip: 'C 正确；A 坡度过大会使计时误差大，B 起点不同无法比较，D 初速度不同不能代表下半程。',
        answerText: 'C',
        analysis: '实验原理为 v = s/t。斜面坡度应较小，使小车下滑较慢，便于准确测量时间、减小误差，A 错误；每次实验小车必须从同一位置由静止释放，B 错误；金属片放在终点，小车撞击金属片时便于确定计时终点，C 正确；下半程时间应通过 t下 = t全 − t上 求得，若从中点由静止释放，小车初速度与全程实验不同，不能代表小车下半程的运动，D 错误。',
        steps: [
          '①明确实验原理：v = s/t，需要测路程和时间。',
          '②坡度小 → 运动慢 → 计时准确，A 错。',
          '③同一位置由静止释放、金属片定位终点，B 错、C 对。',
          '④下半程时间 = 全程时间 − 上半程时间，D 错。'
        ],
        method: '测量平均速度实验要点：原理 v = s/t；坡度小便于计时；金属片定位终点；同位置由静止释放；下半程用“全程减上半程”。误差分析先判断 s、t 偏大偏小，再由 v = s/t 判断 v 偏大偏小。',
        formula: 'v = s/t；t下 = t全 − t上；s下 = s全 − s上',
        diagramLabel: '斜面实验装置：坡度小、金属片定位终点',
        diagram: svg(`${BG}
          <path d="M90,178 L540,178 L540,60 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <text x="180" y="196" font-size="12" class="lc-muted">斜面（坡度小）</text>
          <rect x="330" y="108" width="76" height="30" rx="6" class="lc-blue" transform="rotate(-15 330 108)"/>
          <text x="370" y="102" font-size="12" class="lc-blue">小车</text>
          <circle cx="344" cy="132" r="7" class="lc-grid" stroke-width="2"/>
          <circle cx="392" cy="118" r="7" class="lc-grid" stroke-width="2"/>
          <line x1="470" y1="92" x2="470" y2="176" class="lc-amber-s" stroke-width="4"/>
          <text x="500" y="102" font-size="12" class="lc-amber">金属片</text>
          <line x1="90" y1="200" x2="540" y2="200" class="lc-green-s" marker-end="url(#p8-green)" stroke-width="2"/>
          <text x="315" y="222" text-anchor="middle" font-size="13" class="lc-green">v = s/t；坡度小 → 便于计时；同位置由静止释放</text>`)
      }
    },
    {
      key: 'p8-avg-speed-t2',
      label: '例 2 · 误差分析',
      panel: {
        title: '例 2（实验误差分析）',
        quizTitle: '在测量小车平均速度的实验中，若小车撞击金属片后才停止计时，下列分析正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '测得的时间偏大' },
          { key: 'B', text: '测得的时间偏小' },
          { key: 'C', text: '算出的平均速度偏小' },
          { key: 'D', text: '算出的平均速度偏大' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: '停表按晚了，记录的时间比真实时间长；路程测量准确时，由 v = s/t 分析速度变化。',
        rightTip: '撞击后才停表 → t 偏大；s 准确时 v = s/t 偏小，A、C 正确。',
        answerText: 'AC',
        analysis: '小车撞击金属片后本应立即停止计时，若延迟停止计时，停表记录的时间比真实运动时间偏大，A 正确、B 错误。路程 s 由刻度尺测量，不受计时延迟影响，由 v = s/t 可知，分母 t 偏大，算出的平均速度 v 偏小，C 正确、D 错误。',
        steps: [
          '①明确误差来源：停止计时过晚。',
          '②判断时间：记录时间 t 比真实时间长 → t 偏大。',
          '③判断速度：s 测量准确，由 v = s/t，t 偏大则 v 偏小。',
          '④答案：A、C。'
        ],
        method: '误差分析答题模板：“某操作使某测量量偏大/偏小，根据公式 v = s/t，另一量不变时，速度偏小/偏大”。常见：停表过晚→t 大→v 小；停表过早→t 小→v 大；小车从终点释放或斜面过长导致路程测量偏大等。',
        formula: 'v = s/t：s 不变，t 偏大 → v 偏小',
        diagramLabel: '计时偏晚使 t 偏大，平均速度偏小',
        diagram: svg(`${BG}
          <line x1="100" y1="150" x2="560" y2="150" class="lc-axis" stroke-width="4"/>
          <circle cx="180" cy="120" r="18" class="lc-blue"/>
          <text x="180" y="124" text-anchor="middle" font-size="12" fill="#0b1220">小车</text>
          <line x1="210" y1="96" x2="320" y2="96" class="lc-text" marker-end="url(#p8-axis)"/>
          <line x1="450" y1="96" x2="450" y2="148" class="lc-amber-s" stroke-width="4"/>
          <text x="450" y="82" text-anchor="middle" font-size="12" class="lc-amber">金属片</text>
          <text x="120" y="190" font-size="12" class="lc-muted">开始计时</text>
          <text x="430" y="190" font-size="12" class="lc-muted">终点</text>
          <text x="320" y="210" text-anchor="middle" font-size="13" class="lc-red">撞击后才停表 → t 偏大 → v = s/t 偏小</text>`)
      }
    },
    {
      key: 'p8-avg-speed-t3',
      label: '例 3 · 上下半程计算',
      panel: {
        title: '例 3（上下半程平均速度）',
        quizTitle: '小车从斜面顶端由静止下滑，全程 s₁ = 0.9 m、t₁ = 5 s；上半程 s₂ = 0.45 m、t₂ = 3 s。则下半程的平均速度 v₃ 为（　　）',
        options: [
          { key: 'A', text: '0.15 m/s' },
          { key: 'B', text: '0.18 m/s' },
          { key: 'C', text: '0.225 m/s' },
          { key: 'D', text: '0.45 m/s' }
        ],
        answer: 'C',
        wrongTip: '下半程路程和时间都要用“全程减上半程”，不能直接用 t₁ 或 s₁。',
        rightTip: 's₃ = 0.9 − 0.45 = 0.45 m，t₃ = 5 − 3 = 2 s，v₃ = 0.45/2 = 0.225 m/s。',
        answerText: 'C（0.225 m/s）',
        analysis: '下半程路程 s₃ = s₁ − s₂ = 0.9 m − 0.45 m = 0.45 m；下半程时间 t₃ = t₁ − t₂ = 5 s − 3 s = 2 s；下半程平均速度 v₃ = s₃/t₃ = 0.45 m ÷ 2 s = 0.225 m/s，C 正确。全程平均速度 v₁ = 0.9/5 = 0.18 m/s，上半程 v₂ = 0.45/3 = 0.15 m/s，可见 v₃ > v₁ > v₂，小车做加速运动。',
        steps: [
          '①求下半程路程：s₃ = 0.9 m − 0.45 m = 0.45 m。',
          '②求下半程时间：t₃ = 5 s − 3 s = 2 s。',
          '③由 v = s/t 得 v₃ = 0.45 m ÷ 2 s = 0.225 m/s。',
          '④比较：v₃ > v₁ > v₂，选 C。'
        ],
        method: '分段平均速度：先找每段对应的路程和时间，再逐段用 v = s/t 计算。下半程的量用“全程 − 上半程”得到，最后比较大小判断加速或减速。',
        formula: 's下 = s全 − s上；t下 = t全 − t上；v下 = s下/t下',
        diagramLabel: '斜面全程 0.9 m/5 s，上半程 0.45 m/3 s，下半程 0.45 m/2 s',
        diagram: svg(`${BG}
          <path d="M90,190 L560,190 L560,44 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <line x1="325" y1="117" x2="325" y2="190" class="lc-muted" stroke-dasharray="5 4"/>
          <circle cx="185" cy="142" r="12" class="lc-blue"/>
          <circle cx="360" cy="124" r="12" class="lc-green"/>
          <circle cx="520" cy="182" r="12" class="lc-amber"/>
          <text x="150" y="80" font-size="12" class="lc-blue">顶端：静止释放</text>
          <text x="280" y="80" font-size="12" class="lc-green">中点：s₂ = 0.45 m，t₂ = 3 s</text>
          <text x="470" y="60" font-size="12" class="lc-amber">底端：s₁ = 0.9 m，t₁ = 5 s</text>
          <text x="320" y="222" text-anchor="middle" font-size="13" class="lc-green">下半程 0.45 m / 2 s → v₃ = 0.225 m/s</text>`)
      }
    }
  ],
  'p8-motion-topic': [
    {
      key: 'p8-motion-topic-t1',
      label: '例 1 · 频闪照片',
      panel: {
        title: '例 1（频闪照片求速度）',
        quizTitle: '如图所示，小球沿斜面滚下，频闪照相机每隔 0.1 s 曝光一次。测得 A、B 两点间距离为 15 cm，则小球在 AB 段的平均速度为（　　）',
        options: [
          { key: 'A', text: '0.75 m/s' },
          { key: 'B', text: '1.5 m/s' },
          { key: 'C', text: '7.5 m/s' },
          { key: 'D', text: '15 m/s' }
        ],
        answer: 'B',
        wrongTip: '相邻两个像之间的时间间隔是 0.1 s，AB 间只有 1 个时间间隔；注意 cm 化成 m。',
        rightTip: 's = 15 cm = 0.15 m，t = 0.1 s，v = s/t = 0.15/0.1 m/s = 1.5 m/s。',
        answerText: 'B（1.5 m/s）',
        analysis: '频闪照相机每隔 0.1 s 曝光一次，图中 A、B 是相邻两个像，时间间隔 t = 0.1 s；AB 间距离 s = 15 cm = 0.15 m。平均速度 v = s/t = 0.15 m ÷ 0.1 s = 1.5 m/s，B 正确。若数成 2 个时间间隔会算成 0.75 m/s，误选 A。',
        steps: [
          '①明确 A、B 为相邻两个像，时间间隔 t = 0.1 s（不是 0.2 s）。',
          '②统一单位：s = 15 cm = 0.15 m。',
          '③由 v = s/t 得 v = 0.15 m ÷ 0.1 s = 1.5 m/s。',
          '④对照选项，选 B。'
        ],
        method: '频闪照片问题：时间间隔数 = 像的个数 − 1，总时间 = 间隔数 × 每次曝光时间间隔。求平均速度用 v = s/t；相邻间距越来越大表示加速运动，相等表示匀速运动。',
        formula: 'v = s/t，t = 间隔数 × 曝光时间间隔',
        diagramLabel: '频闪照片：相邻两像间隔 0.1 s，AB 长 15 cm',
        diagram: svg(`${BG}
          <line x1="80" y1="194" x2="580" y2="70" class="lc-axis" stroke-width="3"/>
          <g>
            <circle cx="150" cy="156" r="9" class="lc-blue"/>
            <circle cx="250" cy="138" r="9" class="lc-blue"/>
            <circle cx="380" cy="112" r="9" class="lc-blue"/>
            <circle cx="530" cy="78" r="9" class="lc-blue"/>
          </g>
          <text x="150" y="184" text-anchor="middle" font-size="12" class="lc-blue">A</text>
          <text x="250" y="166" text-anchor="middle" font-size="12" class="lc-blue">B</text>
          <line x1="150" y1="58" x2="250" y2="58" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <text x="200" y="46" text-anchor="middle" font-size="12" class="lc-amber">AB = 15 cm，t = 0.1 s</text>
          <text x="380" y="176" font-size="12" class="lc-muted">后段间距更大 → 加速</text>
          <text x="320" y="220" text-anchor="middle" font-size="13" class="lc-green">vAB = 0.15 m ÷ 0.1 s = 1.5 m/s</text>`)
      }
    },
    {
      key: 'p8-motion-topic-t2',
      label: '例 2 · s-t 与 v-t 图像',
      panel: {
        title: '例 2（s-t 与 v-t 图像综合）',
        quizTitle: '甲、乙两物体沿同一直线运动，其运动图像如图所示：甲为 s-t 图像中过原点的倾斜直线，乙为 v-t 图像中平行于时间轴的水平直线。已知图线显示甲 4 s 通过 8 m，乙速度恒为 2 m/s。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '甲做匀速直线运动，v甲 = 2 m/s；乙做匀速直线运动，v乙 = 2 m/s' },
          { key: 'B', text: '甲做加速运动，乙做匀速直线运动' },
          { key: 'C', text: '甲、乙的速度都随时间增大' },
          { key: 'D', text: '甲的速度为 0.5 m/s，乙的速度为 2 m/s' }
        ],
        answer: 'A',
        wrongTip: '先看坐标轴：甲的图线是 s-t 图，乙的图线是 v-t 图，不能把两图线形状直接比较。',
        rightTip: 's-t 倾斜直线→匀速，v甲 = 8/4 = 2 m/s；v-t 水平直线→匀速，v乙 = 2 m/s，A 正确。',
        answerText: 'A',
        analysis: '甲图是 s-t 图像，过原点的倾斜直线表示甲做匀速直线运动，速度 v甲 = s/t = 8 m ÷ 4 s = 2 m/s。乙图是 v-t 图像，平行于时间轴的水平直线表示速度不随时间变化，乙做匀速直线运动，速度 v乙 = 2 m/s。因此甲、乙都做匀速直线运动，速度均为 2 m/s，A 正确，B、C、D 错误。',
        steps: [
          '①看坐标轴：甲为 s-t 图像，乙为 v-t 图像。',
          '②甲：过原点倾斜直线 → 匀速直线运动，v甲 = 8 m ÷ 4 s = 2 m/s。',
          '③乙：v-t 水平直线 → 速度恒为 2 m/s，匀速直线运动。',
          '④比较：两者速度均为 2 m/s，选 A。'
        ],
        method: '图像辨识先看坐标轴！s-t 图像倾斜直线→匀速，水平直线→静止；v-t 图像水平直线→匀速，倾斜直线→变速。不同坐标轴的图像不能直接比较图线“陡缓”。',
        formula: 's-t：v = s/t；v-t：水平线 v 不变',
        diagramLabel: '甲 s-t 图像（倾斜直线）与乙 v-t 图像（水平直线）',
        diagram: svg(`${BG}
          <line x1="70" y1="184" x2="290" y2="184" class="lc-axis" stroke-width="2"/>
          <line x1="70" y1="184" x2="70" y2="44" class="lc-axis" stroke-width="2"/>
          <text x="250" y="212" font-size="11" class="lc-muted">t/s</text>
          <text x="52" y="50" font-size="11" class="lc-muted">s/m</text>
          <line x1="70" y1="184" x2="240" y2="64" class="lc-blue-s" stroke-width="3"/>
          <text x="214" y="58" font-size="12" class="lc-blue">甲（s-t）</text>
          <line x1="360" y1="184" x2="590" y2="184" class="lc-axis" stroke-width="2"/>
          <line x1="360" y1="184" x2="360" y2="44" class="lc-axis" stroke-width="2"/>
          <text x="560" y="212" font-size="11" class="lc-muted">t/s</text>
          <text x="340" y="50" font-size="11" class="lc-muted">v/(m/s)</text>
          <line x1="360" y1="110" x2="570" y2="110" class="lc-amber-s" stroke-width="3"/>
          <text x="496" y="100" font-size="12" class="lc-amber">乙（v-t）v = 2 m/s</text>
          <text x="320" y="228" text-anchor="middle" font-size="13" class="lc-green">甲、乙均做匀速直线运动，速度均为 2 m/s</text>`)
      }
    },
    {
      key: 'p8-motion-topic-t3',
      label: '例 3 · 回声与平均速度',
      panel: {
        title: '例 3（回声测距与平均速度）',
        quizTitle: '小明站在山谷中对着前方山崖大喊一声，经过 1.5 s 听到回声；声音在空气中传播速度为 340 m/s。随后小明沿直线走回家，前一半路程速度为 1 m/s，后一半路程速度为 1.5 m/s，全程 600 m。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '小明离山崖 510 m；回家全程平均速度为 1.25 m/s' },
          { key: 'B', text: '小明离山崖 255 m；回家全程平均速度为 1.2 m/s' },
          { key: 'C', text: '小明离山崖 255 m；回家全程平均速度为 1.25 m/s' },
          { key: 'D', text: '小明离山崖 510 m；回家全程平均速度为 1.2 m/s' }
        ],
        answer: 'B',
        wrongTip: '回声路程是人到山崖距离的 2 倍；两段等路程的平均速度不是速度的算术平均值。',
        rightTip: 's = vt/2 = 340×1.5/2 = 255 m；回家 v = 600 ÷ (300/1 + 300/1.5) = 600/500 = 1.2 m/s。',
        answerText: 'B（255 m；1.2 m/s）',
        analysis: '回声测距：声音从人传到山崖再返回，总路程为 2s，2s = vt = 340 m/s × 1.5 s = 510 m，所以人到山崖距离 s = 255 m。回家全程 600 m，前一半 300 m 用时 t₁ = 300 m ÷ 1 m/s = 300 s，后一半 300 m 用时 t₂ = 300 m ÷ 1.5 m/s = 200 s，总时间 t = 500 s，全程平均速度 v = 600 m ÷ 500 s = 1.2 m/s。故 B 正确。',
        steps: [
          '①回声：2s = vt = 340 × 1.5 = 510 m，s = 255 m。',
          '②前半程时间 t₁ = 300 ÷ 1 = 300 s。',
          '③后半程时间 t₂ = 300 ÷ 1.5 = 200 s。',
          '④全程平均速度 v = 600 ÷ (300 + 200) = 1.2 m/s，选 B。'
        ],
        method: '回声测距：s = vt/2，注意“往返”；两段等路程平均速度 v = 2v₁v₂/(v₁ + v₂)（可由总路程/总时间推导，不要死记）。综合题要逐问列式，统一单位。',
        formula: '回声：s = vt/2；平均速度：v = s总/t总',
        diagramLabel: '回声测距往返路程 2s；回家两段等路程',
        diagram: svg(`${BG}
          <line x1="60" y1="180" x2="570" y2="180" class="lc-axis" stroke-width="3"/>
          <circle cx="140" cy="162" r="12" class="lc-blue"/>
          <text x="140" y="204" text-anchor="middle" font-size="12" class="lc-blue">小明</text>
          <path d="M520,190 L540,70 L580,190 Z" class="lc-green" opacity="0.7"/>
          <text x="545" y="204" text-anchor="middle" font-size="12" class="lc-green">山崖</text>
          <line x1="165" y1="126" x2="515" y2="126" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="515" y1="106" x2="165" y2="106" class="lc-red-s lc-arrow" marker-end="url(#p8-red)"/>
          <text x="340" y="90" text-anchor="middle" font-size="12" class="lc-amber">去程 s</text>
          <text x="340" y="148" text-anchor="middle" font-size="12" class="lc-red">回程 s</text>
          <text x="340" y="226" text-anchor="middle" font-size="13" class="lc-text">2s = 340×1.5 = 510 m → s = 255 m；回家 v = 1.2 m/s</text>`)
      }
    },
    {
      key: 'p8-motion-topic-t4',
      label: '例 4 · 实验误差与改进',
      panel: {
        title: '例 4（实验误差与改进）',
        quizTitle: '在“测量小车的平均速度”实验中，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '斜面坡度较小，目的是延长小车运动时间，便于准确计时' },
          { key: 'B', text: '小车每次都要从斜面顶端由静止释放' },
          { key: 'C', text: '若小车撞击金属片后才停止计时，测得的平均速度偏大' },
          { key: 'D', text: '多次测量求平均值可以减小误差' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '停止计时偏晚 → 时间偏大 → 速度偏小；坡度小是为了计时准确，不是让小车更快。',
        rightTip: 'A、B 操作正确；停表偏晚使 t 偏大，v 偏小，C 错；多次测量求平均值可减小误差，D 对。',
        answerText: 'ABD',
        analysis: '斜面坡度较小，小车下滑较慢，运动时间较长，便于准确测量时间、减小误差，A 正确；每次实验让小车从同一位置由静止释放，保证起点相同，B 正确；若撞击金属片后才停止计时，记录时间 t 偏大，路程 s 准确，由 v = s/t 知测得平均速度偏小，C 错误；多次测量求平均值是减小误差的常用方法，D 正确。',
        steps: [
          '①坡度小→运动慢→计时准，A 正确。',
          '②同一位置由静止释放，控制变量，B 正确。',
          '③停表偏晚→t 偏大→v 偏小，C 错误。',
          '④多次测量求平均值减小误差，D 正确；答案 ABD。'
        ],
        method: '实验探究题答题模板：器材作用（斜面坡度小、金属片定位）＋操作要点（同位置由静止释放、同时开始计时）＋原理公式（v = s/t）＋误差分析（先判 s、t 偏大偏小，再判 v）＋改进方法（多次测量、光电门等）。',
        diagramLabel: '测平均速度实验改进与误差方向',
        diagram: svg(`${BG}
          <rect x="70" y="44" width="500" height="44" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="320" y="72" text-anchor="middle" font-size="13" class="lc-blue">原理：v = s/t　器材：斜面、小车、刻度尺、停表、金属片</text>
          <rect x="70" y="106" width="230" height="84" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="185" y="132" text-anchor="middle" font-size="12" class="lc-green">操作要点</text>
          <text x="185" y="154" text-anchor="middle" font-size="11" class="lc-text">坡度小、同位置静止释放</text>
          <text x="185" y="174" text-anchor="middle" font-size="11" class="lc-text">金属片定位终点</text>
          <rect x="330" y="106" width="240" height="84" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="450" y="132" text-anchor="middle" font-size="12" class="lc-amber">误差分析</text>
          <text x="450" y="154" text-anchor="middle" font-size="11" class="lc-text">停表偏晚 → t 偏大 → v 偏小</text>
          <text x="450" y="174" text-anchor="middle" font-size="11" class="lc-text">多次测量求平均值减小误差</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-muted">结论：v下半程 &gt; v全程 &gt; v上半程，小车做加速直线运动</text>`)
      }
    }
  ]
}
