import type { CoachTab } from './coachKit'
import { svg, BG } from './coachKit'

export const coachDataP1: Record<string, CoachTab[]> = {
  particle: [
    {
      key: 'particle-judge',
      label: '例 1 · 质点判断',
      panel: {
        title: '例 1（多选）',
        quizTitle: '下列情景中，研究对象可以看作质点的是（　　）',
        options: [
          { key: 'A', text: '研究地球绕太阳公转所用的时间' },
          { key: 'B', text: '研究地球自转的周期' },
          { key: 'C', text: '研究乒乓球旋转对发球路线的影响' },
          { key: 'D', text: '研究动车从广州开到北京所用的时间' }
        ],
        answer: 'AD',
        multiple: true,
        wrongTip: '看物体的大小、形状对所研究问题的影响能否忽略。',
        rightTip: '公转时地球直径远小于轨道半径，动车长度远小于两地距离，均可看作质点。',
        answerText: 'AD',
        analysis:
          '研究地球公转时，地球直径远小于地球到太阳的距离，大小和形状影响可忽略，可看作质点，A 正确；研究地球自转、乒乓球旋转时必须考虑物体各部分的运动差异，不能看作质点，B、C 错误；研究动车从广州到北京的时间，动车长度远小于两站间距离，可看作质点，D 正确。',
        steps: [
          '① 明确研究问题：是研究物体整体的位置变化，还是研究物体各部分的转动或姿态。',
          '② 看地球：公转半径远大于地球半径，大小形状可忽略；自转必须区分不同部位，不能忽略。',
          '③ 看乒乓球：旋转发球时球的转动就是研究对象，不能简化为一个点。',
          '④ 看动车：两地距离远大于车身长度，车身各点运动可视为相同，可看作质点。'
        ],
        method: '质点判断只看“大小、形状对所研究问题的影响能否忽略”，与物体本身大小、是否运动无关；同一物体在不同问题中结论可能不同。',
        formula: '条件：物体各部分的运动差异对所研究问题的影响可以忽略',
        diagramLabel: '地球公转（可视为质点）与自转（不能视为质点）对比',
        diagram: svg(`${BG}
          <circle cx="150" cy="110" r="34" class="lc-blue" opacity="0.85"/>
          <text x="150" y="115" text-anchor="middle" font-size="13" fill="#0b1220">地球</text>
          <ellipse cx="150" cy="110" rx="110" ry="58" fill="none" class="lc-blue-s lc-dash" stroke-width="1.5"/>
          <circle cx="260" cy="110" r="4" class="lc-dot"/>
          <text x="270" y="106" font-size="12" class="lc-text">公转：直径 ≪ 轨道半径 → 质点</text>
          <line x1="330" y1="60" x2="330" y2="170" class="lc-grid" stroke-width="1"/>
          <circle cx="475" cy="110" r="40" class="lc-blue" opacity="0.85"/>
          <path d="M435,100 Q475,70 515,100" fill="none" class="lc-amber-s" stroke-width="2.5" marker-end="url(#lca-amber)"/>
          <line x1="475" y1="110" x2="475" y2="70" class="lc-amber-s lc-dash" stroke-width="1.5"/>
          <text x="475" y="172" text-anchor="middle" font-size="12" class="lc-text">自转：各部分运动不同 → 不能视为质点</text>`)
      }
    },
    {
      key: 'particle-frame',
      label: '例 2 · 参考系选择',
      panel: {
        title: '例 2（单选）',
        quizTitle: '乘客坐在向西行驶的甲车中，看到路旁的树木向东运动。他选择的参考系可能是（　　）',
        options: [
          { key: 'A', text: '路旁的树木' },
          { key: 'B', text: '甲车' },
          { key: 'C', text: '地面' },
          { key: 'D', text: '太阳' }
        ],
        answer: 'B',
        wrongTip: '树木相对地面静止；要让树木“向东运动”，参考系应相对地面向西运动。',
        rightTip: '以向西运动的甲车为参考系，树木相对甲车向东。',
        answerText: 'B',
        analysis:
          '树木相对地面静止。以向西行驶的甲车为参考系，树木相对甲车向东运动，B 正确；以树木或地面为参考系，树木是静止的；以太阳为参考系，树木随地球运动，不是简单向东，D 不符合。',
        steps: [
          '① 先确定研究对象是“路旁的树木”，再看它相对各个参考系的运动。',
          '② 树木相对地面静止，所以以地面或树木本身为参考系，树木都不动。',
          '③ 甲车向西行驶，树木相对甲车的位置向东偏移，故看到树木向东运动。',
          '④ 参考系可以任意选取，但选不同参考系对同一运动的描述可能不同。'
        ],
        method: '判断参考系：先明确“谁在观察、看到什么运动”，再找相对该物体位置发生相应变化的物体作为参考系；不说明时默认以地面为参考系。',
        diagramLabel: '以向西运动的甲车为参考系，树木向东运动',
        diagram: svg(`${BG}
          <line x1="40" y1="170" x2="600" y2="170" class="lc-axis" stroke-width="3"/>
          <rect x="160" y="105" width="150" height="46" rx="10" class="lc-blue" opacity="0.9"/>
          <text x="235" y="134" text-anchor="middle" font-size="13" fill="#0b1220">甲车（向西）</text>
          <line x1="140" y1="128" x2="60" y2="128" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="70" y="116" font-size="12" class="lc-amber">v车</text>
          <circle cx="420" cy="140" r="22" class="lc-green" opacity="0.85"/>
          <rect x="416" y="156" width="8" height="20" class="lc-green"/>
          <text x="420" y="98" text-anchor="middle" font-size="12" class="lc-text">树木（相对地面静止）</text>
          <line x1="470" y1="140" x2="550" y2="140" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="552" y="134" font-size="12" class="lc-green">相对甲车向东</text>`)
      }
    },
    {
      key: 'particle-axis',
      label: '例 3 · 坐标系与位移',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一质点沿 x 轴运动，从 x₁ = 3 m 处运动到 x₂ = −2 m 处，再返回到 x₃ = 1 m 处。全过程的位移和路程分别为（　　）',
        options: [
          { key: 'A', text: '位移 −2 m，路程 8 m' },
          { key: 'B', text: '位移 −2 m，路程 2 m' },
          { key: 'C', text: '位移 2 m，路程 8 m' },
          { key: 'D', text: '位移 −6 m，路程 8 m' }
        ],
        answer: 'A',
        wrongTip: '位移只看初、末位置；路程要把每一段实际经过的距离相加。',
        rightTip: 'Δx = x₃ − x₁ = 1 − 3 = −2 m；路程 = 5 m + 3 m = 8 m。',
        answerText: 'A',
        analysis:
          '位移由初位置指向末位置，Δx = x₃ − x₁ = 1 m − 3 m = −2 m，负号表示位移方向沿 x 轴负方向；路程等于各段轨迹长度之和，|−2 − 3| + |1 − (−2)| = 5 m + 3 m = 8 m，A 正确。',
        steps: [
          '① 建立一维坐标系，标出起点 x₁ = 3 m、最远点 x₂ = −2 m、终点 x₃ = 1 m。',
          '② 位移是初位置到末位置的有向线段：Δx = x₃ − x₁ = 1 − 3 = −2 m。',
          '③ 第一段路程 |x₂ − x₁| = 5 m，第二段路程 |x₃ − x₂| = 3 m。',
          '④ 总路程为 5 m + 3 m = 8 m，注意路程是标量，没有方向。'
        ],
        method: '一维坐标中位移 Δx = x末 − x初，正负表示方向；路程是轨迹总长度，总是非负。往返运动的路程一般大于位移大小。',
        formula: 'Δx = x末 − x初；路程 = Σ|Δxᵢ|',
        diagramLabel: '一维坐标系上的往返运动',
        diagram: svg(`${BG}
          <line x1="60" y1="120" x2="580" y2="120" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="590" y="124" font-size="13" class="lc-text">x/m</text>
          <line x1="150" y1="112" x2="150" y2="128" class="lc-axis" stroke-width="2"/>
          <line x1="270" y1="112" x2="270" y2="128" class="lc-axis" stroke-width="2"/>
          <line x1="390" y1="112" x2="390" y2="128" class="lc-axis" stroke-width="2"/>
          <text x="150" y="148" text-anchor="middle" font-size="12" class="lc-text">−2</text>
          <text x="270" y="148" text-anchor="middle" font-size="12" class="lc-text">1</text>
          <text x="390" y="148" text-anchor="middle" font-size="12" class="lc-text">3</text>
          <circle cx="390" cy="120" r="6" class="lc-blue"/>
          <circle cx="150" cy="120" r="6" class="lc-orange"/>
          <circle cx="270" cy="120" r="6" class="lc-green"/>
          <path d="M390,92 L150,92" fill="none" class="lc-orange-s lc-arrow" marker-end="url(#lca-orange)"/>
          <path d="M150,72 L270,72" fill="none" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="270" y="86" text-anchor="middle" font-size="12" class="lc-orange">第一段 5 m</text>
          <text x="210" y="62" text-anchor="middle" font-size="12" class="lc-green">第二段 3 m</text>
          <text x="440" y="190" text-anchor="middle" font-size="12" class="lc-amber">位移：3 m → 1 m，Δx = −2 m；路程：8 m</text>`)
      }
    }
  ],
  'time-displacement': [
    {
      key: 'td-time',
      label: '例 1 · 时刻与时间间隔',
      panel: {
        title: '例 1（多选）',
        quizTitle: '关于时间轴上的“第 3 s 初”“第 3 s 末”“前 3 s 内”“第 3 s 内”，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '“第 3 s 初”与“第 2 s 末”是同一时刻' },
          { key: 'B', text: '“前 3 s 内”指的是第 3 s 这一秒内' },
          { key: 'C', text: '“第 3 s 内”经历的时间为 1 s' },
          { key: 'D', text: '“第 3 s 末”表示一段时间间隔' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: '时刻是时间轴上的点，时间间隔是时间轴上的一段。',
        rightTip: '第 3 s 初（t = 2 s）就是第 2 s 末；前 3 s 内指 0~3 s，共 3 s。',
        answerText: 'AC',
        analysis:
          '时间轴上 t = 2 s 既是第 2 s 末也是第 3 s 初，A 正确；“前 3 s 内”指从 0 到 3 s 的 3 s 时间，B 错误；“第 3 s 内”指 2~3 s 这 1 s 的时间间隔，C 正确；“第 3 s 末”对应 t = 3 s 这一时刻，D 错误。',
        steps: [
          '① 画时间轴，标出 0、1 s、2 s、3 s 等刻度。',
          '② 第 3 s 初对应 t = 2 s，第 3 s 末对应 t = 3 s，都是时刻。',
          '③ 第 3 s 内指 2~3 s 这一段，长度 1 s；前 3 s 内指 0~3 s，长度 3 s。',
          '④ 对应选项：A、C 正确，B、D 错误。'
        ],
        method: '时间轴记忆法：“第 n s 初”在 t = (n−1) s，“第 n s 末”在 t = n s；“前 n s 内”是 0~n s（n 秒），“第 n s 内”是 (n−1)~n s（1 秒）。',
        diagramLabel: '时间轴：时刻（点）与时间间隔（段）',
        diagram: svg(`${BG}
          <line x1="70" y1="120" x2="580" y2="120" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="590" y="124" font-size="12" class="lc-text">t/s</text>
          ${[0, 1, 2, 3, 4].map((n, i) => `<line x1="${110 + i * 100}" y1="112" x2="${110 + i * 100}" y2="128" class="lc-axis" stroke-width="2"/><text x="${110 + i * 100}" y="148" text-anchor="middle" font-size="12" class="lc-text">${n}</text>`).join('')}
          <line x1="110" y1="88" x2="410" y2="88" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="260" y="78" text-anchor="middle" font-size="12" class="lc-blue">前 3 s 内（3 s）</text>
          <line x1="310" y1="180" x2="410" y2="180" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="360" y="198" text-anchor="middle" font-size="12" class="lc-amber">第 3 s 内（1 s）</text>
          <circle cx="310" cy="120" r="5" class="lc-orange"/>
          <text x="310" y="64" text-anchor="middle" font-size="12" class="lc-orange">第 3 s 初 = 第 2 s 末</text>
          <circle cx="410" cy="120" r="5" class="lc-green"/>
          <text x="455" y="64" text-anchor="middle" font-size="12" class="lc-green">第 3 s 末（时刻）</text>`)
      }
    },
    {
      key: 'td-path',
      label: '例 2 · 位移与路程',
      panel: {
        title: '例 2（单选）',
        quizTitle: '一半径 R = 20 m 的圆形跑道，运动质点从直径的一端沿跑道运动到另一端（走过半圈）。此过程中质点的位移大小和路程分别是（　　）',
        options: [
          { key: 'A', text: '40 m，20π m' },
          { key: 'B', text: '20π m，40 m' },
          { key: 'C', text: '40 m，40 m' },
          { key: 'D', text: '0，20π m' }
        ],
        answer: 'A',
        wrongTip: '位移是初位置到末位置的有向线段；半圆轨迹的路程是半圆弧长。',
        rightTip: '位移大小等于直径 2R = 40 m；路程等于半个圆周长 πR = 20π m。',
        answerText: 'A',
        analysis:
          '质点沿直径一端运动到另一端，初、末位置间的距离为直径 2R = 40 m，位移大小为 40 m；实际走过的轨迹是半个圆周，路程 s = πR = 20π m ≈ 62.8 m，A 正确。',
        steps: [
          '① 在圆上标出初位置 A、末位置 B，二者为直径两端。',
          '② 位移由 A 指向 B，大小等于直径 2R = 2 × 20 m = 40 m。',
          '③ 运动轨迹是半圆弧，路程为圆周长的一半：s = ½ × 2πR = πR = 20π m。',
          '④ 比较：路程 20π m ≈ 62.8 m 大于位移大小 40 m。'
        ],
        method: '求位移先找初、末位置（有向线段），求路程沿实际轨迹累加；曲线运动中位移大小一般小于路程，只有单向直线运动两者才相等。',
        formula: '位移大小 = 2R；路程 = πR',
        diagramLabel: '半圆形跑道上的位移与路程',
        diagram: svg(`${BG}
          <circle cx="280" cy="110" r="72" fill="none" class="lc-grid" stroke-width="2"/>
          <path d="M208,110 A72,72 0 0 1 352,110" fill="none" class="lc-blue-s" stroke-width="4"/>
          <circle cx="208" cy="110" r="6" class="lc-green"/>
          <circle cx="352" cy="110" r="6" class="lc-orange"/>
          <text x="190" y="104" text-anchor="end" font-size="12" class="lc-green">A（初）</text>
          <text x="370" y="104" font-size="12" class="lc-orange">B（末）</text>
          <line x1="208" y1="110" x2="352" y2="110" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="280" y="132" text-anchor="middle" font-size="12" class="lc-amber">位移 2R = 40 m</text>
          <text x="280" y="62" text-anchor="middle" font-size="12" class="lc-blue">路程 = πR = 20π m</text>
          <text x="470" y="108" font-size="12" class="lc-text">R = 20 m</text>
          <text x="470" y="132" font-size="12" class="lc-muted">位移大小 ≤ 路程</text>`)
      }
    },
    {
      key: 'td-vector',
      label: '例 3 · 二维位移计算',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一物体从 A 点出发，先向东运动 6 m 到达 B 点，再向北运动 8 m 到达 C 点。该物体从 A 到 C 的位移大小和路程分别为（　　）',
        options: [
          { key: 'A', text: '10 m，14 m' },
          { key: 'B', text: '14 m，10 m' },
          { key: 'C', text: '10 m，10 m' },
          { key: 'D', text: '14 m，14 m' }
        ],
        answer: 'A',
        wrongTip: '位移是 A 到 C 的有向线段，用勾股定理求大小；路程是两段长度之和。',
        rightTip: 'AC = √(6² + 8²) = 10 m；路程 = 6 m + 8 m = 14 m。',
        answerText: 'A',
        analysis:
          '位移由初位置 A 指向末位置 C，大小 AC = √(AB² + BC²) = √(6² + 8²) m = 10 m，方向由 A 指向 C（东偏北 53°）；路程等于实际轨迹长度 AB + BC = 6 m + 8 m = 14 m，A 正确。',
        steps: [
          '① 画示意图：A → B 向东 6 m，B → C 向北 8 m，两段互相垂直。',
          '② 位移由 A 直接指向 C，与两段位移构成直角三角形，AC = √(6² + 8²) = 10 m。',
          '③ 路程沿实际路径累加：s = AB + BC = 6 m + 8 m = 14 m。',
          '④ 位移是矢量，还需说明方向：tanθ = 8/6，θ = 53°，即东偏北 53°。'
        ],
        method: '二维位移用矢量合成（首尾相接，初指向末），大小用勾股定理或平行四边形定则；路程始终是各段轨迹长度之和，是标量。',
        diagramLabel: 'A→B→C 的轨迹、位移与路程',
        diagram: svg(`${BG}
          <line x1="90" y1="170" x2="560" y2="170" class="lc-grid" stroke-width="1"/>
          <line x1="120" y1="40" x2="120" y2="185" class="lc-grid" stroke-width="1"/>
          <circle cx="140" cy="160" r="6" class="lc-green"/>
          <text x="124" y="176" font-size="12" class="lc-green">A</text>
          <circle cx="380" cy="160" r="6" class="lc-blue"/>
          <text x="384" y="178" font-size="12" class="lc-blue">B</text>
          <circle cx="380" cy="60" r="6" class="lc-orange"/>
          <text x="392" y="56" font-size="12" class="lc-orange">C</text>
          <path d="M140,160 L380,160" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <path d="M380,160 L380,60" class="lc-orange-s lc-arrow" marker-end="url(#lca-orange)"/>
          <text x="260" y="180" text-anchor="middle" font-size="12" class="lc-blue">6 m（东）</text>
          <text x="430" y="112" font-size="12" class="lc-orange">8 m（北）</text>
          <line x1="140" y1="160" x2="380" y2="60" class="lc-amber-s lc-arrow lc-dash" marker-end="url(#lca-amber)"/>
          <text x="250" y="98" font-size="12" class="lc-amber">位移 AC = 10 m</text>
          <text x="470" y="150" font-size="12" class="lc-text">路程 = 6 + 8 = 14 m</text>`)
      }
    }
  ],
  velocity: [
    {
      key: 'vel-avg',
      label: '例 1 · 平均速度与平均速率',
      panel: {
        title: '例 1（单选）',
        quizTitle: '某同学沿半径 R = 100 m 的圆形跑道跑完一圈，用时 200 s，取 π = 3.14。他全程的平均速度和平均速率分别为（　　）',
        options: [
          { key: 'A', text: '0，3.14 m/s' },
          { key: 'B', text: '3.14 m/s，3.14 m/s' },
          { key: 'C', text: '3.14 m/s，0' },
          { key: 'D', text: '0，0' }
        ],
        answer: 'A',
        wrongTip: '跑完一圈回到起点，位移为 0；路程是一圈的周长。',
        rightTip: '平均速度 = 位移/时间 = 0；平均速率 = 路程/时间 = 628 m ÷ 200 s = 3.14 m/s。',
        answerText: 'A',
        analysis:
          '跑完一圈回到出发点，位移为 0，平均速度 v̄ = Δx/Δt = 0；路程为一圈周长 2πR = 628 m，平均速率 = 路程/时间 = 628/200 m/s = 3.14 m/s，A 正确。',
        steps: [
          '① 平均速度是矢量，定义为位移与时间的比值；跑一圈位移为 0，所以平均速度为 0。',
          '② 平均速率是标量，定义为路程与时间的比值。',
          '③ 一圈路程 s = 2πR = 2 × 3.14 × 100 m = 628 m。',
          '④ 平均速率 = s/t = 628 m ÷ 200 s = 3.14 m/s，与平均速度大小不同。'
        ],
        method: '平均速度看“位移/时间”（矢量），平均速率看“路程/时间”（标量）；只有单向直线运动时两者大小才相等。',
        formula: 'v̄ = Δx/Δt；平均速率 = s/Δt',
        diagramLabel: '圆形跑道跑一圈：位移为零，路程为一圈周长',
        diagram: svg(`${BG}
          <circle cx="240" cy="110" r="70" fill="none" class="lc-grid" stroke-width="2"/>
          <circle cx="240" cy="110" r="70" fill="none" class="lc-blue-s" stroke-width="3" stroke-dasharray="10 6"/>
          <circle cx="310" cy="110" r="7" class="lc-green"/>
          <text x="324" y="106" font-size="12" class="lc-green">起点 = 终点</text>
          <text x="240" y="114" text-anchor="middle" font-size="12" class="lc-muted">R = 100 m</text>
          <text x="410" y="88" font-size="12" class="lc-text">位移 Δx = 0 → 平均速度 0</text>
          <text x="410" y="116" font-size="12" class="lc-blue">路程 s = 2πR = 628 m</text>
          <text x="410" y="144" font-size="12" class="lc-amber">平均速率 = 628/200 = 3.14 m/s</text>`)
      }
    },
    {
      key: 'vel-two-leg',
      label: '例 2 · 两段平均速度',
      panel: {
        title: '例 2（单选）',
        quizTitle: '一辆汽车沿直线行驶，前一半位移的速度为 20 m/s，后一半位移的速度为 30 m/s。全程的平均速度大小为（　　）',
        options: [
          { key: 'A', text: '24 m/s' },
          { key: 'B', text: '25 m/s' },
          { key: 'C', text: '26 m/s' },
          { key: 'D', text: '12 m/s' }
        ],
        answer: 'A',
        wrongTip: '两段位移相等但所用时间不同，不能直接把两个速度相加除以 2。',
        rightTip: '设每半程为 s，总时间 t = s/20 + s/30，平均速度 = 2s/t = 24 m/s。',
        answerText: 'A',
        analysis:
          '设前、后一半位移均为 s，则总位移为 2s。前一半用时 t₁ = s/20，后一半用时 t₂ = s/30，总时间 t = s/20 + s/30 = s/12。全程平均速度 v̄ = 2s/t = 2s ÷ (s/12) = 24 m/s，A 正确。',
        steps: [
          '① 设每半程位移为 s，则总位移 x = 2s。',
          '② 分别求两段时间：t₁ = s/20，t₂ = s/30。',
          '③ 总时间 t = s/20 + s/30 = (3s + 2s)/60 = s/12。',
          '④ 全程平均速度 v̄ = x/t = 2s ÷ (s/12) = 24 m/s，不是 (20 + 30)/2 = 25 m/s。'
        ],
        method: '分段运动求全程平均速度，必须先求总位移和总时间，再用 v̄ = x总/t总；只有两段时间相等时，平均速度才等于两段速度的算术平均值。',
        formula: 'v̄ = 2s / (s/v₁ + s/v₂) = 2v₁v₂/(v₁ + v₂)',
        diagramLabel: '前一半位移与后一半位移的平均速度',
        diagram: svg(`${BG}
          <line x1="70" y1="130" x2="570" y2="130" class="lc-axis" stroke-width="3"/>
          <line x1="320" y1="112" x2="320" y2="148" class="lc-grid" stroke-width="1.5"/>
          <line x1="70" y1="112" x2="70" y2="148" class="lc-grid" stroke-width="1.5"/>
          <line x1="570" y1="112" x2="570" y2="148" class="lc-grid" stroke-width="1.5"/>
          <text x="195" y="106" text-anchor="middle" font-size="12" class="lc-blue">前半程 s，v₁ = 20 m/s</text>
          <text x="445" y="106" text-anchor="middle" font-size="12" class="lc-orange">后半程 s，v₂ = 30 m/s</text>
          <text x="195" y="176" text-anchor="middle" font-size="12" class="lc-text">t₁ = s/20</text>
          <text x="445" y="176" text-anchor="middle" font-size="12" class="lc-text">t₂ = s/30</text>
          <text x="320" y="206" text-anchor="middle" font-size="12" class="lc-amber">全程 v̄ = 2s / (s/20 + s/30) = 24 m/s</text>`)
      }
    },
    {
      key: 'vel-tape',
      label: '例 3 · 纸带求瞬时速度',
      panel: {
        title: '例 3（单选）',
        quizTitle: '打点计时器纸带上依次打下 A、B、C 三点，相邻计数点间的时间间隔 T = 0.1 s，测得 AB = 2.40 cm，BC = 3.20 cm。打 B 点时纸带的瞬时速度约为（　　）',
        options: [
          { key: 'A', text: '0.28 m/s' },
          { key: 'B', text: '0.56 m/s' },
          { key: 'C', text: '0.16 m/s' },
          { key: 'D', text: '0.32 m/s' }
        ],
        answer: 'A',
        wrongTip: '某点瞬时速度近似等于相邻两点间的平均速度，要用 AC 段除以 2T。',
        rightTip: 'v_B = (AB + BC)/(2T) = 5.60 cm ÷ 0.2 s = 28 cm/s = 0.28 m/s。',
        answerText: 'A',
        analysis:
          '在匀变速直线运动中，某段时间中间时刻的瞬时速度等于这段时间的平均速度。B 点是 AC 段的中间时刻，所以 v_B = AC/(2T) = (2.40 + 3.20)×10⁻² m ÷ (2 × 0.1 s) = 0.056 m ÷ 0.2 s = 0.28 m/s，A 正确。',
        steps: [
          '① 明确 B 点是 A、C 两点的中间时刻，AC 段对应时间 2T。',
          '② 计算 AC 段位移：AC = AB + BC = 2.40 cm + 3.20 cm = 5.60 cm = 0.056 m。',
          '③ 计算时间：2T = 0.2 s。',
          '④ 求 B 点速度：v_B = AC/(2T) = 0.056 m ÷ 0.2 s = 0.28 m/s。'
        ],
        method: '纸带求某点瞬时速度：取该点前后相邻的两段位移之和，除以总时间（2T）；求加速度用逐差法或 v-t 图像斜率。注意 cm 换算成 m。',
        formula: 'v_B = (x_AB + x_BC)/(2T)',
        diagramLabel: '纸带上 A、B、C 三点',
        diagram: svg(`${BG}
          <rect x="70" y="105" width="500" height="48" rx="8" class="lc-panel" stroke-width="2"/>
          <circle cx="150" cy="129" r="7" class="lc-blue"/>
          <circle cx="290" cy="129" r="7" class="lc-amber"/>
          <circle cx="450" cy="129" r="7" class="lc-green"/>
          <text x="150" y="92" text-anchor="middle" font-size="12" class="lc-blue">A</text>
          <text x="290" y="92" text-anchor="middle" font-size="12" class="lc-amber">B</text>
          <text x="450" y="92" text-anchor="middle" font-size="12" class="lc-green">C</text>
          <line x1="150" y1="180" x2="290" y2="180" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="220" y="198" text-anchor="middle" font-size="12" class="lc-blue">AB = 2.40 cm</text>
          <line x1="290" y1="180" x2="450" y2="180" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="370" y="198" text-anchor="middle" font-size="12" class="lc-green">BC = 3.20 cm</text>
          <text x="470" y="126" font-size="12" class="lc-amber">T = 0.1 s</text>`)
      }
    }
  ],
  acceleration: [
    {
      key: 'acc-dir',
      label: '例 1 · 加速度的方向与计算',
      panel: {
        title: '例 1（单选）',
        quizTitle: '足球以 8 m/s 的速度水平向右飞来，运动员踢球后足球以 12 m/s 的速度水平向左飞出。脚与球接触时间为 0.2 s，则足球在这段时间内的平均加速度大小和方向为（　　）',
        options: [
          { key: 'A', text: '100 m/s²，方向向左' },
          { key: 'B', text: '100 m/s²，方向向右' },
          { key: 'C', text: '20 m/s²，方向向左' },
          { key: 'D', text: '40 m/s²，方向向左' }
        ],
        answer: 'A',
        wrongTip: '加速度方向与速度变化量 Δv 方向相同；必须先规定正方向，用带符号的速度计算 Δv。',
        rightTip: '取向右为正：v₀ = +8 m/s，v = −12 m/s，Δv = −20 m/s，a = Δv/Δt = −100 m/s²，方向向左。',
        answerText: 'A',
        analysis:
          '取水平向右为正方向，则初速度 v₀ = +8 m/s，末速度 v = −12 m/s，速度变化量 Δv = v − v₀ = −12 − 8 = −20 m/s，负号表示方向向左。平均加速度 a = Δv/Δt = −20/0.2 m/s² = −100 m/s²，大小为 100 m/s²，方向向左，A 正确。',
        steps: [
          '① 规定正方向：取水平向右为正方向。',
          '② 写出初、末速度：v₀ = +8 m/s，v = −12 m/s（向左为负）。',
          '③ 求速度变化量：Δv = v − v₀ = −12 − 8 = −20 m/s。',
          '④ 求加速度：a = Δv/Δt = −20 ÷ 0.2 = −100 m/s²，方向向左。'
        ],
        method: '加速度是矢量，a 的方向由 Δv 的方向决定，与初、末速度方向无必然联系；一维问题先规定正方向，把矢量运算转化为带符号的代数运算。',
        formula: 'a = Δv/Δt = (v − v₀)/Δt',
        diagramLabel: '足球被踢前后速度方向相反',
        diagram: svg(`${BG}
          <circle cx="170" cy="110" r="22" class="lc-blue" opacity="0.85"/>
          <text x="170" y="115" text-anchor="middle" font-size="12" fill="#0b1220">足球</text>
          <line x1="210" y1="110" x2="330" y2="110" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="270" y="92" text-anchor="middle" font-size="12" class="lc-blue">v₀ = 8 m/s（向右）</text>
          <circle cx="470" cy="110" r="22" class="lc-green" opacity="0.85"/>
          <text x="470" y="115" text-anchor="middle" font-size="12" fill="#0b1220">足球</text>
          <line x1="440" y1="110" x2="300" y2="110" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="370" y="156" text-anchor="middle" font-size="12" class="lc-green">v = 12 m/s（向左）</text>
          <text x="320" y="196" text-anchor="middle" font-size="12" class="lc-amber">取向右为正：Δv = −12 − 8 = −20 m/s，a = −100 m/s²</text>`)
      }
    },
    {
      key: 'acc-relation',
      label: '例 2 · 速度与加速度的关系',
      panel: {
        title: '例 2（多选）',
        quizTitle: '关于速度和加速度的关系，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '物体速度变化量越大，加速度一定越大' },
          { key: 'B', text: '物体速度为零时，加速度可能不为零' },
          { key: 'C', text: '加速度方向保持不变，速度方向也一定保持不变' },
          { key: 'D', text: '加速度大小逐渐减小，速度可能逐渐增大' }
        ],
        answer: 'BD',
        multiple: true,
        wrongTip: '加速度大小由 Δv/Δt 决定，与速度大小、速度变化量大小都无必然联系。',
        rightTip: '速度为零时加速度可以不为零（如竖直上抛最高点）；a 与 v 同向时，a 减小速度仍在增大。',
        answerText: 'BD',
        analysis:
          '加速度 a = Δv/Δt，速度变化量大但时间长时加速度不一定大，A 错误；物体速度为零时加速度可以不为零，如竖直上抛到达最高点的瞬间，B 正确；加速度方向不变时，若 a 与 v 反向，物体减速到零后可能反向加速，速度方向会改变，C 错误；当 a 与 v 同向时，即使 a 逐渐减小，速度仍在逐渐增大，D 正确。',
        steps: [
          '① 区分“速度变化量 Δv”与“速度变化快慢 a”：a 还与时间 Δt 有关，A 错。',
          '② 举反例：竖直上抛最高点 v = 0，但 a = g ≠ 0，B 对。',
          '③ 若 a 与 v 反向，物体减速到零后继续受同向 a，会反向加速，速度方向改变，C 错。',
          '④ a 与 v 同向时物体加速，a 减小只表示加速变慢，速度仍在增大，D 对。'
        ],
        method: '判断加速还是减速只看 a 与 v 的方向关系：同向加速、反向减速；a 的大小变化只影响速度变化的快慢，不能决定速度增大还是减小。',
        diagramLabel: 'a 与 v 同向、反向时的速度变化',
        diagram: svg(`${BG}
          <text x="60" y="62" font-size="13" class="lc-blue">a 与 v 同向（加速）</text>
          <circle cx="100" cy="110" r="16" class="lc-blue"/>
          <line x1="120" y1="110" x2="250" y2="110" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <line x1="120" y1="134" x2="230" y2="134" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="182" y="98" text-anchor="middle" font-size="11" class="lc-blue">v</text>
          <text x="182" y="154" text-anchor="middle" font-size="11" class="lc-green">a</text>
          <text x="60" y="190" font-size="12" class="lc-muted">a 减小，v 仍增大</text>
          <line x1="320" y1="40" x2="320" y2="190" class="lc-grid" stroke-width="1"/>
          <text x="360" y="62" font-size="13" class="lc-orange">a 与 v 反向（减速）</text>
          <circle cx="400" cy="110" r="16" class="lc-blue"/>
          <line x1="420" y1="110" x2="550" y2="110" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <line x1="396" y1="134" x2="300" y2="134" class="lc-orange-s lc-arrow" marker-end="url(#lca-orange)"/>
          <text x="486" y="98" text-anchor="middle" font-size="11" class="lc-blue">v</text>
          <text x="350" y="154" text-anchor="middle" font-size="11" class="lc-orange">a</text>
          <text x="360" y="190" font-size="12" class="lc-muted">速度先减小到 0，可能反向</text>`)
      }
    },
    {
      key: 'acc-sign',
      label: '例 3 · 加速度方向与加减速判断',
      panel: {
        title: '例 3（多选）',
        quizTitle: '汽车正以 10 m/s 的速度向东行驶，某时刻起汽车具有大小为 2 m/s² 的加速度。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '若加速度方向向东，汽车做加速运动' },
          { key: 'B', text: '若加速度方向向东，汽车做减速运动' },
          { key: 'C', text: '若加速度方向向西，汽车做加速运动' },
          { key: 'D', text: '若加速度方向向西，汽车可能先减速后反向加速' }
        ],
        answer: 'AD',
        multiple: true,
        wrongTip: '加速还是减速看加速度方向与速度方向是否相同，与加速度的正负号本身无关。',
        rightTip: 'a 向东与 v 同向 → 加速；a 向西与 v 反向 → 先减速，若持续足够久会停下后反向加速。',
        answerText: 'AD',
        analysis:
          '汽车速度方向向东。若加速度向东，a 与 v 同向，汽车做加速运动，A 正确、B 错误；若加速度向西，a 与 v 反向，汽车做减速运动，C 错误；若加速度一直向西，汽车减速到零后会向西反向加速，D 正确。',
        steps: [
          '① 确定速度方向：向东。',
          '② a 向东时与 v 同向 → 加速，A 对、B 错。',
          '③ a 向西时与 v 反向 → 先减速，C 错。',
          '④ 若 a 持续存在，汽车速度减为零后继续向西加速，D 对。'
        ],
        method: '匀变速直线运动中，a 与 v 同向加速、反向减速；这里的“同向/反向”是相对速度方向而言，不是看 a 在坐标系中的正负。',
        diagramLabel: '同一速度、不同加速度方向时的运动情况',
        diagram: svg(`${BG}
          <rect x="90" y="70" width="140" height="48" rx="10" class="lc-blue" opacity="0.85"/>
          <text x="160" y="100" text-anchor="middle" font-size="13" fill="#0b1220">汽车 v 向东</text>
          <line x1="240" y1="94" x2="310" y2="94" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <line x1="100" y1="154" x2="230" y2="154" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="100" y="180" font-size="12" class="lc-green">a 向东：加速</text>
          <line x1="360" y1="154" x2="230" y2="154" class="lc-orange-s lc-arrow" marker-end="url(#lca-orange)"/>
          <text x="360" y="180" font-size="12" class="lc-orange">a 向西：先减速，可反向加速</text>
          <text x="370" y="96" font-size="12" class="lc-muted">判断依据：a 与 v 是否同向</text>`)
      }
    }
  ]
}
