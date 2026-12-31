import type { Exercise } from '../../core/types'
import { coachQ } from './exerciseKit'

export const exercisesCoachJ31: Record<string, Exercise[]> = {
  "j6-similar-concept": [
    coachQ("j6-similar-concept-c1", 'single', "下列说法中，正确的是（　　）。", "C", "所有正方形的对应角都是 90°，对应边成比例，所以都相似。故选 C。解题时先明确条件，再按定义或性质逐步推理。", "广东中考与名校常考·改编", ["所有的矩形都相似","所有的菱形都相似","所有的正方形都相似","所有的等腰三角形都相似"], undefined, 2),
    coachQ("j6-similar-concept-c2", 'multiple', "下列图形中，一定相似的有（　　）（多选）。", "ABC", "A 正方形对应角都是直角且四边成比例，相似；B 等边三角形三个角都是 60°，对应角相等、对应边成比例，相似；C 所有圆形状相同，相似；D 两个直角三角形的锐角不一定相同，不一定相似。故选 ABC。", "广东中考与名校常考·改编", ["两个正方形","两个等边三角形","两个圆","两个直角三角形"], undefined, 2),
    coachQ("j6-similar-concept-c3", 'fill', "已知两个相似多边形的相似比为 4 : 7，若较小多边形的一条边长为 8，则较大多边形的对应边长为 ____。", "14", "设较大多边形对应边长为 x，则 8/x = 4/7，解得 x = 14。", "广东中考与名校常考·改编", undefined, ["14"], 2),
    coachQ("j6-similar-concept-c4", 'short', "两个相似四边形 ABCD 与 A′B′C′D′，已知 ∠A = 105°，∠B = 80°，∠C = 90°，AB = 6，A′B′ = 9，B′C′ = 12。\n（1）求 ∠D′ 的度数；\n（2）求 BC 的长。", "（1）∠D′ = 85°；\n（2）BC = 8。", "（1）在四边形 ABCD 中，∠D = 360° − 105° − 80° − 90° = 85°。因为四边形 ABCD ∽ 四边形 A′B′C′D′，所以对应角相等，∠D′ = ∠D = 85°。（2）由相似多边形对应边成比例得 AB/A′B′ = BC/B′C′，即 6/9 = BC/12，解得 BC = 8。", "名校期中改编", undefined, undefined, 3)
  ],
  "j6-similar-parallel": [
    coachQ("j6-similar-parallel-c1", 'single', "如图，直线 l₁ ∥ l₂ ∥ l₃，两条直线分别与它们交于 A、B、C 和 D、E、F。若 AB = 2，BC = 3，DE = 4，则 EF 的长为（　　）。", "B", "由平行线分线段成比例得 2/3 = 4/EF，解得 EF = 6。故选 B。解题时先明确条件，再按定义或性质逐步推理。", "广东中考与名校常考·改编", ["5","6","7","8"], undefined, 2),
    coachQ("j6-similar-parallel-c2", 'multiple', "如图，在 △ABC 中，DE ∥ BC，D、E 分别在 AB、AC 上，下列比例式正确的有（　　）（多选）。", "ABC", "由平行线分线段成比例得 A 正确；由合比变形得 B 正确；由相似三角形对应边成比例得 C 正确；D 中对应线段错位，不成立。故选 ABC。", "广东中考与名校常考·改编", ["AD/DB = AE/EC","AD/AB = AE/AC","DE/BC = AD/AB","AD/DB = AE/AC"], undefined, 2),
    coachQ("j6-similar-parallel-c3", 'fill', "在 △ABC 中，DE ∥ BC，D、E 分别在 AB、AC 上。若 AD = 4，DB = 6，DE = 4.8，则 BC = ____。", "12", "由 DE ∥ BC 得 DE/BC = AD/AB = 4/(4 + 6) = 2/5，所以 4.8/BC = 2/5，解得 BC = 12。", "广东中考与名校常考·改编", undefined, ["12"], 2),
    coachQ("j6-similar-parallel-c4", 'short', "如图，在 △ABC 中，D 是 AB 上一点，DE ∥ BC 交 AC 于点 E。\n（1）若 AD = 6，DB = 4，AE = 9，求 EC 的长；\n（2）若 S△ADE : S四边形DBCE = 4 : 5，求 AD : DB 的值。", "（1）EC = 6；\n（2）AD : DB = 2 : 1。", "（1）因为 DE ∥ BC，所以 AD/DB = AE/EC，即 6/4 = 9/EC，解得 EC = 6。（2）因为 DE ∥ BC，所以 △ADE ∽ △ABC。由 S△ADE : S四边形DBCE = 4 : 5 得 S△ADE : S△ABC = 4 : 9，所以相似比为 2 : 3，即 AD : AB = 2 : 3，设 AD = 2k，AB = 3k，则 DB = k，所以 AD : DB = 2 : 1。", "广州模拟改编", undefined, undefined, 3)
  ],
  "j6-similar-judge": [
    coachQ("j6-similar-judge-c1", 'single', "在 △ABC 与 △DEF 中，下列条件能判定 △ABC ∽ △DEF 的是（　　）。", "A", "由两角分别相等的两个三角形相似，A 项条件可判定相似。故选 A。解题时先明确条件，再按定义或性质逐步推理。", "广东中考与名校常考·改编", ["∠A = ∠D，∠B = ∠E","AB/DE = BC/EF，∠A = ∠D","∠A = ∠D，∠B = ∠F","AB/DE = AC/DF，∠B = ∠E"], undefined, 2),
    coachQ("j6-similar-judge-c2", 'multiple', "关于相似三角形的判定，下列说法正确的有（　　）（多选）。", "ABCD", "A 是 AA 判定，正确；B 是 SAS 判定，正确；C 是 SSS 判定，正确；D 是直角三角形相似的 HL 判定，正确。故选 ABCD。", "广东中考与名校常考·改编", ["两角分别相等的两个三角形相似","两边成比例且夹角相等的两个三角形相似","三边成比例的两个三角形相似","斜边和一条直角边成比例的两个直角三角形相似"], undefined, 2),
    coachQ("j6-similar-judge-c3", 'fill', "在 △ABC 中，DE ∥ BC，D、E 分别在 AB、AC 上。若 AD = 4，DB = 2，DE = 6，则 BC = ____。", "9", "由 DE ∥ BC 得 △ADE ∽ △ABC，所以 DE/BC = AD/AB = 4/(4 + 2) = 2/3，即 6/BC = 2/3，解得 BC = 9。", "广东中考与名校常考·改编", undefined, ["9"], 2),
    coachQ("j6-similar-judge-c4", 'short', "如图，在 △ABC 中，点 D 在 AB 上，点 E 在 AC 上，∠AED = ∠B。\n（1）求证：△AED ∽ △ABC；\n（2）若 AD = 2，AC = 5，AE = 3，求 AB 的长。", "（1）证明见解析；\n（2）AB = 15/2。", "（1）在 △AED 与 △ABC 中，∠A = ∠A（公共角），∠AED = ∠B（已知），所以 △AED ∽ △ABC（AA）。（2）由 △AED ∽ △ABC 得 AE/AB = AD/AC，即 3/AB = 2/5，解得 AB = 15/2。", "广东中考与名校常考·改编", undefined, undefined, 3)
  ],
  "j6-similar-property": [
    coachQ("j6-similar-property-c1", 'single', "两个相似三角形的相似比为 3 : 4，若较小三角形一条边上的高为 6，则较大三角形对应边上的高为（　　）。", "A", "由对应高之比等于相似比得 6/h = 3/4，解得 h = 8。故选 A。解题时先明确条件，再按定义或性质逐步推理。", "广东中考与名校常考·改编", ["8","9","10","12"], undefined, 2),
    coachQ("j6-similar-property-c2", 'multiple', "两个相似三角形的相似比为 2 : 3，下列说法正确的有（　　）（多选）。", "ABC", "对应高、对应中线、周长之比都等于相似比 2 : 3，所以 A、B 正确，D 错误；面积比等于相似比的平方，为 4 : 9，C 正确。故选 ABC。", "广东中考与名校常考·改编", ["它们的对应高之比为 2 : 3","它们的周长之比为 2 : 3","它们的面积之比为 4 : 9","它们的对应中线之比为 4 : 9"], undefined, 2),
    coachQ("j6-similar-property-c3", 'fill', "两个相似三角形的面积比为 9 : 25，若较小三角形的周长为 18，则较大三角形的周长为 ____。", "30", "面积比为 9 : 25，所以相似比为 3 : 5。周长比等于相似比，设较大三角形周长为 C，则 18/C = 3/5，解得 C = 30。", "广东中考与名校常考·改编", undefined, ["30"], 2),
    coachQ("j6-similar-property-c4", 'short', "如图，在 △ABC 中，DE ∥ BC，D、E 分别在 AB、AC 上，AD : DB = 1 : 2。\n（1）求 △ADE 与 △ABC 的周长比；\n（2）若 △ADE 的面积为 4，求四边形 DBCE 的面积。", "（1）1 : 3；\n（2）32。", "（1）因为 DE ∥ BC，所以 △ADE ∽ △ABC。由 AD : DB = 1 : 2 得 AD : AB = 1 : 3，所以 △ADE 与 △ABC 的相似比为 1 : 3，周长比为 1 : 3。（2）面积比等于相似比的平方，所以 S△ADE : S△ABC = 1 : 9。因为 S△ADE = 4，所以 S△ABC = 36，四边形 DBCE 的面积 = S△ABC − S△ADE = 36 − 4 = 32。", "深圳模拟改编", undefined, undefined, 3)
  ],
  "j6-similar-apply": [
    coachQ("j6-similar-apply-c1", 'single', "同一时刻，身高 1.5 m 的小亮在阳光下的影长为 2 m，同一地点一棵树的影长为 12 m，则这棵树的高度为（　　）。", "B", "由同一时刻物高与影长成比例得 1.5/2 = h/12，解得 h = 9 m。故选 B。", "广东中考与名校常考·改编", ["8 m","9 m","10 m","12 m"], undefined, 2),
    coachQ("j6-similar-apply-c2", 'multiple', "关于相似三角形的实际应用，下列说法正确的有（　　）（多选）。", "ABC", "A 是平行投影的性质，正确；B 利用反射角相等构造相似三角形，正确；C 构造 X 字型相似三角形测河宽，正确；D 测量结果应检验是否符合实际意义，错误。故选 ABC。", "广东中考与名校常考·改编", ["同一时刻、同一地点，物高与影长成比例","利用镜子测高时，可以根据反射角相等找到相等的角","测量河宽时，可以构造 X 字型相似三角形","测量结果不需要检验是否符合实际意义"], undefined, 2),
    coachQ("j6-similar-apply-c3", 'fill', "同一时刻，身高 1.6 m 的小明影长为 2 m，同一地点一座塔的影长为 20 m，则塔高为 ____ m。", "16", "设塔高为 h m，由同一时刻物高与影长成比例得 1.6/2 = h/20，解得 h = 16。", "广东中考与名校常考·改编", undefined, ["16"], 2),
    coachQ("j6-similar-apply-c4", 'short', "如图，要测量河宽 AB，在河岸边取点 C，使 BC = 30 m，在 BC 的延长线上取点 D，使 CD = 15 m，过点 D 作 DE ⊥ BC，使 A、C、E 三点共线，测得 DE = 8 m，且 AB ⊥ BC。\n（1）求证：△ABC ∽ △EDC；\n（2）求河宽 AB。", "（1）证明见解析；\n（2）AB = 16 m。", "（1）因为 AB ⊥ BC，DE ⊥ BC，所以 ∠ABC = ∠EDC = 90°，AB ∥ DE，所以 ∠A = ∠E，所以 △ABC ∽ △EDC。（2）由相似三角形对应边成比例得 AB/DE = BC/DC，即 AB/8 = 30/15 = 2，解得 AB = 16 m。所以河宽 AB 为 16 m。", "广东中考改编", undefined, undefined, 3)
  ],
  "j6-similar-homothetic": [
    coachQ("j6-similar-homothetic-c1", 'single', "下列说法中，正确的是（　　）。", "B", "位似图形一定是相似图形，相似图形不一定是位似图形。故选 B。解题时先明确条件，再按定义或性质逐步推理。", "广东中考与名校常考·改编", ["两个相似图形一定是位似图形","位似图形一定是相似图形","两个位似图形的位似中心只能在图形外部","位似图形的对应边一定相等"], undefined, 2),
    coachQ("j6-similar-homothetic-c2", 'multiple', "关于位似变换，下列说法正确的有（　　）（多选）。", "ABC", "A、B、C 都是位似图形的定义或性质，正确；D 中两个相似图形不一定位似，还需要对应顶点连线共点，错误。故选 ABC。", "广东中考与名校常考·改编", ["位似图形对应顶点的连线交于一点","位似图形的对应边互相平行或在同一直线上","位似中心可以在图形外部，也可以在图形内部","两个相似图形一定位似"], undefined, 2),
    coachQ("j6-similar-homothetic-c3", 'fill', "在平面直角坐标系中，以原点为位似中心，将点 A(4, −2) 的坐标变为原来的 1/2（同侧），则对应点的坐标为 ____。", "(2, −1)", "同侧位似且 k = 1/2，对应点坐标为 (4 × 1/2, −2 × 1/2) = (2, −1)。", "广东中考与名校常考·改编", undefined, ["(2, −1)","(2,-1)"], 2),
    coachQ("j6-similar-homothetic-c4", 'short', "在平面直角坐标系中，△ABC 的顶点坐标分别为 A(2, 2)、B(4, 0)、C(0, 0)。\n（1）以原点 O 为位似中心，将 △ABC 放大为原来的 2 倍，且位似图形与原图形在原点同侧，求点 A、B、C 的对应点坐标；\n（2）求放大后的三角形与原三角形的面积比。", "（1）A′(4, 4)，B′(8, 0)，C′(0, 0)；\n（2）4 : 1。", "（1）以原点为位似中心，同侧位似且位似比为 2 时，对应点坐标为原坐标的 2 倍。所以 A′(4, 4)，B′(8, 0)，C′(0, 0)。（2）位似图形与原图形相似，面积比等于位似比的平方，即 2² : 1 = 4 : 1。", "广州模拟改编", undefined, undefined, 3)
  ]
}
