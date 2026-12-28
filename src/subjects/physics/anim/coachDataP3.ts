import type { CoachTab } from './coachKit'
import { svg, BG } from './coachKit'

export const coachDataP3: Record<string, CoachTab[]> = {
  'gravity-elastic': [
    {
      key: 'ge-gravity',
      label: '例 1 · 重力与重心',
      panel: {
        title: '例 1（多选）',
        quizTitle: '关于重力和重心，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '重力是由于地球吸引而使物体受到的力，方向总是竖直向下' },
          { key: 'B', text: '重心是物体所受重力的等效作用点，重心一定在物体上' },
          { key: 'C', text: '形状规则、质量分布均匀的物体，重心在它的几何中心上' },
          { key: 'D', text: '把物体从赤道移到北极，物体所受的重力不变' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: '重心是等效作用点，不一定在物体上；g 随纬度和高度变化。',
        rightTip: '重力方向竖直向下；重心不一定在物体上（如圆环）；形状规则质量分布均匀的物体重心在几何中心；赤道到北极 g 变大，重力变大。',
        answerText: 'AC',
        analysis:
          '重力是由于地球吸引而使物体受到的力，方向总是竖直向下，A 正确；重心是重力的等效作用点，不一定在物体上，例如均匀圆环的重心在圆心，B 错误；形状规则、质量分布均匀的物体，重心在几何中心，C 正确；从赤道移到北极，重力加速度 g 增大，物体质量不变，重力 G = mg 增大，D 错误。',
        steps: [
          '① 明确重力方向：总是竖直向下（指向地心附近），不是垂直向下。',
          '② 重心是等效作用点，与质量分布和形状有关，不一定在物体上，举圆环反例，B 错。',
          '③ 形状规则且质量分布均匀时重心在几何中心，C 对。',
          '④ g 随纬度升高而增大，赤道到北极 g 变大，重力变大，D 错。'
        ],
        method: '重力方向口诀“竖直向下”；重心位置由质量分布和形状决定，可通过“悬挂法”或“支撑法”寻找，不一定在物体上；重力大小 G = mg，随 g 变化而变化。',
        formula: 'G = mg（g 随纬度、高度变化）',
        diagramLabel: '重力竖直向下与圆环重心',
        diagram: svg(`${BG}
          <rect x="70" y="80" width="140" height="80" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="140" y="116" text-anchor="middle" font-size="13" class="lc-text">物体</text>
          <circle cx="140" cy="120" r="5" class="lc-dot"/>
          <line x1="140" y1="125" x2="140" y2="196" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="152" y="176" font-size="12" class="lc-amber">G = mg 竖直向下</text>
          <text x="140" y="66" text-anchor="middle" font-size="12" class="lc-muted">重心是等效作用点</text>
          <line x1="320" y1="50" x2="320" y2="190" class="lc-grid" stroke-width="1"/>
          <circle cx="470" cy="115" r="52" fill="none" class="lc-blue-s" stroke-width="10" opacity="0.8"/>
          <circle cx="470" cy="115" r="6" class="lc-dot"/>
          <text x="470" y="84" text-anchor="middle" font-size="12" class="lc-blue">圆环</text>
          <text x="470" y="190" text-anchor="middle" font-size="12" class="lc-text">重心在圆心，不在物体上</text>`)
      }
    },
    {
      key: 'ge-elastic',
      label: '例 2 · 弹力有无与方向',
      panel: {
        title: '例 2（多选）',
        quizTitle: '关于弹力的产生与方向，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '书放在水平桌面上，书受到支持力是因为桌面发生了微小形变' },
          { key: 'B', text: '放在水平桌面上的书对桌面的压力就是书受到的重力' },
          { key: 'C', text: '轻绳对物体的拉力方向沿绳指向绳收缩的方向' },
          { key: 'D', text: '轻杆对物体的弹力一定沿杆的方向' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: '压力是弹力，与重力性质不同、施力物体不同；轻杆的弹力不一定沿杆。',
        rightTip: '弹力由施力物体形变产生；压力与重力只是大小有时相等，不是同一个力；绳拉力沿绳；杆可提供任意方向的弹力。',
        answerText: 'AC',
        analysis:
          '书受到的支持力是桌面发生微小形变后恢复原状对书产生的弹力，A 正确；书对桌面的压力是弹力，施力物体是书、受力物体是桌面，而重力的施力物体是地球、受力物体是书，二者性质不同，只是大小相等，B 错误；轻绳只能被拉伸，拉力沿绳指向绳收缩的方向，C 正确；轻杆可以发生弯曲形变，弹力不一定沿杆方向（如固定在墙上的水平杆挂重物，杆对重物的弹力竖直向上），D 错误。',
        steps: [
          '① 弹力的产生条件：相互接触且发生弹性形变，施力物体发生形变。',
          '② 支持力是桌面的形变产生的，A 对；压力与重力性质、施力物体均不同，B 错。',
          '③ 轻绳只能受拉，拉力沿绳指向收缩方向，C 对。',
          '④ 轻杆能承受拉伸、压缩和弯曲，弹力方向需由平衡条件或运动状态判断，D 错。'
        ],
        method: '判断弹力有无可用“假设法”：假设撤去接触物，看研究对象运动状态是否改变；弹力方向：面面垂直接触面，绳沿绳，杆不一定沿杆（活杆/铰链杆沿杆，固定杆需平衡条件判断）。',
        diagramLabel: '支持力、绳拉力与杆的弹力方向',
        diagram: svg(`${BG}
          <line x1="60" y1="170" x2="240" y2="170" class="lc-axis" stroke-width="3"/>
          <rect x="110" y="120" width="80" height="48" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="150" y="148" text-anchor="middle" font-size="12" fill="#0b1220">书</text>
          <line x1="150" y1="164" x2="150" y2="112" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="162" y="108" font-size="12" class="lc-green">支持力（桌面形变）</text>
          <line x1="300" y1="40" x2="300" y2="190" class="lc-grid" stroke-width="1"/>
          <line x1="360" y1="40" x2="360" y2="120" class="lc-amber-s" stroke-width="3"/>
          <circle cx="360" cy="132" r="16" class="lc-ball"/>
          <line x1="360" y1="116" x2="360" y2="62" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="374" y="86" font-size="12" class="lc-amber">绳拉力沿绳</text>
          <line x1="500" y1="150" x2="500" y2="70" class="lc-green-s" stroke-width="4"/>
          <rect x="440" y="150" width="120" height="16" rx="4" class="lc-panel" stroke-width="1.5"/>
          <circle cx="500" cy="70" r="14" class="lc-ball"/>
          <line x1="500" y1="84" x2="500" y2="136" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="516" y="120" font-size="12" class="lc-green">杆弹力可竖直向上</text>`)
      }
    },
    {
      key: 'ge-hooke',
      label: '例 3 · 胡克定律计算',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一轻弹簧原长 L₀ = 10 cm，悬挂 G = 2 N 的重物静止时弹簧长度 L = 14 cm（在弹性限度内）。该弹簧的劲度系数 k 及改挂 G′ = 3 N 重物静止时的弹簧长度 L′ 分别为（　　）',
        options: [
          { key: 'A', text: 'k = 50 N/m，L′ = 16 cm' },
          { key: 'B', text: 'k = 50 N/m，L′ = 18 cm' },
          { key: 'C', text: 'k = 14.3 N/m，L′ = 21 cm' },
          { key: 'D', text: 'k = 200 N/m，L′ = 11.5 cm' }
        ],
        answer: 'A',
        wrongTip: 'x 是形变量 L − L₀，不是弹簧长度；先由 F = kx 求 k，再求新形变量。',
        rightTip: 'x = 14 − 10 = 4 cm = 0.04 m，k = 2/0.04 = 50 N/m；x′ = 3/50 = 0.06 m = 6 cm，L′ = 10 + 6 = 16 cm。',
        answerText: 'A',
        analysis:
          '悬挂 2 N 重物静止时，弹簧弹力 F = G = 2 N，形变量 x = L − L₀ = 14 cm − 10 cm = 4 cm = 0.04 m。由胡克定律 F = kx 得 k = F/x = 2/0.04 N/m = 50 N/m。改挂 3 N 重物静止时，弹力 F′ = 3 N，形变量 x′ = F′/k = 3/50 m = 0.06 m = 6 cm，弹簧长度 L′ = L₀ + x′ = 10 cm + 6 cm = 16 cm，A 正确。',
        steps: [
          '① 明确静止时弹力等于重物重力：F = G = 2 N。',
          '② 求形变量 x = L − L₀ = 14 cm − 10 cm = 4 cm = 0.04 m。',
          '③ 由 F = kx 求劲度系数：k = 2 ÷ 0.04 = 50 N/m。',
          '④ 改挂 3 N：x′ = 3 ÷ 50 = 0.06 m = 6 cm，L′ = 10 + 6 = 16 cm。'
        ],
        method: '胡克定律 F = kx 中 x 是形变量（伸长量或压缩量），不是弹簧总长；同一弹簧 k 不变。解题先统一单位为米，再分清“形变量”与“弹簧长度”。',
        formula: 'F = kx = k(L − L₀)；k 由弹簧本身决定',
        diagramLabel: '弹簧原长、伸长量与胡克定律',
        diagram: svg(`${BG}
          <line x1="90" y1="34" x2="230" y2="34" class="lc-axis" stroke-width="4"/>
          <path d="M160,34 l0,16 l-14,8 l28,10 l-28,10 l28,10 l-28,10 l28,10 l-14,8 l0,16" fill="none" class="lc-blue-s" stroke-width="3"/>
          <rect x="128" y="152" width="64" height="34" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="160" y="174" text-anchor="middle" font-size="12" fill="#0b1220">2 N</text>
          <text x="250" y="110" font-size="12" class="lc-text">L₀ = 10 cm</text>
          <text x="250" y="136" font-size="12" class="lc-amber">L = 14 cm，x = 4 cm</text>
          <line x1="390" y1="40" x2="390" y2="190" class="lc-grid" stroke-width="1"/>
          <text x="440" y="72" font-size="12" class="lc-text">k = F / x = 2 N ÷ 0.04 m = 50 N/m</text>
          <text x="440" y="108" font-size="12" class="lc-blue">挂 3 N：x′ = 3 / 50 = 0.06 m = 6 cm</text>
          <text x="440" y="144" font-size="12" class="lc-amber">L′ = L₀ + x′ = 10 + 6 = 16 cm</text>
          <text x="440" y="180" font-size="12" class="lc-muted">x 是形变量，不是弹簧长度</text>`)
      }
    }
  ],
  'hooke-law': [
    {
      key: 'hk-procedure',
      label: '例 1 · 实验操作与注意事项',
      panel: {
        title: '例 1（多选）',
        quizTitle: '在“探究弹簧弹力与形变量的关系”实验中，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '弹簧应竖直悬挂，先测出弹簧原长 L₀' },
          { key: 'B', text: '逐次改变钩码个数，待弹簧静止稳定后再读数' },
          { key: 'C', text: '挂上钩码后应尽快在弹簧仍在振动时读数，以减小误差' },
          { key: 'D', text: '所挂钩码不能过多，应保证弹簧在弹性限度内' }
        ],
        answer: 'ABD',
        multiple: true,
        wrongTip: '读数必须在弹簧静止稳定后进行；超过弹性限度后 F = kx 不再成立。',
        rightTip: '竖直悬挂测原长、静止后读数、不超弹性限度，均正确；振动时读数误差大，C 错误。',
        answerText: 'ABD',
        analysis:
          '实验时弹簧竖直悬挂，用刻度尺测出不挂钩码时的原长 L₀，A 正确；逐次增加钩码，每次待弹簧静止稳定后读出弹簧长度并记录弹力，B 正确、C 错误；钩码过多会使弹簧超过弹性限度，弹力与形变量不再成正比，D 正确。',
        steps: [
          '① 明确实验目的：探究弹簧弹力 F 与形变量 x 的正比关系。',
          '② 弹簧竖直悬挂，测原长 L₀；每次挂钩码后要等弹簧静止再读数。',
          '③ 钩码重力作为弹簧弹力（静止时二力平衡），逐次记录 F 和弹簧长度 L，计算 x = L − L₀。',
          '④ 必须在弹性限度内测量，否则 F-x 图线后段会弯曲。'
        ],
        method: '实验操作要点：竖直悬挂、静止读数、不超限度、多测几组；数据用图像法处理，让尽量多的点落在直线上，不在直线上的点均匀分布在两侧。',
        diagramLabel: '竖直悬挂弹簧与刻度尺读数',
        diagram: svg(`${BG}
          <line x1="120" y1="34" x2="220" y2="34" class="lc-axis" stroke-width="4"/>
          <path d="M170,34 l0,14 l-12,8 l24,10 l-24,10 l24,10 l-24,10 l24,10 l-12,8 l0,14" fill="none" class="lc-blue-s" stroke-width="3"/>
          <rect x="138" y="152" width="64" height="30" rx="6" class="lc-blue" opacity="0.85"/>
          <text x="170" y="172" text-anchor="middle" font-size="12" fill="#0b1220">钩码</text>
          <rect x="260" y="50" width="26" height="150" rx="4" class="lc-panel" stroke-width="1.5"/>
          ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="260" y1="${64 + i * 24}" x2="${i % 2 === 0 ? 296 : 282}" y2="${64 + i * 24}" class="lc-grid" stroke-width="1.5"/>`).join('')}
          <line x1="204" y1="98" x2="260" y2="98" class="lc-amber-s lc-dash" stroke-width="1.5"/>
          <text x="330" y="88" font-size="12" class="lc-blue">原长 L₀（不挂钩码）</text>
          <text x="330" y="122" font-size="12" class="lc-amber">挂 n 个钩码静止：F = n·mg</text>
          <text x="330" y="156" font-size="12" class="lc-text">形变量 x = L − L₀</text>
          <text x="330" y="192" font-size="12" class="lc-muted">视线正对刻度，静止后读数</text>`)
      }
    },
    {
      key: 'hk-graph',
      label: '例 2 · F-x 图像求劲度系数',
      panel: {
        title: '例 2（单选）',
        quizTitle: '某同学根据实验数据作出弹簧的 F-x 图像，图线为过原点的倾斜直线，经过点（0.02 m，1.0 N）和（0.08 m，4.0 N）。该弹簧的劲度系数为（　　）',
        options: [
          { key: 'A', text: '25 N/m' },
          { key: 'B', text: '50 N/m' },
          { key: 'C', text: '0.02 N/m' },
          { key: 'D', text: '100 N/m' }
        ],
        answer: 'B',
        wrongTip: 'F-x 图像的斜率表示劲度系数 k，取图线上相距较远的两点求斜率。',
        rightTip: 'k = (4.0 − 1.0)/(0.08 − 0.02) = 3.0/0.06 = 50 N/m。',
        answerText: 'B',
        analysis:
          '由胡克定律 F = kx 可知，F-x 图像为过原点的直线时，图线斜率等于弹簧的劲度系数 k。取图线上相距较远的两点 (0.02 m, 1.0 N) 和 (0.08 m, 4.0 N)，则 k = ΔF/Δx = (4.0 − 1.0)/(0.08 − 0.02) N/m = 3.0/0.06 N/m = 50 N/m，B 正确。',
        steps: [
          '① 看清坐标轴：纵轴为弹力 F，横轴为形变量 x。',
          '② 图线为过原点的倾斜直线，说明 F 与 x 成正比，符合胡克定律。',
          '③ 斜率 k = ΔF/Δx，选取图线上相距较远的两点 (0.02, 1.0) 和 (0.08, 4.0)。',
          '④ 计算 k = (4.0 − 1.0)/(0.08 − 0.02) = 50 N/m。'
        ],
        method: 'F-x 图像斜率 k = ΔF/Δx，单位是 N/m；求斜率时取直线上相距较远的两点，不能只取一组数据代入 F = kx。若横轴为弹簧长度 L，则图线斜率仍为 k，但横截距为原长 L₀。',
        formula: 'k = ΔF/Δx（F-x 图像斜率）',
        diagramLabel: 'F-x 图像：过原点直线，斜率即劲度系数',
        diagram: svg(`${BG}
          <line x1="90" y1="180" x2="560" y2="180" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="90" y1="180" x2="90" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="572" y="184" font-size="12" class="lc-text">x/m</text>
          <text x="80" y="34" text-anchor="end" font-size="12" class="lc-text">F/N</text>
          <line x1="90" y1="180" x2="470" y2="50" class="lc-blue-s" stroke-width="3"/>
          <line x1="165" y1="153" x2="165" y2="180" class="lc-grid lc-dash" stroke-width="1.5"/>
          <line x1="355" y1="91" x2="355" y2="180" class="lc-grid lc-dash" stroke-width="1.5"/>
          <circle cx="165" cy="153" r="5" class="lc-dot"/>
          <circle cx="355" cy="91" r="5" class="lc-dot"/>
          <text x="165" y="198" text-anchor="middle" font-size="11" class="lc-text">0.02</text>
          <text x="355" y="198" text-anchor="middle" font-size="11" class="lc-text">0.08</text>
          <text x="112" y="153" text-anchor="end" font-size="11" class="lc-text">1.0</text>
          <text x="112" y="91" text-anchor="end" font-size="11" class="lc-text">4.0</text>
          <line x1="355" y1="91" x2="395" y2="91" class="lc-amber-s" stroke-width="2"/>
          <line x1="355" y1="91" x2="355" y2="153" class="lc-amber-s" stroke-width="2"/>
          <text x="430" y="112" font-size="12" class="lc-amber">k = ΔF/Δx</text>
          <text x="430" y="140" font-size="12" class="lc-amber">= 3.0 / 0.06 = 50 N/m</text>`)
      }
    },
    {
      key: 'hk-error',
      label: '例 3 · 图像截距与误差分析',
      panel: {
        title: '例 3（单选）',
        quizTitle: '某同学实验时得到 F-x 图线不过原点，与 x 轴交于正半轴上的 x₀ 处，图线仍为倾斜直线。造成这一结果的原因可能是（　　）',
        options: [
          { key: 'A', text: '弹簧原长 L₀ 的测量值偏小' },
          { key: 'B', text: '弹簧原长 L₀ 的测量值偏大' },
          { key: 'C', text: '所挂钩码的总质量偏大' },
          { key: 'D', text: '弹簧超过了弹性限度' }
        ],
        answer: 'A',
        wrongTip: 'x = L − L₀测；若 L₀测偏小，则算出的 x 偏大，F = 0 时图线对应 x > 0。',
        rightTip: 'F = 0 时真实形变量为零，但记录到的 x = L₀真 − L₀测 = x₀ > 0，说明 L₀测偏小，A 正确。',
        answerText: 'A',
        analysis:
          '由 F = kx 知 F-x 图线应为过原点的直线。记录形变量为 x = L − L₀测。若弹簧原长测量值 L₀测 偏小，则同一长度 L 对应的记录形变量 x 比真实形变量偏大。当 F = 0 时，真实形变量为 0，弹簧长度 L = L₀真，记录到的 x₀ = L₀真 − L₀测 > 0，图线与 x 轴交于正半轴，A 正确；若 L₀测偏大，图线与 x 轴交于负半轴，或与 F 轴交于负半轴，B 错误；钩码质量偏大只改变数据点位置，不会使图线偏离原点；超过弹性限度则图线后段弯曲，不是直线。',
        steps: [
          '① 明确横轴 x = L − L₀测 是记录形变量，实验要求 F = kx 过原点。',
          '② 若 L₀测偏小，则 x记录 = L − L₀测 比真实形变量偏大。',
          '③ 当 F = 0 时，真实形变量为 0，记录 x = L₀真 − L₀测 = x₀ > 0，图线与 x 轴正半轴相交。',
          '④ 图线斜率仍为 k，说明只是原长测量误差，A 正确。'
        ],
        method: '图像截距分析：先写出坐标轴物理量与记录量的表达式，再分析测量误差如何平移图线；斜率不变说明劲度系数测量准确，截距异常多来自原长测量或弹簧自重等因素。',
        diagramLabel: 'F-x 图线与 x 轴正半轴相交',
        diagram: svg(`${BG}
          <line x1="100" y1="175" x2="560" y2="175" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <line x1="100" y1="175" x2="100" y2="35" class="lc-axis" stroke-width="2" marker-end="url(#lca-axis)"/>
          <text x="572" y="179" font-size="12" class="lc-text">x/m</text>
          <text x="90" y="34" text-anchor="end" font-size="12" class="lc-text">F/N</text>
          <line x1="180" y1="175" x2="480" y2="55" class="lc-blue-s" stroke-width="3"/>
          <circle cx="180" cy="175" r="6" class="lc-amber"/>
          <text x="180" y="200" text-anchor="middle" font-size="12" class="lc-amber">x₀ > 0</text>
          <line x1="100" y1="175" x2="180" y2="175" class="lc-orange-s" stroke-width="2"/>
          <text x="360" y="118" font-size="12" class="lc-blue">图线仍为直线，斜率不变 → k 准确</text>
          <text x="360" y="148" font-size="12" class="lc-muted">L₀ 测量值偏小导致 x 记录值偏大</text>
          <text x="360" y="196" font-size="12" class="lc-text">若超过弹性限度，后段图线会弯曲</text>`)
      }
    }
  ],
  friction: [
    {
      key: 'fr-static',
      label: '例 1 · 静摩擦力的大小与方向',
      panel: {
        title: '例 1（单选）',
        quizTitle: '质量 m = 2 kg 的物块放在水平地面上，与地面间的最大静摩擦力为 6 N，动摩擦因数 μ = 0.25，g 取 10 m/s²。现用 4 N 的水平拉力拉物块，物块保持静止，则物块受到的摩擦力（　　）',
        options: [
          { key: 'A', text: '大小为 4 N，方向与拉力方向相反' },
          { key: 'B', text: '大小为 5 N，方向与拉力方向相反' },
          { key: 'C', text: '大小为 6 N，方向与拉力方向相反' },
          { key: 'D', text: '大小为 0' }
        ],
        answer: 'A',
        wrongTip: '物块静止，受静摩擦力，不能用 f = μN 计算，应根据二力平衡求。',
        rightTip: '水平方向拉力与静摩擦力平衡，f = F = 4 N < 6 N，物块静止，方向与拉力相反。',
        answerText: 'A',
        analysis:
          '物块在水平方向受拉力 F = 4 N 和静摩擦力 f。由于 4 N 小于最大静摩擦力 6 N，物块保持静止，处于平衡状态，水平方向合力为零，所以 f = F = 4 N，方向与拉力方向相反，A 正确。f = μN = 0.25 × 20 N = 5 N 是滑动摩擦力大小，物块并没有滑动，不能套用，B 错误；静摩擦力随拉力变化，不一定等于最大静摩擦力，C 错误；物块受拉力而静止，必有静摩擦力平衡，D 错误。',
        steps: [
          '① 判断运动状态：物块静止 → 受静摩擦力，不能用 f = μN。',
          '② 对物块水平方向受力分析：拉力 F 与静摩擦力 f。',
          '③ 由平衡条件得 f = F = 4 N，方向与拉力相反。',
          '④ 检验：4 N < 最大静摩擦力 6 N，假设成立，物块确实静止。'
        ],
        method: '静摩擦力大小由平衡条件或牛顿第二定律决定（“被动”变化），范围 0 < f ≤ fmax；滑动摩擦力才用 f = μN。先判断物体是否滑动，再选择计算方法。',
        formula: '静止：f静 = 外力（平衡）；滑动：f滑 = μN',
        diagramLabel: '物块在水平拉力下静止，静摩擦力与拉力平衡',
        diagram: svg(`${BG}
          <line x1="60" y1="170" x2="580" y2="170" class="lc-axis" stroke-width="3"/>
          <rect x="230" y="110" width="120" height="60" rx="10" class="lc-blue" opacity="0.85"/>
          <text x="290" y="146" text-anchor="middle" font-size="13" fill="#0b1220">m = 2 kg</text>
          <line x1="350" y1="140" x2="470" y2="140" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="410" y="124" text-anchor="middle" font-size="12" class="lc-green">F = 4 N</text>
          <line x1="230" y1="140" x2="140" y2="140" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="170" y="124" text-anchor="middle" font-size="12" class="lc-red">f静 = 4 N</text>
          <text x="320" y="204" text-anchor="middle" font-size="12" class="lc-amber">静止：f静 = F = 4 N &lt; fmax = 6 N（不能用 μN）</text>`)
      }
    },
    {
      key: 'fr-sliding',
      label: '例 2 · 滑动摩擦力（N ≠ mg）',
      panel: {
        title: '例 2（单选）',
        quizTitle: '用水平力 F = 20 N 把质量 m = 2 kg 的物体压在竖直粗糙墙壁上，物体沿墙壁下滑，物体与墙壁间的动摩擦因数 μ = 0.2，g 取 10 m/s²。物体下滑过程中受到的滑动摩擦力（　　）',
        options: [
          { key: 'A', text: '大小为 4 N，方向竖直向上' },
          { key: 'B', text: '大小为 4 N，方向竖直向下' },
          { key: 'C', text: '大小为 10 N，方向竖直向上' },
          { key: 'D', text: '大小为 20 N，方向竖直向上' }
        ],
        answer: 'A',
        wrongTip: '正压力 N 等于水平推力 F = 20 N，不是重力 mg；方向与相对墙壁的运动方向相反。',
        rightTip: 'N = F = 20 N，f = μN = 0.2×20 = 4 N；物体下滑，相对墙向下运动，摩擦力竖直向上。',
        answerText: 'A',
        analysis:
          '物体沿竖直墙壁下滑，水平方向受推力 F 和墙壁的支持力 N，由水平方向受力平衡得正压力 N = F = 20 N。滑动摩擦力大小 f = μN = 0.2 × 20 N = 4 N。物体相对墙壁向下运动，滑动摩擦力方向与相对运动方向相反，即竖直向上，A 正确。重力 mg = 20 N 与正压力无关，不能把 N 当成 mg；摩擦力大小也不是 10 N 或 20 N。',
        steps: [
          '① 明确正压力 N：水平方向 F 与 N 平衡，N = F = 20 N，与重力无关。',
          '② 代入 f = μN = 0.2 × 20 N = 4 N。',
          '③ 判断方向：物体相对墙壁向下滑动，滑动摩擦力竖直向上。',
          '④ 注意物体还受重力 mg = 20 N 竖直向下，合外力向下，物体加速下滑。'
        ],
        method: '滑动摩擦力 f = μN 中 N 是接触面间的正压力（垂直于接触面的压力），需由垂直方向受力分析求出，不一定等于重力；方向与“相对运动”方向相反，不是与对地运动方向相反。',
        formula: 'f = μN；N 由垂直于接触面方向的平衡或牛顿第二定律求',
        diagramLabel: '物体被压在竖直墙上下滑时的受力',
        diagram: svg(`${BG}
          <line x1="320" y1="30" x2="320" y2="190" class="lc-axis" stroke-width="5"/>
          ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="320" y1="${44 + i * 22}" x2="336" y2="${34 + i * 22}" class="lc-grid" stroke-width="1.5"/>`).join('')}
          <rect x="200" y="60" width="120" height="80" rx="10" class="lc-blue" opacity="0.85"/>
          <text x="260" y="106" text-anchor="middle" font-size="13" fill="#0b1220">m = 2 kg</text>
          <line x1="120" y1="88" x2="196" y2="88" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="120" y="72" text-anchor="middle" font-size="12" class="lc-green">F = 20 N</text>
          <line x1="320" y1="130" x2="248" y2="130" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="252" y="152" text-anchor="middle" font-size="12" class="lc-red">N = 20 N</text>
          <line x1="222" y1="60" x2="222" y2="22" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="360" y="48" font-size="12" class="lc-amber">f = μN = 4 N（向上）</text>
          <line x1="260" y1="140" x2="260" y2="205" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="274" y="180" font-size="12" class="lc-blue">mg = 20 N（向下）</text>
          <text x="360" y="128" font-size="12" class="lc-muted">水平平衡 N = F = 20 N</text>
          <text x="360" y="160" font-size="12" class="lc-muted">下滑：摩擦力竖直向上</text>`)
      }
    },
    {
      key: 'fr-direction',
      label: '例 3 · 摩擦力方向与动力',
      panel: {
        title: '例 3（多选）',
        quizTitle: '关于摩擦力，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '滑动摩擦力的方向一定与物体的运动方向相反' },
          { key: 'B', text: '静止的物体也可能受到滑动摩擦力' },
          { key: 'C', text: '摩擦力可以是物体运动的动力' },
          { key: 'D', text: '摩擦力的方向可能与物体的运动方向相同' }
        ],
        answer: 'BCD',
        multiple: true,
        wrongTip: '摩擦力方向看“相对运动（趋势）”，与对地运动方向可能相同也可能相反。',
        rightTip: '静止的地面受滑动摩擦；传送带上加速的物体受与运动同向的摩擦力作为动力，B、C、D 正确；A 太绝对。',
        answerText: 'BCD',
        analysis:
          '滑动摩擦力方向与物体相对接触面的运动方向相反，不一定与物体对地运动方向相反。例如物块在静止地面上滑动，地面相对物块运动，地面受到滑动摩擦力，地面相对地面静止却受滑动摩擦力，B 正确。传送带加速带动物块时，物块相对传送带向后运动，受到向前的滑动摩擦力，与物块运动方向相同，是动力，C、D 正确。A 说法错误。',
        steps: [
          '① 区分“对地运动”和“相对运动”：摩擦力方向与相对运动（趋势）方向相反。',
          '② 举例：静止地面被物块摩擦，地面受滑动摩擦力但仍静止，B 对。',
          '③ 举传送带加速物块：摩擦力向前，与物块对地运动同向，是动力，C、D 对。',
          '④ A 中“一定”错误。'
        ],
        method: '判断摩擦力方向三步：先找受力物体和接触面；再判断受力物体相对接触面的运动或趋势方向；最后取反。摩擦力可以是阻力也可以是动力，人生走路、汽车驱动轮受的静摩擦力都是动力。',
        diagramLabel: '传送带上加速物块：摩擦力向前作为动力',
        diagram: svg(`${BG}
          <rect x="70" y="128" width="500" height="26" rx="13" class="lc-panel" stroke-width="2"/>
          <circle cx="110" cy="141" r="22" class="lc-grid" stroke-width="4"/>
          <circle cx="530" cy="141" r="22" class="lc-grid" stroke-width="4"/>
          <rect x="250" y="74" width="110" height="54" rx="8" class="lc-blue" opacity="0.85"/>
          <text x="305" y="106" text-anchor="middle" font-size="12" fill="#0b1220">物块</text>
          <line x1="305" y1="66" x2="410" y2="66" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="358" y="54" text-anchor="middle" font-size="12" class="lc-green">v（对地向前）</text>
          <line x1="250" y1="96" x2="170" y2="96" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="150" y="62" text-anchor="middle" font-size="12" class="lc-amber">相对带向后</text>
          <line x1="360" y1="104" x2="440" y2="104" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="444" y="108" font-size="12" class="lc-red">f 向前（动力）</text>
          <text x="320" y="196" text-anchor="middle" font-size="12" class="lc-text">物块相对传送带向后 → 摩擦力向前，与对地运动同向</text>`)
      }
    }
  ],
  'force-composition': [
    {
      key: 'fc-range',
      label: '例 1 · 两个力的合力范围',
      panel: {
        title: '例 1（单选）',
        quizTitle: '两个共点力的大小分别为 F₁ = 6 N、F₂ = 8 N，它们之间的夹角可以任意改变。这两个力的合力大小不可能为（　　）',
        options: [
          { key: 'A', text: '2 N' },
          { key: 'B', text: '10 N' },
          { key: 'C', text: '14 N' },
          { key: 'D', text: '16 N' }
        ],
        answer: 'D',
        wrongTip: '两个力的合力范围是 |F₁ − F₂| ≤ F合 ≤ F₁ + F₂，即 2 N ≤ F合 ≤ 14 N。',
        rightTip: '反向时最小为 8 − 6 = 2 N，同向时最大为 8 + 6 = 14 N，16 N 超出范围。',
        answerText: 'D',
        analysis:
          '两个共点力的合力大小满足 |F₁ − F₂| ≤ F合 ≤ F₁ + F₂。当两力方向相反时合力最小，Fmin = 8 N − 6 N = 2 N；当两力方向相同时合力最大，Fmax = 8 N + 6 N = 14 N。夹角变化时，合力在 2 N 到 14 N 之间连续变化，不可能为 16 N，D 正确。',
        steps: [
          '① 两力同向时合力最大：Fmax = F₁ + F₂ = 14 N。',
          '② 两力反向时合力最小：Fmin = |F₁ − F₂| = 2 N。',
          '③ 夹角从 0° 到 180° 变化时，合力从 14 N 连续减小到 2 N。',
          '④ 合力范围 2 N ≤ F ≤ 14 N，16 N 不在范围内，选 D。'
        ],
        method: '两个共点力合力范围：|F₁ − F₂| ≤ F ≤ F₁ + F₂；合力可以大于任一分力，也可以小于任一分力，还可以等于分力。三个力的合力范围还要结合三角形定则判断。',
        formula: '|F₁ − F₂| ≤ F合 ≤ F₁ + F₂',
        diagramLabel: '夹角变化时平行四边形与合力大小',
        diagram: svg(`${BG}
          <line x1="80" y1="150" x2="280" y2="150" class="lc-blue-s lc-arrow" stroke-width="4" marker-end="url(#lca-blue)"/>
          <text x="180" y="170" text-anchor="middle" font-size="12" class="lc-blue">F₁ = 6 N</text>
          <line x1="80" y1="150" x2="80" y2="70" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#lca-green)"/>
          <text x="62" y="108" text-anchor="end" font-size="12" class="lc-green">F₂ = 8 N</text>
          <line x1="80" y1="150" x2="280" y2="70" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#lca-amber)"/>
          <text x="190" y="92" font-size="12" class="lc-amber">F合 = 10 N</text>
          <line x1="340" y1="50" x2="340" y2="190" class="lc-grid" stroke-width="1"/>
          <text x="380" y="76" font-size="12" class="lc-text">同向：Fmax = 6 + 8 = 14 N</text>
          <text x="380" y="112" font-size="12" class="lc-text">反向：Fmin = 8 − 6 = 2 N</text>
          <text x="380" y="148" font-size="12" class="lc-amber">2 N ≤ F合 ≤ 14 N</text>
          <text x="380" y="184" font-size="12" class="lc-muted">16 N 超出范围，不可能</text>`)
      }
    },
    {
      key: 'fc-equal',
      label: '例 2 · 等大分力的合成',
      panel: {
        title: '例 2（单选）',
        quizTitle: '两个大小均为 10 N 的共点力，夹角为 120°，它们的合力大小为（　　）',
        options: [
          { key: 'A', text: '10 N' },
          { key: 'B', text: '10√3 N' },
          { key: 'C', text: '20 N' },
          { key: 'D', text: '5 N' }
        ],
        answer: 'A',
        wrongTip: '两个等大分力 F 夹角为 θ 时，F合 = 2F cos(θ/2)，代入 θ = 120°。',
        rightTip: 'F合 = 2×10×cos60° = 10 N；两个 10 N 的力成 120° 时与分力构成菱形，合力等于分力。',
        answerText: 'A',
        analysis:
          '两个大小相等的共点力合成时，平行四边形是菱形，合力沿两力夹角的角平分线。由 F合 = 2F cos(θ/2)，代入 F = 10 N、θ = 120°，得 F合 = 2 × 10 × cos60° N = 2 × 10 × 0.5 N = 10 N，A 正确。也可由几何关系：两分力与合力构成两个等边三角形，合力等于分力大小。',
        steps: [
          '① 两分力大小相等，作平行四边形为菱形，合力沿角平分线。',
          '② 公式：F合 = 2F cos(θ/2)。',
          '③ 代入 θ = 120°，θ/2 = 60°，cos60° = 0.5。',
          '④ F合 = 2 × 10 × 0.5 = 10 N。'
        ],
        method: '等大分力合成用菱形结论：F合 = 2F cos(θ/2)。特殊角：θ = 60° 时 F合 = √3F；θ = 90° 时 F合 = √2F；θ = 120° 时 F合 = F。也可用余弦定理 F合² = F₁² + F₂² + 2F₁F₂cosθ。',
        formula: 'F合 = 2F cos(θ/2)（F₁ = F₂ = F）',
        diagramLabel: '两个 10 N 的力夹角 120°，合力为 10 N',
        diagram: svg(`${BG}
          <line x1="80" y1="150" x2="240" y2="150" class="lc-blue-s lc-arrow" stroke-width="4" marker-end="url(#lca-blue)"/>
          <text x="160" y="170" text-anchor="middle" font-size="12" class="lc-blue">F₁ = 10 N</text>
          <line x1="80" y1="150" x2="160" y2="12" class="lc-green-s lc-arrow" stroke-width="4" marker-end="url(#lca-green)"/>
          <text x="70" y="80" text-anchor="end" font-size="12" class="lc-green">F₂ = 10 N</text>
          <path d="M112,99 A50,50 0 0 1 135,124" fill="none" class="lc-amber-s" stroke-width="2"/>
          <text x="122" y="100" font-size="12" class="lc-amber">120°</text>
          <line x1="80" y1="150" x2="220" y2="72" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#lca-amber)"/>
          <text x="190" y="54" font-size="12" class="lc-amber">F合</text>
          <line x1="340" y1="50" x2="340" y2="190" class="lc-grid" stroke-width="1"/>
          <text x="380" y="84" font-size="12" class="lc-text">菱形：合力沿角平分线</text>
          <text x="380" y="118" font-size="12" class="lc-text">F合 = 2F cos(θ/2)</text>
          <text x="380" y="152" font-size="12" class="lc-amber">= 2×10×cos60° = 10 N</text>
          <text x="380" y="186" font-size="12" class="lc-muted">合力与分力大小相等</text>`)
      }
    },
    {
      key: 'fc-decompose',
      label: '例 3 · 正交分解',
      panel: {
        title: '例 3（单选）',
        quizTitle: '一物体受到斜向上方的拉力 F = 10 N 作用，F 与水平方向的夹角为 37°（sin37° = 0.6，cos37° = 0.8）。将 F 正交分解，其水平分力和竖直分力大小分别为（　　）',
        options: [
          { key: 'A', text: '8 N，6 N' },
          { key: 'B', text: '6 N，8 N' },
          { key: 'C', text: '10 N，10 N' },
          { key: 'D', text: '5 N，5 N' }
        ],
        answer: 'A',
        wrongTip: '水平分力 Fₓ = F cos37°，竖直分力 F_y = F sin37°，注意 cos37° = 0.8。',
        rightTip: 'Fₓ = 10×0.8 = 8 N，F_y = 10×0.6 = 6 N，A 正确。',
        answerText: 'A',
        analysis:
          '将拉力 F 沿水平方向和竖直方向正交分解：水平分力 Fₓ = F cos37° = 10 × 0.8 N = 8 N，竖直分力 F_y = F sin37° = 10 × 0.6 N = 6 N，A 正确。检验：Fₓ² + F_y² = 8² + 6² = 100 = F²，分解正确。',
        steps: [
          '① 建立直角坐标系：水平方向为 x 轴，竖直方向为 y 轴。',
          '② F 与 x 轴正方向成 37°，水平分力 Fₓ = F cos37°。',
          '③ 代入数据：Fₓ = 10 × 0.8 N = 8 N。',
          '④ 竖直分力 F_y = F sin37° = 10 × 0.6 N = 6 N。'
        ],
        method: '正交分解：先建坐标系（尽量让更多力落在坐标轴上，通常沿加速度或运动方向），再把不在轴上的力投影到两轴：与 x 轴夹角为 θ 时 Fₓ = F cosθ、F_y = F sinθ，最后分别求 x、y 方向的合力。',
        formula: 'Fₓ = F cosθ；F_y = F sinθ',
        diagramLabel: '拉力 F 的正交分解',
        diagram: svg(`${BG}
          <line x1="80" y1="170" x2="540" y2="170" class="lc-grid" stroke-width="1.5"/>
          <line x1="100" y1="190" x2="100" y2="30" class="lc-grid" stroke-width="1.5"/>
          <circle cx="100" cy="170" r="14" class="lc-blue"/>
          <line x1="100" y1="170" x2="290" y2="70" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#lca-amber)"/>
          <text x="230" y="100" font-size="13" class="lc-amber">F = 10 N</text>
          <line x1="100" y1="170" x2="252" y2="170" class="lc-green-s lc-arrow" stroke-width="3" marker-end="url(#lca-green)"/>
          <text x="176" y="192" text-anchor="middle" font-size="12" class="lc-green">Fₓ = F cos37° = 8 N</text>
          <line x1="252" y1="170" x2="252" y2="90" class="lc-blue-s lc-dash" stroke-width="2"/>
          <line x1="100" y1="170" x2="100" y2="90" class="lc-blue-s lc-dash" stroke-width="2"/>
          <text x="240" y="136" text-anchor="end" font-size="12" class="lc-blue">F_y = F sin37° = 6 N</text>
          <path d="M140,170 A40,40 0 0 0 132,146" fill="none" class="lc-amber-s" stroke-width="2"/>
          <text x="150" y="154" font-size="12" class="lc-amber">37°</text>
          <text x="360" y="112" font-size="13" class="lc-text">Fₓ² + F_y² = 8² + 6² = 100 = F²</text>`)
      }
    }
  ],
  'force-experiment': [
    {
      key: 'fe-principle',
      label: '例 1 · 实验原理与等效替代',
      panel: {
        title: '例 1（多选）',
        quizTitle: '在“探究两个互成角度的力的合成规律”实验中，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '用两个弹簧测力计拉橡皮条和用一个弹簧测力计拉橡皮条，必须把结点拉到同一位置 O' },
          { key: 'B', text: '两个分力之间的夹角越大越好，最好接近 180°' },
          { key: 'C', text: '读数时弹簧测力计应与木板平面平行，视线正对刻度' },
          { key: 'D', text: '用一个弹簧测力计拉橡皮条时，只需记录拉力的大小，不必记录方向' }
        ],
        answer: 'AC',
        multiple: true,
        wrongTip: '两次拉橡皮条必须产生相同的效果（同一位置 O），这是等效替代；力是矢量，大小和方向都要记录。',
        rightTip: '同一位置 O 保证等效替代；测力计与木板平行、正对刻度保证读数准确；夹角不宜过大或过小；必须记录力的大小和方向。',
        answerText: 'AC',
        analysis:
          '本实验利用等效替代思想：两个分力共同作用的效果与一个力单独作用的效果相同，因此两次都必须把橡皮条结点拉到同一位置 O，A 正确；两个分力夹角过大时合力很小、作图误差大，夹角过小则两分力方向太接近，都不利于实验，一般夹角在 60°~120° 之间，B 错误；弹簧测力计应与木板平面平行，读数时视线正对刻度，避免摩擦和视差，C 正确；力是矢量，必须同时记录大小和方向，D 错误。',
        steps: [
          '① 明确实验原理：等效替代 + 平行四边形定则。',
          '② 两次拉伸橡皮条必须到达同一位置 O，保证效果相同，A 对。',
          '③ 夹角过大会使分力很大、作图困难、误差大，B 错。',
          '④ 测力计平行木板、视线正对刻度；记录力的大小和方向，C 对、D 错。'
        ],
        method: '验证力的平行四边形定则实验核心：等效替代（同一 O 点）、记录矢量（大小和方向）、作图比较（理论值 F 与实测值 F′）。',
        diagramLabel: '两个分力与一个合力拉到同一位置 O',
        diagram: svg(`${BG}
          <rect x="70" y="40" width="500" height="150" rx="10" class="lc-panel" stroke-width="2"/>
          <line x1="160" y1="115" x2="300" y2="115" class="lc-blue-s" stroke-width="4"/>
          <text x="128" y="119" text-anchor="end" font-size="12" class="lc-blue">橡皮条</text>
          <circle cx="300" cy="115" r="6" class="lc-dot"/>
          <text x="300" y="138" text-anchor="middle" font-size="12" class="lc-amber">O 点（同一位置）</text>
          <line x1="300" y1="115" x2="440" y2="66" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="380" y="68" font-size="12" class="lc-green">F₁（两力之一）</text>
          <line x1="300" y1="115" x2="430" y2="170" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="370" y="166" font-size="12" class="lc-red">F₂（两力之二）</text>
          <line x1="300" y1="115" x2="470" y2="115" class="lc-amber-s lc-arrow" stroke-dasharray="6 4" marker-end="url(#lca-amber)"/>
          <text x="440" y="104" font-size="12" class="lc-amber">F合（理论值）</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lc-text">两次拉到同一 O 点，效果相同；比较理论合力 F 与单个测力计实测 F′</text>`)
      }
    },
    {
      key: 'fe-operation',
      label: '例 2 · 操作细节',
      panel: {
        title: '例 2（多选）',
        quizTitle: '关于该实验的操作细节，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '实验前应检查弹簧测力计指针是否指零，必要时调零' },
          { key: 'B', text: '拉橡皮条的细绳应适当长一些，以便更准确地确定力的方向' },
          { key: 'C', text: '记录力的方向时，沿细绳方向描两个尽可能近的点' },
          { key: 'D', text: '同一次实验中，为了操作方便可以移动白纸的位置' }
        ],
        answer: 'AB',
        multiple: true,
        wrongTip: '确定力的方向时两点应适当远一些，两点连线方向更准确；同一次实验白纸不能移动。',
        rightTip: '测力计调零、细绳适当长，A、B 正确；两点太近方向误差大，C 错误；移动白纸会改变 O 点位置，D 错误。',
        answerText: 'AB',
        analysis:
          '弹簧测力计使用前应检查并调零，A 正确；拉橡皮条的细绳适当长一些，描点连线确定力的方向时误差更小，B 正确；记录力的方向时，应在细绳方向上描相距适当远一些的两个点，两点太近会带来较大的方向误差，C 错误；同一次实验中白纸位置固定，O 点位置也不能改变，否则不能保证等效替代，D 错误。',
        steps: [
          '① 实验前检查测力计是否调零、橡皮条是否完好。',
          '② 细绳适当长一些、描点适当远一些，可减小确定力方向的误差，B 对、C 错。',
          '③ 同一次实验白纸固定，保证同一 O 点，D 错。',
          '④ 正确选项为 A、B。'
        ],
        method: '实验操作细节：测力计调零、平行木板、正对刻度；细绳适当长、描点适当远；同一次实验白纸和 O 点固定；夹角 60°~120° 为宜；拉力适当大以减少相对误差。',
        diagramLabel: '弹簧测力计调零与细绳描点',
        diagram: svg(`${BG}
          <rect x="70" y="60" width="200" height="70" rx="10" class="lc-panel" stroke-width="2"/>
          <text x="170" y="90" text-anchor="middle" font-size="12" class="lc-text">弹簧测力计</text>
          <text x="170" y="112" text-anchor="middle" font-size="12" class="lc-amber">使用前调零</text>
          <line x1="270" y1="95" x2="380" y2="95" class="lc-blue-s" stroke-width="2"/>
          <line x1="380" y1="95" x2="520" y2="60" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <circle cx="420" cy="84" r="4" class="lc-dot"/>
          <circle cx="490" cy="68" r="4" class="lc-dot"/>
          <text x="450" y="52" font-size="12" class="lc-green">描点适当远</text>
          <line x1="270" y1="95" x2="400" y2="150" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="370" y="174" font-size="12" class="lc-muted">细绳适当长，确定方向</text>
          <text x="330" y="204" text-anchor="middle" font-size="12" class="lc-amber">同一次实验：白纸、O 点位置固定不变</text>`)
      }
    },
    {
      key: 'fe-error',
      label: '例 3 · 数据处理与误差分析',
      panel: {
        title: '例 3（单选）',
        quizTitle: '实验时，用两个弹簧测力计互成角度拉橡皮条到 O 点，记录两个分力 F₁、F₂，再用一个弹簧测力计拉橡皮条到同一 O 点，记录拉力 F′。用平行四边形定则作出 F₁、F₂ 的合力 F。下列关于数据处理的说法正确的是（　　）',
        options: [
          { key: 'A', text: 'F 是理论值，F′ 是实际测量值；在误差允许范围内 F 与 F′ 重合，说明力的合成遵循平行四边形定则' },
          { key: 'B', text: 'F′ 是按平行四边形定则作出的理论值' },
          { key: 'C', text: 'F 一定与 F′ 完全重合，否则实验失败' },
          { key: 'D', text: '只要 F 与 F′ 大小相等即可，方向不必比较' }
        ],
        answer: 'A',
        wrongTip: '用平行四边形定则作图得到的是理论值 F；用一个测力计实测的是 F′。',
        rightTip: 'F 为作图理论值，F′ 为实测值；误差允许范围内二者大小和方向重合即验证成功。',
        answerText: 'A',
        analysis:
          '用平行四边形定则作出的 F₁、F₂ 的合力 F 是根据定则得到的理论值，用一个弹簧测力计拉橡皮条到 O 点测出的力 F′ 是实际测量值，A 正确、B 错误。实验存在测量误差和作图误差，F 与 F′ 不一定完全重合，只要在误差允许范围内大小和方向基本重合，即可说明力的合成遵循平行四边形定则，C、D 错误。',
        steps: [
          '① 明确两个力的来源：F 由平行四边形定则作图得到（理论值）。',
          '② F′ 由单个弹簧测力计实测得到（实际值）。',
          '③ 比较时既要看大小，也要看方向。',
          '④ 误差允许范围内 F 与 F′ 重合 → 验证平行四边形定则，选 A。'
        ],
        method: '验证性实验结论表述：“在误差允许范围内，F 与 F′ 大小相等、方向相同，说明……”；误差来源主要有弹簧测力计读数误差、描点确定方向误差、作图误差、细绳与测力计方向不一致等。',
        formula: '理论值 F（作图） vs 实测值 F′（单个测力计）',
        diagramLabel: '理论合力 F 与实测合力 F′ 的比较',
        diagram: svg(`${BG}
          <line x1="100" y1="170" x2="540" y2="170" class="lc-grid" stroke-width="1"/>
          <circle cx="100" cy="120" r="6" class="lc-dot"/>
          <line x1="100" y1="120" x2="300" y2="60" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <line x1="100" y1="120" x2="310" y2="160" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <line x1="100" y1="120" x2="400" y2="100" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#lca-amber)"/>
          <line x1="100" y1="120" x2="392" y2="112" class="lc-red-s lc-arrow" stroke-dasharray="6 4" stroke-width="2" marker-end="url(#lca-red)"/>
          <text x="400" y="88" font-size="12" class="lc-amber">F（理论值，作图）</text>
          <text x="400" y="132" font-size="12" class="lc-red">F′（实测值，单个测力计）</text>
          <text x="330" y="204" text-anchor="middle" font-size="12" class="lc-text">误差允许范围内 F 与 F′ 大小、方向基本重合</text>`)
      }
    }
  ],
  equilibrium: [
    {
      key: 'eq-three-forces',
      label: '例 1 · 三力平衡',
      panel: {
        title: '例 1（单选）',
        quizTitle: '如图所示，用轻绳 OA、OB 悬挂一重 G = 10 N 的物体处于静止状态，OA 与竖直方向夹角为 37°，OB 水平（sin37° = 0.6，cos37° = 0.8）。绳 OA、OB 的拉力大小分别为（　　）',
        options: [
          { key: 'A', text: '12.5 N，7.5 N' },
          { key: 'B', text: '10 N，6 N' },
          { key: 'C', text: '12.5 N，10 N' },
          { key: 'D', text: '7.5 N，12.5 N' }
        ],
        answer: 'A',
        wrongTip: '结点 O 受三个力平衡：OA 拉力、OB 拉力和竖直向下的重力 G（等于物体重力）。',
        rightTip: '竖直方向 T_OA cos37° = G → T_OA = 10/0.8 = 12.5 N；水平方向 T_OB = T_OA sin37° = 7.5 N。',
        answerText: 'A',
        analysis:
          '以结点 O 为研究对象，它受到 OA 的拉力 T_OA、OB 的拉力 T_OB 和竖直向下的拉力 G = 10 N（大小等于物体重力）三个力作用而静止。建立坐标系：竖直方向 T_OA cos37° − G = 0，得 T_OA = G/cos37° = 10/0.8 N = 12.5 N；水平方向 T_OB − T_OA sin37° = 0，得 T_OB = T_OA sin37° = 12.5 × 0.6 N = 7.5 N。故 A 正确。',
        steps: [
          '① 选结点 O 为研究对象，分析受力：T_OA 沿 OA 斜向上，T_OB 水平，重力 G = 10 N 竖直向下。',
          '② 竖直方向平衡：T_OA cos37° = G → T_OA = 10 ÷ 0.8 = 12.5 N。',
          '③ 水平方向平衡：T_OB = T_OA sin37° = 12.5 × 0.6 = 7.5 N。',
          '④ 检验：三力可构成闭合三角形，G : T_OB : T_OA = 4 : 3 : 5 = 10 : 7.5 : 12.5。'
        ],
        method: '三力平衡常用两种方法：①正交分解（建坐标系列 ΣFx = 0、ΣFy = 0）；②矢量三角形（三力首尾相接构成闭合三角形）或合成法（任意两力的合力与第三力等大反向）。',
        formula: 'T_OA = G / cosθ；T_OB = G tanθ（θ 为 OA 与竖直方向夹角）',
        diagramLabel: '结点 O 的三力平衡与分解',
        diagram: svg(`${BG}
          <line x1="60" y1="40" x2="420" y2="40" class="lc-axis" stroke-width="4"/>
          <line x1="420" y1="40" x2="240" y2="120" class="lc-blue-s" stroke-width="3"/>
          <line x1="240" y1="120" x2="120" y2="120" class="lc-blue-s" stroke-width="3"/>
          <circle cx="240" cy="120" r="6" class="lc-dot"/>
          <text x="262" y="110" font-size="12" class="lc-muted">O</text>
          <text x="336" y="68" font-size="12" class="lc-blue">OA</text>
          <text x="172" y="110" font-size="12" class="lc-blue">OB</text>
          <line x1="240" y1="120" x2="240" y2="190" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <rect x="222" y="190" width="36" height="26" rx="5" class="lc-blue" opacity="0.85"/>
          <text x="254" y="196" font-size="12" class="lc-amber">G = 10 N</text>
          <line x1="470" y1="120" x2="470" y2="56" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="480" y="76" font-size="12" class="lc-green">T_OA = 12.5 N</text>
          <line x1="470" y1="120" x2="400" y2="120" class="lc-green-s lc-arrow" marker-end="url(#lca-green)"/>
          <text x="400" y="142" font-size="12" class="lc-green">T_OB = 7.5 N</text>
          <line x1="470" y1="120" x2="470" y2="184" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="480" y="176" font-size="12" class="lc-amber">G = 10 N</text>`)
      }
    },
    {
      key: 'eq-incline',
      label: '例 2 · 斜面上的平衡',
      panel: {
        title: '例 2（单选）',
        quizTitle: '质量 m = 2 kg 的物块静止在倾角为 30° 的斜面上，g 取 10 m/s²。物块受到的摩擦力大小和斜面支持力大小分别为（　　）',
        options: [
          { key: 'A', text: '10 N，10√3 N' },
          { key: 'B', text: '10√3 N，10 N' },
          { key: 'C', text: '10 N，10 N' },
          { key: 'D', text: '20 N，10 N' }
        ],
        answer: 'A',
        wrongTip: '沿斜面方向和垂直斜面方向分解重力：mg sin30° 沿斜面向下，mg cos30° 垂直斜面向下。',
        rightTip: 'f = mg sin30° = 20×0.5 = 10 N；N = mg cos30° = 20×(√3/2) = 10√3 N。',
        answerText: 'A',
        analysis:
          '物块静止在斜面上，受重力 mg = 20 N、支持力 N 和静摩擦力 f。建立沿斜面与垂直斜面的坐标系，将重力分解：沿斜面向下的分力 mg sin30° = 20 × 0.5 N = 10 N，垂直斜面向下的分力 mg cos30° = 20 × (√3/2) N = 10√3 N。由平衡条件得 f = mg sin30° = 10 N（沿斜面向上），N = mg cos30° = 10√3 N，A 正确。',
        steps: [
          '① 受力分析：重力 mg、支持力 N（垂直斜面向上）、静摩擦力 f（沿斜面向上）。',
          '② 建坐标系：沿斜面方向和垂直斜面方向。',
          '③ 沿斜面平衡：f = mg sin30° = 20 × 0.5 = 10 N。',
          '④ 垂直斜面平衡：N = mg cos30° = 20 × (√3/2) = 10√3 N ≈ 17.3 N。'
        ],
        method: '斜面上物体平衡的标准处理：把重力沿斜面和垂直斜面分解，沿斜面方向列 f = mg sinθ（静止），垂直斜面方向列 N = mg cosθ；若物体沿斜面匀速下滑，则 f 为滑动摩擦力，f = mg sinθ = μmg cosθ，可得 μ = tanθ。',
        formula: '静止于斜面：f = mg sinθ，N = mg cosθ',
        diagramLabel: '斜面上物块的受力与重力分解',
        diagram: svg(`${BG}
          <path d="M70,170 L70,70 L330,170 Z" fill="none" class="lc-axis" stroke-width="3"/>
          <g transform="translate(170,115) rotate(26.565)">
            <rect x="-32" y="-52" width="64" height="40" rx="6" class="lc-blue" opacity="0.85"/>
            <text x="0" y="-26" text-anchor="middle" font-size="12" fill="#0b1220">m</text>
          </g>
          <line x1="185" y1="108" x2="105" y2="66" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="100" y="56" font-size="12" class="lc-amber">N = mg cosθ</text>
          <line x1="165" y1="122" x2="250" y2="170" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="258" y="176" font-size="12" class="lc-red">f = mg sinθ</text>
          <line x1="170" y1="110" x2="170" y2="198" class="lc-blue-s lc-arrow" marker-end="url(#lca-blue)"/>
          <text x="182" y="200" font-size="12" class="lc-blue">mg = 20 N</text>
          <text x="140" y="190" font-size="12" class="lc-muted">θ = 30°</text>
          <line x1="400" y1="50" x2="400" y2="195" class="lc-grid" stroke-width="1"/>
          <text x="430" y="84" font-size="12" class="lc-text">f = mg sin30° = 10 N</text>
          <text x="430" y="118" font-size="12" class="lc-text">N = mg cos30° = 10√3 N</text>
          <text x="430" y="156" font-size="12" class="lc-amber">沿斜面与垂直斜面分解重力</text>
          <text x="430" y="188" font-size="12" class="lc-muted">静止：f 为静摩擦力，不由 μN 求</text>`)
      }
    },
    {
      key: 'eq-dynamic',
      label: '例 3 · 动态平衡',
      panel: {
        title: '例 3（单选）',
        quizTitle: '用轻绳 OA 悬挂一重物，用水平力 F 拉重物使轻绳 OA 偏离竖直方向 θ 角并保持静止。若保持重物静止而缓慢增大 θ 角，则绳的拉力 T 和水平拉力 F 的大小变化情况是（　　）',
        options: [
          { key: 'A', text: 'T 增大，F 增大' },
          { key: 'B', text: 'T 增大，F 减小' },
          { key: 'C', text: 'T 减小，F 增大' },
          { key: 'D', text: 'T 减小，F 减小' }
        ],
        answer: 'A',
        wrongTip: '重物始终平衡：竖直方向 T cosθ = mg，水平方向 F = T sinθ。',
        rightTip: 'T = mg/cosθ，θ 增大 → cosθ 减小 → T 增大；F = mg tanθ，θ 增大 → tanθ 增大 → F 增大。',
        answerText: 'A',
        analysis:
          '重物受重力 mg、绳拉力 T（沿绳斜向上与竖直方向成 θ 角）和水平拉力 F 作用而静止。竖直方向平衡：T cosθ = mg，得 T = mg/cosθ；水平方向平衡：F = T sinθ = mg tanθ。缓慢增大 θ 角（0° < θ < 90°）的过程中，cosθ 减小，所以 T 增大；tanθ 增大，所以 F 增大。故 A 正确。',
        steps: [
          '① 选重物为研究对象，受重力 mg、绳拉力 T、水平拉力 F 三力平衡。',
          '② 竖直方向：T cosθ = mg → T = mg/cosθ。',
          '③ 水平方向：F = T sinθ = mg tanθ。',
          '④ θ 增大时 cosθ 减小、tanθ 增大，因此 T 增大、F 增大，选 A。'
        ],
        method: '动态平衡分析常用方法：①解析式法（把待求力表示为角度 θ 的函数，判断单调性）；②矢量三角形法/图解法（三力平衡构成闭合三角形，某个力大小方向不变、另一个力方向变化时，看三角形边长变化）。',
        formula: 'T = mg/cosθ；F = mg tanθ',
        diagramLabel: '动态平衡：θ 增大时 T、F 均增大',
        diagram: svg(`${BG}
          <line x1="80" y1="40" x2="360" y2="40" class="lc-axis" stroke-width="4"/>
          <line x1="220" y1="40" x2="220" y2="140" class="lc-green-s lc-dash" stroke-width="1.5"/>
          <line x1="220" y1="40" x2="320" y2="140" class="lc-blue-s" stroke-width="3"/>
          <circle cx="320" cy="140" r="12" class="lc-ball"/>
          <line x1="320" y1="140" x2="320" y2="198" class="lc-amber-s lc-arrow" marker-end="url(#lca-amber)"/>
          <text x="332" y="190" font-size="12" class="lc-amber">mg</text>
          <line x1="320" y1="140" x2="430" y2="140" class="lc-red-s lc-arrow" marker-end="url(#lca-red)"/>
          <text x="392" y="130" font-size="12" class="lc-red">F 增大</text>
          <text x="242" y="96" font-size="12" class="lc-blue">T 增大</text>
          <path d="M220,88 A48,48 0 0 1 238,98" fill="none" class="lc-blue-s" stroke-width="2"/>
          <text x="238" y="82" font-size="12" class="lc-blue">θ</text>
          <text x="470" y="96" font-size="12" class="lc-text">T cosθ = mg</text>
          <text x="470" y="126" font-size="12" class="lc-text">F = mg tanθ</text>
          <text x="470" y="158" font-size="12" class="lc-amber">θ↑ → T↑，F↑</text>`)
      }
    }
  ]
}
