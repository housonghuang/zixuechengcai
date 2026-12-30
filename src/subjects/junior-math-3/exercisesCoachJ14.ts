import type { Exercise } from '../../core/types'
import { coachQ } from './exerciseKit'

/** 第十四章 全等三角形：7 节 × 4 题 = 28 题 */
export const exercisesCoachJ14: Record<string, Exercise[]> = {
  'j3-congruent-concept': [
    coachQ('j3-congruent-concept-c1', 'single', '若 △ABC≌△DEF，∠A = 50°，∠B = 60°，则 ∠F 的度数是（　　）。', 'C', '全等三角形对应角相等，所以 ∠D = ∠A = 50°，∠E = ∠B = 60°；在 △DEF 中，∠F = 180° − 50° − 60° = 70°。', '广东中考改编', ['50°', '60°', '70°', '80°'], undefined, 1, ['全等性质']),
    coachQ('j3-congruent-concept-c2', 'multiple', '若 △ABC≌△DEF，则下列说法正确的有（　　）（多选）。', 'ABCD', '全等三角形能够完全重合，对应边相等、对应角相等，对应边上的中线和高也相等，面积相等，所以 A、B、C、D 都正确。', '广州模拟改编', ['对应边相等', '对应角相等', '对应边上的中线相等', '面积相等'], undefined, 1, ['全等性质']),
    coachQ('j3-congruent-concept-c3', 'fill', '若 △ABC≌△DEF，AB = 5，BC = 7，AC = 6，则 EF = ____。', '7', '由全等三角形对应边相等，BC 的对应边是 EF，所以 EF = BC = 7。', '期末统考改编', undefined, ['7'], 1, ['全等性质']),
    coachQ('j3-congruent-concept-c4', 'short', '如图，△ABC≌△ADE，点 D 在 BC 上，∠B = 40°，∠C = 60°。\\n（1）求 ∠BAC 的度数；\\n（2）求 ∠ADE 的度数；\\n（3）若 ∠BAD = 20°，求 ∠CAE 的度数。', '（1）∠BAC = 80°；\\n（2）∠ADE = 40°；\\n（3）∠CAE = 20°。', '（1）由三角形内角和得 ∠BAC = 180° − 40° − 60° = 80°。（2）由 △ABC≌△ADE 得 ∠ADE = ∠B = 40°。（3）由全等得 ∠DAE = ∠BAC = 80°，所以 ∠DAC = ∠BAC − ∠BAD = 80° − 20° = 60°；于是 ∠CAE = ∠DAE − ∠DAC = 80° − 60° = 20°（也等于 ∠BAD）。', '深圳模拟改编', undefined, undefined, 3, ['全等性质']),
  ],
  'j3-congruent-sss': [
    coachQ('j3-congruent-sss-c1', 'single', '用尺规作一个角等于已知角，其作图依据是全等三角形的判定方法（　　）。', 'A', '尺规作等角时，以两弧交点与顶点连线构造三角形，所构造的两个三角形三边分别对应相等，依据 SSS。', '广东中考改编', ['SSS', 'SAS', 'ASA', 'AAS'], undefined, 1, ['SSS']),
    coachQ('j3-congruent-sss-c2', 'multiple', '在 △ABC 和 △DEF 中，下列条件能判定两个三角形全等的有（　　）（多选）。', 'ABD', 'A 是三边分别相等（SSS）；B 中 AB = DE，∠B = ∠E，BC = EF，两边及其夹角分别相等（SAS）；C 中 AB = DE，BC = EF，∠A = ∠D 是两边及其中一边的对角，不能判定全等；D 中 AB = DE，∠A = ∠D，∠B = ∠E，两角及其夹边分别相等（ASA）。所以选 ABD。', '广州模拟改编', ['AB = DE，BC = EF，AC = DF', 'AB = DE，BC = EF，∠B = ∠E', 'AB = DE，BC = EF，∠A = ∠D', 'AB = DE，∠A = ∠D，∠B = ∠E'], undefined, 2, ['SSS', 'SAS', 'ASA']),
    coachQ('j3-congruent-sss-c3', 'fill', '在 △ABD 和 △ACD 中，AB = AC，BD = CD，AD = AD，则 △ABD≌△ACD 的依据是____。', 'SSS', 'AB = AC，BD = CD，AD = AD，AD 为公共边，三边分别对应相等，依据 SSS。', '期末统考改编', undefined, ['SSS', 'sss'], 1, ['SSS']),
    coachQ('j3-congruent-sss-c4', 'short', '在 △ABC 中，AB = AC，D 是 BC 的中点。\\n（1）求证：△ABD≌△ACD；\\n（2）求 ∠ADB 的度数；\\n（3）若 ∠B = 50°，求 ∠BAC 的度数。', '（1）证明见解析；\\n（2）∠ADB = 90°；\\n（3）∠BAC = 80°。', '（1）因为 D 是 BC 的中点，所以 BD = CD；在 △ABD 和 △ACD 中，AB = AC，BD = CD，AD = AD，所以 △ABD≌△ACD（SSS）。（2）由全等得 ∠ADB = ∠ADC；又 ∠ADB + ∠ADC = 180°，所以 ∠ADB = 90°。（3）因为 AB = AC，所以 ∠C = ∠B = 50°，在 △ABC 中，∠BAC = 180° − 50° − 50° = 80°。', '深圳模拟改编', undefined, undefined, 2, ['SSS', '等腰三角形']),
  ],
  'j3-congruent-sas': [
    coachQ('j3-congruent-sas-c1', 'single', '在 △ABC 和 △DEF 中，AB = DE，∠B = ∠E，BC = EF，则它们全等的依据是（　　）。', 'B', '∠B 是 AB 与 BC 的夹角，∠E 是 DE 与 EF 的夹角，两边及其夹角分别相等，依据 SAS。', '广东中考改编', ['SSS', 'SAS', 'ASA', 'AAS'], undefined, 1, ['SAS']),
    coachQ('j3-congruent-sas-c2', 'multiple', '关于“边角边”判定，下列说法正确的有（　　）（多选）。', 'AC', 'SAS 中角必须是两条对应边的夹角，A 正确；两边及其中一边的对角相等不能判定全等，B 错；有公共角时，夹这个角的两组对应边相等可用 SAS，C 正确；SSA 不能判定两个三角形全等，D 错。', '广州模拟改编', ['两边及其夹角分别相等的两个三角形全等', '两边及其中一边的对角分别相等的两个三角形全等', '有公共角的两组对应边分别相等时可用 SAS 判定全等', '两边及一边的对角分别相等（SSA）可以判定全等'], undefined, 2, ['SAS']),
    coachQ('j3-congruent-sas-c3', 'fill', '两边和它们的____分别相等的两个三角形全等，简写成“SAS”。', '夹角', 'SAS 中“A”必须是两条对应边的夹角，所以填“夹角”。', '期末统考改编', undefined, ['夹角', '夹角分别相等'], 1, ['SAS']),
    coachQ('j3-congruent-sas-c4', 'short', '已知 AB = AC，AD = AE，∠BAC = ∠DAE。\\n（1）求证：△ABD≌△ACE；\\n（2）若 ∠BAC = 40°，∠ADB = 30°，求 ∠AEC 的度数；\\n（3）若 BD = 8，求 CE 的长。', '（1）证明见解析；\\n（2）∠AEC = 30°；\\n（3）CE = 8。', '（1）因为 ∠BAC = ∠DAE，所以 ∠BAC − ∠DAC = ∠DAE − ∠DAC，即 ∠BAD = ∠CAE；在 △ABD 和 △ACE 中，AB = AC，∠BAD = ∠CAE，AD = AE，所以 △ABD≌△ACE（SAS）。（2）由全等得 ∠AEC = ∠ADB = 30°。（3）由全等得 CE = BD = 8。', '深圳模拟改编', undefined, undefined, 2, ['SAS', '手拉手模型']),
  ],
  'j3-congruent-asa': [
    coachQ('j3-congruent-asa-c1', 'single', '在 △ABC 和 △DEF 中，∠B = ∠E，∠C = ∠F，BC = EF，则判定它们全等的依据是（　　）。', 'C', 'BC 是 ∠B、∠C 的夹边，EF 是 ∠E、∠F 的夹边，两角及其夹边分别相等，依据 ASA。', '广东中考改编', ['SSS', 'SAS', 'ASA', 'HL'], undefined, 1, ['ASA']),
    coachQ('j3-congruent-asa-c2', 'multiple', '下列条件中，能判定两个三角形全等的有（　　）（多选）。', 'ABD', '两角及其夹边分别相等是 ASA，A 正确；两角及其中一个角的对边分别相等是 AAS，B 正确；三个角分别相等只能保证形状相同，不能保证大小相同，C 错；两角及一边分别相等包含了 ASA 与 AAS 两种情况，D 正确。', '广州模拟改编', ['两角及其夹边分别相等', '两角及其中一个角的对边分别相等', '三个角分别相等', '两角及一边分别相等'], undefined, 2, ['ASA', 'AAS']),
    coachQ('j3-congruent-asa-c3', 'fill', '两角分别相等且其中一组等角的对边相等的两个三角形全等，简写成____。', 'AAS', '该判定定理简写为“角角边”，即 AAS。', '期末统考改编', undefined, ['AAS', 'aas'], 1, ['AAS']),
    coachQ('j3-congruent-asa-c4', 'short', '点 B、E、C、F 在同一直线上，AB∥DE，AC∥DF，BE = CF。\\n（1）求证：△ABC≌△DEF；\\n（2）若 ∠A = 50°，求 ∠D 的度数；\\n（3）若 AB = 6，求 DE 的长。', '（1）证明见解析；\\n（2）∠D = 50°；\\n（3）DE = 6。', '（1）因为 AB∥DE，所以 ∠B = ∠DEF；因为 AC∥DF，所以 ∠ACB = ∠F；由 BE = CF 得 BE + EC = CF + EC，即 BC = EF。在 △ABC 和 △DEF 中，∠B = ∠DEF，BC = EF，∠ACB = ∠F，所以 △ABC≌△DEF（ASA）。（2）由全等得 ∠D = ∠A = 50°。（3）由全等得 DE = AB = 6。', '深圳模拟改编', undefined, undefined, 2, ['ASA', '全等性质']),
  ],
  'j3-congruent-hl': [
    coachQ('j3-congruent-hl-c1', 'single', '已知两个直角三角形中，斜边和一条直角边分别相等，则这两个直角三角形全等的依据是（　　）。', 'D', '斜边和一条直角边分别相等的两个直角三角形全等，简称为“斜边、直角边”或 HL。', '广东中考改编', ['SSS', 'SAS', 'ASA', 'HL'], undefined, 1, ['HL']),
    coachQ('j3-congruent-hl-c2', 'multiple', '关于直角三角形全等的判定，下列说法正确的有（　　）（多选）。', 'BCD', 'HL 只适用于直角三角形，不能用于任意三角形，A 错；B 是 HL 的内容；SSS、SAS、ASA、AAS 对直角三角形同样适用，C 正确；若已知斜边和一个锐角分别相等，可用 AAS 判定全等，D 正确。', '广州模拟改编', ['HL 适用于任意三角形', '斜边和一条直角边分别相等的两个直角三角形全等', '一般三角形的全等判定方法对直角三角形同样适用', '斜边和一个锐角分别相等的两个直角三角形全等（可用 AAS）'], undefined, 2, ['HL']),
    coachQ('j3-congruent-hl-c3', 'fill', '在 Rt△ABC 和 Rt△DEF 中，∠C = ∠F = 90°，AB = DE，AC = DF，则 Rt△ABC≌Rt△DEF 的依据是____。', 'HL', 'AB、DE 是斜边，AC、DF 是一组直角边，斜边和一条直角边分别相等，依据 HL。', '期末统考改编', undefined, ['HL', 'hl'], 1, ['HL']),
    coachQ('j3-congruent-hl-c4', 'short', '在 △ABC 中，AD 是 BC 边上的中线，DE⊥AB 于点 E，DF⊥AC 于点 F，且 DE = DF。\\n（1）求证：△BDE≌△CDF；\\n（2）求证：AB = AC；\\n（3）若 ∠BAC = 60°，判断 △ABC 的形状。', '（1）证明见解析；\\n（2）证明见解析；\\n（3）△ABC 是等边三角形。', '（1）因为 AD 是 BC 边上的中线，所以 BD = CD；又 DE⊥AB，DF⊥AC，所以 ∠DEB = ∠DFC = 90°；在 Rt△BDE 和 Rt△CDF 中，BD = CD，DE = DF，所以 Rt△BDE≌Rt△CDF（HL）。（2）同理，在 Rt△ADE 和 Rt△ADF 中，AD = AD，DE = DF，所以 Rt△ADE≌Rt△ADF（HL），得 AE = AF；由（1）得 BE = CF，所以 AB = AE + BE = AF + CF = AC。（3）由（2）得 AB = AC，又 ∠BAC = 60°，有一个角是 60° 的等腰三角形是等边三角形，所以 △ABC 是等边三角形。', '深圳模拟改编', undefined, undefined, 3, ['HL', '等腰三角形']),
  ],
  'j3-angle-bisector': [
    coachQ('j3-angle-bisector-c1', 'single', 'OC 平分 ∠AOB，点 P 在 OC 上，PD⊥OA 于点 D，PE⊥OB 于点 E，若 PD = 5，则 PE 的长为（　　）。', 'B', '角平分线上的点到角两边的距离相等，所以 PE = PD = 5。', '广东中考改编', ['2.5', '5', '10', '无法确定'], undefined, 1, ['角平分线性质']),
    coachQ('j3-angle-bisector-c2', 'multiple', '关于角平分线，下列说法正确的有（　　）（多选）。', 'ABD', 'A 是角平分线的性质定理；B 是角平分线的判定定理；角平分线是到角两边距离相等的点的集合的一部分，其对称轴是角平分线所在直线，D 正确；角平分线上的点到角两边的距离是垂线段长度，不是到顶点的距离，C 错。', '广州模拟改编', ['角平分线上的点到角两边的距离相等', '到角两边距离相等的点在角的平分线上', '角平分线上的点到角两边的距离就是到角顶点的距离', '角是轴对称图形，角平分线所在直线是它的对称轴'], undefined, 2, ['角平分线性质']),
    coachQ('j3-angle-bisector-c3', 'fill', '在 △ABC 中，∠C = 90°，AD 平分 ∠BAC 交 BC 于点 D，BC = 10，BD = 6，则点 D 到 AB 的距离为____。', '4', 'CD = BC − BD = 10 − 6 = 4；由角平分线性质，点 D 到 AB 的距离等于 DC，所以距离为 4。', '期末统考改编', undefined, ['4'], 2, ['角平分线性质']),
    coachQ('j3-angle-bisector-c4', 'short', '在 △ABC 中，∠C = 90°，AD 平分 ∠BAC，DE⊥AB 于点 E。\\n（1）求证：△ACD≌△AED；\\n（2）若 ∠B = 30°，AB = 10，求 AC 的长；\\n（3）若 CD = 3，AB = 10，求 △ABD 的面积。', '（1）证明见解析；\\n（2）AC = 5；\\n（3）S△ABD = 15。', '（1）因为 AD 平分 ∠BAC，所以 ∠CAD = ∠EAD；又 ∠C = 90°，DE⊥AB，所以 ∠C = ∠AED = 90°；AD = AD，所以 △ACD≌△AED（AAS）。（2）在 Rt△ABC 中，∠C = 90°，∠B = 30°，30° 角所对的直角边 AC 等于斜边 AB 的一半，所以 AC = ½ × 10 = 5。（3）由角平分线性质得 DE = DC = 3，所以 S△ABD = ½ × AB × DE = ½ × 10 × 3 = 15。', '深圳模拟改编', undefined, undefined, 3, ['角平分线性质', '全等']),
  ],
  'j3-topic-congruent': [
    coachQ('j3-topic-congruent-c1', 'single', '在 △ABC 中，AD 是 BC 边上的中线，AB = 4，AC = 6，则中线 AD 的取值范围是（　　）。', 'A', '延长 AD 到 E 使 DE = AD，连接 BE，由 SAS 得 △ADC≌△EDB，所以 BE = AC = 6。在 △ABE 中，AB = 4，AE = 2AD，BE = 6，由三边关系得 6 − 4 < 2AD < 6 + 4，即 2 < 2AD < 10，所以 1 < AD < 5。', '广东中考改编', ['1 < AD < 5', '2 < AD < 10', '1 < AD < 10', '2 < AD < 5'], undefined, 2, ['倍长中线']),
    coachQ('j3-topic-congruent-c2', 'multiple', '关于全等三角形中的常见方法与模型，下列说法正确的有（　　）（多选）。', 'ABCD', '倍长中线通过 SAS 构造全等三角形，A 正确；截长补短通过截取或延长线段构造全等三角形，B 正确；手拉手模型常利用 SAS 证明全等，C 正确；一线三等角模型常利用 ASA 或 AAS 证明全等，D 正确。', '广州模拟改编', ['倍长中线可以构造 SAS 全等三角形', '截长补短可以通过截取或延长线段构造全等三角形', '手拉手模型常用 SAS 证明三角形全等', '一线三等角模型常用 ASA 或 AAS 证明三角形全等'], undefined, 2, ['全等模型']),
    coachQ('j3-topic-congruent-c3', 'fill', '在 △ABC 中，AB = 5，AC = 3，AD 是 BC 边上的中线，延长 AD 到点 E，使 DE = AD，连接 BE，则 BE = ____。', '3', '由 AD = ED，∠ADC = ∠EDB，CD = BD，得 △ADC≌△EDB（SAS），所以 BE = AC = 3。', '期末统考改编', undefined, ['3'], 2, ['倍长中线']),
    coachQ('j3-topic-congruent-c4', 'short', '在 △ABC 中，AD 平分 ∠BAC，∠B = 2∠C。\\n（1）若 ∠C = 30°，求 ∠B 与 ∠BAC 的度数；\\n（2）求证：AB + BD = AC；\\n（3）若 AB = 5，BD = 3，求 AC 的长。', '（1）∠B = 60°，∠BAC = 90°；\\n（2）证明见解析；\\n（3）AC = 8。', '（1）∠B = 2∠C = 60°，所以 ∠BAC = 180° − 60° − 30° = 90°。（2）在 AC 上截取 AE = AB，连接 DE。在 △ABD 和 △AED 中，AB = AE，∠BAD = ∠EAD，AD = AD，所以 △ABD≌△AED（SAS），得 BD = DE，∠AED = ∠B = 2∠C。又 ∠AED 是 △DEC 的外角，∠AED = ∠C + ∠EDC，所以 ∠EDC = ∠C，DE = EC；于是 AC = AE + EC = AB + BD。（3）由（2）得 AC = AB + BD = 5 + 3 = 8。', '深圳模拟改编', undefined, undefined, 3, ['截长补短', '全等']),
  ],
}
