import type { Exercise } from '../../core/types'

/**
 * 九年级上册化学单元过关题库：按 chapterId 组织，jc9-0 为 5 题，其余每章 10 题，共 75 题。
 * 混合单选、填空与判断（answer 为「对」/「错」），难度 1~3。
 */
export const unitExercises: Record<string, Exercise[]> = {
  'jc9-0': [
    {
      id: 'jc9-0-u1',
      type: 'single',
      stem: '下列变化中属于化学变化的是：',
      options: ['把纸张撕碎', '冰融化成水', '葡萄发酵酿酒', '酒精挥发'],
      answer: 'C',
      analysis: '葡萄发酵生成酒精等新物质，属化学变化；撕碎、融化、挥发均未生成新物质，属物理变化。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-0-u2',
      type: 'single',
      stem: '下列实验操作正确的是：',
      options: ['用手直接拿取块状固体', '用燃着的酒精灯引燃另一盏酒精灯', '用胶头滴管垂直悬空滴加少量液体', '把剩余药品放回原试剂瓶'],
      answer: 'C',
      analysis: '滴管滴加时应垂直悬空，避免污染试剂或触碰容器。块状药用镊子，酒精灯用火柴点燃，剩余药品放指定容器，A、B、D 均错误。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-0-u3',
      type: 'single',
      stem: '用量筒量取液体，仰视读数为 20 mL，则实际量取的液体体积：',
      options: ['大于 20 mL', '小于 20 mL', '等于 20 mL', '无法确定'],
      answer: 'A',
      analysis: '仰视读数偏小，读数 20 mL 时凹液面实际高于 20 mL 刻度，故实际体积偏大。',
      source: '广州深圳中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9-0-u4',
      type: 'fill',
      stem: '给试管里的液体加热时，液体体积一般不超过试管容积的____。',
      answer: '1/3',
      accept: ['1/3', '三分之一', '1／3'],
      analysis: '不超过 1/3 可防止液体沸腾喷出；加热时先预热、管口不对人。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-0-u5',
      type: 'judge',
      stem: '凡是有发光、放热现象的变化一定是化学变化。',
      answer: '错',
      analysis: '灯泡通电发光放热没有新物质生成，属物理变化。判断化学变化的唯一依据是有无新物质生成，不能只凭现象。',
      source: '广东中考常考',
      difficulty: 1
    }
  ],

  'jc9-1': [
    {
      id: 'jc9-1-u1',
      type: 'single',
      stem: '空气中体积分数约为 21% 的气体是：',
      options: ['氮气', '氧气', '稀有气体', '二氧化碳'],
      answer: 'B',
      analysis: '氧气约占空气体积的 21%（约 1/5），氮气约 78%，稀有气体约 0.94%。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-1-u2',
      type: 'single',
      stem: '测定空气中氧气含量时，不能用来代替红磷的物质是：',
      options: ['足量铜粉（密闭加热）', '足量白磷（密闭燃烧）', '木炭粉', '足量红磷'],
      answer: 'C',
      analysis: '木炭燃烧生成 CO₂ 气体，补充了被消耗氧气的体积，无法据气体体积减少量测定氧含量；铜粉生成固体 CuO，白磷与红磷生成固体 P₂O₅，均可用。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-1-u3',
      type: 'single',
      stem: '细铁丝在氧气中燃烧的生成物是：',
      options: ['氧化铁（Fe₂O₃）', '四氧化三铁（Fe₃O₄）', '氧化亚铁（FeO）', '氢氧化铁'],
      answer: 'B',
      analysis: '3Fe + 2O₂ =点燃= Fe₃O₄，生成黑色固体四氧化三铁，不是红棕色 Fe₂O₃。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-1-u4',
      type: 'single',
      stem: '用加热高锰酸钾并用排水法收集氧气的实验结束时，正确操作是：',
      options: ['先熄灭酒精灯，再把导管移出水面', '先把导管移出水面，再熄灭酒精灯', '同时移出导管和熄灭酒精灯', '直接取走集气瓶'],
      answer: 'B',
      analysis: '先移导管后停热，防止试管冷却时水倒吸进入热试管造成炸裂。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9-1-u5',
      type: 'single',
      stem: '两份等质量、等溶质质量分数的过氧化氢溶液，一份加入少量二氧化锰，另一份不加，完全分解后：',
      options: ['加二氧化锰的生成氧气更多', '加二氧化锰的生成氧气更少', '两份生成氧气的质量相等', '两份都不产生氧气'],
      answer: 'C',
      analysis: '二氧化锰是催化剂，只加快反应速率，不改变 H₂O₂ 的总量，故最终生成 O₂ 质量相等。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9-1-u6',
      type: 'fill',
      stem: '实验室加热高锰酸钾制氧气的化学方程式为____。',
      answer: '2KMnO₄ =Δ= K₂MnO₄ + MnO₂ + O₂↑',
      accept: ['2KMnO4 =Δ= K2MnO4 + MnO2 + O2↑', '2KMnO₄=K₂MnO₄+MnO₂+O₂↑', '2KMnO4=K2MnO4+MnO2+O2↑'],
      analysis: '高锰酸钾受热分解为锰酸钾、二氧化锰和氧气，条件写加热「Δ」，产物共三种。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-1-u7',
      type: 'fill',
      stem: '硫在氧气中燃烧时，集气瓶底预先放少量水的作用是____。',
      answer: '吸收二氧化硫，防止污染空气',
      accept: ['吸收SO₂，防止污染空气', '吸收二氧化硫', '防止二氧化硫污染空气', '吸收生成的二氧化硫'],
      analysis: '硫燃烧生成有毒且易溶于水的 SO₂，用水吸收防污染；与铁丝燃烧「防瓶底炸裂」的目的不同。',
      source: '广州深圳中考题型改编',
      difficulty: 2
    },
    {
      id: 'jc9-1-u8',
      type: 'fill',
      stem: '空气中氧气的体积分数约为____（填分数）。',
      answer: '1/5',
      accept: ['1/5', '约1/5', '五分之一', '21%', '约21%'],
      analysis: '红磷测空气氧气含量的结论为水进入约 1/5 体积，即氧气约占空气总体积的 1/5（约 21%）。',
      source: '教材改编',
      difficulty: 3
    },
    {
      id: 'jc9-1-u9',
      type: 'judge',
      stem: '氧气具有可燃性，因此可作燃料。',
      answer: '错',
      analysis: '氧气具有助燃性（支持燃烧），本身不可燃、不能作燃料。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9-1-u10',
      type: 'judge',
      stem: '催化剂在化学反应前后的质量和化学性质都不变。',
      answer: '对',
      analysis: '催化剂「一变两不变」：改变反应速率，本身质量和化学性质反应前后不变（物理性质可能改变）。',
      source: '教材改编',
      difficulty: 2
    }
  ],

  'jc9-2': [
    {
      id: 'jc9-2-u1',
      type: 'single',
      stem: '保持水的化学性质的最小粒子是：',
      options: ['氢原子', '氧原子', '水分子', '氢分子和氧分子'],
      answer: 'C',
      analysis: '水由水分子构成，分子是保持由分子构成的物质化学性质的最小粒子。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-2-u2',
      type: 'single',
      stem: '「高钙奶粉」「加碘盐」标签中的「钙」「碘」指的是：',
      options: ['单质', '元素', '分子', '原子'],
      answer: 'B',
      analysis: '食品、药品标签所标成分指元素，强调该类原子的总称，而非单质或单个原子。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-2-u3',
      type: 'single',
      stem: '与元素化学性质关系最密切的是原子的：',
      options: ['质子数', '中子数', '最外层电子数', '电子层数'],
      answer: 'C',
      analysis: '最外层电子数决定原子得失电子的倾向，决定元素的化学性质；质子数决定元素种类。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-2-u4',
      type: 'single',
      stem: '某原子的质子数为 12、中子数为 12，其相对原子质量约为：',
      options: ['12', '24', '6', '144'],
      answer: 'B',
      analysis: '相对原子质量 ≈ 质子数 + 中子数 = 12 + 12 = 24（镁原子），单位不是 g。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9-2-u5',
      type: 'single',
      stem: '在化学变化中，一定不发生改变的是：',
      options: ['分子的种类', '分子的数目', '原子的种类和数目', '物质的种类'],
      answer: 'C',
      analysis: '化学变化中分子分成原子、原子重新组合，原子种类、数目、质量均不变；分子种类与物质种类一定改变。',
      source: '教材改编',
      difficulty: 3
    },
    {
      id: 'jc9-2-u6',
      type: 'fill',
      stem: '地壳中含量最多的元素的元素符号是____。',
      answer: 'O',
      accept: ['O', '氧'],
      analysis: '地壳中元素含量前四位 O、Si、Al、Fe，最多的是氧 O；最多的金属元素是 Al。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-2-u7',
      type: 'fill',
      stem: '钠原子（质子数 11，电子排布 2、8、1）易失去最外层 1 个电子，形成的离子符号是____。',
      answer: 'Na⁺',
      accept: ['Na+', 'Na⁺', '钠离子'],
      analysis: '失去 1 个电子后质子数比电子数多 1，带 1 个单位正电荷，写作 Na⁺。',
      source: '名校期中期末改编',
      difficulty: 2
    },
    {
      id: 'jc9-2-u8',
      type: 'fill',
      stem: '分子是保持由分子构成的物质____性质的最小粒子。',
      answer: '化学',
      accept: ['化学', '化学性质'],
      analysis: '分子保持的是「化学性质」，物理性质（如颜色、状态、密度）是大量分子聚集体共同表现的性质，由单个分子不能保持。',
      source: '教材改编',
      difficulty: 3
    },
    {
      id: 'jc9-2-u9',
      type: 'judge',
      stem: '分子在化学变化中不可再分。',
      answer: '错',
      analysis: '化学变化中分子可分成原子，原子重新组合成新分子；「原子是化学变化中的最小粒子」，不可再分的是原子。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-2-u10',
      type: 'judge',
      stem: '不同种元素原子的本质区别是质子数（核电荷数）不同。',
      answer: '对',
      analysis: '元素是具有相同质子数的一类原子的总称，质子数不同即属于不同元素。',
      source: '广东中考常考',
      difficulty: 2
    }
  ],

  'jc9-3': [
    {
      id: 'jc9-3-u1',
      type: 'single',
      stem: '区分硬水和软水常用的试剂是：',
      options: ['明矾', '肥皂水', '活性炭', '食盐水'],
      answer: 'B',
      analysis: '加肥皂水振荡，泡沫多、浮渣少为软水，泡沫少、浮渣多为硬水。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9-3-u2',
      type: 'single',
      stem: '电解水实验中，与电源正极相连的电极产生的气体是：',
      options: ['氢气', '氧气', '氮气', '二氧化碳'],
      answer: 'B',
      analysis: '电解水「正氧负氢」，正极 O₂ 能使带火星木条复燃。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-3-u3',
      type: 'single',
      stem: '下列净水操作中，净化程度最高的是：',
      options: ['静置沉淀', '过滤', '活性炭吸附', '蒸馏'],
      answer: 'D',
      analysis: '蒸馏所得蒸馏水几乎不含可溶性与不溶性杂质，净化程度最高。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-3-u4',
      type: 'single',
      stem: '电解水生成的氢气与氧气的体积比约为：',
      options: ['1:2', '2:1', '1:1', '3:1'],
      answer: 'B',
      analysis: '2H₂O =通电= 2H₂↑ + O₂↑，V(H₂):V(O₂)=2:1（注意顺序）。',
      source: '广东中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9-3-u5',
      type: 'single',
      stem: '过滤操作中，若倾倒待过滤液时液面高于滤纸边缘，会导致：',
      options: ['过滤速度变慢但不影响结果', '滤液仍然浑浊', '滤纸自动紧贴漏斗', '滤液变成硬水'],
      answer: 'B',
      analysis: '液体从滤纸与漏斗壁的缝隙直接流下，未经过滤，不溶物进入滤液使其浑浊。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9-3-u6',
      type: 'fill',
      stem: '电解水的化学方程式为____。',
      answer: '2H₂O =通电= 2H₂↑ + O₂↑',
      accept: ['2H2O =通电= 2H2↑ + O2↑', '2H₂O=通电=2H₂↑+O₂↑', '2H2O=通电=2H2↑+O2↑'],
      analysis: '通电分解生成 H₂ 与 O₂，条件必须写「通电」，两种气体标「↑」。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-3-u7',
      type: 'fill',
      stem: '生活中常用____的方法降低水的硬度。',
      answer: '煮沸',
      accept: ['煮沸', '加热煮沸'],
      analysis: '煮沸使部分可溶性钙、镁化合物变成水垢沉淀，降低硬度；实验室用蒸馏。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-3-u8',
      type: 'fill',
      stem: '用活性炭除去水中的色素和异味，利用了活性炭的____性。',
      answer: '吸附',
      accept: ['吸附', '吸附性'],
      analysis: '活性炭疏松多孔、比表面积大，具有吸附性，吸附过程属物理变化。',
      source: '教材改编',
      difficulty: 3
    },
    {
      id: 'jc9-3-u9',
      type: 'judge',
      stem: '过滤可以除去水中溶解的氯化钠。',
      answer: '错',
      analysis: '过滤只能分离不溶性固体与液体，无法除去溶解在水中的氯化钠等可溶性物质。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9-3-u10',
      type: 'judge',
      stem: '电解水实验说明水是由氢元素和氧元素组成的。',
      answer: '对',
      analysis: '依据化学反应前后元素种类不变，水分解生成 H₂ 和 O₂，说明水含氢、氧两种元素，是化合物。',
      source: '教材改编',
      difficulty: 2
    }
  ],

  'jc9-4': [
    {
      id: 'jc9-4-u1',
      type: 'single',
      stem: '化学式 H₂O 表示的意义中，错误的是：',
      options: ['表示水这种物质', '表示水由氢元素和氧元素组成', '表示一个水分子', '表示水由氢气和氧气组成'],
      answer: 'D',
      analysis: '物质由元素组成，不能说由其他物质组成；宏观意义与微观意义不可混搭。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9-4-u2',
      type: 'single',
      stem: '下列化学式书写正确的是：',
      options: ['氧化镁：MgO₂', '氧化铝：AlO', '氯化钠：NaCl', '硫酸钠：NaSO₄'],
      answer: 'C',
      analysis: '正确写法依次为 MgO、Al₂O₃、NaCl、Na₂SO₄；按化合价代数和为 0 交叉并约简。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-4-u3',
      type: 'single',
      stem: '二氧化碳（CO₂）中碳元素的化合价为：',
      options: ['+2', '+4', '−4', '0'],
      answer: 'B',
      analysis: '氧显 −2，设碳为 x：x + (−2)×2 = 0，得 x = +4。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9-4-u4',
      type: 'single',
      stem: '100 g 碳酸钙（CaCO₃，Ca—40，C—12，O—16）中含钙元素的质量为：',
      options: ['30 g', '40 g', '44 g', '56 g'],
      answer: 'B',
      analysis: 'M(CaCO₃)=100，钙元素质量分数 40/100=40%，m(Ca)=100×40%=40 g。',
      source: '广东中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9-4-u5',
      type: 'single',
      stem: '某铁的氧化物中铁元素与氧元素的质量比为 7:3（Fe—56，O—16），该氧化物是：',
      options: ['FeO', 'Fe₂O₃', 'Fe₃O₄', 'FeO₂'],
      answer: 'B',
      analysis: '设 FeₓOᵧ：56x:16y=7:3，解得 x:y=2:3，即 Fe₂O₃（112:48=7:3）。',
      source: '名校期中期末改编',
      difficulty: 3
    },
    {
      id: 'jc9-4-u6',
      type: 'fill',
      stem: '氧化铝（Al₂O₃）中铝元素的化合价为____（只填带正负号的数值）。',
      answer: '+3',
      accept: ['+3', '+3价', '正三价'],
      analysis: '氧显 −2，2x + (−2)×3 = 0，得铝为 +3 价。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-4-u7',
      type: 'fill',
      stem: '硝酸铵（NH₄NO₃）中氮元素的质量分数为____（带 %；N—14，H—1，O—16）。',
      answer: '35%',
      accept: ['35%', '35', '35.0%'],
      analysis: 'M(NH₄NO₃)=80，含 2 个氮原子共 28，28/80×100% = 35%。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9-4-u8',
      type: 'fill',
      stem: '硫酸钠的化学式是____。',
      answer: 'Na₂SO₄',
      accept: ['Na2SO4', 'Na₂SO₄'],
      analysis: 'Na 为 +1 价，硫酸根 SO₄ 为 −2 价，交叉得 Na₂SO₄。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-4-u9',
      type: 'judge',
      stem: '在化合物中，正负化合价的代数和为 0。',
      answer: '对',
      analysis: '化合物整体不显电性，故正负化合价代数和为 0，这是写化学式与求化合价的依据。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-4-u10',
      type: 'judge',
      stem: '凡是含氧元素的化合物都是氧化物。',
      answer: '错',
      analysis: '氧化物必须只由两种元素组成且其中一种是氧；NaOH、CaCO₃ 等含三种元素，不是氧化物。',
      source: '广东中考常考',
      difficulty: 2
    }
  ],

  'jc9-5': [
    {
      id: 'jc9-5-u1',
      type: 'single',
      stem: '质量守恒定律适用于：',
      options: ['所有变化', '化学变化', '物理变化', '只有燃烧反应'],
      answer: 'B',
      analysis: '质量守恒定律是化学变化的基本定律，不适用于物理变化；冰融化质量不变不属质量守恒定律的「解释」范围。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-5-u2',
      type: 'single',
      stem: '镁条在空气中燃烧后固体质量增大，原因是：',
      options: ['反应不遵守质量守恒定律', '空气中的氧气参加反应进入固体产物', '镁原子的种类增加', '生成的氧化镁全部逸散'],
      answer: 'B',
      analysis: '2Mg + O₂ =点燃= 2MgO，参加反应的氧气质量计入固体产物，故固体增重且仍遵守质量守恒。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-5-u3',
      type: 'single',
      stem: '下列化学方程式书写完全正确的是：',
      options: ['2Fe + 3O₂ =点燃= Fe₂O₃', '2Mg + O₂ =点燃= 2MgO', 'C + O₂ = CO₂', '2H₂O = 2H₂↑ + O₂↑'],
      answer: 'B',
      analysis: '铁燃烧生成 Fe₃O₄；碳燃烧缺点燃条件；水分解缺通电条件；只有 B 事实、配平、条件均正确。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-5-u4',
      type: 'single',
      stem: '在反应 2CO + O₂ =点燃= 2CO₂ 中，参加反应的 CO 与 O₂ 的质量比为：',
      options: ['2:1', '7:4', '7:11', '1:1'],
      answer: 'B',
      analysis: '(2×28):(1×32)=56:32=7:4；2:1 是微粒个数比，不是质量比。',
      source: '广东中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9-5-u5',
      type: 'single',
      stem: '密闭容器中反应前后各物质质量（g）：甲 8→2，乙 4→a，丙 1→10，丁 3→3。则 a 的值为：',
      options: ['1', '2', '3', '4'],
      answer: 'A',
      analysis: '反应前总质量 8+4+1+3=16 g，反应后 2+a+10+3=15+a，由质量守恒得 15+a=16，a=1 g。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9-5-u6',
      type: 'fill',
      stem: '在 2H₂ + O₂ =点燃= 2H₂O 中，参加反应的氢分子与氧分子的个数比为____。',
      answer: '2:1',
      accept: ['2:1', '2：1'],
      analysis: '化学计量数之比即微粒个数比，为 2:1；若求质量比则为 (2×2):32=1:8。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-5-u7',
      type: 'fill',
      stem: '加热 31.6 g 高锰酸钾（M(KMnO₄)=158）完全分解，生成氧气的质量为____ g。',
      answer: '3.2',
      accept: ['3.2', '3.2g', '3.2 g'],
      analysis: 'n(KMnO₄)=0.2 mol，由 2KMnO₄ ~ O₂ 得 n(O₂)=0.1 mol，m(O₂)=3.2 g。',
      source: '广东中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9-5-u8',
      type: 'fill',
      stem: '配平 ____Fe + ____O₂ =点燃= ____Fe₃O₄ 后，Fe 前面的化学计量数是____。',
      answer: '3',
      accept: ['3'],
      analysis: '3Fe + 2O₂ =点燃= Fe₃O₄，故 Fe 前系数为 3；配平只能改系数不能改下标。',
      source: '名校期中期末改编',
      difficulty: 2
    },
    {
      id: 'jc9-5-u9',
      type: 'judge',
      stem: '化学反应前后分子的种类一定不变。',
      answer: '错',
      analysis: '化学变化生成新物质，分子种类一定改变；不变的是原子的种类、数目与质量。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-5-u10',
      type: 'judge',
      stem: '配平化学方程式时，只能改变化学式前的化学计量数，不能改变化学式中的下标。',
      answer: '对',
      analysis: '下标由物质的客观组成决定，改下标就变成了另一种物质，违背客观事实。',
      source: '广东中考常考',
      difficulty: 2
    }
  ],

  'jc9-6': [
    {
      id: 'jc9-6-u1',
      type: 'single',
      stem: '金刚石和石墨物理性质差异很大的原因是：',
      options: ['所含元素不同', '碳原子的排列方式不同', '碳原子的结构不同', '含碳量不同'],
      answer: 'B',
      analysis: '二者都由碳元素组成、含碳量均为 100%，但碳原子排列方式不同导致硬度、导电性差异。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9-6-u2',
      type: 'single',
      stem: '实验室制取二氧化碳常用的药品是：',
      options: ['大理石和稀盐酸', '大理石和稀硫酸', '碳酸钠粉末和稀盐酸', '木炭和氧气'],
      answer: 'A',
      analysis: '块状大理石与稀盐酸速率适中、可持续反应；稀硫酸生成微溶 CaSO₄ 阻碍反应，Na₂CO₃ 粉末反应太快。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-6-u3',
      type: 'single',
      stem: '检验集气瓶中气体是否为二氧化碳，应使用：',
      options: ['燃着的木条', '带火星的木条', '澄清石灰水', '观察颜色'],
      answer: 'C',
      analysis: '通入澄清石灰水变浑浊是 CO₂ 的特征反应；燃着木条熄灭不具唯一性，且伸入瓶内不是验满。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-6-u4',
      type: 'single',
      stem: '一氧化碳还原氧化铜实验的正确操作是：',
      options: ['先加热后通 CO，结束时先停 CO 后停加热', '先通 CO 后加热，结束时先停加热并继续通 CO 至冷却', '先加热后通 CO，结束时同时停止', '先通 CO 后加热，结束时先停 CO 后停加热'],
      answer: 'B',
      analysis: '先通气排空气防爆炸；先停热、继续通气至冷却防生成的铜被空气重新氧化。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9-6-u5',
      type: 'single',
      stem: '除去二氧化碳中混有的少量一氧化碳，可采用的方法是：',
      options: ['点燃混合气体', '通过足量澄清石灰水', '通过灼热的氧化铜粉末', '通过紫色石蕊溶液'],
      answer: 'C',
      analysis: 'CO + CuO =Δ= Cu + CO₂，把杂质转化为主要气体；CO₂ 不支持燃烧，少量 CO 无法点燃；石灰水和石蕊会消耗 CO₂。',
      source: '广州深圳中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9-6-u6',
      type: 'fill',
      stem: '实验室用大理石与稀盐酸制取二氧化碳的化学方程式为____。',
      answer: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑',
      accept: ['CaCO3 + 2HCl = CaCl2 + H2O + CO2↑', 'CaCO₃+2HCl=CaCl₂+H₂O+CO₂↑', 'CaCO3+2HCl=CaCl2+H2O+CO2↑'],
      analysis: '生成的碳酸立即分解为 H₂O 和 CO₂↑，盐酸系数为 2。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-6-u7',
      type: 'fill',
      stem: '二氧化碳的相对分子质量是____。',
      answer: '44',
      accept: ['44'],
      analysis: 'Mr(CO₂)=12 + 16×2 = 44；相对分子质量为比值不带单位。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-6-u8',
      type: 'fill',
      stem: '二氧化碳与灼热炭粉反应的化学方程式为____。',
      answer: 'CO₂ + C =高温= 2CO',
      accept: ['C+CO2=高温=2CO', 'CO₂+C=高温=2CO', 'C + CO2 =高温= 2CO'],
      analysis: '碳三角中「CO₂→CO」的反应，条件高温，产物 CO 系数为 2。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9-6-u9',
      type: 'judge',
      stem: '二氧化碳能使燃着的木条熄灭，所以可用燃着的木条检验二氧化碳。',
      answer: '错',
      analysis: '氮气等气体也能使燃着木条熄灭，不具唯一性；检验 CO₂ 用澄清石灰水，木条放瓶口熄灭只用于验满。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9-6-u10',
      type: 'judge',
      stem: '一氧化碳有毒且难溶于水，实验尾气可用点燃或气球收集的方法处理。',
      answer: '对',
      analysis: 'CO 难溶于水，不能用水吸收；点燃使其转化为 CO₂ 或气球收集可避免污染空气。',
      source: '广东中考常考',
      difficulty: 2
    }
  ],

  'jc9-7': [
    {
      id: 'jc9-7-u1',
      type: 'single',
      stem: '天然气的主要成分是：',
      options: ['一氧化碳', '甲烷（CH₄）', '乙醇', '氢气'],
      answer: 'B',
      analysis: '天然气以甲烷为主，完全燃烧：CH₄ + 2O₂ =点燃= CO₂ + 2H₂O。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-7-u2',
      type: 'single',
      stem: '下列不属于燃烧必备条件的是：',
      options: ['有可燃物', '与氧气（或空气）接触', '温度达到着火点', '加入催化剂'],
      answer: 'D',
      analysis: '燃烧三条件为可燃物、氧气、温度达到着火点，须同时具备，与催化剂无关。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-7-u3',
      type: 'single',
      stem: '下列关于灭火原理的说法错误的是：',
      options: ['清除可燃物', '隔绝氧气', '降低可燃物的着火点', '降温至着火点以下'],
      answer: 'C',
      analysis: '着火点是物质固有属性，不能降低；灭火只能清除可燃物、隔绝氧气或降温至着火点以下。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-7-u4',
      type: 'single',
      stem: '煤燃烧排放的气体中，容易形成酸雨的是：',
      options: ['SO₂ 和 NO₂', 'CO₂ 和 O₂', 'N₂ 和 H₂', 'CH₄ 和 CO'],
      answer: 'A',
      analysis: '煤中含硫、氮元素，燃烧生成 SO₂、NO₂ 溶于雨水形成酸雨；CO₂ 主要导致温室效应增强。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9-7-u5',
      type: 'single',
      stem: '家中闻到天然气泄漏的异味时，正确的处理方法是：',
      options: ['立即打开抽油烟机排气', '立即点火检查漏气位置', '关闭阀门、轻轻开窗通风，不启闭电器', '在室内拨打电话报修'],
      answer: 'C',
      analysis: '应切断气源、通风并杜绝一切明火与电火花；开关电器、点火、室内打电话都可能产生火花引起爆炸。',
      source: '广州深圳中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9-7-u6',
      type: 'fill',
      stem: '甲烷完全燃烧的化学方程式为____。',
      answer: 'CH₄ + 2O₂ =点燃= CO₂ + 2H₂O',
      accept: ['CH4 + 2O2 =点燃= CO2 + 2H2O', 'CH₄+2O₂=点燃=CO₂+2H₂O', 'CH4+2O2=点燃=CO2+2H2O'],
      analysis: '按 C→H→O 配平，O₂ 前系数为 2，条件「点燃」。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9-7-u7',
      type: 'fill',
      stem: '煤、石油和____并称为三大化石燃料。',
      answer: '天然气',
      accept: ['天然气'],
      analysis: '三大化石燃料均为不可再生能源；天然气主要成分 CH₄。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9-7-u8',
      type: 'fill',
      stem: '使燃料充分燃烧，除保证充足的氧气外，还应____。',
      answer: '增大燃料与氧气的接触面积',
      accept: ['增大燃料与氧气的接触面积', '增大与空气的接触面积', '增大接触面积', '将燃料粉碎'],
      analysis: '把固体燃料粉碎、鼓风等可增大接触面积，使燃烧更充分，减少 CO 与炭黑排放。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9-7-u9',
      type: 'judge',
      stem: '煤、石油、天然气都属于可再生能源。',
      answer: '错',
      analysis: '三大化石燃料形成需漫长地质年代，短期内无法再生，属不可再生能源。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9-7-u10',
      type: 'judge',
      stem: '温度达到可燃物的着火点，是可燃物燃烧的必备条件之一。',
      answer: '对',
      analysis: '燃烧需同时满足「可燃物、与氧气接触、温度达到着火点」三条件。',
      source: '广东中考常考',
      difficulty: 2
    }
  ]
}
