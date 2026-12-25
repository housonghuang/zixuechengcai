import type { Exercise } from '../../core/types'

/**
 * 铁的化合物与酸碱盐：高考常考配套练习（例题精讲 IronAcidBaseCoach.vue 同步题）
 * 覆盖价类二维图、氧化物与氢氧化物、Fe³⁺/Fe²⁺ 氧化还原、除杂、溶液配制与铁盐计算。
 */
export const exercisesIronAcidBase: Record<string, Exercise[]> = {
  'iron-acid-base': [
    {
      id: 'iron-acid-base-12',
      type: 'single',
      stem: '下列铁及其化合物的颜色描述错误的是：',
      options: ['FeO 为黑色', 'Fe₂O₃ 为红棕色', 'Fe(OH)₂ 为红褐色', 'Fe(OH)₃ 为红褐色'],
      answer: 'C',
      analysis:
        'Fe(OH)₂ 是白色难溶固体，在空气中被氧化后变为灰绿色，最终变为红褐色 Fe(OH)₃；红褐色是 Fe(OH)₃ 的颜色，C 错误。FeO 黑色、Fe₂O₃ 红棕色、Fe(OH)₃ 红褐色均正确。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-13',
      type: 'single',
      stem: '下列氧化物中，不属于碱性氧化物的是：',
      options: ['FeO', 'Fe₂O₃', 'Fe₃O₄', 'CaO'],
      answer: 'C',
      analysis:
        'FeO、Fe₂O₃、CaO 与酸反应只生成对应的盐和水，都是碱性氧化物；Fe₃O₄ 与酸反应生成 Fe²⁺ 和 Fe³⁺ 两种盐，不属于碱性氧化物（本身是纯净物，可看作 FeO·Fe₂O₃）。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-14',
      type: 'fill',
      stem: '1 mol Fe₃O₄ 与足量稀盐酸充分反应，生成的 Fe³⁺ 为____mol。',
      answer: '2',
      analysis:
        'Fe₃O₄ 可看作 FeO·Fe₂O₃，1 mol Fe₃O₄ 含 1 mol Fe²⁺ 和 2 mol Fe³⁺；与足量盐酸反应：Fe₃O₄ + 8H⁺ = Fe²⁺ + 2Fe³⁺ + 4H₂O，生成 Fe³⁺ 2 mol。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-15',
      type: 'multiple',
      stem: '下列关于铁的氧化物的说法正确的是：',
      options: [
        'FeO 在空气中受热会生成 Fe₃O₄',
        'Fe₂O₃ 俗称铁红，可用于制红色油漆',
        'Fe₃O₄ 与足量盐酸反应只生成 Fe³⁺',
        'FeO、Fe₂O₃、Fe₃O₄ 都能被 CO 在高温下还原为 Fe'
      ],
      answer: 'ABD',
      analysis:
        'A 对：6FeO + O₂ =Δ= 2Fe₃O₄；B 对：Fe₂O₃ 为红棕色，俗称铁红，可作红色油漆和涂料；C 错：Fe₃O₄ + 8H⁺ = Fe²⁺ + 2Fe³⁺ + 4H₂O，生成 Fe²⁺ 和 Fe³⁺；D 对：三种氧化物都能被 CO 高温还原为 Fe。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-16',
      type: 'single',
      stem: '下列离子方程式书写正确的是：',
      options: [
        'Fe₃O₄ + 8H⁺ = 3Fe³⁺ + 4H₂O',
        'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O',
        'FeO + 2H⁺ = Fe³⁺ + H₂O',
        'Fe(OH)₂ + 2H⁺ = Fe³⁺ + 2H₂O'
      ],
      answer: 'B',
      analysis:
        'A 错：Fe₃O₄ 与酸生成 Fe²⁺ 和 Fe³⁺：Fe₃O₄ + 8H⁺ = Fe²⁺ + 2Fe³⁺ + 4H₂O；B 对：Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O；C 错：FeO 生成 Fe²⁺：FeO + 2H⁺ = Fe²⁺ + H₂O；D 错：Fe(OH)₂ 生成 Fe²⁺：Fe(OH)₂ + 2H⁺ = Fe²⁺ + 2H₂O。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-17',
      type: 'multiple',
      stem: '下列关于铁的氢氧化物的说法正确的是：',
      options: [
        'Fe(OH)₂ 是白色难溶固体',
        'Fe(OH)₂ 在空气中迅速被氧化，颜色变为灰绿色，最终变为红褐色',
        'Fe(OH)₃ 受热分解生成 Fe₂O₃ 和 H₂O',
        'Fe(OH)₃ 能溶于 NaOH 溶液'
      ],
      answer: 'ABC',
      analysis:
        'A 对：Fe(OH)₂ 为白色难溶固体；B 对：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃，白色迅速变灰绿色，最终变红褐色；C 对：2Fe(OH)₃ =Δ= Fe₂O₃ + 3H₂O；D 错：Fe(OH)₃ 不是两性氢氧化物，不与 NaOH 溶液反应（Al(OH)₃ 才溶于 NaOH）。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-18',
      type: 'single',
      stem: '将 FeSO₄ 溶液与 NaOH 溶液混合，静置片刻后可观察到的现象是：',
      options: [
        '立即生成红褐色沉淀',
        '生成白色沉淀，迅速变为灰绿色，最终变为红褐色',
        '生成白色沉淀且长期不变色',
        '产生大量无色气泡'
      ],
      answer: 'B',
      analysis:
        'FeSO₄ 与 NaOH 生成白色 Fe(OH)₂ 沉淀：Fe²⁺ + 2OH⁻ = Fe(OH)₂↓；Fe(OH)₂ 极易被空气中 O₂ 氧化：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃，颜色由白色迅速变灰绿色，最终变红褐色。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-19',
      type: 'multiple',
      stem: '下列反应中，Fe³⁺ 作氧化剂的是：',
      options: [
        '2Fe³⁺ + Fe = 3Fe²⁺',
        '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺',
        '2Fe³⁺ + 2I⁻ = 2Fe²⁺ + I₂',
        'Fe³⁺ + 3NH₃·H₂O = Fe(OH)₃↓ + 3NH₄⁺'
      ],
      answer: 'ABC',
      analysis:
        '氧化剂在反应中得电子、化合价降低。A、B、C 中 Fe³⁺ 均被还原为 Fe²⁺，作氧化剂；D 是复分解反应，Fe 化合价不变，Fe³⁺ 不作氧化剂。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-20',
      type: 'fill',
      stem: '向 FeCl₃ 溶液中加入过量铁粉，充分反应后溶液颜色由棕黄色变为____色。',
      answer: '浅绿',
      accept: ['浅绿色'],
      analysis:
        '发生反应 2Fe³⁺ + Fe = 3Fe²⁺，Fe³⁺（棕黄色）被还原为 Fe²⁺（浅绿色），铁粉过量后过滤即可得到 FeCl₂ 溶液。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-21',
      type: 'single',
      stem: '除去 FeCl₃ 溶液中混有的少量 FeCl₂，应加入的试剂是：',
      options: ['过量铁粉', '适量氯水', 'NaOH 溶液', '铜粉'],
      answer: 'B',
      analysis:
        '通入适量氯水：2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻，把 Fe²⁺ 氧化为 Fe³⁺，且不引入新杂质。铁粉会把 Fe³⁺ 还原；NaOH 会使 Fe³⁺ 沉淀并引入 Na⁺；铜粉会消耗 Fe³⁺ 并引入 Cu²⁺。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-22',
      type: 'single',
      stem: '实验室配制并保存 FeSO₄ 溶液，下列做法正确的是：',
      options: [
        '加入少量铁粉和稀硫酸',
        '加入少量铜粉',
        '加入少量 NaOH 溶液',
        '敞口放置，长期保存'
      ],
      answer: 'A',
      analysis:
        'Fe²⁺ 易被氧化、易水解：加入少量稀硫酸抑制 Fe²⁺ 水解，加入少量铁粉把被氧化生成的 Fe³⁺ 还原为 Fe²⁺；溶液应现配现用。铜粉会引入 Cu²⁺，NaOH 会生成 Fe(OH)₂ 沉淀，敞口放置会被空气氧化。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-23',
      type: 'multiple',
      stem: '下列关于铁盐、亚铁盐溶液的说法正确的是：',
      options: [
        '蒸发 FeCl₃ 溶液至干并灼烧，最终得到 Fe₂O₃',
        '配制 FeCl₃ 溶液时加入少量稀盐酸可抑制 Fe³⁺ 水解',
        '蒸干 FeCl₂ 溶液并灼烧，最终得到 FeCl₂ 固体',
        'FeCl₃ 溶液可用于腐蚀铜板制作印刷电路板'
      ],
      answer: 'ABD',
      analysis:
        'A 对：FeCl₃ 水解生成 Fe(OH)₃，灼烧分解为 Fe₂O₃；B 对：加少量稀盐酸抑制 Fe³⁺ 水解；C 错：Fe²⁺ 被空气氧化且水解，灼烧最终得到 Fe₂O₃；D 对：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-24',
      type: 'single',
      stem: '向 0.1 mol FeCl₃ 的水溶液中加入 0.05 mol Cu 粉，充分反应后溶液中 Fe²⁺ 的物质的量为：',
      options: ['0.05 mol', '0.1 mol', '0.15 mol', '0.2 mol'],
      answer: 'B',
      analysis:
        '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺，0.1 mol Fe³⁺ 恰好消耗 0.05 mol Cu，生成 Fe²⁺ 0.1 mol、Cu²⁺ 0.05 mol，Fe³⁺ 与 Cu 均无剩余。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-25',
      type: 'fill',
      stem: '向 100 mL 1 mol/L FeCl₃ 溶液中加入过量铁粉，充分反应后溶液中 Fe²⁺ 的物质的量为____mol。',
      answer: '0.15',
      analysis:
        'n(FeCl₃)=0.1 L×1 mol/L=0.1 mol，即 n(Fe³⁺)=0.1 mol。由 2Fe³⁺ + Fe = 3Fe²⁺ 知 0.1 mol Fe³⁺ 生成 Fe²⁺ 0.15 mol，消耗 Fe 0.05 mol，铁粉过量，故 n(Fe²⁺)=0.15 mol。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-26',
      type: 'single',
      stem: 'FeCl₃ 可用于净水，其主要原因是：',
      options: [
        'Fe³⁺ 水解生成 Fe(OH)₃ 胶体，胶体具有吸附性',
        'Fe³⁺ 具有强氧化性，能杀菌消毒',
        'Fe³⁺ 与水中杂质直接反应生成沉淀',
        'FeCl₃ 溶液显酸性，能中和碱性杂质'
      ],
      answer: 'A',
      analysis:
        'Fe³⁺ 水解生成 Fe(OH)₃ 胶体，胶体粒子具有较大的比表面积，能吸附水中悬浮杂质使其沉降，从而起到净水作用；Fe³⁺ 不具有杀菌消毒作用，净水不等于消毒。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-acid-base-27',
      type: 'short',
      stem: '写出 FeCl₃ 溶液与 H₂S 反应的离子方程式：',
      answer: '2Fe³⁺ + H₂S = 2Fe²⁺ + S↓ + 2H⁺',
      accept: [
        '2Fe3+ + H2S = 2Fe2+ + S↓ + 2H+',
        '2Fe3+ + H2S = 2Fe2+ + S + 2H+'
      ],
      analysis:
        'Fe³⁺ 具有氧化性，把 H₂S 中的 −2 价硫氧化为单质 S，自身被还原为 Fe²⁺：2Fe³⁺ + H₂S = 2Fe²⁺ + S↓ + 2H⁺。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ]
}
