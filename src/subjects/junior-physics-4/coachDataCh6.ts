import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh6: Record<string, CoachTab[]> = {
  'p8-lever': [
    {
      key: 'p8-lever-t1',
      label: '例 1 · 杠杆分类',
      panel: {
        title: '例 1（杠杆的分类）',
        quizTitle: '用羊角锤拔钉子时，羊角锤属于（　　）',
        options: [
          { key: 'A', text: '省力杠杆' },
          { key: 'B', text: '费力杠杆' },
          { key: 'C', text: '等臂杠杆' },
          { key: 'D', text: '无法判断' }
        ],
        answer: 'A',
        wrongTip: '判断杠杆类型要看动力臂与阻力臂的大小关系，动力臂大于阻力臂时省力但费距离。',
        rightTip: '羊角锤拔钉子时动力臂大于阻力臂，属于省力杠杆，选 A。',
        answerText: 'A（省力杠杆）',
        analysis: '用羊角锤拔钉子时，锤柄与锤头构成杠杆，支点在手握处附近，手在锤柄末端施加动力，钉子对锤头的阻力作用在锤头处。动力臂明显大于阻力臂，所以羊角锤是省力杠杆，省力但费距离，A 正确，B、C、D 错误。',
        steps: [
          '①找出杠杆的支点、动力作用点和阻力作用点。',
          '②比较动力臂和阻力臂：动力臂大于阻力臂。',
          '③动力臂大于阻力臂的杠杆省力但费距离，是省力杠杆。',
          '④故选 A。'
        ],
        method: '判断杠杆类型三步：定支点 → 比力臂 → 判类型。l₁ > l₂ 省力杠杆（省力费距离），l₁ < l₂ 费力杠杆（费力省距离），l₁ = l₂ 等臂杠杆（不省力不费距离）。注意杠杆类型只由力臂关系决定，与杠杆形状无关。',
        diagramLabel: '羊角锤拔钉子：动力臂大于阻力臂',
        diagram: svg(`${BG}
          <line x1="110" y1="112" x2="540" y2="112" class="lc-amber-s" stroke-width="6"/>
          <path d="M150,150 L128,192 L172,192 Z" class="lc-blue"/>
          <circle cx="150" cy="112" r="6" class="lc-blue"/>
          <text x="150" y="214" text-anchor="middle" font-size="12" class="lc-blue">支点 O</text>
          <line x1="240" y1="112" x2="240" y2="186" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="250" y="196" font-size="12" class="lc-red">阻力 F₂（钉子）</text>
          <line x1="490" y1="112" x2="490" y2="44" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="500" y="52" font-size="12" class="lc-green">动力 F₁（手）</text>
          <line x1="150" y1="78" x2="490" y2="78" class="lc-blue-s" stroke-dasharray="5 4"/>
          <text x="320" y="70" text-anchor="middle" font-size="12" class="lc-blue">动力臂 l₁ 较大</text>
          <line x1="150" y1="132" x2="240" y2="132" class="lc-red-s" stroke-dasharray="5 4"/>
          <text x="196" y="150" text-anchor="middle" font-size="11" class="lc-red">l₂</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-text">动力臂 l₁ &gt; 阻力臂 l₂：省力杠杆，省力但费距离</text>`)
      }
    },
    {
      key: 'p8-lever-t2',
      label: '例 2 · 杠杆平衡条件',
      panel: {
        title: '例 2（杠杆平衡条件与力臂）',
        quizTitle: '关于杠杆及其平衡条件，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '杠杆平衡时，动力×动力臂=阻力×阻力臂' },
          { key: 'B', text: '力臂是支点到力的作用线的距离' },
          { key: 'C', text: '省力杠杆的动力臂大于阻力臂' },
          { key: 'D', text: '使用费力杠杆可以省距离，也可以省功' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '力臂是支点到力的作用线的距离，不是到作用点的距离；任何机械都不能省功。',
        rightTip: 'A、B、C 正确；费力杠杆省距离但费力和不能省功，D 错误。',
        answerText: 'ABC',
        analysis: '杠杆平衡时满足动力×动力臂=阻力×阻力臂，即 F₁l₁ = F₂l₂，A 正确；力臂是从支点到力的作用线的距离，不是支点到力的作用点的距离，B 正确；动力臂大于阻力臂的杠杆是省力杠杆，C 正确；使用费力杠杆可以省距离，但任何机械都不能省功，D 错误。',
        steps: [
          '①杠杆平衡条件：F₁l₁ = F₂l₂，A 正确。',
          '②力臂是支点到力的作用线的距离，B 正确。',
          '③动力臂大于阻力臂为省力杠杆，C 正确。',
          '④费力杠杆可省距离但不能省功，D 错误；选 ABC。'
        ],
        method: '杠杆平衡条件 F₁l₁ = F₂l₂ 中，l₁、l₂ 分别是支点到动力、阻力作用线的距离，画图时先画力的作用线再作垂线。省力杠杆费距离，费力杠杆省距离，任何杠杆都不能省功。',
        formula: 'F₁l₁ = F₂l₂',
        diagramLabel: '杠杆平衡：F₁l₁ = F₂l₂',
        diagram: svg(`${BG}
          <line x1="90" y1="120" x2="550" y2="120" class="lc-amber-s" stroke-width="6"/>
          <path d="M320,150 L298,192 L342,192 Z" class="lc-blue"/>
          <circle cx="320" cy="120" r="6" class="lc-blue"/>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-blue">支点 O</text>
          <line x1="170" y1="120" x2="170" y2="48" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="180" y="54" font-size="12" class="lc-green">F₁</text>
          <line x1="170" y1="132" x2="320" y2="132" class="lc-green-s" stroke-dasharray="5 4"/>
          <text x="245" y="150" text-anchor="middle" font-size="12" class="lc-green">l₁</text>
          <line x1="460" y1="120" x2="460" y2="48" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="470" y="54" font-size="12" class="lc-red">F₂</text>
          <line x1="320" y1="132" x2="460" y2="132" class="lc-red-s" stroke-dasharray="5 4"/>
          <text x="390" y="150" text-anchor="middle" font-size="12" class="lc-red">l₂</text>
          <text x="320" y="40" text-anchor="middle" font-size="13" class="lc-amber">F₁l₁ = F₂l₂</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lc-muted">力臂是支点到力的作用线的距离</text>`)
      }
    },
    {
      key: 'p8-lever-t3',
      label: '例 3 · 杠杆平衡计算',
      panel: {
        title: '例 3（杠杆平衡计算与动态变化）',
        quizTitle: '一杠杆动力臂与阻力臂之比为 3∶1，阻力为 150 N，当杠杆水平平衡时，动力为____ N；若阻力和阻力臂不变，动力臂增大，则所需动力将____（选填“变大”“变小”或“不变”）。',
        options: [
          { key: 'A', text: '50，变小' },
          { key: 'B', text: '50，变大' },
          { key: 'C', text: '450，变小' },
          { key: 'D', text: '50，不变' }
        ],
        answer: 'A',
        wrongTip: '动力臂是阻力臂的 3 倍时，动力是阻力的 1/3，不是 3 倍；阻力、阻力臂不变时，动力臂越大越省力。',
        rightTip: 'F₁ = 150 N × 1/3 = 50 N；动力臂增大，所需动力变小，选 A。',
        answerText: 'A（50 N；变小）',
        analysis: '由杠杆平衡条件 F₁l₁ = F₂l₂ 得 F₁ = F₂l₂/l₁ = 150 N × 1/3 = 50 N。当阻力和阻力臂不变时，动力与动力臂成反比，动力臂增大，所需动力变小。A 正确；B 把动态变化判断反了；C 误把动力算成阻力的 3 倍；D 忽略了动力臂变化对动力的影响。',
        steps: [
          '①写出杠杆平衡条件 F₁l₁ = F₂l₂。',
          '②已知 l₁∶l₂ = 3∶1，则 F₁ = F₂ × l₂/l₁ = 150 N ÷ 3 = 50 N。',
          '③阻力和阻力臂不变，动力臂增大，由 F₁ = F₂l₂/l₁ 可知动力变小。',
          '④对照选项，选 A。'
        ],
        method: '杠杆平衡计算先确定支点和两个力的力臂，再代入 F₁l₁ = F₂l₂。动态平衡问题中，若阻力和阻力臂不变，动力臂越大所需动力越小；若动力臂变小，弹簧测力计示数或所需动力将变大。',
        formula: 'F₁l₁ = F₂l₂；F₁ = F₂l₂/l₁',
        diagramLabel: '动力臂是阻力臂的 3 倍，动力为 50 N',
        diagram: svg(`${BG}
          <line x1="100" y1="118" x2="550" y2="118" class="lc-amber-s" stroke-width="6"/>
          <path d="M140,148 L118,190 L162,190 Z" class="lc-blue"/>
          <circle cx="140" cy="118" r="6" class="lc-blue"/>
          <text x="140" y="212" text-anchor="middle" font-size="12" class="lc-blue">支点 O</text>
          <line x1="220" y1="118" x2="220" y2="188" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="90" y="204" font-size="12" class="lc-red">F₂ = 150 N</text>
          <line x1="120" y1="138" x2="220" y2="138" class="lc-red-s" stroke-dasharray="5 4"/>
          <text x="170" y="156" text-anchor="middle" font-size="11" class="lc-red">l₂</text>
          <line x1="500" y1="118" x2="500" y2="46" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="512" y="56" font-size="12" class="lc-green">F₁ = 50 N</text>
          <line x1="120" y1="92" x2="500" y2="92" class="lc-green-s" stroke-dasharray="5 4"/>
          <text x="360" y="84" text-anchor="middle" font-size="12" class="lc-green">l₁ = 3l₂</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-text">动力臂增大 → 所需动力变小</text>`)
      }
    }
  ],
  'p8-pulley': [
    {
      key: 'p8-pulley-t1',
      label: '例 1 · 滑轮组拉力计算',
      panel: {
        title: '例 1（滑轮组拉力计算）',
        quizTitle: '用滑轮组匀速提升重 600 N 的物体，动滑轮总重 30 N，承担物重的绳子段数为 3，不计绳重和摩擦，则拉力 F 为（　　）',
        options: [
          { key: 'A', text: '100 N' },
          { key: 'B', text: '200 N' },
          { key: 'C', text: '210 N' },
          { key: 'D', text: '630 N' }
        ],
        answer: 'C',
        wrongTip: '不计绳重和摩擦但计动滑轮重时，拉力 F = (G + G动)/n，不能漏掉动滑轮重，也不能忘记除以 n。',
        rightTip: 'F = (600 N + 30 N) ÷ 3 = 210 N，选 C。',
        answerText: 'C（210 N）',
        analysis: '不计绳重和摩擦时，承担物重的绳子段数 n = 3，拉力 F = (G + G动)/n = (600 N + 30 N) ÷ 3 = 630 N ÷ 3 = 210 N，C 正确。A 项计算错误；B 项只用了物重 G/3 = 200 N，漏掉了动滑轮重；D 项把物重与动滑轮重之和直接当作拉力，没有除以 3。',
        steps: [
          '①明确公式：不计绳重和摩擦，F = (G + G动)/n。',
          '②计算总重：G + G动 = 600 N + 30 N = 630 N。',
          '③除以绳子段数：F = 630 N ÷ 3 = 210 N。',
          '④对照选项，选 C。'
        ],
        method: '滑轮组拉力计算先数承担物重的绳子段数 n，再区分条件：不计动滑轮重和摩擦时 F = G/n；只不计绳重和摩擦时 F = (G + G动)/n；水平拉物体时 F = f/n。核心是“总重（或阻力）÷ n”。',
        formula: 'F = (G + G动)/n，s = nh，v绳 = n v物',
        diagramLabel: '滑轮组 n = 3，拉力 F = 210 N',
        diagram: svg(`${BG}
          <line x1="180" y1="44" x2="460" y2="44" class="lc-axis" stroke-width="3"/>
          <line x1="330" y1="44" x2="330" y2="58" class="lc-axis" stroke-width="2"/>
          <circle cx="330" cy="82" r="24" fill="none" class="lc-blue-s" stroke-width="4"/>
          <line x1="250" y1="46" x2="250" y2="160" class="lc-amber-s" stroke-width="3"/>
          <line x1="306" y1="100" x2="306" y2="164" class="lc-amber-s" stroke-width="3"/>
          <line x1="354" y1="100" x2="354" y2="164" class="lc-amber-s" stroke-width="3"/>
          <circle cx="330" cy="164" r="24" fill="none" class="lc-green-s" stroke-width="4"/>
          <line x1="330" y1="188" x2="360" y2="214" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="372" y="212" font-size="12" class="lc-green">F = 210 N</text>
          <text x="90" y="108" font-size="12" class="lc-blue">n = 3</text>
          <text x="90" y="134" font-size="12" class="lc-text">G = 600 N</text>
          <text x="90" y="160" font-size="12" class="lc-text">G动 = 30 N</text>
          <text x="320" y="228" text-anchor="middle" font-size="12" class="lc-amber">F = (G + G动)/n = (600 + 30)/3 = 210 N</text>`)
      }
    },
    {
      key: 'p8-pulley-t2',
      label: '例 2 · 定滑轮与动滑轮',
      panel: {
        title: '例 2（定滑轮、动滑轮和滑轮组的特点）',
        quizTitle: '关于定滑轮、动滑轮和滑轮组，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '定滑轮实质是等臂杠杆，不能省力但能改变力的方向' },
          { key: 'B', text: '动滑轮实质是动力臂为阻力臂 2 倍的省力杠杆' },
          { key: 'C', text: '不计动滑轮重和摩擦，用动滑轮提升物体可省一半力，但费一倍距离' },
          { key: 'D', text: '滑轮组既能省力，也能省功' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '使用任何机械都不能省功；动滑轮省一半力是在不计动滑轮重和摩擦的条件下成立。',
        rightTip: 'A、B、C 正确；滑轮组能省力但不能省功，D 错误。',
        answerText: 'ABC',
        analysis: '定滑轮的轴固定，实质是等臂杠杆，不省力但能改变力的方向，A 正确；动滑轮的轴随物体移动，实质是动力臂为阻力臂 2 倍的省力杠杆，B 正确；不计动滑轮重和摩擦时，F = G/2，s = 2h，省一半力费一倍距离，C 正确；滑轮组可以省力，但使用任何机械都不能省功，D 错误。',
        steps: [
          '①定滑轮：轴固定，等臂杠杆，不省力但可改变力的方向，A 正确。',
          '②动滑轮：轴随物体移动，动力臂为阻力臂 2 倍，B 正确。',
          '③不计动滑轮重和摩擦，动滑轮 F = G/2、s = 2h，C 正确。',
          '④任何机械都不省功，D 错误；选 ABC。'
        ],
        method: '定滑轮“只改方向不省力”，动滑轮“省力一半费一倍距离”，滑轮组“既省力又可改方向”。注意动滑轮省一半力的前提是不计动滑轮重、绳重和摩擦；任何机械都不能省功。',
        diagramLabel: '定滑轮与动滑轮的本质比较',
        diagram: svg(`${BG}
          <rect x="40" y="36" width="260" height="158" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="170" y="62" text-anchor="middle" font-size="13" class="lc-blue">定滑轮：等臂杠杆</text>
          <line x1="90" y1="82" x2="250" y2="82" class="lc-axis" stroke-width="3"/>
          <line x1="170" y1="82" x2="170" y2="104" class="lc-axis" stroke-width="2"/>
          <circle cx="170" cy="128" r="24" fill="none" class="lc-blue-s" stroke-width="4"/>
          <line x1="146" y1="128" x2="146" y2="182" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <line x1="194" y1="104" x2="194" y2="182" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="110" y="184" font-size="11" class="lc-green">F</text>
          <text x="204" y="184" font-size="11" class="lc-red">G</text>
          <rect x="340" y="36" width="260" height="158" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="470" y="62" text-anchor="middle" font-size="13" class="lc-amber">动滑轮：动力臂 = 2×阻力臂</text>
          <line x1="380" y1="82" x2="560" y2="82" class="lc-axis" stroke-width="3"/>
          <line x1="420" y1="82" x2="420" y2="142" class="lc-amber-s" stroke-width="3"/>
          <line x1="520" y1="82" x2="520" y2="142" class="lc-amber-s" stroke-width="3"/>
          <circle cx="470" cy="142" r="24" fill="none" class="lc-amber-s" stroke-width="4"/>
          <line x1="470" y1="166" x2="470" y2="188" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="482" y="184" font-size="11" class="lc-red">G</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-text">定滑轮不省力但可改变力的方向；动滑轮省一半力但费一倍距离</text>`)
      }
    },
    {
      key: 'p8-pulley-t3',
      label: '例 3 · 滑轮组距离与速度',
      panel: {
        title: '例 3（滑轮组的距离与速度关系）',
        quizTitle: '用滑轮组提升物体，承担物重的绳子段数 n = 3，物体上升 0.2 m，则绳端移动____ m；若物体上升速度为 0.1 m/s，则绳端移动速度为____ m/s。',
        options: [
          { key: 'A', text: '0.6，0.3' },
          { key: 'B', text: '0.6，0.9' },
          { key: 'C', text: '0.2，0.1' },
          { key: 'D', text: '1.8，0.3' }
        ],
        answer: 'A',
        wrongTip: '滑轮组中绳端移动距离 s = nh，速度 v绳 = n v物，都是物体对应量的 n 倍，不是除以 n。',
        rightTip: 's = 3 × 0.2 m = 0.6 m，v绳 = 3 × 0.1 m/s = 0.3 m/s，选 A。',
        answerText: 'A（0.6 m；0.3 m/s）',
        analysis: '在滑轮组中，承担物重的绳子段数为 n 时，绳端移动距离 s = nh = 3 × 0.2 m = 0.6 m；绳端移动速度 v绳 = n v物 = 3 × 0.1 m/s = 0.3 m/s。A 正确；B 中速度计算错误；C 没有乘 n；D 中距离误把 n 当作另一个倍数计算出错。',
        steps: [
          '①确定承担物重的绳子段数 n = 3。',
          '②由 s = nh 得 s = 3 × 0.2 m = 0.6 m。',
          '③由 v绳 = n v物 得 v绳 = 3 × 0.1 m/s = 0.3 m/s。',
          '④对照选项，选 A。'
        ],
        method: '滑轮组距离、速度关系：s = nh，v绳 = n v物，绳子自由端移动距离（速度）是物体上升距离（速度）的 n 倍；反之物体移动距离 s物 = s/n。注意 n 是承担物重的绳子段数，不是滑轮个数。',
        formula: 's = nh；v绳 = n v物',
        diagramLabel: 'n = 3：绳端距离是物体上升高度的 3 倍',
        diagram: svg(`${BG}
          <line x1="180" y1="42" x2="460" y2="42" class="lc-axis" stroke-width="3"/>
          <circle cx="320" cy="78" r="22" fill="none" class="lc-blue-s" stroke-width="4"/>
          <line x1="250" y1="44" x2="250" y2="158" class="lc-amber-s" stroke-width="3"/>
          <line x1="298" y1="94" x2="298" y2="158" class="lc-amber-s" stroke-width="3"/>
          <line x1="342" y1="94" x2="342" y2="158" class="lc-amber-s" stroke-width="3"/>
          <circle cx="320" cy="158" r="22" fill="none" class="lc-green-s" stroke-width="4"/>
          <line x1="250" y1="160" x2="250" y2="204" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="200" y="204" font-size="12" class="lc-green">h = 0.2 m</text>
          <line x1="430" y1="100" x2="430" y2="190" class="lc-blue-s lc-arrow" stroke-width="3" marker-end="url(#p8b-blue)"/>
          <text x="442" y="150" font-size="12" class="lc-blue">s = 3h = 0.6 m</text>
          <text x="100" y="110" font-size="12" class="lc-amber">n = 3</text>
          <text x="100" y="136" font-size="12" class="lc-text">v物 = 0.1 m/s</text>
          <text x="100" y="162" font-size="12" class="lc-text">v绳 = 0.3 m/s</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-text">s = nh = 3 × 0.2 m = 0.6 m，v绳 = n v物 = 0.3 m/s</text>`)
      }
    }
  ],
  'p8-mechanical-efficiency': [
    {
      key: 'p8-mechanical-efficiency-t1',
      label: '例 1 · 滑轮组机械效率计算',
      panel: {
        title: '例 1（滑轮组机械效率的计算）',
        quizTitle: '用滑轮组将重 450 N 的物体匀速提升 2 m，拉力为 200 N，承担物重的绳子段数 n = 3，则该滑轮组的机械效率为（　　）',
        options: [
          { key: 'A', text: '50%' },
          { key: 'B', text: '75%' },
          { key: 'C', text: '80%' },
          { key: 'D', text: '90%' }
        ],
        answer: 'B',
        wrongTip: '机械效率 η = W有/W总 = Gh/(Fs)，其中 s = nh，也可直接写成 η = G/(nF)。',
        rightTip: 'W有 = 900 J，W总 = 1200 J，η = 75%，选 B。',
        answerText: 'B（75%）',
        analysis: '用滑轮组提升物体时，克服物体重力做的功是有用功，W有 = Gh = 450 N × 2 m = 900 J；承担物重的绳子段数 n = 3，绳端移动距离 s = nh = 3 × 2 m = 6 m，拉力做的总功 W总 = Fs = 200 N × 6 m = 1200 J；机械效率 η = W有/W总 × 100% = 900 J/1200 J × 100% = 75%，B 正确。也可直接用推导式 η = G/(nF) = 450 N/(3 × 200 N) = 75% 计算。',
        steps: [
          '①求有用功：W有 = Gh = 450 N × 2 m = 900 J。',
          '②求绳端距离：s = nh = 3 × 2 m = 6 m。',
          '③求总功：W总 = Fs = 200 N × 6 m = 1200 J。',
          '④求效率：η = W有/W总 × 100% = 900/1200 × 100% = 75%，选 B。'
        ],
        method: '滑轮组机械效率计算常用两条路径：① η = Gh/(Fs)，其中 s = nh；②竖直提升时 η = G/(nF)。注意公式 η = G/(G + G动) 只在“不计绳重和摩擦”时才成立。计算机械效率时总功一定大于有用功。',
        formula: 'η = W有/W总 = Gh/(Fs) = G/(nF)',
        diagramLabel: '滑轮组提升重物：η = Gh/(Fs) = 75%',
        diagram: svg(`${BG}
          <line x1="110" y1="40" x2="330" y2="40" class="lc-axis" stroke-width="3"/>
          <circle cx="220" cy="74" r="20" fill="none" class="lc-blue-s" stroke-width="4"/>
          <line x1="160" y1="42" x2="160" y2="150" class="lc-amber-s" stroke-width="3"/>
          <line x1="200" y1="88" x2="200" y2="152" class="lc-amber-s" stroke-width="3"/>
          <line x1="240" y1="88" x2="240" y2="152" class="lc-amber-s" stroke-width="3"/>
          <circle cx="220" cy="152" r="20" fill="none" class="lc-green-s" stroke-width="4"/>
          <rect x="176" y="178" width="88" height="28" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="220" y="197" text-anchor="middle" font-size="11" fill="#0b1220">G = 450 N</text>
          <line x1="270" y1="110" x2="360" y2="110" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="366" y="108" font-size="12" class="lc-green">F = 200 N</text>
          <text x="366" y="130" font-size="12" class="lc-text">h = 2 m，s = 6 m</text>
          <text x="470" y="72" font-size="12" class="lc-blue">W有 = Gh = 900 J</text>
          <text x="470" y="100" font-size="12" class="lc-amber">W总 = Fs = 1200 J</text>
          <text x="470" y="128" font-size="12" class="lc-green">η = 900/1200 = 75%</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-text">η = Gh/(Fs) = G/(nF)</text>`)
      }
    },
    {
      key: 'p8-mechanical-efficiency-t2',
      label: '例 2 · 机械效率的概念',
      panel: {
        title: '例 2（机械效率概念与提高方法）',
        quizTitle: '关于机械效率，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '有用功占总功的比例越大，机械效率越高' },
          { key: 'B', text: '机械效率总小于 1，没有单位' },
          { key: 'C', text: '减小动滑轮重和摩擦可以提高滑轮组机械效率' },
          { key: 'D', text: '机械效率越高，做功越多' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '机械效率是有用功与总功的比值，没有单位，总小于 1；它与做功多少、功率大小无关。',
        rightTip: 'A、B、C 正确；机械效率高只说明有用功占比大，不代表做功多，D 错误。',
        answerText: 'ABC',
        analysis: '机械效率 η = W有/W总 × 100%，有用功占总功的比例越大，机械效率越高，A 正确；使用机械时要克服自重和摩擦做额外功，W有 总小于 W总，所以机械效率总小于 1，且机械效率是比值、没有单位，B 正确；减小动滑轮重和摩擦可以减少额外功，提高机械效率，C 正确；机械效率高只表示有用功占总功的比例大，与做功多少、功率大小无关，D 错误。',
        steps: [
          '①机械效率 η = W有/W总 × 100%，比例越大效率越高，A 正确。',
          '②W有 < W总，η < 1 且无单位，B 正确。',
          '③减小额外功可提高效率：减轻动滑轮重、减小摩擦，C 正确。',
          '④机械效率与做功多少无关，D 错误；选 ABC。'
        ],
        method: '机械效率三要点：① η = W有/W总 × 100%，无单位，总小于 100%；② 提高效率的根本是增大有用功占比、减小额外功（减轻动滑轮重、减小摩擦、适当增大物重）；③ 机械效率与功率无关，功率表示做功快慢。',
        formula: 'η = W有/W总 × 100% < 100%',
        diagramLabel: '有用功、额外功与总功的关系',
        diagram: svg(`${BG}
          <text x="320" y="44" text-anchor="middle" font-size="13" class="lc-amber">W总 = W有 + W额</text>
          <rect x="90" y="70" width="460" height="42" rx="8" class="lc-panel" stroke-width="2"/>
          <rect x="90" y="70" width="345" height="42" rx="8" class="lc-green" opacity="0.8"/>
          <rect x="435" y="70" width="115" height="42" rx="8" class="lc-red" opacity="0.8"/>
          <text x="262" y="97" text-anchor="middle" font-size="12" fill="#0b1220">有用功 W有（占 75%）</text>
          <text x="492" y="97" text-anchor="middle" font-size="12" fill="#0b1220">额外功 W额</text>
          <text x="320" y="146" text-anchor="middle" font-size="12" class="lc-green">η = W有/W总 × 100% = 75%</text>
          <text x="320" y="174" text-anchor="middle" font-size="12" class="lc-text">减小动滑轮重、减小摩擦、适当增大物重 → 提高效率</text>
          <text x="320" y="202" text-anchor="middle" font-size="12" class="lc-muted">机械效率没有单位，总小于 100%，与功率无关</text>`)
      }
    },
    {
      key: 'p8-mechanical-efficiency-t3',
      label: '例 3 · 滑轮组机械效率实验',
      panel: {
        title: '例 3（探究滑轮组的机械效率）',
        quizTitle: '在“探究滑轮组机械效率”实验中，应竖直向上____拉动弹簧测力计；若同一滑轮组提升的物重增大，其机械效率将____（选填“变大”“变小”或“不变”）。',
        options: [
          { key: 'A', text: '匀速，变大' },
          { key: 'B', text: '匀速，变小' },
          { key: 'C', text: '加速，变大' },
          { key: 'D', text: '匀速，不变' }
        ],
        answer: 'A',
        wrongTip: '实验时必须匀速缓慢拉动弹簧测力计，使示数稳定；同一滑轮组提升物重越大，有用功占比越大，效率越高。',
        rightTip: '应竖直向上匀速拉动；物重增大，额外功变化不大而有用功增大，效率变大，选 A。',
        answerText: 'A（匀速；变大）',
        analysis: '实验中应竖直向上匀速缓慢拉动弹簧测力计，使弹簧测力计示数稳定并等于绳子自由端的拉力；若加速拉动，示数会变化，测量不准确。同一滑轮组提升的物重增大时，克服动滑轮重等做的额外功变化不大，而有用功增大，有用功占总功的比例增大，机械效率变大。A 正确，B、D 错误；加速拉动不符合实验要求，C 错误。',
        steps: [
          '①实验操作：竖直向上匀速缓慢拉动弹簧测力计，边拉边读，A 前半句正确。',
          '②同一滑轮组，动滑轮重和摩擦等额外功基本不变。',
          '③物重增大时有用功增大，有用功占总功比例增大，机械效率变大。',
          '④对照选项，选 A。'
        ],
        method: '滑轮组机械效率实验口诀：测物重、装滑轮、竖直匀速缓慢拉、边拉边读记 G 与 F、量 h 与 s、算 η = Gh/(Fs)。结论：同一滑轮组提升物重越大效率越高；提升相同物重时动滑轮越轻、摩擦越小效率越高；效率与提升高度无关。',
        formula: 'η = Gh/(Fs) × 100%',
        diagramLabel: '探究滑轮组机械效率的实验装置',
        diagram: svg(`${BG}
          <rect x="80" y="34" width="16" height="180" class="lc-axis" opacity="0.8"/>
          <line x1="96" y1="46" x2="270" y2="46" class="lc-axis" stroke-width="4"/>
          <line x1="200" y1="46" x2="200" y2="62" class="lc-axis" stroke-width="2"/>
          <rect x="176" y="62" width="48" height="48" rx="8" class="lc-panel" stroke-width="2"/>
          <line x1="200" y1="76" x2="200" y2="96" class="lc-amber-s" stroke-width="3"/>
          <text x="200" y="122" text-anchor="middle" font-size="10" class="lc-amber">弹簧测力计</text>
          <circle cx="300" cy="72" r="20" fill="none" class="lc-blue-s" stroke-width="4"/>
          <line x1="300" y1="46" x2="300" y2="54" class="lc-axis" stroke-width="2"/>
          <line x1="230" y1="78" x2="230" y2="150" class="lc-amber-s" stroke-width="3"/>
          <line x1="286" y1="92" x2="286" y2="152" class="lc-amber-s" stroke-width="3"/>
          <circle cx="300" cy="152" r="20" fill="none" class="lc-green-s" stroke-width="4"/>
          <rect x="266" y="176" width="68" height="26" rx="5" class="lc-blue" opacity="0.85"/>
          <text x="300" y="194" text-anchor="middle" font-size="10" fill="#0b1220">钩码</text>
          <line x1="360" y1="100" x2="360" y2="200" class="lc-axis" stroke-width="3"/>
          <text x="376" y="120" font-size="11" class="lc-muted">刻度尺</text>
          <text x="430" y="76" font-size="12" class="lc-blue">竖直向上匀速缓慢拉动</text>
          <text x="430" y="104" font-size="12" class="lc-amber">边拉边读 F</text>
          <text x="430" y="132" font-size="12" class="lc-green">测 G、h、s</text>
          <text x="430" y="160" font-size="12" class="lc-text">η = Gh/(Fs)</text>
          <text x="430" y="188" font-size="12" class="lc-red">物重越大，效率越高</text>
          <text x="320" y="226" text-anchor="middle" font-size="11" class="lc-muted">弹簧测力计调零；拉动时保持匀速，示数稳定</text>`)
      }
    }
  ],
  'p8-simple-machine-topic': [
    {
      key: 'p8-simple-machine-topic-t1',
      label: '例 1 · 杠杆平衡与最小力',
      panel: {
        title: '例 1（最小动力作图与杠杆平衡）',
        quizTitle: '用撬棒撬大石头，支点为 O，阻力作用在 A 点。若要使动力最小，下列做法正确的是（　　）',
        options: [
          { key: 'A', text: '动力作用在 A 点，方向垂直于 OA' },
          { key: 'B', text: '动力作用在离 O 点最远的 B 点，方向垂直于 OB' },
          { key: 'C', text: '动力作用在 B 点，方向沿 OB' },
          { key: 'D', text: '动力作用在 O 点，方向垂直于 OB' }
        ],
        answer: 'B',
        wrongTip: '最小动力的力臂必须最大：连接支点与杠杆上离支点最远的点，动力垂直于这条连线。',
        rightTip: '离支点最远的点是 B，OB 为最大动力臂，动力垂直于 OB 时最小，选 B。',
        answerText: 'B',
        analysis: '根据杠杆平衡条件 F₁l₁ = F₂l₂，阻力和阻力臂一定时，动力臂越大，动力越小。杠杆上离支点 O 最远的点是 B，连接 OB 即为最大动力臂；过 B 点作 OB 的垂线并沿使杠杆平衡的方向施加动力，动力最小，B 正确。A 中 OA 不是最大力臂；C 中动力沿 OB 时力臂为零，不能使杠杆平衡；D 中动力作用在支点，力臂为零。',
        steps: [
          '①在杠杆上找离支点 O 最远的点 B。',
          '②连接 OB，OB 就是最大动力臂。',
          '③过 B 点作 OB 的垂线，确定使杠杆平衡的动力方向。',
          '④对照选项，B 正确。'
        ],
        method: '最小动力作图四步：找支点 → 找杠杆上离支点最远的作用点 → 连接两点得最大动力臂 → 过该点作垂线并确定方向（与阻力使杠杆转动方向相反）。计算时用 F₁ = F₂l₂/l₁（l₁ 取最大动力臂）。',
        formula: 'F₁l₁ = F₂l₂；l₁ 最大时 F₁ 最小',
        diagramLabel: '最小动力：以 OB 为最大动力臂，动力垂直于 OB',
        diagram: svg(`${BG}
          <line x1="90" y1="150" x2="560" y2="150" class="lc-amber-s" stroke-width="6"/>
          <path d="M100,178 L78,218 L122,218 Z" class="lc-blue"/>
          <circle cx="100" cy="150" r="6" class="lc-blue"/>
          <text x="100" y="222" text-anchor="middle" font-size="11" class="lc-blue">支点 O</text>
          <circle cx="250" cy="150" r="6" class="lc-red"/>
          <text x="250" y="136" text-anchor="middle" font-size="12" class="lc-red">A（阻力）</text>
          <line x1="250" y1="150" x2="250" y2="76" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <circle cx="520" cy="150" r="6" class="lc-green"/>
          <text x="520" y="172" text-anchor="middle" font-size="12" class="lc-green">B（最远点）</text>
          <line x1="100" y1="150" x2="520" y2="150" class="lc-blue-s" stroke-dasharray="6 4"/>
          <text x="380" y="138" text-anchor="middle" font-size="12" class="lc-blue">最大动力臂 OB</text>
          <line x1="520" y1="150" x2="520" y2="62" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="530" y="58" font-size="12" class="lc-green">F₁ 最小</text>
          <text x="320" y="38" text-anchor="middle" font-size="12" class="lc-amber">动力垂直于 OB 时，动力臂最大，动力最小</text>
          <text x="320" y="228" text-anchor="middle" font-size="11" class="lc-muted">力的方向应使杠杆的转动效果与阻力相反</text>`)
      }
    },
    {
      key: 'p8-simple-machine-topic-t2',
      label: '例 2 · 滑轮组绕线与计算',
      panel: {
        title: '例 2（滑轮组绕线与拉力关系）',
        quizTitle: '用滑轮组匀速提升重 G 的物体，不计绳重和摩擦，承担物重的绳子段数为 n，动滑轮总重为 G动。下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '绳子自由端的拉力 F=(G+G动)/n' },
          { key: 'B', text: '绳子自由端移动距离 s=nh' },
          { key: 'C', text: '绳子自由端移动速度是物体上升速度的 n 倍' },
          { key: 'D', text: '绕线时若 n 为偶数，绳子固定端应系在动滑轮上' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '滑轮组绕线遵循“奇动偶定”：n 为奇数系在动滑轮挂钩上，n 为偶数系在定滑轮挂钩上。',
        rightTip: 'A、B、C 正确；n 为偶数时固定端系在定滑轮上，D 错误。',
        answerText: 'ABC',
        analysis: '不计绳重和摩擦时，滑轮组的拉力 F = (G + G动)/n，A 正确；绳端移动距离 s = nh，B 正确；绳端移动速度 v绳 = n v物，是物体上升速度的 n 倍，C 正确；滑轮组绕线遵循“奇动偶定”，n 为偶数时绳子固定端应系在定滑轮上，不是动滑轮上，D 错误。',
        steps: [
          '①拉力关系：F = (G + G动)/n，A 正确。',
          '②距离关系：s = nh，B 正确。',
          '③速度关系：v绳 = n v物，C 正确。',
          '④绕线规律“奇动偶定”，n 为偶数系在定滑轮上，D 错误；选 ABC。'
        ],
        method: '滑轮组绕线先算 n，再“奇动偶定”确定固定端，从挂钩由内向外绕线，绳子不能交叉；计算时抓住 F = (G + G动)/n、s = nh、v绳 = n v物。水平拉物体时把 G + G动 换成摩擦力 f（不计滑轮摩擦时 F = f/n）。',
        formula: 'F = (G + G动)/n；s = nh；v绳 = n v物',
        diagramLabel: '滑轮组绕线与 n 的确定',
        diagram: svg(`${BG}
          <line x1="90" y1="44" x2="360" y2="44" class="lc-axis" stroke-width="3"/>
          <circle cx="220" cy="78" r="22" fill="none" class="lc-blue-s" stroke-width="4"/>
          <line x1="154" y1="46" x2="154" y2="156" class="lc-amber-s" stroke-width="3"/>
          <line x1="198" y1="94" x2="198" y2="160" class="lc-amber-s" stroke-width="3"/>
          <line x1="242" y1="94" x2="242" y2="160" class="lc-amber-s" stroke-width="3"/>
          <circle cx="220" cy="160" r="22" fill="none" class="lc-green-s" stroke-width="4"/>
          <text x="120" y="120" font-size="12" class="lc-blue">n = 3（奇数）</text>
          <text x="120" y="144" font-size="11" class="lc-blue">固定端系在动滑轮</text>
          <line x1="430" y1="60" x2="430" y2="76" class="lc-axis" stroke-width="2"/>
          <rect x="380" y="76" width="220" height="112" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="490" y="102" text-anchor="middle" font-size="12" class="lc-green">F = (G + G动)/n</text>
          <text x="490" y="128" text-anchor="middle" font-size="12" class="lc-amber">s = nh</text>
          <text x="490" y="154" text-anchor="middle" font-size="12" class="lc-blue">v绳 = n v物</text>
          <text x="490" y="178" text-anchor="middle" font-size="11" class="lc-muted">奇动偶定</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-text">n 为承担物重的绳子段数（与动滑轮相连的段数）</text>`)
      }
    },
    {
      key: 'p8-simple-machine-topic-t3',
      label: '例 3 · 滑轮组效率综合',
      panel: {
        title: '例 3（滑轮组机械效率综合计算）',
        quizTitle: '用滑轮组将重 400 N 的物体匀速提升 1 m，拉力为 250 N，绳端移动 2 m，则有用功为____ J，总功为____ J，机械效率为____%。',
        options: [
          { key: 'A', text: '400，500，80' },
          { key: 'B', text: '400，500，125' },
          { key: 'C', text: '400，400，100' },
          { key: 'D', text: '200，500，40' }
        ],
        answer: 'A',
        wrongTip: '有用功 W有 = Gh，总功 W总 = Fs（s 为绳端移动距离），机械效率不可能超过 100%。',
        rightTip: 'W有 = 400 J，W总 = 500 J，η = 80%，选 A。',
        answerText: 'A（400 J；500 J；80%）',
        analysis: '有用功 W有 = Gh = 400 N × 1 m = 400 J；总功 W总 = Fs = 250 N × 2 m = 500 J；机械效率 η = W有/W总 × 100% = 400 J/500 J × 100% = 80%，A 正确。B 把效率算成大于 100%；C 误把总功等于有用功；D 有用功计算错误。',
        steps: [
          '①有用功：W有 = Gh = 400 N × 1 m = 400 J。',
          '②总功：W总 = Fs = 250 N × 2 m = 500 J。',
          '③额外功：W额 = W总 − W有 = 100 J。',
          '④效率：η = 400/500 × 100% = 80%，选 A。'
        ],
        method: '滑轮组效率综合题先分清“提升高度 h”和“绳端距离 s”，W有 = Gh、W总 = Fs、W额 = W总 − W有；若不计绳重和摩擦还可写成 η = G/(G + G动)。注意机械效率总小于 100%，省力多少与效率高低无关。',
        formula: 'W有 = Gh，W总 = Fs，η = W有/W总 × 100%',
        diagramLabel: '滑轮组提升重物：W有 = 400 J，W总 = 500 J，η = 80%',
        diagram: svg(`${BG}
          <line x1="90" y1="42" x2="330" y2="42" class="lc-axis" stroke-width="3"/>
          <circle cx="210" cy="78" r="22" fill="none" class="lc-blue-s" stroke-width="4"/>
          <line x1="150" y1="44" x2="150" y2="150" class="lc-amber-s" stroke-width="3"/>
          <line x1="188" y1="94" x2="188" y2="152" class="lc-amber-s" stroke-width="3"/>
          <circle cx="210" cy="152" r="22" fill="none" class="lc-green-s" stroke-width="4"/>
          <rect x="170" y="178" width="80" height="28" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="210" y="197" text-anchor="middle" font-size="11" fill="#0b1220">G = 400 N</text>
          <line x1="260" y1="100" x2="350" y2="100" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="356" y="98" font-size="12" class="lc-green">F = 250 N</text>
          <text x="356" y="122" font-size="12" class="lc-text">h = 1 m，s = 2 m</text>
          <text x="430" y="70" font-size="12" class="lc-blue">W有 = Gh = 400 N × 1 m = 400 J</text>
          <text x="430" y="98" font-size="12" class="lc-amber">W总 = Fs = 250 N × 2 m = 500 J</text>
          <text x="430" y="126" font-size="12" class="lc-red">W额 = 500 J − 400 J = 100 J</text>
          <text x="430" y="154" font-size="12" class="lc-green">η = 400/500 × 100% = 80%</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lc-text">同一滑轮组：提升物重越大，机械效率越高</text>`)
      }
    },
    {
      key: 'p8-simple-machine-topic-t4',
      label: '例 4 · 斜面与水平滑轮组效率',
      panel: {
        title: '例 4（斜面机械效率综合计算）',
        quizTitle: '用斜面把重 500 N 的物体匀速推到高 2 m 的顶端，斜面长 5 m，所用推力为 250 N，则斜面的机械效率为（　　）',
        options: [
          { key: 'A', text: '62.5%' },
          { key: 'B', text: '75%' },
          { key: 'C', text: '80%' },
          { key: 'D', text: '100%' }
        ],
        answer: 'C',
        wrongTip: '斜面的有用功 W有 = Gh（h 为斜面高），总功 W总 = Fs（s 为斜面长），不要用错高度和长度。',
        rightTip: 'W有 = 500 × 2 = 1000 J，W总 = 250 × 5 = 1250 J，η = 80%，选 C。',
        answerText: 'C（80%）',
        analysis: '有用功 W有 = Gh = 500 N × 2 m = 1000 J；总功 W总 = Fs = 250 N × 5 m = 1250 J；斜面机械效率 η = W有/W总 × 100% = 1000 J/1250 J × 100% = 80%，C 正确。额外功 W额 = 250 J，由 W额 = f s 可得摩擦力 f = 50 N。A、B 计算错误；D 忽略了摩擦做额外功，斜面效率不可能达到 100%。',
        steps: [
          '①有用功：W有 = Gh = 500 N × 2 m = 1000 J。',
          '②总功：W总 = Fs = 250 N × 5 m = 1250 J。',
          '③效率：η = 1000/1250 × 100% = 80%。',
          '④额外功 250 J，摩擦力 f = W额/s = 50 N；选 C。'
        ],
        method: '斜面：W有 = Gh，W总 = Fs，W额 = Fs − Gh = fs，所以 f = (Fs − Gh)/s；η = Gh/(Fs) × 100%。水平滑轮组：W有 = f s物，W总 = F n s物，η = f/(nF) × 100%。两者都是“有用功 ÷ 总功”，关键是根据目的正确确定有用功。',
        formula: '斜面：η = Gh/(Fs)；水平滑轮组：η = f/(nF)',
        diagramLabel: '斜面：G = 500 N，h = 2 m，L = 5 m，F = 250 N',
        diagram: svg(`${BG}
          <path d="M70,190 L430,190 L430,86 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <rect x="250" y="140" width="72" height="32" rx="6" class="lc-blue" opacity="0.85" transform="rotate(-18 250 140)"/>
          <line x1="286" y1="148" x2="360" y2="104" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8b-green)"/>
          <text x="330" y="92" font-size="12" class="lc-green">F = 250 N</text>
          <line x1="430" y1="190" x2="430" y2="86" class="lc-amber-s" stroke-dasharray="5 4"/>
          <text x="442" y="142" font-size="12" class="lc-amber">h = 2 m</text>
          <text x="240" y="214" text-anchor="middle" font-size="12" class="lc-blue">斜面长 s = 5 m</text>
          <line x1="240" y1="160" x2="240" y2="200" class="lc-red-s lc-arrow" stroke-width="3" marker-end="url(#p8b-red)"/>
          <text x="250" y="196" font-size="11" class="lc-red">G = 500 N</text>
          <rect x="470" y="48" width="140" height="132" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="540" y="72" text-anchor="middle" font-size="12" class="lc-blue">W有 = Gh = 1000 J</text>
          <text x="540" y="98" text-anchor="middle" font-size="12" class="lc-amber">W总 = Fs = 1250 J</text>
          <text x="540" y="124" text-anchor="middle" font-size="12" class="lc-green">η = 80%</text>
          <text x="540" y="150" text-anchor="middle" font-size="11" class="lc-red">f = W额/s = 50 N</text>
          <text x="540" y="172" text-anchor="middle" font-size="10" class="lc-muted">水平滑轮组：η = f/(nF)</text>
          <text x="320" y="228" text-anchor="middle" font-size="12" class="lc-text">斜面越陡，机械效率越高；斜面越粗糙，机械效率越低</text>`)
      }
    }
  ]
}
