import type { Exercise } from '../../core/types'

/** 每章单元过关练习（按 chapterId 组织） */
export const chapterExercises: Record<string, Exercise[]> = {
  ch5: [
    { id: 'ch5-u1', type: 'single', stem: '下列物质中，不能由单质直接化合得到的是：', options: ['FeS', 'Cu₂S', 'SO₃', 'SO₂'], answer: 'C', analysis: '硫与变价金属生成低价硫化物：Fe + S =Δ= FeS、2Cu + S =Δ= Cu₂S；S + O₂ =点燃= SO₂；SO₃ 需 SO₂ 催化氧化得到，不能由 S 直接燃烧生成。' },
    { id: 'ch5-u2', type: 'single', stem: '将 SO₂ 通入品红溶液，溶液褪色；再加热该溶液，现象是：', options: ['恢复红色', '颜色不变', '变蓝色', '产生白色沉淀'], answer: 'A', analysis: 'SO₂ 与品红结合生成不稳定的无色物质，加热后该物质分解，品红恢复红色，体现 SO₂ 漂白的可逆性。' },
    { id: 'ch5-u3', type: 'single', stem: '实验室制取 NH₃ 并干燥，应选用的干燥剂是：', options: ['浓硫酸', '碱石灰', '无水 CaCl₂', 'P₂O₅'], answer: 'B', analysis: 'NH₃ 是碱性气体，只能用碱石灰等碱性干燥剂；浓硫酸、P₂O₅ 为酸性干燥剂，无水 CaCl₂ 会与 NH₃ 形成络合物。' },
    { id: 'ch5-u4', type: 'single', stem: '下列关于硅及其化合物的说法正确的是：', options: ['SiO₂ 能与水反应生成 H₂SiO₃', '高纯硅可用于制造光导纤维', 'SiO₂ 能与 NaOH 溶液反应', '硅酸是强酸'], answer: 'C', analysis: 'SiO₂ 不溶于水也不与水反应；光导纤维主要成分是 SiO₂，不是 Si；SiO₂ 是酸性氧化物，能与 NaOH 反应；硅酸是弱酸。' },
    { id: 'ch5-u5', type: 'fill', stem: '铜与浓硫酸共热反应中，若参加反应的 H₂SO₄ 为 2 mol，则被还原的 H₂SO₄ 为____mol。', answer: '1', accept: ['1', '1mol'], analysis: 'Cu + 2H₂SO₄(浓) =Δ= CuSO₄ + SO₂↑ + 2H₂O，2 mol H₂SO₄ 中 1 mol 被还原为 SO₂，另 1 mol 表现酸性生成 CuSO₄。' },
    { id: 'ch5-u6', type: 'fill', stem: '检验 SO₄²⁻ 时，为排除 CO₃²⁻、SO₃²⁻ 等干扰，应先加入足量____。', answer: '稀盐酸', accept: ['盐酸', 'HCl', '稀HCl'], analysis: '先加足量稀盐酸排除 CO₃²⁻、SO₃²⁻、Ag⁺ 等干扰，再滴加 BaCl₂ 溶液；不能用稀硝酸，防止氧化 SO₃²⁻。' },
    { id: 'ch5-u7', type: 'judge', stem: 'SO₂ 使品红溶液褪色和使溴水褪色，都体现 SO₂ 的漂白性。', answer: '错', analysis: 'SO₂ 使品红褪色体现漂白性；使溴水褪色是因为 SO₂ 被 Br₂ 氧化，体现还原性。' },
    { id: 'ch5-u8', type: 'short', stem: '写出铜与稀硝酸反应的离子方程式。', answer: '3Cu + 8H⁺ + 2NO₃⁻ = 3Cu²⁺ + 2NO↑ + 4H₂O', analysis: '稀硝酸被还原为 NO，Cu 被氧化为 Cu²⁺；HNO₃ 既作氧化剂又表现酸性，离子方程式中 H⁺ 和 NO₃⁻ 都参加反应。', autoGradable: true }
  ],
  ch6: [
    { id: 'ch6-u1', type: 'single', stem: '下列反应中，属于放热反应的是：', options: ['Ba(OH)₂·8H₂O 与 NH₄Cl 反应', 'C 与 CO₂ 高温反应', '酸碱中和反应', 'CaCO₃ 高温分解'], answer: 'C', analysis: '酸碱中和反应是常见放热反应；Ba(OH)₂·8H₂O 与 NH₄Cl 反应、C 与 CO₂ 反应、CaCO₃ 分解均为吸热反应。' },
    { id: 'ch6-u2', type: 'single', stem: 'Zn—Cu—稀硫酸原电池中，正极上发生的反应是：', options: ['Zn - 2e⁻ = Zn²⁺', '2H⁺ + 2e⁻ = H₂↑', 'Cu - 2e⁻ = Cu²⁺', '4OH⁻ - 4e⁻ = O₂↑ + 2H₂O'], answer: 'B', analysis: 'Zn 作负极失电子被氧化；Cu 作正极，溶液中的 H⁺ 得电子被还原为 H₂：2H⁺ + 2e⁻ = H₂↑。' },
    { id: 'ch6-u3', type: 'single', stem: '对于反应 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)，能说明达到平衡的是：', options: ['SO₂ 的消耗速率等于 SO₂ 的生成速率', 'SO₂、O₂、SO₃ 的浓度相等', '容器内气体密度不再变化', '每生成 2 mol SO₃ 同时消耗 1 mol O₂'], answer: 'A', analysis: '同一物质消耗速率等于生成速率，即 v正=v逆；浓度相等不能说明不变；气体总质量始终不变、体积不变，密度始终不变；D 中两项均为正反应方向。' },
    { id: 'ch6-u4', type: 'single', stem: '对于 N₂(g) + 3H₂(g) ⇌ 2NH₃(g)（放热反应），能使平衡向正反应方向移动的是：', options: ['升高温度', '使用催化剂', '增大压强（缩小体积）', '恒容充入 He'], answer: 'C', analysis: '升温平衡逆向移动；催化剂不移动平衡；正反应气体分子数减小，增大压强平衡正向移动；恒容充 He 不改变反应物浓度，平衡不移动。' },
    { id: 'ch6-u5', type: 'fill', stem: '在 2 L 密闭容器中发生反应，1 min 内某反应物减少 0.4 mol，则其平均反应速率为____mol/(L·min)。', answer: '0.2', accept: ['0.2', '0.2mol/(L·min)'], analysis: 'Δc=0.4 mol÷2 L=0.2 mol/L，v=Δc/Δt=0.2 mol/L÷1 min=0.2 mol/(L·min)。' },
    { id: 'ch6-u6', type: 'fill', stem: '碱性氢氧燃料电池中，负极的电极反应式为____。', answer: 'H₂ + 2OH⁻ - 2e⁻ = 2H₂O', accept: ['H2+2OH--2e-=2H2O', 'H₂+2OH⁻-2e⁻=2H₂O', 'H2 + 2OH- - 2e- = 2H2O'], analysis: '碱性条件下，H₂ 在负极失电子，生成的 H⁺ 与 OH⁻ 结合成水：H₂ + 2OH⁻ - 2e⁻ = 2H₂O。' },
    { id: 'ch6-u7', type: 'judge', stem: '催化剂能加快化学反应速率，并能提高反应物的平衡转化率。', answer: '错', analysis: '催化剂能同等程度加快正、逆反应速率，缩短达到平衡的时间，但不使平衡移动，不能提高平衡转化率。' },
    { id: 'ch6-u8', type: 'short', stem: '写出铜与浓硝酸反应的化学方程式，并指出氧化剂。', answer: 'Cu + 4HNO₃(浓) = Cu(NO₃)₂ + 2NO₂↑ + 2H₂O；氧化剂是 HNO₃。', analysis: 'Cu 由 0 价升至 +2 价，HNO₃ 中 N 由 +5 价降至 +4 价生成 NO₂，HNO₃ 作氧化剂；浓硝酸既表现氧化性又表现酸性。', autoGradable: true }
  ],
  ch7: [
    { id: 'ch7-u1', type: 'single', stem: '下列物质中，能使溴水褪色且反应类型为加成反应的是：', options: ['甲烷', '乙烯', '乙醇', '乙酸'], answer: 'B', analysis: '乙烯含碳碳双键，与 Br₂ 发生加成反应使溴水褪色；甲烷、乙醇、乙酸不能使溴水因加成而褪色。' },
    { id: 'ch7-u2', type: 'single', stem: '下列物质中，能与 NaHCO₃ 反应放出 CO₂ 的是：', options: ['乙醇', '乙酸', '乙酸乙酯', '甲烷'], answer: 'B', analysis: '乙酸含羧基，显酸性且酸性强于碳酸，能与 NaHCO₃ 反应放出 CO₂；乙醇、乙酸乙酯、甲烷不与 NaHCO₃ 反应。' },
    { id: 'ch7-u3', type: 'single', stem: '下列关于有机物的说法正确的是：', options: ['正丁烷和异丁烷互为同系物', '葡萄糖和果糖互为同分异构体', '淀粉和纤维素互为同分异构体', '乙烯和聚乙烯都能使溴水褪色'], answer: 'B', analysis: '正丁烷和异丁烷互为同分异构体；葡萄糖和果糖均为 C₆H₁₂O₆，互为同分异构体；淀粉和纤维素 n 不同，不是同分异构体；聚乙烯不含双键，不能使溴水褪色。' },
    { id: 'ch7-u4', type: 'single', stem: '实验室制取乙酸乙酯时，导管末端不能伸入饱和 Na₂CO₃ 溶液液面以下，目的是：', options: ['防止乙酸挥发', '防止乙醇挥发', '防止倒吸', '加快反应速率'], answer: 'C', analysis: '导管伸入液面以下时，受热或冷却引起压强变化可能把饱和 Na₂CO₃ 溶液倒吸入加热试管，造成事故；悬在液面上方可防止倒吸。' },
    { id: 'ch7-u5', type: 'fill', stem: '分子式为 C₄H₁₀ 的烷烃有____种同分异构体。', answer: '2', accept: ['2', '两', '二'], analysis: 'C₄H₁₀ 有正丁烷和异丁烷两种同分异构体。' },
    { id: 'ch7-u6', type: 'fill', stem: '检验葡萄糖所用的新制 Cu(OH)₂ 悬浊液与葡萄糖共热，产生____色沉淀。', answer: '砖红', accept: ['砖红', '砖红色', '红色'], analysis: '葡萄糖具有还原性，在碱性条件下加热还原新制 Cu(OH)₂ 生成砖红色 Cu₂O 沉淀。' },
    { id: 'ch7-u7', type: 'judge', stem: '蛋白质溶液中加入饱和 (NH₄)₂SO₄ 溶液析出沉淀，属于蛋白质变性。', answer: '错', analysis: '加入饱和轻金属盐溶液使蛋白质溶解度降低而析出，属于盐析，是物理变化，加水可重新溶解，不是变性。' },
    { id: 'ch7-u8', type: 'short', stem: '写出乙烯使溴的四氯化碳溶液褪色反应的化学方程式，并指出反应类型。', answer: 'CH₂=CH₂ + Br₂ → CH₂BrCH₂Br；加成反应', analysis: '乙烯含碳碳双键，与 Br₂ 发生加成反应生成 1,2-二溴乙烷，使溴的 CCl₄ 溶液褪色。', autoGradable: true }
  ],
  ch8: [
    { id: 'ch8-u1', type: 'single', stem: '工业上冶炼铝采用的方法是：', options: ['电解熔融 Al₂O₃', '电解 AlCl₃ 溶液', '用 CO 还原 Al₂O₃', '加热分解 Al₂O₃'], answer: 'A', analysis: '铝是活泼金属，采用电解熔融 Al₂O₃ 的方法冶炼，加入冰晶石作助熔剂；AlCl₃ 是共价化合物，熔融不导电；Al₂O₃ 很稳定，加热不分解。' },
    { id: 'ch8-u2', type: 'single', stem: '下列关于煤和石油综合利用的说法正确的是：', options: ['石油分馏是化学变化', '煤的干馏是物理变化', '石油裂解的主要目的是获得乙烯等短链气态烃', '煤的气化只发生物理变化'], answer: 'C', analysis: '石油分馏是物理变化；煤的干馏、气化都是化学变化；石油裂解在高温下把长链烃断裂为乙烯、丙烯等短链气态烃，作化工原料。' },
    { id: 'ch8-u3', type: 'single', stem: '下列做法不符合绿色化学思想的是：', options: ['采用无毒无害原料', '提高原子利用率', '将工业废水稀释后直接排放', '回收利用副产物'], answer: 'C', analysis: '稀释后直接排放只是降低污染物浓度，没有从源头消除污染，还可能造成污染物扩散，不符合绿色化学思想。' },
    { id: 'ch8-u4', type: 'single', stem: '形成酸雨的主要气体是：', options: ['CO₂ 和 CH₄', 'SO₂ 和 NOₓ', 'N₂ 和 O₂', 'CO 和 H₂'], answer: 'B', analysis: 'SO₂、NOₓ 溶于雨水生成硫酸、硝酸等，形成酸雨；CO₂、CH₄ 主要引起温室效应。' },
    { id: 'ch8-u5', type: 'fill', stem: '煤的气化主要反应为 C + H₂O(g) =高温= CO + ____。', answer: 'H₂', accept: ['H2', 'H₂', '氢气'], analysis: 'C + H₂O(g) =高温= CO + H₂，生成水煤气（CO 和 H₂ 的混合物），属于化学变化。' },
    { id: 'ch8-u6', type: 'fill', stem: '铵态氮肥不能与草木灰混合施用，原因是草木灰显碱性，会使 NH₄⁺ 转化为____逸出。', answer: 'NH₃', accept: ['NH3', 'NH₃', '氨气', '氨'], analysis: '草木灰主要成分 K₂CO₃，水溶液显碱性，与铵态氮肥混合会使 NH₄⁺ 转化为 NH₃ 逸出，降低氮肥肥效。' },
    { id: 'ch8-u7', type: 'judge', stem: '废电池含有重金属，属于有害垃圾，应投入有害垃圾桶。', answer: '对', analysis: '废电池含 Hg、Cd、Pb 等重金属，会污染土壤和水体，属于有害垃圾，应专门收集处理。' },
    { id: 'ch8-u8', type: 'short', stem: '写出熟石灰处理含 Cu²⁺ 废水的离子方程式。', answer: 'Cu²⁺ + 2OH⁻ = Cu(OH)₂↓', analysis: '熟石灰提供 OH⁻，使 Cu²⁺ 转化为 Cu(OH)₂ 沉淀，过滤除去，属于化学沉淀法处理重金属废水。', autoGradable: true }
  ]
}
