import type { CoachTab } from './coachKit'
import { svg, BG } from './coachKit'

export const coachDataP4: Record<string, CoachTab[]> = {
  'newton-first': [
    {
      key: 'nf-inertia',
      label: '例 1 · 惯性概念辨析',
      panel: {
        title: '例 1（多选）',
        quizTitle: '关于惯性，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '物体的惯性大小只与物体的质量有关' },
          { key: 'B', text: '汽车速度越大，惯性越大' },
          { key: 'C', text: '汽车急刹车时乘客身体向前倾，是由于乘客具有惯性' },
          { key: 'D', text: '惯性是一种力，物体受到惯性作用才会保持原来的运动状态' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: '质量是惯性大小的唯一量度；惯性是物体的固有属性，不是力。',
        rightTip: '惯性大小只由质量决定，与速度、受力无关；急刹车时乘客由于惯性保持原来速度而前倾，A、C 正确。',
        answerText: 'AC',
        analysis:
          '惯性是物体保持原来匀速直线运动状态或静止状态的性质，质量是惯性大小的唯一量度，与物体的速度、受力情况无关，A 正确、B 错误；汽车急刹车时，乘客下半身随车减速，上半身由于惯性仍保持原来向前的速度，所以身体向前倾，C 正确；惯性是物体本身的性质，不是力，不能说“受到惯性作用”，D 错误。',
        steps: [
          '① 明确惯性定义：物体保持原有运动状态的性质，是固有属性。',
          '② 惯性大小只看质量，与速度大小、是否受力无关，A 对、B 错。',
          '③ 急刹车时乘客由于惯性保持原速度，身体前倾，C 对。',
          '④ 惯性不是力，不能说“惯性力”“受到惯性”，D 错。'
        ],
        method: '惯性判断三点：①惯性不是力，不能说“受到惯性作用”，只能说“由于惯性”；②质量是惯性大小的唯一量度，速度大≠惯性大；③惯性是物体固有属性，与运动状态、受力情况无关。',
        diagramLabel: '汽车急刹车：乘客由于惯性向前倾',
        diagram: svg(`${BG}
          <line x1="60" y1="170" x2="580" y2="170" class="lc-axis" stroke-width="4"/>
          <rect x="150" y="76" width="220" height="72" rx="16" class="lc-blue" opacity="0.85"/>
          <text x="260" y="118" text-anchor="middle" font-size="13" fill="#0b1220">汽车突然减速</text>
          <circle cx="210" cy="154" r="16" class="lc-grid" stroke-width="4"/>
          <circle cx="320" cy="154" r="16" class="lc-grid" stroke-width="4"/>
          <circle cx="400" cy="104" r="14" class="lc-ball"/>
          <line x1="400" y1="104" x2="430" y2="62" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="452" y="64" font-size="12" class="lc-amber">乘客身体前倾</text>
          <line x1="150" y1="150" x2="80" y2="150" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="92" y="138" text-anchor="middle" font-size="12" class="lc-red">a 向后</text>
          <text x="320" y="204" text-anchor="middle" font-size="12" class="lc-text">惯性：保持原来向前的速度 → 身体前倾（惯性不是力）</text>`)
      }
    },
    {
      key: 'nf-galileo',
      label: '例 2 · 伽利略理想斜面实验',
      panel: {
        title: '例 2（单选）',
        quizTitle: '伽利略通过理想斜面实验，结合逻辑推理得出的结论是（　　）',
        options: [
          { key: 'A', text: '力是维持物体运动的原因' },
          { key: 'B', text: '物体不受力时只能保持静止' },
          { key: 'C', text: '力是改变物体运动状态的原因，物体不受力时将保持匀速直线运动状态或静止状态' },
          { key: 'D', text: '物体受到的力越大，运动速度一定越大' }
        ],
        answer: 'C',
        wrongTip: '理想斜面实验说明：如果没有摩擦，小球将上升到原来的高度；若对面变为水平，小球将永远匀速运动下去。',
        rightTip: '伽利略由此推翻了“力是维持运动的原因”，说明力是改变运动状态的原因。',
        answerText: 'C',
        analysis:
          '伽利略的理想斜面实验：小球从斜面滚下再滚上另一斜面，若无摩擦，小球将上升到原来高度；逐渐减小另一斜面倾角，小球需运动更远才能达到原高度；当另一斜面变为水平时，小球由于惯性将永远以恒定速度运动下去。这说明力不是维持物体运动的原因，而是改变物体运动状态的原因，后来由牛顿总结为牛顿第一定律，C 正确，A、B、D 错误。',
        steps: [
          '① 理想实验以可靠事实为基础，但实验条件在现实中无法完全实现，是“事实 + 逻辑推理”的产物。',
          '② 无摩擦时小球总能上升到原高度，说明运动不需要力来维持。',
          '③ 对面变为水平，小球永远达不到原高度，只能一直匀速运动下去。',
          '④ 结论：力不是维持运动的原因，而是改变运动状态的原因，C 对。'
        ],
        method: '伽利略理想斜面实验是“理想实验”的典范：以真实实验为基础，忽略摩擦等次要因素进行逻辑推理；它推翻了亚里士多德“力是维持运动的原因”的观点，为牛顿第一定律奠定基础。',
        diagramLabel: '伽利略理想斜面实验',
        diagram: svg(`${BG}
          <path d="M80,170 L230,50 L410,170" fill="none" class="lc-axis" stroke-width="3"/>
          <line x1="410" y1="170" x2="580" y2="170" class="lc-blue-s lc-dash" stroke-width="3"/>
          <circle cx="230" cy="50" r="10" class="lc-ball"/>
          <path d="M130,170 L230,90 L330,170" fill="none" class="lc-amber-s lc-dash" stroke-width="2"/>
          <text x="160" y="34" font-size="12" class="lc-blue">无摩擦：上升到原高度</text>
          <text x="436" y="152" font-size="12" class="lc-amber">水平面：永远匀速运动</text>
          <text x="320" y="204" text-anchor="middle" font-size="12" class="lc-text">事实 + 逻辑推理 → 力不是维持运动的原因</text>`)
      }
    },
    {
      key: 'nf-force-motion',
      label: '例 3 · 力与运动的关系',
      panel: {
        title: '例 3（多选）',
        quizTitle: '关于力和运动的关系，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '物体不受力时一定处于静止状态' },
          { key: 'B', text: '物体的运动状态发生改变，它一定受到了力的作用' },
          { key: 'C', text: '物体受到力的作用，它的运动状态一定发生改变' },
          { key: 'D', text: '做匀速直线运动的物体可能不受到任何力的作用' }
        ],
        answer: 'BD',
        multiple: true,
        wrongTip: '不受力或受平衡力时，物体保持静止或匀速直线运动；受力但合力为零时运动状态也不改变。',
        rightTip: '力是改变运动状态的原因：运动状态改变一定受力；匀速直线运动可能不受力（合力为零）。',
        answerText: 'BD',
        analysis:
          '物体不受力时，保持静止或匀速直线运动状态，不一定静止，A 错误；力是改变物体运动状态的原因，运动状态发生改变，说明合外力不为零，一定受到力的作用，B 正确；物体受到力的作用，若合力为零（如受平衡力），运动状态不改变，C 错误；做匀速直线运动的物体所受合外力为零，可能不受任何力，D 正确。',
        steps: [
          '① 牛顿第一定律：不受力时物体保持静止或匀速直线运动，A 中“一定静止”错。',
          '② 力是改变运动状态的原因：运动状态改变 ⇔ 合外力不为零 ⇒ 一定受力，B 对。',
          '③ 受平衡力时合力为零，运动状态不变，C 错。',
          '④ 匀速直线运动合力为零，可能不受力，D 对。'
        ],
        method: '理顺三个关系：①力不是维持运动的原因，而是改变运动状态的原因；②运动状态改变一定受力，但受力不一定改变运动状态（合力可能为零）；③“不受力”是理想情况，实际中常指“所受合外力为零”。',
        diagramLabel: '力与运动状态变化的关系',
        diagram: svg(`${BG}
          <text x="140" y="56" text-anchor="middle" font-size="13" class="lc-blue">合力为零</text>
          <rect x="60" y="76" width="160" height="70" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="140" y="104" text-anchor="middle" font-size="12" class="lc-text">静止或匀速直线运动</text>
          <text x="140" y="130" text-anchor="middle" font-size="12" class="lc-muted">运动状态不变</text>
          <text x="470" y="56" text-anchor="middle" font-size="13" class="lc-amber">合力不为零</text>
          <rect x="390" y="76" width="160" height="70" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="470" y="104" text-anchor="middle" font-size="12" class="lc-text">速度大小或方向变化</text>
          <text x="470" y="130" text-anchor="middle" font-size="12" class="lc-muted">运动状态改变</text>
          <line x1="220" y1="111" x2="388" y2="111" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="304" y="98" text-anchor="middle" font-size="12" class="lc-amber">受非平衡力</text>
          <text x="320" y="194" text-anchor="middle" font-size="12" class="lc-amber">力是改变物体运动状态的原因，不是维持运动的原因</text>`)
      }
    }
  ],
  'acceleration-experiment': [
    {
      key: 'ae-method',
      label: '例 1 · 控制变量与平衡摩擦力',
      panel: {
        title: '例 1（多选）',
        quizTitle: '在“探究加速度与力、质量的关系”实验中，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '保持小车质量不变，改变砂和砂桶的质量，可探究加速度与力的关系' },
          { key: 'B', text: '平衡摩擦力时，应把砂和砂桶挂在小车上，再垫高木板一端' },
          { key: 'C', text: '不挂砂桶时，垫高木板一端，轻推小车，使小车拖着纸带能匀速下滑，即平衡了摩擦力' },
          { key: 'D', text: '砂和砂桶的总质量应远小于小车的质量' }
        ],
        answer: 'ACD',
        multiple: true,
        wrongTip: '平衡摩擦力时不能挂砂桶；砂桶重力近似等于绳拉力需要 m砂桶 ≪ M小车。',
        rightTip: '控制变量法分别探究 a-F、a-m；平衡摩擦力不挂砂桶；m ≪ M 保证拉力近似等于砂桶重力。',
        answerText: 'ACD',
        analysis:
          '实验用控制变量法：保持小车质量不变，改变砂和砂桶的总重力，可探究加速度与力的关系，A 正确；平衡摩擦力时不应挂砂桶，应垫高木板一端，轻推小车，使小车拖着纸带能匀速下滑，此时重力沿木板向下的分力恰好平衡小车受到的阻力，B 错误、C 正确；只有砂和砂桶的总质量远小于小车质量时，绳的拉力才近似等于砂和砂桶的总重力，D 正确。',
        steps: [
          '① 明确实验方法：控制变量法，先保持质量不变探究 a 与 F，再保持力不变探究 a 与 m。',
          '② 平衡摩擦力：不挂砂桶，垫高木板一端，使小车拖着纸带匀速下滑，B 错、C 对。',
          '③ 绳拉力近似等于砂桶重力条件：砂和砂桶总质量远小于小车质量，D 对。',
          '④ 操作顺序：先接通电源，再释放小车。'
        ],
        method: '实验关键三步：①平衡摩擦力（不挂砂桶，小车匀速）；②满足 m砂桶 ≪ M小车（绳拉力 ≈ mg）；③先通电后放小车。用图像法处理数据：a-F 图像和 a-1/m 图像均应过原点的直线。',
        diagramLabel: '平衡摩擦力：不挂砂桶，小车匀速下滑',
        diagram: svg(`${BG}
          <line x1="60" y1="170" x2="300" y2="170" class="lc-axis" stroke-width="3"/>
          <path d="M300,170 L560,110 L560,170 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="340" y="112" width="80" height="38" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="380" y="136" text-anchor="middle" font-size="12" fill="#0b1220">小车</text>
          <circle cx="356" cy="142" r="9" class="lc-grid" stroke-width="3"/>
          <circle cx="405" cy="132" r="9" class="lc-grid" stroke-width="3"/>
          <line x1="420" y1="130" x2="520" y2="104" class="lc-amber-s lc-dash" stroke-width="2"/>
          <text x="370" y="80" text-anchor="middle" font-size="12" class="lc-amber">垫高木板一端，轻推小车能匀速下滑</text>
          <text x="360" y="204" text-anchor="middle" font-size="12" class="lc-muted">平衡摩擦力时不能挂砂桶；砂桶质量要远小于小车质量</text>`)
      }
    },
    {
      key: 'ae-graph',
      label: '例 2 · a-F 图像分析',
      panel: {
        title: '例 2（单选）',
        quizTitle: '某同学实验时得到的 a-F 图像是一条倾斜直线，但图线与 F 轴交于正半轴（F₀ > 0 处），与 a 轴无正截距。造成这一结果的原因可能是（　　）',
        options: [
          { key: 'A', text: '未平衡摩擦力或平衡摩擦力不足' },
          { key: 'B', text: '平衡摩擦力过度，木板垫得太高' },
          { key: 'C', text: '砂和砂桶的总质量过大' },
          { key: 'D', text: '小车质量测量值偏大' }
        ],
        answer: 'A',
        wrongTip: '有摩擦力时需拉力增大到超过摩擦力后小车才开始加速，a = (F − f)/M，图线在 F 轴上有正截距。',
        rightTip: '图线与 F 轴交于正半轴，说明需要先克服阻力，即未平衡摩擦力或平衡不足。',
        answerText: 'A',
        analysis:
          '设小车质量为 M，未平衡的阻力为 f，则 F − f = Ma，得 a = F/M − f/M。a-F 图像斜率 1/M 不变，与 F 轴交于 F₀ = f > 0 处，与 a 轴交于负半轴，说明实验时没有平衡摩擦力或平衡摩擦力不足，A 正确。若平衡摩擦力过度，图线与 a 轴有正截距；若砂桶质量过大，图线后段会弯曲；小车质量测量误差不影响截距符号，B、C、D 错误。',
        steps: [
          '① 对小车列牛顿第二定律：F − f = Ma（F 为绳拉力，f 为阻力）。',
          '② 变形得 a = F/M − f/M，斜率是 1/M，纵截距是 −f/M。',
          '③ 图线与 F 轴交于正半轴，说明 f > 0，即未平衡摩擦力或平衡不足。',
          '④ 若平衡过度（f 为负，相当于有“助力”），图线与 a 轴有正截距，选 A。'
        ],
        method: 'a-F 图像三种典型异常：①未平衡或平衡不足 → 在 F 轴有正截距；②平衡过度 → 在 a 轴有正截距；③砂桶质量未远小于小车质量 → 图线后段向下弯曲（斜率减小）。',
        formula: 'a = (F − f)/M = F/M − f/M',
        diagramLabel: '未平衡摩擦力时的 a-F 图像',
        diagram: svg(`${BG}
          <line x1="90" y1="170" x2="560" y2="170" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="90" y1="170" x2="90" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="572" y="174" font-size="12" class="lc-text">F</text>
          <text x="80" y="34" text-anchor="end" font-size="12" class="lc-text">a</text>
          <line x1="190" y1="170" x2="500" y2="60" class="lc-blue-s" stroke-width="3"/>
          <circle cx="190" cy="170" r="6" class="lc-amber"/>
          <text x="190" y="196" text-anchor="middle" font-size="12" class="lc-amber">F₀ = f &gt; 0</text>
          <line x1="190" y1="170" x2="330" y2="170" class="lc-orange-s lc-dash" stroke-width="2"/>
          <text x="300" y="120" font-size="12" class="lc-blue">斜率 = 1/M</text>
          <text x="380" y="84" font-size="12" class="lc-text">a = F/M − f/M</text>
          <text x="380" y="196" font-size="12" class="lc-muted">未平衡摩擦力或平衡不足</text>`)
      }
    },
    {
      key: 'ae-curve',
      label: '例 3 · 图像弯曲与误差',
      panel: {
        title: '例 3（单选）',
        quizTitle: '实验中用砂和砂桶的总重力 mg 代替绳对小车的拉力 F，若砂和砂桶的总质量未远小于小车质量，则作出的 a-F 图像应是（　　）',
        options: [
          { key: 'A', text: '过原点的倾斜直线' },
          { key: 'B', text: '过原点，后段向下弯曲（斜率逐渐减小）' },
          { key: 'C', text: '过原点，后段向上弯曲（斜率逐渐增大）' },
          { key: 'D', text: '与 F 轴有正截距的直线' }
        ],
        answer: 'B',
        wrongTip: '实际绳拉力 T = Mmg/(M+m) < mg，随 m 增大差异变大，实际加速度 a = mg/(M+m) = F/(M+m)。',
        rightTip: '以 F = mg 为横轴，a = F/(M+m)，m 越大斜率越小，图线向下弯曲。',
        answerText: 'B',
        analysis:
          '设小车质量为 M，砂和砂桶总质量为 m。对整体由牛顿第二定律得 mg = (M+m)a，所以小车的实际加速度 a = mg/(M+m) = F/(M+m)，其中 F = mg 是近似使用的拉力。以 F 为横轴作图，斜率 1/(M+m) 随 m 增大而减小，因此图线过原点，后段向下弯曲（斜率逐渐减小），B 正确、A、C 错误。若有摩擦力且未平衡，图线才会在 F 轴有正截距，D 错误。',
        steps: [
          '① 明确横轴 F 用的是砂桶重力 mg（近似值），不是真实绳拉力。',
          '② 对整体列式：mg = (M+m)a，得 a = mg/(M+m)。',
          '③ 写成 a = F/(M+m)，当 m 增大时斜率 1/(M+m) 逐渐减小。',
          '④ 图线过原点且后段向下弯曲，选 B。'
        ],
        method: '只有在 m ≪ M 时，绳拉力 T ≈ mg，a-F 图线才是直线；m 较大时图线向下弯曲。改进方法：用拉力传感器直接测绳拉力，或使砂桶质量远小于小车质量。',
        formula: '实际 a = mg/(M+m)；近似 F = mg → a ≈ F/M',
        diagramLabel: '砂桶质量过大时 a-F 图线向下弯曲',
        diagram: svg(`${BG}
          <line x1="90" y1="170" x2="560" y2="170" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="90" y1="170" x2="90" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="572" y="174" font-size="12" class="lc-text">F = mg</text>
          <text x="80" y="34" text-anchor="end" font-size="12" class="lc-text">a</text>
          <line x1="90" y1="170" x2="300" y2="100" class="lc-blue-s" stroke-width="3"/>
          <path d="M300,100 Q430,66 520,56" fill="none" class="lc-green-s" stroke-width="3"/>
          <line x1="90" y1="170" x2="520" y2="62" class="lc-amber-s lc-dash" stroke-width="2"/>
          <text x="330" y="86" font-size="12" class="lc-green">实际：向下弯曲</text>
          <text x="380" y="52" font-size="12" class="lc-amber">理想直线（m ≪ M）</text>
          <text x="360" y="196" font-size="12" class="lc-muted">m 增大，斜率 1/(M+m) 减小</text>`)
      }
    }
  ],
  'newton-third': [
    {
      key: 'nt-action',
      label: '例 1 · 作用力与反作用力',
      panel: {
        title: '例 1（多选）',
        quizTitle: '关于作用力与反作用力，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '作用力与反作用力总是大小相等、方向相反、作用在同一条直线上' },
          { key: 'B', text: '作用力与反作用力同时产生、同时消失' },
          { key: 'C', text: '作用力与反作用力大小相等，可以相互抵消' },
          { key: 'D', text: '一对作用力与反作用力一定是同种性质的力' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '作用力与反作用力作用在两个不同物体上，不能求合力，也不能抵消。',
        rightTip: '牛顿第三定律：等大、反向、共线、异体、同时、同性质；C 错误。',
        answerText: 'ABD',
        analysis:
          '牛顿第三定律指出：两个物体之间的作用力和反作用力总是大小相等、方向相反、作用在同一条直线上，A 正确；作用力与反作用力同时产生、同时变化、同时消失，B 正确；作用力与反作用力分别作用在两个不同物体上，不能相互抵消，C 错误；作用力与反作用力性质相同（如都是弹力或都是摩擦力），D 正确。',
        steps: [
          '① 抓住牛顿第三定律关键词：等大、反向、共线、异体、同时、同性质。',
          '② A、B、D 分别对应上述特点，正确。',
          '③ 作用力与反作用力作用在两个物体上，效果不能抵消，C 错。',
          '④ 注意区分“作用力与反作用力”和“平衡力”。'
        ],
        method: '判断是否是作用力与反作用力：看是否满足“异体、等大、反向、共线、同时、同性质”；若是同一物体受的两个力，则是平衡力（可能不同性质）。',
        diagramLabel: '作用力与反作用力：异体、等大、反向',
        diagram: svg(`${BG}
          <rect x="180" y="90" width="110" height="60" rx="10" class="lc-blue" opacity="0.85"/>
          <text x="235" y="125" text-anchor="middle" font-size="13" fill="#0b1220">物体 A</text>
          <rect x="350" y="90" width="110" height="60" rx="10" class="lc-green" opacity="0.85"/>
          <text x="405" y="125" text-anchor="middle" font-size="13" fill="#0b1220">物体 B</text>
          <line x1="290" y1="120" x2="350" y2="120" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <line x1="350" y1="120" x2="290" y2="120" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="320" y="102" text-anchor="middle" font-size="12" class="lc-red">F_AB</text>
          <text x="320" y="150" text-anchor="middle" font-size="12" class="lc-amber">F_BA</text>
          <text x="320" y="196" text-anchor="middle" font-size="12" class="lc-text">作用在两个不同物体上，等大反向，不能抵消</text>`)
      }
    },
    {
      key: 'nt-balance',
      label: '例 2 · 与平衡力的区别',
      panel: {
        title: '例 2（单选）',
        quizTitle: '一本书静止放在水平桌面上，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '书受到的重力和桌面对书的支持力是一对作用力与反作用力' },
          { key: 'B', text: '书对桌面的压力和桌面对书的支持力是一对平衡力' },
          { key: 'C', text: '书对桌面的压力和桌面对书的支持力是一对作用力与反作用力' },
          { key: 'D', text: '书受到的重力和书对桌面的压力是一对作用力与反作用力' }
        ],
        answer: 'C',
        wrongTip: '作用力与反作用力作用在两个物体上；平衡力作用在同一物体上。',
        rightTip: '书对桌面的压力与桌面对书的支持力是一对相互作用力；书的重力与支持力是一对平衡力。',
        answerText: 'C',
        analysis:
          '书受到的重力和桌面对书的支持力都作用在书上，是一对平衡力，A 错误；书对桌面的压力和桌面对书的支持力分别作用在桌面和书上，大小相等、方向相反、作用在同一直线上，是一对作用力与反作用力，B 错误、C 正确；书受到的重力施力物体是地球，书对桌面的压力施力物体是书，二者既不是平衡力也不是作用力与反作用力，D 错误。',
        steps: [
          '① 找受力物体：书受重力（地球施加）和支持力（桌面施加），都作用于书 → 平衡力，A 错。',
          '② 书对桌面的压力（书施加）与桌面对书的支持力（桌面施加），分别作用于桌面和书 → 作用力与反作用力，B 错、C 对。',
          '③ 重力与压力施力物体不同、性质不同，D 错。',
          '④ 结论选 C。'
        ],
        method: '区分相互作用力与平衡力关键看“是否作用在同一物体上”：作用力与反作用力“异体、同性质、同时”；平衡力“同体、可不同性质、不一定同时”。',
        diagramLabel: '书的重力、支持力与压力',
        diagram: svg(`${BG}
          <line x1="80" y1="150" x2="560" y2="150" class="lc-axis" stroke-width="4"/>
          <rect x="250" y="90" width="120" height="60" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="310" y="126" text-anchor="middle" font-size="13" fill="#0b1220">书</text>
          <line x1="310" y1="90" x2="310" y2="44" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="322" y="62" font-size="12" class="lc-green">支持力 N（桌面作用于书）</text>
          <line x1="310" y1="126" x2="310" y2="204" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="322" y="190" font-size="12" class="lc-amber">重力 G（地球作用于书）</text>
          <line x1="390" y1="150" x2="390" y2="196" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="404" y="180" font-size="12" class="lc-red">压力（书作用于桌面）</text>
          <text x="180" y="180" font-size="12" class="lc-muted">N 与压力是相互作用力</text>
          <text x="180" y="204" font-size="12" class="lc-muted">G 与 N 是平衡力</text>`)
      }
    },
    {
      key: 'nt-life',
      label: '例 3 · 生活实例分析',
      panel: {
        title: '例 3（单选）',
        quizTitle: '鸡蛋撞在石头上，鸡蛋破碎而石头完好。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '石头对鸡蛋的力大于鸡蛋对石头的力' },
          { key: 'B', text: '石头对鸡蛋的力与鸡蛋对石头的力大小相等' },
          { key: 'C', text: '鸡蛋破碎是因为它受到的力大于它施加给石头的力' },
          { key: 'D', text: '石头对鸡蛋的力先产生，鸡蛋对石头的力后产生' }
        ],
        answer: 'B',
        wrongTip: '作用力与反作用力总是等大、同时产生，与物体是否破碎无关。',
        rightTip: '石头对鸡蛋的力与鸡蛋对石头的力是一对作用力与反作用力，大小相等；鸡蛋破碎是因为鸡蛋承受能力弱。',
        answerText: 'B',
        analysis:
          '石头对鸡蛋的力和鸡蛋对石头的力是一对作用力与反作用力，根据牛顿第三定律，二者总是大小相等、方向相反、同时产生、同时消失，A、C、D 错误，B 正确。鸡蛋破碎而石头完好，是因为鸡蛋壳能承受的最大作用力较小，而石头能承受的力很大，并不是两者间的相互作用力大小不同。',
        steps: [
          '① 确定研究对象间的相互作用：石头对鸡蛋的力与鸡蛋对石头的力。',
          '② 由牛顿第三定律：二者大小相等，同时产生、同时消失。',
          '③ 鸡蛋破碎原因：鸡蛋所能承受的力较小，超过其承受限度。',
          '④ 结论 B 正确。'
        ],
        method: '用牛顿第三定律解释现象时，先找“两个物体间的相互作用”，明确它们等大反向；物体破裂、形变程度不同取决于物体本身的承受能力，不表示受力大小不同。同理，拔河比赛胜负取决于地面对两队的摩擦力，而不是两队之间的拉力。',
        diagramLabel: '鸡蛋与石头：相互作用力大小相等',
        diagram: svg(`${BG}
          <ellipse cx="220" cy="120" rx="42" ry="54" class="lc-amber" opacity="0.85"/>
          <text x="220" y="126" text-anchor="middle" font-size="13" fill="#0b1220">鸡蛋</text>
          <rect x="380" y="66" width="110" height="108" rx="16" class="lc-panel" stroke-width="3"/>
          <text x="435" y="126" text-anchor="middle" font-size="13" class="lc-text">石头</text>
          <line x1="266" y1="120" x2="376" y2="120" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <line x1="376" y1="120" x2="266" y2="120" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="320" y="100" text-anchor="middle" font-size="12" class="lc-red">F（鸡蛋对石头）</text>
          <text x="320" y="150" text-anchor="middle" font-size="12" class="lc-blue">F′（石头对鸡蛋）</text>
          <text x="320" y="200" text-anchor="middle" font-size="12" class="lc-amber">F 与 F′ 大小相等；鸡蛋破碎是承受能力弱</text>`)
      }
    }
  ],
  weightlessness: [
    {
      key: 'wl-judge',
      label: '例 1 · 超重与失重的判断',
      panel: {
        title: '例 1（多选）',
        quizTitle: '电梯中的人随电梯一起运动，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '电梯加速上升时，人处于超重状态' },
          { key: 'B', text: '电梯减速上升时，人处于超重状态' },
          { key: 'C', text: '电梯加速下降时，人处于失重状态' },
          { key: 'D', text: '电梯减速下降时，人处于失重状态' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: '超重对应加速度向上，失重对应加速度向下，与速度方向无关。',
        rightTip: '加速上升 a 向上 → 超重；减速上升 a 向下 → 失重；加速下降 a 向下 → 失重；减速下降 a 向上 → 超重。',
        answerText: 'AC',
        analysis:
          '超重与失重只取决于加速度方向：加速度向上时超重，加速度向下时失重。电梯加速上升，加速度向上，处于超重状态，A 正确；电梯减速上升，加速度向下，处于失重状态，B 错误；电梯加速下降，加速度向下，处于失重状态，C 正确；电梯减速下降，加速度向上，处于超重状态，D 错误。',
        steps: [
          '① 判断超失重只看加速度方向：a 向上超重，a 向下失重。',
          '② 加速上升：a 向上 → 超重，A 对。',
          '③ 减速上升：a 向下 → 失重，B 错。',
          '④ 加速下降：a 向下 → 失重，C 对；减速下降：a 向上 → 超重，D 错。'
        ],
        method: '超重失重判断口诀：“上超下失”——加速度向上超重，加速度向下失重；与速度方向（上升/下降、加速/减速）无直接关系，只看加速度方向。',
        diagramLabel: '四种运动情况的加速度方向与超失重',
        diagram: svg(`${BG}
          <rect x="70" y="40" width="500" height="150" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="180" y="72" text-anchor="middle" font-size="12" class="lc-blue">加速上升</text>
          <text x="400" y="72" text-anchor="middle" font-size="12" class="lc-red">减速上升</text>
          <text x="180" y="104" text-anchor="middle" font-size="12" class="lc-amber">a 向上：超重</text>
          <text x="400" y="104" text-anchor="middle" font-size="12" class="lc-amber">a 向下：失重</text>
          <line x1="320" y1="44" x2="320" y2="186" class="lc-grid" stroke-width="1"/>
          <text x="180" y="148" text-anchor="middle" font-size="12" class="lc-amber">a 向下：失重</text>
          <text x="400" y="148" text-anchor="middle" font-size="12" class="lc-amber">a 向上：超重</text>
          <text x="180" y="176" text-anchor="middle" font-size="12" class="lc-muted">加速下降</text>
          <text x="400" y="176" text-anchor="middle" font-size="12" class="lc-muted">减速下降</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lc-text">只看加速度方向：向上超重，向下失重</text>`)
      }
    },
    {
      key: 'wl-scale',
      label: '例 2 · 视重计算',
      panel: {
        title: '例 2（单选）',
        quizTitle: '质量 m = 50 kg 的人站在电梯内的体重计上，电梯以 a = 2 m/s² 的加速度匀加速上升，g 取 10 m/s²。此时体重计的示数为（　　）',
        options: [
          { key: 'A', text: '600 N' },
          { key: 'B', text: '500 N' },
          { key: 'C', text: '400 N' },
          { key: 'D', text: '100 N' }
        ],
        answer: 'A',
        wrongTip: '体重计示数等于支持力（视重），不是重力；加速上升时 N − mg = ma。',
        rightTip: 'N = m(g + a) = 50×(10 + 2) = 600 N，示数为 600 N，属于超重。',
        answerText: 'A',
        analysis:
          '以人为研究对象，人受重力 mg = 50 × 10 N = 500 N 竖直向下，体重计的支持力 N 竖直向上。电梯匀加速上升，加速度方向向上，由牛顿第二定律得 N − mg = ma，所以 N = m(g + a) = 50 × (10 + 2) N = 600 N。由牛顿第三定律，人对体重计的压力大小等于 N，体重计示数为 600 N，A 正确。',
        steps: [
          '① 明确体重计示数等于它对人的支持力 N（视重）。',
          '② 受力分析：重力 mg 向下，支持力 N 向上。',
          '③ 加速度向上，取向上为正：N − mg = ma。',
          '④ N = m(g + a) = 50 × 12 N = 600 N。'
        ],
        method: '视重计算模板：先判断加速度方向，再列 N − mg = ma（a 向上）或 mg − N = ma（a 向下），解出 N；体重计示数 = N，超重 N > mg，失重 N < mg，与速度方向无关。',
        formula: '超重：N = m(g + a)；失重：N = m(g − a)；完全失重：N = 0',
        diagramLabel: '电梯加速上升：支持力大于重力',
        diagram: svg(`${BG}
          <rect x="180" y="26" width="180" height="170" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="270" y="50" text-anchor="middle" font-size="12" class="lc-muted">电梯</text>
          <rect x="226" y="150" width="88" height="20" rx="4" class="lc-blue" opacity="0.85"/>
          <circle cx="270" cy="108" r="16" class="lc-ball"/>
          <rect x="254" y="124" width="32" height="28" rx="5" class="lc-blue"/>
          <line x1="270" y1="100" x2="270" y2="44" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="284" y="74" font-size="12" class="lc-green">N = 600 N</text>
          <line x1="270" y1="114" x2="270" y2="196" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="284" y="190" font-size="12" class="lc-red">mg = 500 N</text>
          <line x1="420" y1="170" x2="420" y2="96" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="434" y="124" font-size="12" class="lc-amber">a = 2 m/s² 向上</text>
          <text x="420" y="204" font-size="12" class="lc-text">N = m(g+a) = 600 N，超重</text>`)
      }
    },
    {
      key: 'wl-complete',
      label: '例 3 · 完全失重',
      panel: {
        title: '例 3（多选）',
        quizTitle: '关于完全失重，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '物体处于完全失重状态时，所受重力为零' },
          { key: 'B', text: '物体处于完全失重状态时，对支持物的压力为零' },
          { key: 'C', text: '不计空气阻力的自由落体、抛体运动以及绕地球做匀速圆周运动的卫星中的物体都处于完全失重状态' },
          { key: 'D', text: '完全失重状态下，弹簧测力计仍可以测量物体的重力' }
        ],
        answer: 'BC',
        multiple: true,
        wrongTip: '完全失重不是不受重力，而是对支持物或悬挂物的作用力为零，加速度 a = g 竖直向下。',
        rightTip: '完全失重时重力仍为 mg，只是视重为零；自由落体、抛体、卫星运行均为完全失重。',
        answerText: 'BC',
        analysis:
          '物体处于完全失重状态时，所受重力并未消失，仍为 mg，只是物体具有竖直向下、大小为 g 的加速度，对支持物的压力或对悬挂物的拉力为零，A 错误、B 正确；不计空气阻力的自由落体、抛体运动只受重力，加速度为 g 竖直向下；绕地球做匀速圆周运动的卫星中的物体，万有引力全部提供向心力，加速度等于所在高度的重力加速度，处于完全失重状态，C 正确；完全失重时物体对弹簧测力计无拉力，弹簧测力计不能测重力，D 错误。',
        steps: [
          '① 完全失重条件：加速度竖直向下且大小等于 g。',
          '② 重力仍为 mg，A 错；视重（支持力/拉力）为零，B 对。',
          '③ 自由落体、抛体只受重力，加速度为 g；卫星中万有引力全部提供向心力，均为完全失重，C 对。',
          '④ 完全失重时弹簧测力计无示数，不能测重力，D 错。'
        ],
        method: '完全失重状态下，一切由重力产生的现象都会消失：液体不产生压强和浮力，天平、水银气压计无法使用，摆钟停摆；但物体仍受重力，做自由落体或抛体运动的加速度仍为 g。',
        diagramLabel: '完全失重：重力仍为 mg，视重为零',
        diagram: svg(`${BG}
          <rect x="80" y="36" width="190" height="150" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="175" y="60" text-anchor="middle" font-size="12" class="lc-blue">自由落体（不计阻力）</text>
          <circle cx="150" cy="98" r="14" class="lc-ball"/>
          <line x1="150" y1="112" x2="150" y2="176" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="164" y="146" font-size="12" class="lc-amber">mg = ma</text>
          <text x="110" y="164" text-anchor="middle" font-size="12" class="lc-muted">a = g，视重 0</text>
          <line x1="300" y1="40" x2="300" y2="190" class="lc-grid" stroke-width="1"/>
          <circle cx="470" cy="110" r="62" fill="none" class="lc-green-s" stroke-width="3"/>
          <circle cx="470" cy="110" r="12" class="lc-blue"/>
          <text x="470" y="114" text-anchor="middle" font-size="10" fill="#0b1220">卫星</text>
          <text x="470" y="196" text-anchor="middle" font-size="12" class="lc-text">万有引力全部提供向心力 → 完全失重</text>
          <text x="470" y="64" text-anchor="middle" font-size="12" class="lc-green">a = g（向心）</text>
          <text x="470" y="112" text-anchor="middle" font-size="0" fill="none"> </text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-amber">完全失重不是不受重力：重力仍为 mg，只是对支持物压力为零</text>`)
      }
    }
  ]
}
