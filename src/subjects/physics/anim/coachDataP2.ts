import type { CoachTab } from './coachKit'
import { svg, BG } from './coachKit'

export const coachDataP2: Record<string, CoachTab[]> = {
  'paper-tape': [
    {
      key: 'tape-device',
      label: '例 1 · 打点计时器与操作',
      panel: {
        title: '例 1（多选）',
        quizTitle: '在“探究小车速度随时间变化的规律”实验中，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '电磁打点计时器使用低压交流电源' },
          { key: 'B', text: '电火花计时器使用 220 V 交流电源' },
          { key: 'C', text: '实验时应先释放小车，再接通电源' },
          { key: 'D', text: '电源频率为 50 Hz 时，打点周期为 0.02 s' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '打点计时器使用交流电源，实验操作必须先接通电源、后释放小车。',
        rightTip: '电磁打点计时器用低压交流电，电火花计时器用 220 V 交流电；50 Hz 时周期 0.02 s；先通电后放纸带。',
        answerText: 'ABD',
        analysis:
          '电磁打点计时器使用低压交流电源，电火花计时器使用 220 V 交流电源，A、B 正确；实验时应先接通电源，待打点稳定后再释放小车，C 错误；电源频率 50 Hz 时，打点周期 T = 1/f = 0.02 s，D 正确。',
        steps: [
          '① 明确计时器类型与电源：电磁式用低压交流，电火花式用 220 V 交流，都用交流电而非直流电。',
          '② 操作顺序：先接通电源，再释放小车，保证纸带起点能记录小车的初状态。',
          '③ 打点周期 T = 1/f，f = 50 Hz 时 T = 0.02 s；若每 5 个时间间隔取一个计数点，则计数周期为 0.1 s。',
          '④ 对照选项判断：A、B、D 正确，C 错误。'
        ],
        method: '实验操作口诀：先通电、后放车；选纸带时挑点迹清晰且分布均匀的；计数周期要按实际间隔数计算，不能一律用 0.02 s。',
        diagramLabel: '打点计时器与纸带',
        diagram: svg(`${BG}
          <rect x="120" y="70" width="400" height="70" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="320" y="96" text-anchor="middle" font-size="13" class="lc-text">打点计时器（交流电源）</text>
          <line x1="520" y1="105" x2="590" y2="105" class="lc-blue-s" stroke-width="4"/>
          <text x="320" y="130" text-anchor="middle" font-size="12" class="lc-muted">纸带从限位孔中穿过，小车带动纸带运动</text>
          <circle cx="180" cy="176" r="8" class="lc-dot"/>
          <circle cx="220" cy="176" r="8" class="lc-dot"/>
          <circle cx="264" cy="176" r="8" class="lc-dot"/>
          <circle cx="314" cy="176" r="8" class="lc-dot"/>
          <text x="250" y="202" text-anchor="middle" font-size="12" class="lc-amber">点迹间距变大 → 小车加速</text>`)
      }
    },
    {
      key: 'tape-accel',
      label: '例 2 · 逐差法求加速度',
      panel: {
        title: '例 2（单选）',
        quizTitle: '纸带上每 5 个时间间隔取一个计数点，相邻计数点间距依次为 x₁ = 1.20 cm、x₂ = 1.60 cm、x₃ = 2.00 cm、x₄ = 2.40 cm、x₅ = 2.80 cm、x₆ = 3.20 cm。电源频率 50 Hz，则小车的加速度约为（　　）',
        options: [
          { key: 'A', text: '0.40 m/s²' },
          { key: 'B', text: '4.0 m/s²' },
          { key: 'C', text: '0.80 m/s²' },
          { key: 'D', text: '0.20 m/s²' }
        ],
        answer: 'A',
        wrongTip: '每 5 个时间间隔取一个计数点，T = 5 × 0.02 s = 0.1 s；代入逐差法前先把 cm 化为 m。',
        rightTip: 'a = [(x₄+x₅+x₆) − (x₁+x₂+x₃)]/(9T²) = 0.036 m ÷ (9 × 0.01 s²) = 0.40 m/s²。',
        answerText: 'A',
        analysis:
          '相邻计数点间的时间间隔 T = 5 × 0.02 s = 0.1 s。由逐差法 a = [(x₄ + x₅ + x₆) − (x₁ + x₂ + x₃)]/(9T²)，分母 9T² = 0.09 s²；分子 = (2.40 + 2.80 + 3.20) cm − (1.20 + 1.60 + 2.00) cm = 8.40 cm − 4.80 cm = 3.60 cm = 0.036 m。所以 a = 0.036/0.09 m/s² = 0.40 m/s²，A 正确。',
        steps: [
          '① 求计数周期：T = 5 × 0.02 s = 0.1 s，注意不是 0.02 s。',
          '② 用逐差法把六段分成两组：a = [(x₄+x₅+x₆) − (x₁+x₂+x₃)]/(9T²)。',
          '③ 代入数据并统一单位：分子 = 3.60 cm = 0.036 m，9T² = 0.09 s²。',
          '④ 计算得 a = 0.036/0.09 = 0.40 m/s²。'
        ],
        method: '逐差法充分利用全部数据、减小偶然误差：六段用 (x₄+x₅+x₆−x₁−x₂−x₃)/(9T²)；奇数段可舍去中间一段或最小的一段，再按相同思路分组。',
        formula: 'a = [(x₄ + x₅ + x₆) − (x₁ + x₂ + x₃)] / (9T²)',
        diagramLabel: '六段纸带与逐差法分组',
        diagram: svg(`${BG}
          <rect x="70" y="78" width="500" height="46" rx="8" class="lc-panel" stroke-width="2"/>
          ${[0, 1, 2, 3, 4, 5, 6].map((i, idx) => `<circle cx="${150 + idx * 65 + idx * 0}" cy="101" r="5" class="lc-dot"/>`).join('')}
          <text x="320" y="62" text-anchor="middle" font-size="12" class="lc-text">x₁ = 1.20，x₂ = 1.60，…，x₆ = 3.20 cm</text>
          <line x1="90" y1="156" x2="300" y2="156" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="195" y="146" text-anchor="middle" font-size="12" class="lc-blue">前三段之和 4.80 cm</text>
          <line x1="340" y1="190" x2="550" y2="190" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="445" y="180" text-anchor="middle" font-size="12" class="lc-green">后三段之和 8.40 cm</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-amber">T = 0.1 s，a = (8.40 − 4.80) cm ÷ (9 × 0.1² s²) = 0.40 m/s²</text>`)
      }
    },
    {
      key: 'tape-graph',
      label: '例 3 · 数据处理与 v-t 图像',
      panel: {
        title: '例 3（多选）',
        quizTitle: '根据实验数据作出的小车 v-t 图像是一条倾斜直线（纵轴截距大于零）。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: 'v-t 图线为倾斜直线，说明小车做匀变速直线运动' },
          { key: 'B', text: 'v-t 图线在纵轴上有截距，说明计时开始时小车速度为零' },
          { key: 'C', text: 'v-t 图线的斜率表示加速度' },
          { key: 'D', text: '求加速度时应在图线上取相距较近的两点计算斜率，以减小误差' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: 'v-t 图像的纵轴截距表示计时起点的初速度；取点求斜率时应选相距较远的两点。',
        rightTip: '倾斜直线表示速度随时间均匀变化，是匀变速直线运动；斜率等于加速度；纵截距是初速度。',
        answerText: 'AC',
        analysis:
          'v-t 图像为倾斜直线，说明速度随时间均匀变化，加速度不变，小车做匀变速直线运动，A 正确；图线在纵轴上的截距表示计时开始时的速度，截距大于零说明初速度不为零，B 错误；v-t 图线斜率表示加速度，C 正确；求斜率应取图线上相距较远的两点，以减小读数误差，D 错误。',
        steps: [
          '① 看清图像类型：是 v-t 图像，纵轴是速度，横轴是时间。',
          '② 图线为倾斜直线 → 斜率恒定 → 加速度恒定 → 匀变速直线运动，A 对。',
          '③ 纵轴截距是 t = 0 时的速度（初速度），大于零表示初速度不为零，B 错。',
          '④ 斜率表示加速度，C 对；求斜率取相距较远的两点可减小误差，D 错。'
        ],
        method: '图像法处理实验数据：先明确坐标轴物理量，再理解斜率、截距、交点的意义；描点连线时让尽量多的点落在直线上，其余点均匀分布在两侧；求斜率选相距较远的两点。',
        formula: 'v-t 图像：斜率 = 加速度；纵截距 = 初速度；面积 = 位移',
        diagramLabel: 'v-t 图线：倾斜直线与纵轴截距',
        diagram: svg(`${BG}
          <line x1="80" y1="175" x2="570" y2="175" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="80" y1="175" x2="80" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="582" y="179" font-size="12" class="lc-text">t/s</text>
          <text x="70" y="34" text-anchor="end" font-size="12" class="lc-text">v/(m·s⁻¹)</text>
          <line x1="80" y1="120" x2="500" y2="58" class="lc-blue-s" stroke-width="3"/>
          <circle cx="80" cy="120" r="6" class="lc-amber"/>
          <line x1="80" y1="120" x2="80" y2="175" class="lc-orange-s lc-dash" stroke-width="1.5"/>
          <text x="96" y="114" font-size="12" class="lc-amber">纵截距 v₀</text>
          <text x="250" y="110" font-size="12" class="lc-blue">斜率 k = Δv/Δt = a</text>
          <line x1="170" y1="120" x2="390" y2="120" class="lc-grid" stroke-width="1"/>
          <line x1="390" y1="68" x2="390" y2="175" class="lc-grid lc-dash" stroke-width="1"/>
          <text x="470" y="120" font-size="12" class="lc-muted">取相距较远两点</text>`)
      }
    }
  ],
  'velocity-time': [
    {
      key: 'vt-brake',
      label: '例 1 · 速度公式与刹车问题',
      panel: {
        title: '例 1（单选）',
        quizTitle: '汽车以 20 m/s 的速度在平直公路上行驶，紧急刹车时加速度大小为 5 m/s²。刹车后 6 s 内汽车的位移为（　　）',
        options: [
          { key: 'A', text: '40 m' },
          { key: 'B', text: '30 m' },
          { key: 'C', text: '60 m' },
          { key: 'D', text: '50 m' }
        ],
        answer: 'A',
        wrongTip: '刹车问题先判断何时停止：t₀ = v₀/|a| = 4 s < 6 s，汽车 4 s 后已停止。',
        rightTip: '4 s 内位移 x = v₀t₀ + ½at₀² = 20×4 − ½×5×16 = 40 m，之后静止。',
        answerText: 'A',
        analysis:
          '汽车刹车到停止所用时间 t₀ = v₀/|a| = 20/5 s = 4 s，说明 4 s 末汽车已停止，6 s 内位移与 4 s 内位移相同。取初速度方向为正，x = v₀t₀ + ½at₀² = 20×4 m + ½×(−5)×4² m = 80 m − 40 m = 40 m，A 正确。若盲目代入 6 s 得 x = 20×6 − ½×5×36 = 30 m，是错误的。',
        steps: [
          '① 判断刹车时间：0 = v₀ + at₀ → t₀ = 20/5 = 4 s，小于 6 s，汽车会提前停下。',
          '② 取初速度方向为正，a = −5 m/s²，实际运动时间取 t₀ = 4 s。',
          '③ 代入位移公式：x = 20×4 + ½×(−5)×4² = 80 − 40 = 40 m。',
          '④ 4 s 后汽车静止，6 s 内位移仍为 40 m。'
        ],
        method: '刹车类问题三步：先求停止时间 t₀ = v₀/|a|；再比较题目给定时间与 t₀；最后按实际运动时间代入公式，不能把停止后的时间也代入。',
        formula: 't₀ = v₀/|a|；x = v₀t₀ − ½|a|t₀² = v₀²/(2|a|)',
        diagramLabel: 'v-t 图像：4 s 时速度减为零，之后保持静止',
        diagram: svg(`${BG}
          <line x1="80" y1="170" x2="570" y2="170" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="80" y1="170" x2="80" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="582" y="174" font-size="12" class="lc-text">t/s</text>
          <text x="70" y="34" text-anchor="end" font-size="12" class="lc-text">v/(m·s⁻¹)</text>
          <line x1="80" y1="60" x2="320" y2="170" class="lc-blue-s" stroke-width="3"/>
          <line x1="320" y1="170" x2="530" y2="170" class="lc-blue-s" stroke-width="3" stroke-dasharray="8 5"/>
          <text x="160" y="100" font-size="12" class="lc-blue">v = 20 − 5t</text>
          <line x1="320" y1="170" x2="320" y2="48" class="lc-amber-s lc-dash" stroke-width="1.5"/>
          <text x="320" y="40" text-anchor="middle" font-size="12" class="lc-amber">t₀ = 4 s</text>
          <polygon points="80,170 80,60 320,170" class="lc-amber" opacity="0.18"/>
          <text x="190" y="152" text-anchor="middle" font-size="12" class="lc-amber">面积 = 40 m</text>
          <text x="430" y="196" text-anchor="middle" font-size="12" class="lc-muted">4 s 后静止，6 s 内位移仍为 40 m</text>`)
      }
    },
    {
      key: 'vt-graph',
      label: '例 2 · v-t 图像斜率与面积',
      panel: {
        title: '例 2（单选）',
        quizTitle: '一物体沿直线运动的 v-t 图像为：0~4 s 内速度由 0 均匀增大到 8 m/s，4~6 s 内速度由 8 m/s 均匀减小到 0。则 0~6 s 内物体的位移和 0~4 s 内的加速度分别为（　　）',
        options: [
          { key: 'A', text: '24 m，2 m/s²' },
          { key: 'B', text: '24 m，4 m/s²' },
          { key: 'C', text: '12 m，2 m/s²' },
          { key: 'D', text: '48 m，2 m/s²' }
        ],
        answer: 'A',
        wrongTip: '位移等于 v-t 图线与时间轴围成的面积；加速度等于图线斜率。',
        rightTip: '面积 = ½×4×8 + ½×2×8 = 24 m；0~4 s 斜率 = 8/4 = 2 m/s²。',
        answerText: 'A',
        analysis:
          '0~4 s 图线为过原点的倾斜直线，斜率 a₁ = Δv/Δt = 8/4 m/s² = 2 m/s²；4~6 s 斜率 a₂ = (0 − 8)/2 m/s² = −4 m/s²。0~6 s 内图线与时间轴围成两个三角形，面积 x = ½×4×8 m + ½×2×8 m = 16 m + 8 m = 24 m，A 正确。',
        steps: [
          '① 0~4 s：图线斜率 a₁ = (8 − 0)/4 = 2 m/s²。',
          '② 4~6 s：图线斜率 a₂ = (0 − 8)/2 = −4 m/s²，负号表示加速度方向与正方向相反。',
          '③ 位移等于总面积：前段三角形面积 ½×4×8 = 16 m，后段 ½×2×8 = 8 m。',
          '④ 总位移 x = 16 m + 8 m = 24 m。'
        ],
        method: 'v-t 图像“斜率看加速度，面积看位移”：图线在时间轴上方面积为正位移，下方为负位移；分段图像的位移要分别求面积再代数相加。',
        formula: 'a = 斜率 = Δv/Δt；x = 图线与 t 轴围成的面积',
        diagramLabel: '0~4 s 加速、4~6 s 减速的 v-t 图像',
        diagram: svg(`${BG}
          <line x1="80" y1="170" x2="570" y2="170" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="80" y1="170" x2="80" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="582" y="174" font-size="12" class="lc-text">t/s</text>
          <text x="70" y="34" text-anchor="end" font-size="12" class="lc-text">v/(m·s⁻¹)</text>
          <polygon points="80,170 380,50 480,170" class="lc-blue" opacity="0.2"/>
          <polyline points="80,170 380,50 480,170" fill="none" class="lc-blue-s" stroke-width="3"/>
          <line x1="380" y1="50" x2="380" y2="170" class="lc-amber-s lc-dash" stroke-width="1.5"/>
          <text x="380" y="40" text-anchor="middle" font-size="12" class="lc-amber">v = 8 m/s，t = 4 s</text>
          <text x="190" y="120" font-size="12" class="lc-blue">a₁ = 2 m/s²</text>
          <text x="430" y="110" font-size="12" class="lc-orange">a₂ = −4 m/s²</text>
          <text x="245" y="152" text-anchor="middle" font-size="12" class="lc-amber">总面积 = 24 m</text>`)
      }
    },
    {
      key: 'vt-return',
      label: '例 3 · 往返运动与正负方向',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一物体沿直线运动：0~2 s 内以 4 m/s 向东匀速运动，2~3 s 内静止，3~5 s 内以 2 m/s 向西匀速运动。0~5 s 内物体的位移和路程分别为（　　）',
        options: [
          { key: 'A', text: '位移 4 m 向东，路程 12 m' },
          { key: 'B', text: '位移 12 m 向东，路程 4 m' },
          { key: 'C', text: '位移 4 m 向西，路程 12 m' },
          { key: 'D', text: '位移 8 m 向东，路程 8 m' }
        ],
        answer: 'A',
        wrongTip: '位移是矢量，往返运动要把正、负方向的位移代数相加；路程是标量，各段长度直接相加。',
        rightTip: '0~2 s 向东 8 m，3~5 s 向西 4 m，位移 4 m 向东；路程 8 + 4 = 12 m。',
        answerText: 'A',
        analysis:
          '取向东为正方向。0~2 s 位移 x₁ = 4×2 m = 8 m；2~3 s 位移 0；3~5 s 位移 x₂ = −2×2 m = −4 m。总位移 x = 8 m + (−4 m) = 4 m，方向向东；总路程 s = 8 m + 4 m = 12 m，A 正确。',
        steps: [
          '① 规定向东为正方向，分段列出速度和时间：v₁ = +4 m/s，t₁ = 2 s；v₂ = 0，t₂ = 1 s；v₃ = −2 m/s，t₃ = 2 s。',
          '② 分段求位移：x₁ = +8 m，x₂ = 0，x₃ = −4 m。',
          '③ 总位移 x = 8 + 0 − 4 = 4 m，正号表示方向向东。',
          '④ 总路程 s = |8| + 0 + |−4| = 12 m。'
        ],
        method: '既有正向又有反向的直线运动，分段求位移时带正负号，总位移代数相加；路程取各段绝对值之和。也可画 v-t 图像，用“面积正负”求位移。',
        diagramLabel: '分段运动示意：向东 8 m 再向西 4 m',
        diagram: svg(`${BG}
          <line x1="70" y1="110" x2="580" y2="110" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="590" y="114" font-size="12" class="lc-text">向东</text>
          <rect x="100" y="88" width="70" height="44" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="135" y="116" text-anchor="middle" font-size="12" fill="#0b1220">物体</text>
          <line x1="185" y1="110" x2="420" y2="110" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="300" y="94" text-anchor="middle" font-size="12" class="lc-blue">0~2 s：向东 8 m</text>
          <line x1="420" y1="148" x2="310" y2="148" class="lc-orange-s lc-arrow" marker-end="url(#lca-orange)"/>
          <text x="365" y="172" text-anchor="middle" font-size="12" class="lc-orange">3~5 s：向西 4 m</text>
          <text x="320" y="200" text-anchor="middle" font-size="12" class="lc-amber">总位移 4 m 向东；总路程 12 m</text>`)
      }
    }
  ],
  'displacement-time': [
    {
      key: 'dt-basic',
      label: '例 1 · 位移公式与第 n 秒位移',
      panel: {
        title: '例 1（单选）',
        quizTitle: '一物体从静止开始以 2 m/s² 的加速度做匀加速直线运动，则物体在前 3 s 内的位移和第 3 s 内的位移分别为（　　）',
        options: [
          { key: 'A', text: '9 m，5 m' },
          { key: 'B', text: '9 m，9 m' },
          { key: 'C', text: '5 m，9 m' },
          { key: 'D', text: '9 m，3 m' }
        ],
        answer: 'A',
        wrongTip: '“前 3 s 内”是 0~3 s 的位移，“第 3 s 内”是 2~3 s 的位移，两者不同。',
        rightTip: '前 3 s：x₃ = ½×2×3² = 9 m；前 2 s：x₂ = ½×2×2² = 4 m；第 3 s：x₃ − x₂ = 5 m。',
        answerText: 'A',
        analysis:
          '由 x = ½at² 得前 3 s 内位移 x₃ = ½×2×3² m = 9 m；前 2 s 内位移 x₂ = ½×2×2² m = 4 m。第 3 s 内的位移等于前 3 s 与前 2 s 位移之差：x_Ⅲ = x₃ − x₂ = 9 m − 4 m = 5 m，A 正确。',
        steps: [
          '① 明确初速度 v₀ = 0，加速度 a = 2 m/s²，使用 x = ½at²。',
          '② 求前 3 s 位移：x₃ = ½×2×3² = 9 m。',
          '③ 求前 2 s 位移：x₂ = ½×2×2² = 4 m。',
          '④ 第 3 s 内位移 = x₃ − x₂ = 9 − 4 = 5 m。'
        ],
        method: '“前 n s 内”直接用 0~n s 求位移；“第 n s 内”用前 n s 位移减去前 (n−1) s 位移。初速度为零的匀加速运动，连续相等时间内的位移之比为 1 : 3 : 5 : …，第 3 s 位移应为 1 份的 5 倍，与 5 m 吻合。',
        formula: 'x = v₀t + ½at²；初速度为零时连续相等时间内位移比 1 : 3 : 5 : …',
        diagramLabel: '0~3 s 各秒内的位移比',
        diagram: svg(`${BG}
          <line x1="60" y1="150" x2="580" y2="150" class="lc-axis" stroke-width="3"/>
          ${[0, 1, 2, 3].map((n, i) => `<line x1="${90 + i * 160}" y1="140" x2="${90 + i * 160}" y2="160" class="lc-axis" stroke-width="2"/><text x="${90 + i * 160}" y="178" text-anchor="middle" font-size="12" class="lc-text">${n} s</text>`).join('')}
          <rect x="90" y="90" width="110" height="34" rx="6" class="lc-green" opacity="0.85"/>
          <text x="145" y="112" text-anchor="middle" font-size="12" fill="#0b1220">第 1 s：1 m</text>
          <rect x="250" y="90" width="150" height="34" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="325" y="112" text-anchor="middle" font-size="12" fill="#0b1220">第 2 s：3 m</text>
          <rect x="410" y="90" width="160" height="34" rx="6" class="lc-amber" opacity="0.9"/>
          <text x="490" y="112" text-anchor="middle" font-size="12" fill="#0b1220">第 3 s：5 m</text>
          <text x="320" y="204" text-anchor="middle" font-size="12" class="lc-amber">前 3 s 总位移 = 1 + 3 + 5 = 9 m</text>`)
      }
    },
    {
      key: 'dt-avg',
      label: '例 2 · 平均速度与速度位移公式',
      panel: {
        title: '例 2（单选）',
        quizTitle: '一物体做匀加速直线运动，初速度为 2 m/s，末速度为 8 m/s，历时 3 s。该物体在这 3 s 内的位移和加速度分别为（　　）',
        options: [
          { key: 'A', text: '15 m，2 m/s²' },
          { key: 'B', text: '15 m，3 m/s²' },
          { key: 'C', text: '18 m，2 m/s²' },
          { key: 'D', text: '12 m，2 m/s²' }
        ],
        answer: 'A',
        wrongTip: '匀变速直线运动的平均速度等于初、末速度的平均值，位移 x = v̄t。',
        rightTip: 'v̄ = (2 + 8)/2 = 5 m/s，x = 5×3 = 15 m；a = (8 − 2)/3 = 2 m/s²。',
        answerText: 'A',
        analysis:
          '匀变速直线运动的平均速度 v̄ = (v₀ + v)/2 = (2 + 8)/2 m/s = 5 m/s，位移 x = v̄t = 5×3 m = 15 m；由 v = v₀ + at 得 a = (v − v₀)/t = (8 − 2)/3 m/s² = 2 m/s²，A 正确。',
        steps: [
          '① 确定已知量：v₀ = 2 m/s，v = 8 m/s，t = 3 s。',
          '② 由速度公式求加速度：a = (v − v₀)/t = (8 − 2)/3 = 2 m/s²。',
          '③ 求平均速度：v̄ = (v₀ + v)/2 = (2 + 8)/2 = 5 m/s。',
          '④ 求位移：x = v̄t = 5×3 = 15 m（也可用 x = v₀t + ½at² = 2×3 + ½×2×9 = 15 m 验证）。'
        ],
        method: '匀变速直线运动不含时间的公式 v² − v₀² = 2ax 与平均速度公式 v̄ = (v₀+v)/2 配合使用，可快速求解位移；注意这些公式只适用于匀变速直线运动。',
        formula: 'v̄ = (v₀ + v)/2；x = v̄t；v² − v₀² = 2ax',
        diagramLabel: '匀加速直线运动：初速度、末速度与位移',
        diagram: svg(`${BG}
          <line x1="80" y1="120" x2="560" y2="120" class="lc-axis" stroke-width="3"/>
          <circle cx="120" cy="120" r="10" class="lc-blue"/>
          <circle cx="480" cy="120" r="10" class="lc-green"/>
          <line x1="140" y1="120" x2="260" y2="120" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="130" y="94" text-anchor="middle" font-size="12" class="lc-blue">v₀ = 2 m/s</text>
          <line x1="500" y1="120" x2="600" y2="120" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="530" y="94" text-anchor="middle" font-size="12" class="lc-green">v = 8 m/s</text>
          <text x="300" y="76" text-anchor="middle" font-size="12" class="lc-amber">t = 3 s，a = 2 m/s²</text>
          <text x="300" y="176" text-anchor="middle" font-size="12" class="lc-text">v̄ = (2 + 8)/2 = 5 m/s，x = v̄t = 15 m</text>`)
      }
    },
    {
      key: 'dt-reverse',
      label: '例 3 · 逆向思维求最后一段位移',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一物体以 10 m/s 的初速度做匀减速直线运动，加速度大小为 2 m/s²，速度减为零后停止运动。物体在停止前最后 2 s 内的位移为（　　）',
        options: [
          { key: 'A', text: '4 m' },
          { key: 'B', text: '8 m' },
          { key: 'C', text: '16 m' },
          { key: 'D', text: '20 m' }
        ],
        answer: 'A',
        wrongTip: '匀减速到停止的最后一秒/最后几秒，可逆向看作初速度为零的匀加速运动，加速度大小不变。',
        rightTip: '逆向看：初速度为 0，a = 2 m/s²，2 s 内 x = ½×2×2² = 4 m。',
        answerText: 'A',
        analysis:
          '物体减速到停止的过程，逆向看作初速度为零、加速度大小为 2 m/s² 的匀加速直线运动。停止前最后 2 s 内的位移与逆向加速前 2 s 内的位移相等：x = ½at² = ½×2×2² m = 4 m，A 正确。也可先求总时间 t₀ = 10/2 = 5 s，再用前 5 s 位移 25 m 减去前 3 s 位移 21 m 得 4 m。',
        steps: [
          '① 正向分析：初速度 10 m/s，加速度 −2 m/s²，停止时间 t₀ = 10/2 = 5 s。',
          '② 正向求前 5 s 位移 x₅ = 10×5 − ½×2×25 = 25 m；前 3 s 位移 x₃ = 10×3 − ½×2×9 = 21 m。',
          '③ 最后 2 s 位移 x = x₅ − x₃ = 25 m − 21 m = 4 m。',
          '④ 逆向验证：看作初速度为零、a = 2 m/s² 的匀加速，x = ½×2×2² = 4 m。'
        ],
        method: '末速度为零的匀减速直线运动，可逆向视为初速度为零的匀加速直线运动，连续相等时间内位移比变为 5 : 3 : 1（从停止往前数），许多问题可快速求解。',
        formula: '逆向：x = ½at²；连续相等时间内位移比 1 : 3 : 5 : …',
        diagramLabel: '逆向思维：停止前最后 2 s 的位移',
        diagram: svg(`${BG}
          <line x1="70" y1="120" x2="570" y2="120" class="lc-axis" stroke-width="3"/>
          <text x="90" y="102" font-size="12" class="lc-blue">正向：v₀ = 10 m/s → 停止</text>
          <line x1="510" y1="120" x2="360" y2="120" class="lc-orange-s lc-arrow" marker-end="url(#lca-orange)"/>
          <text x="430" y="148" text-anchor="middle" font-size="12" class="lc-orange">最后 2 s 位移 4 m</text>
          <line x1="120" y1="178" x2="230" y2="178" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="175" y="198" text-anchor="middle" font-size="12" class="lc-green">逆向：视为从静止以 a 加速 2 s → x = 4 m</text>`)
      }
    }
  ],
  'motion-images': [
    {
      key: 'img-xt',
      label: '例 1 · x-t 图像识别',
      panel: {
        title: '例 1（单选）',
        quizTitle: '一物体沿直线运动的 x-t 图像为：0~2 s 由 x = 0 均匀增加到 x = 4 m，2~4 s 保持 x = 4 m 不变，4~6 s 由 x = 4 m 均匀减小到 x = 0。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '0~2 s 匀速向东 2 m/s，2~4 s 静止，4~6 s 匀速向西 2 m/s' },
          { key: 'B', text: '0~2 s 匀加速向东，2~4 s 静止，4~6 s 匀减速向西' },
          { key: 'C', text: '0~6 s 内物体一直向东运动' },
          { key: 'D', text: '2~4 s 内物体做匀速直线运动' }
        ],
        answer: 'A',
        wrongTip: 'x-t 图像的斜率表示速度，倾斜直线是匀速直线运动，水平线是静止；不是轨迹。',
        rightTip: '三段斜率分别为 +2 m/s、0、−2 m/s，对应向东匀速、静止、向西匀速。',
        answerText: 'A',
        analysis:
          'x-t 图像的斜率表示速度。0~2 s 斜率 k₁ = (4 − 0)/2 m/s = 2 m/s，表示向东匀速运动；2~4 s 斜率为 0，表示静止；4~6 s 斜率 k₃ = (0 − 4)/2 m/s = −2 m/s，表示向西匀速运动。故 A 正确，B、C、D 错误。',
        steps: [
          '① 看清是 x-t 图像，斜率表示速度，不是加速度。',
          '② 0~2 s：斜率 +2 m/s，正向匀速；2~4 s：水平线，速度 0，静止。',
          '③ 4~6 s：斜率 −2 m/s，负向匀速（向西）。',
          '④ 三段均为直线，表示各段做匀速直线运动或静止，不是曲线运动。'
        ],
        method: 'x-t 图像“斜率看速度、截距看初位置、交点看相遇”；水平线表示静止，倾斜直线表示匀速，曲线表示变速。切勿把 x-t 图像当成运动轨迹。',
        diagramLabel: 'x-t 图像：匀速—静止—反向匀速',
        diagram: svg(`${BG}
          <line x1="80" y1="170" x2="570" y2="170" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="80" y1="170" x2="80" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="582" y="174" font-size="12" class="lc-text">t/s</text>
          <text x="70" y="34" text-anchor="end" font-size="12" class="lc-text">x/m</text>
          <polyline points="80,170 240,80 400,80 510,170" fill="none" class="lc-blue-s" stroke-width="3"/>
          <text x="150" y="118" font-size="12" class="lc-blue">斜率 = 2 m/s</text>
          <text x="320" y="66" text-anchor="middle" font-size="12" class="lc-muted">静止</text>
          <text x="460" y="118" font-size="12" class="lc-orange">斜率 = −2 m/s</text>`)
      }
    },
    {
      key: 'img-vt-area',
      label: '例 2 · v-t 图像面积与正负',
      panel: {
        title: '例 2（单选）',
        quizTitle: '一物体沿直线运动的 v-t 图像为：0~2 s 内 v = 4 m/s，2~4 s 内 v = −2 m/s（取初速度方向为正）。0~4 s 内物体的位移和路程分别为（　　）',
        options: [
          { key: 'A', text: '4 m，12 m' },
          { key: 'B', text: '12 m，4 m' },
          { key: 'C', text: '4 m，4 m' },
          { key: 'D', text: '0，12 m' }
        ],
        answer: 'A',
        wrongTip: 'v-t 图线在时间轴下方的面积为负位移，总位移是正、负面积的代数和；路程是面积绝对值之和。',
        rightTip: '正面积 4×2 = 8 m，负面积 −2×2 = −4 m，位移 8 − 4 = 4 m；路程 8 + 4 = 12 m。',
        answerText: 'A',
        analysis:
          '0~2 s 图线在时间轴上方，面积 x₁ = 4×2 m = 8 m（正位移）；2~4 s 图线在时间轴下方，面积 x₂ = −2×2 m = −4 m（负位移）。总位移 x = x₁ + x₂ = 8 m − 4 m = 4 m；总路程 s = |x₁| + |x₂| = 8 m + 4 m = 12 m，A 正确。',
        steps: [
          '① 0~2 s：图线与 t 轴围成矩形面积 4×2 = 8 m，位移为正。',
          '② 2~4 s：v = −2 m/s，面积大小 2×2 = 4 m，位移为 −4 m。',
          '③ 0~4 s 总位移 x = 8 + (−4) = 4 m。',
          '④ 总路程 s = 8 + 4 = 12 m，与位移不同。'
        ],
        method: 'v-t 图像求位移看面积代数和（t 轴上方为正、下方为负），求路程看面积绝对值之和；图像与运动轨迹无关，物体做直线运动只是先正向后反向。',
        diagramLabel: 'v-t 图像：t 轴上、下方面积分别表示正、负位移',
        diagram: svg(`${BG}
          <line x1="80" y1="120" x2="570" y2="120" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="80" y1="190" x2="80" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="582" y="124" font-size="12" class="lc-text">t/s</text>
          <text x="70" y="34" text-anchor="end" font-size="12" class="lc-text">v/(m·s⁻¹)</text>
          <line x1="80" y1="70" x2="280" y2="70" class="lc-blue-s" stroke-width="3"/>
          <line x1="280" y1="120" x2="280" y2="70" class="lc-blue-s lc-dash" stroke-width="1.5"/>
          <line x1="280" y1="160" x2="480" y2="160" class="lc-orange-s" stroke-width="3"/>
          <line x1="280" y1="120" x2="280" y2="160" class="lc-orange-s lc-dash" stroke-width="1.5"/>
          <rect x="80" y="70" width="200" height="50" class="lc-blue" opacity="0.2"/>
          <rect x="280" y="120" width="200" height="40" class="lc-orange" opacity="0.2"/>
          <text x="180" y="102" text-anchor="middle" font-size="12" class="lc-blue">+8 m</text>
          <text x="380" y="144" text-anchor="middle" font-size="12" class="lc-orange">−4 m</text>
          <text x="500" y="196" text-anchor="middle" font-size="12" class="lc-amber">位移 4 m，路程 12 m</text>`)
      }
    },
    {
      key: 'img-parabola',
      label: '例 3 · 图像与运动公式互译',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一质点沿直线运动，其位移与时间的关系为 x = 2t²（x 单位为 m，t 单位为 s）。则 t = 2 s 时质点的速度和加速度分别为（　　）',
        options: [
          { key: 'A', text: '8 m/s，4 m/s²' },
          { key: 'B', text: '4 m/s，2 m/s²' },
          { key: 'C', text: '8 m/s，2 m/s²' },
          { key: 'D', text: '16 m/s，4 m/s²' }
        ],
        answer: 'A',
        wrongTip: '与 x = v₀t + ½at² 对比：x = 2t² 中 ½a = 2，所以 a = 4 m/s²，不是 2 m/s²。',
        rightTip: 'v = v₀ + at = 4t，t = 2 s 时 v = 8 m/s；a = 4 m/s²。',
        answerText: 'A',
        analysis:
          '将 x = 2t² 与匀变速直线运动位移公式 x = v₀t + ½at² 对比，得 v₀ = 0，½a = 2 m/s²，所以 a = 4 m/s²。t = 2 s 时速度 v = v₀ + at = 0 + 4×2 m/s = 8 m/s，A 正确。',
        steps: [
          '① 写出标准式：x = v₀t + ½at²。',
          '② 与 x = 2t² 对比：v₀ = 0，½a = 2 → a = 4 m/s²。',
          '③ 速度公式 v = v₀ + at = 4t，t = 2 s 时 v = 8 m/s。',
          '④ 也可用 x-t 图像：抛物线过原点，切线斜率随时间均匀增大，对应匀加速直线运动。'
        ],
        method: '由位移—时间关系判断运动：与 x = v₀t + ½at² 逐项对比求 v₀、a；x ∝ t² 且初速度为零时是匀加速直线运动。注意 x-t 图像中的曲线不是运动轨迹。',
        formula: 'x = 2t² ⇔ v₀ = 0，a = 4 m/s²，v = 4t',
        diagramLabel: 'x-t 抛物线：斜率随时间均匀增大',
        diagram: svg(`${BG}
          <line x1="80" y1="170" x2="570" y2="170" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="80" y1="170" x2="80" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="582" y="174" font-size="12" class="lc-text">t/s</text>
          <text x="70" y="34" text-anchor="end" font-size="12" class="lc-text">x/m</text>
          <path d="M80,170 Q260,170 500,60" fill="none" class="lc-blue-s" stroke-width="3"/>
          <circle cx="380" cy="111" r="6" class="lc-dot"/>
          <line x1="380" y1="111" x2="470" y2="70" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="410" y="56" font-size="12" class="lc-amber">切线斜率 = v</text>
          <text x="250" y="200" text-anchor="middle" font-size="12" class="lc-text">x = 2t² → v₀ = 0，a = 4 m/s²，v = 4t</text>`)
      }
    }
  ],
  pursuit: [
    {
      key: 'pur-max',
      label: '例 1 · 加速追匀速的最大距离',
      panel: {
        title: '例 1（单选）',
        quizTitle: '前车以 10 m/s 匀速行驶，后车从静止开始以 2 m/s² 的加速度同向追赶，开始时两车相距 25 m。两车速度相等时相距多远？此后能否追上？（　　）',
        options: [
          { key: 'A', text: '50 m，能追上' },
          { key: 'B', text: '25 m，能追上' },
          { key: 'C', text: '50 m，不能追上' },
          { key: 'D', text: '75 m，不能追上' }
        ],
        answer: 'A',
        wrongTip: '速度相等时两车距离最大；先求速度相等的时刻，再比较该时刻的位移差。',
        rightTip: 'v后 = 2t = 10 → t = 5 s；后车位移 25 m，前车位移 50 m，距离 = 25 + 50 − 25 = 50 m（最大），之后后车更快，能追上。',
        answerText: 'A',
        analysis:
          '两车速度相等时：2t = 10，解得 t = 5 s。此时后车位移 x后 = ½×2×5² m = 25 m，前车位移 x前 = 10×5 m = 50 m，两车距离 Δx = 25 m + 50 m − 25 m = 50 m，为最大距离。5 s 后后车速度大于前车，距离减小，最终能追上，A 正确。',
        steps: [
          '① 临界条件：两车速度相等时距离取极值（加速追匀速时距离最大）。',
          '② 求时刻：v后 = at = 2t = 10 m/s → t = 5 s。',
          '③ 求位移：x后 = ½at² = 25 m，x前 = v前t = 50 m。',
          '④ 距离 = 初始距离 + x前 − x后 = 25 + 50 − 25 = 50 m；之后 v后 > v前，距离减小并能追上。'
        ],
        method: '追及问题的核心是“速度相等”这一临界点：先列 v₁ = v₂ 求时刻，再算该时刻两物体位移与初始距离的关系，判断是最大/最小距离以及能否追上。',
        formula: '速度相等 → 距离极值；Δx = x₀ + x前 − x后',
        diagramLabel: '速度相等时距离最大',
        diagram: svg(`${BG}
          <line x1="50" y1="150" x2="600" y2="150" class="lc-axis" stroke-width="3"/>
          <rect x="430" y="108" width="90" height="36" rx="8" class="lc-orange" opacity="0.9"/>
          <text x="475" y="131" text-anchor="middle" font-size="12" fill="#0b1220">前车</text>
          <rect x="140" y="108" width="90" height="36" rx="8" class="lc-blue" opacity="0.9"/>
          <text x="185" y="131" text-anchor="middle" font-size="12" fill="#0b1220">后车</text>
          <line x1="250" y1="84" x2="410" y2="84" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="330" y="72" text-anchor="middle" font-size="12" class="lc-amber">t = 5 s 时最大距离 50 m</text>
          <text x="300" y="190" text-anchor="middle" font-size="12" class="lc-text">后车位移 25 m，前车位移 50 m，初始相距 25 m</text>`)
      }
    },
    {
      key: 'pur-min',
      label: '例 2 · 减速追匀速的最小距离',
      panel: {
        title: '例 2（单选）',
        quizTitle: '后车以 20 m/s 行驶，发现前方 30 m 处有一前车以 10 m/s 同向匀速行驶，后车立即以 2 m/s² 的加速度刹车。两车的最小距离及能否追上分别为（　　）',
        options: [
          { key: 'A', text: '5 m，追不上' },
          { key: 'B', text: '5 m，能追上' },
          { key: 'C', text: '0，恰好追上' },
          { key: 'D', text: '10 m，追不上' }
        ],
        answer: 'A',
        wrongTip: '速度相等时距离最小；若此时距离仍大于零，之后后车速度小于前车，距离会重新增大，永远追不上。',
        rightTip: '速度相等：20 − 2t = 10 → t = 5 s；后车 75 m，前车 50 m，距离 = 30 + 50 − 75 = 5 m > 0，追不上。',
        answerText: 'A',
        analysis:
          '两车速度相等时距离取最小值：20 − 2t = 10，得 t = 5 s。此时后车位移 x后 = 20×5 − ½×2×25 m = 100 m − 25 m = 75 m，前车位移 x前 = 10×5 m = 50 m。最小距离 Δx = 30 m + 50 m − 75 m = 5 m > 0，说明未追上；5 s 后后车速度小于前车，距离增大，永远不会追上，A 正确。',
        steps: [
          '① 判断类型：减速追匀速，速度相等时距离最小。',
          '② 求时刻：20 − 2t = 10 → t = 5 s。',
          '③ 求位移：x后 = 20×5 − ½×2×25 = 75 m，x前 = 10×5 = 50 m。',
          '④ 最小距离 = 30 + 50 − 75 = 5 m > 0，故追不上；之后距离增大。'
        ],
        method: '减速追匀速（或匀速追加速）问题，先求速度相等的时刻并算出此时距离：若大于零则追不上（此距离即最小距离）；若小于或等于零则在此前已经追上。',
        diagramLabel: '速度相等时距离最小为 5 m',
        diagram: svg(`${BG}
          <line x1="50" y1="150" x2="600" y2="150" class="lc-axis" stroke-width="3"/>
          <rect x="130" y="108" width="90" height="36" rx="8" class="lc-blue" opacity="0.9"/>
          <text x="175" y="131" text-anchor="middle" font-size="12" fill="#0b1220">后车</text>
          <rect x="250" y="108" width="90" height="36" rx="8" class="lc-orange" opacity="0.9"/>
          <text x="295" y="131" text-anchor="middle" font-size="12" fill="#0b1220">前车</text>
          <line x1="225" y1="84" x2="245" y2="84" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="236" y="68" text-anchor="middle" font-size="12" class="lc-red">最小距离 5 m</text>
          <text x="320" y="190" text-anchor="middle" font-size="12" class="lc-text">t = 5 s 时 v后 = v前 = 10 m/s，此后距离增大</text>`)
      }
    },
    {
      key: 'pur-brake',
      label: '例 3 · 刹车追及与图像法',
      panel: {
        title: '例 3（单选）',
        quizTitle: '前车以 6 m/s 同向匀速行驶，后车以 12 m/s 匀速行驶，初始两车相距 10 m。某时刻前车突然以 2 m/s² 的加速度刹车直至停止，后车仍保持 12 m/s 匀速。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '会追尾，约经 1.36 s 后追上' },
          { key: 'B', text: '不会追尾，最小距离为 1 m' },
          { key: 'C', text: '恰好在 3 s 时追上' },
          { key: 'D', text: '不会追尾，前车停止后才追上' }
        ],
        answer: 'A',
        wrongTip: '前车刹车到停止用时 t₀ = 6/2 = 3 s，应先判断在这 3 s 内是否追上，不能直接用停止后的位置比较。',
        rightTip: '设经 t 追上：12t = 10 + 6t − t² → t² + 6t − 10 = 0，t ≈ 1.36 s < 3 s，会追尾。',
        answerText: 'A',
        analysis:
          '前车刹车到停止时间 t₀ = v₀/|a| = 6/2 s = 3 s；停止前位移 x前max = v₀²/(2|a|) = 36/4 m = 9 m，前车最终停在距后车初始位置 10 m + 9 m = 19 m 处。若后车一直匀速，追上条件为 12t = 10 + 6t − ½×2t²，整理得 t² + 6t − 10 = 0，解得 t = (−6 + √76)/2 s ≈ 1.36 s < 3 s，说明前车尚未停止时后车就已追上，会发生追尾，A 正确。',
        steps: [
          '① 先求前车停止时间：t₀ = 6/2 = 3 s，停止前位移 9 m，最终位置在后车起点前方 19 m。',
          '② 在 0~3 s 内列位移关系：后车位移 x后 = 12t，前车位移 x前 = 10 + 6t − t²。',
          '③ 追尾条件 x后 = x前：12t = 10 + 6t − t² → t² + 6t − 10 = 0。',
          '④ 解得 t = (−6 + √76)/2 ≈ 1.36 s < 3 s，在前车停止前已追上，故会追尾。'
        ],
        method: '刹车追及问题必须先判断前车停止时间，再分段讨论：若在停止前追上则直接解位移方程；若停止前未追上，则比较前车停止后的位置与后车到达该位置所需时间。也可用 v-t 图像面积差判断。',
        formula: 'x后 = v₂t；x前 = x₀ + v₁t − ½at²',
        diagramLabel: 'v-t 图像法：后车匀速线与前车减速线之间的面积差',
        diagram: svg(`${BG}
          <line x1="80" y1="170" x2="570" y2="170" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="80" y1="170" x2="80" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="582" y="174" font-size="12" class="lc-text">t/s</text>
          <text x="70" y="34" text-anchor="end" font-size="12" class="lc-text">v/(m·s⁻¹)</text>
          <line x1="80" y1="70" x2="530" y2="70" class="lc-blue-s" stroke-width="3"/>
          <line x1="80" y1="110" x2="380" y2="170" class="lc-orange-s" stroke-width="3"/>
          <line x1="380" y1="170" x2="520" y2="170" class="lc-orange-s lc-dash" stroke-width="2"/>
          <text x="300" y="58" text-anchor="middle" font-size="12" class="lc-blue">后车 v = 12 m/s</text>
          <text x="220" y="126" font-size="12" class="lc-orange">前车 v = 6 − 2t</text>
          <line x1="260" y1="70" x2="260" y2="140" class="lc-amber-s lc-dash" stroke-width="1.5"/>
          <text x="260" y="196" text-anchor="middle" font-size="12" class="lc-amber">t ≈ 1.36 s 时追上（两图线间面积达到 10 m）</text>`)
      }
    }
  ],
  'free-fall': [
    {
      key: 'ff-basic',
      label: '例 1 · 自由落体基本计算',
      panel: {
        title: '例 1（单选）',
        quizTitle: '一物体从 80 m 高处由静止自由下落（不计空气阻力，g 取 10 m/s²），落地时的速度和下落时间分别为（　　）',
        options: [
          { key: 'A', text: '40 m/s，4 s' },
          { key: 'B', text: '40 m/s，8 s' },
          { key: 'C', text: '20 m/s，4 s' },
          { key: 'D', text: '80 m/s，8 s' }
        ],
        answer: 'A',
        wrongTip: '自由落体初速度为零、加速度为 g；由 h = ½gt² 先求时间，再由 v = gt 求速度。',
        rightTip: 't = √(2h/g) = √16 = 4 s；v = gt = 10×4 = 40 m/s。',
        answerText: 'A',
        analysis:
          '自由落体运动 v₀ = 0、a = g。由 h = ½gt² 得 t = √(2h/g) = √(2×80/10) s = 4 s；落地速度 v = gt = 10×4 m/s = 40 m/s（也可由 v² = 2gh 验证）。故 A 正确。',
        steps: [
          '① 明确条件：自由落体，v₀ = 0，a = g = 10 m/s²，h = 80 m。',
          '② 由 h = ½gt² 求时间：t = √(2h/g) = √(2×80/10) = 4 s。',
          '③ 由 v = gt 求落地速度：v = 10×4 = 40 m/s。',
          '④ 检验：v² = 2gh → v = √(2×10×80) = 40 m/s，结果一致。'
        ],
        method: '自由落体是初速度为零、加速度为 g 的匀加速直线运动；三个基本公式 v = gt、h = ½gt²、v² = 2gh 根据已知量灵活选用。',
        formula: 'v = gt；h = ½gt²；v² = 2gh',
        diagramLabel: '自由落体高度与速度',
        diagram: svg(`${BG}
          <line x1="80" y1="180" x2="560" y2="180" class="lc-axis" stroke-width="3"/>
          <rect x="300" y="22" width="60" height="18" rx="4" class="lc-panel" stroke-width="1.5"/>
          <line x1="260" y1="40" x2="260" y2="180" class="lc-blue-s lc-arrow lc-dash" marker-end="url(#lca-blue)"/>
          <text x="248" y="114" text-anchor="end" font-size="12" class="lc-blue">h = 80 m</text>
          <circle cx="260" cy="44" r="9" class="lc-ball lc-move"/>
          <line x1="290" y1="70" x2="290" y2="160" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="304" y="120" font-size="12" class="lc-amber">v = gt = 40 m/s</text>
          <text x="430" y="100" font-size="12" class="lc-text">g = 10 m/s²</text>
          <text x="430" y="126" font-size="12" class="lc-text">t = 4 s</text>`)
      }
    },
    {
      key: 'ff-drip',
      label: '例 2 · 滴水法多过程',
      panel: {
        title: '例 2（单选）',
        quizTitle: '屋檐滴水，每隔相等时间滴下一滴水。当第 5 滴水刚离开屋檐时，第 1 滴水恰好落地。已知屋檐高 3.2 m，g 取 10 m/s²，则相邻两滴水的时间间隔和第 2 滴水此时距地面的高度分别为（　　）',
        options: [
          { key: 'A', text: '0.2 s，1.4 m' },
          { key: 'B', text: '0.2 s，0.8 m' },
          { key: 'C', text: '0.4 s，1.4 m' },
          { key: 'D', text: '0.2 s，1.8 m' }
        ],
        answer: 'A',
        wrongTip: '第 5 滴刚离开时，第 1 滴已下落 4 个时间间隔，不是 5 个；第 2 滴已下落 3 个时间间隔。',
        rightTip: '3.2 = ½×10×(4T)² → T = 0.2 s；第 2 滴下落 3T = 0.6 s，下落高度 1.8 m，距地面 3.2 − 1.8 = 1.4 m。',
        answerText: 'A',
        analysis:
          '第 1 滴从屋檐落到地面经历 4 个滴水间隔，设间隔为 T，则 3.2 m = ½g(4T)² = ½×10×16T² = 80T²，解得 T² = 0.04 s²，T = 0.2 s。此时第 2 滴已下落 3 个间隔，即 t₂ = 3T = 0.6 s，下落高度 h₂ = ½gt₂² = ½×10×0.6² m = 1.8 m，距地面高度 h = 3.2 m − 1.8 m = 1.4 m，A 正确。',
        steps: [
          '① 数清间隔数：第 5 滴刚离开 → 第 1 滴已运动 4T；第 2 滴已运动 3T。',
          '② 对第 1 滴用 h = ½gt²：3.2 = ½×10×(4T)² = 80T²，得 T = 0.2 s。',
          '③ 第 2 滴下落时间 t₂ = 3T = 0.6 s，下落高度 h₂ = ½×10×0.36 = 1.8 m。',
          '④ 距地面高度 = 3.2 − 1.8 = 1.4 m。'
        ],
        method: '滴水、频闪类多物体自由落体问题，先找出时间间隔与各物体已下落时间（第 n 个间隔对应 (n−1)T），再逐个用 h = ½gt² 计算；注意题目问“下落高度”还是“距地面高度”。',
        formula: 'h = ½gt²；第 k 滴下落时间 = (总滴数 − k)T',
        diagramLabel: '屋檐滴水：第 1 滴落地时第 2 滴下落 3 个间隔',
        diagram: svg(`${BG}
          <line x1="260" y1="30" x2="260" y2="190" class="lc-axis" stroke-width="1.5"/>
          <line x1="440" y1="30" x2="440" y2="190" class="lc-axis" stroke-width="1.5"/>
          <path d="M180,32 Q350,8 520,32" fill="none" class="lc-red-s" stroke-width="4"/>
          <line x1="180" y1="190" x2="520" y2="190" class="lc-axis" stroke-width="3"/>
          <circle cx="180" cy="44" r="5" class="lc-blue"/>
          <circle cx="340" cy="80" r="5" class="lc-blue"/>
          <circle cx="420" cy="128" r="5" class="lc-blue"/>
          <circle cx="455" cy="170" r="5" class="lc-orange"/>
          <text x="355" y="98" font-size="12" class="lc-text">第 2 滴：t = 3T，距地面 1.4 m</text>
          <text x="440" y="214" text-anchor="middle" font-size="12" class="lc-amber">第 1 滴落地：4T，3.2 m</text>`)
      }
    },
    {
      key: 'ff-window',
      label: '例 3 · 两位置速度与位移关系',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一物体从高处自由下落，经过 A 点时速度为 10 m/s，经过 B 点时速度为 20 m/s，g 取 10 m/s²。A、B 两点间的距离及物体从 A 到 B 所用的时间分别为（　　）',
        options: [
          { key: 'A', text: '15 m，1 s' },
          { key: 'B', text: '5 m，1 s' },
          { key: 'C', text: '15 m，2 s' },
          { key: 'D', text: '20 m，1 s' }
        ],
        answer: 'A',
        wrongTip: '用 v² − v₀² = 2gx 求距离，用 v = v₀ + gt 求时间；不要漏掉初速度 v_A。',
        rightTip: 'x = (20² − 10²)/(2×10) = 15 m；t = (20 − 10)/10 = 1 s。',
        answerText: 'A',
        analysis:
          '物体自由下落加速度为 g = 10 m/s²。A、B 间距离 x_AB = (v_B² − v_A²)/(2g) = (20² − 10²)/(2×10) m = 300/20 m = 15 m；所用时间 t = (v_B − v_A)/g = (20 − 10)/10 s = 1 s，A 正确。',
        steps: [
          '① 明确 A、B 两点速度：v_A = 10 m/s，v_B = 20 m/s，加速度 g = 10 m/s²。',
          '② 由 v² − v₀² = 2gx 求距离：x_AB = (400 − 100)/20 = 15 m。',
          '③ 由 v = v₀ + gt 求时间：t = (20 − 10)/10 = 1 s。',
          '④ 检验：平均速度 (10 + 20)/2 = 15 m/s，x = v̄t = 15 m，一致。'
        ],
        method: '自由落体中途取两位置时，可把 A 点速度当作这一段运动的初速度，灵活选用 v² − v₀² = 2gx 与 v = v₀ + gt；平均速度公式 v̄ = (v_A + v_B)/2 也适用于匀变速直线运动。',
        formula: 'v_B² − v_A² = 2gx_AB；v_B − v_A = gt',
        diagramLabel: '自由落体经过 A、B 两点的速度',
        diagram: svg(`${BG}
          <line x1="160" y1="30" x2="160" y2="190" class="lc-blue-s lc-arrow lc-dash" marker-end="url(#lca-blue)"/>
          <circle cx="160" cy="70" r="8" class="lc-ball"/>
          <circle cx="160" cy="150" r="8" class="lc-orange"/>
          <text x="140" y="74" text-anchor="end" font-size="12" class="lc-blue">A：v_A = 10 m/s</text>
          <text x="140" y="154" text-anchor="end" font-size="12" class="lc-orange">B：v_B = 20 m/s</text>
          <line x1="200" y1="70" x2="200" y2="150" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="214" y="114" font-size="12" class="lc-amber">AB = 15 m</text>
          <text x="360" y="96" font-size="12" class="lc-text">v_B² − v_A² = 2g·AB</text>
          <text x="360" y="126" font-size="12" class="lc-text">t = (v_B − v_A)/g = 1 s</text>`)
      }
    }
  ]
}
