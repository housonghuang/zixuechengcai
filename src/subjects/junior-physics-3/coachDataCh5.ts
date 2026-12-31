import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh5: Record<string, CoachTab[]> = {
  'p8-lens': [
    {
      key: 'p8-lens-t1',
      label: '例 1 · 透镜的会聚与发散',
      panel: {
        title: '例 1（透镜的会聚与发散）',
        quizTitle: '如图所示，一束平行于主光轴的光分别射向甲、乙两个透镜，甲透镜使光会聚于一点，乙透镜使光发散。关于甲、乙透镜，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '甲是凹透镜，乙是凸透镜' },
          { key: 'B', text: '甲是凸透镜，中间厚边缘薄；乙是凹透镜，中间薄边缘厚' },
          { key: 'C', text: '甲对光有发散作用，乙对光有会聚作用' },
          { key: 'D', text: '甲、乙对光都只有会聚作用' }
        ],
        answer: 'B',
        wrongTip: '平行于主光轴的光经透镜后会聚的是凸透镜，发散的是凹透镜；凸透镜中间厚、边缘薄，凹透镜中间薄、边缘厚。',
        rightTip: '甲使平行光会聚，是中间厚边缘薄的凸透镜；乙使平行光发散，是中间薄边缘厚的凹透镜，选 B。',
        answerText: 'B（甲是凸透镜，乙是凹透镜）',
        analysis: '甲透镜使平行于主光轴的光会聚于一点，对光有会聚作用，外形中间厚、边缘薄，是凸透镜；乙透镜使平行于主光轴的光向外发散，对光有发散作用，外形中间薄、边缘厚，是凹透镜。A 把两类透镜说反；C 把会聚与发散作用说反；D 错误，乙对光有发散作用。故选 B。',
        steps: [
          '①看甲：平行于主光轴的光经甲后会聚于一点，说明甲对光有会聚作用。',
          '②判断甲：中间厚、边缘薄，对光会聚，是凸透镜。',
          '③看乙：平行光经乙后向外发散，说明乙对光有发散作用，是中间薄、边缘厚的凹透镜。',
          '④对照选项，B 正确。'
        ],
        method: '判断透镜类型两看：一看外形（中间厚边缘薄是凸透镜，中间薄边缘厚是凹透镜）；二看对光的作用（会聚是凸透镜，发散是凹透镜）。不能只看透镜表面是否有凹凸。',
        formula: '凸透镜：中间厚、边缘薄，会聚；凹透镜：中间薄、边缘厚，发散',
        diagramLabel: '甲透镜使平行光会聚，乙透镜使平行光发散',
        diagram: svg(`${BG}
          <line x1="40" y1="118" x2="600" y2="118" class="lc-axis" stroke-width="2"/>
          <path d="M175,60 Q200,118 175,176 Q150,118 175,60 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <text x="175" y="204" text-anchor="middle" font-size="12" class="lc-blue">甲（凸透镜）</text>
          <line x1="70" y1="88" x2="175" y2="88" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="70" y1="148" x2="175" y2="148" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <path d="M175,88 L270,118 L175,148" fill="none" class="lc-green-s" stroke-width="2"/>
          <circle cx="270" cy="118" r="4" class="lc-amber"/>
          <text x="275" y="146" font-size="11" class="lc-amber">会聚</text>
          <path d="M425,70 Q440,118 425,166 Q410,118 425,70 Z" fill="none" class="lc-red-s" stroke-width="2"/>
          <line x1="425" y1="70" x2="425" y2="166" class="lc-red-s" stroke-width="2"/>
          <text x="425" y="204" text-anchor="middle" font-size="12" class="lc-red">乙（凹透镜）</text>
          <line x1="310" y1="88" x2="425" y2="88" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="310" y1="148" x2="425" y2="148" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="425" y1="88" x2="550" y2="60" class="lc-red-s lc-arrow" marker-end="url(#p8-red)"/>
          <line x1="425" y1="148" x2="550" y2="176" class="lc-red-s lc-arrow" marker-end="url(#p8-red)"/>
          <text x="320" y="36" text-anchor="middle" font-size="13" class="lc-text">平行于主光轴的光：甲会聚，乙发散</text>`)
      }
    },
    {
      key: 'p8-lens-t2',
      label: '例 2 · 凸透镜特殊光线',
      panel: {
        title: '例 2（凸透镜特殊光线）',
        quizTitle: '关于凸透镜的焦点、焦距和三条特殊光线，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '平行于主光轴的光经凸透镜折射后过焦点' },
          { key: 'B', text: '过焦点的光经凸透镜折射后平行于主光轴' },
          { key: 'C', text: '过光心的光经凸透镜后传播方向不变' },
          { key: 'D', text: '凸透镜两侧两个焦点的焦距不相等' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '凸透镜两侧各有一个焦点，对称分布，两侧焦距相等；三条特殊光线中过光心的光线方向不变。',
        rightTip: '平行过焦点、过焦点平行、过光心不变，A、B、C 正确；两侧焦距相等，D 错误。',
        answerText: 'ABC',
        analysis: '凸透镜的三条特殊光线：平行于主光轴的光经折射后过另一侧焦点，A 正确；过焦点的光经折射后平行于主光轴，B 正确；过光心的光传播方向不变，C 正确。凸透镜两侧各有一个焦点，关于光心对称，两侧焦距相等，D 错误。故选 ABC。',
        steps: [
          '①平行于主光轴的光 → 折射后过焦点，A 正确。',
          '②过焦点的光 → 折射后平行于主光轴，B 正确。',
          '③过光心的光 → 传播方向不变，C 正确。',
          '④凸透镜两侧焦点对称、焦距相等，D 错误；答案 ABC。'
        ],
        method: '记凸透镜三条特殊光线：平行过焦点、过焦点平行、过光心不变。作图时任选两条即可确定像点；注意凸透镜两侧焦点关于光心对称，焦距相等。',
        formula: '焦距 f = 焦点到光心的距离；两侧焦距相等',
        diagramLabel: '凸透镜的三条特殊光线：平行过焦点、过焦点平行、过光心不变',
        diagram: svg(`${BG}
          <line x1="40" y1="118" x2="610" y2="118" class="lc-axis" stroke-width="2"/>
          <path d="M320,54 Q344,118 320,182 Q296,118 320,54 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.4"/>
          <circle cx="248" cy="118" r="4" class="lc-amber"/>
          <circle cx="392" cy="118" r="4" class="lc-amber"/>
          <circle cx="320" cy="118" r="4" class="lc-text"/>
          <text x="248" y="140" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="392" y="140" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="320" y="106" text-anchor="middle" font-size="11" class="lc-text">O</text>
          <line x1="70" y1="78" x2="320" y2="78" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="320" y1="78" x2="392" y2="118" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="392" y1="118" x2="470" y2="163" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="80" y1="172" x2="248" y2="118" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="248" y1="118" x2="320" y2="91" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="320" y1="91" x2="570" y2="91" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="90" y1="166" x2="320" y2="118" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <line x1="320" y1="118" x2="570" y2="73" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <text x="150" y="64" font-size="11" class="lc-green">①平行→过焦点</text>
          <text x="80" y="192" font-size="11" class="lc-amber">②过焦点→平行</text>
          <text x="430" y="210" font-size="11" class="lc-purple">③过光心→方向不变</text>`)
      }
    },
    {
      key: 'p8-lens-t3',
      label: '例 3 · 太阳光测焦距',
      panel: {
        title: '例 3（太阳光测焦距）',
        quizTitle: '小明用太阳光测凸透镜焦距，让凸透镜正对太阳光，在距透镜 12 cm 的白纸上得到最小最亮的光斑，则该凸透镜的焦距为（　　）',
        options: [
          { key: 'A', text: '6 cm' },
          { key: 'B', text: '12 cm' },
          { key: 'C', text: '24 cm' },
          { key: 'D', text: '无法确定' }
        ],
        answer: 'B',
        wrongTip: '太阳光可看成平行光，最小最亮的光斑就是焦点，光斑到透镜的距离就是焦距，不需要再除以 2 或乘 2。',
        rightTip: '最小最亮光斑在距透镜 12 cm 处，所以焦点到光心距离为 12 cm，焦距 f = 12 cm，选 B。',
        answerText: 'B（12 cm）',
        analysis: '太阳光可近似看成平行光，让凸透镜正对太阳光时，平行光经凸透镜折射后会聚于焦点，白纸上出现的最小、最亮的光斑就是焦点位置。焦点到透镜光心的距离叫焦距，所以该凸透镜的焦距 f = 12 cm。A 误把焦距当成光斑距离的一半，C 误乘以 2，D 错误。故选 B。',
        steps: [
          '①明确太阳光可看成平行光，正对凸透镜入射。',
          '②平行光经凸透镜折射后会聚于焦点，最小最亮光斑即焦点。',
          '③量出光斑到透镜光心的距离为 12 cm，即焦距 f = 12 cm。',
          '④对照选项，选 B。'
        ],
        method: '太阳光测焦距三步：正对太阳光 → 找最小最亮光斑 → 量光斑到透镜光心的距离。注意白纸要与透镜平行，光斑最小最亮时才是焦点，不能用灯光代替太阳光。',
        formula: '焦距 f = 最小最亮光斑到凸透镜光心的距离',
        diagramLabel: '太阳光经凸透镜会聚，在 12 cm 处的白纸上形成最小最亮光斑',
        diagram: svg(`${BG}
          <line x1="50" y1="118" x2="600" y2="118" class="lc-axis" stroke-width="2"/>
          <circle cx="90" cy="54" r="22" class="lc-amber" opacity="0.85"/>
          <text x="90" y="94" text-anchor="middle" font-size="11" class="lc-amber">太阳光（平行光）</text>
          <line x1="60" y1="86" x2="255" y2="86" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="60" y1="118" x2="255" y2="118" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="60" y1="150" x2="255" y2="150" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <path d="M255,58 Q279,118 255,178 Q231,118 255,58 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <line x1="255" y1="86" x2="400" y2="118" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="255" y1="150" x2="400" y2="118" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="400" y1="54" x2="400" y2="182" class="lc-panel" stroke="#94a3b8" stroke-width="3"/>
          <circle cx="400" cy="118" r="6" class="lc-amber"/>
          <text x="400" y="202" text-anchor="middle" font-size="11" class="lc-text">白纸</text>
          <line x1="255" y1="204" x2="400" y2="204" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="327" y="222" text-anchor="middle" font-size="12" class="lc-green">f = 12 cm（最小最亮光斑）</text>`)
      }
    }
  ],
  'p8-lens-life': [
    {
      key: 'p8-lens-life-t1',
      label: '例 1 · 照相机成像',
      panel: {
        title: '例 1（照相机成像）',
        quizTitle: '用照相机拍摄远处的景物时，景物通过镜头在胶片（或感光元件）上成的像是（　　）',
        options: [
          { key: 'A', text: '正立、缩小的虚像' },
          { key: 'B', text: '倒立、缩小的实像' },
          { key: 'C', text: '倒立、放大的实像' },
          { key: 'D', text: '正立、放大的虚像' }
        ],
        answer: 'B',
        wrongTip: '照相机镜头是凸透镜，景物在二倍焦距以外，成倒立、缩小的实像，像距在一倍焦距和二倍焦距之间。',
        rightTip: 'u > 2f，f < v < 2f，成倒立、缩小的实像，选 B。',
        answerText: 'B（倒立、缩小的实像）',
        analysis: '照相机镜头相当于凸透镜，被拍摄的景物到镜头的距离通常远大于二倍焦距，即 u > 2f，根据凸透镜成像规律，在胶片或感光元件上成倒立、缩小的实像，像距满足 f < v < 2f。A 把像说成正立虚像；C 是投影仪的成像特点；D 是放大镜的成像特点。故选 B。',
        steps: [
          '①明确照相机镜头相当于凸透镜，胶片相当于光屏。',
          '②景物到镜头距离 u > 2f。',
          '③由成像规律得：成倒立、缩小的实像，像距 f < v < 2f。',
          '④对照选项，选 B。'
        ],
        method: '照相机成像记忆：镜头是凸透镜，景物远（u > 2f），底片小（f < v < 2f），像是倒立缩小的实像。拍近景时镜头前伸（减小物距）、暗箱拉长（增大像距），像变大。',
        formula: '照相机：u > 2f，f < v < 2f，倒立、缩小、实像',
        diagramLabel: '照相机成像：物体在二倍焦距以外，底片上成倒立缩小的实像',
        diagram: svg(`${BG}
          <line x1="40" y1="120" x2="600" y2="120" class="lc-axis" stroke-width="2"/>
          <line x1="120" y1="120" x2="120" y2="60" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="120" y="50" text-anchor="middle" font-size="12" class="lc-green">景物</text>
          <path d="M300,54 Q324,120 300,186 Q276,120 300,54 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <text x="300" y="206" text-anchor="middle" font-size="12" class="lc-blue">镜头（凸透镜）</text>
          <circle cx="380" cy="120" r="4" class="lc-amber"/>
          <text x="380" y="142" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <circle cx="460" cy="120" r="4" class="lc-amber"/>
          <text x="460" y="142" text-anchor="middle" font-size="11" class="lc-amber">2F</text>
          <line x1="120" y1="60" x2="300" y2="60" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="300" y1="60" x2="440" y2="165" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="120" y1="60" x2="300" y2="120" class="lc-purple-s"/>
          <line x1="300" y1="120" x2="440" y2="166" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <rect x="434" y="46" width="16" height="148" rx="4" class="lc-panel" stroke="#94a3b8" stroke-width="2"/>
          <text x="442" y="212" text-anchor="middle" font-size="11" class="lc-text">胶片</text>
          <line x1="442" y1="120" x2="442" y2="166" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3"/>
          <text x="500" y="160" font-size="11" class="lc-red">倒立缩小实像</text>`)
      }
    },
    {
      key: 'p8-lens-life-t2',
      label: '例 2 · 实像与虚像',
      panel: {
        title: '例 2（生活中的透镜与实像、虚像）',
        quizTitle: '关于生活中的透镜，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '投影仪成倒立、放大的实像，镜头到屏幕的距离大于二倍焦距' },
          { key: 'B', text: '放大镜成的是正立、放大的虚像，像与物在透镜同侧' },
          { key: 'C', text: '照相机成实像，投影仪成虚像' },
          { key: 'D', text: '实像能用光屏承接，虚像不能用光屏承接' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '照相机和投影仪成的都是实像；放大镜成虚像，像与物同侧，不能用光屏承接。',
        rightTip: '投影仪成倒立放大实像、像距大于二倍焦距，A 对；放大镜成正立放大虚像、同侧，B 对；实像可承接、虚像不可，D 对；C 错。',
        answerText: 'ABD',
        analysis: '投影仪利用 f < u < 2f 成倒立、放大的实像，像距 v > 2f，镜头到屏幕距离大于二倍焦距，A 正确；放大镜利用 u < f 成正立、放大的虚像，虚像与物在透镜同侧，B 正确；照相机成倒立缩小实像，投影仪成倒立放大实像，二者都是实像，C 错误；实像由实际光线会聚而成，能用光屏承接，虚像由反向延长线相交而成，不能用光屏承接，D 正确。故选 ABD。',
        steps: [
          '①投影仪：f < u < 2f，v > 2f，倒立放大实像，A 正确。',
          '②放大镜：u < f，正立放大虚像，像物同侧，B 正确。',
          '③照相机和投影仪都成实像，C 错误。',
          '④实像能承接、虚像不能承接，D 正确；答案 ABD。'
        ],
        method: '区分实像与虚像：实像是实际光线会聚而成，倒立，能用光屏承接（照相机、投影仪）；虚像是实际光线的反向延长线相交而成，正立，不能用光屏承接（放大镜、平面镜）。',
        formula: '照相机 u > 2f 倒立缩小实像；投影仪 f < u < 2f 倒立放大实像；放大镜 u < f 正立放大虚像',
        diagramLabel: '投影仪成倒立放大实像，胶片上的画面需倒插',
        diagram: svg(`${BG}
          <line x1="40" y1="120" x2="600" y2="120" class="lc-axis" stroke-width="2"/>
          <line x1="180" y1="120" x2="180" y2="95" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="180" y="86" text-anchor="middle" font-size="11" class="lc-green">投影片（倒插）</text>
          <path d="M300,54 Q324,120 300,186 Q276,120 300,54 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <text x="300" y="206" text-anchor="middle" font-size="12" class="lc-blue">镜头（凸透镜）</text>
          <circle cx="375" cy="120" r="4" class="lc-amber"/>
          <text x="375" y="142" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <line x1="180" y1="95" x2="300" y2="95" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="300" y1="95" x2="500" y2="162" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="180" y1="95" x2="300" y2="120" class="lc-purple-s"/>
          <line x1="300" y1="120" x2="500" y2="162" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <rect x="492" y="40" width="16" height="160" rx="4" class="lc-panel" stroke="#94a3b8" stroke-width="2"/>
          <text x="500" y="218" text-anchor="middle" font-size="11" class="lc-text">屏幕</text>
          <line x1="500" y1="120" x2="500" y2="162" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3"/>
          <text x="420" y="42" font-size="11" class="lc-red">f &lt; u &lt; 2f，v &gt; 2f</text>
          <text x="420" y="60" font-size="11" class="lc-red">倒立放大实像</text>`)
      }
    },
    {
      key: 'p8-lens-life-t3',
      label: '例 3 · 放大镜成像',
      panel: {
        title: '例 3（放大镜成像）',
        quizTitle: '用放大镜观察邮票时，看到的像以及像与物的位置关系是（　　）',
        options: [
          { key: 'A', text: '正立、放大的虚像，像与物在透镜同侧' },
          { key: 'B', text: '倒立、放大的实像，像与物在透镜异侧' },
          { key: 'C', text: '正立、缩小的虚像，像与物在透镜同侧' },
          { key: 'D', text: '倒立、缩小的实像，像与物在透镜异侧' }
        ],
        answer: 'A',
        wrongTip: '放大镜成像时物距小于焦距，成正立、放大的虚像，像与物在同侧，不能用光屏承接。',
        rightTip: 'u < f，成正立、放大的虚像，像物同侧，选 A（虚、同）。',
        answerText: 'A（正立、放大的虚像；像物同侧）',
        analysis: '放大镜是凸透镜，观察邮票时邮票放在凸透镜的一倍焦距以内，即物距 u < f。根据凸透镜成像规律，此时成正立、放大的虚像，像与物位于透镜同侧，虚像由折射光线的反向延长线相交而成，不能用光屏承接。B、D 是实像且倒立，C 是正立缩小的虚像，均不符合。故选 A，填空应填“虚”“同”。',
        steps: [
          '①放大镜是凸透镜，邮票放在一倍焦距以内，u < f。',
          '②由成像规律：u < f 时成正立、放大的虚像。',
          '③虚像由反向延长线相交形成，像与物在透镜同侧，不能用光屏承接。',
          '④填空：虚、同，对应选项 A。'
        ],
        method: '放大镜问题抓“u < f”：成正立、放大虚像，像物同侧，光屏承接不到。要使虚像更大，可适当增大物距（仍小于焦距）；物体靠近透镜时虚像变小。',
        formula: '放大镜：u < f，正立、放大、虚像，像物同侧',
        diagramLabel: '放大镜成像：物距小于焦距，成正立放大的虚像',
        diagram: svg(`${BG}
          <line x1="40" y1="120" x2="600" y2="120" class="lc-axis" stroke-width="2"/>
          <path d="M320,50 Q346,120 320,190 Q294,120 320,50 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.4"/>
          <circle cx="210" cy="120" r="4" class="lc-amber"/>
          <circle cx="430" cy="120" r="4" class="lc-amber"/>
          <text x="210" y="142" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="430" y="142" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="320" y="112" text-anchor="middle" font-size="11" class="lc-text">O</text>
          <line x1="250" y1="120" x2="250" y2="95" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="250" y="86" text-anchor="middle" font-size="11" class="lc-green">邮票 u &lt; f</text>
          <line x1="250" y1="95" x2="320" y2="95" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="320" y1="95" x2="430" y2="120" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="320" y1="95" x2="130" y2="52" class="lc-muted" stroke-dasharray="5 4"/>
          <line x1="250" y1="95" x2="320" y2="120" class="lc-purple-s"/>
          <line x1="320" y1="120" x2="130" y2="52" class="lc-muted" stroke-dasharray="5 4"/>
          <line x1="130" y1="120" x2="130" y2="52" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3" stroke-dasharray="5 4"/>
          <text x="90" y="44" font-size="11" class="lc-red">虚像（正立放大）</text>
          <text x="440" y="196" font-size="11" class="lc-muted">反向延长线相交，像物同侧</text>`)
      }
    }
  ],
  'p8-convex-rules': [
    {
      key: 'p8-convex-rules-t1',
      label: '例 1 · 成像规律判断',
      panel: {
        title: '例 1（凸透镜成像规律判断）',
        quizTitle: '凸透镜的焦距为 10 cm，把物体放在距透镜 15 cm 处，移动光屏，光屏上得到的像是（　　）',
        options: [
          { key: 'A', text: '倒立、缩小的实像，像距大于 20 cm' },
          { key: 'B', text: '倒立、放大的实像，像距大于 20 cm' },
          { key: 'C', text: '正立、放大的虚像，像与物同侧' },
          { key: 'D', text: '不成像' }
        ],
        answer: 'B',
        wrongTip: '先算 2f = 20 cm，u = 15 cm 满足 f < u < 2f，成倒立、放大的实像，像距 v > 2f。',
        rightTip: 'f < 15 cm < 2f，成倒立放大实像，v > 2f = 20 cm，选 B。',
        answerText: 'B（倒立、放大的实像，v > 20 cm）',
        analysis: 'f = 10 cm，2f = 20 cm。物距 u = 15 cm，满足 f < u < 2f，根据凸透镜成像规律，成倒立、放大的实像，像距 v > 2f = 20 cm，B 正确。A 把像说成缩小的，错误；C 对应 u < f，错误；u > f 时成实像，D 错误。',
        steps: [
          '①由焦距 f = 10 cm 得 2f = 20 cm。',
          '②比较物距：10 cm < u = 15 cm < 20 cm，即 f < u < 2f。',
          '③由规律得：成倒立、放大的实像，像距 v > 2f = 20 cm。',
          '④对照选项，选 B。'
        ],
        method: '判断成像性质三步：算 2f → 比较 u 与 f、2f → 查规律。口诀：一倍焦距分虚实，二倍焦距分大小；f < u < 2f 时成倒立放大实像，像距 v > 2f。',
        formula: 'f < u < 2f → 倒立、放大、实像，v > 2f',
        diagramLabel: 'u = 15 cm 在一倍焦距与二倍焦距之间，成倒立放大实像',
        diagram: svg(`${BG}
          <line x1="40" y1="115" x2="600" y2="115" class="lc-axis" stroke-width="2"/>
          <line x1="210" y1="115" x2="210" y2="90" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="210" y="78" text-anchor="middle" font-size="11" class="lc-green">物体</text>
          <path d="M300,50 Q324,115 300,180 Q276,115 300,50 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <circle cx="240" cy="115" r="4" class="lc-amber"/>
          <circle cx="180" cy="115" r="4" class="lc-amber"/>
          <circle cx="360" cy="115" r="4" class="lc-amber"/>
          <circle cx="420" cy="115" r="4" class="lc-amber"/>
          <text x="240" y="136" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="180" y="136" text-anchor="middle" font-size="11" class="lc-amber">2F</text>
          <text x="360" y="136" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="420" y="136" text-anchor="middle" font-size="11" class="lc-amber">2F</text>
          <line x1="210" y1="90" x2="300" y2="90" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="300" y1="90" x2="480" y2="165" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="210" y1="90" x2="300" y2="115" class="lc-purple-s"/>
          <line x1="300" y1="115" x2="480" y2="165" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <line x1="480" y1="40" x2="480" y2="190" class="lc-panel" stroke="#94a3b8" stroke-width="3"/>
          <line x1="480" y1="115" x2="480" y2="165" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3"/>
          <text x="490" y="98" font-size="11" class="lc-red">倒立放大实像</text>
          <line x1="210" y1="190" x2="300" y2="190" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="255" y="214" text-anchor="middle" font-size="11" class="lc-green">u = 15 cm</text>
          <line x1="300" y1="204" x2="480" y2="204" class="lc-red-s lc-arrow" marker-end="url(#p8-red)"/>
          <text x="390" y="222" text-anchor="middle" font-size="11" class="lc-red">v &gt; 20 cm</text>`)
      }
    },
    {
      key: 'p8-convex-rules-t2',
      label: '例 2 · u = 2f 与 u = f',
      panel: {
        title: '例 2（u = 2f 与 u = f 综合）',
        quizTitle: '凸透镜的焦距为 10 cm，关于物体在不同位置时的成像情况，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '物距为 20 cm 时，成倒立、等大的实像，像距为 20 cm' },
          { key: 'B', text: '物距为 10 cm 时，不成像' },
          { key: 'C', text: '物距为 25 cm 时，成倒立、缩小的实像，照相机利用这一原理' },
          { key: 'D', text: '物距为 5 cm 时，光屏上成倒立、放大的实像' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: 'u = 2f 成倒立等大实像，v = 2f；u = f 不成像；u < f 成正立放大虚像，光屏承接不到。',
        rightTip: 'A、B、C 均正确；u = 5 cm < f，成正立放大虚像，光屏承接不到，D 错误。',
        answerText: 'ABC',
        analysis: 'f = 10 cm，2f = 20 cm。u = 20 cm = 2f 时成倒立、等大的实像，v = 2f = 20 cm，A 正确；u = 10 cm = f 时折射光平行射出，不成像，B 正确；u = 25 cm > 2f 时成倒立、缩小的实像，照相机利用此原理，C 正确；u = 5 cm < f 时成正立、放大的虚像，不能用光屏承接，D 错误。故选 ABC。',
        steps: [
          '①u = 20 cm = 2f：倒立等大实像，v = 20 cm，A 正确。',
          '②u = 10 cm = f：不成像，B 正确。',
          '③u = 25 cm > 2f：倒立缩小实像，照相机原理，C 正确。',
          '④u = 5 cm < f：正立放大虚像，光屏承接不到，D 错误；答案 ABC。'
        ],
        method: '两个特殊点：u = 2f 是放大与缩小的分界，成倒立等大实像，v = 2f，可用于测焦距；u = f 是实像与虚像的分界，不成像。u < f 时成正立放大虚像，光屏上一定找不到像。',
        formula: 'u = 2f ⇔ v = 2f，倒立等大实像；u = f 不成像',
        diagramLabel: '凸透镜成像规律：一倍焦距分虚实，二倍焦距分大小',
        diagram: svg(`${BG}
          <text x="320" y="32" text-anchor="middle" font-size="13" class="lc-text">凸透镜成像规律（f = 10 cm）</text>
          <rect x="50" y="46" width="540" height="28" rx="6" class="lc-panel" stroke-width="1.5"/>
          <text x="150" y="65" text-anchor="middle" font-size="11" class="lc-amber">物距 u</text>
          <text x="290" y="65" text-anchor="middle" font-size="11" class="lc-amber">像的性质</text>
          <text x="430" y="65" text-anchor="middle" font-size="11" class="lc-amber">像距 v</text>
          <text x="540" y="65" text-anchor="middle" font-size="11" class="lc-amber">应用</text>
          <g font-size="11" text-anchor="middle">
            <text x="150" y="95" class="lc-blue">u &gt; 2f</text>
            <text x="290" y="95" class="lc-green">倒立缩小实像</text>
            <text x="430" y="95" class="lc-text">f &lt; v &lt; 2f</text>
            <text x="540" y="95" class="lc-muted">照相机</text>
            <text x="150" y="121" class="lc-blue">u = 2f</text>
            <text x="290" y="121" class="lc-green">倒立等大实像</text>
            <text x="430" y="121" class="lc-text">v = 2f</text>
            <text x="540" y="121" class="lc-muted">测焦距</text>
            <text x="150" y="147" class="lc-blue">f &lt; u &lt; 2f</text>
            <text x="290" y="147" class="lc-green">倒立放大实像</text>
            <text x="430" y="147" class="lc-text">v &gt; 2f</text>
            <text x="540" y="147" class="lc-muted">投影仪</text>
            <text x="150" y="173" class="lc-blue">u = f</text>
            <text x="290" y="173" class="lc-red">不成像</text>
            <text x="430" y="173" class="lc-muted">—</text>
            <text x="540" y="173" class="lc-muted">—</text>
            <text x="150" y="199" class="lc-blue">u &lt; f</text>
            <text x="290" y="199" class="lc-green">正立放大虚像</text>
            <text x="430" y="199" class="lc-text">像物同侧</text>
            <text x="540" y="199" class="lc-muted">放大镜</text>
          </g>`)
      }
    },
    {
      key: 'p8-convex-rules-t3',
      label: '例 3 · 遮住透镜一部分',
      panel: {
        title: '例 3（遮住凸透镜一部分）',
        quizTitle: '在探究凸透镜成像规律时，用不透明纸遮住凸透镜的上半部分，光屏上的像（　　）',
        options: [
          { key: 'A', text: '只剩下上半部分' },
          { key: 'B', text: '只剩下半部分' },
          { key: 'C', text: '仍然完整，但变暗' },
          { key: 'D', text: '完全消失' }
        ],
        answer: 'C',
        wrongTip: '遮住透镜一部分只是挡住了部分光线，物体各点发出的光仍能通过其余部分会聚成像，所以像完整但变暗。',
        rightTip: '像仍然完整，亮度变暗，选 C（填“完整”“变暗”）。',
        answerText: 'C（像仍完整，但变暗）',
        analysis: '凸透镜成像时，物体上每一点发出的光经过透镜各部分折射后都会会聚到像的对应点。用不透明纸遮住凸透镜的上半部分后，下半部分仍能让光通过并会聚成像，物体各点发出的光仍能到达像的对应位置，所以光屏上的像仍然完整；但通过透镜的光减少了，像的亮度变暗。像不会只剩一半，也不会消失，A、B、D 错误。故选 C，填空应填“完整”“变暗”。',
        steps: [
          '①物体上每一点发出的光经透镜各部分折射后都会聚到像点。',
          '②遮住上半部分后，下半部分仍能让光通过并成像。',
          '③像仍然完整，位置和大小不变。',
          '④通过的光减少，像变暗，选 C。'
        ],
        method: '遮住透镜一部分（不论遮上半、下半还是中间）的结论都是：像仍然完整，只是变暗。若把透镜换成较小的同焦距透镜，像也完整但变暗；若遮住的是光屏一部分，则光屏上的像才不完整。',
        diagramLabel: '遮住凸透镜上半部分：像仍完整，亮度变暗',
        diagram: svg(`${BG}
          <line x1="40" y1="120" x2="600" y2="120" class="lc-axis" stroke-width="2"/>
          <path d="M300,50 Q326,120 300,190 Q274,120 300,50 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <rect x="286" y="46" width="28" height="66" rx="4" class="lc-amber" opacity="0.85"/>
          <text x="300" y="36" text-anchor="middle" font-size="11" class="lc-amber">遮住上半部分</text>
          <line x1="140" y1="120" x2="140" y2="88" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="140" y="78" text-anchor="middle" font-size="11" class="lc-green">物体</text>
          <line x1="140" y1="88" x2="300" y2="88" class="lc-muted" stroke-dasharray="4 3"/>
          <line x1="140" y1="88" x2="300" y2="120" class="lc-purple-s"/>
          <line x1="300" y1="120" x2="470" y2="120" class="lc-muted" stroke-dasharray="4 3"/>
          <line x1="140" y1="88" x2="284" y2="155" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="316" y1="155" x2="470" y2="155" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="140" y1="88" x2="300" y2="102" class="lc-green-s"/>
          <line x1="300" y1="102" x2="470" y2="155" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="470" y1="40" x2="470" y2="195" class="lc-panel" stroke="#94a3b8" stroke-width="3"/>
          <line x1="470" y1="120" x2="470" y2="155" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="480" y="112" font-size="11" class="lc-green">完整的像（变暗）</text>
          <text x="330" y="216" text-anchor="middle" font-size="12" class="lc-text">仍有光通过下半部分会聚成像，像完整但亮度变暗</text>`)
      }
    }
  ],
  'p8-eyes-glasses': [
    {
      key: 'p8-eyes-glasses-t1',
      label: '例 1 · 眼睛的成像',
      panel: {
        title: '例 1（眼睛的结构与成像）',
        quizTitle: '关于人眼的结构和成像，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '角膜和晶状体的共同作用相当于凹透镜' },
          { key: 'B', text: '视网膜相当于光屏，上面成倒立、缩小的实像' },
          { key: 'C', text: '看近处物体时，晶状体变薄，折光能力减弱' },
          { key: 'D', text: '视网膜上成的是正立、放大的虚像' }
        ],
        answer: 'B',
        wrongTip: '角膜和晶状体相当于凸透镜，视网膜相当于光屏，成倒立缩小的实像；看近处时晶状体变厚。',
        rightTip: 'B 正确；A 应为凸透镜，C 看近处晶状体变厚，D 应为倒立缩小实像。',
        answerText: 'B',
        analysis: '角膜和晶状体的共同作用相当于凸透镜，对光有会聚作用，A 错误；视网膜相当于光屏，外界物体射来的光在视网膜上成倒立、缩小的实像，B 正确、D 错误；看近处物体时，睫状肌收缩，晶状体变厚，折光能力增强，焦距变小，C 错误。故选 B。',
        steps: [
          '①角膜和晶状体共同作用相当于凸透镜，A 错误。',
          '②视网膜相当于光屏，成倒立、缩小的实像，B 正确、D 错误。',
          '③看近处时晶状体变厚，折光能力增强，C 错误。',
          '④答案：B。'
        ],
        method: '眼睛成像与照相机类比：晶状体＋角膜相当于凸透镜（镜头），瞳孔相当于光圈，视网膜相当于光屏（胶片），成倒立、缩小实像。晶状体靠睫状肌调节厚薄：看近处变厚，看远处变薄。',
        diagramLabel: '人眼成像：角膜和晶状体相当于凸透镜，视网膜相当于光屏',
        diagram: svg(`${BG}
          <ellipse cx="330" cy="115" rx="128" ry="72" class="lc-panel" stroke="#60a5fa" stroke-width="2"/>
          <path d="M420,62 Q470,115 420,168" fill="none" class="lc-red-s" stroke-width="4"/>
          <ellipse cx="268" cy="115" rx="13" ry="34" class="lc-blue" opacity="0.75"/>
          <path d="M225,84 Q240,115 225,146" fill="none" class="lc-blue-s" stroke-width="3"/>
          <line x1="70" y1="88" x2="268" y2="88" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="268" y1="88" x2="428" y2="115" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="70" y1="142" x2="268" y2="142" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="268" y1="142" x2="428" y2="115" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="232" y="196" text-anchor="middle" font-size="11" class="lc-blue">角膜、晶状体（凸透镜）</text>
          <text x="330" y="32" text-anchor="middle" font-size="12" class="lc-text">光在视网膜上成倒立、缩小的实像</text>
          <text x="452" y="74" font-size="11" class="lc-red">视网膜（光屏）</text>
          <line x1="440" y1="115" x2="440" y2="142" class="lc-red-s" stroke-width="2"/>
          <text x="500" y="160" font-size="11" class="lc-muted">倒立缩小实像</text>`)
      }
    },
    {
      key: 'p8-eyes-glasses-t2',
      label: '例 2 · 近视与远视',
      panel: {
        title: '例 2（近视眼与远视眼）',
        quizTitle: '关于近视眼和远视眼，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '近视眼的像成在视网膜前，应佩戴凹透镜矫正' },
          { key: 'B', text: '远视眼的像成在视网膜后，应佩戴凸透镜矫正' },
          { key: 'C', text: '近视眼可能是晶状体太薄、折光能力太弱造成的' },
          { key: 'D', text: '远视眼可能是眼球前后径过短造成的' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '近视眼折光能力太强或眼球太长，像在视网膜前，用凹透镜；远视眼折光能力太弱或眼球太短，像在视网膜后，用凸透镜。',
        rightTip: 'A、B、D 正确；C 把近视成因说反了，应为晶状体太厚、折光能力太强。',
        answerText: 'ABD',
        analysis: '近视眼的晶状体太厚（折光能力过强）或眼球前后径过长，远处物体的像成在视网膜前，应佩戴具有发散作用的凹透镜矫正，A 正确；远视眼的晶状体太薄（折光能力过弱）或眼球前后径过短，近处物体的像成在视网膜后，应佩戴具有会聚作用的凸透镜矫正，B、D 正确；C 把近视眼的成因说反了，错误。故选 ABD。',
        steps: [
          '①近视：像在视网膜前，成因是折光太强或眼球过长，用凹透镜，A 正确。',
          '②远视：像在视网膜后，成因是折光太弱或眼球过短，用凸透镜，B、D 正确。',
          '③C 说“晶状体太薄、折光太弱”是远视成因，错误。',
          '④答案：ABD。'
        ],
        method: '视力矫正口诀：近前凹，远后凸。近视眼像在视网膜前，凹透镜先发散使像后移；远视眼像在视网膜后，凸透镜先会聚使像前移。',
        formula: '近视：像在视网膜前 + 凹透镜；远视：像在视网膜后 + 凸透镜',
        diagramLabel: '近视眼用凹透镜矫正，远视眼用凸透镜矫正',
        diagram: svg(`${BG}
          <text x="160" y="30" text-anchor="middle" font-size="12" class="lc-text">近视眼：佩戴凹透镜</text>
          <circle cx="170" cy="120" r="52" class="lc-panel" stroke="#60a5fa" stroke-width="2"/>
          <path d="M205,84 Q228,120 205,156" fill="none" class="lc-red-s" stroke-width="3"/>
          <path d="M52,94 Q60,120 52,146" fill="none" class="lc-red-s" stroke-width="2"/>
          <line x1="52" y1="94" x2="52" y2="146" class="lc-red-s" stroke-width="2"/>
          <path d="M40,120 L52,120" class="lc-red-s" stroke-width="2"/>
          <line x1="20" y1="100" x2="52" y2="100" class="lc-green-s"/>
          <line x1="52" y1="100" x2="120" y2="100" class="lc-green-s"/>
          <line x1="120" y1="100" x2="188" y2="120" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="20" y1="140" x2="52" y2="140" class="lc-green-s"/>
          <line x1="52" y1="140" x2="120" y2="140" class="lc-green-s"/>
          <line x1="120" y1="140" x2="188" y2="120" class="lc-green-s"/>
          <line x1="170" y1="120" x2="188" y2="120" class="lc-red-s" stroke-width="3"/>
          <text x="160" y="194" text-anchor="middle" font-size="11" class="lc-red">像成在视网膜前，凹透镜发散</text>
          <text x="160" y="212" text-anchor="middle" font-size="11" class="lc-muted">凹透镜 → 像后移到视网膜上</text>
          <text x="480" y="30" text-anchor="middle" font-size="12" class="lc-text">远视眼：佩戴凸透镜</text>
          <circle cx="480" cy="120" r="52" class="lc-panel" stroke="#60a5fa" stroke-width="2"/>
          <path d="M515,84 Q538,120 515,156" fill="none" class="lc-red-s" stroke-width="3"/>
          <path d="M362,82 Q378,120 362,158 Q346,120 362,82 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.5"/>
          <line x1="330" y1="100" x2="362" y2="100" class="lc-green-s"/>
          <line x1="362" y1="100" x2="430" y2="100" class="lc-green-s"/>
          <line x1="430" y1="100" x2="498" y2="120" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="330" y1="140" x2="362" y2="140" class="lc-green-s"/>
          <line x1="362" y1="140" x2="430" y2="140" class="lc-green-s"/>
          <line x1="430" y1="140" x2="498" y2="120" class="lc-green-s"/>
          <line x1="515" y1="120" x2="548" y2="120" class="lc-red-s" stroke-width="3" stroke-dasharray="4 3"/>
          <text x="480" y="194" text-anchor="middle" font-size="11" class="lc-red">像成在视网膜后，凸透镜会聚</text>
          <text x="480" y="212" text-anchor="middle" font-size="11" class="lc-muted">凸透镜 → 像前移到视网膜上</text>`)
      }
    },
    {
      key: 'p8-eyes-glasses-t3',
      label: '例 3 · 眼镜度数计算',
      panel: {
        title: '例 3（眼镜度数的计算）',
        quizTitle: '某远视镜片的焦距为 0.4 m，则该镜片及其度数是（　　）',
        options: [
          { key: 'A', text: '凸透镜，250 度' },
          { key: 'B', text: '凹透镜，-250 度' },
          { key: 'C', text: '凸透镜，40 度' },
          { key: 'D', text: '凹透镜，400 度' }
        ],
        answer: 'A',
        wrongTip: '远视镜片是凸透镜，度数为正；度数 = 100/f，f 的单位必须是米，100/0.4 = 250。',
        rightTip: '远视镜片是凸透镜，度数 = 100/0.4 = 250 度，选 A。',
        answerText: 'A（凸透镜，250 度）',
        analysis: '远视眼需要佩戴凸透镜矫正，凸透镜（远视镜片）的度数为正。由度数 = 100/f（f 的单位为 m）得，度数 = 100/0.4 = 250 度，所以该镜片是凸透镜，度数为 +250 度，A 正确。B 把镜片类型和度数符号都弄错；C 误把焦距 0.4 m 当作 40 度；D 误用凹透镜且数值计算错误。故选 A。',
        steps: [
          '①远视镜片是凸透镜，度数为正，排除 B、D。',
          '②统一单位：焦距 f = 0.4 m。',
          '③由度数 = 100/f 得 100/0.4 = 250 度。',
          '④结论：凸透镜，250 度，选 A。'
        ],
        method: '眼镜度数计算：先判断透镜类型（远视—凸透镜—正度数，近视—凹透镜—负度数），再把焦距化成米，用度数 = 100/f 计算。已知度数求焦距用 f = 100/|度数|（m）。',
        formula: '度数 = 100/f（f 单位为 m）；凸透镜度数为正，凹透镜度数为负',
        diagramLabel: '远视镜片为凸透镜，焦距 0.4 m，度数 250 度',
        diagram: svg(`${BG}
          <path d="M140,60 Q180,115 140,170 Q100,115 140,60 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <text x="140" y="196" text-anchor="middle" font-size="12" class="lc-blue">凸透镜（远视镜片）</text>
          <text x="140" y="214" text-anchor="middle" font-size="11" class="lc-green">度数为正</text>
          <rect x="230" y="48" width="370" height="134" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="415" y="82" text-anchor="middle" font-size="15" class="lc-amber">度数 = 100 / f（f 单位为 m）</text>
          <text x="415" y="116" text-anchor="middle" font-size="14" class="lc-text">远视镜片：f = 0.4 m，凸透镜</text>
          <text x="415" y="150" text-anchor="middle" font-size="15" class="lc-green">度数 = 100 / 0.4 = +250 度</text>
          <text x="415" y="176" text-anchor="middle" font-size="11" class="lc-muted">凹透镜（近视镜片）度数为负，如 -200 度</text>`)
      }
    }
  ],
  'p8-microscope': [
    {
      key: 'p8-microscope-t1',
      label: '例 1 · 显微镜成像',
      panel: {
        title: '例 1（显微镜的成像原理）',
        quizTitle: '关于显微镜的成像原理，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '物镜成正立、放大的虚像，目镜成倒立、放大的实像' },
          { key: 'B', text: '物镜成倒立、放大的实像，目镜成正立、放大的虚像' },
          { key: 'C', text: '物镜和目镜都成倒立、缩小的实像' },
          { key: 'D', text: '显微镜最终成的是正立、放大的实像' }
        ],
        answer: 'B',
        wrongTip: '显微镜物镜成倒立放大实像，目镜相当于放大镜成正立放大虚像，最终看到倒立放大的虚像。',
        rightTip: '物镜成倒立放大实像，目镜成正立放大虚像，选 B。',
        answerText: 'B（物镜成倒立放大实像，目镜成正立放大虚像）',
        analysis: '显微镜的物镜焦距较短，被观察物体放在物镜的一倍焦距与二倍焦距之间，成倒立、放大的实像，A 错误、B 正确；目镜相当于放大镜，把这个实像放大成正立、放大的虚像，不是实像，C 错误；显微镜最终看到的是倒立、放大的虚像，D 错误。故选 B。',
        steps: [
          '①物镜：f物 < u < 2f物，成倒立、放大的实像。',
          '②目镜：物镜所成的实像落在目镜一倍焦距以内，相当于放大镜。',
          '③目镜成正立、放大的虚像。',
          '④最终看到倒立、放大的虚像，选 B。'
        ],
        method: '显微镜分两步成像：先由物镜成倒立放大实像（投影仪原理），再由目镜成放大虚像（放大镜原理）。最终像是倒立放大的虚像，放大倍数 = 目镜倍数 × 物镜倍数。',
        formula: '显微镜：物镜成倒立放大实像，目镜成正立放大虚像，最终倒立放大虚像',
        diagramLabel: '显微镜成像：物镜成倒立放大实像，目镜成放大虚像',
        diagram: svg(`${BG}
          <line x1="30" y1="115" x2="610" y2="115" class="lc-axis" stroke-width="2"/>
          <line x1="120" y1="115" x2="120" y2="100" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="120" y="88" text-anchor="middle" font-size="10" class="lc-green">物体</text>
          <path d="M230,56 Q250,115 230,174 Q210,115 230,56 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <text x="230" y="196" text-anchor="middle" font-size="11" class="lc-blue">物镜（凸透镜）</text>
          <line x1="330" y1="115" x2="330" y2="180" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3"/>
          <text x="330" y="204" text-anchor="middle" font-size="10" class="lc-red">倒立放大实像</text>
          <path d="M430,56 Q450,115 430,174 Q410,115 430,56 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <text x="430" y="196" text-anchor="middle" font-size="11" class="lc-blue">目镜（放大镜）</text>
          <line x1="60" y1="115" x2="60" y2="205" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)" stroke-width="3" stroke-dasharray="5 4"/>
          <text x="60" y="40" text-anchor="middle" font-size="10" class="lc-purple">最终：倒立放大虚像</text>
          <line x1="120" y1="100" x2="230" y2="100" class="lc-amber-s"/>
          <line x1="230" y1="100" x2="300" y2="100" class="lc-amber-s"/>
          <line x1="300" y1="100" x2="330" y2="180" class="lc-amber-s"/>
          <line x1="330" y1="180" x2="430" y2="100" class="lc-amber-s"/>
          <line x1="430" y1="100" x2="520" y2="60" class="lc-amber-s"/>
          <line x1="520" y1="60" x2="60" y2="205" class="lc-muted" stroke-dasharray="5 4"/>
          <text x="520" y="44" text-anchor="middle" font-size="10" class="lc-muted">u′ &lt; f目</text>`)
      }
    },
    {
      key: 'p8-microscope-t2',
      label: '例 2 · 显微镜与望远镜',
      panel: {
        title: '例 2（显微镜与望远镜对比）',
        quizTitle: '关于显微镜和望远镜，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '显微镜的目镜和物镜都是凸透镜' },
          { key: 'B', text: '显微镜的放大倍数等于目镜放大倍数与物镜放大倍数之和' },
          { key: 'C', text: '望远镜的物镜成倒立、缩小的实像，目镜起放大镜的作用' },
          { key: 'D', text: '望远镜的物镜口径越大，进入的光越多，像越亮' }
        ],
        answer: 'ACD',
        multiple: true,
        wrongTip: '显微镜放大倍数是目镜倍数与物镜倍数的乘积，不是和；望远镜物镜成倒立缩小实像。',
        rightTip: 'A、C、D 正确；B 应为乘积而不是和。',
        answerText: 'ACD',
        analysis: '显微镜的目镜和物镜都是凸透镜，A 正确；显微镜的放大倍数等于目镜放大倍数与物镜放大倍数的乘积，不是两者之和，B 错误；望远镜的物镜使远处物体成倒立、缩小的实像，实像落在目镜一倍焦距以内，目镜起放大镜的作用，C 正确；望远镜物镜口径越大，进入的光越多，像越亮、越清晰，D 正确。故选 ACD。',
        steps: [
          '①显微镜目镜、物镜都是凸透镜，A 正确。',
          '②显微镜放大倍数是目镜倍数 × 物镜倍数，B 错误。',
          '③望远镜物镜成倒立缩小实像，目镜起放大镜作用，C 正确。',
          '④物镜口径越大，进光越多像越亮，D 正确；答案 ACD。'
        ],
        method: '列表对比法：显微镜物镜—倒立放大实像，目镜—正立放大虚像，最终倒立放大虚像；望远镜物镜—倒立缩小实像，目镜—放大镜，最终倒立缩小虚像，作用是增大视角，口径越大像越亮。',
        formula: '显微镜放大倍数 = 目镜倍数 × 物镜倍数',
        diagramLabel: '显微镜与望远镜的物镜、目镜成像对比',
        diagram: svg(`${BG}
          <rect x="34" y="40" width="270" height="156" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="169" y="68" text-anchor="middle" font-size="14" class="lc-blue">显微镜</text>
          <text x="54" y="96" font-size="12" class="lc-text">物镜：倒立、放大的实像</text>
          <text x="54" y="122" font-size="12" class="lc-text">目镜：正立、放大的虚像</text>
          <text x="54" y="148" font-size="12" class="lc-green">最终：倒立、放大的虚像</text>
          <text x="54" y="174" font-size="12" class="lc-green">放大倍数 = 目镜 × 物镜</text>
          <rect x="336" y="40" width="270" height="156" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="471" y="68" text-anchor="middle" font-size="14" class="lc-amber">望远镜</text>
          <text x="356" y="96" font-size="12" class="lc-text">物镜：倒立、缩小的实像</text>
          <text x="356" y="122" font-size="12" class="lc-text">目镜：起放大镜的作用</text>
          <text x="356" y="148" font-size="12" class="lc-green">最终：倒立、缩小的虚像</text>
          <text x="356" y="174" font-size="12" class="lc-green">作用：增大视角，口径大像更亮</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-muted">物镜、目镜都是凸透镜</text>`)
      }
    },
    {
      key: 'p8-microscope-t3',
      label: '例 3 · 显微镜放大倍数',
      panel: {
        title: '例 3（显微镜放大倍数）',
        quizTitle: '一台显微镜的目镜为 10×，物镜为 40×，则这台显微镜的放大倍数为（　　）',
        options: [
          { key: 'A', text: '50 倍' },
          { key: 'B', text: '400 倍' },
          { key: 'C', text: '4 倍' },
          { key: 'D', text: '4000 倍' }
        ],
        answer: 'B',
        wrongTip: '显微镜放大倍数等于目镜放大倍数与物镜放大倍数的乘积，不是相加，也不是相除。',
        rightTip: '10×40 = 400，放大倍数为 400 倍，选 B。',
        answerText: 'B（400 倍）',
        analysis: '显微镜的放大倍数等于目镜放大倍数与物镜放大倍数的乘积，即 10×40 = 400 倍，B 正确。A 把两个倍数相加得到 50，错误；C 把两个倍数相除，错误；D 多乘了一个 10，错误。故选 B。',
        steps: [
          '①明确公式：显微镜放大倍数 = 目镜放大倍数 × 物镜放大倍数。',
          '②代入数据：目镜 10×，物镜 40×。',
          '③计算：10×40 = 400 倍。',
          '④对照选项，选 B。'
        ],
        method: '显微镜放大倍数是连乘关系：放大倍数 = 目镜倍数 × 物镜倍数。换成高倍物镜后，放大倍数变大，视野变暗，看到的细胞数目变少、细胞变大。',
        formula: '显微镜放大倍数 = 目镜放大倍数 × 物镜放大倍数',
        diagramLabel: '显微镜放大倍数：目镜 10× 乘物镜 40× 等于 400×',
        diagram: svg(`${BG}
          <rect x="70" y="66" width="140" height="88" rx="12" class="lc-blue" opacity="0.85"/>
          <text x="140" y="104" text-anchor="middle" font-size="14" fill="#0b1220">目镜</text>
          <text x="140" y="132" text-anchor="middle" font-size="18" fill="#0b1220">10×</text>
          <text x="250" y="122" text-anchor="middle" font-size="28" class="lc-amber">×</text>
          <rect x="290" y="66" width="140" height="88" rx="12" class="lc-green" opacity="0.85"/>
          <text x="360" y="104" text-anchor="middle" font-size="14" fill="#0b1220">物镜</text>
          <text x="360" y="132" text-anchor="middle" font-size="18" fill="#0b1220">40×</text>
          <text x="470" y="122" text-anchor="middle" font-size="28" class="lc-amber">=</text>
          <rect x="500" y="66" width="110" height="88" rx="12" class="lc-amber" opacity="0.9"/>
          <text x="555" y="104" text-anchor="middle" font-size="14" fill="#0b1220">放大倍数</text>
          <text x="555" y="134" text-anchor="middle" font-size="20" fill="#0b1220">400×</text>
          <text x="320" y="196" text-anchor="middle" font-size="13" class="lc-green">10 × 40 = 400（倍），是乘积不是和</text>`)
      }
    }
  ],
  'p8-lens-topic': [
    {
      key: 'p8-lens-topic-t1',
      label: '例 1 · 成像规律与焦距判断',
      panel: {
        title: '例 1（成像规律与 u-f 关系判断）',
        quizTitle: '凸透镜的焦距为 10 cm，蜡烛放在距透镜 25 cm 处，移动光屏得到清晰的像。此时像的性质和像距范围是（　　）',
        options: [
          { key: 'A', text: '倒立、缩小的实像，10 cm < v < 20 cm' },
          { key: 'B', text: '倒立、放大的实像，v > 20 cm' },
          { key: 'C', text: '倒立、等大的实像，v = 20 cm' },
          { key: 'D', text: '正立、放大的虚像，像与物同侧' }
        ],
        answer: 'A',
        wrongTip: '先把 u 与 f、2f 比较：u = 25 cm > 2f = 20 cm，成倒立缩小实像，像距 f < v < 2f。',
        rightTip: 'u = 25 cm > 2f，成倒立缩小实像，10 cm < v < 20 cm，选 A。',
        answerText: 'A（倒立、缩小的实像，10 cm < v < 20 cm）',
        analysis: 'f = 10 cm，2f = 20 cm。物距 u = 25 cm > 2f，成倒立、缩小的实像，像距满足 f < v < 2f，即 10 cm < v < 20 cm，A 正确。倒立放大实像对应 f < u < 2f，B 错误；倒立等大实像对应 u = 2f，C 错误；虚像对应 u < f，D 错误。',
        steps: [
          '①由 f = 10 cm 得 2f = 20 cm。',
          '②比较物距：u = 25 cm > 2f = 20 cm。',
          '③由规律：成倒立、缩小的实像，像距 10 cm < v < 20 cm。',
          '④对应照相机原理，选 A。'
        ],
        method: 'u-f 关系判断法：算 f、2f → 比较 u 所在区间 → 得成像性质和像距范围。u > 2f：倒立缩小实像，f < v < 2f；f < u < 2f：倒立放大实像，v > 2f。',
        formula: 'u > 2f → 倒立、缩小、实像，f < v < 2f',
        diagramLabel: 'u = 25 cm 大于 2f = 20 cm，成倒立缩小实像，像距在 10～20 cm',
        diagram: svg(`${BG}
          <line x1="40" y1="115" x2="600" y2="115" class="lc-axis" stroke-width="2"/>
          <line x1="190" y1="115" x2="190" y2="85" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="190" y="74" text-anchor="middle" font-size="11" class="lc-green">蜡烛</text>
          <path d="M340,50 Q364,115 340,180 Q316,115 340,50 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <circle cx="280" cy="115" r="4" class="lc-amber"/>
          <circle cx="220" cy="115" r="4" class="lc-amber"/>
          <circle cx="400" cy="115" r="4" class="lc-amber"/>
          <circle cx="460" cy="115" r="4" class="lc-amber"/>
          <text x="280" y="136" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="220" y="136" text-anchor="middle" font-size="11" class="lc-amber">2F</text>
          <text x="400" y="136" text-anchor="middle" font-size="11" class="lc-amber">F</text>
          <text x="460" y="136" text-anchor="middle" font-size="11" class="lc-amber">2F</text>
          <line x1="190" y1="85" x2="340" y2="85" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="340" y1="85" x2="440" y2="135" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="190" y1="85" x2="340" y2="115" class="lc-purple-s"/>
          <line x1="340" y1="115" x2="440" y2="135" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <line x1="440" y1="44" x2="440" y2="188" class="lc-panel" stroke="#94a3b8" stroke-width="3"/>
          <line x1="440" y1="115" x2="440" y2="135" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3"/>
          <text x="500" y="70" font-size="11" class="lc-red">倒立缩小实像</text>
          <text x="500" y="92" font-size="11" class="lc-green">10 cm &lt; v &lt; 20 cm</text>
          <line x1="190" y1="202" x2="340" y2="202" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="265" y="222" text-anchor="middle" font-size="11" class="lc-green">u = 25 cm &gt; 2f</text>`)
      }
    },
    {
      key: 'p8-lens-topic-t2',
      label: '例 2 · 物近像远像变大',
      panel: {
        title: '例 2（物近像远像变大动态分析）',
        quizTitle: '凸透镜的焦距为 10 cm，蜡烛从距透镜 30 cm 处逐渐向透镜移动到距透镜 15 cm 处，每次移动后都调节光屏得到清晰的像。下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '蜡烛在 30 cm 处时，光屏上成倒立、缩小的实像' },
          { key: 'B', text: '移动过程中，光屏上的像逐渐变大' },
          { key: 'C', text: '移动过程中，光屏应逐渐远离透镜' },
          { key: 'D', text: '蜡烛移到 15 cm 处时，光屏上成倒立、缩小的实像' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '成实像时“物近像远像变大”：物距减小，像距增大，像变大；u = 15 cm 在 f 与 2f 之间，成倒立放大实像。',
        rightTip: 'A、B、C 正确；15 cm 处成倒立放大实像，D 错误。',
        answerText: 'ABC',
        analysis: 'f = 10 cm，2f = 20 cm。u = 30 cm > 2f 时成倒立、缩小的实像，A 正确；蜡烛从 30 cm 移到 15 cm 过程中，物距始终大于焦距，成实像且物距不断减小，根据“物近像远像变大”，像逐渐变大，像距逐渐增大，光屏应逐渐远离透镜，B、C 正确；u = 15 cm 满足 f < u < 2f，成倒立、放大的实像，D 错误。故选 ABC。',
        steps: [
          '①u = 30 cm > 2f = 20 cm，成倒立缩小实像，A 正确。',
          '②成实像时物近像远像变大，物距减小 → 像变大，B 正确。',
          '③像距增大，光屏应逐渐远离透镜，C 正确。',
          '④u = 15 cm 在 f 与 2f 之间，成倒立放大实像，D 错误；答案 ABC。'
        ],
        method: '动态分析口诀：成实像时“物近像远像变大，物远像近像变小”；成虚像时“物近像近像变小”。同时注意：成实像时物体和像移动方向相同，光屏的调节方向与像的移动方向一致。',
        formula: '成实像：u 减小 → v 增大 → 像变大；成虚像：u 减小 → v 减小 → 像变小',
        diagramLabel: '物近像远像变大：物距减小，像距增大，像变大',
        diagram: svg(`${BG}
          <line x1="40" y1="120" x2="600" y2="120" class="lc-axis" stroke-width="2"/>
          <path d="M300,48 Q326,120 300,192 Q274,120 300,48 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <line x1="110" y1="120" x2="110" y2="88" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="2"/>
          <line x1="190" y1="120" x2="190" y2="95" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="2"/>
          <line x1="110" y1="60" x2="190" y2="60" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <text x="150" y="46" text-anchor="middle" font-size="12" class="lc-amber">物近（u 减小）</text>
          <line x1="380" y1="120" x2="380" y2="148" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="2"/>
          <line x1="510" y1="120" x2="510" y2="175" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3"/>
          <line x1="400" y1="60" x2="530" y2="60" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="465" y="46" text-anchor="middle" font-size="12" class="lc-green">像远（v 增大）</text>
          <text x="320" y="216" text-anchor="middle" font-size="13" class="lc-text">成实像时：物近 → 像远 → 像变大</text>`)
      }
    },
    {
      key: 'p8-lens-topic-t3',
      label: '例 3 · 像偏上的调节',
      panel: {
        title: '例 3（像不在光屏中央的调节）',
        quizTitle: '在探究凸透镜成像规律时，光屏上的像偏上，为使像成在光屏中央，下列操作可行的是（　　）',
        options: [
          { key: 'A', text: '将光屏向下移动' },
          { key: 'B', text: '将蜡烛向上移动' },
          { key: 'C', text: '将凸透镜向上移动' },
          { key: 'D', text: '将蜡烛向下移动' }
        ],
        answer: 'B',
        wrongTip: '像偏上说明像的位置偏高：可以把光屏向上移、蜡烛向上移或凸透镜向下移，注意不要记反方向。',
        rightTip: '蜡烛向上移可使像向下回到光屏中央，选 B（光屏上移、透镜下移也可行）。',
        answerText: 'B（将蜡烛向上移动）',
        analysis: '光屏上的像偏上，说明像的位置偏高。将光屏向上移动，光屏中心升到像的位置，像可成在光屏中央；将蜡烛向上移动，烛焰相对凸透镜上移，经光心传播方向不变，光屏上的像向下移回中央；将凸透镜向下移动，也能使像下移，B 正确。将光屏向下移、凸透镜向上移、蜡烛向下移都会使像相对光屏更偏上，A、C、D 错误。',
        steps: [
          '①像偏上 → 需要让光屏中心上移或让像下移。',
          '②光屏向上移、蜡烛向上移、凸透镜向下移均可。',
          '③对照选项：B 正确；A、C、D 方向均反。',
          '④答案：B（对应填空：光屏向上、蜡烛向上）。'
        ],
        method: '像偏高或偏低的调节：先判断像相对光屏中心的位置，再通过“移动光屏去接像”或“移动蜡烛、透镜让像移动”来调整。过光心的光线方向不变，烛焰上移则像下移，烛焰下移则像上移。',
        diagramLabel: '光屏上的像偏上：光屏上移或蜡烛上移可使像回到光屏中央',
        diagram: svg(`${BG}
          <line x1="40" y1="115" x2="600" y2="115" class="lc-axis" stroke-width="2"/>
          <line x1="150" y1="115" x2="150" y2="128" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="3"/>
          <text x="150" y="150" text-anchor="middle" font-size="11" class="lc-green">蜡烛偏短</text>
          <path d="M320,50 Q344,115 320,180 Q296,115 320,50 Z" class="lc-blue" stroke="#60a5fa" stroke-width="2" opacity="0.45"/>
          <line x1="150" y1="128" x2="320" y2="115" class="lc-purple-s"/>
          <line x1="320" y1="115" x2="500" y2="70" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <line x1="150" y1="128" x2="300" y2="70" class="lc-amber-s"/>
          <line x1="340" y1="78" x2="500" y2="70" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <rect x="490" y="38" width="18" height="160" rx="4" class="lc-panel" stroke="#94a3b8" stroke-width="2"/>
          <line x1="480" y1="70" x2="542" y2="70" class="lc-red-s lc-arrow" marker-end="url(#p8-red)" stroke-width="3"/>
          <text x="512" y="60" text-anchor="middle" font-size="11" class="lc-red">像偏上</text>
          <line x1="512" y1="190" x2="512" y2="128" class="lc-green-s lc-arrow" marker-end="url(#p8-green)" stroke-width="2"/>
          <text x="512" y="210" text-anchor="middle" font-size="11" class="lc-green">光屏上移</text>
          <line x1="120" y1="128" x2="120" y2="80" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)" stroke-width="2"/>
          <text x="100" y="70" text-anchor="middle" font-size="11" class="lc-amber">蜡烛上移</text>`)
      }
    },
    {
      key: 'p8-lens-topic-t4',
      label: '例 4 · 近视镜片度数',
      panel: {
        title: '例 4（近视镜片的类型与度数）',
        quizTitle: '某同学佩戴的近视镜片焦距为 0.25 m，关于该镜片，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '凸透镜，度数为 +400 度' },
          { key: 'B', text: '凹透镜，度数为 -400 度' },
          { key: 'C', text: '凹透镜，度数为 -250 度' },
          { key: 'D', text: '凸透镜，度数为 +250 度' }
        ],
        answer: 'B',
        wrongTip: '近视镜片是凹透镜，度数为负；度数大小 = 100/f（f 单位为 m），100/0.25 = 400，不要写成 25 或 250。',
        rightTip: '凹透镜，度数 = -100/0.25 = -400 度，选 B。',
        answerText: 'B（凹透镜，度数为 -400 度）',
        analysis: '近视眼需要佩戴凹透镜矫正，凹透镜（近视镜片）的度数为负。由度数 = 100/f（f 单位为 m，取焦距大小）得度数大小 = 100/0.25 = 400 度，所以该镜片度数为 -400 度，B 正确。A 把镜片类型和符号都弄错；C 误把 0.25 m 当作 25 来计算；D 误用凸透镜且数值错误。故选 B。',
        steps: [
          '①近视镜片是凹透镜，度数为负，排除 A、D。',
          '②焦距 f = 0.25 m，代入度数 = 100/f。',
          '③计算：100/0.25 = 400，故度数为 -400 度。',
          '④对照选项，选 B。'
        ],
        method: '眼镜问题三定：一定透镜类型（近前凹、远后凸）；二定符号（远视凸透镜为正，近视凹透镜为负）；三算数值（度数 = 100/f，f 用米）。度数越大，焦距越短，折光本领越强。',
        formula: '度数 = ±100/f（f 单位为 m）；近视取负，远视取正',
        diagramLabel: '近视镜片为凹透镜，焦距 0.25 m，度数 -400 度',
        diagram: svg(`${BG}
          <path d="M120,60 Q136,115 120,170 Q104,115 120,60 Z" fill="none" class="lc-red-s" stroke-width="2"/>
          <line x1="120" y1="60" x2="120" y2="170" class="lc-red-s" stroke-width="2"/>
          <text x="120" y="196" text-anchor="middle" font-size="12" class="lc-red">凹透镜（近视镜片）</text>
          <text x="120" y="214" text-anchor="middle" font-size="11" class="lc-muted">对光有发散作用</text>
          <rect x="230" y="48" width="370" height="134" rx="12" class="lc-panel" stroke-width="2"/>
          <text x="415" y="82" text-anchor="middle" font-size="15" class="lc-amber">度数 = -100 / f（f 单位为 m）</text>
          <text x="415" y="116" text-anchor="middle" font-size="14" class="lc-text">近视镜片：f = 0.25 m，凹透镜</text>
          <text x="415" y="150" text-anchor="middle" font-size="15" class="lc-green">度数 = -100 / 0.25 = -400 度</text>
          <text x="415" y="176" text-anchor="middle" font-size="11" class="lc-muted">凹透镜使光先发散，像后移到视网膜上</text>`)
      }
    }
  ]
}
