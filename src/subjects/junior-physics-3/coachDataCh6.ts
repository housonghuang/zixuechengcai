import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh6: Record<string, CoachTab[]> = {
  'p8-mass': [
    {
      key: 'p8-mass-t1',
      label: '例 1 · 质量估测',
      panel: {
        title: '例 1（质量估测）',
        quizTitle: '下列估测最接近实际的是（　　）',
        options: [
          { key: 'A', text: '一个鸡蛋的质量约为 500 g' },
          { key: 'B', text: '一名中学生的质量约为 50 kg' },
          { key: 'C', text: '一枚一元硬币的质量约为 60 g' },
          { key: 'D', text: '一个苹果的质量约为 2 kg' }
        ],
        answer: 'B',
        wrongTip: '估测质量先换算成熟悉的单位，再与生活经验比较；鸡蛋约 50 g、硬币约 6 g、苹果约 150～250 g。',
        rightTip: '一名中学生的质量约 50 kg，B 最接近实际。',
        answerText: 'B（中学生约 50 kg）',
        analysis: '一个鸡蛋的质量约 50 g，A 中 500 g 偏大 10 倍；一名中学生的质量约 50 kg，B 合理；一枚一元硬币的质量约 6 g，C 中 60 g 偏大 10 倍；一个苹果的质量约 150～250 g，D 中 2 kg 偏大 10 倍左右。故选 B。',
        steps: [
          '①回忆常见质量估测：鸡蛋约 50 g，中学生约 50 kg。',
          '②判断 A：500 g 相当于 10 个鸡蛋，明显偏大。',
          '③判断 C：硬币约 6 g，60 g 偏大；判断 D：苹果约 200 g，2 kg 偏大。',
          '④只有 B 符合实际，选 B。'
        ],
        method: '质量估测题先把选项中的质量换算成熟悉的单位（如 500 g = 0.5 kg、2 kg = 2000 g），再与生活中同类物体的质量比较，注意“约”字和数量级。',
        formula: '1 t = 10³ kg，1 kg = 10³ g，1 g = 10³ mg',
        diagramLabel: '常见物体质量估测：鸡蛋 50 g、中学生 50 kg、硬币 6 g、苹果约 200 g',
        diagram: svg(`${BG}
          <text x="320" y="32" text-anchor="middle" font-size="14" class="lc-blue">常见物体的质量估测</text>
          <g>
            <rect x="34" y="52" width="128" height="92" rx="10" class="lc-panel" stroke-width="2"/>
            <text x="98" y="88" text-anchor="middle" font-size="20" class="lc-amber">50 g</text>
            <text x="98" y="114" text-anchor="middle" font-size="12" class="lc-text">一个鸡蛋</text>
            <text x="98" y="134" text-anchor="middle" font-size="11" class="lc-muted">A：500 g 偏大</text>
            <rect x="184" y="52" width="128" height="92" rx="10" class="lc-blue" opacity="0.85"/>
            <text x="248" y="88" text-anchor="middle" font-size="20" fill="#0b1220">50 kg</text>
            <text x="248" y="114" text-anchor="middle" font-size="12" fill="#0b1220">一名中学生</text>
            <text x="248" y="134" text-anchor="middle" font-size="11" fill="#0b1220">B：合理</text>
            <rect x="334" y="52" width="128" height="92" rx="10" class="lc-panel" stroke-width="2"/>
            <text x="398" y="88" text-anchor="middle" font-size="20" class="lc-amber">6 g</text>
            <text x="398" y="114" text-anchor="middle" font-size="12" class="lc-text">一枚一元硬币</text>
            <text x="398" y="134" text-anchor="middle" font-size="11" class="lc-muted">C：60 g 偏大</text>
            <rect x="484" y="52" width="128" height="92" rx="10" class="lc-panel" stroke-width="2"/>
            <text x="548" y="88" text-anchor="middle" font-size="18" class="lc-amber">约 200 g</text>
            <text x="548" y="114" text-anchor="middle" font-size="12" class="lc-text">一个苹果</text>
            <text x="548" y="134" text-anchor="middle" font-size="11" class="lc-muted">D：2 kg 偏大</text>
          </g>
          <text x="320" y="182" text-anchor="middle" font-size="13" class="lc-green">估测先换成熟悉的单位，再与生活经验比较</text>
          <text x="320" y="208" text-anchor="middle" font-size="12" class="lc-muted">1 t = 10³ kg　1 kg = 10³ g　1 g = 10³ mg</text>`)
      }
    },
    {
      key: 'p8-mass-t2',
      label: '例 2 · 质量是物体的属性',
      panel: {
        title: '例 2（质量是物体的属性）',
        quizTitle: '关于物体的质量，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '质量表示物体所含物质的多少' },
          { key: 'B', text: '一块铁压成铁片后质量不变' },
          { key: 'C', text: '冰熔化成水后质量变小' },
          { key: 'D', text: '宇航员从地球到太空后质量不变' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '质量是物体的属性，只与所含物质的多少有关，不随形状、状态、位置、温度改变。',
        rightTip: '铁压成铁片是形状变化，冰熔化成水是状态变化，宇航员到太空是位置变化，质量都不变，C 错误。',
        answerText: 'ABD',
        analysis: '质量表示物体所含物质的多少，A 正确；质量不随物体的形状、状态、位置和温度改变：一块铁压成铁片是形状变化，质量不变，B 正确；冰熔化成水是状态变化，质量不变，C 错误；宇航员从地球到太空是位置变化，质量不变，D 正确。',
        steps: [
          '①明确质量的定义：物体所含物质的多少，A 正确。',
          '②分析 B：铁压成铁片只改变形状，所含物质多少不变，质量不变。',
          '③分析 C：冰熔化成水是状态变化，质量不变，C 错误。',
          '④分析 D：位置变化不影响质量，D 正确；答案 ABD。'
        ],
        method: '判断质量是否变化，只看“所含物质的多少”是否改变：形状、状态、位置、温度变化都不改变质量；只有物质被削去、倒掉、燃烧消耗等使所含物质减少或增加时，质量才改变。',
        diagramLabel: '质量不随形状、状态、位置、温度改变',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="14" class="lc-blue">质量是物体的属性：不随形状、状态、位置、温度改变</text>
          <rect x="34" y="48" width="176" height="108" rx="10" class="lc-panel" stroke-width="2"/>
          <rect x="54" y="68" width="52" height="34" rx="8" class="lc-amber"/>
          <path d="M126,102 L158,102 L147,80 L135,80 Z" class="lc-amber" opacity="0.85"/>
          <text x="122" y="138" text-anchor="middle" font-size="12" class="lc-text">形状改变：质量不变</text>
          <rect x="232" y="48" width="176" height="108" rx="10" class="lc-panel" stroke-width="2"/>
          <rect x="250" y="68" width="40" height="36" rx="6" class="lc-blue-s" stroke-width="2"/>
          <path d="M308,104 C316,86 330,80 342,72 L354,86 C342,94 330,100 324,106 Z" class="lc-blue" opacity="0.8"/>
          <text x="320" y="138" text-anchor="middle" font-size="12" class="lc-text">状态改变：质量不变</text>
          <rect x="430" y="48" width="176" height="108" rx="10" class="lc-panel" stroke-width="2"/>
          <circle cx="478" cy="88" r="20" class="lc-green" opacity="0.85"/>
          <circle cx="556" cy="88" r="16" class="lc-muted" opacity="0.6"/>
          <line x1="500" y1="88" x2="534" y2="88" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="518" y="138" text-anchor="middle" font-size="12" class="lc-text">位置改变：质量不变</text>
          <text x="320" y="190" text-anchor="middle" font-size="13" class="lc-green">质量 = 物体所含物质的多少（物体本身的属性）</text>`)
      }
    },
    {
      key: 'p8-mass-t3',
      label: '例 3 · 托盘天平读数',
      panel: {
        title: '例 3（托盘天平读数）',
        quizTitle: '用托盘天平测量某物体的质量，横梁平衡时右盘中有 50 g、20 g、10 g 的砝码各一个，游码在标尺上的示数为 3.4 g，则该物体的质量为（　　）',
        options: [
          { key: 'A', text: '83.4 g' },
          { key: 'B', text: '80 g' },
          { key: 'C', text: '76.6 g' },
          { key: 'D', text: '86.4 g' }
        ],
        answer: 'A',
        wrongTip: '物体质量等于砝码总质量加上游码示数，不能漏加游码，也不能把游码减去。',
        rightTip: '50 g + 20 g + 10 g = 80 g，再加游码 3.4 g 得 83.4 g。',
        answerText: 'A（83.4 g）',
        analysis: '托盘天平平衡时，物体质量等于右盘中砝码总质量加上游码在标尺上所对的示数。砝码总质量 = 50 g + 20 g + 10 g = 80 g，游码示数为 3.4 g，所以物体质量 m = 80 g + 3.4 g = 83.4 g，A 正确。80 g 漏加了游码示数，76.6 g 把游码错误地减去，86.4 g 游码读数错误，均不正确。',
        steps: [
          '①读砝码：右盘有 50 g、20 g、10 g 各一个，总质量 80 g。',
          '②读游码：以游码左侧边缘所对刻度为准，示数为 3.4 g。',
          '③相加：m = 砝码总质量 + 游码示数 = 80 g + 3.4 g = 83.4 g。',
          '④对照选项，选 A。'
        ],
        method: '天平读数三步：一加砝码总质量，二读游码左侧边缘示数，三把两者相加。注意称量过程中不能调节平衡螺母；游码未归零就调平衡会使读数偏大。',
        formula: '物体质量 = 砝码总质量 + 游码示数',
        diagramLabel: '托盘天平：左物右码，砝码 80 g，游码 3.4 g，读数 83.4 g',
        diagram: svg(`${BG}
          <line x1="320" y1="42" x2="320" y2="146" class="lc-axis" stroke-width="4"/>
          <path d="M190,146 L450,146" class="lc-axis" stroke-width="3"/>
          <path d="M320,44 L250,70 M320,44 L390,70" class="lc-amber-s" stroke-width="3"/>
          <line x1="250" y1="70" x2="250" y2="94" class="lc-amber-s" stroke-width="2"/>
          <line x1="390" y1="70" x2="390" y2="94" class="lc-amber-s" stroke-width="2"/>
          <path d="M210,94 L290,94 L270,114 L230,114 Z" class="lc-panel" stroke-width="2"/>
          <path d="M350,94 L430,94 L410,114 L370,114 Z" class="lc-panel" stroke-width="2"/>
          <rect x="230" y="62" width="40" height="30" rx="4" class="lc-blue"/>
          <text x="250" y="132" text-anchor="middle" font-size="12" class="lc-blue">物体（左盘）</text>
          <rect x="360" y="62" width="24" height="30" rx="4" class="lc-amber"/>
          <rect x="386" y="66" width="20" height="26" rx="4" class="lc-amber" opacity="0.8"/>
          <text x="392" y="132" text-anchor="middle" font-size="12" class="lc-amber">砝码（右盘）</text>
          <rect x="80" y="164" width="480" height="14" rx="7" class="lc-panel" stroke-width="2"/>
          <rect x="112" y="167" width="26" height="8" rx="3" class="lc-amber"/>
          <text x="125" y="198" text-anchor="middle" font-size="11" class="lc-amber">游码 3.4 g（左侧为准）</text>
          <text x="320" y="214" text-anchor="middle" font-size="13" class="lc-green">m = 50 g + 20 g + 10 g + 3.4 g = 83.4 g</text>`)
      }
    }
  ],
  'p8-density': [
    {
      key: 'p8-density-t1',
      label: '例 1 · 密度概念辨析',
      panel: {
        title: '例 1（密度概念辨析）',
        quizTitle: '关于密度公式 ρ = m/V，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '物质的密度与它的质量成正比' },
          { key: 'B', text: '物质的密度与它的体积成反比' },
          { key: 'C', text: '同种物质在状态不变时，密度与质量、体积无关' },
          { key: 'D', text: '一块砖分成体积相等的两块后，每块的密度变为原来的一半' }
        ],
        answer: 'C',
        wrongTip: '密度是物质的一种特性，不能从公式的数学形式误认为 ρ 与 m 成正比、与 V 成反比。',
        rightTip: '同种物质状态不变时密度一定，与质量、体积无关；砖分成两块后密度不变。',
        answerText: 'C（密度与质量、体积无关）',
        analysis: '密度是物质的一种特性，同种物质在状态和温度不变时，密度是一定的，与物体的质量、体积、形状无关，不能由公式 ρ = m/V 误认为密度与质量成正比、与体积成反比，A、B 错误，C 正确；一块砖分成体积相等的两块后，每块的质量和体积都变为原来的一半，比值不变，密度不变，D 错误。',
        steps: [
          '①明确密度是物质的一种特性，同种物质状态不变时密度一定。',
          '②判断 A、B：ρ 是比值定义，不能说与 m 成正比、与 V 成反比，均错。',
          '③判断 C：密度与质量、体积无关，正确。',
          '④判断 D：砖分成两块，m、V 都减半，比值不变，密度不变，D 错。'
        ],
        method: '比值定义式理解：ρ = m/V 只提供计算密度的方法，同种物质 m 与 V 成正比，比值不变。判断“密度与质量、体积的关系”时，先看物质种类、状态、温度是否改变。',
        formula: 'ρ = m/V，变形：m = ρV，V = m/ρ',
        diagramLabel: '密度公式及变形：ρ 是物质的一种特性',
        diagram: svg(`${BG}
          <text x="320" y="32" text-anchor="middle" font-size="14" class="lc-blue">密度公式及其变形</text>
          <rect x="58" y="58" width="150" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="133" y="92" text-anchor="middle" font-size="15" class="lc-text">ρ = m / V</text>
          <rect x="245" y="58" width="150" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="320" y="92" text-anchor="middle" font-size="15" class="lc-text">m = ρV</text>
          <rect x="432" y="58" width="150" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="507" y="92" text-anchor="middle" font-size="15" class="lc-text">V = m / ρ</text>
          <line x1="208" y1="85" x2="245" y2="85" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="395" y1="85" x2="432" y2="85" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <rect x="70" y="134" width="500" height="62" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="320" y="160" text-anchor="middle" font-size="13" class="lc-green">ρ 是物质的一种特性：同种物质状态不变时，ρ 与 m、V 无关</text>
          <text x="320" y="184" text-anchor="middle" font-size="12" class="lc-muted">单位：kg/m³；1 g/cm³ = 1×10³ kg/m³</text>`)
      }
    },
    {
      key: 'p8-density-t2',
      label: '例 2 · 密度单位与物理意义',
      panel: {
        title: '例 2（密度单位与物理意义）',
        quizTitle: '关于密度及其单位，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '1 g/cm³ = 1×10³ kg/m³' },
          { key: 'B', text: '水的密度为 1.0×10³ kg/m³，表示 1 m³ 水的质量为 1.0×10³ kg' },
          { key: 'C', text: '同种物质的质量越大，密度越大' },
          { key: 'D', text: '密度在数值上等于单位体积某种物质的质量' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '密度是物质特性，同种物质密度与质量无关；单位换算时注意 1 cm³ = 10⁻⁶ m³。',
        rightTip: 'A、B、D 都正确；同种物质状态不变时密度一定，C 错误。',
        answerText: 'ABD',
        analysis: '1 g/cm³ = 1×10⁻³ kg ÷ 1×10⁻⁶ m³ = 1×10³ kg/m³，A 正确；水的密度为 1.0×10³ kg/m³，表示 1 m³ 水的质量为 1.0×10³ kg，B 正确；同种物质状态不变时密度一定，与质量无关，C 错误；由 ρ = m/V 可知密度在数值上等于单位体积某种物质的质量，D 正确。',
        steps: [
          '①换算单位：1 g/cm³ = 10⁻³ kg ÷ 10⁻⁶ m³ = 10³ kg/m³，A 正确。',
          '②理解物理意义：水的密度 1.0×10³ kg/m³ 表示 1 m³ 水质量为 1.0×10³ kg，B 正确。',
          '③辨析特性：同种物质密度与质量无关，C 错误。',
          '④理解定义：密度等于单位体积物质的质量，D 正确；答案 ABD。'
        ],
        method: '密度单位换算：g/cm³ 换算成 kg/m³ 乘 10³；kg/m³ 换算成 g/cm³ 除以 10³。物理意义表述要带单位：“1 m³ 的某物质质量为多少 kg”。',
        formula: '1 g/cm³ = 1×10³ kg/m³；1 kg/m³ = 1×10⁻³ g/cm³',
        diagramLabel: '密度单位换算：1 g/cm³ = 1×10³ kg/m³',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="14" class="lc-blue">密度单位换算：1 g/cm³ = 1×10³ kg/m³</text>
          <rect x="46" y="56" width="234" height="74" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="163" y="84" text-anchor="middle" font-size="15" class="lc-text">1 g/cm³</text>
          <text x="163" y="110" text-anchor="middle" font-size="12" class="lc-amber">= 10⁻³ kg ÷ 10⁻⁶ m³</text>
          <rect x="360" y="56" width="234" height="74" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="477" y="84" text-anchor="middle" font-size="15" class="lc-green">1×10³ kg/m³</text>
          <text x="477" y="110" text-anchor="middle" font-size="12" class="lc-muted">1 m³ 水的质量为 1.0×10³ kg</text>
          <line x1="280" y1="94" x2="360" y2="94" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="320" y="80" text-anchor="middle" font-size="12" class="lc-green">×10³</text>
          <rect x="80" y="148" width="480" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="320" y="172" text-anchor="middle" font-size="13" class="lc-text">水的密度 1.0×10³ kg/m³ = 1.0 g/cm³</text>
          <text x="320" y="194" text-anchor="middle" font-size="12" class="lc-muted">密度在数值上等于单位体积某种物质的质量</text>`)
      }
    },
    {
      key: 'p8-density-t3',
      label: '例 3 · m-V 图像',
      panel: {
        title: '例 3（m-V 图像求密度）',
        quizTitle: '甲、乙两种物质的 m-V 图像均为过原点的直线。当体积为 20 cm³ 时，甲的质量为 40 g，乙的质量为 20 g，则（　　）',
        options: [
          { key: 'A', text: '甲的密度为 2 g/cm³，乙的密度为 1 g/cm³' },
          { key: 'B', text: '甲的密度为 1 g/cm³，乙的密度为 2 g/cm³' },
          { key: 'C', text: '甲的密度为 0.5 g/cm³，乙的密度为 1 g/cm³' },
          { key: 'D', text: '甲的密度为 2 g/cm³，乙的密度为 4 g/cm³' }
        ],
        answer: 'A',
        wrongTip: '从图线或数据中找同一体积对应的质量，用 ρ = m/V 计算，不要看反图线的陡缓关系。',
        rightTip: 'ρ甲 = 40/20 = 2 g/cm³，ρ乙 = 20/20 = 1 g/cm³，甲图线更陡，A 正确。',
        answerText: 'A（ρ甲 = 2 g/cm³，ρ乙 = 1 g/cm³）',
        analysis: '由 m-V 图像或题给数据，体积 V = 20 cm³ 时，甲的质量 m甲 = 40 g，乙的质量 m乙 = 20 g。根据 ρ = m/V 得 ρ甲 = 40 g ÷ 20 cm³ = 2 g/cm³，ρ乙 = 20 g ÷ 20 cm³ = 1 g/cm³，所以 ρ甲 > ρ乙，A 正确。在 m-V 图像中，过原点的直线斜率表示密度，甲的图线更陡，也能说明甲的密度更大；B、C、D 计算结果或比值关系均错误。',
        steps: [
          '①看清坐标轴：横轴为体积 V，纵轴为质量 m。',
          '②找数据点：V = 20 cm³ 时 m甲 = 40 g，m乙 = 20 g。',
          '③用 ρ = m/V 计算：ρ甲 = 40/20 = 2 g/cm³，ρ乙 = 20/20 = 1 g/cm³。',
          '④比较图线陡缓：甲更陡，密度更大，选 A。'
        ],
        method: 'm-V 图像问题：过原点的倾斜直线表示质量与体积成正比；斜率 m/V 等于密度，图线越陡密度越大；同种物质的图线重合，不同物质图线不同。读图先看坐标轴物理量和单位。',
        formula: 'ρ = m/V = m-V 图线的斜率',
        diagramLabel: '甲、乙的 m-V 图像：V = 20 cm³ 时甲 40 g、乙 20 g',
        diagram: svg(`${BG}
          <line x1="100" y1="176" x2="570" y2="176" class="lc-axis" stroke-width="2"/>
          <line x1="100" y1="176" x2="100" y2="36" class="lc-axis" stroke-width="2"/>
          <text x="560" y="202" font-size="12" class="lc-muted">V/cm³</text>
          <text x="68" y="44" font-size="12" class="lc-muted">m/g</text>
          <line x1="100" y1="176" x2="420" y2="56" class="lc-blue-s" stroke-width="3"/>
          <line x1="100" y1="176" x2="420" y2="126" class="lc-amber-s" stroke-width="3"/>
          <line x1="420" y1="176" x2="420" y2="56" class="lc-muted" stroke-dasharray="5 4"/>
          <line x1="100" y1="56" x2="420" y2="56" class="lc-muted" stroke-dasharray="5 4"/>
          <line x1="100" y1="126" x2="420" y2="126" class="lc-muted" stroke-dasharray="5 4"/>
          <text x="436" y="62" font-size="12" class="lc-blue">甲（20, 40）</text>
          <text x="436" y="132" font-size="12" class="lc-amber">乙（20, 20）</text>
          <text x="430" y="194" font-size="12" class="lc-muted">20</text>
          <text x="62" y="62" font-size="11" class="lc-muted">40</text>
          <text x="62" y="132" font-size="11" class="lc-muted">20</text>
          <text x="320" y="218" text-anchor="middle" font-size="13" class="lc-green">ρ甲 = 40/20 = 2 g/cm³，ρ乙 = 20/20 = 1 g/cm³</text>`)
      }
    }
  ],
  'p8-measure-density': [
    {
      key: 'p8-measure-density-t1',
      label: '例 1 · 量筒读数',
      panel: {
        title: '例 1（量筒读数与俯视仰视）',
        quizTitle: '用量筒测量液体体积时，视线应与凹液面最低处相平。若某同学俯视凹液面最低处，读数为 40 mL，则量筒内液体的实际体积（　　）',
        options: [
          { key: 'A', text: '大于 40 mL' },
          { key: 'B', text: '小于 40 mL' },
          { key: 'C', text: '等于 40 mL' },
          { key: 'D', text: '无法确定' }
        ],
        answer: 'B',
        wrongTip: '俯视读数偏大，即读数大于实际体积；仰视读数偏小，即读数小于实际体积。',
        rightTip: '俯视读数为 40 mL，读数偏大，实际体积小于 40 mL，选 B。',
        answerText: 'B（小于 40 mL）',
        analysis: '用量筒读数时，视线应与凹液面最低处相平。若俯视凹液面最低处，视线斜向下，读出的刻度值比实际液面位置偏大，即读数大于实际体积；所以读数为 40 mL 时，实际体积小于 40 mL，B 正确，A、C 错误。仰视时相反，读数偏小、实际体积偏大。',
        steps: [
          '①明确正确读数方法：视线与凹液面最低处相平。',
          '②判断俯视：视线从上往下斜射，读到的刻度偏大。',
          '③读数 40 mL 偏大，说明实际体积比 40 mL 小。',
          '④对照选项，选 B。'
        ],
        method: '量筒读数口诀：“俯视读大实际小，仰视读小实际大，平视相平才准确”。同时注意 1 mL = 1 cm³，量筒放在水平桌面上，不能加热。',
        formula: '1 mL = 1 cm³；1 L = 10³ mL = 10³ cm³',
        diagramLabel: '量筒俯视读数：读数 40 mL 偏大，实际体积偏小',
        diagram: svg(`${BG}
          <rect x="150" y="38" width="70" height="152" rx="8" class="lc-panel" stroke-width="3"/>
          <path d="M154,128 C174,140 196,140 216,128 L216,188 L154,188 Z" class="lc-blue" opacity="0.6"/>
          <path d="M154,128 C174,140 196,140 216,128" fill="none" class="lc-blue-s" stroke-width="2"/>
          <line x1="154" y1="136" x2="224" y2="136" class="lc-red-s" stroke-dasharray="5 4" stroke-width="1.5"/>
          <text x="236" y="142" font-size="12" class="lc-red">实际液面</text>
          <circle cx="420" cy="76" r="9" class="lc-amber"/>
          <line x1="410" y1="82" x2="222" y2="124" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <text x="360" y="58" text-anchor="middle" font-size="12" class="lc-amber">俯视：视线斜向下</text>
          <text x="185" y="212" text-anchor="middle" font-size="12" class="lc-muted">读数 40 mL（偏大）</text>
          <rect x="430" y="112" width="170" height="74" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="515" y="140" text-anchor="middle" font-size="12" class="lc-text">俯视读大 → 实际偏小</text>
          <text x="515" y="164" text-anchor="middle" font-size="12" class="lc-text">仰视读小 → 实际偏大</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-green">视线与凹液面最低处相平；1 mL = 1 cm³</text>`)
      }
    },
    {
      key: 'p8-measure-density-t2',
      label: '例 2 · 剩余法与误差',
      panel: {
        title: '例 2（剩余法测液体密度与误差）',
        quizTitle: '用天平和量筒测量液体密度，采用剩余法：先测烧杯和液体总质量 m₁，将部分液体倒入量筒测体积 V，再测烧杯和剩余液体总质量 m₂。下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '量筒中液体的质量为 m₁ − m₂' },
          { key: 'B', text: '液体密度的表达式为 ρ = (m₁ − m₂)/V' },
          { key: 'C', text: '若先测空烧杯质量，再测烧杯和液体总质量，然后将液体全部倒入量筒测体积，因烧杯壁残留会使 V 偏小、ρ 偏大' },
          { key: 'D', text: '这种剩余法会使测得的密度比真实值偏小' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '剩余法中量筒内液体质量等于总质量减剩余质量；先空烧杯后倒量筒会因残留使体积偏小。',
        rightTip: 'm = m₁ − m₂，ρ = (m₁ − m₂)/V；先空烧杯后全部倒入量筒，残留使 V 偏小、ρ 偏大，D 错误。',
        answerText: 'ABC',
        analysis: '用剩余法测量时，倒入量筒中的液体质量等于烧杯和液体总质量减去烧杯和剩余液体总质量，即 m = m₁ − m₂，A 正确；量筒中液体体积为 V，由 ρ = m/V 得 ρ = (m₁ − m₂)/V，B 正确；若先测空烧杯质量，再测烧杯和液体总质量，然后将液体全部倒入量筒测体积，烧杯壁残留少量液体，使测得体积 V 偏小，而质量差为全部液体的质量，由 ρ = m/V 可知测得密度偏大，C 正确；剩余法使量筒中液体的质量和体积对应准确，误差较小，不会使密度偏小，D 错误。',
        steps: [
          '①明确剩余法步骤：先总质量 m₁，倒部分入量筒读 V，再测剩余 m₂。',
          '②量筒中液体质量 m = m₁ − m₂，密度 ρ = (m₁ − m₂)/V，A、B 正确。',
          '③分析先空烧杯方案：烧杯壁残留使 V 偏小、ρ 偏大，C 正确。',
          '④剩余法误差小，D 错误；答案 ABC。'
        ],
        method: '液体密度实验首选剩余法：总质量、倒出体积、剩余质量三者对应量筒中的液体。误差分析先判断 m、V 偏大偏小，再由 ρ = m/V 判断密度变化。',
        formula: 'ρ = (m₁ − m₂)/V',
        diagramLabel: '剩余法测液体密度：m₁ → 量筒 V → m₂',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="14" class="lc-blue">液体密度测量：剩余法</text>
          <rect x="34" y="52" width="168" height="96" rx="10" class="lc-panel" stroke-width="2"/>
          <path d="M74,128 L74,84 L142,84 L142,128 Z" class="lc-blue-s" stroke-width="2"/>
          <path d="M78,104 L138,104 L138,126 L78,126 Z" class="lc-amber" opacity="0.75"/>
          <text x="118" y="76" text-anchor="middle" font-size="12" class="lc-text">m₁（烧杯+液体）</text>
          <rect x="236" y="52" width="168" height="96" rx="10" class="lc-panel" stroke-width="2"/>
          <rect x="286" y="76" width="52" height="70" rx="6" class="lc-blue-s" stroke-width="2"/>
          <path d="M290,104 L334,104 L334,142 L290,142 Z" class="lc-amber" opacity="0.75"/>
          <text x="320" y="66" text-anchor="middle" font-size="12" class="lc-green">量筒读 V</text>
          <rect x="438" y="52" width="168" height="96" rx="10" class="lc-panel" stroke-width="2"/>
          <path d="M478,128 L478,84 L546,84 L546,128 Z" class="lc-blue-s" stroke-width="2"/>
          <path d="M482,114 L542,114 L542,126 L482,126 Z" class="lc-amber" opacity="0.75"/>
          <text x="522" y="76" text-anchor="middle" font-size="12" class="lc-text">m₂（烧杯+剩余）</text>
          <line x1="202" y1="100" x2="236" y2="100" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="404" y1="100" x2="438" y2="100" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <text x="320" y="186" text-anchor="middle" font-size="14" class="lc-green">m = m₁ − m₂　　ρ = (m₁ − m₂) / V</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lc-muted">量筒中液体质量与体积对应准确，避免残留误差</text>`)
      }
    },
    {
      key: 'p8-measure-density-t3',
      label: '例 3 · 排水法测石块密度',
      panel: {
        title: '例 3（排水法测石块密度）',
        quizTitle: '用天平和量筒测量小石块的密度：天平测得石块质量为 27 g；量筒中原有 40 mL 水，将石块用细线系住浸没后，液面上升到 50 mL。则石块的密度为（　　）',
        options: [
          { key: 'A', text: '0.54 g/cm³' },
          { key: 'B', text: '2.7 g/cm³' },
          { key: 'C', text: '0.9 g/cm³' },
          { key: 'D', text: '27 g/cm³' }
        ],
        answer: 'B',
        wrongTip: '石块体积等于液面上升部分水的体积 V = V₂ − V₁，不能直接用 40 mL 或 50 mL。',
        rightTip: 'V = 50 − 40 = 10 cm³，ρ = 27 g ÷ 10 cm³ = 2.7 g/cm³，选 B。',
        answerText: 'B（2.7 g/cm³）',
        analysis: '石块用细线系住浸没在水中，排开水的体积等于石块的体积：V = V₂ − V₁ = 50 mL − 40 mL = 10 mL = 10 cm³。石块质量 m = 27 g，由 ρ = m/V 得石块密度 ρ = 27 g ÷ 10 cm³ = 2.7 g/cm³，B 正确。若用 50 mL 作体积会算得 0.54 g/cm³，误选 A。',
        steps: [
          '①读量筒：原有水 V₁ = 40 mL，放入石块后总体积 V₂ = 50 mL。',
          '②求石块体积：V = V₂ − V₁ = 10 mL = 10 cm³。',
          '③求密度：ρ = m/V = 27 g ÷ 10 cm³ = 2.7 g/cm³。',
          '④对照选项，选 B。'
        ],
        method: '排水法测固体密度：先测质量 m，再测 V₁、V₂，V = V₂ − V₁，ρ = m/(V₂ − V₁)。量筒中水要“适量”——能浸没石块且不超量程；细线要细，石块缓慢放入。',
        formula: 'V = V₂ − V₁，ρ = m/(V₂ − V₁)',
        diagramLabel: '排水法测石块密度：40 mL 升至 50 mL，m = 27 g',
        diagram: svg(`${BG}
          <rect x="80" y="42" width="62" height="140" rx="8" class="lc-panel" stroke-width="3"/>
          <path d="M84,120 L138,120 L138,178 L84,178 Z" class="lc-blue" opacity="0.55"/>
          <text x="111" y="204" text-anchor="middle" font-size="12" class="lc-text">V₁ = 40 mL</text>
          <line x1="160" y1="96" x2="220" y2="96" class="lc-text" marker-end="url(#p8-axis)"/>
          <rect x="240" y="42" width="62" height="140" rx="8" class="lc-panel" stroke-width="3"/>
          <path d="M244,96 L298,96 L298,178 L244,178 Z" class="lc-blue" opacity="0.55"/>
          <circle cx="271" cy="162" r="14" class="lc-amber"/>
          <text x="271" y="204" text-anchor="middle" font-size="12" class="lc-text">V₂ = 50 mL</text>
          <text x="356" y="72" font-size="13" class="lc-amber">石块 m = 27 g</text>
          <text x="356" y="100" font-size="13" class="lc-text">V = V₂ − V₁ = 10 cm³</text>
          <text x="356" y="128" font-size="13" class="lc-green">ρ = 27 g ÷ 10 cm³</text>
          <text x="356" y="154" font-size="14" class="lc-green">  = 2.7 g/cm³</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lc-muted">先测质量后测体积；细线系住缓慢浸没，防止砸坏量筒</text>`)
      }
    }
  ],
  'p8-density-life': [
    {
      key: 'p8-density-life-t1',
      label: '例 1 · 水结冰与冻裂',
      panel: {
        title: '例 1（水结冰与水管冻裂）',
        quizTitle: '冬天，盛满水的玻璃瓶放在室外容易冻裂，原因是（　　）',
        options: [
          { key: 'A', text: '水结冰后质量变大，体积变大' },
          { key: 'B', text: '水结冰后质量不变，体积变大，密度变小' },
          { key: 'C', text: '水结冰后质量不变，体积变小，密度变大' },
          { key: 'D', text: '水结冰后质量变小，体积不变' }
        ],
        answer: 'B',
        wrongTip: '水结冰是状态变化，质量不变；冰的密度小于水，体积变大，不是质量变大。',
        rightTip: '质量不变，ρ冰 < ρ水，由 V = m/ρ 知体积变大，把瓶子胀裂，选 B。',
        answerText: 'B（质量不变，体积变大，密度变小）',
        analysis: '水结成冰后状态改变，但所含物质的多少不变，质量不变，A、D 错误；冰的密度 0.9×10³ kg/m³ 小于水的密度 1.0×10³ kg/m³，质量相同时由 V = m/ρ 可知冰的体积比水的大，密度变小，因此装满水的玻璃瓶结冰后会被胀裂，B 正确、C 错误。',
        steps: [
          '①明确物态变化：水结冰，状态改变，质量不变。',
          '②比较密度：ρ冰 = 0.9×10³ kg/m³ < ρ水 = 1.0×10³ kg/m³。',
          '③由 V = m/ρ 判断：质量不变，密度变小，体积变大。',
          '④体积膨胀把玻璃瓶胀裂，选 B。'
        ],
        method: '水结冰模型：质量不变，密度变小（约为原来的 0.9 倍），体积变大（约为原来的 10/9 倍）。生活应用：冬天水管冻裂、装满水的玻璃瓶冻裂、湖面冰层下水温约 4 ℃。',
        formula: 'ρ = m/V；水结冰：m 不变，V冰/V水 = ρ水/ρ冰 = 10/9',
        diagramLabel: '水结冰后质量不变、体积变大、密度变小',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="14" class="lc-blue">水结冰：质量不变，体积变大，密度变小</text>
          <rect x="70" y="60" width="130" height="118" rx="12" class="lc-panel" stroke-width="3"/>
          <path d="M78,110 L192,110 L192,170 L78,170 Z" class="lc-amber" opacity="0.65"/>
          <text x="135" y="196" text-anchor="middle" font-size="12" class="lc-amber">水：V = m/ρ水</text>
          <line x1="220" y1="120" x2="290" y2="120" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="255" y="104" text-anchor="middle" font-size="12" class="lc-green">结成冰</text>
          <rect x="310" y="52" width="150" height="134" rx="12" class="lc-red-s" stroke-width="3"/>
          <path d="M318,76 L404,76 L452,64 L452,178 L318,180 Z" class="lc-blue" opacity="0.55"/>
          <path d="M420,100 L440,116 L424,130 L444,148" fill="none" class="lc-red-s" stroke-width="2"/>
          <text x="385" y="204" text-anchor="middle" font-size="12" class="lc-blue">冰：V = m/ρ冰（体积变大）</text>
          <text x="530" y="92" text-anchor="middle" font-size="12" class="lc-text">ρ水 = 1.0 g/cm³</text>
          <text x="530" y="118" text-anchor="middle" font-size="12" class="lc-blue">ρ冰 = 0.9 g/cm³</text>
          <text x="530" y="150" text-anchor="middle" font-size="13" class="lc-red">水管、玻璃瓶冻裂</text>`)
      }
    },
    {
      key: 'p8-density-life-t2',
      label: '例 2 · 密度知识的应用',
      panel: {
        title: '例 2（密度知识在生活中的应用）',
        quizTitle: '关于密度知识在生活中的应用，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '可以利用密度鉴别物质，但不同物质密度也可能相同，还需结合颜色、气味等性质' },
          { key: 'B', text: '盐水选种时，若盐水密度偏大，可以加水稀释' },
          { key: 'C', text: '鉴定牛奶、酒的品质时，可以通过测量密度来判断' },
          { key: 'D', text: '产品包装应选用密度越大的材料越好，这样更轻便' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '选种时盐水密度偏大应加水、偏小应加盐；包装材料要选密度小的才轻便。',
        rightTip: 'A、B、C 正确；包装选用密度大的材料会使质量更大，D 错误。',
        answerText: 'ABC',
        analysis: '不同物质密度一般不同，可用密度鉴别物质，但有些不同物质密度可能相同，还需结合颜色、气味、硬度等性质，A 正确；盐水选种时，若盐水密度偏大，应加水稀释使密度减小到要求值，B 正确；牛奶、酒掺水或浓度不同时密度不同，测密度可鉴定品质，C 正确；产品包装应选用密度小的材料以减轻质量，选用密度大的材料会使质量更大，D 错误。',
        steps: [
          '①鉴别物质：密度是特性之一，但还需结合其他性质，A 正确。',
          '②盐水选种：密度偏大加水、偏小加盐，B 正确。',
          '③鉴定牛奶、酒：测密度判断是否掺水，C 正确。',
          '④材料选择：包装要轻便应选密度小的材料，D 错误；答案 ABC。'
        ],
        method: '密度应用四类：鉴别物质（测 ρ 查表）、求质量（m = ρV）、求体积（V = m/ρ）、判断空心。生活应用还包括盐水选种、鉴定牛奶和酒、选择低密度材料减轻质量。',
        diagramLabel: '密度与社会生活：鉴别物质、盐水选种、鉴定牛奶和酒、材料选择',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="14" class="lc-blue">密度与社会生活</text>
          <rect x="30" y="50" width="132" height="100" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="96" y="80" text-anchor="middle" font-size="13" class="lc-amber">鉴别物质</text>
          <text x="96" y="106" text-anchor="middle" font-size="11" class="lc-text">测 ρ 对照密度表</text>
          <text x="96" y="128" text-anchor="middle" font-size="11" class="lc-muted">还需颜色气味等</text>
          <rect x="178" y="50" width="132" height="100" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="244" y="80" text-anchor="middle" font-size="13" class="lc-amber">盐水选种</text>
          <text x="244" y="106" text-anchor="middle" font-size="11" class="lc-text">密度大加水</text>
          <text x="244" y="128" text-anchor="middle" font-size="11" class="lc-text">密度小加盐</text>
          <rect x="326" y="50" width="132" height="100" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="392" y="80" text-anchor="middle" font-size="13" class="lc-amber">鉴定牛奶、酒</text>
          <text x="392" y="106" text-anchor="middle" font-size="11" class="lc-text">测密度</text>
          <text x="392" y="128" text-anchor="middle" font-size="11" class="lc-text">判断是否掺水</text>
          <rect x="474" y="50" width="136" height="100" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="542" y="80" text-anchor="middle" font-size="13" class="lc-amber">材料选择</text>
          <text x="542" y="106" text-anchor="middle" font-size="11" class="lc-text">飞机：低密度材料</text>
          <text x="542" y="128" text-anchor="middle" font-size="11" class="lc-text">包装：密度小</text>
          <text x="320" y="188" text-anchor="middle" font-size="13" class="lc-green">密度是物质的一种特性，可用于鉴别、选种、鉴定品质</text>`)
      }
    },
    {
      key: 'p8-density-life-t3',
      label: '例 3 · 冰熔化成水',
      panel: {
        title: '例 3（冰熔化成水的计算）',
        quizTitle: '一块冰的体积为 100 cm³（ρ冰 = 0.9 g/cm³，ρ水 = 1.0 g/cm³），全部熔化成水后，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '水的质量为 90 g，体积为 90 cm³' },
          { key: 'B', text: '水的质量为 100 g，体积为 100 cm³' },
          { key: 'C', text: '水的质量为 90 g，体积为 100 cm³' },
          { key: 'D', text: '水的质量为 100 g，体积为 90 cm³' }
        ],
        answer: 'A',
        wrongTip: '冰熔化成水质量不变，先用 m = ρ冰V冰 求质量，再用 V = m/ρ水 求水的体积。',
        rightTip: 'm = 0.9×100 = 90 g，熔化后质量仍为 90 g，V水 = 90/1.0 = 90 cm³，选 A。',
        answerText: 'A（水 90 g，体积 90 cm³）',
        analysis: '冰的质量 m = ρ冰V冰 = 0.9 g/cm³ × 100 cm³ = 90 g。冰全部熔化成水后，状态改变但质量不变，水的质量仍为 90 g；水的体积 V水 = m/ρ水 = 90 g ÷ 1.0 g/cm³ = 90 cm³。所以熔化后体积减小了 100 cm³ − 90 cm³ = 10 cm³，A 正确，B、C、D 错误。',
        steps: [
          '①由 m = ρ冰V冰 求冰的质量：0.9 g/cm³ × 100 cm³ = 90 g。',
          '②熔化过程质量不变，水的质量 m水 = 90 g。',
          '③由 V = m/ρ水 求水的体积：90 g ÷ 1.0 g/cm³ = 90 cm³。',
          '④体积减小 10 cm³，选 A。'
        ],
        method: '冰熔化成水：质量不变；体积之比 V水∶V冰 = ρ冰∶ρ水 = 9∶10；密度变大。水结成冰则相反：质量不变，体积变大到原来的 10/9 倍。',
        formula: 'm = ρV；冰熔化成水：m 不变，V水 = m/ρ水',
        diagramLabel: '冰 100 cm³ 熔化成水：质量 90 g 不变，体积 90 cm³',
        diagram: svg(`${BG}
          <rect x="70" y="58" width="150" height="112" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="145" y="86" text-anchor="middle" font-size="13" class="lc-blue">冰</text>
          <text x="145" y="112" text-anchor="middle" font-size="12" class="lc-text">V冰 = 100 cm³</text>
          <text x="145" y="136" text-anchor="middle" font-size="12" class="lc-text">ρ冰 = 0.9 g/cm³</text>
          <text x="145" y="158" text-anchor="middle" font-size="12" class="lc-amber">m冰 = 90 g</text>
          <line x1="232" y1="112" x2="300" y2="112" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="266" y="96" text-anchor="middle" font-size="12" class="lc-green">熔化</text>
          <rect x="320" y="68" width="150" height="96" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="395" y="94" text-anchor="middle" font-size="13" class="lc-blue">水</text>
          <text x="395" y="118" text-anchor="middle" font-size="12" class="lc-text">m水 = 90 g（不变）</text>
          <text x="395" y="140" text-anchor="middle" font-size="12" class="lc-text">V水 = 90/1.0 = 90 cm³</text>
          <rect x="494" y="58" width="120" height="112" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="554" y="88" text-anchor="middle" font-size="12" class="lc-muted">质量</text>
          <text x="554" y="116" text-anchor="middle" font-size="16" class="lc-green">不变</text>
          <text x="554" y="148" text-anchor="middle" font-size="11" class="lc-text">体积减小 10 cm³</text>
          <text x="320" y="204" text-anchor="middle" font-size="13" class="lc-green">冰熔化成水：质量不变，体积变为原来的 9/10</text>`)
      }
    }
  ],
  'p8-density-topic': [
    {
      key: 'p8-density-topic-t1',
      label: '例 1 · 天平量筒读数与固体密度',
      panel: {
        title: '例 1（天平量筒读数与固体密度）',
        quizTitle: '小明用天平和量筒测量小石块的密度：天平平衡时右盘中有 50 g、20 g 的砝码各一个，游码示数为 4 g；量筒中原有 30 mL 水，将石块浸没后液面上升到 50 mL。则小石块的密度为（　　）',
        options: [
          { key: 'A', text: '3.7 g/cm³' },
          { key: 'B', text: '2.47 g/cm³' },
          { key: 'C', text: '1.48 g/cm³' },
          { key: 'D', text: '7.4 g/cm³' }
        ],
        answer: 'A',
        wrongTip: '质量 = 砝码总质量 + 游码示数；体积 = 放入后总体积 − 原来水的体积，不能直接用 30 mL 或 50 mL。',
        rightTip: 'm = 50 + 20 + 4 = 74 g，V = 50 − 30 = 20 cm³，ρ = 74/20 = 3.7 g/cm³，选 A。',
        answerText: 'A（3.7 g/cm³）',
        analysis: '石块质量 m = 砝码总质量 + 游码示数 = 50 g + 20 g + 4 g = 74 g；石块浸没后排开水的体积等于石块体积，V = 50 mL − 30 mL = 20 mL = 20 cm³；由 ρ = m/V 得石块密度 ρ = 74 g ÷ 20 cm³ = 3.7 g/cm³，A 正确。若误用 30 mL 或 50 mL 作体积，会分别得到 2.47 g/cm³ 或 1.48 g/cm³，均错误。',
        steps: [
          '①读天平：m = 50 g + 20 g + 4 g = 74 g。',
          '②读量筒：V = 50 mL − 30 mL = 20 cm³。',
          '③代入公式：ρ = m/V = 74 g ÷ 20 cm³ = 3.7 g/cm³。',
          '④对照选项，选 A。'
        ],
        method: '固体密度测量综合读数：天平“砝码 + 游码（左侧）”，量筒“V₂ − V₁”，再代入 ρ = m/V。注意 1 mL = 1 cm³，先测质量后测体积可避免沾水误差。',
        formula: 'ρ = m/(V₂ − V₁)',
        diagramLabel: '天平测质量 74 g，量筒排水法测体积 20 cm³，密度 3.7 g/cm³',
        diagram: svg(`${BG}
          <text x="320" y="30" text-anchor="middle" font-size="14" class="lc-blue">天平测质量 + 量筒排水法测体积</text>
          <rect x="40" y="50" width="240" height="80" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="160" y="80" text-anchor="middle" font-size="13" class="lc-text">m = 50 g + 20 g + 4 g</text>
          <text x="160" y="106" text-anchor="middle" font-size="14" class="lc-amber">= 74 g</text>
          <rect x="330" y="50" width="270" height="80" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="465" y="80" text-anchor="middle" font-size="13" class="lc-text">V = 50 mL − 30 mL</text>
          <text x="465" y="106" text-anchor="middle" font-size="14" class="lc-amber">= 20 cm³</text>
          <line x1="280" y1="90" x2="330" y2="90" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <rect x="120" y="150" width="400" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="320" y="182" text-anchor="middle" font-size="15" class="lc-green">ρ = m / V = 74 g ÷ 20 cm³ = 3.7 g/cm³</text>`)
      }
    },
    {
      key: 'p8-density-topic-t2',
      label: '例 2 · 液体密度剩余法与误差',
      panel: {
        title: '例 2（液体密度剩余法与误差分析）',
        quizTitle: '测量液体密度时，甲、乙两组分别采用不同方案：甲组先测空烧杯质量 m₀，再测烧杯和液体总质量 m₁，然后将液体全部倒入量筒测体积 V；乙组先测烧杯和液体总质量 m₁，倒入量筒测体积 V，再测烧杯和剩余液体质量 m₂。下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '甲组测得密度表达式为 ρ = (m₁ − m₀)/V' },
          { key: 'B', text: '乙组测得密度表达式为 ρ = (m₁ − m₂)/V' },
          { key: 'C', text: '甲组因烧杯壁残留液体，测得体积偏小，密度偏大' },
          { key: 'D', text: '乙组因烧杯壁残留液体，测得密度偏大' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '甲组把液体全部倒入量筒，烧杯壁残留使体积 V 偏小；乙组测的是量筒中液体的质量和体积，对应准确。',
        rightTip: '甲组 ρ = (m₁ − m₀)/V，残留使 V 偏小、ρ 偏大；乙组 ρ = (m₁ − m₂)/V 误差小，D 错误。',
        answerText: 'ABC',
        analysis: '甲组液体质量为 m₁ − m₀，量筒测得体积为 V，所以 ρ = (m₁ − m₀)/V，A 正确；乙组倒入量筒中的液体质量为 m₁ − m₂，体积为 V，所以 ρ = (m₁ − m₂)/V，B 正确；甲组将液体全部倒入量筒时，烧杯壁残留少量液体，使测得体积 V 偏小，而质量差 m₁ − m₀ 是全部液体的质量，由 ρ = m/V 可知测得密度偏大，C 正确；乙组测量的是量筒中液体的质量和对应体积，残留液体留在烧杯中对 m₁ − m₂ 和 V 均无影响，密度不会因此偏大，D 错误。',
        steps: [
          '①甲组：质量 m = m₁ − m₀，表达式 ρ = (m₁ − m₀)/V，A 正确。',
          '②乙组：质量 m = m₁ − m₂，表达式 ρ = (m₁ − m₂)/V，B 正确。',
          '③甲组误差：烧杯壁残留 → V 偏小 → ρ 偏大，C 正确。',
          '④乙组为剩余法，量筒内液体 m、V 对应准确，D 错误；答案 ABC。'
        ],
        method: '液体密度实验方案评价：优先选剩余法，使“倒出的液体”质量与量筒中体积相对应。误差分析模板：某操作使 m 或 V 偏大/偏小 → 由 ρ = m/V 判断 ρ 偏大/偏小。',
        formula: '剩余法：ρ = (m₁ − m₂)/V',
        diagramLabel: '两种液体密度测量方案对比：甲组残留使 ρ 偏大，乙组剩余法误差小',
        diagram: svg(`${BG}
          <text x="320" y="28" text-anchor="middle" font-size="14" class="lc-blue">两种液体密度测量方案对比</text>
          <rect x="30" y="46" width="280" height="126" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="170" y="70" text-anchor="middle" font-size="13" class="lc-amber">甲：先空烧杯，后全部倒入量筒</text>
          <text x="170" y="96" text-anchor="middle" font-size="11" class="lc-text">ρ = (m₁ − m₀)/V</text>
          <text x="170" y="120" text-anchor="middle" font-size="11" class="lc-red">烧杯残留 → V 偏小</text>
          <text x="170" y="144" text-anchor="middle" font-size="12" class="lc-red">测得 ρ 偏大</text>
          <rect x="330" y="46" width="280" height="126" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="470" y="70" text-anchor="middle" font-size="13" class="lc-green">乙：剩余法</text>
          <text x="470" y="96" text-anchor="middle" font-size="11" class="lc-text">ρ = (m₁ − m₂)/V</text>
          <text x="470" y="120" text-anchor="middle" font-size="11" class="lc-text">m₁：烧杯 + 液体</text>
          <text x="470" y="144" text-anchor="middle" font-size="12" class="lc-green">m₂：烧杯 + 剩余液体　误差小</text>`)
      }
    },
    {
      key: 'p8-density-topic-t3',
      label: '例 3 · m-V 图像与空心球',
      panel: {
        title: '例 3（m-V 图像与空心球综合）',
        quizTitle: '甲、乙两物质的 m-V 图像均为过原点的直线，体积为 20 cm³ 时，甲的质量为 40 g、乙的质量为 20 g。另有一体积为 30 cm³、质量为 178 g 的铜球（ρ铜 = 8.9 g/cm³）。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: 'ρ甲 = 2 g/cm³，ρ乙 = 1 g/cm³；铜球是空心的，空心体积为 10 cm³' },
          { key: 'B', text: 'ρ甲 = 1 g/cm³，ρ乙 = 2 g/cm³；铜球是空心的，空心体积为 10 cm³' },
          { key: 'C', text: 'ρ甲 = 2 g/cm³，ρ乙 = 1 g/cm³；铜球是实心的' },
          { key: 'D', text: 'ρ甲 = 2 g/cm³，ρ乙 = 1 g/cm³；铜球是空心的，空心体积为 20 cm³' }
        ],
        answer: 'A',
        wrongTip: '图像斜率表示密度；判断空心先算同质量铜的体积，再用球体积减去铜的体积得空心体积。',
        rightTip: 'ρ甲 = 40/20 = 2 g/cm³，ρ乙 = 1 g/cm³；V铜 = 178/8.9 = 20 cm³ < 30 cm³，空心体积 10 cm³，选 A。',
        answerText: 'A（ρ甲 = 2 g/cm³，ρ乙 = 1 g/cm³；空心体积 10 cm³）',
        analysis: '由 m-V 图像或题给数据得 ρ甲 = 40 g ÷ 20 cm³ = 2 g/cm³，ρ乙 = 20 g ÷ 20 cm³ = 1 g/cm³，甲图线更陡，密度更大。铜球中铜的体积 V铜 = m/ρ铜 = 178 g ÷ 8.9 g/cm³ = 20 cm³，小于球的总体积 30 cm³，所以铜球是空心的；空心部分体积 V空 = V球 − V铜 = 30 cm³ − 20 cm³ = 10 cm³。故 A 正确，B、C、D 错误。',
        steps: [
          '①由图像数据求密度：ρ甲 = 40/20 = 2 g/cm³，ρ乙 = 20/20 = 1 g/cm³。',
          '②判断空心：V铜 = m/ρ铜 = 178 g ÷ 8.9 g/cm³ = 20 cm³ < 30 cm³，球是空心的。',
          '③求空心体积：V空 = 30 cm³ − 20 cm³ = 10 cm³。',
          '④综合判断，选 A。'
        ],
        method: '空心球三种判断方法：①比较密度；②比较同体积实心体质量；③比较同质量实心体体积。空心体积 V空 = V总 − m/ρ材料；注满液体后总质量 m总 = m球 + ρ液V空。',
        formula: 'ρ = m/V；V空 = V总 − m/ρ材料',
        diagramLabel: 'm-V 图像斜率求密度；铜球空心体积 10 cm³',
        diagram: svg(`${BG}
          <line x1="50" y1="170" x2="270" y2="170" class="lc-axis" stroke-width="2"/>
          <line x1="50" y1="170" x2="50" y2="40" class="lc-axis" stroke-width="2"/>
          <text x="258" y="196" font-size="11" class="lc-muted">V/cm³</text>
          <text x="24" y="46" font-size="11" class="lc-muted">m/g</text>
          <line x1="50" y1="170" x2="210" y2="46" class="lc-blue-s" stroke-width="3"/>
          <line x1="50" y1="170" x2="210" y2="108" class="lc-amber-s" stroke-width="3"/>
          <text x="216" y="52" font-size="11" class="lc-blue">甲 ρ = 2</text>
          <text x="216" y="114" font-size="11" class="lc-amber">乙 ρ = 1</text>
          <circle cx="400" cy="108" r="58" class="lc-amber" opacity="0.75"/>
          <circle cx="400" cy="108" r="36" class="lc-panel" stroke-width="2"/>
          <text x="400" y="112" text-anchor="middle" font-size="12" class="lc-text">空心</text>
          <text x="400" y="196" text-anchor="middle" font-size="12" class="lc-text">V铜 = 178/8.9 = 20 cm³</text>
          <text x="530" y="70" text-anchor="middle" font-size="12" class="lc-blue">甲：40/20 = 2 g/cm³</text>
          <text x="530" y="96" text-anchor="middle" font-size="12" class="lc-amber">乙：20/20 = 1 g/cm³</text>
          <text x="530" y="130" text-anchor="middle" font-size="12" class="lc-green">V空 = 30 − 20 = 10 cm³</text>
          <text x="530" y="156" text-anchor="middle" font-size="12" class="lc-green">铜球为空心球</text>`)
      }
    },
    {
      key: 'p8-density-topic-t4',
      label: '例 4 · 空瓶与样品密度综合',
      panel: {
        title: '例 4（空瓶与样品密度综合计算）',
        quizTitle: '一个空瓶质量为 50 g，装满水后总质量为 150 g；将水倒净后装满某液体，总质量为 130 g。另取一块质量为 72 g 的矿石样品，体积为 40 cm³。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '瓶的容积为 100 cm³，液体密度为 0.8 g/cm³，矿石密度为 1.8 g/cm³' },
          { key: 'B', text: '瓶的容积为 150 cm³，液体密度为 0.8 g/cm³，矿石密度为 1.8 g/cm³' },
          { key: 'C', text: '瓶的容积为 100 cm³，液体密度为 1.3 g/cm³，矿石密度为 1.8 g/cm³' },
          { key: 'D', text: '瓶的容积为 100 cm³，液体密度为 0.8 g/cm³，矿石密度为 0.55 g/cm³' }
        ],
        answer: 'A',
        wrongTip: '空瓶容积等于装满水时水的体积，先减去空瓶质量；液体体积等于瓶的容积；样品密度用 ρ = m/V。',
        rightTip: 'V瓶 = (150 − 50)/1.0 = 100 cm³；ρ液 = (130 − 50)/100 = 0.8 g/cm³；ρ矿 = 72/40 = 1.8 g/cm³，选 A。',
        answerText: 'A（V瓶 = 100 cm³，ρ液 = 0.8 g/cm³，ρ矿 = 1.8 g/cm³）',
        analysis: '装满水时水的质量 m水 = 150 g − 50 g = 100 g，瓶的容积 V瓶 = m水/ρ水 = 100 g ÷ 1.0 g/cm³ = 100 cm³；装满某液体时液体质量 m液 = 130 g − 50 g = 80 g，液体体积等于瓶的容积 100 cm³，液体密度 ρ液 = 80 g ÷ 100 cm³ = 0.8 g/cm³；矿石样品密度 ρ矿 = m矿/V矿 = 72 g ÷ 40 cm³ = 1.8 g/cm³。故 A 正确；B 误把总质量当成容积对应的水质量，C 把液体总质量当作液体质量，D 计算矿石密度时用错体积或质量。',
        steps: [
          '①求瓶容积：m水 = 150 − 50 = 100 g，V瓶 = 100 g ÷ 1.0 g/cm³ = 100 cm³。',
          '②求液体密度：m液 = 130 − 50 = 80 g，ρ液 = 80 g ÷ 100 cm³ = 0.8 g/cm³。',
          '③求矿石密度：ρ矿 = 72 g ÷ 40 cm³ = 1.8 g/cm³。',
          '④综合判断，选 A。'
        ],
        method: '空瓶（样品）模型：同一容器容积不变，V = m水/ρ水 = m液/ρ液；溢出模型中 V排 = V物（完全浸没），m溢 = ρ液V排；样品与同种材料的大物体密度相同，可用 ρ = m/V 互相推算。',
        formula: 'V瓶 = m水/ρ水；ρ液 = m液/V瓶；ρ = m/V',
        diagramLabel: '空瓶容积 100 cm³，液体密度 0.8 g/cm³，矿石样品密度 1.8 g/cm³',
        diagram: svg(`${BG}
          <text x="320" y="28" text-anchor="middle" font-size="14" class="lc-blue">空瓶容积与液体、样品密度</text>
          <rect x="30" y="46" width="186" height="110" rx="10" class="lc-panel" stroke-width="2"/>
          <path d="M76,88 L76,64 L104,64 L104,48 L138,48 L138,64 L166,64 L166,88 Z" class="lc-blue-s" stroke-width="2"/>
          <path d="M72,138 C72,108 170,108 170,138 Z" class="lc-amber" opacity="0.8"/>
          <text x="123" y="170" text-anchor="middle" font-size="11" class="lc-text">m水 = 150 − 50 = 100 g</text>
          <text x="123" y="190" text-anchor="middle" font-size="12" class="lc-green">V瓶 = 100 cm³</text>
          <rect x="236" y="46" width="186" height="110" rx="10" class="lc-panel" stroke-width="2"/>
          <path d="M282,88 L282,64 L310,64 L310,48 L344,48 L344,64 L372,64 L372,88 Z" class="lc-blue-s" stroke-width="2"/>
          <path d="M278,138 C278,106 376,106 376,138 Z" class="lc-purple" opacity="0.7"/>
          <text x="329" y="170" text-anchor="middle" font-size="11" class="lc-text">m液 = 130 − 50 = 80 g</text>
          <text x="329" y="190" text-anchor="middle" font-size="12" class="lc-green">ρ液 = 80/100 = 0.8 g/cm³</text>
          <rect x="442" y="46" width="168" height="110" rx="10" class="lc-panel" stroke-width="2"/>
          <path d="M488,128 L510,84 L540,92 L566,50 L582,128 Z" class="lc-amber" opacity="0.8"/>
          <text x="526" y="170" text-anchor="middle" font-size="11" class="lc-text">矿石 m = 72 g，V = 40 cm³</text>
          <text x="526" y="190" text-anchor="middle" font-size="12" class="lc-green">ρ矿 = 72/40 = 1.8 g/cm³</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" class="lc-muted">同种材料密度相同，可据样品密度求大物体质量或体积</text>`)
      }
    }
  ]
}
