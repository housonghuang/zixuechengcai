import type { Exercise } from '../../core/types'
import { coachQ } from './exerciseKit'

export const exercisesCoachJ32: Record<string, Exercise[]> = {
  "j6-trig-concept": [
    coachQ("j6-trig-concept-c1", 'single', "在 Rt△ABC 中，∠C = 90°，BC = 3，AC = 4，则 sin A 的值为（　　）。", "A", "由勾股定理得 AB = 5，再由正弦定义得 sin A = BC/AB = 3/5。故选 A。", "广东中考与名校常考·改编", ["3/5","4/5","3/4","4/3"], undefined, 2),
    coachQ("j6-trig-concept-c2", 'multiple', "在 Rt△ABC 中，∠C = 90°，下列说法正确的有（　　）（多选）。", "ABC", "因为 ∠A + ∠B = 90°，所以 sin A = cos B，A 正确；B 是同角平方关系，正确；C 是商数关系，正确；D 中一般情况下 cos A 与 sin A 不相等，错误。故选 ABC。", "广东中考与名校常考·改编", ["sin A = cos B","sin²A + cos²A = 1","tan A = sin A/cos A","cos A = sin A"], undefined, 2),
    coachQ("j6-trig-concept-c3", 'fill', "在 Rt△ABC 中，∠C = 90°，AC = 6，AB = 10，则 sin B = ____。", "3/5", "∠B 的对边是 AC = 6，斜边是 AB = 10，所以 sin B = AC/AB = 6/10 = 3/5。", "广东中考与名校常考·改编", undefined, ["3/5","0.6"], 2),
    coachQ("j6-trig-concept-c4", 'short', "在 Rt△ABC 中，∠C = 90°，AC = 12，BC = 5。\n（1）求 AB 的长及 sin A、cos A、tan A 的值；\n（2）求 sin B、cos B、tan B 的值，并比较 sin A 与 cos B 的大小。", "（1）AB = 13，sin A = 5/13，cos A = 12/13，tan A = 5/12；\n（2）sin B = 12/13，cos B = 5/13，tan B = 12/5；sin A = cos B。", "（1）由勾股定理得 AB = √(AC² + BC²) = √(12² + 5²) = 13。∠A 的对边 BC = 5，邻边 AC = 12，斜边 AB = 13，所以 sin A = 5/13，cos A = 12/13，tan A = 5/12。（2）∠B 的对边 AC = 12，邻边 BC = 5，斜边 AB = 13，所以 sin B = 12/13，cos B = 5/13，tan B = 12/5。比较得 sin A = 5/13，cos B = 5/13，所以 sin A = cos B。", "名校期中改编", undefined, undefined, 3)
  ],
  "j6-trig-special": [
    coachQ("j6-trig-special-c1", 'single', "计算 sin 30° + cos 60° 的结果是（　　）。", "A", "sin 30° = 1/2，cos 60° = 1/2，所以原式 = 1。故选 A。", "广东中考与名校常考·改编", ["1","1/2","√3/2","√3"], undefined, 2),
    coachQ("j6-trig-special-c2", 'multiple', "关于特殊角的三角函数值，下列说法正确的有（　　）（多选）。", "ABC", "sin 30° = 1/2，cos 60° = 1/2，A 正确；sin 45° = cos 45° = √2/2，B 正确；tan 60° = √3，C 正确；sin 60° = √3/2，D 错误。故选 ABC。", "广东中考与名校常考·改编", ["sin 30° = cos 60°","sin 45° = cos 45°","tan 60° = √3","sin 60° = 1/2"], undefined, 2),
    coachQ("j6-trig-special-c3", 'fill', "计算 tan 60° − 2 sin 30° = ____。", "√3 − 1", "tan 60° = √3，sin 30° = 1/2，所以原式 = √3 − 2 × 1/2 = √3 − 1。", "广东中考与名校常考·改编", undefined, ["√3 − 1","√3−1","√3 - 1","√3-1"], 2),
    coachQ("j6-trig-special-c4", 'short', "（1）计算：2 sin 30° + 3 tan 45° − cos²30°；\n（2）已知 α 为锐角，且 tan α = √3/3，求 α 的度数，并求 sin α + cos α 的值。", "（1）13/4；\n（2）α = 30°，sin α + cos α = (1 + √3)/2。", "（1）原式 = 2 × 1/2 + 3 × 1 − (√3/2)² = 1 + 3 − 3/4 = 13/4。（2）因为 tan 30° = √3/3 且 α 为锐角，所以 α = 30°。所以 sin α + cos α = sin 30° + cos 30° = 1/2 + √3/2 = (1 + √3)/2。", "广州模拟改编", undefined, undefined, 3)
  ],
  "j6-trig-solve": [
    coachQ("j6-trig-solve-c1", 'single', "在 Rt△ABC 中，∠C = 90°，AC = 3，BC = 4，则 tan A 的值为（　　）。", "B", "由正切定义得 tan A = BC/AC = 4/3。故选 B。解题时先明确条件，再按定义或性质逐步推理。", "广东中考与名校常考·改编", ["3/4","4/3","3/5","4/5"], undefined, 2),
    coachQ("j6-trig-solve-c2", 'multiple', "在 Rt△ABC 中，∠C = 90°，下列说法正确的有（　　）（多选）。", "ABC", "A 是勾股定理，正确；B 是直角三角形两锐角互余，正确；C 是正弦定义，正确；D 中 cos A = b/c，不是 a/c，错误。故选 ABC。", "广东中考与名校常考·改编", ["a² + b² = c²","∠A + ∠B = 90°","sin A = a/c","cos A = a/c"], undefined, 2),
    coachQ("j6-trig-solve-c3", 'fill', "在 Rt△ABC 中，∠C = 90°，∠A = 45°，BC = 6，则 AB = ____。", "6√2", "在 Rt△ABC 中，∠C = 90°，∠A = 45°，所以 sin A = BC/AB，AB = BC/sin45° = 6 ÷ (√2/2) = 6√2。", "广东中考与名校常考·改编", undefined, ["6√2","6√2"], 2),
    coachQ("j6-trig-solve-c4", 'short', "在 Rt△ABC 中，∠C = 90°，∠A = 30°，BC = 3。\n（1）求 ∠B 的度数及 AC、AB 的长；\n（2）求 △ABC 的面积。", "（1）∠B = 60°，AB = 6，AC = 3√3；\n（2）9√3/2。", "（1）因为 ∠C = 90°，∠A = 30°，所以 ∠B = 90° − 30° = 60°。由 sin A = BC/AB 得 AB = BC/sin30° = 3 ÷ (1/2) = 6。由 tan A = BC/AC 得 AC = BC/tan30° = 3 ÷ (√3/3) = 3√3。（2）S△ABC = 1/2 × BC × AC = 1/2 × 3 × 3√3 = 9√3/2。", "名校期末改编", undefined, undefined, 3)
  ],
  "j6-trig-apply": [
    coachQ("j6-trig-apply-c1", 'single', "在距塔底 30 m 处的地面上一点测得塔顶的仰角为 30°，则塔的高度为（　　）。", "A", "由 tan 30° = h/30 得 h = 10√3 m。故选 A。解题时先明确条件，再按定义或性质逐步推理。", "广东中考与名校常考·改编", ["10√3 m","15√3 m","30√3 m","15 m"], undefined, 2),
    coachQ("j6-trig-apply-c2", 'multiple', "关于仰角、俯角、坡度和方位角，下列说法正确的有（　　）（多选）。", "ABC", "A、B 是仰角、俯角的定义，正确；C 是坡度的定义，正确；D 中北偏东 30° 与南偏西 30° 是相反方向，错误。故选 ABC。", "广东中考与名校常考·改编", ["仰角是视线在水平线上方时与水平线的夹角","俯角是视线在水平线下方时与水平线的夹角","坡度是坡面的铅直高度与水平宽度的比","北偏东 30° 与南偏西 30° 是同一方向"], undefined, 2),
    coachQ("j6-trig-apply-c3", 'fill', "在距塔底 30 m 处测得塔顶的仰角为 60°，则塔高为 ____ m。", "30√3", "设塔高为 h，则 tan60° = h/30，所以 h = 30 × √3 = 30√3 m。", "广东中考与名校常考·改编", undefined, ["30√3","30√3"], 2),
    coachQ("j6-trig-apply-c4", 'short', "如图，在建筑物 AB 底部 B 的同侧有一观测点 C，测得建筑物顶端 A 的仰角为 30°；沿 BC 方向向建筑物前进 20 m 到达 D 处，测得 A 的仰角为 60°。\n（1）求建筑物 AB 的高度；\n（2）求观测点 C 到建筑物底部 B 的距离（结果保留根号）。", "（1）AB = 10√3 m；\n（2）CB = 30 m。", "（1）设 AB = h m，则 CB = h/tan30° = √3h，DB = h/tan60° = √3h/3。由题意 CB − DB = CD = 20，即 √3h − √3h/3 = 20，解得 h = 10√3。所以 AB = 10√3 m。（2）CB = √3h = √3 × 10√3 = 30 m。所以观测点 C 到建筑物底部 B 的距离为 30 m。", "广东中考改编", undefined, undefined, 3)
  ]
}
