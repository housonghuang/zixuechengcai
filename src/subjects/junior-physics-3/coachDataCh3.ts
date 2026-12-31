import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh3: Record<string, CoachTab[]> = {
  'p8-temperature': [
    {
      key: 'p8-temperature-t1',
      label: '例 1 · 温度计读数',
      panel: {
        title: '例 1（温度计读数）',
        quizTitle: '一支实验室用温度计的分度值为 1 ℃，液柱的液面在 0 ℃ 刻度线下方第 6 小格处，则温度计的示数为（　　）',
        options: [
          { key: 'A', text: '6 ℃' },
          { key: 'B', text: '−6 ℃' },
          { key: 'C', text: '−4 ℃' },
          { key: 'D', text: '4 ℃' }
        ],
        answer: 'B',
        wrongTip: '先找零刻度线：液面在 0 ℃ 下方，温度低于 0 ℃，要从 0 ℃ 向下读数并加负号；再数小格，分度值 1 ℃ 时每一小格代表 1 ℃。',
        rightTip: '液面在 0 ℃ 下方第 6 小格，示数为 −6 ℃，选 B。',
        answerText: 'B（−6 ℃）',
        analysis: '温度计的分度值为 1 ℃，零刻度线在液柱上方，液面位于 0 ℃ 刻度线下方第 6 条刻度线处，说明温度低于 0 ℃。从 0 ℃ 向下数 6 小格，每小格 1 ℃，所以示数为 −6 ℃，B 正确。选项 A 漏掉了零刻度线下方的负号；选项 C 数错格数；选项 D 既漏负号又读错格数。',
        steps: [
          '①观察温度计：分度值为 1 ℃，每一小格代表 1 ℃。',
          '②找到零刻度线，液面在 0 ℃ 刻度线的下方。',
          '③从 0 ℃ 向下数 6 小格，温度低于 0 ℃，记作负值。',
          '④示数为 −6 ℃，选 B。'
        ],
        method: '温度计读数四步：看分度值 → 找零刻度线 → 判断零上或零下 → 数格读数。零上从下往上读，零下从上往下读并加负号，普通温度计不需要估读。',
        formula: '示数 = 0 ℃ 上方（或下方）格数 × 分度值（零下加负号）',
        diagramLabel: '温度计液面在 0 ℃ 下方第 6 小格，示数为 −6 ℃',
        diagram: svg(`${BG}
          <rect x="282" y="28" width="44" height="150" rx="22" class="lc-panel" stroke-width="3"/>
          <circle cx="304" cy="184" r="22" class="lc-red"/>
          <rect x="292" y="126" width="24" height="60" rx="8" class="lc-red"/>
          <rect x="298" y="126" width="12" height="60" rx="6" class="lc-red"/>
          <line x1="240" y1="100" x2="282" y2="100" class="lc-axis" stroke-width="2"/>
          <text x="196" y="105" font-size="13" class="lc-text">0 ℃</text>
          <line x1="252" y1="60" x2="282" y2="60" class="lc-muted" stroke-width="1.5"/>
          <text x="218" y="65" font-size="11" class="lc-muted">10 ℃</text>
          <line x1="252" y1="140" x2="282" y2="140" class="lc-muted" stroke-width="1.5"/>
          <text x="206" y="145" font-size="11" class="lc-muted">−10 ℃</text>
          <line x1="220" y1="124" x2="350" y2="124" class="lc-amber-s lc-dash" stroke-dasharray="5 4" stroke-width="2"/>
          <text x="368" y="129" font-size="13" class="lc-amber">液面：0 ℃ 下方第 6 小格</text>
          <text x="368" y="156" font-size="13" class="lc-green">每小格 1 ℃ → −6 ℃</text>
          <text x="320" y="214" text-anchor="middle" font-size="13" class="lc-blue">零下温度：从 0 ℃ 向下读，加负号</text>`)
      }
    },
    {
      key: 'p8-temperature-t2',
      label: '例 2 · 体温计的使用',
      panel: {
        title: '例 2（体温计的使用）',
        quizTitle: '关于体温计，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '量程是 35～42 ℃，分度值是 0.1 ℃' },
          { key: 'B', text: '玻璃泡上方有缩口，可以离开人体读数' },
          { key: 'C', text: '使用前必须用力甩几下' },
          { key: 'D', text: '可以用来测量标准大气压下沸水的温度' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '体温计量程只有 35～42 ℃，远小于沸水的 100 ℃；缩口使水银降温时不能自动退回，所以能离开人体读数，但使用前必须甩。',
        rightTip: '量程 35～42 ℃、分度值 0.1 ℃；有缩口可离开人体读数；用前甩几下；不能测沸水。选 ABC。',
        answerText: 'ABC',
        analysis: '体温计的量程是 35～42 ℃，分度值是 0.1 ℃，A 正确；体温计玻璃泡上方有一段很细的缩口，体温降低时水银在缩口处断开，不能自动退回玻璃泡，因此可以离开人体读数，B 正确；使用前必须用力甩几下，使水银退回玻璃泡中，C 正确；标准大气压下沸水温度为 100 ℃，远高于体温计量程上限 42 ℃，会损坏体温计，D 错误。',
        steps: [
          '①回忆体温计规格：量程 35～42 ℃，分度值 0.1 ℃，A 正确。',
          '②缩口的作用：水银不能自动退回，可离开人体读数，B 正确。',
          '③使用前要甩，使水银回到玻璃泡，C 正确。',
          '④沸水 100 ℃ 超过量程，D 错误；答案 ABC。'
        ],
        method: '体温计三要点：量程小（35～42 ℃）、分度值小（0.1 ℃）、有缩口可离体读数。使用时“一甩二放三读”：用前甩、夹在腋下（或口腔）放稳、示数稳定后读数；不甩测低温者会显示原高温示数。',
        formula: '体温计量程 35～42 ℃，分度值 0.1 ℃',
        diagramLabel: '体温计构造：量程 35～42 ℃、分度值 0.1 ℃、玻璃泡上方有缩口',
        diagram: svg(`${BG}
          <circle cx="62" cy="104" r="24" class="lc-red"/>
          <rect x="84" y="86" width="470" height="36" rx="18" class="lc-panel" stroke-width="3"/>
          <rect x="104" y="96" width="190" height="16" rx="8" class="lc-red"/>
          <line x1="90" y1="122" x2="90" y2="140" class="lc-amber-s" stroke-width="2"/>
          <text x="90" y="156" text-anchor="middle" font-size="12" class="lc-amber">缩口</text>
          <g class="lc-text" font-size="11" text-anchor="middle">
            <line x1="270" y1="122" x2="270" y2="132" class="lc-muted"/>
            <text x="270" y="146" class="lc-muted">37</text>
            <line x1="380" y1="122" x2="380" y2="132" class="lc-muted"/>
            <text x="380" y="146" class="lc-muted">38</text>
            <line x1="490" y1="122" x2="490" y2="132" class="lc-muted"/>
            <text x="490" y="146" class="lc-muted">39</text>
            <line x1="160" y1="122" x2="160" y2="132" class="lc-muted"/>
            <text x="160" y="146" class="lc-muted">36</text>
          </g>
          <text x="320" y="46" text-anchor="middle" font-size="13" class="lc-blue">量程 35～42 ℃　分度值 0.1 ℃</text>
          <rect x="70" y="176" width="500" height="34" rx="8" class="lc-panel" stroke-width="1.5"/>
          <text x="320" y="198" text-anchor="middle" font-size="12" class="lc-green">缩口：水银降温不能自动退回 → 可离开人体读数，用前必须甩</text>`)
      }
    },
    {
      key: 'p8-temperature-t3',
      label: '例 3 · 温度计的使用',
      panel: {
        title: '例 3（温度计的使用与读数）',
        quizTitle: '小明用温度计测量烧杯中水的温度，下列操作或读数正确的是（　　）',
        options: [
          { key: 'A', text: '温度计玻璃泡碰到烧杯底部' },
          { key: 'B', text: '把温度计从水中取出后再读数' },
          { key: 'C', text: '待示数稳定后读数，视线与液柱上表面相平' },
          { key: 'D', text: '读数时俯视温度计' }
        ],
        answer: 'C',
        wrongTip: '温度计玻璃泡要全部浸入被测液体且不碰容器底和壁；读数时玻璃泡要继续留在液体中；视线要与液柱上表面相平，不能俯视或仰视。',
        rightTip: '待示数稳定后读数、视线与液柱上表面相平，C 正确。',
        answerText: 'C（待示数稳定后读数，视线与液柱上表面相平）',
        analysis: '温度计玻璃泡碰到烧杯底部，测得的是容器底温度而不是水温，A 错误；把温度计从水中取出后，示数会受外界空气影响而下降，B 错误；玻璃泡浸入液体后待示数稳定再读数，读数时玻璃泡留在液体中，视线与液柱上表面相平，C 正确；俯视会使读数偏大，D 错误。',
        steps: [
          '①选：观察量程和分度值，选择合适温度计。',
          '②放：玻璃泡全部浸入水中，不碰烧杯底和壁。',
          '③候：待示数稳定后读数，玻璃泡留在液体中。',
          '④读：视线与液柱上表面相平，C 正确。'
        ],
        method: '温度计使用口诀：选量程分度、泡全浸不碰壁底、示数稳定再读、泡留液体视线相平。俯视偏大、仰视偏小；体温计因有缩口才可离开人体读数。',
        formula: '正确读数：视线与液柱上表面相平',
        diagramLabel: '温度计测水温：玻璃泡浸没且不碰壁底，视线与液柱上表面相平',
        diagram: svg(`${BG}
          <rect x="180" y="78" width="200" height="120" rx="8" class="lc-panel" stroke-width="3"/>
          <rect x="188" y="112" width="184" height="78" rx="4" class="lc-blue" opacity="0.35"/>
          <rect x="270" y="28" width="20" height="118" rx="10" class="lc-panel" stroke-width="2"/>
          <rect x="276" y="96" width="8" height="48" rx="4" class="lc-red"/>
          <circle cx="280" cy="150" r="11" class="lc-red"/>
          <line x1="180" y1="198" x2="380" y2="198" class="lc-amber-s" stroke-width="2"/>
          <text x="280" y="218" text-anchor="middle" font-size="11" class="lc-amber">玻璃泡不碰烧杯底</text>
          <line x1="430" y1="104" x2="290" y2="104" class="lc-green-s lc-dash" stroke-dasharray="5 4" stroke-width="2"/>
          <circle cx="480" cy="104" r="18" class="lc-panel" stroke-width="2"/>
          <circle cx="480" cy="104" r="7" class="lc-green"/>
          <text x="520" y="95" font-size="12" class="lc-green">视线与液柱</text>
          <text x="520" y="113" font-size="12" class="lc-green">上表面相平</text>
          <text x="90" y="64" font-size="12" class="lc-blue">玻璃泡全部浸入水中</text>
          <text x="90" y="84" font-size="12" class="lc-blue">不碰容器底和壁</text>
          <text x="440" y="160" font-size="12" class="lc-amber">俯视偏大</text>
          <text x="440" y="180" font-size="12" class="lc-muted">仰视偏小</text>`)
      }
    }
  ],
  'p8-melting': [
    {
      key: 'p8-melting-t1',
      label: '例 1 · 熔化图像对比',
      panel: {
        title: '例 1（晶体与非晶体熔化图像）',
        quizTitle: '如图是甲、乙两种物质熔化时温度随时间变化的图像，甲图线有一段温度保持 48 ℃ 不变的水平段，乙图线温度一直升高。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '甲是非晶体，乙是晶体' },
          { key: 'B', text: '甲是晶体，熔点是 48 ℃；乙是非晶体，没有固定熔点' },
          { key: 'C', text: '甲熔化时不需要吸热' },
          { key: 'D', text: '乙熔化时温度保持不变' }
        ],
        answer: 'B',
        wrongTip: '判断晶体还是非晶体，关键看熔化图像中有没有温度保持不变的水平段：有水平段的是晶体，水平段对应的温度是熔点。',
        rightTip: '甲有水平段且对应 48 ℃，是晶体、熔点 48 ℃；乙温度一直升高，无熔点，是非晶体，选 B。',
        answerText: 'B（甲是晶体，熔点 48 ℃；乙是非晶体）',
        analysis: '甲物质熔化图像中有一段温度保持 48 ℃ 不变的水平段，说明甲有固定的熔化温度，是晶体，水平段对应的 48 ℃ 就是熔点，B 正确、A 错误；晶体熔化时虽然温度保持不变，但仍要继续吸热，C 错误；乙物质熔化时温度一直升高，没有固定的熔点，属于非晶体（如石蜡、松香、玻璃、沥青等），D 错误。',
        steps: [
          '①看图像：甲图线先升温，出现水平段，再升温。',
          '②判断：有水平段 → 晶体；水平段温度 48 ℃ → 熔点 48 ℃。',
          '③看乙图线：温度一直升高，没有水平段 → 非晶体。',
          '④甲熔化过程仍吸热，只是温度不变，选 B。'
        ],
        method: '熔化图像三步判：一看水平段有无（有＝晶体，无＝非晶体）；二读水平段温度（熔点/凝固点）；三看各段状态（前固态、中固液共存、后液态）。非晶体熔化时先变软后变稀，温度持续升高。',
        formula: '晶体：有水平段，熔点 = 水平段温度；非晶体：无水平段',
        diagramLabel: '甲（晶体）与乙（非晶体）熔化图像：甲在 48 ℃ 出现水平段',
        diagram: svg(`${BG}
          <line x1="95" y1="182" x2="580" y2="182" class="lc-axis" stroke-width="2"/>
          <line x1="95" y1="182" x2="95" y2="34" class="lc-axis" stroke-width="2"/>
          <text x="570" y="206" font-size="12" class="lc-muted">t/min</text>
          <text x="66" y="42" font-size="12" class="lc-muted">T/℃</text>
          <line x1="95" y1="112" x2="520" y2="112" class="lc-muted" stroke-dasharray="4 4"/>
          <text x="58" y="116" font-size="11" class="lc-muted">48</text>
          <polyline points="95,158 200,112 370,112 510,52" fill="none" class="lc-blue-s" stroke-width="3"/>
          <path d="M95,158 Q250,120 340,96 T510,52" fill="none" class="lc-amber-s" stroke-width="3"/>
          <text x="515" y="46" font-size="12" class="lc-blue">甲（晶体）</text>
          <text x="515" y="74" font-size="12" class="lc-amber">乙（非晶体）</text>
          <text x="285" y="102" text-anchor="middle" font-size="12" class="lc-blue">水平段：48 ℃，固液共存</text>
          <text x="320" y="224" text-anchor="middle" font-size="13" class="lc-green">甲是晶体（熔点 48 ℃）；乙温度一直升高，是非晶体</text>`)
      }
    },
    {
      key: 'p8-melting-t2',
      label: '例 2 · 熔化与凝固条件',
      panel: {
        title: '例 2（熔化、凝固与冰水混合物）',
        quizTitle: '关于熔化和凝固，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '晶体熔化时要达到熔点并继续吸热' },
          { key: 'B', text: '晶体凝固时要达到凝固点并继续放热' },
          { key: 'C', text: '0 ℃ 的冰比 0 ℃ 的水温度低' },
          { key: 'D', text: '晶体熔化过程中吸收热量，温度保持不变' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '0 ℃ 的冰和 0 ℃ 的水温度相同，都是 0 ℃；晶体熔化、凝固都要同时满足“达到温度”和“继续吸放热”两个条件。',
        rightTip: 'A、B、D 正确；0 ℃ 冰与水温度相同，C 错误。选 ABD。',
        answerText: 'ABD',
        analysis: '晶体熔化必须同时满足两个条件：温度达到熔点且继续吸热，A 正确；晶体凝固必须温度达到凝固点且继续放热，B 正确；0 ℃ 的冰和 0 ℃ 的水温度都是 0 ℃，温度相同，C 错误；晶体熔化过程吸收热量，但温度保持在熔点不变，D 正确。0 ℃ 的冰感觉更冷是因为冰熔化成水还要吸热。',
        steps: [
          '①熔化条件：达到熔点 + 继续吸热，A 正确。',
          '②凝固条件：达到凝固点 + 继续放热，B 正确。',
          '③冰水混合物都是 0 ℃，温度相同，C 错误。',
          '④晶体熔化吸热但温度不变，D 正确；答案 ABD。'
        ],
        method: '熔化和凝固条件对照记：熔化“到熔点、继续吸”、凝固“到凝固点、继续放”；同种晶体熔点＝凝固点。0 ℃ 冰水混合物温度是 0 ℃，冰不能从 0 ℃ 的水中吸热熔化；0 ℃ 冰之所以更冷，是因为熔化要吸热。',
        formula: '晶体熔点 = 同种晶体凝固点；熔化吸热、凝固放热',
        diagramLabel: '0 ℃ 冰水混合物与晶体熔化、凝固条件',
        diagram: svg(`${BG}
          <rect x="52" y="74" width="190" height="122" rx="10" class="lc-panel" stroke-width="2.5"/>
          <rect x="60" y="102" width="174" height="86" rx="6" class="lc-blue" opacity="0.35"/>
          <polygon points="88,118 118,106 142,124 112,140" class="lc-blue" opacity="0.85"/>
          <polygon points="150,132 182,118 202,140 170,158" class="lc-blue" opacity="0.75"/>
          <polygon points="92,150 118,142 136,164 104,168" class="lc-blue" opacity="0.8"/>
          <text x="147" y="54" text-anchor="middle" font-size="13" class="lc-blue">0 ℃ 冰水混合物（温度都是 0 ℃）</text>
          <rect x="280" y="52" width="300" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="430" y="74" text-anchor="middle" font-size="12" class="lc-amber">晶体熔化：达到熔点 + 继续吸热</text>
          <text x="430" y="94" text-anchor="middle" font-size="12" class="lc-amber">吸热，温度保持熔点不变</text>
          <rect x="280" y="118" width="300" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="430" y="140" text-anchor="middle" font-size="12" class="lc-green">晶体凝固：达到凝固点 + 继续放热</text>
          <text x="430" y="160" text-anchor="middle" font-size="12" class="lc-green">放热，温度保持凝固点不变</text>
          <text x="320" y="210" text-anchor="middle" font-size="12" class="lc-text">同种晶体：熔点 = 凝固点（冰 0 ℃，海波 48 ℃，萘 80 ℃）</text>`)
      }
    },
    {
      key: 'p8-melting-t3',
      label: '例 3 · 水浴法加热实验',
      panel: {
        title: '例 3（探究熔化规律的水浴法）',
        quizTitle: '在“探究固体熔化时温度的变化规律”实验中，采用水浴法加热。下列有关说法正确的是（　　）',
        options: [
          { key: 'A', text: '水浴法加热可以使被测物质受热均匀' },
          { key: 'B', text: '温度计的玻璃泡应碰到试管底部' },
          { key: 'C', text: '固体应尽量大块放入试管' },
          { key: 'D', text: '实验器材应按自上而下的顺序组装' }
        ],
        answer: 'A',
        wrongTip: '水浴法的作用是使物质受热均匀、温度上升较慢，便于观察记录；温度计玻璃泡不能碰试管底和壁；固体要碾碎；器材自下而上组装。',
        rightTip: '水浴法使被测物质受热均匀，A 正确。',
        answerText: 'A（水浴法使被测物质受热均匀）',
        analysis: '把装有固体的试管放入水中加热，固体通过水间接吸热，受热均匀，且温度上升较慢，便于观察状态变化和记录温度，A 正确；温度计玻璃泡碰到试管底部测得的是试管底温度，不能反映固体温度，B 错误；固体应碾碎成粉末或小颗粒，便于受热均匀和测量温度，C 错误；实验器材应按自下而上的顺序组装，D 错误。',
        steps: [
          '①水浴法：试管放在烧杯水中，间接加热。',
          '②作用：受热均匀；温度上升较慢，便于观察和记录，A 正确。',
          '③温度计玻璃泡要浸没在固体中，不碰试管底和壁，B 错误。',
          '④固体碾碎、器材自下而上组装，C、D 错误；选 A。'
        ],
        method: '水浴法加热实验要点：试管不碰烧杯底壁；固体碾碎；温度计玻璃泡全部浸入固体粉末且不碰试管底壁；器材自下而上安装、酒精灯外焰加热。水浴法还可使温度不超过水的沸点，防止碘等物质熔化。',
        formula: '水浴法目的：受热均匀 + 温度变化较慢 + 便于观察记录',
        diagramLabel: '水浴法加热装置：酒精灯、石棉网、烧杯、试管、温度计',
        diagram: svg(`${BG}
          <line x1="70" y1="200" x2="130" y2="200" class="lc-axis" stroke-width="4"/>
          <line x1="100" y1="200" x2="100" y2="36" class="lc-axis" stroke-width="3"/>
          <rect x="86" y="88" width="46" height="8" rx="3" class="lc-axis"/>
          <rect x="128" y="174" width="34" height="24" rx="5" class="lc-panel" stroke-width="2"/>
          <path d="M145,174 C136,160 145,150 145,138 C145,150 154,160 145,174 Z" class="lc-amber"/>
          <rect x="176" y="84" width="200" height="10" rx="4" class="lc-grid"/>
          <rect x="200" y="94" width="152" height="92" rx="8" class="lc-panel" stroke-width="2.5"/>
          <rect x="206" y="112" width="140" height="68" rx="4" class="lc-blue" opacity="0.35"/>
          <rect x="262" y="44" width="46" height="118" rx="20" class="lc-panel" stroke-width="2.5"/>
          <rect x="266" y="128" width="38" height="30" rx="8" class="lc-amber" opacity="0.85"/>
          <rect x="280" y="26" width="10" height="116" rx="5" class="lc-panel" stroke-width="1.5"/>
          <circle cx="285" cy="140" r="7" class="lc-red"/>
          <line x1="176" y1="186" x2="376" y2="186" class="lc-muted" stroke-dasharray="4 4"/>
          <text x="415" y="60" font-size="12" class="lc-blue">温度计玻璃泡浸没</text>
          <text x="415" y="80" font-size="12" class="lc-blue">不碰试管底和壁</text>
          <text x="415" y="116" font-size="12" class="lc-green">水浴法：受热均匀</text>
          <text x="415" y="136" font-size="12" class="lc-green">温度上升较慢</text>
          <text x="415" y="172" font-size="12" class="lc-amber">固体碾碎；自下而上组装</text>
          <text x="285" y="222" text-anchor="middle" font-size="12" class="lc-text">酒精灯外焰加热 → 石棉网 → 烧杯 → 试管</text>`)
      }
    }
  ],
  'p8-vaporization': [
    {
      key: 'p8-vaporization-t1',
      label: '例 1 · 蒸发与沸腾',
      panel: {
        title: '例 1（蒸发与沸腾的异同）',
        quizTitle: '关于蒸发和沸腾，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '蒸发只在液体表面进行，在任何温度下都能发生' },
          { key: 'B', text: '沸腾只在液体表面进行' },
          { key: 'C', text: '蒸发和沸腾都放出热量' },
          { key: 'D', text: '液体温度达到沸点就一定能沸腾' }
        ],
        answer: 'A',
        wrongTip: '蒸发：任何温度、只在表面、缓慢；沸腾：达到沸点且继续吸热、表面和内部同时、剧烈。两者都是汽化，都吸热。',
        rightTip: '蒸发只在液体表面进行且任何温度都能发生，A 正确。',
        answerText: 'A（蒸发只在液体表面进行，任何温度下都能发生）',
        analysis: '蒸发是在任何温度下、只在液体表面进行的缓慢汽化现象，A 正确；沸腾是在液体内部和表面同时发生的剧烈汽化现象，B 错误；蒸发和沸腾都属于汽化，都需要吸热，C 错误；液体沸腾必须同时满足温度达到沸点和继续吸热两个条件，达到沸点后停止加热不能沸腾，D 错误。',
        steps: [
          '①明确汽化两种方式：蒸发和沸腾，都吸热。',
          '②对比发生部位：蒸发只在表面，沸腾在表面和内部同时，A 正确、B 错误。',
          '③对比条件：蒸发任何温度；沸腾达到沸点且继续吸热，D 错误。',
          '④汽化吸热，C 错误；答案 A。'
        ],
        method: '蒸发与沸腾对比表：部位（表面 / 表面和内部同时）、温度（任何温度 / 达到沸点）、剧烈程度（缓慢 / 剧烈）、条件（无 / 达到沸点且继续吸热）、相同点（都是汽化、都吸热）。',
        formula: '汽化吸热：蒸发（任何温度、表面）＋ 沸腾（沸点、继续吸热）',
        diagramLabel: '蒸发与沸腾对比：发生部位、条件与剧烈程度',
        diagram: svg(`${BG}
          <rect x="36" y="34" width="268" height="166" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="170" y="58" text-anchor="middle" font-size="14" class="lc-blue">蒸发</text>
          <rect x="86" y="112" width="120" height="58" rx="6" class="lc-panel" stroke-width="2"/>
          <rect x="90" y="130" width="112" height="36" rx="3" class="lc-blue" opacity="0.5"/>
          <line x1="110" y1="130" x2="110" y2="96" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)" stroke-width="2"/>
          <line x1="146" y1="130" x2="146" y2="92" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)" stroke-width="2"/>
          <line x1="182" y1="130" x2="182" y2="98" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)" stroke-width="2"/>
          <text x="170" y="190" text-anchor="middle" font-size="11" class="lc-muted">任何温度 · 只在表面 · 缓慢 · 吸热致冷</text>
          <rect x="336" y="34" width="268" height="166" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="470" y="58" text-anchor="middle" font-size="14" class="lc-red">沸腾</text>
          <rect x="386" y="112" width="120" height="58" rx="6" class="lc-panel" stroke-width="2"/>
          <rect x="390" y="126" width="112" height="40" rx="3" class="lc-red" opacity="0.35"/>
          <circle cx="416" cy="150" r="4" class="lc-red"/>
          <circle cx="446" cy="142" r="6" class="lc-red"/>
          <circle cx="478" cy="132" r="8" class="lc-red"/>
          <circle cx="432" cy="128" r="3" class="lc-red"/>
          <text x="470" y="190" text-anchor="middle" font-size="11" class="lc-muted">达到沸点 + 继续吸热 · 温度不变</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-green">共同点：都是汽化现象，都需要吸热</text>`)
      }
    },
    {
      key: 'p8-vaporization-t2',
      label: '例 2 · 水沸腾与气泡',
      panel: {
        title: '例 2（水沸腾实验与气泡变化）',
        quizTitle: '在探究水沸腾时温度变化特点的实验中，下列分析正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '水沸腾前，气泡在上升过程中逐渐变小' },
          { key: 'B', text: '水沸腾时，气泡在上升过程中逐渐变大' },
          { key: 'C', text: '水沸腾时继续吸热，温度保持不变' },
          { key: 'D', text: '撤去酒精灯后水仍能继续沸腾' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '气泡：沸腾前上升变小（上层水温低，蒸气液化），沸腾时上升变大（内部不断汽化）；沸腾条件：达到沸点且继续吸热，撤去酒精灯后不能继续吸热，沸腾停止。',
        rightTip: 'A、B、C 正确；撤去酒精灯后停止吸热，水停止沸腾，D 错误。选 ABC。',
        answerText: 'ABC',
        analysis: '水沸腾前，气泡在上升过程中上层水温较低，气泡内水蒸气遇冷液化，气泡逐渐变小，A 正确；水沸腾时，水内部不断汽化产生水蒸气进入气泡，气泡上升过程中所受液体压强减小，气泡逐渐变大，B 正确；水沸腾时继续吸热，但温度保持在沸点不变，C 正确；撤去酒精灯后水不能继续吸热，沸腾立即停止，说明沸腾需要吸热，D 错误。',
        steps: [
          '①沸腾前：气泡上升过程中遇冷液化，逐渐变小，A 正确。',
          '②沸腾时：内部汽化 + 压强减小，气泡上升变大，B 正确。',
          '③沸腾特点：继续吸热，温度不变，C 正确。',
          '④撤去酒精灯不能继续吸热，停止沸腾，D 错误；答案 ABC。'
        ],
        method: '水沸腾实验结论：沸腾前气泡上升变小、温度升高；沸腾时气泡上升变大、温度不变；停止加热沸腾停止。沸点低于 100 ℃ 可能是当地气压低于标准大气压。缩短加热时间：减少水量、提高初温、加盖、外焰加热。',
        formula: '沸腾条件：达到沸点 + 继续吸热；沸腾时温度保持不变',
        diagramLabel: '水沸腾前气泡上升变小，沸腾时气泡上升变大',
        diagram: svg(`${BG}
          <rect x="46" y="46" width="236" height="154" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="164" y="70" text-anchor="middle" font-size="13" class="lc-blue">沸腾前</text>
          <rect x="96" y="96" width="136" height="82" rx="6" class="lc-panel" stroke-width="2"/>
          <rect x="100" y="112" width="128" height="62" rx="3" class="lc-blue" opacity="0.3"/>
          <circle cx="136" cy="158" r="7" fill="none" class="lc-blue-s" stroke-width="2"/>
          <circle cx="158" cy="140" r="5" fill="none" class="lc-blue-s" stroke-width="2"/>
          <circle cx="178" cy="124" r="3" fill="none" class="lc-blue-s" stroke-width="2"/>
          <text x="164" y="196" text-anchor="middle" font-size="11" class="lc-muted">气泡上升由大变小（上层水温低）</text>
          <rect x="338" y="46" width="256" height="154" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="466" y="70" text-anchor="middle" font-size="13" class="lc-red">沸腾时</text>
          <rect x="398" y="96" width="136" height="82" rx="6" class="lc-panel" stroke-width="2"/>
          <rect x="402" y="112" width="128" height="62" rx="3" class="lc-red" opacity="0.3"/>
          <circle cx="440" cy="158" r="3" fill="none" class="lc-red-s" stroke-width="2"/>
          <circle cx="464" cy="140" r="6" fill="none" class="lc-red-s" stroke-width="2"/>
          <circle cx="488" cy="124" r="9" fill="none" class="lc-red-s" stroke-width="2"/>
          <text x="466" y="196" text-anchor="middle" font-size="11" class="lc-muted">气泡上升由小变大（内部汽化＋压强减小）</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-green">沸腾时继续吸热，温度保持不变；撤去酒精灯停止沸腾</text>`)
      }
    },
    {
      key: 'p8-vaporization-t3',
      label: '例 3 · 液化与“白气”',
      panel: {
        title: '例 3（液化与“白气”的成因）',
        quizTitle: '夏天从冰箱中取出冰棒，冰棒周围冒出“白气”；冬天人呼出“白气”。关于“白气”，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '是水蒸气，属于气体' },
          { key: 'B', text: '是空气中的水蒸气液化形成的小水珠' },
          { key: 'C', text: '形成过程需要吸热' },
          { key: 'D', text: '是冰棒升华形成的二氧化碳' }
        ],
        answer: 'B',
        wrongTip: '水蒸气无色透明看不见；“白气”是水蒸气遇冷液化形成的小水珠，液化过程放热。冰棒周围的白气来自空气中的水蒸气，不是冰棒本身。',
        rightTip: '白气是空气中的水蒸气遇冷液化形成的小水珠，选 B。',
        answerText: 'B（空气中的水蒸气液化形成的小水珠）',
        analysis: '水蒸气是无色透明的气体，人眼看不见，A 错误；冰棒温度很低，使周围空气中的水蒸气遇冷液化成小水珠，形成看到的“白气”，B 正确；“白气”的形成是液化过程，液化需要放热，C 错误；冰棒周围的白气是空气中的水蒸气液化形成的，不是冰棒升华产生的二氧化碳，D 错误。',
        steps: [
          '①明确“白气”本质：小水珠，不是水蒸气，A 错误。',
          '②分析来源：空气中的水蒸气遇到低温冰棒。',
          '③物态变化：气态→液态，液化，B 正确。',
          '④液化放热，C 错误；D 错误；选 B。'
        ],
        method: '“白气”题统一答法：找出低温物体 → 空气中的水蒸气遇冷 → 液化成小水珠 → 液化放热。注意：100 ℃ 水蒸气烫伤比 100 ℃ 开水更严重，是因为水蒸气液化时还要放出大量的热；干冰舞台白雾也是水蒸气液化。',
        formula: '液化：气态 → 液态，放热（降低温度 / 压缩体积）',
        diagramLabel: '冰棒周围“白气”的成因：空气中的水蒸气遇冷液化',
        diagram: svg(`${BG}
          <rect x="118" y="60" width="52" height="96" rx="20" class="lc-amber" opacity="0.85"/>
          <line x1="144" y1="156" x2="144" y2="194" class="lc-axis" stroke-width="5"/>
          <text x="144" y="212" text-anchor="middle" font-size="12" class="lc-muted">冰棒（温度低）</text>
          <text x="60" y="88" font-size="12" class="lc-blue">空气中的水蒸气</text>
          <line x1="170" y1="86" x2="96" y2="86" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)" stroke-width="2"/>
          <line x1="96" y1="112" x2="170" y2="112" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)" stroke-width="2"/>
          <path d="M196,74 C216,58 244,66 246,86 C266,88 270,112 250,120 C246,138 222,142 210,128 C190,132 178,112 190,96 C180,84 186,74 196,74 Z" class="lc-grid" opacity="0.7"/>
          <path d="M196,128 C214,116 240,122 242,140 C258,144 258,164 240,170 C232,184 210,184 200,172 C182,172 176,154 186,142 C178,134 186,126 196,128 Z" class="lc-grid" opacity="0.5"/>
          <text x="230" y="102" text-anchor="middle" font-size="12" class="lc-text">“白气”</text>
          <text x="230" y="156" text-anchor="middle" font-size="12" class="lc-text">小水珠</text>
          <rect x="360" y="48" width="232" height="66" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="476" y="74" text-anchor="middle" font-size="13" class="lc-red">水蒸气遇冷液化</text>
          <text x="476" y="96" text-anchor="middle" font-size="12" class="lc-muted">气态 → 液态，放热</text>
          <rect x="360" y="130" width="232" height="66" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="476" y="156" text-anchor="middle" font-size="12" class="lc-green">水蒸气无色透明看不见</text>
          <text x="476" y="178" text-anchor="middle" font-size="12" class="lc-amber">“白气”不是水蒸气</text>`)
      }
    }
  ],
  'p8-sublimation': [
    {
      key: 'p8-sublimation-t1',
      label: '例 1 · 物态变化辨析',
      panel: {
        title: '例 1（生活中的凝华现象）',
        quizTitle: '下列现象中，属于凝华的是（　　）',
        options: [
          { key: 'A', text: '春天冰雪消融' },
          { key: 'B', text: '夏天草叶上出现露珠' },
          { key: 'C', text: '秋天清晨出现大雾' },
          { key: 'D', text: '冬天树枝上出现雾凇' }
        ],
        answer: 'D',
        wrongTip: '先判断初状态和末状态：固态→液态是熔化，气态→液态是液化，气态→固态是凝华。雾凇、霜、雪、冰花都是水蒸气直接变成固态小冰晶，属于凝华。',
        rightTip: '雾凇是水蒸气遇冷凝华形成的固态小冰晶，选 D。',
        answerText: 'D（雾凇——凝华）',
        analysis: '春天冰雪消融是冰由固态变成液态的水，属于熔化，A 错误；夏天草叶上的露珠是空气中的水蒸气遇冷液化形成的小水珠，属于液化，B 错误；秋天清晨的大雾是水蒸气液化形成的小水珠悬浮在空气中，属于液化，C 错误；冬天树枝上的雾凇是空气中的水蒸气遇冷直接变成固态小冰晶附着在树枝上，属于凝华，凝华过程放热，D 正确。',
        steps: [
          '①冰雪消融：固态→液态，熔化，A 错误。',
          '②露珠、大雾：气态→液态，液化，B、C 错误。',
          '③雾凇：气态→固态，直接变成小冰晶，凝华，D 正确。',
          '④凝华放热，霜、雪、雾凇成因相同。'
        ],
        method: '物态变化判断三步：一找初状态，二找末状态，三对六种变化。易混点：霜、雾凇、雪、冰花是凝华；露、雾、“白气”是液化；冰冻衣服变干、樟脑丸变小是升华；灯泡变黑是先升华后凝华。',
        formula: '凝华：气态 → 固态，直接变化，放热',
        diagramLabel: '雾凇、霜、雪、冰花由水蒸气凝华形成',
        diagram: svg(`${BG}
          <line x1="52" y1="196" x2="300" y2="196" class="lc-axis" stroke-width="3"/>
          <line x1="170" y1="196" x2="170" y2="60" class="lc-blue-s" stroke-width="5"/>
          <line x1="170" y1="128" x2="110" y2="98" class="lc-blue-s" stroke-width="3"/>
          <line x1="170" y1="108" x2="232" y2="82" class="lc-blue-s" stroke-width="3"/>
          <line x1="170" y1="86" x2="124" y2="66" class="lc-blue-s" stroke-width="3"/>
          <circle cx="100" cy="92" r="8" class="lc-grid"/>
          <circle cx="240" cy="76" r="8" class="lc-grid"/>
          <circle cx="118" cy="58" r="7" class="lc-grid"/>
          <circle cx="170" cy="50" r="9" class="lc-grid"/>
          <text x="176" y="220" text-anchor="middle" font-size="13" class="lc-blue">雾凇：水蒸气 → 固态小冰晶（凝华、放热）</text>
          <rect x="336" y="42" width="266" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="469" y="64" text-anchor="middle" font-size="12" class="lc-green">凝华（放热）：霜、雪、雾凇、冰花</text>
          <text x="469" y="84" text-anchor="middle" font-size="11" class="lc-muted">气态 → 固态（直接变化）</text>
          <rect x="336" y="108" width="266" height="54" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="469" y="130" text-anchor="middle" font-size="12" class="lc-amber">液化（放热）：露、雾、“白气”</text>
          <text x="469" y="150" text-anchor="middle" font-size="11" class="lc-muted">气态 → 液态</text>
          <rect x="336" y="172" width="266" height="40" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="469" y="197" text-anchor="middle" font-size="12" class="lc-blue">升华（吸热）：樟脑丸变小、冰冻衣服变干</text>`)
      }
    },
    {
      key: 'p8-sublimation-t2',
      label: '例 2 · 碘升华实验',
      panel: {
        title: '例 2（碘升华和凝华实验）',
        quizTitle: '在碘升华和凝华实验中，把密封的碘锤放入热水中，观察到紫红色碘蒸气；再放入冷水中，碘锤内壁出现碘颗粒。下列分析正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '热水中碘由固态直接变成气态，属于升华' },
          { key: 'B', text: '冷水中碘蒸气直接变成固态，属于凝华' },
          { key: 'C', text: '用热水加热是为了使碘受热均匀，防止碘熔化' },
          { key: 'D', text: '碘锤不需要密封，敞口放置现象更明显' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '碘升华实验用热水水浴加热：受热均匀，水温低于碘的熔点 113.7 ℃，防止碘先熔化；碘锤必须密封，防止有毒碘蒸气泄漏污染空气。',
        rightTip: 'A、B、C 正确；碘锤必须密封，D 错误。选 ABC。',
        answerText: 'ABC',
        analysis: '热水中固态碘直接变成紫红色的碘蒸气，属于升华，需要吸热，A 正确；冷水中碘蒸气直接变成固态碘颗粒附着在玻璃壁上，属于凝华，需要放热，B 正确；实验用热水水浴加热，可使碘受热均匀，热水温度低于碘的熔点 113.7 ℃，能防止碘熔化，从而说明碘是由固态直接变为气态的，C 正确；碘蒸气有毒，碘锤必须密封，防止碘蒸气泄漏污染空气，D 错误。',
        steps: [
          '①热水中：固态碘 → 紫红色碘蒸气，升华吸热，A 正确。',
          '②冷水中：碘蒸气 → 固态碘颗粒，凝华放热，B 正确。',
          '③热水加热：受热均匀、温度低于碘熔点、防止熔化，C 正确。',
          '④必须密封防泄漏，D 错误；答案 ABC。'
        ],
        method: '碘升华实验要点：密封碘锤、热水水浴（不用酒精灯直接加热）、观察固态碘减少和紫红色蒸气出现（升华）、再放入冷水观察碘颗粒出现（凝华）。热水加热温度低于碘熔点，防止碘熔化，是说明“升华”的关键。',
        formula: '升华（固态→气态，吸热）⇌ 凝华（气态→固态，放热）',
        diagramLabel: '碘升华凝华实验：热水升华、冷水凝华，碘锤密封',
        diagram: svg(`${BG}
          <rect x="42" y="112" width="150" height="84" rx="8" class="lc-panel" stroke-width="2.5"/>
          <rect x="48" y="130" width="138" height="60" rx="4" class="lc-red" opacity="0.35"/>
          <text x="117" y="164" text-anchor="middle" font-size="12" class="lc-red">热水</text>
          <rect x="92" y="54" width="50" height="92" rx="22" class="lc-panel" stroke-width="2.5"/>
          <circle cx="117" cy="130" r="9" class="lc-purple" opacity="0.85"/>
          <circle cx="106" cy="108" r="6" class="lc-purple" opacity="0.65"/>
          <circle cx="128" cy="96" r="5" class="lc-purple" opacity="0.55"/>
          <text x="117" y="44" text-anchor="middle" font-size="12" class="lc-purple">紫红色碘蒸气</text>
          <text x="117" y="216" text-anchor="middle" font-size="12" class="lc-red">升华吸热</text>
          <line x1="212" y1="118" x2="292" y2="118" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)" stroke-width="3"/>
          <text x="252" y="106" text-anchor="middle" font-size="11" class="lc-muted">放入冷水</text>
          <rect x="314" y="112" width="150" height="84" rx="8" class="lc-panel" stroke-width="2.5"/>
          <rect x="320" y="130" width="138" height="60" rx="4" class="lc-blue" opacity="0.35"/>
          <text x="389" y="164" text-anchor="middle" font-size="12" class="lc-blue">冷水</text>
          <rect x="364" y="54" width="50" height="92" rx="22" class="lc-panel" stroke-width="2.5"/>
          <circle cx="374" cy="76" r="4" class="lc-purple" opacity="0.8"/>
          <circle cx="398" cy="90" r="4" class="lc-purple" opacity="0.8"/>
          <circle cx="378" cy="104" r="4" class="lc-purple" opacity="0.8"/>
          <circle cx="404" cy="120" r="4" class="lc-purple" opacity="0.8"/>
          <text x="389" y="44" text-anchor="middle" font-size="12" class="lc-blue">内壁出现碘颗粒</text>
          <text x="389" y="216" text-anchor="middle" font-size="12" class="lc-blue">凝华放热</text>
          <rect x="492" y="52" width="124" height="132" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="554" y="76" text-anchor="middle" font-size="12" class="lc-green">实验要点</text>
          <text x="554" y="102" text-anchor="middle" font-size="11" class="lc-text">碘锤密封</text>
          <text x="554" y="124" text-anchor="middle" font-size="11" class="lc-text">热水水浴</text>
          <text x="554" y="146" text-anchor="middle" font-size="11" class="lc-text">受热均匀</text>
          <text x="554" y="168" text-anchor="middle" font-size="11" class="lc-text">防止碘熔化</text>`)
      }
    },
    {
      key: 'p8-sublimation-t3',
      label: '例 3 · 干冰与舞台白雾',
      panel: {
        title: '例 3（干冰与舞台白雾）',
        quizTitle: '舞台上常用干冰制造白雾，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '白雾是二氧化碳气体' },
          { key: 'B', text: '干冰升华吸热，使周围温度降低，空气中的水蒸气液化形成小水珠' },
          { key: 'C', text: '干冰熔化吸热形成白雾' },
          { key: 'D', text: '白雾是水蒸气' }
        ],
        answer: 'B',
        wrongTip: '干冰是固态二氧化碳，常温下直接由固态变气态，属于升华吸热；白雾是空气中的水蒸气遇冷液化形成的小水珠，不是二氧化碳，也不是水蒸气。',
        rightTip: '干冰升华吸热降温，空气中水蒸气液化形成小水珠，选 B。',
        answerText: 'B（干冰升华吸热，水蒸气液化形成小水珠）',
        analysis: '干冰是固态二氧化碳，常温下迅速升华为二氧化碳气体，升华过程吸收大量热，使周围温度急剧降低，空气中的水蒸气遇冷液化成小水珠，形成看到的白雾，B 正确、C 错误；白雾是小水珠，不是二氧化碳气体，也不是水蒸气，A、D 错误。注意整个过程中干冰发生升华，水蒸气发生液化。',
        steps: [
          '①干冰是固态二氧化碳，常温下直接变成气态，属于升华。',
          '②升华吸热，使周围空气温度降低。',
          '③空气中的水蒸气遇冷液化成小水珠，形成白雾，B 正确。',
          '④白雾不是二氧化碳也不是水蒸气，A、C、D 错误。'
        ],
        method: '干冰相关物态变化两步走：第一步干冰自身“升华吸热”；第二步周围水蒸气“液化放热”成小水珠（白雾）或“凝华”成小冰晶（人工降雨）。凡看到的“白气、白雾”都是小水珠。',
        formula: '干冰升华（吸热）→ 降温 → 水蒸气液化（放热）成小水珠',
        diagramLabel: '干冰升华吸热使周围水蒸气液化形成白雾',
        diagram: svg(`${BG}
          <line x1="40" y1="188" x2="600" y2="188" class="lc-axis" stroke-width="3"/>
          <path d="M96,176 Q150,150 200,176 Z" class="lc-panel" stroke-width="2"/>
          <rect x="110" y="160" width="24" height="14" rx="4" class="lc-blue"/>
          <rect x="142" y="164" width="22" height="12" rx="4" class="lc-blue"/>
          <text x="148" y="212" text-anchor="middle" font-size="12" class="lc-blue">干冰（固态 CO₂）</text>
          <path d="M210,150 C232,128 268,132 276,154 C298,156 304,180 282,190 C266,204 238,198 228,186 C206,192 190,174 204,160 C196,154 202,148 210,150 Z" class="lc-grid" opacity="0.75"/>
          <path d="M300,148 C320,128 352,132 360,152 C380,154 386,176 364,186 C350,198 324,194 314,182 C294,188 280,170 294,158 C286,152 292,146 300,148 Z" class="lc-grid" opacity="0.6"/>
          <text x="300" y="170" text-anchor="middle" font-size="12" class="lc-text">白雾（小水珠）</text>
          <line x1="150" y1="144" x2="150" y2="100" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)" stroke-width="2.5"/>
          <text x="150" y="88" text-anchor="middle" font-size="12" class="lc-amber">干冰升华吸热</text>
          <line x1="420" y1="96" x2="330" y2="140" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)" stroke-width="2.5"/>
          <text x="472" y="88" text-anchor="middle" font-size="12" class="lc-blue">空气中水蒸气遇冷</text>
          <text x="472" y="108" text-anchor="middle" font-size="12" class="lc-blue">液化成小水珠</text>
          <rect x="420" y="130" width="176" height="42" rx="8" class="lc-panel" stroke-width="1.5"/>
          <text x="508" y="156" text-anchor="middle" font-size="11" class="lc-green">白雾不是 CO₂，也不是水蒸气</text>`)
      }
    }
  ],
  'p8-thermal-topic': [
    {
      key: 'p8-thermal-topic-t1',
      label: '例 1 · 熔化图像识别',
      panel: {
        title: '例 1（晶体熔化图像识别）',
        quizTitle: '如图是某物质温度随时间变化的图像：0～2 min 温度从 30 ℃ 升高到 80 ℃，2～6 min 温度保持 80 ℃ 不变，6～8 min 温度升高到 90 ℃。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '该物质是非晶体' },
          { key: 'B', text: '该物质在第 4 min 时处于固液共存态，熔点为 80 ℃' },
          { key: 'C', text: '该物质熔化过程持续 6 min' },
          { key: 'D', text: '该物质在 2～6 min 内不吸热' }
        ],
        answer: 'B',
        wrongTip: '先找水平段：有水平段是晶体，水平段对应温度为熔点，水平段持续时间为熔化时间；水平段内固液共存且继续吸热。',
        rightTip: '2～6 min 为水平段，80 ℃ 为熔点，持续 4 min，第 4 min 固液共存且吸热，选 B。',
        answerText: 'B（第 4 min 固液共存，熔点 80 ℃）',
        analysis: '图像中 2～6 min 有一段温度保持 80 ℃ 不变的水平段，说明该物质有固定熔点，是晶体而不是非晶体，A 错误；第 4 min 位于 2～6 min 水平段内，物质处于熔化过程，为固液共存态，水平段对应的 80 ℃ 是熔点，B 正确；熔化过程从第 2 min 持续到第 6 min，共 4 min，不是 6 min，C 错误；水平段是熔化过程，虽然温度不变，但物质仍在继续吸热，D 错误。',
        steps: [
          '①看 0～2 min：温度从 30 ℃ 升到 80 ℃，物质为固态。',
          '②看 2～6 min：水平段，温度保持 80 ℃，是熔化过程，熔点 80 ℃。',
          '③第 4 min 在水平段内，处于固液共存态，继续吸热。',
          '④熔化时间 6 − 2 = 4 min；选 B。'
        ],
        method: '温度—时间图像四步读：一看坐标轴；二找水平段；三读水平段温度（熔点或沸点）和起止时间；四判各段状态与吸放热。晶体熔化：固态升温 → 固液共存（水平段，吸热温度不变）→ 液态升温。',
        formula: '熔化时间 = 水平段结束时刻 − 水平段开始时刻',
        diagramLabel: '晶体熔化图像：2～6 min 温度保持 80 ℃ 不变',
        diagram: svg(`${BG}
          <line x1="95" y1="184" x2="566" y2="184" class="lc-axis" stroke-width="2"/>
          <line x1="95" y1="184" x2="95" y2="36" class="lc-axis" stroke-width="2"/>
          <text x="556" y="206" font-size="12" class="lc-muted">t/min</text>
          <text x="66" y="46" font-size="12" class="lc-muted">T/℃</text>
          <line x1="95" y1="102" x2="460" y2="102" class="lc-muted" stroke-dasharray="4 4"/>
          <text x="70" y="106" font-size="11" class="lc-muted">80</text>
          <text x="70" y="168" font-size="11" class="lc-muted">30</text>
          <line x1="188" y1="102" x2="188" y2="184" class="lc-muted" stroke-dasharray="4 4"/>
          <line x1="372" y1="102" x2="372" y2="184" class="lc-muted" stroke-dasharray="4 4"/>
          <text x="188" y="202" text-anchor="middle" font-size="11" class="lc-muted">2</text>
          <text x="372" y="202" text-anchor="middle" font-size="11" class="lc-muted">6</text>
          <text x="460" y="202" text-anchor="middle" font-size="11" class="lc-muted">8</text>
          <polyline points="95,160 188,102 372,102 460,86" fill="none" class="lc-blue-s" stroke-width="3"/>
          <rect x="188" y="102" width="184" height="0" class="lc-amber"/>
          <line x1="188" y1="102" x2="372" y2="102" class="lc-amber-s" stroke-width="5"/>
          <text x="132" y="132" font-size="11" class="lc-blue">固态</text>
          <text x="280" y="92" text-anchor="middle" font-size="11" class="lc-amber">固液共存（4 min）</text>
          <text x="428" y="96" font-size="11" class="lc-red">液态</text>
          <circle cx="280" cy="102" r="5" class="lc-green"/>
          <text x="320" y="224" text-anchor="middle" font-size="13" class="lc-green">有水平段 → 晶体；熔点 80 ℃；第 4 min 固液共存</text>`)
      }
    },
    {
      key: 'p8-thermal-topic-t2',
      label: '例 2 · 沸腾图像与气压',
      panel: {
        title: '例 2（水沸腾图像与沸点）',
        quizTitle: '在“探究水沸腾时温度变化的特点”实验中，根据实验数据绘制的温度—时间图像显示水温从 90 ℃ 升高到 99 ℃ 后保持不变。下列判断正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '水的沸点是 99 ℃' },
          { key: 'B', text: '当地气压低于标准大气压' },
          { key: 'C', text: '水沸腾时继续吸热，温度不变' },
          { key: 'D', text: '沸腾时气泡在上升过程中逐渐变小' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '图像水平段对应温度就是沸点 99 ℃；标准大气压下水的沸点 100 ℃，沸点低说明气压低；沸腾时气泡上升变大，不是变小。',
        rightTip: '沸点 99 ℃、气压低于标准大气压、沸腾吸热温度不变，A、B、C 正确；气泡上升变大，D 错误。选 ABC。',
        answerText: 'ABC',
        analysis: '由图像可知，水温升高到 99 ℃ 后保持水平不变，水沸腾时温度保持不变的这一温度就是沸点，所以水的沸点为 99 ℃，A 正确；液体的沸点随气压降低而降低，标准大气压下水的沸点是 100 ℃，测得沸点 99 ℃ 低于 100 ℃，说明当地气压低于标准大气压，B 正确；水沸腾过程中需要继续吸热，但温度保持不变，C 正确；水沸腾时气泡在上升过程中逐渐变大，不是变小，D 错误。',
        steps: [
          '①读图像：水平段温度为 99 ℃ → 沸点 99 ℃，A 正确。',
          '②沸点与气压：气压越低沸点越低，99 ℃ 低于 100 ℃ → 当地气压低，B 正确。',
          '③沸腾特点：继续吸热，温度不变，C 正确。',
          '④沸腾时气泡上升变大，D 错误；答案 ABC。'
        ],
        method: '水沸腾图像：升温段 + 水平段；水平段温度＝沸点。沸点低于 100 ℃ 通常因为当地气压低于标准大气压；气泡：沸腾前上升变小，沸腾时上升变大；撤去酒精灯停止沸腾说明需要吸热。',
        formula: '沸点随气压升高而升高，随气压降低而降低',
        diagramLabel: '水沸腾温度—时间图像：沸点 99 ℃，气泡上升变大',
        diagram: svg(`${BG}
          <line x1="90" y1="182" x2="404" y2="182" class="lc-axis" stroke-width="2"/>
          <line x1="90" y1="182" x2="90" y2="38" class="lc-axis" stroke-width="2"/>
          <text x="392" y="204" font-size="12" class="lc-muted">t/min</text>
          <text x="62" y="48" font-size="12" class="lc-muted">T/℃</text>
          <line x1="90" y1="126" x2="360" y2="126" class="lc-muted" stroke-dasharray="4 4"/>
          <text x="64" y="130" font-size="11" class="lc-muted">99</text>
          <text x="64" y="170" font-size="11" class="lc-muted">90</text>
          <polyline points="90,164 150,146 200,130 250,126 340,126" fill="none" class="lc-red-s" stroke-width="3"/>
          <text x="280" y="116" text-anchor="middle" font-size="12" class="lc-red">水平段：沸点 99 ℃</text>
          <text x="250" y="216" text-anchor="middle" font-size="12" class="lc-green">继续吸热，温度不变；气压低于标准大气压</text>
          <rect x="436" y="44" width="166" height="138" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="519" y="68" text-anchor="middle" font-size="12" class="lc-blue">沸腾时气泡</text>
          <circle cx="500" cy="146" r="4" fill="none" class="lc-red-s" stroke-width="2"/>
          <circle cx="532" cy="122" r="7" fill="none" class="lc-red-s" stroke-width="2"/>
          <circle cx="560" cy="94" r="10" fill="none" class="lc-red-s" stroke-width="2"/>
          <text x="519" y="172" text-anchor="middle" font-size="11" class="lc-muted">上升变大</text>`)
      }
    },
    {
      key: 'p8-thermal-topic-t3',
      label: '例 3 · 体温计两次测量',
      panel: {
        title: '例 3（未甩体温计的读数）',
        quizTitle: '用一支没有甩过的体温计（示数为 38.2 ℃）先后测量实际体温分别为 36.8 ℃ 和 39.0 ℃ 的甲、乙两位同学的体温，则两次的示数分别为（　　）',
        options: [
          { key: 'A', text: '36.8 ℃、39.0 ℃' },
          { key: 'B', text: '38.2 ℃、39.0 ℃' },
          { key: 'C', text: '38.2 ℃、38.2 ℃' },
          { key: 'D', text: '36.8 ℃、38.2 ℃' }
        ],
        answer: 'B',
        wrongTip: '体温计有缩口：测低于原示数的人，水银不会退回，示数保持原值；测高于原示数的人，水银受热膨胀继续上升，示数变为新的体温。',
        rightTip: '测甲 36.8 ℃ < 38.2 ℃，示数仍为 38.2 ℃；测乙 39.0 ℃ > 38.2 ℃，示数升到 39.0 ℃，选 B。',
        answerText: 'B（38.2 ℃、39.0 ℃）',
        analysis: '体温计玻璃泡上方有缩口，水银柱只能上升不能自动下降。测量甲同学时，甲的体温 36.8 ℃ 低于原示数 38.2 ℃，水银不会退回玻璃泡，示数仍为 38.2 ℃；测量乙同学时，乙的体温 39.0 ℃ 高于原示数 38.2 ℃，水银受热膨胀继续上升，示数变为 39.0 ℃。所以两次示数分别为 38.2 ℃ 和 39.0 ℃，B 正确，A、C、D 错误。',
        steps: [
          '①体温计有缩口，示数只能上升，不能自动下降。',
          '②测甲：36.8 ℃ 低于 38.2 ℃，示数不变，仍为 38.2 ℃。',
          '③测乙：39.0 ℃ 高于 38.2 ℃，水银上升，示数为 39.0 ℃。',
          '④两次示数 38.2 ℃、39.0 ℃，选 B。'
        ],
        method: '未甩体温计读数判断：待测温度 ≤ 原示数 → 示数不变（仍为原示数）；待测温度 &gt; 原示数 → 示数升高到待测温度。所以体温计使用前必须甩，否则可能测不出低体温。',
        formula: '示数 = max(原示数, 实际体温)（未甩时）',
        diagramLabel: '未甩体温计测 36.8 ℃ 示数不变，测 39.0 ℃ 示数上升',
        diagram: svg(`${BG}
          <circle cx="56" cy="96" r="20" class="lc-red"/>
          <rect x="76" y="80" width="460" height="32" rx="16" class="lc-panel" stroke-width="3"/>
          <rect x="96" y="90" width="250" height="12" rx="6" class="lc-red"/>
          <line x1="100" y1="112" x2="100" y2="124" class="lc-muted"/>
          <text x="100" y="138" text-anchor="middle" font-size="11" class="lc-muted">36</text>
          <line x1="170" y1="112" x2="170" y2="124" class="lc-muted"/>
          <text x="170" y="138" text-anchor="middle" font-size="11" class="lc-muted">37</text>
          <line x1="240" y1="112" x2="240" y2="124" class="lc-muted"/>
          <text x="240" y="138" text-anchor="middle" font-size="11" class="lc-muted">38</text>
          <line x1="310" y1="112" x2="310" y2="124" class="lc-muted"/>
          <text x="310" y="138" text-anchor="middle" font-size="11" class="lc-muted">39</text>
          <line x1="380" y1="112" x2="380" y2="124" class="lc-muted"/>
          <text x="380" y="138" text-anchor="middle" font-size="11" class="lc-muted">40</text>
          <line x1="252" y1="58" x2="252" y2="112" class="lc-amber-s lc-dash" stroke-dasharray="4 4" stroke-width="2"/>
          <text x="252" y="48" text-anchor="middle" font-size="12" class="lc-amber">原示数 38.2 ℃</text>
          <line x1="310" y1="64" x2="310" y2="112" class="lc-green-s lc-dash" stroke-dasharray="4 4" stroke-width="2"/>
          <text x="356" y="78" font-size="12" class="lc-green">乙 39.0 ℃：上升</text>
          <text x="70" y="172" font-size="12" class="lc-blue">甲 36.8 ℃ ≤ 38.2 ℃ → 示数不变，仍为 38.2 ℃</text>
          <text x="70" y="198" font-size="12" class="lc-green">乙 39.0 ℃ &gt; 38.2 ℃ → 示数上升为 39.0 ℃</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-red">缩口使水银柱只能上升、不能自动下降</text>`)
      }
    },
    {
      key: 'p8-thermal-topic-t4',
      label: '例 4 · 碘升华实验改进',
      panel: {
        title: '例 4（碘升华实验的改进与评估）',
        quizTitle: '在碘升华实验中，用酒精灯直接给碘锤加热，结果碘先熔化成液态再汽化，不能说明升华。下列改进最合理的是（　　）',
        options: [
          { key: 'A', text: '换用更大的酒精灯直接加热' },
          { key: 'B', text: '把碘锤放入热水中水浴加热，控制温度低于碘的熔点' },
          { key: 'C', text: '把碘锤敞口放在空气中' },
          { key: 'D', text: '加热时不断摇晃碘锤' }
        ],
        answer: 'B',
        wrongTip: '要说明“升华”，必须让碘由固态直接变成气态而不能先熔化。碘的熔点约 113.7 ℃，酒精灯直接加热温度过高；热水温度较低且受热均匀，可防止碘熔化。',
        rightTip: '改用热水水浴加热，温度低于碘的熔点，碘直接升华，选 B。',
        answerText: 'B（热水水浴加热，控制温度低于碘的熔点）',
        analysis: '用酒精灯直接加热碘锤，温度过高会使碘先熔化成液态再汽化，不能说明固态碘直接变成气态，换更大的酒精灯温度更高，A 错误；把碘锤放入热水中水浴加热，热水温度一般在 100 ℃ 以下，低于碘的熔点 113.7 ℃，同时受热均匀，可以防止碘熔化，使碘由固态直接升华成碘蒸气，B 正确；碘蒸气有毒，敞口放置会泄漏污染空气，C 错误；不断摇晃不能控制温度、防止碘熔化，D 错误。',
        steps: [
          '①问题：酒精灯直接加热温度过高，碘先熔化再汽化。',
          '②原因：要证明升华，温度必须低于碘的熔点 113.7 ℃。',
          '③改进：热水水浴加热，受热均匀且温度较低，防止熔化，B 正确。',
          '④仍需密封防碘蒸气泄漏，A、C、D 不合理。'
        ],
        method: '实验评估题答法：先找出现象不符合结论的原因（温度过高使碘熔化），再针对原因提出改进（水浴加热控制温度低于熔点、受热均匀），同时注意安全与环保（密封防有毒蒸气泄漏）。类似：水浴法熔化实验、水沸腾加盖缩短加热时间。',
        formula: '碘的熔点 113.7 ℃；热水温度低于熔点 → 防止熔化，直接升华',
        diagramLabel: '碘升华实验改进：酒精灯直接加热 vs 热水水浴加热',
        diagram: svg(`${BG}
          <rect x="36" y="36" width="266" height="170" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="169" y="60" text-anchor="middle" font-size="13" class="lc-red">酒精灯直接加热（不合理）</text>
          <rect x="132" y="142" width="40" height="26" rx="5" class="lc-panel" stroke-width="2"/>
          <path d="M152,142 C140,124 152,112 152,96 C152,112 164,124 152,142 Z" class="lc-red"/>
          <rect x="142" y="72" width="44" height="60" rx="20" class="lc-panel" stroke-width="2"/>
          <circle cx="164" cy="116" r="9" class="lc-blue" opacity="0.8"/>
          <line x1="112" y1="90" x2="204" y2="130" class="lc-red-s" stroke-width="4"/>
          <line x1="204" y1="90" x2="112" y2="130" class="lc-red-s" stroke-width="4"/>
          <text x="169" y="190" text-anchor="middle" font-size="11" class="lc-muted">温度过高 → 碘先熔化再汽化</text>
          <rect x="338" y="36" width="266" height="170" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="471" y="60" text-anchor="middle" font-size="13" class="lc-green">热水水浴加热（合理）</text>
          <rect x="382" y="118" width="150" height="62" rx="8" class="lc-panel" stroke-width="2"/>
          <rect x="388" y="132" width="138" height="42" rx="4" class="lc-red" opacity="0.35"/>
          <text x="457" y="158" text-anchor="middle" font-size="11" class="lc-red">热水（低于碘熔点）</text>
          <rect x="436" y="70" width="42" height="74" rx="20" class="lc-panel" stroke-width="2"/>
          <circle cx="452" cy="126" r="6" class="lc-purple" opacity="0.85"/>
          <circle cx="462" cy="96" r="5" class="lc-purple" opacity="0.65"/>
          <text x="471" y="190" text-anchor="middle" font-size="11" class="lc-green">受热均匀，防止熔化；密封防泄漏</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lc-blue">碘锤必须密封：防止有毒碘蒸气泄漏污染空气</text>`)
      }
    }
  ]
}
