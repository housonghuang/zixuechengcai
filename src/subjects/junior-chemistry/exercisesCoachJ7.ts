import type { Exercise } from '../../core/types'

/**
 * 九年级上册化学第七章（jc9-7）配套重点题型：2 个小节 × 4 题 = 8 题，均带「重点题型」标签。
 */
export const exercisesCoachJ7: Record<string, Exercise[]> = {
  'jc9-combustion': [
    {
      id: 'j9c-comb-c1',
      type: 'single',
      stem: '下列灭火实例与原理的对应关系正确的是：',
      options: ['用嘴吹灭蜡烛——降低蜡烛的着火点', '用水扑灭木材着火——隔绝空气', '森林火灾设置隔离带——清除（隔离）可燃物', '油锅着火立即泼水——降温至着火点以下'],
      answer: 'C',
      analysis: '设置隔离带移除可燃物，属「清除可燃物」。易错点：着火点是物质固有属性，不能降低（A 错）；木材浇水主要原理是降温至着火点以下（B 错）；油锅泼水会使油浮起扩散，应盖锅盖隔绝空气（D 错）。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-comb-c2',
      type: 'multiple',
      stem: '关于燃烧条件与灭火原理的说法正确的是（　　）（多选）。',
      options: ['可燃物、与氧气接触、温度达到着火点三个条件必须同时满足', '隔绝氧气（或空气）可以灭火', '使温度降到着火点以下可以灭火', '设法降低可燃物的着火点可以灭火'],
      answer: 'ABC',
      analysis: '灭火只需破坏燃烧三个条件之一：清除可燃物、隔绝氧气、降温至着火点以下。D 错：着火点不可降低，「降温至着火点以下」与「降低着火点」是两句完全不同的话。',
      source: '教材改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-comb-c3',
      type: 'fill',
      stem: '点燃氢气、甲烷等可燃性气体之前，必须先____，以防发生爆炸。',
      answer: '验纯',
      accept: ['验纯', '检验纯度', '检验气体的纯度'],
      analysis: '可燃性气体若与空气（或氧气）混合达到爆炸极限，遇明火会爆炸，故点燃前必须验纯。易错点：验纯与「检验气体成分」不同，操作是用小试管收集一试管气体移近火焰听声音。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-comb-c4',
      type: 'short',
      autoGradable: true,
      stem: '灭火时「降温」是指使可燃物温度降到什么以下？只填名称：',
      answer: '着火点',
      accept: ['着火点', '燃点'],
      analysis: '温度降到可燃物的着火点以下，燃烧即停止；着火点本身不变。易错点：不可答「降低着火点」。',
      source: '广东各地市模拟改编',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],
  'jc9-fossil': [
    {
      id: 'j9c-fos-c1',
      type: 'single',
      stem: '关于三大化石燃料及其利用的说法正确的是：',
      options: ['石油分馏得到汽油、煤油等属于化学变化', '煤中含硫、氮元素，燃烧产生的 SO₂、NO₂ 是形成酸雨的主要气体', '天然气的主要成分是一氧化碳', '煤、石油、天然气都属于可再生能源'],
      answer: 'B',
      analysis: 'SO₂ 与 NO₂ 溶于雨水形成酸雨。易错点：石油分馏利用沸点不同分离，属物理变化（干馏才是化学变化）；天然气主成分 CH₄；化石燃料均不可再生。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-fos-c2',
      type: 'multiple',
      stem: '关于燃料燃烧与环境保护的说法正确的是（　　）（多选）。',
      options: ['煤的干馏可得到焦炭、煤焦油、焦炉煤气，属于化学变化', '甲烷在足量氧气中完全燃烧生成 CO₂ 和 H₂O', '使燃料充分燃烧有利于减少一氧化碳和炭黑的排放', '大量燃烧含硫量高的煤不会加剧酸雨'],
      answer: 'ABC',
      analysis: 'A、B、C 均正确。D 错：高硫煤燃烧释放大量 SO₂，是酸雨的重要来源，应脱硫处理或使用清洁能源。',
      source: '广州深圳中考题型改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-fos-c3',
      type: 'fill',
      stem: '天然气的主要成分是____（填化学式）。',
      answer: 'CH₄',
      accept: ['CH4', 'CH₄', '甲烷'],
      analysis: '天然气以甲烷 CH₄ 为主，完全燃烧：CH₄ + 2O₂ =点燃= CO₂ + 2H₂O。易错点：煤气成分含 CO 等，与天然气不同。',
      source: '教材改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-fos-c4',
      type: 'short',
      autoGradable: true,
      stem: '写出甲烷在氧气中完全燃烧的化学方程式：',
      answer: 'CH₄ + 2O₂ =点燃= CO₂ + 2H₂O',
      accept: ['CH4 + 2O2 =点燃= CO2 + 2H2O', 'CH₄+2O₂=点燃=CO₂+2H₂O', 'CH4+2O2=点燃=CO2+2H2O'],
      analysis: '按 C→H→O 配平：CH₄ + 2O₂ =点燃= CO₂ + 2H₂O。易错点：生成 2 个 H₂O 后右侧共 4 个 O，故 O₂ 前系数为 2，条件写「点燃」。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ]
}
