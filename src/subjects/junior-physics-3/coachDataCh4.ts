import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh4: Record<string, CoachTab[]> = {
  'p8-light-straight': [
    {
      key: 'p8-light-straight-t1',
      label: '例 1 · 光的直线传播现象',
      panel: {
        title: '例 1（光的直线传播现象辨析）',
        quizTitle: '下列光现象中，由光的直线传播形成的是（　　）',
        options: [
          { key: 'A', text: '平静水面中的倒影' },
          { key: 'B', text: '阳光下手影' },
          { key: 'C', text: '插入水中的筷子变弯' },
          { key: 'D', text: '雨后彩虹' }
        ],
        answer: 'B',
        wrongTip: '先判断现象是光的直线传播、反射、折射还是色散；倒影和彩虹都容易与直线传播混淆。',
        rightTip: '手影是光沿直线传播时被不透明的手挡住形成的影子，选 B。',
        answerText: 'B（阳光下手影）',
        analysis: '平静水面中的倒影属于平面镜成像，是光的反射现象，A 错误；阳光下手影是光在同种均匀介质中沿直线传播，被手挡住后在手后方形成的阴影，B 正确；插入水中的筷子看起来变弯，是光从水中斜射入空气发生折射，C 错误；雨后彩虹是太阳光经小水滴色散形成的，属于折射现象，D 错误。',
        steps: [
          '①明确光的直线传播现象：影子、小孔成像、日食月食、激光准直。',
          '②倒影是平面镜成像，属于光的反射，排除 A。',
          '③筷子变弯、彩虹都与光的折射有关，排除 C、D。',
          '④手影由光的直线传播形成，选 B。'
        ],
        method: '光现象辨析三看法：看现象中光是否改变传播方向——同种均匀介质中沿直线传播（影子、小孔成像、日食月食）；在界面处返回原介质是反射（倒影、平面镜成像）；进入另一介质发生偏折是折射（筷子弯折、池水变浅、色散、彩虹）。',
        diagramLabel: '光沿直线传播：手挡住太阳光形成手影',
        diagram: svg(`${BG}
          <circle cx="90" cy="62" r="26" class="lc-amber"/>
          <text x="90" y="108" text-anchor="middle" font-size="12" class="lc-amber">太阳</text>
          <line x1="112" y1="52" x2="380" y2="128" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="112" y1="72" x2="380" y2="152" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="112" y1="90" x2="380" y2="176" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <rect x="250" y="118" width="18" height="52" rx="6" class="lc-blue"/>
          <text x="259" y="192" text-anchor="middle" font-size="12" class="lc-blue">手</text>
          <rect x="390" y="140" width="180" height="34" rx="8" class="lc-panel" stroke-width="2"/>
          <text x="480" y="162" text-anchor="middle" font-size="12" class="lc-muted">地面上的手影</text>
          <line x1="380" y1="118" x2="560" y2="118" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="470" y="106" text-anchor="middle" font-size="12" class="lc-green">光沿直线传播</text>
          <text x="320" y="220" text-anchor="middle" font-size="13" class="lc-text">光在同种均匀介质中沿直线传播 → 影子</text>`)
      }
    },
    {
      key: 'p8-light-straight-t2',
      label: '例 2 · 小孔成像',
      panel: {
        title: '例 2（小孔成像的特点）',
        quizTitle: '关于小孔成像，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '小孔成像的原理是光的直线传播' },
          { key: 'B', text: '小孔成的像是倒立的实像' },
          { key: 'C', text: '小孔成像的形状与小孔的形状有关' },
          { key: 'D', text: '保持物距不变，增大像距，像会变大' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '小孔成像中像的形状由物体决定，与孔的形状无关；像的大小由物距和像距共同决定。',
        rightTip: '原理是光的直线传播，成倒立实像；像距增大像变大，选 ABD。',
        answerText: 'ABD',
        analysis: '小孔成像是光沿直线传播形成的，A 正确；物体上方的光通过小孔射到光屏下方，物体下方的光射到光屏上方，成的是倒立的实像，B 正确；孔足够小时，像的形状由物体的形状决定，与小孔的形状无关，C 错误；物距不变时，光屏离小孔越远（像距越大），像越大，D 正确。',
        steps: [
          '①原理：光的直线传播，A 正确。',
          '②上下光线交叉，成倒立实像，B 正确。',
          '③像的形状由物体决定，与孔的形状无关，C 错误。',
          '④像距越大像越大，D 正确，答案 ABD。'
        ],
        method: '小孔成像记忆：一是原理——光的直线传播；二是性质——倒立实像；三是形状——由物体决定，与孔无关；四是大小——像高/物高 = 像距/物距，像距大像大、物距大像小。',
        formula: '像高 / 物高 = 像距 / 物距',
        diagramLabel: '小孔成像：倒立实像，像距越大像越大',
        diagram: svg(`${BG}
          <line x1="200" y1="30" x2="200" y2="200" class="lc-axis" stroke-width="4"/>
          <rect x="194" y="108" width="12" height="16" rx="3" fill="#0b1220" class="lc-muted"/>
          <text x="200" y="222" text-anchor="middle" font-size="12" class="lc-muted">带小孔的挡板</text>
          <line x1="60" y1="92" x2="60" y2="152" class="lc-amber-s" stroke-width="5"/>
          <text x="60" y="176" text-anchor="middle" font-size="12" class="lc-amber">物体（烛焰）</text>
          <line x1="200" y1="116" x2="510" y2="170" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="200" y1="116" x2="510" y2="60" class="lc-red-s lc-arrow" marker-end="url(#p8-red)"/>
          <line x1="510" y1="60" x2="510" y2="170" class="lc-purple-s" stroke-width="5"/>
          <text x="548" y="112" text-anchor="middle" font-size="12" class="lc-purple">倒立实像</text>
          <text x="350" y="40" text-anchor="middle" font-size="12" class="lc-muted">光屏（像距越大，像越大）</text>
          <text x="320" y="220" text-anchor="middle" font-size="13" class="lc-text">物体上方 → 像在下方；物体下方 → 像在上方</text>`)
      }
    },
    {
      key: 'p8-light-straight-t3',
      label: '例 3 · 光速与光年',
      panel: {
        title: '例 3（光速与光年）',
        quizTitle: '光在真空中的传播速度约为____ m/s，合____ km/s；光年是____（选填“时间”或“长度”）单位。',
        options: [
          { key: 'A', text: '3×10⁸；3×10⁵；长度' },
          { key: 'B', text: '3×10⁸；3×10⁵；时间' },
          { key: 'C', text: '340；0.34；长度' },
          { key: 'D', text: '3×10⁵；3×10⁸；长度' }
        ],
        answer: 'A',
        wrongTip: '光年不是时间单位，而是光在真空中一年内传播的距离；m/s 换算成 km/s 要除以 10³。',
        rightTip: 'c ≈ 3×10⁸ m/s = 3×10⁵ km/s；光年是长度单位，选 A。',
        answerText: '3×10⁸；3×10⁵；长度',
        analysis: '光在真空中的传播速度 c ≈ 3×10⁸ m/s；因为 1 km = 10³ m，所以 3×10⁸ m/s = 3×10⁵ km/s；光年表示光在真空中一年内传播的距离，是长度单位，不是时间单位。B 选项把光年误当成时间单位，C 选项 340 是声速，D 选项两空数值颠倒因此错误。',
        steps: [
          '①记住真空光速 c ≈ 3×10⁸ m/s。',
          '②单位换算：3×10⁸ m/s = 3×10⁵ km/s。',
          '③光年是距离，属于长度单位。',
          '④对应选项 A，答案“3×10⁸；3×10⁵；长度”。'
        ],
        method: '光速记忆：真空 c ≈ 3×10⁸ m/s = 3×10⁵ km/s；空气中近似相等，水中约为 3/4 c，玻璃中约为 2/3 c。光年 = 光在真空中一年内传播的距离 ≈ 9.46×10¹² km，是长度单位。',
        formula: 'c ≈ 3×10⁸ m/s；1 光年 ≈ 9.46×10¹² km',
        diagramLabel: '光速比较与光年的含义',
        diagram: svg(`${BG}
          <line x1="150" y1="58" x2="560" y2="58" class="lc-amber-s" stroke-width="4"/>
          <text x="90" y="62" text-anchor="end" font-size="12" class="lc-muted">真空</text>
          <text x="570" y="62" font-size="12" class="lc-amber">3×10⁸ m/s</text>
          <line x1="150" y1="98" x2="520" y2="98" class="lc-blue-s" stroke-width="4"/>
          <text x="90" y="102" text-anchor="end" font-size="12" class="lc-muted">空气</text>
          <text x="530" y="102" font-size="12" class="lc-blue">约 3×10⁸ m/s</text>
          <line x1="150" y1="138" x2="430" y2="138" class="lc-green-s" stroke-width="4"/>
          <text x="90" y="142" text-anchor="end" font-size="12" class="lc-muted">水</text>
          <text x="440" y="142" font-size="12" class="lc-green">约 2.25×10⁸ m/s</text>
          <line x1="150" y1="178" x2="380" y2="178" class="lc-purple-s" stroke-width="4"/>
          <text x="90" y="182" text-anchor="end" font-size="12" class="lc-muted">玻璃</text>
          <text x="390" y="182" font-size="12" class="lc-purple">约 2×10⁸ m/s</text>
          <text x="320" y="218" text-anchor="middle" font-size="13" class="lc-text">光年在真空中一年传播的距离：长度单位，不是时间单位</text>`)
      }
    }
  ],
  'p8-reflection': [
    {
      key: 'p8-reflection-t1',
      label: '例 1 · 反射角计算',
      panel: {
        title: '例 1（入射角与反射角）',
        quizTitle: '一束光射到平面镜上，入射光线与镜面的夹角为 30°，则反射角为（　　）',
        options: [
          { key: 'A', text: '30°' },
          { key: 'B', text: '60°' },
          { key: 'C', text: '90°' },
          { key: 'D', text: '120°' }
        ],
        answer: 'B',
        wrongTip: '入射角、反射角都是光线与法线的夹角，不是光线与镜面的夹角；先求入射角再定反射角。',
        rightTip: '入射角 = 90° − 30° = 60°，反射角等于入射角，也是 60°，选 B。',
        answerText: 'B（60°）',
        analysis: '法线垂直于平面镜，入射光线与镜面的夹角为 30°，所以入射光线与法线的夹角（入射角）为 90° − 30° = 60°。根据光的反射定律，反射角等于入射角，所以反射角也为 60°。选项 A 误把光线与镜面的夹角当作入射角；C、D 不符合反射定律和角的定义。',
        steps: [
          '①过入射点作镜面的法线，标出垂直符号。',
          '②入射角 = 90° − 入射光线与镜面的夹角 = 90° − 30° = 60°。',
          '③由反射角等于入射角，得反射角 = 60°。',
          '④反射光线与镜面夹角为 30°，反射光线与入射光线夹角为 120°，选 B。'
        ],
        method: '反射角计算三注意：①角是光线与法线的夹角；②入射光线与镜面夹角 α 时，入射角 = 90° − α；③反射角等于入射角，两光线夹角 = 2 × 入射角。',
        formula: '入射角 i = 90° − α（α 为入射光线与镜面夹角）；反射角 r = i',
        diagramLabel: '入射光线与镜面成 30°，入射角、反射角均为 60°',
        diagram: svg(`${BG}
          <line x1="90" y1="170" x2="550" y2="170" class="lc-axis" stroke-width="4"/>
          <line x1="320" y1="40" x2="320" y2="170" class="lc-muted" stroke-dasharray="6 5" stroke-width="2"/>
          <line x1="320" y1="170" x2="480" y2="110" class="lc-blue-s lc-arrow" stroke-width="3" marker-end="url(#p8-blue)"/>
          <line x1="320" y1="170" x2="160" y2="110" class="lc-blue-s lc-arrow" stroke-width="3" marker-end="url(#p8-blue)"/>
          <text x="300" y="60" font-size="12" class="lc-muted">法线</text>
          <text x="308" y="164" font-size="12" class="lc-amber">O</text>
          <text x="345" y="150" font-size="12" class="lc-amber">60°</text>
          <text x="262" y="150" font-size="12" class="lc-amber">60°</text>
          <text x="455" y="125" font-size="12" class="lc-blue">反射光线</text>
          <text x="120" y="128" font-size="12" class="lc-blue">入射光线</text>
          <text x="150" y="190" font-size="12" class="lc-green">与镜面夹角 30°</text>
          <text x="320" y="216" text-anchor="middle" font-size="13" class="lc-text">入射角 = 90° − 30° = 60°；反射角 = 入射角 = 60°</text>`)
      }
    },
    {
      key: 'p8-reflection-t2',
      label: '例 2 · 镜面反射与漫反射',
      panel: {
        title: '例 2（镜面反射与漫反射）',
        quizTitle: '关于镜面反射和漫反射，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '镜面反射遵守光的反射定律，漫反射不遵守' },
          { key: 'B', text: '漫反射中每条光线都遵守光的反射定律' },
          { key: 'C', text: '能从各个方向看到本身不发光的物体，是因为发生了漫反射' },
          { key: 'D', text: '黑板“反光”看不清字是发生了镜面反射' }
        ],
        answer: 'BCD',
        multiple: true,
        wrongTip: '镜面反射和漫反射都遵守光的反射定律，区别只在于反射面是否光滑、反射光方向是否集中。',
        rightTip: '漫反射也遵守反射定律，能从各方向看到物体靠漫反射，黑板反光是镜面反射，选 BCD。',
        answerText: 'BCD',
        analysis: '镜面反射和漫反射都遵守光的反射定律，A 错误；漫反射中每一个入射点处的反射角都等于入射角，只是粗糙表面各点法线方向不同，B 正确；物体表面粗糙，光发生漫反射，反射光射向各个方向，所以能从不同方向看到本身不发光的物体，C 正确；黑板“反光”是黑板表面较光滑发生了镜面反射，反射光集中射向某一方向，该方向上的同学看不清字，D 正确。',
        steps: [
          '①反射定律适用于所有反射现象，A 错误。',
          '②漫反射的每一条光线仍满足反射角等于入射角，B 正确。',
          '③漫反射使反射光射向各方向，能从各方向看到物体，C 正确。',
          '④黑板反光是镜面反射造成的，D 正确，答案 BCD。'
        ],
        method: '镜面反射与漫反射对比：镜面反射——表面光滑、平行光反射后仍平行、有刺眼反光；漫反射——表面粗糙、平行光反射后射向各方向、能从各方向看到物体。两者都遵守反射定律。',
        diagramLabel: '镜面反射（左）与漫反射（右）都遵守反射定律',
        diagram: svg(`${BG}
          <line x1="40" y1="160" x2="290" y2="160" class="lc-axis" stroke-width="4"/>
          <line x1="90" y1="80" x2="90" y2="160" class="lc-muted" stroke-dasharray="5 4" stroke-width="2"/>
          <line x1="190" y1="80" x2="190" y2="160" class="lc-muted" stroke-dasharray="5 4" stroke-width="2"/>
          <line x1="60" y1="60" x2="90" y2="160" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="90" y1="160" x2="150" y2="60" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="160" y1="60" x2="190" y2="160" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="190" y1="160" x2="250" y2="60" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <text x="165" y="190" text-anchor="middle" font-size="12" class="lc-amber">镜面反射</text>
          <path d="M350,160 L370,148 L390,160 L410,146 L430,160 L450,150 L470,160 L490,144 L510,160 L530,148 L550,160 L570,152 L590,160" fill="none" class="lc-green-s" stroke-width="4"/>
          <line x1="360" y1="60" x2="380" y2="148" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="380" y1="148" x2="330" y2="90" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="430" y1="60" x2="420" y2="148" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="420" y1="148" x2="480" y2="95" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="530" y1="60" x2="500" y2="150" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="500" y1="150" x2="560" y2="110" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <text x="470" y="190" text-anchor="middle" font-size="12" class="lc-green">漫反射</text>
          <text x="320" y="218" text-anchor="middle" font-size="13" class="lc-text">两者都遵守光的反射定律：每一条光线都满足反射角等于入射角</text>`)
      }
    },
    {
      key: 'p8-reflection-t3',
      label: '例 3 · 探究光的反射定律',
      panel: {
        title: '例 3（探究光的反射定律实验）',
        quizTitle: '在探究光的反射定律实验中，把硬纸板沿法线折转，在纸板上看不到反射光线，说明反射光线、入射光线和法线在____；若让光线逆着反射光线方向射向镜面，反射光线将逆着原入射光线方向射出，说明光路是____的。',
        options: [
          { key: 'A', text: '同一平面内；可逆' },
          { key: 'B', text: '同一直线上；不可逆' },
          { key: 'C', text: '同一平面内；不可逆' },
          { key: 'D', text: '同一侧；可逆' }
        ],
        answer: 'A',
        wrongTip: '折转纸板后看不到反射光，不是反射光消失了，而是反射光不在折转后的纸板所在平面内。',
        rightTip: '折转纸板验证三线共面；光逆着原反射光射入，反射光逆着原入射光射出，说明光路可逆，选 A。',
        answerText: '同一平面内；可逆',
        analysis: '把硬纸板沿法线向后折转后，入射光线、法线仍在原纸板平面内，而折转后的纸板上看不到反射光线，说明反射光线、入射光线和法线在同一平面内（三线共面），反射现象仍然存在；让光线逆着反射光线方向射向镜面，反射光线逆着原入射光线方向射出，说明在反射现象中光路是可逆的。A 选项两空都正确，B、C、D 均有错误。',
        steps: [
          '①硬纸板表面粗糙，利用漫反射显示光的传播路径。',
          '②沿法线折转纸板后看不到反射光，说明三线共面。',
          '③让光逆着反射光线射入，反射光逆着原入射光线射出，说明光路可逆。',
          '④两空为“同一平面内”“可逆”，选 A。'
        ],
        method: '反射定律实验考点：纸板的作用是显示光路；折转纸板验证三线共面；量角器测角；多次改变入射角是为了寻找普遍规律、避免偶然性；光路可逆用“逆向射入”验证；纸板必须与镜面垂直。',
        diagramLabel: '硬纸板沿法线折转，验证三线共面',
        diagram: svg(`${BG}
          <line x1="80" y1="176" x2="560" y2="176" class="lc-axis" stroke-width="4"/>
          <rect x="270" y="52" width="100" height="124" rx="6" class="lc-panel" stroke-width="2"/>
          <text x="320" y="40" text-anchor="middle" font-size="12" class="lc-muted">硬纸板（原有平面）</text>
          <line x1="320" y1="52" x2="320" y2="176" class="lc-muted" stroke-dasharray="6 5" stroke-width="2"/>
          <text x="330" y="64" font-size="12" class="lc-muted">法线</text>
          <line x1="120" y1="80" x2="320" y2="150" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="320" y1="150" x2="520" y2="80" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <text x="130" y="70" font-size="12" class="lc-amber">入射光线</text>
          <text x="470" y="70" font-size="12" class="lc-purple">反射光线</text>
          <path d="M390,70 L470,54 L500,100 L420,116 Z" fill="none" class="lc-blue-s" stroke-dasharray="6 4" stroke-width="2"/>
          <text x="470" y="136" text-anchor="middle" font-size="12" class="lc-blue">折转后的纸板</text>
          <text x="320" y="216" text-anchor="middle" font-size="13" class="lc-text">折转后看不到反射光线 → 三线在同一平面内</text>`)
      }
    }
  ],
  'p8-plane-mirror': [
    {
      key: 'p8-plane-mirror-t1',
      label: '例 1 · 平面镜成像特点',
      panel: {
        title: '例 1（平面镜成像距离计算）',
        quizTitle: '小明站在平面镜前 2 m 处，他以 0.5 m/s 的速度沿垂直于镜面的方向向镜面走近 2 s 后，他与镜中像的距离为（　　）',
        options: [
          { key: 'A', text: '0.5 m' },
          { key: 'B', text: '1 m' },
          { key: 'C', text: '2 m' },
          { key: 'D', text: '4 m' }
        ],
        answer: 'C',
        wrongTip: '先算人走近的距离，求出此时人到镜面的距离；人与像在镜面两侧，距离要乘以 2，不能把物距当成物像距离。',
        rightTip: '走近 1 m 后物距为 1 m，像距也为 1 m，物像距离为 2 m，选 C。',
        answerText: 'C（2 m）',
        analysis: '小明 2 s 内走近镜面的距离 s = vt = 0.5 m/s × 2 s = 1 m，此时他到平面镜的距离为 2 m − 1 m = 1 m；由平面镜成像特点“像与物到镜面的距离相等”可知，像到镜面的距离也为 1 m；像与物分别位于镜面两侧，所以他与镜中像的距离为 1 m + 1 m = 2 m，C 正确。选项 B 只算了物距，A、D 计算有误。',
        steps: [
          '①求 2 s 内走近的距离：s = vt = 0.5 m/s × 2 s = 1 m。',
          '②此时人到镜面的距离：2 m − 1 m = 1 m。',
          '③像到镜面的距离等于物到镜面的距离，也为 1 m。',
          '④物与像在镜面两侧，距离 = 1 m + 1 m = 2 m，选 C。'
        ],
        method: '平面镜成像距离计算：像距 = 物距；物与像到镜面距离相等且分居镜面两侧，物像距离 = 2 × 物距。物体以速度 v 靠近镜面，像也以速度 v 靠近镜面，物像相对速度为 2v；像的大小始终不变。',
        formula: '物像距离 = 2 × 物距；像距 = 物距',
        diagramLabel: '人从镜前 2 m 走近 1 m，物像距离变为 2 m',
        diagram: svg(`${BG}
          <line x1="320" y1="30" x2="320" y2="200" class="lc-muted" stroke-width="4"/>
          <line x1="320" y1="30" x2="310" y2="42" class="lc-muted" stroke-width="2"/>
          <line x1="320" y1="30" x2="330" y2="42" class="lc-muted" stroke-width="2"/>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lc-muted">平面镜</text>
          <rect x="110" y="90" width="26" height="60" rx="8" class="lc-blue"/>
          <text x="123" y="172" text-anchor="middle" font-size="12" class="lc-blue">人（原位置）</text>
          <rect x="250" y="90" width="26" height="60" rx="8" class="lc-green"/>
          <text x="263" y="80" text-anchor="middle" font-size="12" class="lc-green">走近后</text>
          <rect x="410" y="90" width="26" height="60" rx="8" class="lc-amber" opacity="0.8"/>
          <rect x="504" y="90" width="26" height="60" rx="8" class="lc-amber" opacity="0.5"/>
          <text x="470" y="172" text-anchor="middle" font-size="12" class="lc-amber">像（虚线）</text>
          <line x1="110" y1="168" x2="320" y2="168" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)"/>
          <text x="215" y="188" text-anchor="middle" font-size="12" class="lc-blue">2 m</text>
          <line x1="320" y1="168" x2="530" y2="168" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <text x="425" y="188" text-anchor="middle" font-size="12" class="lc-amber">2 m</text>
          <text x="320" y="24" text-anchor="middle" font-size="12" class="lc-green">走近 1 m 后：物距 1 m，像距 1 m，物像相距 2 m</text>`)
      }
    },
    {
      key: 'p8-plane-mirror-t2',
      label: '例 2 · 平面镜成像实验',
      panel: {
        title: '例 2（探究平面镜成像特点实验）',
        quizTitle: '在“探究平面镜成像特点”实验中，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '用玻璃板代替平面镜，便于确定像的位置' },
          { key: 'B', text: '选用两支完全相同的蜡烛，是为了比较像与物的大小关系' },
          { key: 'C', text: '把光屏放在像的位置，光屏上能承接到像' },
          { key: 'D', text: '玻璃板应与桌面垂直放置' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '平面镜成的是虚像，虚像不能用光屏承接；玻璃板透明是它能确定像位置的关键。',
        rightTip: '玻璃板透光便于确定像的位置；相同蜡烛比较大小；光屏不能承接说明是虚像；玻璃板要垂直桌面，选 ABD。',
        answerText: 'ABD',
        analysis: '玻璃板既能反射光成像又能透光，能透过玻璃板看到镜后的蜡烛，便于确定像的位置，A 正确；两支完全相同的蜡烛，用未点燃蜡烛与像完全重合来比较像与物的大小，运用等效替代法，B 正确；平面镜所成的像是虚像，虚像不能成在光屏上，光屏放在像的位置不能承接到像，C 错误；玻璃板与桌面垂直放置时，像在桌面正上方，蜡烛才能与像重合，D 正确。',
        steps: [
          '①玻璃板代替平面镜：便于确定像的位置，A 正确。',
          '②两支相同蜡烛：比较像与物大小，等效替代法，B 正确。',
          '③光屏不能承接虚像，C 错误。',
          '④玻璃板垂直桌面，D 正确，答案 ABD。'
        ],
        method: '平面镜成像实验器材作用：薄玻璃板——便于确定像的位置并避免重影；两支相同蜡烛——比较像物大小（等效替代法）；刻度尺——测量像距和物距；光屏——检验虚像；白纸——记录位置；较暗环境——成像更清晰；多次实验——使结论具有普遍性。',
        diagramLabel: '探究平面镜成像特点：玻璃板、两支蜡烛、刻度尺、光屏',
        diagram: svg(`${BG}
          <rect x="60" y="188" width="520" height="20" rx="4" class="lc-panel" stroke-width="2"/>
          <line x1="320" y1="40" x2="320" y2="188" class="lc-blue-s" stroke-width="4"/>
          <text x="320" y="30" text-anchor="middle" font-size="12" class="lc-blue">薄玻璃板（竖直放置）</text>
          <rect x="150" y="130" width="18" height="46" rx="4" class="lc-amber"/>
          <ellipse cx="159" cy="122" rx="8" ry="12" class="lc-red"/>
          <text x="159" y="112" text-anchor="middle" font-size="12" class="lc-amber">蜡烛 A</text>
          <rect x="470" y="130" width="18" height="46" rx="4" class="lc-green"/>
          <text x="482" y="112" text-anchor="middle" font-size="12" class="lc-green">蜡烛 B（未点燃）</text>
          <rect x="490" y="130" width="18" height="46" rx="4" class="lc-green" opacity="0"/>
          <line x1="159" y1="200" x2="320" y2="200" class="lc-muted" stroke-width="1.5"/>
          <text x="230" y="214" text-anchor="middle" font-size="11" class="lc-muted">刻度尺测物距</text>
          <line x1="320" y1="200" x2="482" y2="200" class="lc-muted" stroke-width="1.5"/>
          <text x="405" y="214" text-anchor="middle" font-size="11" class="lc-muted">测像距</text>
          <rect x="504" y="136" width="60" height="40" rx="6" class="lc-panel" stroke-width="2"/>
          <text x="534" y="160" text-anchor="middle" font-size="11" class="lc-muted">光屏</text>
          <text x="534" y="126" text-anchor="middle" font-size="11" class="lc-green">承接不到像</text>
          <text x="320" y="228" text-anchor="middle" font-size="12" class="lc-text">玻璃板透光：既能成像又能看到镜后蜡烛</text>`)
      }
    },
    {
      key: 'p8-plane-mirror-t3',
      label: '例 3 · 平面镜钟表问题',
      panel: {
        title: '例 3（平面镜中的钟表示数）',
        quizTitle: '小明从平面镜中看到身后电子钟的示数为“20:51”，则当时实际时间是____；平面镜中所成的像是____（选填“实像”或“虚像”）。',
        options: [
          { key: 'A', text: '3:09；虚像' },
          { key: 'B', text: '8:51；虚像' },
          { key: 'C', text: '3:09；实像' },
          { key: 'D', text: '9:51；虚像' }
        ],
        answer: 'A',
        wrongTip: '镜中时间与实际时间关于 12 点—6 点连线对称，用 12:00 减去镜中示数；20:51 即 8:51，不要按 20:51 直接相减。',
        rightTip: '12:00 − 8:51 = 3:09；平面镜成正立等大的虚像，选 A。',
        answerText: '3:09；虚像',
        analysis: '平面镜中钟表的示数与实际示数关于 12 点—6 点连线对称，换算关系为实际时间 = 12:00 − 镜中示数。镜中示数 20:51 即 8:51，12:00 − 8:51 = 3:09，所以实际时间是 3:09。平面镜所成的像是正立、等大的虚像，不能用光屏承接，第二空填“虚像”。B 选项直接照抄镜中示数，C 选项把像当成实像，D 选项换算错误，均不正确。',
        steps: [
          '①明确镜中示数 20:51 即 8:51。',
          '②由对称关系：实际时间 = 12:00 − 8:51 = 3:09。',
          '③平面镜成的是正立、等大的虚像。',
          '④两空为“3:09”“虚像”，选 A。'
        ],
        method: '平面镜钟表问题两法：公式法——实际时间 = 12:00 − 镜中示数（24 时制先转化为 12 时制）；对称法——把分针、时针位置关于 12 点—6 点连线对称，或把题图从背面透光观察。注意平面镜成等大虚像。',
        formula: '实际时间 = 12:00 − 镜中示数',
        diagramLabel: '镜中示数 8:51，对称得实际时间 3:09',
        diagram: svg(`${BG}
          <circle cx="180" cy="120" r="76" class="lc-panel" stroke-width="4"/>
          <text x="180" y="66" text-anchor="middle" font-size="12" class="lc-muted">镜中看到</text>
          <text x="180" y="122" text-anchor="middle" font-size="26" class="lc-amber">20:51</text>
          <text x="180" y="216" text-anchor="middle" font-size="12" class="lc-amber">镜中示数 8:51</text>
          <line x1="280" y1="120" x2="360" y2="120" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)"/>
          <text x="320" y="106" text-anchor="middle" font-size="12" class="lc-blue">对称</text>
          <text x="320" y="142" text-anchor="middle" font-size="11" class="lc-muted">12:00 − 8:51</text>
          <circle cx="470" cy="120" r="76" class="lc-panel" stroke-width="4"/>
          <text x="470" y="66" text-anchor="middle" font-size="12" class="lc-muted">实际时间</text>
          <text x="470" y="122" text-anchor="middle" font-size="26" class="lc-green">3:09</text>
          <text x="470" y="216" text-anchor="middle" font-size="12" class="lc-green">虚像，等大正立</text>`)
      }
    }
  ],
  'p8-refraction': [
    {
      key: 'p8-refraction-t1',
      label: '例 1 · 折射角的大小判断',
      panel: {
        title: '例 1（折射规律判断）',
        quizTitle: '光从空气斜射入水中，入射角为 45°，则折射角可能是（　　）',
        options: [
          { key: 'A', text: '0°' },
          { key: 'B', text: '30°' },
          { key: 'C', text: '45°' },
          { key: 'D', text: '60°' }
        ],
        answer: 'B',
        wrongTip: '光从空气斜射入水中，折射光线向法线偏折，折射角小于入射角，但斜射时折射角不为 0°。',
        rightTip: '折射角小于 45° 且大于 0°，只有 30° 符合，选 B。',
        answerText: 'B（30°）',
        analysis: '光从空气斜射入水中时，折射光线向法线偏折，折射角小于入射角，即折射角小于 45°。A 选项 0° 只有光垂直入射时才成立，本题为斜射，折射角大于 0°，A 错误；C 选项折射角等于入射角、D 选项折射角大于入射角，都不符合光从空气斜射入水中的规律；B 选项 30° 小于 45° 且大于 0°，可能正确。',
        steps: [
          '①判断光的传播方向：空气 → 水，斜射。',
          '②由折射规律：折射角小于入射角，即折射角 < 45°。',
          '③斜射时折射角不为 0°，所以 0° < 折射角 < 45°。',
          '④只有 30° 符合，选 B。'
        ],
        method: '折射规律口诀：三线共面、两线分居、空气中角大。光从空气斜射入水或玻璃，折射角小于入射角；光从水或玻璃斜射入空气，折射角大于入射角；垂直入射时入射角 = 折射角 = 0°，方向不变。',
        formula: '空气 → 水/玻璃：r < i；水/玻璃 → 空气：r > i',
        diagramLabel: '光从空气斜射入水中，入射角 45°，折射角约 30°',
        diagram: svg(`${BG}
          <rect x="60" y="30" width="520" height="95" class="lc-panel" opacity="0.35"/>
          <rect x="60" y="125" width="520" height="95" class="lc-blue" opacity="0.18"/>
          <line x1="60" y1="125" x2="580" y2="125" class="lc-axis" stroke-width="3"/>
          <text x="90" y="52" font-size="12" class="lc-muted">空气</text>
          <text x="90" y="205" font-size="12" class="lc-blue">水</text>
          <line x1="320" y1="36" x2="320" y2="214" class="lc-muted" stroke-dasharray="6 5" stroke-width="2"/>
          <text x="330" y="50" font-size="12" class="lc-muted">法线</text>
          <line x1="150" y1="50" x2="320" y2="125" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8-amber)"/>
          <line x1="320" y1="125" x2="420" y2="198" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8-green)"/>
          <text x="175" y="42" font-size="12" class="lc-amber">入射光线</text>
          <text x="430" y="190" font-size="12" class="lc-green">折射光线</text>
          <text x="288" y="92" font-size="12" class="lc-amber">45°</text>
          <text x="292" y="168" font-size="12" class="lc-green">30°</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-text">空气 → 水：折射角 &lt; 入射角</text>`)
      }
    },
    {
      key: 'p8-refraction-t2',
      label: '例 2 · 光的折射现象辨析',
      panel: {
        title: '例 2（折射现象辨析）',
        quizTitle: '下列现象中，由光的折射形成的是（　　）（多选）',
        options: [
          { key: 'A', text: '池水看起来比实际浅' },
          { key: 'B', text: '插入水中的筷子看起来向上弯折' },
          { key: 'C', text: '平静湖水中山峰的倒影' },
          { key: 'D', text: '叉鱼时看到水中的“鱼”比实际位置浅' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '水中倒影是平面镜成像，属于光的反射；池水变浅、筷子弯折、看鱼变浅都是光从水中斜射入空气发生折射。',
        rightTip: 'A、B、D 都是光从水中斜射入空气发生折射形成的虚像；C 是光的反射，选 ABD。',
        answerText: 'ABD',
        analysis: '池底反射的光从水中斜射入空气时发生折射，折射角大于入射角，人逆着折射光线看去，看到的是池底变浅的虚像，A 正确；筷子在水中部分反射的光斜射入空气发生折射，看起来向上弯折，B 正确；平静湖水中山峰的倒影属于平面镜成像，是光的反射形成的虚像，C 错误；鱼反射的光从水中斜射入空气发生折射，人看到的是鱼位置变浅的虚像，D 正确。',
        steps: [
          '①池水变浅：光从水斜射入空气发生折射，A 正确。',
          '②筷子弯折：水中部分的光折射进入人眼，B 正确。',
          '③水中倒影是平面镜成像，属于反射，C 错误。',
          '④看鱼变浅是折射形成的虚像，D 正确，答案 ABD。'
        ],
        method: '折射现象判断：光从一种介质斜射入另一种介质，人看到的是变浅（水中物体）或变高（岸上物体）的虚像，如池水变浅、筷子弯折、叉鱼、海市蜃楼、星星眨眼、早晨看到地平线以下的太阳；倒影、照镜子、水中月是反射。',
        diagramLabel: '池水变浅：池底光线折射后进入人眼，像变浅',
        diagram: svg(`${BG}
          <line x1="60" y1="110" x2="580" y2="110" class="lc-axis" stroke-width="3"/>
          <text x="90" y="76" font-size="12" class="lc-muted">空气</text>
          <text x="90" y="200" font-size="12" class="lc-blue">水</text>
          <rect x="60" y="110" width="520" height="104" class="lc-blue" opacity="0.15"/>
          <circle cx="180" cy="190" r="8" class="lc-amber"/>
          <text x="180" y="216" text-anchor="middle" font-size="12" class="lc-amber">池底实际位置</text>
          <circle cx="180" cy="152" r="7" class="lc-green" opacity="0.9"/>
          <text x="248" y="158" text-anchor="middle" font-size="12" class="lc-green">看到的像（变浅）</text>
          <line x1="186" y1="184" x2="380" y2="110" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="380" y1="110" x2="470" y2="58" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="380" y1="110" x2="180" y2="152" class="lc-green-s" stroke-dasharray="6 5" marker-end="url(#p8-green)"/>
          <circle cx="484" cy="50" r="14" class="lc-blue"/>
          <text x="484" y="30" text-anchor="middle" font-size="12" class="lc-blue">人眼</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-text">光从水斜射入空气：折射角 &gt; 入射角 → 池底变浅</text>`)
      }
    },
    {
      key: 'p8-refraction-t3',
      label: '例 3 · 折射规律与看鱼',
      panel: {
        title: '例 3（折射规律与看鱼）',
        quizTitle: '光从水中斜射入空气中时，折射角____（选填“大于”“小于”或“等于”）入射角；站在岸上的人看到水中的鱼，是光的____形成的虚像（选填“反射”或“折射”）。',
        options: [
          { key: 'A', text: '大于；折射' },
          { key: 'B', text: '小于；折射' },
          { key: 'C', text: '大于；反射' },
          { key: 'D', text: '等于；反射' }
        ],
        answer: 'A',
        wrongTip: '牢记“空气中的角大”：光从水斜射入空气，空气中的折射角大于水中的入射角；看鱼是折射不是反射。',
        rightTip: '水 → 空气，折射角大于入射角；看到水中的鱼是光的折射形成的虚像，选 A。',
        answerText: '大于；折射',
        analysis: '光从水中斜射入空气中时，折射光线远离法线偏折，折射角大于入射角；站在岸上的人看到水中的鱼，是鱼反射的光从水中斜射入空气时发生折射，折射光线进入人眼，人逆着折射光线看去，看到的是鱼位置偏浅的虚像，属于光的折射现象。B 选项把角的大小关系弄反，C、D 选项把现象误判为反射，均错误。',
        steps: [
          '①判断传播方向：水 → 空气，斜射。',
          '②“空气中的角大”，折射角大于入射角。',
          '③鱼反射的光从水斜射入空气进入人眼，发生折射。',
          '④两空为“大于”“折射”，选 A。'
        ],
        method: '看水中的物体：光从水中物体斜射入空气，折射角大于入射角，折射光线进入人眼；逆着折射光线看，像在物体的斜上方，所以看起来变浅；叉鱼要对准像的下方。看岸上的物体：光从空气斜射入水，折射角小于入射角，水中人看到岸上物体变高。',
        diagramLabel: '水中的鱼斜射入空气：折射角大于入射角，像变浅',
        diagram: svg(`${BG}
          <line x1="60" y1="110" x2="580" y2="110" class="lc-axis" stroke-width="3"/>
          <text x="90" y="76" font-size="12" class="lc-muted">空气</text>
          <text x="90" y="200" font-size="12" class="lc-blue">水</text>
          <rect x="60" y="110" width="520" height="104" class="lc-blue" opacity="0.15"/>
          <circle cx="200" cy="186" r="10" class="lc-amber"/>
          <text x="200" y="216" text-anchor="middle" font-size="12" class="lc-amber">鱼的实际位置</text>
          <circle cx="200" cy="146" r="9" class="lc-green"/>
          <text x="272" y="150" text-anchor="middle" font-size="12" class="lc-green">看到的“鱼”（变浅）</text>
          <line x1="208" y1="180" x2="390" y2="110" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="390" y1="110" x2="480" y2="60" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="390" y1="110" x2="200" y2="146" class="lc-green-s" stroke-dasharray="6 5"/>
          <line x1="390" y1="40" x2="390" y2="190" class="lc-muted" stroke-dasharray="5 4" stroke-width="2"/>
          <text x="400" y="54" font-size="12" class="lc-muted">法线</text>
          <circle cx="494" cy="52" r="14" class="lc-blue"/>
          <text x="494" y="30" text-anchor="middle" font-size="12" class="lc-blue">人眼</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-text">水 → 空气：折射角 &gt; 入射角 → 看到的鱼变浅</text>`)
      }
    }
  ],
  'p8-dispersion': [
    {
      key: 'p8-dispersion-t1',
      label: '例 1 · 光的色散与偏折',
      panel: {
        title: '例 1（光的色散）',
        quizTitle: '太阳光通过三棱镜后分解成七种色光，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '这是光的直线传播现象' },
          { key: 'B', text: '光屏上最上方（偏折最小）的是紫光' },
          { key: 'C', text: '红光偏折程度最小，紫光偏折程度最大' },
          { key: 'D', text: '三棱镜对所有色光的偏折程度相同' }
        ],
        answer: 'C',
        wrongTip: '色散的原理是不同色光通过三棱镜时折射偏折程度不同，红光偏折最小、紫光偏折最大。',
        rightTip: '红光偏折程度最小，紫光偏折程度最大，选 C。',
        answerText: 'C（红光偏折最小，紫光偏折最大）',
        analysis: '太阳光通过三棱镜后分解成红、橙、黄、绿、蓝、靛、紫七种色光，这是光的色散现象，原理是光通过三棱镜时发生折射，且不同色光的偏折程度不同，A、D 错误；红光偏折程度最小，紫光偏折程度最大，所以光屏上偏折最小的一侧是红光、偏折最大的一侧是紫光，B 错误、C 正确。',
        steps: [
          '①白光由多种色光混合而成，通过三棱镜发生色散。',
          '②色散原理是光的折射，且不同色光偏折程度不同。',
          '③红、橙、黄、绿、蓝、靛、紫偏折程度依次增大。',
          '④红光偏折最小，紫光偏折最大，选 C。'
        ],
        method: '光的色散：白光通过三棱镜分解为红、橙、黄、绿、蓝、靛、紫七种色光；红偏折最小、紫偏折最大；彩虹是太阳光经小水滴折射和反射发生的色散现象。色散说明白光是复色光。',
        diagramLabel: '白光通过三棱镜色散：红光偏折最小，紫光偏折最大',
        diagram: svg(`${BG}
          <polygon points="260,40 200,170 320,170" class="lc-panel" stroke-width="3"/>
          <text x="260" y="120" text-anchor="middle" font-size="12" class="lc-muted">三棱镜</text>
          <line x1="70" y1="120" x2="226" y2="112" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8-amber)"/>
          <text x="92" y="104" font-size="12" class="lc-amber">白光</text>
          <line x1="312" y1="128" x2="560" y2="76" class="lc-red-s lc-arrow" marker-end="url(#p8-red)"/>
          <line x1="312" y1="128" x2="560" y2="92" stroke="#fb923c" stroke-width="2" marker-end="url(#p8-amber)"/>
          <line x1="312" y1="128" x2="560" y2="108" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="312" y1="128" x2="560" y2="124" class="lc-green-s lc-arrow" marker-end="url(#p8-green)"/>
          <line x1="312" y1="128" x2="560" y2="140" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)"/>
          <line x1="312" y1="128" x2="560" y2="156" stroke="#6366f1" stroke-width="2" marker-end="url(#p8-purple)"/>
          <line x1="312" y1="128" x2="560" y2="172" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <text x="574" y="78" font-size="11" class="lc-red">红</text>
          <text x="574" y="176" font-size="11" class="lc-purple">紫</text>
          <text x="440" y="208" text-anchor="middle" font-size="12" class="lc-text">红偏折最小 → 紫偏折最大</text>`)
      }
    },
    {
      key: 'p8-dispersion-t2',
      label: '例 2 · 红外线与紫外线',
      panel: {
        title: '例 2（红外线与紫外线的应用）',
        quizTitle: '关于红外线和紫外线，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '红外线具有热作用，可用于红外线夜视仪和测温枪' },
          { key: 'B', text: '紫外线能使荧光物质发光，可用于验钞机' },
          { key: 'C', text: '适量紫外线照射能促进人体合成维生素D' },
          { key: 'D', text: '过量紫外线照射对人体没有危害' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '红外线热作用强，主要应用有夜视仪、遥控器、测温枪、加热；紫外线化学作用强，能使荧光物质发光、杀菌消毒，过量照射有害。',
        rightTip: 'A、B、C 都正确；过量紫外线会灼伤皮肤、伤害眼睛，D 错误，选 ABC。',
        answerText: 'ABC',
        analysis: '红外线热作用强，温度越高物体辐射的红外线越强，可用于红外线夜视仪、红外线测温枪和加热，A 正确；紫外线能使荧光物质发光，验钞机利用这一特性鉴别钞票真伪，B 正确；适量紫外线照射能促进人体合成维生素 D，有助于钙的吸收，C 正确；过量紫外线照射会灼伤皮肤、伤害眼睛，甚至诱发皮肤癌，对人体有害，D 错误。',
        steps: [
          '①红外线在红光外侧，热作用强，A 正确。',
          '②紫外线在紫光外侧，能使荧光物质发光，B 正确。',
          '③适量紫外线促进合成维生素 D，C 正确。',
          '④过量紫外线有害，D 错误，答案 ABC。'
        ],
        method: '红外线与紫外线辨别：红外线——热作用强，应用：夜视仪、遥控器、测温枪、加热（浴室暖灯、烘干）；紫外线——化学作用强、使荧光物质发光、杀菌消毒，应用：验钞机、灭菌灯、适量照射促进合成维生素 D，过量有害。',
        diagramLabel: '可见光与红外线、紫外线的位置及应用',
        diagram: svg(`${BG}
          <rect x="70" y="96" width="110" height="34" rx="8" class="lc-red" opacity="0.85"/>
          <text x="125" y="118" text-anchor="middle" font-size="12" fill="#0b1220">红外线</text>
          <text x="125" y="82" text-anchor="middle" font-size="11" class="lc-red">红光外侧</text>
          <text x="125" y="156" text-anchor="middle" font-size="11" class="lc-muted">夜视仪·遥控·测温</text>
          <rect x="190" y="96" width="260" height="34" rx="8" class="lc-panel" stroke-width="2"/>
          <text x="320" y="118" text-anchor="middle" font-size="12" class="lc-text">红 橙 黄 绿 蓝 靛 紫</text>
          <text x="320" y="82" text-anchor="middle" font-size="11" class="lc-muted">可见光</text>
          <rect x="460" y="96" width="110" height="34" rx="8" class="lc-purple" opacity="0.85"/>
          <text x="515" y="118" text-anchor="middle" font-size="12" fill="#0b1220">紫外线</text>
          <text x="515" y="82" text-anchor="middle" font-size="11" class="lc-purple">紫光外侧</text>
          <text x="515" y="156" text-anchor="middle" font-size="11" class="lc-muted">验钞·杀菌·合成维D</text>
          <text x="320" y="204" text-anchor="middle" font-size="12" class="lc-text">红外线热作用强；紫外线能使荧光物质发光、杀菌消毒</text>`)
      }
    },
    {
      key: 'p8-dispersion-t3',
      label: '例 3 · 色光三原色与物体颜色',
      panel: {
        title: '例 3（色光三原色与物体颜色）',
        quizTitle: '色光的三原色是红、____、蓝；不透明物体的颜色由它____的色光决定（选填“透过”或“反射”）。',
        options: [
          { key: 'A', text: '绿；反射' },
          { key: 'B', text: '黄；反射' },
          { key: 'C', text: '绿；透过' },
          { key: 'D', text: '黄；透过' }
        ],
        answer: 'A',
        wrongTip: '色光三原色是红、绿、蓝，“红、黄、蓝”是颜料三原色的常见误写；透明物体由透过的色光决定，不透明物体由反射的色光决定。',
        rightTip: '色光三原色为红、绿、蓝；不透明物体由反射的色光决定颜色，选 A。',
        answerText: '绿；反射',
        analysis: '色光的三原色是红、绿、蓝，等比例混合可得到白光，所以第一空填“绿”；不透明物体的颜色由它反射的色光决定，只反射与其颜色相同的色光，吸收其他色光，所以第二空填“反射”。透明物体的颜色由它透过的色光决定。B、D 选项把色光三原色误写成红、黄、蓝，C 选项混淆了不透明物体与透明物体的颜色决定因素，均错误。',
        steps: [
          '①色光三原色：红、绿、蓝，第一空填“绿”。',
          '②不透明物体只反射与其颜色相同的色光。',
          '③透明物体由透过的色光决定颜色。',
          '④第二空填“反射”，选 A。'
        ],
        method: '颜色与三原色：色光三原色——红、绿、蓝（越混越亮）；颜料三原色——品红、黄、青（越混越暗）；不透明物体颜色由反射的色光决定（白反射所有、黑吸收所有）；透明物体颜色由透过的色光决定。',
        diagramLabel: '色光三原色混合与物体颜色判断',
        diagram: svg(`${BG}
          <circle cx="220" cy="96" r="58" class="lc-red" opacity="0.75"/>
          <circle cx="290" cy="150" r="58" class="lc-green" opacity="0.6"/>
          <circle cx="150" cy="150" r="58" class="lc-blue" opacity="0.6"/>
          <text x="220" y="76" text-anchor="middle" font-size="12" class="lc-text">红</text>
          <text x="308" y="176" text-anchor="middle" font-size="12" class="lc-text">绿</text>
          <text x="128" y="176" text-anchor="middle" font-size="12" class="lc-text">蓝</text>
          <text x="220" y="218" text-anchor="middle" font-size="12" class="lc-muted">色光三原色：红、绿、蓝（混合得白光）</text>
          <rect x="410" y="58" width="170" height="100" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="495" y="86" text-anchor="middle" font-size="12" class="lc-text">不透明物体</text>
          <text x="495" y="112" text-anchor="middle" font-size="12" class="lc-green">颜色 ← 反射的色光</text>
          <text x="495" y="138" text-anchor="middle" font-size="12" class="lc-blue">透明物体：透过的色光</text>`)
      }
    }
  ],
  'p8-optics-topic': [
    {
      key: 'p8-optics-topic-t1',
      label: '例 1 · 反射角度综合作图',
      panel: {
        title: '例 1（反射角度计算与作图）',
        quizTitle: '一束光与平面镜成 40° 角射到平面镜上，则反射光线与入射光线的夹角为（　　）',
        options: [
          { key: 'A', text: '40°' },
          { key: 'B', text: '50°' },
          { key: 'C', text: '80°' },
          { key: 'D', text: '100°' }
        ],
        answer: 'D',
        wrongTip: '先求入射角 = 90° − 光线与镜面夹角；反射光线与入射光线的夹角是入射角与反射角之和，即 2 倍入射角，不要只算一个角。',
        rightTip: '入射角 = 90° − 40° = 50°，两光线夹角 = 2 × 50° = 100°，选 D。',
        answerText: 'D（100°）',
        analysis: '入射光线与平面镜成 40° 角，法线垂直于镜面，则入射角 = 90° − 40° = 50°；由反射定律，反射角等于入射角，也为 50°；反射光线与入射光线分居法线两侧，两者的夹角 = 入射角 + 反射角 = 50° + 50° = 100°，D 正确。A 选项误把光线与镜面夹角当入射角，B 选项只算了入射角，C 选项只算了 40° × 2，均错误。',
        steps: [
          '①作过入射点的法线（虚线，标垂直符号）。',
          '②入射角 = 90° − 40° = 50°。',
          '③反射角 = 入射角 = 50°，在法线另一侧画反射光线。',
          '④反射光线与入射光线夹角 = 50° + 50° = 100°，选 D。'
        ],
        method: '反射作图与角度：入射光线与镜面夹角 α，入射角 = 90° − α；反射角 = 入射角；反射光线与入射光线夹角 = 2 × 入射角；入射光线与反射光线垂直时入射角为 45°。',
        formula: '两光线夹角 = 2i = 2(90° − α)',
        diagramLabel: '入射光线与镜面成 40°，反射光线与入射光线夹角 100°',
        diagram: svg(`${BG}
          <line x1="70" y1="176" x2="570" y2="176" class="lc-axis" stroke-width="4"/>
          <line x1="320" y1="32" x2="320" y2="176" class="lc-muted" stroke-dasharray="6 5" stroke-width="2"/>
          <text x="330" y="46" font-size="12" class="lc-muted">法线</text>
          <line x1="320" y1="176" x2="150" y2="92" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8-amber)"/>
          <line x1="320" y1="176" x2="490" y2="92" class="lc-blue-s lc-arrow" stroke-width="3" marker-end="url(#p8-blue)"/>
          <text x="316" y="196" font-size="12" class="lc-red">40°</text>
          <text x="284" y="114" font-size="12" class="lc-amber">50°</text>
          <text x="344" y="114" font-size="12" class="lc-blue">50°</text>
          <text x="120" y="82" font-size="12" class="lc-amber">入射光线</text>
          <text x="500" y="82" font-size="12" class="lc-blue">反射光线</text>
          <path d="M276,148 Q320,132 364,148" fill="none" class="lc-red-s" stroke-width="2"/>
          <text x="320" y="218" text-anchor="middle" font-size="13" class="lc-text">入射角 50°，反射角 50°，两光线夹角 100°</text>`)
      }
    },
    {
      key: 'p8-optics-topic-t2',
      label: '例 2 · 平面镜成像与钟表',
      panel: {
        title: '例 2（平面镜成像与钟表综合）',
        quizTitle: '关于平面镜成像和钟表问题，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '物体在平面镜中成的是正立等大的虚像' },
          { key: 'B', text: '物体靠近平面镜时，像的大小不变' },
          { key: 'C', text: '从平面镜中看到钟表示数为 2:40，则实际时间是 9:20' },
          { key: 'D', text: '平面镜中所成的像能用光屏承接' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '平面镜成像大小始终不变；钟表换算用 12:00 减镜中示数；虚像不能成在光屏上。',
        rightTip: 'A、B 正确；12:00 − 2:40 = 9:20，C 正确；虚像不能用光屏承接，D 错误，选 ABC。',
        answerText: 'ABC',
        analysis: '平面镜所成的像是正立、等大的虚像，A 正确；平面镜成像大小与物体大小相等，与物体到镜面的距离无关，物体靠近镜面时像的大小不变，B 正确；平面镜中钟表示数与实际示数关于 12 点—6 点连线对称，实际时间 = 12:00 − 2:40 = 9:20，C 正确；虚像由反射光线反向延长线相交而成，不能用光屏承接，D 错误。',
        steps: [
          '①平面镜成虚像，且像与物等大，A 正确。',
          '②物靠近镜面，像大小不变，B 正确。',
          '③实际时间 = 12:00 − 2:40 = 9:20，C 正确。',
          '④虚像不能用光屏承接，D 错误，答案 ABC。'
        ],
        method: '平面镜成像作图：对称法——物像连线垂直镜面、像距等于物距、像用虚线；钟表问题——实际时间 = 12:00 − 镜中示数，或用对称法/翻纸法；像的大小始终与物相等。',
        formula: '实际时间 = 12:00 − 镜中示数',
        diagramLabel: '镜中 2:40 对称得实际时间 9:20',
        diagram: svg(`${BG}
          <circle cx="170" cy="118" r="74" class="lc-panel" stroke-width="4"/>
          <text x="170" y="64" text-anchor="middle" font-size="12" class="lc-muted">镜中示数</text>
          <text x="170" y="124" text-anchor="middle" font-size="26" class="lc-amber">2:40</text>
          <text x="170" y="212" text-anchor="middle" font-size="12" class="lc-amber">镜中看到 2:40</text>
          <line x1="270" y1="118" x2="360" y2="118" class="lc-blue-s lc-arrow" marker-end="url(#p8-blue)"/>
          <text x="315" y="104" text-anchor="middle" font-size="12" class="lc-blue">对称</text>
          <text x="315" y="140" text-anchor="middle" font-size="11" class="lc-muted">12:00 − 2:40</text>
          <circle cx="470" cy="118" r="74" class="lc-panel" stroke-width="4"/>
          <text x="470" y="64" text-anchor="middle" font-size="12" class="lc-muted">实际时间</text>
          <text x="470" y="124" text-anchor="middle" font-size="26" class="lc-green">9:20</text>
          <text x="470" y="212" text-anchor="middle" font-size="12" class="lc-green">像与物等大，虚像</text>`)
      }
    },
    {
      key: 'p8-optics-topic-t3',
      label: '例 3 · 折射规律与角度变化',
      panel: {
        title: '例 3（折射规律与角度变化）',
        quizTitle: '光从空气斜射入水中，入射角为 40°，折射角____（选填“大于”“小于”或“等于”）40°；若入射角增大到 60°，折射角将____（选填“增大”“减小”或“不变”）。',
        options: [
          { key: 'A', text: '小于；增大' },
          { key: 'B', text: '大于；增大' },
          { key: 'C', text: '小于；不变' },
          { key: 'D', text: '等于；减小' }
        ],
        answer: 'A',
        wrongTip: '空气斜射入水，折射角小于入射角；入射角增大时折射角随之增大，但始终小于入射角。',
        rightTip: '空气入水折射角小于 40°；入射角增大到 60°，折射角也增大但仍小于 60°，选 A。',
        answerText: '小于；增大',
        analysis: '光从空气斜射入水中时，折射光线向法线偏折，折射角小于入射角，所以入射角为 40° 时折射角小于 40°；根据折射规律，入射角增大时折射角也随之增大，所以入射角增大到 60° 时折射角将增大，但仍小于入射角 60°。B 选项把角的大小关系弄反，C、D 选项对折射角随入射角变化的规律判断错误。',
        steps: [
          '①空气斜射入水：折射角小于入射角，第一空填“小于”。',
          '②入射角增大时折射角随之增大，第二空填“增大”。',
          '③入射角为 60° 时折射角增大但仍小于 60°。',
          '④两空为“小于”“增大”，选 A。'
        ],
        method: '折射规律：三线共面、两线分居、空气中角大；入射角增大折射角增大；垂直入射时入射角 = 折射角 = 0°，方向不变；折射现象中光路可逆。作图时法线画虚线，折射光线与入射光线分居法线两侧。',
        diagramLabel: '空气斜射入水：折射角小于入射角，入射角增大折射角增大',
        diagram: svg(`${BG}
          <rect x="60" y="30" width="520" height="96" class="lc-panel" opacity="0.35"/>
          <rect x="60" y="126" width="520" height="94" class="lc-blue" opacity="0.16"/>
          <line x1="60" y1="126" x2="580" y2="126" class="lc-axis" stroke-width="3"/>
          <text x="88" y="52" font-size="12" class="lc-muted">空气</text>
          <text x="88" y="206" font-size="12" class="lc-blue">水</text>
          <line x1="300" y1="36" x2="300" y2="214" class="lc-muted" stroke-dasharray="6 5" stroke-width="2"/>
          <text x="310" y="50" font-size="12" class="lc-muted">法线</text>
          <line x1="150" y1="62" x2="300" y2="126" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8-amber)"/>
          <line x1="300" y1="126" x2="390" y2="198" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#p8-green)"/>
          <text x="270" y="96" font-size="12" class="lc-amber">40°</text>
          <text x="274" y="170" font-size="12" class="lc-green">&lt;40°</text>
          <line x1="180" y1="40" x2="300" y2="126" class="lc-purple-s lc-arrow" stroke-dasharray="5 4" marker-end="url(#p8-purple)"/>
          <line x1="300" y1="126" x2="430" y2="205" class="lc-purple-s lc-arrow" stroke-dasharray="5 4" marker-end="url(#p8-purple)"/>
          <text x="244" y="64" font-size="12" class="lc-purple">60°</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lc-text">入射角增大：折射角随之增大，但仍小于入射角</text>`)
      }
    },
    {
      key: 'p8-optics-topic-t4',
      label: '例 4 · 光现象实验探究',
      panel: {
        title: '例 4（光现象实验辨析）',
        quizTitle: '下列关于光现象实验的说法正确的是（　　）',
        options: [
          { key: 'A', text: '平面镜成像实验中，玻璃板应倾斜放置在桌面上' },
          { key: 'B', text: '光的反射定律实验中，硬纸板沿法线折转后看不到反射光，说明三线共面' },
          { key: 'C', text: '光的折射实验中，向水中加牛奶是为了增大折射角' },
          { key: 'D', text: '小孔成像实验中，像的形状与小孔的形状有关' }
        ],
        answer: 'B',
        wrongTip: '逐项回忆每个实验的操作目的：玻璃板竖直、折转纸板验证三线共面、加牛奶显示光路、小孔成像形状由物体决定。',
        rightTip: '折转纸板看不到反射光说明反射光线、入射光线和法线在同一平面内，选 B。',
        answerText: 'B（折转纸板验证三线共面）',
        analysis: '平面镜成像实验中玻璃板应与桌面垂直放置，倾斜时像与镜后蜡烛不能重合，A 错误；光的反射定律实验中，硬纸板沿法线折转后看不到反射光线，说明反射光线、入射光线和法线在同一平面内，B 正确；光的折射实验中向水中加少量牛奶是为了发生漫反射、显示光的传播路径，不是为了增大折射角，C 错误；小孔成像中像的形状由物体的形状决定，与小孔的形状无关，D 错误。',
        steps: [
          '①玻璃板应垂直桌面，倾斜时无法与像重合，A 错误。',
          '②折转纸板看不到反射光，说明三线共面，B 正确。',
          '③加牛奶是为了显示光路，C 错误。',
          '④小孔成像形状与孔无关，D 错误，选 B。'
        ],
        method: '光现象实验常用方法：显示光路——硬纸板粗糙表面漫反射、水中加牛奶或空气中喷烟雾；等效替代——用未点燃蜡烛代替像；验证三线共面——折转纸板；检验虚像——光屏不能承接；多次实验——寻找普遍规律。',
        diagramLabel: '光现象实验：玻璃板成像、折转纸板、小孔成像',
        diagram: svg(`${BG}
          <rect x="40" y="60" width="170" height="120" rx="10" class="lc-panel" stroke-width="2"/>
          <line x1="125" y1="74" x2="125" y2="166" class="lc-blue-s" stroke-width="3"/>
          <rect x="68" y="126" width="12" height="36" rx="3" class="lc-amber"/>
          <ellipse cx="74" cy="120" rx="6" ry="9" class="lc-red"/>
          <rect x="170" y="126" width="12" height="36" rx="3" class="lc-green"/>
          <text x="125" y="196" text-anchor="middle" font-size="11" class="lc-muted">玻璃板垂直桌面</text>
          <rect x="235" y="60" width="170" height="120" rx="10" class="lc-panel" stroke-width="2"/>
          <line x1="320" y1="150" x2="280" y2="88" class="lc-amber-s lc-arrow" marker-end="url(#p8-amber)"/>
          <line x1="320" y1="150" x2="380" y2="88" class="lc-purple-s lc-arrow" marker-end="url(#p8-purple)"/>
          <line x1="320" y1="80" x2="320" y2="160" class="lc-muted" stroke-dasharray="5 4"/>
          <text x="320" y="196" text-anchor="middle" font-size="11" class="lc-muted">折转纸板：三线共面</text>
          <rect x="430" y="60" width="170" height="120" rx="10" class="lc-panel" stroke-width="2"/>
          <line x1="470" y1="120" x2="560" y2="120" class="lc-muted" stroke-width="3"/>
          <rect x="512" y="112" width="6" height="16" fill="#0b1220" class="lc-muted"/>
          <line x1="470" y1="102" x2="515" y2="116" class="lc-green-s" marker-end="url(#p8-green)"/>
          <line x1="470" y1="138" x2="515" y2="124" class="lc-red-s" marker-end="url(#p8-red)"/>
          <line x1="520" y1="104" x2="560" y2="118" class="lc-green-s"/>
          <line x1="520" y1="136" x2="560" y2="122" class="lc-red-s"/>
          <text x="515" y="196" text-anchor="middle" font-size="11" class="lc-muted">小孔成像：倒立实像</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lc-text">实验操作与目的要一一对应</text>`)
      }
    }
  ]
}
