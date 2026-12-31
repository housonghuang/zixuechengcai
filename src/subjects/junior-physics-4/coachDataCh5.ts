import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh5: Record<string, CoachTab[]> = {
  'p8-work': [
    {
      key: 'p8-work-t1',
      label: '例 1 · 不做功的三种情况',
      panel: {
        title: '例 1（判断力是否做功）',
        quizTitle: '下列情景中，人对物体没有做功的是（　　）',
        options: [
          { key: 'A', text: '用力将杠铃举过头顶' },
          { key: 'B', text: '推着小车在水平路面上前进' },
          { key: 'C', text: '提着水桶在水平路面上匀速行走' },
          { key: 'D', text: '将掉在地上的课本捡起' }
        ],
        answer: 'C',
        wrongTip: '提水桶时拉力竖直向上，水桶水平移动，力与距离垂直，拉力不做功。',
        rightTip: 'A、B、D 都满足力与在力的方向上通过的距离；C 中力与距离垂直，不做功，选 C。',
        answerText: 'C',
        analysis: '做功必须同时满足两个必要因素：作用在物体上的力、物体在这个力的方向上通过的距离。A 中向上举杠铃，杠铃在力的方向上移动了距离，人对杠铃做功；B 中推小车前进，推力方向上有距离，推力做功；C 中提水桶的拉力竖直向上，而水桶沿水平方向移动，在竖直方向上没有移动距离，力与距离垂直，拉力不做功；D 中课本在人的向上托力（或提力）作用下向上移动距离，人对课本做功。故选 C。',
        steps: [
          '①找力：确定人是否对物体施加了力。',
          '②看方向：看物体移动方向与力的方向是否一致。',
          '③C 中拉力竖直向上、水桶水平移动，力与距离垂直，不做功。',
          '④故选 C。'
        ],
        method: '判断做功三看：一看有没有力；二看物体有没有移动距离；三看距离是否在力的方向上。三种不做功情况：有力无距离、有距离无力、力与距离垂直。',
        formula: 'W = Fs（F 与 s 同方向）',
        diagramLabel: '三种不做功的典型情况',
        diagram: svg(`${BG}
          <rect x="24" y="30" width="184" height="152" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="116" y="54" text-anchor="middle" font-size="13" class="lc-blue">有力无距离</text>
          <line x1="48" y1="148" x2="184" y2="148" class="lc-axis" stroke-width="3"/>
          <rect x="84" y="102" width="62" height="46" rx="8" class="lc-blue" opacity="0.75"/>
          <line x1="64" y1="126" x2="82" y2="126" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="116" y="174" text-anchor="middle" font-size="11" class="lc-muted">推而未动、举着静止</text>
          <rect x="228" y="30" width="184" height="152" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="320" y="54" text-anchor="middle" font-size="13" class="lc-green">有距离无力</text>
          <line x1="252" y1="148" x2="388" y2="148" class="lc-axis" stroke-width="3"/>
          <circle cx="300" cy="132" r="15" class="lc-green" opacity="0.8"/>
          <line x1="322" y1="132" x2="382" y2="132" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="320" y="174" text-anchor="middle" font-size="11" class="lc-muted">足球离脚后惯性滚动</text>
          <rect x="432" y="30" width="184" height="152" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="524" y="54" text-anchor="middle" font-size="13" class="lc-amber">力与距离垂直</text>
          <rect x="498" y="96" width="42" height="38" rx="5" class="lc-amber" opacity="0.75"/>
          <line x1="519" y1="96" x2="519" y2="62" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="546" y="76" font-size="11" class="lc-red">F 竖直向上</text>
          <line x1="490" y1="156" x2="588" y2="156" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="524" y="174" text-anchor="middle" font-size="11" class="lc-muted">提水桶水平走</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lc-text">有力无距离、有距离无力、力与距离垂直——三种情况都不做功</text>`)
      }
    },
    {
      key: 'p8-work-t2',
      label: '例 2 · 做功的两个必要因素',
      panel: {
        title: '例 2（做功的两个必要因素）',
        quizTitle: '关于做功的两个必要因素和三种不做功的情况，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '作用在物体上的力是做功的必要因素之一' },
          { key: 'B', text: '物体移动的距离越长，做的功一定越多' },
          { key: 'C', text: '踢出去的足球在草地上滚动的过程中，脚对足球做了功' },
          { key: 'D', text: '有力作用在物体上且物体沿力的方向移动了距离，这个力才做了功' }
        ],
        answer: 'AD',
        multiple: true,
        wrongTip: '做功多少由力和沿力方向的距离共同决定；足球离脚后靠惯性运动，脚不再施力。',
        rightTip: 'A、D 正确；B 缺少力的大小，C 中有距离无力，脚不做功，选 AD。',
        answerText: 'AD',
        analysis: '做功的两个必要因素是作用在物体上的力和物体在这个力的方向上通过的距离，A 正确；由 W = Fs 可知，物体移动的距离长，但力的大小未知，做的功不一定多，B 错误；踢出去的足球在草地上滚动时已经离开脚，脚不再对足球施力，足球靠惯性运动，属于有距离无力，脚对足球不做功，C 错误；有力作用在物体上且物体沿力的方向移动了距离，这个力才做了功，D 正确。故选 AD。',
        steps: [
          '①做功的两个必要因素：力、沿力方向的距离，A、D 正确。',
          '②B 中只知距离不知力，不能确定做功多少，B 错误。',
          '③C 中足球离脚后靠惯性，脚不再施力，有距离无力不做功，C 错误。',
          '④故选 AD。'
        ],
        method: '做功判断口诀：力与距离要“同在、同向、同时”。计算功时 W = Fs 中 F 与 s 必须对应同一个力、同一段过程；遇到“惯性滚动”“水平提物”“推而未动”直接判断不做功。',
        formula: 'W = Fs；1 J = 1 N·m',
        diagramLabel: '做功的两个必要因素与不做功情况',
        diagram: svg(`${BG}
          <rect x="40" y="42" width="220" height="72" rx="12" class="lc-blue" opacity="0.18"/>
          <text x="150" y="70" text-anchor="middle" font-size="14" class="lc-blue">① 作用在物体上的力 F</text>
          <text x="150" y="96" text-anchor="middle" font-size="11" class="lc-muted">有力无距离不做功</text>
          <text x="290" y="86" text-anchor="middle" font-size="22" class="lc-amber">×</text>
          <rect x="320" y="42" width="280" height="72" rx="12" class="lc-green" opacity="0.18"/>
          <text x="460" y="70" text-anchor="middle" font-size="14" class="lc-green">② 沿力的方向通过的距离 s</text>
          <text x="460" y="96" text-anchor="middle" font-size="11" class="lc-muted">有距离无力不做功</text>
          <text x="320" y="152" text-anchor="middle" font-size="16" class="lc-amber">W = Fs（力与距离同方向）</text>
          <text x="320" y="182" text-anchor="middle" font-size="12" class="lc-text">力与距离垂直时，在力的方向上没有移动距离，不做功</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lc-red">推而未动、举着静止、惯性滚动、提水桶水平走都不做功</text>`)
      }
    },
    {
      key: 'p8-work-t3',
      label: '例 3 · 功的计算与克服摩擦做功',
      panel: {
        title: '例 3（水平拉力、重力与摩擦力做功）',
        quizTitle: '用 50 N 的水平拉力拉着重 200 N 的物体在水平地面上匀速前进 4 m，拉力做的功、重力做的功、物体克服摩擦力做的功分别为（　　）',
        options: [
          { key: 'A', text: '200 J，0 J，200 J' },
          { key: 'B', text: '200 J，800 J，0 J' },
          { key: 'C', text: '800 J，0 J，200 J' },
          { key: 'D', text: '200 J，0 J，100 J' }
        ],
        answer: 'A',
        wrongTip: '水平移动时重力不做功；匀速时摩擦力等于拉力，克服摩擦力做功 W = fs。',
        rightTip: '拉力做功 50×4 = 200 J；重力不做功为 0 J；匀速 f = 50 N，克服摩擦做功 50×4 = 200 J，选 A。',
        answerText: 'A（200 J，0 J，200 J）',
        analysis: '物体沿水平方向前进 4 m，在拉力方向上通过的距离 s = 4 m，拉力做功 W拉 = Fs = 50 N × 4 m = 200 J；物体在水平方向移动，在竖直方向没有移动距离，重力不做功，做功为 0 J；物体匀速直线运动，水平方向上拉力与摩擦力是一对平衡力，f = F = 50 N，克服摩擦力做功 Wf = fs = 50 N × 4 m = 200 J。故选 A。',
        steps: [
          '①判断各力是否做功：拉力水平且沿水平移动，做功；重力竖直，不做功。',
          '②拉力做功 W拉 = Fs = 50 N × 4 m = 200 J。',
          '③匀速直线运动，f = F = 50 N，克服摩擦力做功 Wf = fs = 50 N × 4 m = 200 J。',
          '④重力做功为 0 J，故选 A。'
        ],
        method: '水平匀速拉物体：拉力做功 W = Fs；重力不做功 W = 0；由二力平衡得摩擦力 f = F，克服摩擦力做功 Wf = fs（与拉力做功相等）。若加速或减速，摩擦力不等于拉力，不能直接由拉力求摩擦力。',
        formula: 'W拉 = Fs；Wf = fs；匀速时 f = F',
        diagramLabel: '水平匀速拉物体时各力做功',
        diagram: svg(`${BG}
          <line x1="30" y1="162" x2="420" y2="162" class="lc-axis" stroke-width="3"/>
          <rect x="150" y="106" width="112" height="56" rx="8" class="lc-blue" opacity="0.8"/>
          <text x="206" y="140" text-anchor="middle" font-size="12" fill="#0b1220">物体</text>
          <line x1="262" y1="130" x2="376" y2="130" class="lc-amber-s lc-arrow" stroke-width="4" marker-end="url(#p8b-amber)"/>
          <text x="356" y="116" font-size="12" class="lc-amber">F = 50 N</text>
          <line x1="150" y1="188" x2="310" y2="188" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="230" y="208" text-anchor="middle" font-size="12" class="lc-green">s = 4 m</text>
          <rect x="430" y="34" width="184" height="160" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="522" y="60" text-anchor="middle" font-size="12" class="lc-blue">W拉 = Fs = 50×4 = 200 J</text>
          <text x="522" y="90" text-anchor="middle" font-size="12" class="lc-muted">重力竖直向下，水平移动</text>
          <text x="522" y="114" text-anchor="middle" font-size="12" class="lc-red">W重 = 0 J</text>
          <text x="522" y="144" text-anchor="middle" font-size="12" class="lc-green">匀速：f = F = 50 N</text>
          <text x="522" y="170" text-anchor="middle" font-size="12" class="lc-amber">Wf = fs = 200 J</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-text">重力不做功，拉力做功等于克服摩擦力做功</text>
          <text x="60" y="140" font-size="11" class="lc-muted">G = 200 N ↓（不做功）</text>`)
      }
    }
  ],
  'p8-power': [
    {
      key: 'p8-power-t1',
      label: '例 1 · 功率的基本计算',
      panel: {
        title: '例 1（功率的计算）',
        quizTitle: '用 20 s 将 50 kg 的沙子匀速搬到 5 m 高的楼上（g 取 10 N/kg），搬运沙子的功率为（　　）',
        options: [
          { key: 'A', text: '125 W' },
          { key: 'B', text: '250 W' },
          { key: 'C', text: '1250 W' },
          { key: 'D', text: '2500 W' }
        ],
        answer: 'A',
        wrongTip: '先由 G = mg 求重力，再由 W = Gh 求功，最后用 P = W/t，不要漏掉时间或把功当成功率。',
        rightTip: 'G = 500 N，W = Gh = 2500 J，P = W/t = 125 W，选 A。',
        answerText: 'A（125 W）',
        analysis: '沙子受到的重力 G = mg = 50 kg × 10 N/kg = 500 N；匀速搬到 5 m 高的楼上，克服重力做功 W = Gh = 500 N × 5 m = 2500 J；搬运沙子的功率 P = W/t = 2500 J ÷ 20 s = 125 W。B 是功的数值除以错误时间；C、D 数量级错误。故选 A。',
        steps: [
          '①求重力：G = mg = 50 kg × 10 N/kg = 500 N。',
          '②求功：W = Gh = 500 N × 5 m = 2500 J。',
          '③求功率：P = W/t = 2500 J ÷ 20 s = 125 W。',
          '④故选 A。'
        ],
        method: '功率计算三步：先明确哪个力做功、求功 W = Fs（或 W = Gh）；再确定做功时间 t；最后用 P = W/t。注意单位统一：m 用 kg、h 用 m、t 用 s、P 用 W。',
        formula: 'G = mg；W = Gh；P = W/t',
        diagramLabel: '把沙子搬到楼上的功和功率',
        diagram: svg(`${BG}
          <line x1="60" y1="180" x2="330" y2="180" class="lc-axis" stroke-width="3"/>
          <rect x="90" y="78" width="150" height="26" rx="4" class="lc-panel" stroke-width="2"/>
          <rect x="90" y="104" width="150" height="26" rx="4" class="lc-panel" stroke-width="2"/>
          <rect x="90" y="130" width="150" height="26" rx="4" class="lc-panel" stroke-width="2"/>
          <line x1="70" y1="180" x2="70" y2="78" class="lc-blue-s lc-arrow" stroke-width="3" marker-end="url(#p8b-blue)"/>
          <text x="44" y="132" font-size="12" class="lc-blue">h = 5 m</text>
          <rect x="250" y="120" width="46" height="38" rx="6" class="lc-amber" opacity="0.85"/>
          <line x1="273" y1="120" x2="273" y2="80" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="292" y="96" font-size="11" class="lc-green">匀速提升</text>
          <rect x="370" y="40" width="234" height="146" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="487" y="68" text-anchor="middle" font-size="13" class="lc-blue">G = mg = 50×10 = 500 N</text>
          <text x="487" y="98" text-anchor="middle" font-size="13" class="lc-amber">W = Gh = 500×5 = 2500 J</text>
          <text x="487" y="128" text-anchor="middle" font-size="13" class="lc-green">P = W/t = 2500÷20</text>
          <text x="487" y="156" text-anchor="middle" font-size="14" class="lc-green">= 125 W</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">功率表示做功快慢：P = W/t，1 W = 1 J/s</text>`)
      }
    },
    {
      key: 'p8-power-t2',
      label: '例 2 · 功率与 P = Fv',
      panel: {
        title: '例 2（功率、功与 P = Fv）',
        quizTitle: '关于功率、功和 P = Fv，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '功率越大，做功越快' },
          { key: 'B', text: '做功相同，所用时间越短，功率越大' },
          { key: 'C', text: '由 P = Fv 可知，汽车功率一定时，牵引力与速度成反比' },
          { key: 'D', text: '功率大的机器做的功一定多' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '功率只表示做功快慢；做功多少由功率和时间共同决定，功率大做功不一定多。',
        rightTip: 'A、B、C 正确；D 忽略了时间，错误，选 ABC。',
        answerText: 'ABC',
        analysis: '功率是表示做功快慢的物理量，功率越大，做功越快，A 正确；由 P = W/t 可知，做功相同时，所用时间越短，功率越大，B 正确；由 P = Fv 得 F = P/v，功率一定时，牵引力与速度成反比，C 正确；功率大的机器做功快，但做功多少还要看时间，由 W = Pt 可知，功率大做的功不一定多，D 错误。故选 ABC。',
        steps: [
          '①功率的物理意义：表示做功快慢，A 正确。',
          '②P = W/t：W 相同时 t 越小 P 越大，B 正确。',
          '③P = Fv 得 F = P/v，P 一定时 F 与 v 成反比，C 正确。',
          '④做功多少还要看时间，D 错误，选 ABC。'
        ],
        method: '功率与功辨析：功率是“快慢”，功是“多少”，二者由 W = Pt 联系。P = Fv 使用条件：物体沿力的方向做匀速直线运动，v 用 m/s；变形 F = P/v 常用于汽车功率一定时“减速增力”。',
        formula: 'P = W/t = Fv；F = P/v',
        diagramLabel: '功率一定时牵引力与速度成反比',
        diagram: svg(`${BG}
          <line x1="70" y1="184" x2="340" y2="184" class="lc-axis" stroke-width="2"/>
          <line x1="70" y1="184" x2="70" y2="40" class="lc-axis" stroke-width="2"/>
          <text x="320" y="208" font-size="12" class="lc-muted">v/(m·s⁻¹)</text>
          <text x="34" y="46" font-size="12" class="lc-muted">F/N</text>
          <path d="M96,64 C130,140 190,162 320,170" fill="none" class="lc-amber-s" stroke-width="3"/>
          <line x1="130" y1="184" x2="130" y2="112" class="lc-blue-s" stroke-dasharray="5 4"/>
          <circle cx="130" cy="112" r="5" class="lc-blue"/>
          <text x="146" y="104" font-size="11" class="lc-blue">v 小 F 大</text>
          <line x1="250" y1="184" x2="250" y2="165" class="lc-green-s" stroke-dasharray="5 4"/>
          <circle cx="250" cy="165" r="5" class="lc-green"/>
          <text x="262" y="158" font-size="11" class="lc-green">v 大 F 小</text>
          <rect x="390" y="46" width="220" height="122" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="500" y="78" text-anchor="middle" font-size="14" class="lc-blue">P = Fv（匀速直线运动）</text>
          <text x="500" y="108" text-anchor="middle" font-size="13" class="lc-amber">P 一定时：F = P/v</text>
          <text x="500" y="136" text-anchor="middle" font-size="12" class="lc-green">上坡需增大 F → 减速</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-text">P 一定时，牵引力 F 与速度 v 成反比</text>`)
      }
    },
    {
      key: 'p8-power-t3',
      label: '例 3 · P = Fv 与单位换算',
      panel: {
        title: '例 3（汽车牵引力与速度）',
        quizTitle: '一辆重型卡车匀速行驶时发动机的功率为 200 kW，速度为 72 km/h；若卡车保持功率不变将速度降为 36 km/h，则前后两次牵引力分别为（　　）',
        options: [
          { key: 'A', text: '10000 N，20000 N' },
          { key: 'B', text: '20000 N，10000 N' },
          { key: 'C', text: '10000 N，10000 N' },
          { key: 'D', text: '4000 N，8000 N' }
        ],
        answer: 'A',
        wrongTip: '先把 72 km/h 换算成 20 m/s、36 km/h 换算成 10 m/s，再把 200 kW 换算成 2×10⁵ W。',
        rightTip: 'F₁ = 2×10⁵÷20 = 10000 N，F₂ = 2×10⁵÷10 = 20000 N，选 A。',
        answerText: 'A（10000 N，20000 N）',
        analysis: '速度 v₁ = 72 km/h = 20 m/s，功率 P = 200 kW = 2×10⁵ W，由 P = Fv 得牵引力 F₁ = P/v₁ = 2×10⁵ W ÷ 20 m/s = 10000 N；速度降为 v₂ = 36 km/h = 10 m/s，功率不变，牵引力 F₂ = P/v₂ = 2×10⁵ W ÷ 10 m/s = 20000 N。功率一定时，速度减小一半，牵引力增大一倍。故选 A。',
        steps: [
          '①单位换算：200 kW = 2×10⁵ W；72 km/h = 20 m/s；36 km/h = 10 m/s。',
          '②由 P = Fv 得 F₁ = P/v₁ = 2×10⁵ W ÷ 20 m/s = 10000 N。',
          '③功率不变，F₂ = P/v₂ = 2×10⁵ W ÷ 10 m/s = 20000 N。',
          '④故选 A。'
        ],
        method: '汽车功率问题：先统一单位（kW→W，km/h÷3.6→m/s），再用 P = Fv 或 F = P/v。功率一定时，速度变为原来的 1/2，牵引力变为原来的 2 倍；匀速行驶时阻力等于牵引力。',
        formula: 'P = Fv；1 m/s = 3.6 km/h；1 kW = 10³ W',
        diagramLabel: '卡车降速后牵引力增大',
        diagram: svg(`${BG}
          <line x1="40" y1="164" x2="600" y2="164" class="lc-axis" stroke-width="3"/>
          <rect x="110" y="112" width="130" height="44" rx="8" class="lc-blue" opacity="0.8"/>
          <rect x="240" y="124" width="46" height="32" rx="6" class="lc-blue" opacity="0.65"/>
          <circle cx="150" cy="164" r="12" class="lc-grid" stroke-width="4"/>
          <circle cx="246" cy="164" r="12" class="lc-grid" stroke-width="4"/>
          <line x1="286" y1="140" x2="374" y2="140" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="188" y="98" text-anchor="middle" font-size="12" class="lc-blue">v₁ = 20 m/s</text>
          <text x="334" y="120" font-size="12" class="lc-amber">F₁ = 10000 N</text>
          <text x="188" y="188" text-anchor="middle" font-size="11" class="lc-muted">P = 200 kW</text>
          <rect x="420" y="56" width="190" height="112" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="515" y="84" text-anchor="middle" font-size="12" class="lc-green">降速：v₂ = 10 m/s</text>
          <text x="515" y="110" text-anchor="middle" font-size="12" class="lc-green">功率 P 不变</text>
          <text x="515" y="138" text-anchor="middle" font-size="12" class="lc-amber">F₂ = P/v₂ = 20000 N</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">功率一定时，速度减半，牵引力增大一倍</text>`)
      }
    }
  ],
  'p8-energy': [
    {
      key: 'p8-energy-t1',
      label: '例 1 · 探究动能的影响因素',
      panel: {
        title: '例 1（探究动能大小与速度的关系）',
        quizTitle: '在“探究物体的动能大小与哪些因素有关”的实验中，让同一小球从斜面的不同高度由静止滚下，撞击水平面上的木块。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '实验研究的是动能大小与质量的关系' },
          { key: 'B', text: '小球从越高处滚下，到达水平面时速度越大，木块被推得越远' },
          { key: 'C', text: '木块被推动的距离越远，说明小球动能越小' },
          { key: 'D', text: '实验中不需要控制小球的质量相同' }
        ],
        answer: 'B',
        wrongTip: '同一小球控制质量相同，不同高度使到达水平面的速度不同；木块被推得越远说明小球动能越大。',
        rightTip: '同一小球从越高处滚下速度越大，木块被推得越远，动能越大，选 B。',
        answerText: 'B',
        analysis: '实验中用同一小球，控制小球质量相同，让小球从不同高度由静止滚下，到达水平面时速度不同，研究的是动能大小与速度的关系，A 错误、D 错误；小球从越高处滚下，到达水平面时速度越大，撞击木块时木块被推得越远，说明小球动能越大，B 正确；木块被推动的距离越远，说明小球对木块做的功越多，小球动能越大，C 错误。故选 B。',
        steps: [
          '①实验方法：转换法（木块移动距离反映动能大小）和控制变量法。',
          '②同一小球质量一定，从不同高度滚下，到达水平面速度不同。',
          '③高度越高，到达水平面速度越大，木块被推得越远，说明动能越大。',
          '④故选 B。'
        ],
        method: '探究动能影响因素：控制质量不变时，改变小球在斜面上的释放高度来改变到达水平面的速度；控制速度不变时，让质量不同的小球从同一高度由静止释放。转换法看木块被推动的距离，距离越远动能越大。',
        formula: '控制变量法 + 转换法：木块移动距离 s 反映动能大小',
        diagramLabel: '小球从斜面滚下撞击木块',
        diagram: svg(`${BG}
          <path d="M60,180 L60,60 L250,180 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <line x1="60" y1="180" x2="600" y2="180" class="lc-axis" stroke-width="3"/>
          <circle cx="60" cy="58" r="12" class="lc-blue" opacity="0.85"/>
          <circle cx="60" cy="58" r="12" fill="none" class="lc-blue-s" stroke-dasharray="4 3"/>
          <text x="106" y="66" font-size="12" class="lc-blue">同一小球</text>
          <text x="106" y="84" font-size="11" class="lc-muted">不同高度 → 速度不同</text>
          <line x1="60" y1="58" x2="150" y2="138" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <rect x="330" y="146" width="44" height="34" rx="5" class="lc-amber" opacity="0.85"/>
          <text x="352" y="168" text-anchor="middle" font-size="11" fill="#0b1220">木块</text>
          <line x1="330" y1="156" x2="520" y2="156" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="500" y="140" font-size="12" class="lc-green">木块被推动的距离越远，动能越大</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">质量一定时，速度越大，动能越大（转换法）</text>`)
      }
    },
    {
      key: 'p8-energy-t2',
      label: '例 2 · 动能、重力势能与弹性势能',
      panel: {
        title: '例 2（动能和势能的概念与影响因素）',
        quizTitle: '关于动能、重力势能和弹性势能，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '一切运动的物体都具有动能' },
          { key: 'B', text: '物体由于被举高而具有的能叫重力势能，其大小与质量和高度有关' },
          { key: 'C', text: '弹性势能的大小与物体发生弹性形变的程度有关' },
          { key: 'D', text: '只有运动的物体才具有机械能' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '静止在高处的物体具有重力势能，也具有机械能；弹性势能必须是弹性形变。',
        rightTip: 'A、B、C 正确；静止在高处的物体也有机械能，D 错误，选 ABC。',
        answerText: 'ABC',
        analysis: '一切运动的物体都具有动能，静止的物体动能为零，A 正确；物体由于被举高而具有的能叫重力势能，其大小与质量和高度有关，B 正确；弹性势能是物体由于发生弹性形变而具有的能，其大小与弹性形变程度等有关，C 正确；机械能包括动能和势能，静止在高处的物体具有重力势能，也具有机械能，所以不是只有运动的物体才具有机械能，D 错误。故选 ABC。',
        steps: [
          '①动能：物体由于运动而具有，一切运动的物体都有动能，A 正确。',
          '②重力势能：物体由于被举高而具有，与质量、高度有关，B 正确。',
          '③弹性势能：物体由于发生弹性形变而具有，与形变程度有关，C 正确。',
          '④静止在高处的物体有重力势能，也有机械能，D 错误，选 ABC。'
        ],
        method: '三种能量对比：动能看“运动”（质量、速度）；重力势能看“被举高”（质量、高度）；弹性势能看“弹性形变”（形变程度）。机械能 = 动能 + 势能，静止物体也可能具有重力势能或弹性势能。',
        formula: '机械能 = 动能 + 重力势能 + 弹性势能',
        diagramLabel: '动能、重力势能、弹性势能',
        diagram: svg(`${BG}
          <rect x="24" y="34" width="184" height="154" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="116" y="58" text-anchor="middle" font-size="13" class="lc-blue">动能</text>
          <line x1="48" y1="146" x2="184" y2="146" class="lc-axis" stroke-width="3"/>
          <circle cx="96" cy="126" r="16" class="lc-blue" opacity="0.85"/>
          <line x1="122" y1="126" x2="176" y2="126" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <text x="116" y="172" text-anchor="middle" font-size="11" class="lc-muted">运动 → 与质量、速度有关</text>
          <rect x="228" y="34" width="184" height="154" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="320" y="58" text-anchor="middle" font-size="13" class="lc-green">重力势能</text>
          <line x1="252" y1="146" x2="388" y2="146" class="lc-axis" stroke-width="3"/>
          <circle cx="320" cy="92" r="15" class="lc-green" opacity="0.85"/>
          <line x1="320" y1="108" x2="320" y2="140" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <text x="320" y="172" text-anchor="middle" font-size="11" class="lc-muted">被举高 → 与质量、高度有关</text>
          <rect x="432" y="34" width="184" height="154" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="524" y="58" text-anchor="middle" font-size="13" class="lc-amber">弹性势能</text>
          <path d="M480,128 L492,112 L504,144 L516,112 L528,144 L540,112 L552,128 L568,128" fill="none" class="lc-amber-s" stroke-width="3"/>
          <line x1="460" y1="128" x2="478" y2="128" class="lc-axis" stroke-width="3"/>
          <text x="524" y="172" text-anchor="middle" font-size="11" class="lc-muted">弹性形变 → 与形变程度有关</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">动能、重力势能、弹性势能统称为机械能</text>`)
      }
    },
    {
      key: 'p8-energy-t3',
      label: '例 3 · 探究重力势能的影响因素',
      panel: {
        title: '例 3（重力势能实验与转换法）',
        quizTitle: '在“探究重力势能大小与哪些因素有关”的实验中，让重物从高处自由下落撞击沙中的木桩。下列分析正确的是（　　）',
        options: [
          { key: 'A', text: '通过木桩陷入沙中的深度反映重力势能大小，运用了转换法' },
          { key: 'B', text: '让同一重物从不同高度下落，是探究重力势能与质量的关系' },
          { key: 'C', text: '重物质量越大，木桩陷入沙中一定越浅' },
          { key: 'D', text: '实验中不需要控制重物的高度相同' }
        ],
        answer: 'A',
        wrongTip: '木桩陷入沙中的深度反映重力势能大小（转换法）；同一重物从不同高度下落研究的是高度的影响。',
        rightTip: 'A 正确；B 研究的是高度的影响；C 质量大重力势能大，陷入更深；D 探究质量影响时需控制高度相同。',
        answerText: 'A',
        analysis: '重力势能的大小不易直接测量，实验中通过木桩陷入沙中的深度来反映重物重力势能的大小，木桩陷入越深，说明重物能够做的功越多，重力势能越大，这种方法叫转换法，A 正确；让同一重物从不同高度下落，控制了质量相同、改变了高度，研究的是重力势能与高度的关系，B 错误；同一高度下，重物质量越大，重力势能越大，木桩陷入沙中应越深，C 错误；探究重力势能与质量的关系时，必须控制重物下落的高度相同，D 错误。故选 A。',
        steps: [
          '①实验方法：转换法，用木桩陷入沙中的深度反映重力势能大小。',
          '②探究与高度关系：同一重物，改变下落高度。',
          '③探究与质量关系：不同质量重物，从同一高度下落。',
          '④质量一定时高度越高重力势能越大；高度一定时质量越大重力势能越大，选 A。'
        ],
        method: '重力势能探究实验：转换法看木桩陷入沙中的深度；控制变量法——研究高度影响时控制质量相同，研究质量影响时控制高度相同。结论表述要带条件：“质量一定时，高度越高，重力势能越大”。',
        formula: '控制变量法 + 转换法：木桩陷入深度反映重力势能大小',
        diagramLabel: '重物下落撞击沙中木桩',
        diagram: svg(`${BG}
          <line x1="44" y1="162" x2="360" y2="162" class="lc-axis" stroke-width="3"/>
          <rect x="70" y="162" width="260" height="46" rx="6" class="lc-amber" opacity="0.35"/>
          <text x="200" y="200" text-anchor="middle" font-size="11" class="lc-muted">沙 子</text>
          <rect x="176" y="140" width="18" height="66" rx="3" class="lc-amber" opacity="0.9"/>
          <text x="218" y="186" font-size="11" class="lc-amber">木桩陷入沙中的深度</text>
          <circle cx="185" cy="44" r="16" class="lc-blue" opacity="0.85"/>
          <text x="206" y="48" font-size="12" class="lc-blue">同一重物，从越高处下落</text>
          <line x1="185" y1="62" x2="185" y2="132" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <line x1="120" y1="44" x2="160" y2="44" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8b-green)"/>
          <text x="320" y="86" text-anchor="middle" font-size="12" class="lc-green">转换法</text>
          <text x="320" y="110" text-anchor="middle" font-size="11" class="lc-muted">深度越深 → 重力势能越大</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-text">质量一定时，高度越高，重力势能越大</text>`)
      }
    }
  ],
  'p8-energy-conversion': [
    {
      key: 'p8-energy-conversion-t1',
      label: '例 1 · 动能与重力势能的转化',
      panel: {
        title: '例 1（滚摆的能量转化）',
        quizTitle: '滚摆从最高点向下运动到最低点的过程中（不计摩擦和空气阻力），下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '动能减小，重力势能增大' },
          { key: 'B', text: '动能增大，重力势能减小，机械能守恒' },
          { key: 'C', text: '动能不变，重力势能减小' },
          { key: 'D', text: '重力势能全部转化为弹性势能' }
        ],
        answer: 'B',
        wrongTip: '滚摆下降时高度减小、速度增大，重力势能转化为动能；不计阻力时机械能守恒。',
        rightTip: '下降过程动能增大、重力势能减小，机械能守恒，选 B。',
        answerText: 'B',
        analysis: '滚摆从最高点向下运动到最低点的过程中，高度减小、速度增大，重力势能减小，动能增大，重力势能转化为动能；不计摩擦和空气阻力时，只有动能和势能相互转化，机械能总量保持不变。A 说动能减小、重力势能增大错误；C 说动能不变错误；D 中滚摆没有发生弹性形变，不是转化为弹性势能，错误。故选 B。',
        steps: [
          '①确定过程：滚摆从最高点到最低点，高度降低、速度增大。',
          '②能量变化：重力势能减小，动能增大，重力势能转化为动能。',
          '③条件：不计摩擦和空气阻力，机械能守恒。',
          '④故选 B。'
        ],
        method: '判断能量转化：先看高度变化判断重力势能，再看速度变化判断动能，减少的能转化为增加的能。不计摩擦和空气阻力时机械能总量不变；有阻力时机械能总量减少。',
        formula: '机械能 = 动能 + 势能（不计阻力时守恒）',
        diagramLabel: '滚摆下降时重力势能转化为动能',
        diagram: svg(`${BG}
          <line x1="80" y1="40" x2="560" y2="40" class="lc-axis" stroke-width="3"/>
          <line x1="320" y1="40" x2="320" y2="86" class="lc-blue-s" stroke-width="3"/>
          <circle cx="320" cy="106" r="24" class="lc-blue" opacity="0.8"/>
          <text x="356" y="110" font-size="12" class="lc-blue">最高点：动能为 0，重力势能最大</text>
          <line x1="320" y1="150" x2="320" y2="186" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="336" y="176" font-size="12" class="lc-red">下降：重力势能 → 动能</text>
          <circle cx="180" cy="160" r="18" class="lc-amber" opacity="0.55"/>
          <text x="90" y="206" font-size="11" class="lc-muted">最低点：动能最大，重力势能最小</text>
          <text x="440" y="206" font-size="12" class="lc-green">不计阻力：机械能守恒</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-text">上升：动能 → 重力势能</text>`)
      }
    },
    {
      key: 'p8-energy-conversion-t2',
      label: '例 2 · 机械能守恒与转化',
      panel: {
        title: '例 2（机械能及其转化辨析）',
        quizTitle: '关于机械能及其转化，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '动能和势能统称为机械能' },
          { key: 'B', text: '只有动能和势能相互转化时，机械能总量保持不变（不计摩擦和空气阻力）' },
          { key: 'C', text: '人造地球卫星从远地点向近地点运动时，重力势能转化为动能' },
          { key: 'D', text: '荡秋千时若不计空气阻力，机械能会不断增大' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '机械能守恒有条件：只有动能和势能相互转化，不计摩擦和空气阻力。不计阻力时机械能不会增大。',
        rightTip: 'A、B、C 正确；不计空气阻力时机械能守恒，D 错误，选 ABC。',
        answerText: 'ABC',
        analysis: '动能、重力势能和弹性势能统称为机械能，A 正确；只有动能和势能相互转化，不计摩擦和空气阻力时，机械能总量保持不变，B 正确；人造地球卫星从远地点向近地点运动时，高度减小、速度增大，重力势能转化为动能，C 正确；荡秋千时若不计空气阻力，只有动能和势能相互转化，机械能守恒，不会不断增大，D 错误。故选 ABC。',
        steps: [
          '①机械能包括动能和势能，A 正确。',
          '②机械能守恒条件：只有动能和势能相互转化，B 正确。',
          '③卫星远地点→近地点：高度降低、速度增大，重力势能转化为动能，C 正确。',
          '④不计空气阻力时荡秋千机械能守恒，D 错误，选 ABC。'
        ],
        method: '机械能守恒判断两步：一看研究对象是否只有动能和势能相互转化；二看是否计摩擦和空气阻力。卫星在太空中无空气阻力，机械能守恒；荡秋千、过山车有阻力时机械能会减少，但能量总量守恒。',
        formula: '机械能守恒条件：只有动能和势能相互转化',
        diagramLabel: '动能与势能相互转化示意',
        diagram: svg(`${BG}
          <rect x="60" y="70" width="180" height="80" rx="14" class="lc-blue" opacity="0.2"/>
          <text x="150" y="104" text-anchor="middle" font-size="14" class="lc-blue">动能</text>
          <text x="150" y="128" text-anchor="middle" font-size="11" class="lc-muted">质量、速度</text>
          <rect x="400" y="70" width="180" height="80" rx="14" class="lc-green" opacity="0.2"/>
          <text x="490" y="104" text-anchor="middle" font-size="14" class="lc-green">势能</text>
          <text x="490" y="128" text-anchor="middle" font-size="11" class="lc-muted">重力势能、弹性势能</text>
          <line x1="250" y1="94" x2="390" y2="94" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8b-amber)"/>
          <line x1="390" y1="126" x2="250" y2="126" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="320" y="82" text-anchor="middle" font-size="11" class="lc-amber">动能 → 势能</text>
          <text x="320" y="146" text-anchor="middle" font-size="11" class="lc-green">势能 → 动能</text>
          <text x="320" y="186" text-anchor="middle" font-size="12" class="lc-text">不计摩擦和空气阻力：机械能总量保持不变</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lc-red">有阻力：一部分机械能转化为内能，机械能总量减少</text>`)
      }
    },
    {
      key: 'p8-energy-conversion-t3',
      label: '例 3 · 机械能减少与能量守恒',
      panel: {
        title: '例 3（皮球弹起高度变低）',
        quizTitle: '一只皮球从高处由静止落下，落到地面后被弹起，弹起的高度越来越低。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '下落过程中重力势能转化为动能；弹起高度变低说明机械能总量减少，部分机械能转化为内能' },
          { key: 'B', text: '下落过程中动能转化为重力势能' },
          { key: 'C', text: '皮球弹起的高度越来越低说明能量消失了' },
          { key: 'D', text: '皮球在整个过程中机械能守恒' }
        ],
        answer: 'A',
        wrongTip: '下落时高度降低、速度增大，重力势能转化为动能；弹起变低是阻力使机械能转化为内能，能量并未消失。',
        rightTip: 'A 正确；B 转化方向反了；C 能量总量守恒；D 有阻力机械能不守恒。',
        answerText: 'A',
        analysis: '皮球下落过程中高度降低、速度增大，重力势能转化为动能；皮球弹起的高度越来越低，说明机械能总量不断减少，减少的机械能克服空气阻力和摩擦转化为内能，但根据能量守恒定律，能量的总量保持不变，并没有消失，所以 A 正确、C 错误、D 错误；B 说下落过程动能转化为重力势能，方向说反了，错误。故选 A。',
        steps: [
          '①下落：高度降低、速度增大，重力势能转化为动能。',
          '②弹起高度变低：说明机械能总量逐渐减少。',
          '③减少的机械能克服阻力和摩擦转化为内能。',
          '④能量总量守恒，并未消失，故选 A。'
        ],
        method: '“机械能减少”不等于“能量消失”：有摩擦或空气阻力时，机械能转化为内能，机械能总量减少，但能量总量守恒。下落过程重力势能转化为动能；上升过程动能转化为重力势能。',
        formula: '机械能减少量 → 内能（能量总量守恒）',
        diagramLabel: '皮球弹起高度越来越低',
        diagram: svg(`${BG}
          <line x1="50" y1="188" x2="590" y2="188" class="lc-axis" stroke-width="3"/>
          <circle cx="140" cy="60" r="16" class="lc-blue" opacity="0.85"/>
          <text x="140" y="40" text-anchor="middle" font-size="12" class="lc-blue">h₁</text>
          <path d="M140,80 Q110,130 140,170" fill="none" class="lc-blue-s" stroke-width="2" stroke-dasharray="5 4"/>
          <circle cx="260" cy="104" r="15" class="lc-green" opacity="0.8"/>
          <text x="260" y="84" text-anchor="middle" font-size="12" class="lc-green">h₂</text>
          <path d="M260,122 Q240,156 260,172" fill="none" class="lc-green-s" stroke-width="2" stroke-dasharray="5 4"/>
          <circle cx="370" cy="136" r="14" class="lc-amber" opacity="0.85"/>
          <text x="370" y="116" text-anchor="middle" font-size="12" class="lc-amber">h₃</text>
          <line x1="470" y1="62" x2="470" y2="168" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="500" y="58" font-size="12" class="lc-red">机械能 → 内能</text>
          <text x="500" y="86" font-size="12" class="lc-green">能量总量守恒</text>
          <text x="214" y="210" font-size="12" class="lc-text">h₁ &gt; h₂ &gt; h₃：受空气阻力，机械能逐渐减少</text>
          <text x="320" y="224" text-anchor="middle" font-size="11" class="lc-muted">下落：重力势能 → 动能；上升：动能 → 重力势能</text>`)
      }
    }
  ],
  'p8-work-energy-topic': [
    {
      key: 'p8-work-energy-topic-t1',
      label: '例 1 · 做功与功的综合计算',
      panel: {
        title: '例 1（水平匀速拉木箱的功）',
        quizTitle: '用 40 N 的水平拉力拉着重 100 N 的木箱在水平地面上匀速直线移动 5 m，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '拉力做的功为 200 J，重力做的功为 500 J' },
          { key: 'B', text: '拉力做的功为 200 J，重力做的功为 0 J，木箱受到的摩擦力为 40 N' },
          { key: 'C', text: '拉力做的功为 200 J，重力做的功为 0 J，木箱受到的摩擦力为 100 N' },
          { key: 'D', text: '重力做的功为 500 J，木箱克服摩擦力做的功为 200 J' }
        ],
        answer: 'B',
        wrongTip: '水平移动时重力不做功；木箱匀速直线运动，水平方向拉力与摩擦力平衡，f = F，不是 f = G。',
        rightTip: 'W拉 = 40×5 = 200 J；重力不做功为 0 J；匀速 f = 40 N，选 B。',
        answerText: 'B（200 J，0 J，40 N）',
        analysis: '拉力做功 W拉 = Fs = 40 N × 5 m = 200 J；木箱在水平方向移动，在竖直方向没有移动距离，重力不做功，做功为 0 J；木箱做匀速直线运动，水平方向上拉力与摩擦力是一对平衡力，摩擦力 f = F = 40 N；克服摩擦力做功 Wf = fs = 40 N × 5 m = 200 J。A、D 认为重力做功，错误；C 中摩擦力应为 40 N 而不是 100 N，错误。故选 B。',
        steps: [
          '①拉力做功：W拉 = Fs = 40 N × 5 m = 200 J。',
          '②重力竖直向下，木箱水平移动，重力不做功，W重 = 0 J。',
          '③匀速直线运动：水平方向二力平衡，f = F = 40 N。',
          '④克服摩擦力做功 Wf = fs = 200 J，故选 B。'
        ],
        method: '水平匀速拉物体综合：分清“拉力做功”与“重力做功”，重力方向与水平位移垂直，不做功；由二力平衡求摩擦力 f = F，再由 Wf = fs 求克服摩擦力做功。若撤去拉力后滑行，拉力不再做功。',
        formula: 'W拉 = Fs；W重 = 0；匀速时 f = F；Wf = fs',
        diagramLabel: '水平匀速拉木箱的受力与做功',
        diagram: svg(`${BG}
          <line x1="36" y1="158" x2="600" y2="158" class="lc-axis" stroke-width="3"/>
          <rect x="120" y="102" width="120" height="56" rx="8" class="lc-blue" opacity="0.8"/>
          <text x="180" y="136" text-anchor="middle" font-size="12" fill="#0b1220">木箱</text>
          <line x1="240" y1="126" x2="350" y2="126" class="lc-amber-s lc-arrow" stroke-width="4" marker-end="url(#p8b-amber)"/>
          <text x="286" y="112" font-size="12" class="lc-amber">F = 40 N</text>
          <line x1="180" y1="102" x2="180" y2="66" class="lc-blue-s lc-arrow" stroke-width="2" marker-end="url(#p8b-blue)"/>
          <text x="196" y="82" font-size="11" class="lc-blue">N</text>
          <line x1="180" y1="158" x2="180" y2="190" class="lc-red-s lc-arrow" stroke-width="2" marker-end="url(#p8b-red)"/>
          <text x="190" y="182" font-size="11" class="lc-red">G = 100 N</text>
          <line x1="120" y1="176" x2="290" y2="176" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="204" y="200" text-anchor="middle" font-size="12" class="lc-green">s = 5 m</text>
          <rect x="400" y="44" width="206" height="140" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="503" y="72" text-anchor="middle" font-size="12" class="lc-blue">W拉 = 40×5 = 200 J</text>
          <text x="503" y="98" text-anchor="middle" font-size="12" class="lc-red">W重 = 0 J</text>
          <text x="503" y="124" text-anchor="middle" font-size="12" class="lc-green">匀速：f = F = 40 N</text>
          <text x="503" y="150" text-anchor="middle" font-size="12" class="lc-amber">Wf = fs = 200 J</text>
          <text x="503" y="172" text-anchor="middle" font-size="11" class="lc-muted">水平移动，重力不做功</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-text">拉力做功 = 克服摩擦力做功 = 200 J，重力不做功</text>`)
      }
    },
    {
      key: 'p8-work-energy-topic-t2',
      label: '例 2 · 功率与 P = Fv 图像综合',
      panel: {
        title: '例 2（汽车功率、速度与图像）',
        quizTitle: '一辆汽车在平直公路上行驶，发动机的功率为 P，速度为 v，牵引力为 F，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '汽车匀速行驶时，牵引力与阻力是一对平衡力' },
          { key: 'B', text: '由 P = Fv 可知，功率一定时，牵引力与速度成反比' },
          { key: 'C', text: '汽车功率一定时，上坡需要增大牵引力，应降低速度' },
          { key: 'D', text: '发动机功率越大，汽车做的功一定越多' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '做功多少由功率和时间共同决定；功率一定时牵引力与速度成反比，上坡应减速增力。',
        rightTip: 'A、B、C 正确；D 忽略了时间，错误，选 ABC。',
        answerText: 'ABC',
        analysis: '汽车匀速行驶时，在水平方向上受到牵引力和阻力，二者大小相等、方向相反、作用在同一直线上，是一对平衡力，A 正确；由 P = Fv 得 F = P/v，功率一定时，牵引力与速度成反比，B 正确；汽车功率一定时，上坡需要增大牵引力，由 F = P/v 可知应减小速度（降低速度），C 正确；由 W = Pt 可知，发动机功率大但做功时间未知，汽车做的功不一定多，D 错误。故选 ABC。',
        steps: [
          '①匀速行驶：牵引力与阻力二力平衡，A 正确。',
          '②由 P = Fv 得 F = P/v，P 一定时 F 与 v 成反比，B 正确。',
          '③上坡需增大牵引力，由 F = P/v 应降低速度，C 正确。',
          '④W = Pt，做功多少还要看时间，D 错误，选 ABC。'
        ],
        method: '功率图像综合：P-t 图线与横轴所围面积表示功 W = Pt；F-s 图线与横轴所围面积表示功 W = Fs；W-t 图线斜率表示功率。汽车功率一定时，由 F = P/v 可知“减速增力、增速减力”，匀速时阻力 f = F。',
        formula: 'P = W/t = Fv；W = Pt；F = P/v',
        diagramLabel: 'P-t 图像与 F-v 关系',
        diagram: svg(`${BG}
          <line x1="60" y1="184" x2="300" y2="184" class="lc-axis" stroke-width="2"/>
          <line x1="60" y1="184" x2="60" y2="44" class="lc-axis" stroke-width="2"/>
          <text x="280" y="206" font-size="11" class="lc-muted">t/s</text>
          <text x="30" y="50" font-size="11" class="lc-muted">P/W</text>
          <line x1="60" y1="96" x2="270" y2="96" class="lc-blue-s" stroke-width="3"/>
          <rect x="60" y="96" width="200" height="88" class="lc-blue" opacity="0.16"/>
          <line x1="260" y1="96" x2="260" y2="184" class="lc-blue-s" stroke-dasharray="4 3"/>
          <text x="160" y="132" text-anchor="middle" font-size="12" class="lc-blue">面积 = W = Pt</text>
          <line x1="380" y1="184" x2="610" y2="184" class="lc-axis" stroke-width="2"/>
          <line x1="380" y1="184" x2="380" y2="44" class="lc-axis" stroke-width="2"/>
          <text x="590" y="206" font-size="11" class="lc-muted">v/(m·s⁻¹)</text>
          <text x="350" y="50" font-size="11" class="lc-muted">F/N</text>
          <path d="M402,62 C436,138 490,160 600,168" fill="none" class="lc-amber-s" stroke-width="3"/>
          <text x="510" y="100" font-size="12" class="lc-amber">F = P/v</text>
          <text x="480" y="126" font-size="11" class="lc-muted">P 一定：v 大 F 小</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-text">P-t 图面积表示功；功率一定时牵引力与速度成反比</text>`)
      }
    },
    {
      key: 'p8-work-energy-topic-t3',
      label: '例 3 · 动能实验综合',
      panel: {
        title: '例 3（动能实验中的转换法与控制变量）',
        quizTitle: '在“探究动能大小与哪些因素有关”的实验中，让质量为 m 的小球从斜面上 h 高度处由静止滚下，撞击放在水平面上的木块；再换用质量更大的小球从同一高度由静止滚下。下列分析正确的是（　　）',
        options: [
          { key: 'A', text: '实验中通过木块被推动的距离反映小球动能大小，运用了转换法' },
          { key: 'B', text: '两次实验中不需要控制小球到达水平面的速度相同' },
          { key: 'C', text: '质量更大的小球使木块被推得更远，说明动能大小只与质量有关' },
          { key: 'D', text: '若水平面绝对光滑，仍可通过木块移动的距离比较动能大小' }
        ],
        answer: 'A',
        wrongTip: '转换法看木块被推动的距离；探究质量影响必须从同一高度释放以保证速度相同；动能与质量、速度都有关。',
        rightTip: 'A 正确；B 必须控制速度相同；C 动能还与速度有关；D 绝对光滑木块不会停下，无法比较。',
        answerText: 'A',
        analysis: '小球动能的大小不易直接测量，通过观察木块被推动的距离来反映：木块被推得越远，说明小球对木块做的功越多，小球动能越大，这种研究方法叫转换法，A 正确；换用质量更大的小球从同一高度由静止滚下，是为了控制小球到达水平面时的速度相同，必须控制该变量，B 错误；质量更大的小球使木块被推得更远，说明速度一定时质量越大动能越大，但动能还与速度有关，不能说只与质量有关，C 错误；若水平面绝对光滑，木块被撞击后做匀速直线运动，无法停下，也就无法通过移动距离比较动能大小，D 错误。故选 A。',
        steps: [
          '①实验方法：转换法，木块被推动的距离反映动能大小，A 正确。',
          '②同一高度释放：保证到达水平面速度相同，B 错误。',
          '③结论：速度一定时，质量越大，动能越大；动能与质量、速度都有关，C 错误。',
          '④绝对光滑时木块做匀速直线运动，无法比较，D 错误，选 A。'
        ],
        method: '动能实验综合题要点：实验方法（转换法 + 控制变量法）；操作要求（同一高度/不同高度、由静止释放、木块起始位置相同）；结论表述（“在……一定时，……”）；评估（水平面不能绝对光滑，否则木块匀速直线运动无法停下）。',
        formula: '转换法：木块移动距离 → 动能大小；控制变量法：同高度 → 同速度',
        diagramLabel: '同一高度释放不同质量小球',
        diagram: svg(`${BG}
          <path d="M60,180 L60,56 L250,180 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <line x1="60" y1="180" x2="600" y2="180" class="lc-axis" stroke-width="3"/>
          <circle cx="62" cy="58" r="10" class="lc-blue" opacity="0.85"/>
          <circle cx="96" cy="58" r="14" class="lc-amber" opacity="0.85"/>
          <text x="150" y="52" font-size="12" class="lc-blue">m</text>
          <text x="150" y="72" font-size="12" class="lc-amber">2m</text>
          <text x="190" y="64" font-size="11" class="lc-muted">同一高度 h，速度相同</text>
          <line x1="62" y1="74" x2="140" y2="146" class="lc-blue-s lc-arrow" stroke-width="2" marker-end="url(#p8b-blue)"/>
          <line x1="96" y1="78" x2="178" y2="152" class="lc-amber-s lc-arrow" stroke-width="2" marker-end="url(#p8b-amber)"/>
          <rect x="360" y="146" width="40" height="34" rx="5" class="lc-amber" opacity="0.85"/>
          <text x="380" y="168" text-anchor="middle" font-size="11" fill="#0b1220">木块</text>
          <line x1="360" y1="156" x2="540" y2="156" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="470" y="140" font-size="12" class="lc-green">2m 小球推得更远</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lc-text">速度一定时，质量越大，动能越大（转换法 + 控制变量法）</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lc-muted">若水平面绝对光滑，木块做匀速直线运动，无法停下比较距离</text>`)
      }
    },
    {
      key: 'p8-work-energy-topic-t4',
      label: '例 4 · 机械能转化综合',
      panel: {
        title: '例 4（单摆、过山车与卫星的能量转化）',
        quizTitle: '关于单摆和绕地球运行的人造卫星（不计阻力），下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '单摆从最高点摆到最低点的过程中，重力势能转化为动能' },
          { key: 'B', text: '卫星在近地点时动能最小、重力势能最大' },
          { key: 'C', text: '卫星从近地点向远地点运动时，动能增大' },
          { key: 'D', text: '单摆摆到最高点时动能最大' }
        ],
        answer: 'A',
        wrongTip: '单摆最高点动能为零、重力势能最大，最低点动能最大；卫星近地点动能最大、远地点重力势能最大。',
        rightTip: 'A 正确；B、C 把近地点与远地点说反；D 最高点动能为零，选 A。',
        answerText: 'A',
        analysis: '单摆从最高点摆到最低点的过程中，高度降低、速度增大，重力势能转化为动能，A 正确；单摆摆到最高点时速度为零、动能为零，重力势能最大，D 错误；卫星在近地点时速度最大、高度最小，动能最大、重力势能最小，B 错误；卫星从近地点向远地点运动时，高度增大、速度减小，动能转化为重力势能，动能减小，C 错误。故选 A。',
        steps: [
          '①单摆最高点：动能为零，重力势能最大；最低点：动能最大，重力势能最小。',
          '②最高点到最低点：重力势能转化为动能，A 正确、D 错误。',
          '③卫星近地点动能最大、重力势能最小；远地点相反，B 错误。',
          '④近地点→远地点：动能减小，动能转化为重力势能，C 错误，选 A。'
        ],
        method: '机械能转化综合：单摆/过山车看高度与速度变化；卫星在近地点速度最大、动能最大、重力势能最小，远地点速度最小、动能最小、重力势能最大；太空中无阻力，机械能守恒。有阻力时机械能转化为内能，总量减少但能量总量守恒。',
        formula: '机械能 = 动能 + 重力势能（不计阻力时守恒）',
        diagramLabel: '单摆与卫星的机械能转化',
        diagram: svg(`${BG}
          <line x1="40" y1="60" x2="210" y2="60" class="lc-axis" stroke-width="3"/>
          <line x1="125" y1="60" x2="70" y2="132" class="lc-blue-s" stroke-width="2"/>
          <circle cx="70" cy="134" r="10" class="lc-blue" opacity="0.85"/>
          <text x="46" y="112" font-size="10" class="lc-muted">最高点</text>
          <line x1="125" y1="60" x2="125" y2="166" class="lc-green-s" stroke-width="2"/>
          <circle cx="125" cy="170" r="10" class="lc-green" opacity="0.85"/>
          <text x="132" y="180" font-size="10" class="lc-green">最低点</text>
          <line x1="125" y1="60" x2="180" y2="132" class="lc-blue-s" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="180" cy="134" r="10" class="lc-blue" opacity="0.5"/>
          <text x="70" y="200" font-size="11" class="lc-blue">最高点 → 最低点：重力势能→动能</text>
          <ellipse cx="470" cy="122" rx="130" ry="66" fill="none" class="lc-axis" stroke-width="2"/>
          <circle cx="470" cy="122" r="26" class="lc-blue" opacity="0.75"/>
          <text x="470" y="126" text-anchor="middle" font-size="11" fill="#0b1220">地球</text>
          <circle cx="340" cy="122" r="8" class="lc-amber"/>
          <text x="300" y="102" font-size="11" class="lc-amber">近地点</text>
          <text x="280" y="148" font-size="10" class="lc-muted">动能最大</text>
          <circle cx="600" cy="122" r="8" class="lc-green"/>
          <text x="560" y="102" font-size="11" class="lc-green">远地点</text>
          <text x="556" y="148" font-size="10" class="lc-muted">重力势能最大</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-text">不计阻力：单摆和卫星的机械能都守恒</text>`)
      }
    }
  ]
}
