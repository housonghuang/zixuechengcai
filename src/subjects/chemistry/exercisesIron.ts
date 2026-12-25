import type { Exercise } from '../../core/types'

/**
 * 铁三角：高考常考配套练习（例题精讲 IronTriangleCoach.vue 同步题）
 * 覆盖转化路线、强弱氧化剂、量的问题、反应先后顺序、Fe + Fe₂O₃ 混合物、检验除杂、电子守恒计算。
 */
export const exercisesIron: Record<string, Exercise[]> = {
  'iron-triangle': [
    {
      id: 'iron-triangle-13',
      type: 'single',
      stem: '下列变化中，需要加入还原剂才能实现的是：',
      options: ['Fe → FeCl₂', 'FeCl₂ → FeCl₃', 'FeCl₃ → FeCl₂', 'FeSO₄ → Fe₂(SO₄)₃'],
      answer: 'C',
      analysis:
        '还原剂本身被氧化，能使被作用物化合价降低。FeCl₃→FeCl₂ 中 Fe 由 +3 降到 +2，需加还原剂（如铁粉、铜粉）；A、B、D 中铁元素化合价均升高，需加氧化剂。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-14',
      type: 'multiple',
      stem: '下列反应中，能生成 Fe³⁺ 的是：',
      options: ['Fe 与过量稀硝酸反应', 'Fe 与稀盐酸反应', 'Fe 在 Cl₂ 中点燃', 'Fe 与 CuSO₄ 溶液反应'],
      answer: 'AC',
      analysis:
        'A 对：稀硝酸是强氧化剂且酸过量，生成 Fe³⁺；B 错：H⁺ 是弱氧化剂，生成 Fe²⁺；C 对：Cl₂ 是强氧化剂，生成 FeCl₃；D 错：置换反应生成 Fe²⁺。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-15',
      type: 'single',
      stem: '下列离子方程式书写正确的是：',
      options: [
        'Fe + 2H⁺ = Fe³⁺ + H₂↑',
        '2Fe³⁺ + Fe = 3Fe²⁺',
        'Fe + Cu²⁺ = Fe³⁺ + Cu',
        '2Fe³⁺ + 3Cu = 2Fe + 3Cu²⁺'
      ],
      answer: 'B',
      analysis:
        'A 错：Fe 与 H⁺ 反应生成 Fe²⁺：Fe + 2H⁺ = Fe²⁺ + H₂↑；B 对：Fe 与 Fe³⁺ 生成 Fe²⁺，2Fe³⁺ + Fe = 3Fe²⁺；C 错：Fe 与 Cu²⁺ 生成 Fe²⁺：Fe + Cu²⁺ = Fe²⁺ + Cu；D 错：Fe³⁺ 只能把 Cu 氧化为 Cu²⁺ 且自身还原为 Fe²⁺：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-16',
      type: 'fill',
      stem: '向 100 mL 2 mol/L 稀硝酸中加入 5.6 g 铁粉，充分反应后生成标准状况下 NO 的体积为____L。',
      answer: '1.12',
      analysis:
        'n(Fe)=5.6÷56=0.1 mol，n(HNO₃)=0.1 L×2 mol/L=0.2 mol，n(Fe):n(HNO₃)=1:2 > 3:8，Fe 过量，按 3Fe + 8HNO₃ = 3Fe(NO₃)₂ + 2NO↑ + 4H₂O 计算，n(NO)=0.2×2/8=0.05 mol，标况下 V=0.05×22.4=1.12 L。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-17',
      type: 'single',
      stem: '某混合溶液中含有 Fe³⁺、Cu²⁺、H⁺ 各 0.02 mol，向其中加入 0.02 mol 铁粉，充分反应后溶液中 Fe²⁺ 的物质的量为：',
      options: ['0.02 mol', '0.03 mol', '0.04 mol', '0.06 mol'],
      answer: 'C',
      analysis:
        '氧化性 Fe³⁺ > Cu²⁺ > H⁺。先 2Fe³⁺ + Fe = 3Fe²⁺：0.02 mol Fe³⁺ 消耗 0.01 mol Fe，生成 0.03 mol Fe²⁺；剩余 0.01 mol Fe 与 Cu²⁺ 反应：Cu²⁺ + Fe = Fe²⁺ + Cu，又生成 0.01 mol Fe²⁺，Cu²⁺ 剩余 0.01 mol；铁粉已用完，不再与 H⁺ 反应。Fe²⁺ 共 0.04 mol。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-18',
      type: 'multiple',
      stem: '将 Fe 和 Fe₂O₃ 的混合物溶于足量稀盐酸，充分反应后滴加 KSCN 溶液，溶液不变红。下列说法正确的是：',
      options: [
        '溶液中一定没有 Fe³⁺',
        '混合物中 n(Fe) ≥ n(Fe₂O₃)',
        '反应过程中一定有 H₂ 生成',
        '若无气体生成且固体恰好完全溶解，则 n(Fe) = n(Fe₂O₃)'
      ],
      answer: 'ABD',
      analysis:
        'KSCN 不变红说明溶液中无 Fe³⁺，Fe³⁺ 已被 Fe 完全还原，A 对；Fe₂O₃ 溶于盐酸生成 2 倍物质的量的 Fe³⁺，还原这些 Fe³⁺ 需要等物质的量的 Fe，故 n(Fe) ≥ n(Fe₂O₃)，B 对；若 n(Fe) > n(Fe₂O₃)，多余的 Fe 才与 H⁺ 反应生成 H₂，恰好相等时无气体，故 C 不一定，错；无气体且恰好溶解时 Fe 刚好把 Fe³⁺ 还原完，n(Fe)=n(Fe₂O₃)，D 对。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-19',
      type: 'fill',
      stem: '将 21.6 g Fe 和 Fe₂O₃ 的混合物溶于足量稀盐酸，固体恰好完全溶解且无气体放出，滴加 KSCN 溶液不变红，则混合物中 Fe₂O₃ 的质量为____g。',
      answer: '16',
      analysis:
        '设 n(Fe)=x mol、n(Fe₂O₃)=y mol。无气体且 KSCN 不变红，说明 Fe 恰好把 Fe³⁺ 全部还原，Fe₂O₃~2Fe³⁺~Fe，故 x=y；又 56x+160y=21.6，得 216x=21.6，x=y=0.1 mol。m(Fe₂O₃)=0.1×160=16 g（Fe 为 5.6 g）。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-20',
      type: 'single',
      stem: '除去铁粉中混有的少量铝粉，可选用的试剂是：',
      options: ['稀盐酸', 'NaOH 溶液', 'CuSO₄ 溶液', '稀硝酸'],
      answer: 'B',
      analysis:
        'Al 能与 NaOH 溶液反应而 Fe 不反应：2Al + 2OH⁻ + 2H₂O = 2AlO₂⁻ + 3H₂↑，过滤、洗涤、干燥即可得到铁粉。稀盐酸、CuSO₄ 溶液、稀硝酸都能与 Fe 反应，会把主要物质消耗掉。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-21',
      type: 'single',
      stem: '检验 FeCl₂ 溶液中是否含有 Fe³⁺，应选用的试剂是：',
      options: ['KSCN 溶液', 'NaOH 溶液', '氯水', '铁粉'],
      answer: 'A',
      analysis:
        'Fe³⁺ 遇 KSCN 溶液变血红色，操作简便、现象明显。NaOH 与 Fe²⁺ 也会产生白色沉淀并逐渐变色，干扰判断；氯水会把 Fe²⁺ 氧化为 Fe³⁺；铁粉会把 Fe³⁺ 还原，无法检验。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-22',
      type: 'fill',
      stem: '向某溶液中先滴加 KSCN 溶液，无明显现象，再滴加氯水后溶液变血红色，则原溶液中含有的阳离子是____。',
      answer: 'Fe²⁺',
      accept: ['Fe2+', '亚铁离子'],
      analysis:
        '先加 KSCN 不变色说明原溶液无 Fe³⁺；再加氯水变红说明氯水把原溶液中的 Fe²⁺ 氧化为 Fe³⁺，生成了 Fe³⁺ 遇 KSCN 变红，故原溶液含 Fe²⁺。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-23',
      type: 'single',
      stem: '下列关于 Fe₃O₄ 的说法正确的是：',
      options: [
        'Fe₃O₄ 是 FeO 和 Fe₂O₃ 组成的混合物',
        'Fe₃O₄ 与盐酸反应只生成 Fe³⁺',
        'Fe₃O₄ 中 Fe²⁺ 与 Fe³⁺ 的物质的量之比为 1:2',
        'Fe₃O₄ 不能与 CO 在高温下反应'
      ],
      answer: 'C',
      analysis:
        'Fe₃O₄ 是纯净物，可看作 FeO·Fe₂O₃，其中 Fe²⁺ 与 Fe³⁺ 的物质的量之比为 1:2，A 错、C 对；与盐酸反应生成 Fe²⁺ 和 Fe³⁺，B 错；Fe₃O₄ + 4CO =高温= 3Fe + 4CO₂，D 错。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-24',
      type: 'multiple',
      stem: '设 NA 为阿伏加德罗常数的值，下列关于铁及其化合物反应的说法正确的是：',
      options: [
        '1 mol Fe 与足量 Cl₂ 完全反应，转移电子数为 3NA',
        '1 mol Fe 与足量稀盐酸完全反应，转移电子数为 3NA',
        '1 mol Fe 与足量稀硝酸完全反应，转移电子数为 3NA',
        '1 mol Cu 与足量 FeCl₃ 溶液完全反应，转移电子数为 2NA'
      ],
      answer: 'ACD',
      analysis:
        'A 对：Fe→FeCl₃，1 mol Fe 失 3 mol 电子；B 错：Fe→FeCl₂，1 mol Fe 失 2 mol 电子；C 对：Fe→Fe(NO₃)₃，1 mol Fe 失 3 mol 电子；D 对：Cu + 2Fe³⁺ = Cu²⁺ + 2Fe²⁺，1 mol Cu 失 2 mol 电子。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-25',
      type: 'single',
      stem: '5.6 g 铁粉与足量硫粉混合加热，充分反应后生成 FeS 的物质的量为：',
      options: ['0.05 mol', '0.1 mol', '0.15 mol', '0.2 mol'],
      answer: 'B',
      analysis:
        'Fe + S =Δ= FeS，n(Fe)=5.6÷56=0.1 mol，硫粉足量，Fe 完全转化为 FeS，n(FeS)=0.1 mol。S 是弱氧化剂，产物为 FeS（+2 价）而不是 Fe₂S₃。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-26',
      type: 'single',
      stem: '向某浅绿色溶液中加入少量氯水后溶液变黄，再加入少量锌粉后溶液又变浅绿色，则溶液中的金属阳离子变化顺序是：',
      options: [
        'Fe²⁺ → Fe³⁺ → Fe²⁺',
        'Fe³⁺ → Fe²⁺ → Fe³⁺',
        'Fe²⁺ → Fe → Fe²⁺',
        'Fe³⁺ → Fe → Fe²⁺'
      ],
      answer: 'A',
      analysis:
        '浅绿色说明含 Fe²⁺；加氯水后变黄，是氯水把 Fe²⁺ 氧化为 Fe³⁺（2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻）；再加锌粉，Zn 把 Fe³⁺ 还原为 Fe²⁺（Zn + 2Fe³⁺ = Zn²⁺ + 2Fe²⁺），故顺序为 Fe²⁺ → Fe³⁺ → Fe²⁺。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-27',
      type: 'fill',
      stem: '32 g Fe₂O₃ 与足量 CO 在高温下充分反应，得到 Fe 的质量为____g（M(Fe₂O₃)=160 g/mol）。',
      answer: '22.4',
      analysis:
        'n(Fe₂O₃)=32÷160=0.2 mol，由 Fe₂O₃ + 3CO =高温= 2Fe + 3CO₂ 及铁元素守恒，n(Fe)=0.2×2=0.4 mol，m(Fe)=0.4×56=22.4 g。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-triangle-28',
      type: 'short',
      stem: '写出用 FeCl₃ 溶液腐蚀印刷电路铜板的离子方程式：',
      answer: '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺',
      accept: [
        '2Fe3+ + Cu = 2Fe2+ + Cu2+',
        '2Fe3++Cu=2Fe2++Cu2+',
        '2Fe3+ + Cu = 2Fe2+ + Cu2+'
      ],
      analysis:
        'Fe³⁺ 具有氧化性，能把 Cu 氧化为 Cu²⁺，自身被还原为 Fe²⁺：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺。易错点：Fe³⁺ 只能把 Cu 氧化为 Cu²⁺（不能生成 Fe），配平时注意 Fe 原子与电荷守恒。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ]
}
