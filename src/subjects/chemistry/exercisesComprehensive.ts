import type { Exercise } from '../../core/types'

/**
 * 化学多问综合题：按高考非选择题题型编排（实验、流程、原理、推断、计算）。
 * 全部为解答题，题干含（1）（2）（3）小问，参考答案与详解分问给出。
 */
export const exercisesComprehensive: Record<string, Exercise[]> = {
  ions: [
    {
      id: 'ions-12',
      type: 'short',
      stem:
        '某无色溶液中可能含有 K⁺、NH₄⁺、Ba²⁺、Cl⁻、CO₃²⁻、SO₄²⁻ 中的若干种。进行如下实验：\n① 取少量溶液，加入足量稀盐酸，产生无色无味气体；\n② 向①所得溶液中加入 BaCl₂ 溶液，产生白色沉淀；\n③ 另取少量原溶液，加入 NaOH 溶液并加热，产生能使湿润红色石蕊试纸变蓝的气体。\n（1）判断溶液中一定存在、一定不存在和不能确定的离子；\n（2）写出①、③中反应的离子方程式；\n（3）设计实验检验溶液中是否含有 Cl⁻。',
      answer:
        '（1）一定存在 CO₃²⁻、SO₄²⁻、NH₄⁺；一定不存在 Ba²⁺；不能确定 K⁺、Cl⁻。\n（2）① CO₃²⁻ + 2H⁺ = CO₂↑ + H₂O；③ NH₄⁺ + OH⁻ =Δ= NH₃↑ + H₂O。\n（3）取原溶液，先加入足量 Ba(NO₃)₂ 溶液除去 CO₃²⁻ 和 SO₄²⁻，过滤；向滤液中加入稀硝酸酸化，再滴加 AgNO₃ 溶液，若产生白色沉淀，则含有 Cl⁻。',
      analysis:
        '① 无色无味气体为 CO₂，说明有 CO₃²⁻；CO₃²⁻ 与 Ba²⁺ 不能共存，故一定无 Ba²⁺。\n② 加盐酸已除去 CO₃²⁻，再加 BaCl₂ 生成白色沉淀，说明有 SO₄²⁻。\n③ 使湿润红色石蕊试纸变蓝的气体为 NH₃，说明有 NH₄⁺。\nK⁺、Cl⁻ 没有实验现象支持，不能确定。检验 Cl⁻ 时必须先用 Ba(NO₃)₂ 除去 SO₄²⁻，且不能用 BaCl₂，否则会引入 Cl⁻。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  redox: [
    {
      id: 'redox-12',
      type: 'short',
      stem:
        '实验室用 KMnO₄ 与浓盐酸反应制取 Cl₂：2KMnO₄ + 16HCl(浓) = 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O。\n（1）指出氧化剂、还原剂和氧化产物；\n（2）用文字说明电子转移的方向和数目；\n（3）若有 0.2 mol KMnO₄ 参加反应，求生成 Cl₂ 的物质的量和标准状况下的体积；\n（4）被氧化的 HCl 占参加反应 HCl 的物质的量分数是多少？',
      answer:
        '（1）KMnO₄ 是氧化剂，HCl 是还原剂，Cl₂ 是氧化产物。\n（2）2 mol Mn 由 +7 价降到 +2 价，共得到 10 mol 电子；10 mol Cl 由 −1 价升到 0 价，共失去 10 mol 电子。\n（3）n(Cl₂)=0.5 mol，V=11.2 L。\n（4）被氧化的 HCl 占 10/16=62.5%。',
      analysis:
        '（1）Mn 元素化合价降低，KMnO₄ 被还原，作氧化剂；Cl 元素化合价升高，HCl 被氧化，作还原剂；对应氧化产物为 Cl₂。\n（2）Mn：+7→+2，每个 Mn 得 5e，2 个 Mn 共得 10e；Cl：−1→0，每个 Cl 失 1e，生成 5 mol Cl₂ 需要 10 mol Cl 共失 10e。\n（3）由方程式可知 2 mol KMnO₄ 对应 5 mol Cl₂，故 0.2 mol KMnO₄ 生成 0.5 mol Cl₂；V=0.5×22.4=11.2 L。\n（4）16 mol HCl 中只有 10 mol 的 Cl 被氧化为 Cl₂，其余 6 mol 进入 KCl 和 MnCl₂，故被氧化比例 = 10/16 = 62.5%。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  mol: [
    {
      id: 'mol-28',
      type: 'short',
      stem:
        '标准状况下，CO₂ 和 CO 的混合气体 8.96 L，质量为 16 g。\n（1）求混合气体的总物质的量；\n（2）求 CO₂ 和 CO 的物质的量；\n（3）求混合气体的平均摩尔质量、对 H₂ 的相对密度和标况下的密度；\n（4）将混合气体缓缓通过足量 NaOH 溶液后，剩余气体在标准状况下的体积是多少？',
      answer:
        '（1）0.4 mol；\n（2）n(CO₂)=0.3 mol，n(CO)=0.1 mol；\n（3）M̄=40 g/mol，D(H₂)=20，ρ≈1.79 g/L；\n（4）2.24 L。',
      analysis:
        '（1）n(总)=8.96÷22.4=0.4 mol。\n（2）设 CO₂ 为 x mol，CO 为 (0.4−x) mol：44x+28(0.4−x)=16，展开得 44x+11.2−28x=16，16x=4.8，x=0.3，故 CO₂ 0.3 mol、CO 0.1 mol。\n（3）M̄=16 g÷0.4 mol=40 g/mol；同温同压下相对密度 D=M̄/M(H₂)=40÷2=20；标况密度 ρ=M̄÷22.4≈40÷22.4≈1.79 g/L。\n（4）NaOH 溶液吸收 CO₂，剩余 CO 0.1 mol，标况下 V=0.1×22.4=2.24 L。',
      source: '高考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'mol-29',
      type: 'short',
      stem:
        '将 0.1 mol/L Na₂SO₄ 溶液与 0.2 mol/L Al₂(SO₄)₃ 溶液等体积混合（混合后体积变化忽略不计）。\n（1）混合前两种溶液中 SO₄²⁻ 的浓度各是多少？\n（2）求混合后溶液中 Na⁺、Al³⁺、SO₄²⁻ 的物质的量浓度；\n（3）用离子浓度验证电荷守恒；\n（4）若取 100 mL 混合后溶液，加入足量 BaCl₂ 溶液，生成 BaSO₄ 沉淀的质量是多少？（M(BaSO₄)=233 g/mol）',
      answer:
        '（1）Na₂SO₄ 溶液中 c(SO₄²⁻)=0.1 mol/L；Al₂(SO₄)₃ 溶液中 c(SO₄²⁻)=0.6 mol/L。\n（2）c(Na⁺)=0.1 mol/L，c(Al³⁺)=0.2 mol/L，c(SO₄²⁻)=0.35 mol/L。\n（3）c(Na⁺)×1+c(Al³⁺)×3=0.1+0.6=0.7 mol/L，c(SO₄²⁻)×2=0.7 mol/L，电荷守恒。\n（4）0.035 mol，约 8.16 g。',
      analysis:
        '（1）Na₂SO₄ 中 1 mol 溶质含 1 mol SO₄²⁻，c(SO₄²⁻)=0.1 mol/L；Al₂(SO₄)₃ 中 1 mol 溶质含 3 mol SO₄²⁻，c(SO₄²⁻)=0.2×3=0.6 mol/L。\n（2）设两溶液体积均为 1 L（等体积混合，总体积 2 L）：Na₂SO₄ 提供 Na⁺ 0.2 mol、SO₄²⁻ 0.1 mol；Al₂(SO₄)₃ 提供 Al³⁺ 0.4 mol、SO₄²⁻ 0.6 mol。混合后 n(Na⁺)=0.2 mol、n(Al³⁺)=0.4 mol、n(SO₄²⁻)=0.7 mol，分别除以 2 L 得 c(Na⁺)=0.1 mol/L、c(Al³⁺)=0.2 mol/L、c(SO₄²⁻)=0.35 mol/L。\n（3）阳离子所带正电荷浓度=0.1×1+0.2×3=0.7 mol/L，阴离子所带负电荷浓度=0.35×2=0.7 mol/L，两者相等，符合电荷守恒。\n（4）100 mL 混合液中 n(SO₄²⁻)=0.1 L×0.35 mol/L=0.035 mol；由 SO₄²⁻ + Ba²⁺ = BaSO₄↓ 知生成 BaSO₄ 0.035 mol，m=0.035×233≈8.16 g。',
      source: '高考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    }
  ],

  'sodium-amount': [
    {
      id: 'sodium-amount-12',
      type: 'short',
      stem:
        '将 4.6 g 金属钠投入 100 mL 水中，充分反应（假设反应后溶液体积仍为 100 mL）。\n（1）写出反应的化学方程式；\n（2）求生成 H₂ 的物质的量和标准状况下的体积；\n（3）求所得溶液中 NaOH 的物质的量浓度；\n（4）若将 4.6 g 钠在空气中加热，产物是什么？写出该产物与 CO₂ 反应的化学方程式。',
      answer:
        '（1）2Na + 2H₂O = 2NaOH + H₂↑。\n（2）n(H₂)=0.1 mol，V=2.24 L。\n（3）c(NaOH)=2 mol/L。\n（4）产物为 Na₂O₂；2Na₂O₂ + 2CO₂ = 2Na₂CO₃ + O₂。',
      analysis:
        'n(Na)=4.6/23=0.2 mol。\n（1）钠与水反应生成 NaOH 和 H₂。\n（2）由方程式 2Na~H₂，n(H₂)=0.1 mol，V=0.1×22.4=2.24 L。\n（3）n(NaOH)=0.2 mol，c=0.2/0.1=2 mol/L。\n（4）钠在空气中加热生成过氧化钠 Na₂O₂；Na₂O₂ 与 CO₂ 反应生成 Na₂CO₃ 并放出 O₂。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  chlorine: [
    {
      id: 'chlorine-12',
      type: 'short',
      stem:
        '实验室用 MnO₂ 与浓盐酸反应制取 Cl₂。\n（1）写出反应的化学方程式；\n（2）若用 8.7 g MnO₂ 与足量浓盐酸反应，求标准状况下生成 Cl₂ 的体积；（M(MnO₂)=87 g/mol）\n（3）将 Cl₂ 通入水中，写出反应的化学方程式，并说明氯水漂白性的来源；\n（4）写出工业制漂白粉的化学方程式，以及漂白粉在空气中失效的原因（用化学方程式表示）。',
      answer:
        '（1）MnO₂ + 4HCl(浓) =Δ= MnCl₂ + Cl₂↑ + 2H₂O。\n（2）n(MnO₂)=0.1 mol，V(Cl₂)=2.24 L。\n（3）Cl₂ + H₂O = HCl + HClO；漂白性来自 HClO。\n（4）2Cl₂ + 2Ca(OH)₂ = Ca(ClO)₂ + CaCl₂ + 2H₂O；失效原因：Ca(ClO)₂ + CO₂ + H₂O = CaCO₃↓ + 2HClO，2HClO =光照= 2HCl + O₂↑。',
      analysis:
        '（1）实验室制氯气用 MnO₂ 氧化浓盐酸，需要加热。\n（2）n(MnO₂)=8.7/87=0.1 mol，由方程式 1 mol MnO₂ 生成 1 mol Cl₂，故 V=0.1×22.4=2.24 L。\n（3）氯气与水反应生成盐酸和次氯酸，HClO 具有强氧化性，能漂白。\n（4）工业上用氯气与石灰乳反应制漂白粉；漂白粉有效成分是 Ca(ClO)₂，吸收空气中 CO₂ 后生成 HClO，HClO 见光分解，故失效。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'iron-triangle': [
    {
      id: 'iron-triangle-12',
      type: 'short',
      stem:
        '某溶液中含 Fe²⁺、Fe³⁺、Cu²⁺，向其中加入过量铁粉，充分反应后过滤。\n（1）写出可能发生的离子方程式；\n（2）滤渣中一定含有什么物质？滤液中一定含有什么金属离子？\n（3）如何检验原溶液中含有 Fe³⁺？\n（4）若原溶液中 Fe³⁺ 为 0.1 mol，至少需要多少克铁粉才能将其完全还原？（M(Fe)=56 g/mol）',
      answer:
        '（1）2Fe³⁺ + Fe = 3Fe²⁺；Cu²⁺ + Fe = Fe²⁺ + Cu。\n（2）滤渣一定有 Cu（可能含过量 Fe）；滤液一定含 Fe²⁺。\n（3）取原溶液，滴加 KSCN 溶液，若变血红色，则含 Fe³⁺。\n（4）0.05 mol，即 2.8 g。',
      analysis:
        '（1）铁粉具有还原性，先把 Fe³⁺ 还原为 Fe²⁺，再置换 Cu²⁺。\n（2）铁粉过量，Cu²⁺ 被完全置换为 Cu，滤渣中一定有 Cu，可能还有剩余 Fe；溶液中铁元素最终都以 Fe²⁺ 形式存在。\n（3）Fe³⁺ 与 KSCN 生成血红色溶液，是检验 Fe³⁺ 的常用方法。\n（4）2Fe³⁺ + Fe = 3Fe²⁺，n(Fe)=0.1/2=0.05 mol，m=0.05×56=2.8 g。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'iron-triangle-29',
      type: 'short',
      stem:
        '将 5.6 g 铁粉加入 200 mL 2 mol/L 稀硝酸中，充分反应。（M(Fe)=56 g/mol）\n（1）求生成 NO 的物质的量和标准状况下体积；\n（2）求反应后溶液中 Fe³⁺、Fe²⁺ 的物质的量；\n（3）向反应后的溶液中加入足量 NaOH 溶液，求最终生成沉淀的质量（M(Fe(OH)₃)=107 g/mol）；\n（4）若改为将 5.6 g 铁粉加入 100 mL 2 mol/L 稀硝酸中，最终溶液中的主要铁离子是什么？剩余铁粉多少克？',
      answer:
        '（1）0.1 mol，2.24 L；\n（2）n(Fe³⁺)=0.1 mol，n(Fe²⁺)=0；\n（3）10.7 g；\n（4）主要铁离子为 Fe²⁺，剩余铁粉 1.4 g。',
      analysis:
        '（1）n(Fe)=5.6÷56=0.1 mol，n(HNO₃)=0.2 L×2 mol/L=0.4 mol，n(Fe):n(HNO₃)=1:4，按 Fe + 4HNO₃ = Fe(NO₃)₃ + NO↑ + 2H₂O 恰好完全反应，n(NO)=0.1 mol，标况下 V=0.1×22.4=2.24 L。\n（2）恰好完全反应生成 Fe³⁺ 0.1 mol，无 Fe²⁺。\n（3）加足量 NaOH：Fe³⁺ + 3OH⁻ = Fe(OH)₃↓，得 Fe(OH)₃ 0.1 mol，m=0.1×107=10.7 g。\n（4）改为 100 mL 2 mol/L 稀硝酸：n(HNO₃)=0.2 mol，n(Fe):n(HNO₃)=1:2 > 3:8，Fe 过量。按 3Fe + 8HNO₃ = 3Fe(NO₃)₂ + 2NO↑ + 4H₂O，0.2 mol HNO₃ 消耗 Fe 0.075 mol，生成 Fe²⁺ 0.075 mol，剩余 Fe 0.1−0.075=0.025 mol，质量 1.4 g。',
      source: '高考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-30',
      type: 'short',
      stem:
        '将 21.6 g Fe 和 Fe₂O₃ 的混合物溶于足量稀盐酸，固体恰好完全溶解且无气体放出，向所得溶液中滴加 KSCN 溶液不变红。（M(Fe)=56 g/mol，M(Fe₂O₃)=160 g/mol）\n（1）判断混合物中 Fe 与 Fe₂O₃ 的物质的量关系，并说明理由；\n（2）求混合物中 Fe 和 Fe₂O₃ 的质量；\n（3）写出 Fe₂O₃ 溶于盐酸及 Fe 与 Fe³⁺ 反应的离子方程式，并写出总反应的离子方程式；\n（4）向所得溶液中通入足量 Cl₂，求生成的 Fe³⁺ 的物质的量。',
      answer:
        '（1）n(Fe)=n(Fe₂O₃)；\n（2）m(Fe)=5.6 g，m(Fe₂O₃)=16 g；\n（3）Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O，2Fe³⁺ + Fe = 3Fe²⁺，总反应 Fe + Fe₂O₃ + 6H⁺ = 3Fe²⁺ + 3H₂O；\n（4）0.3 mol。',
      analysis:
        '（1）KSCN 不变红说明无 Fe³⁺，Fe³⁺ 被 Fe 完全还原；又无气体，说明 Fe 没有剩余去与 H⁺ 反应，故 Fe 恰好与 Fe₂O₃ 溶于盐酸生成的 Fe³⁺ 完全反应。每 1 mol Fe₂O₃ 生成 2 mol Fe³⁺，需 1 mol Fe 还原，故 n(Fe)=n(Fe₂O₃)。\n（2）设 n(Fe)=n(Fe₂O₃)=x mol，56x+160x=216x=21.6，解得 x=0.1 mol，故 m(Fe)=5.6 g，m(Fe₂O₃)=16 g。\n（3）Fe₂O₃ 与盐酸：Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O；Fe 还原 Fe³⁺：2Fe³⁺ + Fe = 3Fe²⁺；两式相加得总反应 Fe + Fe₂O₃ + 6H⁺ = 3Fe²⁺ + 3H₂O，对应化学方程式 Fe + Fe₂O₃ + 6HCl = 3FeCl₂ + 3H₂O。\n（4）所得溶液中 Fe²⁺ 为 0.3 mol（0.1 mol Fe 得 0.1 mol Fe²⁺，0.1 mol Fe₂O₃ 得 0.2 mol Fe²⁺，共 0.3 mol），通入足量 Cl₂：2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻，由铁元素守恒得 Fe³⁺ 0.3 mol。',
      source: '高考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    }
  ],

  'iron-acid-base': [
    {
      id: 'iron-acid-base-11',
      type: 'short',
      stem:
        '以废铁屑（主要成分为 Fe，含少量 Fe₂O₃ 和 Cu）为原料制备 FeSO₄·7H₂O 的流程为：废铁屑 → 加过量稀硫酸溶解 → 加过量铁粉 → 过滤 → 滤液蒸发浓缩、冷却结晶 → 过滤、洗涤、干燥。\n（1）写出 Fe 和 Fe₂O₃ 分别与稀硫酸反应的化学方程式；\n（2）加入过量铁粉的目的是什么？写出相关离子方程式；\n（3）滤渣的主要成分是什么？\n（4）从滤液获得 FeSO₄·7H₂O 晶体的操作名称是什么？',
      answer:
        '（1）Fe + H₂SO₄ = FeSO₄ + H₂↑；Fe₂O₃ + 3H₂SO₄ = Fe₂(SO₄)₃ + 3H₂O。\n（2）将 Fe³⁺ 还原为 Fe²⁺，并置换出 Cu，保证产品纯度；2Fe³⁺ + Fe = 3Fe²⁺，Cu²⁺ + Fe = Fe²⁺ + Cu。\n（3）Cu 和过量的 Fe。\n（4）蒸发浓缩、冷却结晶、过滤、洗涤、干燥。',
      analysis:
        '（1）铁与稀硫酸发生置换反应；氧化铁与硫酸发生复分解反应。\n（2）溶解后溶液中含 Fe²⁺、Fe³⁺、Cu²⁺，加过量铁粉可将 Fe³⁺ 还原、Cu²⁺ 置换，避免杂质进入产品。\n（3）过滤除去不溶的 Cu 和剩余 Fe。\n（4）由溶液得到带结晶水的晶体，应采用蒸发浓缩、冷却结晶，不能直接蒸干，否则会失去结晶水或促进水解。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'iron-acid-base-28',
      type: 'short',
      stem:
        '以 FeCl₃ 溶液腐蚀铜板后的废液（含 FeCl₃、FeCl₂、CuCl₂）为原料回收 Cu 并制取 FeCl₃ 溶液的流程为：废液 → 加过量铁粉，过滤 → 滤渣 → 加过量稀盐酸，过滤 → Cu；滤液 → 通入适量 Cl₂ → FeCl₃ 溶液。\n（1）写出加过量铁粉时可能发生的离子方程式；\n（2）滤渣中一定含有什么物质？\n（3）写出滤渣加过量稀盐酸时发生反应的离子方程式，并说明该步骤的目的；\n（4）写出通入 Cl₂ 时发生反应的离子方程式，并说明为什么 Cl₂ 必须"适量"；\n（5）如何设计实验检验最终所得的 FeCl₃ 溶液中不含 Fe²⁺？',
      answer:
        '（1）2Fe³⁺ + Fe = 3Fe²⁺、Cu²⁺ + Fe = Fe²⁺ + Cu；\n（2）一定含有 Cu 和过量的 Fe；\n（3）Fe + 2H⁺ = Fe²⁺ + H₂↑，目的是溶解过量的铁粉，使 Cu 分离出来；\n（4）2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻；Cl₂ 过量会引入新杂质；\n（5）取少量 FeCl₃ 溶液，滴加 K₃[Fe(CN)₆] 溶液，若不产生蓝色沉淀，则说明不含 Fe²⁺。',
      analysis:
        '（1）废液中 Fe³⁺ 先与 Fe 反应：2Fe³⁺ + Fe = 3Fe²⁺；随后 Cu²⁺ 被置换：Cu²⁺ + Fe = Fe²⁺ + Cu。\n（2）铁粉过量，Cu²⁺ 被完全置换为 Cu，滤渣中一定有 Cu 和剩余 Fe。\n（3）加过量稀盐酸，Fe 溶解：Fe + 2H⁺ = Fe²⁺ + H₂↑，Cu 不与稀盐酸反应，过滤、洗涤、干燥得到 Cu。\n（4）滤液主要为 FeCl₂，通入适量 Cl₂ 把它氧化为 FeCl₃：2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻；若 Cl₂ 过量会引入新的杂质。\n（5）检验 Fe²⁺ 可用 K₃[Fe(CN)₆] 溶液，生成蓝色沉淀即含 Fe²⁺；不变蓝则不含 Fe²⁺（不能用 KSCN，因为原溶液已含 Fe³⁺，也不能先加氯水）。',
      source: '高考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-29',
      type: 'short',
      stem:
        '某 FeCl₃ 和 CuCl₂ 的混合溶液 100 mL，其中 c(Fe³⁺)=0.2 mol/L、c(Cu²⁺)=0.1 mol/L。向其中加入一定量铁粉，充分反应后过滤。（M(Fe)=56 g/mol）\n（1）若加入 0.01 mol 铁粉，写出发生的离子方程式，并求反应后溶液中 Fe³⁺、Cu²⁺ 的物质的量；\n（2）若加入 0.02 mol 铁粉，求最终溶液中 Fe²⁺ 的物质的量；\n（3）若要使 Fe³⁺、Cu²⁺ 恰好全部还原（分别生成 Fe²⁺、Cu），至少需加入铁粉多少克？',
      answer:
        '（1）2Fe³⁺ + Fe = 3Fe²⁺；n(Fe³⁺)=0，n(Cu²⁺)=0.01 mol；\n（2）0.04 mol；\n（3）1.12 g。',
      analysis:
        '初始：n(Fe³⁺)=0.1 L×0.2 mol/L=0.02 mol，n(Cu²⁺)=0.1 L×0.1 mol/L=0.01 mol；氧化性 Fe³⁺ > Cu²⁺，铁粉先还原 Fe³⁺。\n（1）0.01 mol Fe 与 0.02 mol Fe³⁺ 恰好完全反应：2Fe³⁺ + Fe = 3Fe²⁺，消耗全部 Fe³⁺，生成 Fe²⁺ 0.03 mol；Cu²⁺ 未反应，仍为 0.01 mol。\n（2）加入 0.02 mol Fe：先消耗 0.01 mol Fe 还原 Fe³⁺，生成 Fe²⁺ 0.03 mol；剩余 0.01 mol Fe 置换 Cu²⁺：Cu²⁺ + Fe = Fe²⁺ + Cu，又生成 Fe²⁺ 0.01 mol，Fe²⁺ 共 0.03+0.01=0.04 mol，Cu²⁺ 恰好完全反应。\n（3）由（2）可知恰好全部还原需 Fe 0.02 mol，质量 m=0.02×56=1.12 g。',
      source: '高考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    }
  ],

  feoh2: [
    {
      id: 'feoh2-10',
      type: 'short',
      stem:
        '某同学欲证明某 Fe(OH)₂ 沉淀是否已被部分氧化为 Fe(OH)₃。\n（1）Fe(OH)₂ 在空气中被氧化的现象和化学方程式；\n（2）设计实验证明沉淀中同时含有 Fe²⁺ 和 Fe³⁺；\n（3）实验室制备 Fe(OH)₂ 时，如何防止其被氧化？\n（4）写出 Fe(OH)₃ 与盐酸反应的离子方程式。',
      answer:
        '（1）白色沉淀迅速变为灰绿色，最终变为红褐色：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃。\n（2）取沉淀加稀盐酸溶解，将溶液分为两份：一份滴加 KSCN 溶液，变血红色说明含 Fe³⁺；另一份滴加 K₃[Fe(CN)₆] 溶液，产生蓝色沉淀说明含 Fe²⁺。\n（3）将 NaOH 溶液煮沸除去溶解氧，用长滴管将 NaOH 溶液插入 FeSO₄ 溶液液面下滴加，并在液面上覆盖一层植物油（或苯）隔绝空气。\n（4）Fe(OH)₃ + 3H⁺ = Fe³⁺ + 3H₂O。',
      analysis:
        '（1）Fe(OH)₂ 为白色，被氧化后生成红褐色 Fe(OH)₃。\n（2）检验 Fe³⁺ 用 KSCN；检验 Fe²⁺ 可用 K₃[Fe(CN)₆]，生成蓝色沉淀，且可避免 Cl⁻ 对检验的干扰。\n（3）防止氧化的关键是除去溶解氧并隔绝空气。\n（4）Fe(OH)₃ 是难溶碱，与盐酸反应生成 Fe³⁺ 和水。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  classification: [
    {
      id: 'classification-9',
      type: 'short',
      stem:
        '某同学用饱和 FeCl₃ 溶液制备 Fe(OH)₃ 胶体。\n（1）简述制备方法和现象；\n（2）写出反应的化学方程式；\n（3）如何用丁达尔效应验证所得分散系是胶体？\n（4）能否用滤纸将 Fe(OH)₃ 胶体与溶液分离？为什么？',
      answer:
        '（1）向沸水中逐滴加入饱和 FeCl₃ 溶液，继续煮沸至液体呈红褐色，立即停止加热。\n（2）FeCl₃ + 3H₂O =Δ= Fe(OH)₃(胶体) + 3HCl。\n（3）用激光笔从侧面照射，若出现一条光亮的通路，则为胶体。\n（4）不能；胶体粒子直径 1~100 nm，能透过滤纸，应用半透膜进行渗析。',
      analysis:
        '（1）制备胶体的关键是“沸水、饱和 FeCl₃、逐滴加入、红褐色即停”，不能久煮，否则会聚沉。\n（2）FeCl₃ 水解生成 Fe(OH)₃ 胶体和 HCl。\n（3）丁达尔效应是胶体粒子对光的散射，溶液无此现象。\n（4）滤纸孔径较大，胶体粒子能透过滤纸，但不能透过半透膜，故用渗析法分离。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'solution-prep': [
    {
      id: 'solution-prep-10',
      type: 'short',
      stem:
        '实验室需要配制 480 mL 0.1 mol/L CuSO₄ 溶液。\n（1）应选用什么规格的容量瓶？\n（2）若用 CuSO₄·5H₂O 配制，需称取多少克？（M(CuSO₄·5H₂O)=250 g/mol）\n（3）简述配制的主要步骤；\n（4）下列操作会使所配溶液浓度偏低的是（填字母）：A. 未洗涤烧杯和玻璃棒；B. 定容时俯视刻度线；C. 容量瓶内有少量蒸馏水；D. 定容时仰视刻度线。',
      answer:
        '（1）500 mL 容量瓶。\n（2）12.5 g。\n（3）计算 → 称量 → 溶解 → 冷却 → 转移 → 洗涤 → 定容 → 摇匀。\n（4）A、D。',
      analysis:
        '（1）容量瓶规格没有 480 mL，应选择最接近且大于所需体积的 500 mL 容量瓶，按 500 mL 计算。\n（2）n(CuSO₄)=0.5×0.1=0.05 mol，m=0.05×250=12.5 g。\n（3）注意溶解后要冷却至室温再转移，转移后要洗涤烧杯和玻璃棒 2~3 次。\n（4）A 损失溶质，浓度偏低；B 俯视使加水偏少，浓度偏高；C 容量瓶中原有少量水不影响溶质和最终体积，无影响；D 仰视使加水偏多，浓度偏低。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'periodic-law': [
    {
      id: 'periodic-law-10',
      type: 'short',
      stem:
        '短周期元素 X、Y、Z、W 的原子序数依次增大。X 的原子半径最小；Y 的最外层电子数是内层电子数的 3 倍；Z 的氢氧化物具有两性；W 与 Z 同周期，且其最高价氧化物对应水化物的酸性在同周期中最强。\n（1）推断 X、Y、Z、W 分别是哪种元素；\n（2）比较 Y、Z、W 的原子半径大小；\n（3）写出 Z 的氢氧化物与 NaOH 溶液反应的离子方程式；\n（4）比较 W 与 Z 的非金属性强弱，并举一例说明。',
      answer:
        '（1）X 为 H，Y 为 O，Z 为 Al，W 为 Cl。\n（2）原子半径：Al > Cl > O。\n（3）Al(OH)₃ + OH⁻ = AlO₂⁻ + 2H₂O。\n（4）Cl 的非金属性比 Al 强；例如 HClO₄ 是强酸，而 Al(OH)₃ 是两性氢氧化物。',
      analysis:
        '（1）短周期中原子半径最小的是 H；Y 的最外层电子数是内层电子数的 3 倍，内层为 2 个电子，最外层为 6 个，故 Y 为 O；氢氧化物具有两性的是 Al；第三周期中最高价氧化物对应水化物酸性最强的是 HClO₄，故 W 为 Cl。\n（2）同周期从左到右原子半径减小，故 Al>Cl；O 在第二周期，电子层数少，半径最小，故 Al>Cl>O。\n（3）Al(OH)₃ 是两性氢氧化物，能溶于强碱生成偏铝酸盐。\n（4）非金属性越强，最高价氧化物对应水化物的酸性越强；HClO₄ 为强酸，Al(OH)₃ 为两性氢氧化物，故 Cl 的非金属性强于 Al。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  sodium: [
    {
      id: 'sodium-12',
      type: 'short',
      stem:
        '有两瓶白色固体，分别是 Na₂CO₃ 和 NaHCO₃。\n（1）如何用加热法区分？写出有关化学方程式；\n（2）如何用滴加盐酸的方法区分？说明现象差异；\n（3）除去 Na₂CO₃ 固体中少量 NaHCO₃ 的方法是什么？\n（4）除去 NaHCO₃ 溶液中少量 Na₂CO₃ 的方法是什么？',
      answer:
        '（1）分别加热，能分解产生使澄清石灰水变浑浊气体的是 NaHCO₃：2NaHCO₃ =Δ= Na₂CO₃ + CO₂↑ + H₂O；Na₂CO₃ 不分解。\n（2）逐滴加入盐酸，立即产生气泡的是 NaHCO₃；开始无明显气泡、后产生气泡的是 Na₂CO₃。\n（3）加热至质量不再变化。\n（4）通入足量 CO₂：Na₂CO₃ + CO₂ + H₂O = 2NaHCO₃。',
      analysis:
        '（1）NaHCO₃ 热稳定性差，受热分解；Na₂CO₃ 热稳定性强。\n（2）NaHCO₃ 与 H⁺ 一步反应生成 CO₂；Na₂CO₃ 先与 H⁺ 生成 HCO₃⁻，再生成 CO₂，故前者立即冒泡，后者开始不明显。\n（3）加热可使 NaHCO₃ 转化为 Na₂CO₃，且不引入新杂质。\n（4）通入 CO₂ 可使 Na₂CO₃ 转化为 NaHCO₃，不引入新杂质。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  metals: [
    {
      id: 'metals-10',
      type: 'short',
      stem:
        '铝热反应可用于焊接钢轨：2Al + Fe₂O₃ =高温= 2Fe + Al₂O₃。\n（1）该反应属于哪种基本反应类型？是否为氧化还原反应？\n（2）指出氧化剂和还原剂；\n（3）若用 5.4 g Al 与足量 Fe₂O₃ 反应，求生成 Fe 的物质的量和质量；（M(Al)=27 g/mol，M(Fe)=56 g/mol）\n（4）铝热反应在工业上还有哪些应用？',
      answer:
        '（1）置换反应；是氧化还原反应。\n（2）Fe₂O₃ 是氧化剂，Al 是还原剂。\n（3）n(Fe)=0.2 mol，m(Fe)=11.2 g。\n（4）焊接钢轨、冶炼难熔金属（如 Cr、Mn、V 等）。',
      analysis:
        '（1）铝置换出铁，属于置换反应；反应中有元素化合价变化，属于氧化还原反应。\n（2）Fe 由 +3 降到 0，Fe₂O₃ 被还原，作氧化剂；Al 由 0 升到 +3，被氧化，作还原剂。\n（3）n(Al)=5.4/27=0.2 mol，由方程式 2Al~2Fe，n(Fe)=0.2 mol，m=0.2×56=11.2 g。\n（4）铝热反应放出大量热，可用于焊接钢轨和冶炼难熔金属。',
      source: '高考题型改编',
      difficulty: 3
    }
  ]
}
