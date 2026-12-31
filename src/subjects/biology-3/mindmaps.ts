/** 章节与小节思维导图（按 lessonId / chapterId 组织） */
export const lessonOutlines: Record<string, string[]> = {
  'cell-environment': ['体液的组成：细胞内液与细胞外液', '内环境：血浆、组织液、淋巴', '理化性质：渗透压、pH、温度', '细胞通过内环境与外界交换物质'],
  homeostasis: ['稳态概念：成分和理化性质相对稳定', '调节机制：神经—体液—免疫调节网络', '稳态失调实例与原因分析', '稳态是正常生命活动的必要条件'],
  'nervous-basis': ['中枢神经系统：脑和脊髓', '外周神经系统：脑神经和脊神经', '交感神经与副交感神经作用相反', '神经元结构和神经胶质细胞'],
  'reflex-arc': ['反射与反射弧五部分', '非条件反射与条件反射', '反射弧受损部位判断', '条件反射可建立可消退'],
  'nerve-impulse': ['静息电位：K⁺ 外流外正内负', '动作电位：Na⁺ 内流外负内正', '神经纤维上局部电流双向传导', '突触传递：单向、较慢、信号转换'],
  'nervous-hierarchy': ['大脑皮层运动区：倒置、交叉、精细程度', '小脑平衡协调、脑干基本生命中枢', '排尿反射低级中枢在脊髓', '高级中枢调控低级中枢'],
  'brain-functions': ['语言功能是人脑特有高级功能', 'S/H/V/W 言语区与失语症', '短时记忆与海马区、长时记忆与突触', '情绪调节与健康'],
  'hormones-endocrine': ['内分泌系统的组成', '促胰液素的发现', '激素调节特点：微量高效、体液运输、靶细胞', '激素研究方法与实验设计'],
  'hormone-regulation': ['血糖平衡调节：来源与去路', '胰岛素降血糖、胰高血糖素升血糖', '甲状腺激素分级调节与负反馈', '激素协同与拮抗'],
  'humoral-nervous': ['神经调节与体液调节比较', '体温调节：产热与散热平衡', '水盐平衡与抗利尿激素', '神经—体液协同调节'],
  'immune-system': ['免疫系统：器官、细胞、活性物质', '三道防线：非特异与特异', '免疫防御、自稳、监视', '免疫失调类型'],
  'specific-immunity': ['体液免疫：B 细胞、浆细胞、抗体', '细胞免疫：细胞毒性 T 细胞裂解靶细胞', '二次免疫更快更强', '抗原呈递与细胞因子'],
  'immune-disorders': ['过敏反应：已免疫、再次接触、快', '自身免疫病：攻击自身组织', '免疫缺陷病：HIV 攻击辅助性 T 细胞', '艾滋病传播途径与预防'],
  'immune-application': ['疫苗：抗原刺激产生记忆细胞', '免疫诊断：抗原抗体特异性结合', '免疫治疗与单克隆抗体', '器官移植与免疫抑制剂'],
  auxin: ['生长素发现实验与化学本质 IAA', '极性运输：形态学上端→下端', '两重性：低促高抑、根最敏感', '顶端优势、向光性、向地性'],
  'other-hormones': ['赤霉素：伸长、萌发、果实发育', '细胞分裂素：分裂、延缓衰老', '脱落酸：休眠、衰老脱落', '乙烯：果实成熟；激素协同拮抗'],
  'growth-regulators': ['植物生长调节剂：人工合成、效果稳定', '乙烯利催熟、赤霉素增产', '2,4-D 除草：双子叶更敏感', '使用浓度、时期、方法与安全'],
  'environmental-signals': ['光信号与光敏色素', '温度信号与春化作用', '重力信号与淀粉体', '基因、激素、环境协同调节']
}

export const chapterOutlines: Record<string, string[]> = {
  b1: ['内环境组成与理化性质', '稳态的概念、调节机制与失调', '内环境是物质交换的媒介'],
  b2: ['神经系统的结构基础', '反射弧与反射类型', '静息电位、动作电位与突触传递', '神经系统的分级调节', '人脑的高级功能'],
  b3: ['激素与内分泌系统', '血糖平衡与分级反馈调节', '体温调节与水盐平衡调节'],
  b4: ['免疫系统的组成和功能', '特异性免疫：体液免疫与细胞免疫', '免疫失调与免疫学应用'],
  b5: ['生长素的发现、运输与两重性', '其他植物激素与相互作用', '植物生长调节剂的应用', '环境因素参与调节植物生命活动']
}

function titleMap(): Record<string, string> {
  return {
    'cell-environment': '细胞生活的环境', homeostasis: '内环境的稳态',
    'nervous-basis': '神经调节的结构基础', 'reflex-arc': '神经调节的基本方式',
    'nerve-impulse': '神经冲动的产生和传导', 'nervous-hierarchy': '神经系统的分级调节',
    'brain-functions': '人脑的高级功能',
    'hormones-endocrine': '激素与内分泌系统', 'hormone-regulation': '激素调节的过程',
    'humoral-nervous': '体液调节与神经调节的关系',
    'immune-system': '免疫系统的组成和功能', 'specific-immunity': '特异性免疫',
    'immune-disorders': '免疫失调', 'immune-application': '免疫学的应用',
    auxin: '植物生长素', 'other-hormones': '其他植物激素',
    'growth-regulators': '植物生长调节剂的应用',
    'environmental-signals': '环境因素参与调节植物的生命活动'
  }
}

const chapterTitles: Record<string, string> = {
  b1: '第一章 人体的内环境与稳态',
  b2: '第二章 神经调节',
  b3: '第三章 体液调节',
  b4: '第四章 免疫调节',
  b5: '第五章 植物生命活动的调节'
}

export const lessonMindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(lessonOutlines).map(([id, items]) => [id, `# ${titleMap()[id] || id}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)

export const mindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(chapterOutlines).map(([id, items]) => [id, `# ${chapterTitles[id]}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)
