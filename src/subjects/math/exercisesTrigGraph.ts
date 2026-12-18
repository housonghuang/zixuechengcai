import type { Exercise } from '../../core/types'

/** 三角函数的图像与性质：对应例题精讲的配套分层练习（含重点题型） */
export const exercisesTrigGraph: Record<string, Exercise[]> = {
  'trig-graph': [
    {
      id: 'trig-graph-7',
      type: 'single',
      stem: '（2025 重庆检测）函数 f(x)=2sin(ωx−π/3)（ω>0）在 [0,π] 上的值域是 [−√3,2]，则 ω 的取值范围是：',
      options: [
        'A. [1/2, 4/3]',
        'B. [2/3, 4/3]',
        'C. [5/6, 5/3]',
        'D. [5/6, 4/3]'
      ],
      answer: 'C',
      analysis:
        '由 x∈[0,π] 得 t=ωx−π/3∈[−π/3, ωπ−π/3]。f(0)=2sin(−π/3)=−√3，要取得最大值 2，区间必须包含 π/2，所以 ωπ−π/3≥π/2，得 ω≥5/6；又最小值不能低于 −√3，正弦值不能低于 −√3/2，故右端点不能超过 4π/3（再向右会出现小于 −√3/2 的值），所以 ωπ−π/3≤4π/3，得 ω≤5/3。综上 5/6≤ω≤5/3，选 C。',
      source: '2025 重庆检测',
      difficulty: 3,
      tags: ['重点题型', '值域与最值', '整体代换']
    },
    {
      id: 'trig-graph-8',
      type: 'single',
      stem: '函数 y=lg(cos x−sin x) 的定义域是：',
      options: [
        'A. (2kπ−3π/4, 2kπ+π/4)，k∈Z',
        'B. (2kπ+π/4, 2kπ+5π/4)，k∈Z',
        'C. (kπ−3π/4, kπ+π/4)，k∈Z',
        'D. (kπ+π/4, kπ+5π/4)，k∈Z'
      ],
      answer: 'A',
      analysis:
        '对数的真数大于 0：cos x−sin x=√2cos(x+π/4)>0，所以 −π/2+2kπ < x+π/4 < π/2+2kπ（k∈Z），解得 −3π/4+2kπ < x < π/4+2kπ，即定义域为 (2kπ−3π/4, 2kπ+π/4)，k∈Z，选 A。',
      source: '定义域·整体代换',
      difficulty: 2,
      tags: ['重点题型', '定义域', '整体代换']
    },
    {
      id: 'trig-graph-9',
      type: 'fill',
      stem: '函数 f(x)=1−sin²x+sin x 在区间 [π/4, 7π/6] 上的值域是____。',
      answer: '[1/4,5/4]',
      accept: ['[1/4, 5/4]', '1/4≤y≤5/4', '[0.25, 1.25]', '1/4到5/4'],
      analysis:
        '令 t=sin x。由 x∈[π/4, 7π/6] 得 t∈[−1/2, 1]。原式化为 y=−t²+t+1=−(t−1/2)²+5/4。当 t=1/2 时取最大值 5/4；当 t=−1/2 时取最小值 1/4（t=1 时 y=1）。所以值域为 [1/4, 5/4]。',
      source: '换元法·二次函数最值',
      difficulty: 2,
      tags: ['重点题型', '值域与最值', '换元法']
    },
    {
      id: 'trig-graph-10',
      type: 'single',
      stem: '（2021 新高考全国 I 卷）下列区间中，函数 f(x)=7sin(x−π/6) 单调递增的区间是：',
      options: ['A. (0, π/2)', 'B. (π/2, π)', 'C. (π, 3π/2)', 'D. (3π/2, 2π)'],
      answer: 'A',
      analysis:
        '令 −π/2+2kπ ≤ x−π/6 ≤ π/2+2kπ，得 −π/3+2kπ ≤ x ≤ 2π/3+2kπ（k∈Z）。当 k=0 时递增区间为 [−π/3, 2π/3]，包含 (0, π/2)，A 正确；其余选项均不完全落在递增区间内。',
      source: '2021 新高考全国 I 卷',
      difficulty: 2,
      tags: ['重点题型', '单调性']
    },
    {
      id: 'trig-graph-11',
      type: 'single',
      stem: '（2025 安徽宣城模拟）已知 a=cos1，b=sin2，c=tan4，则 a，b，c 的大小关系是：',
      options: ['A. c>b>a', 'B. c>a>b', 'C. b>a>c', 'D. b>c>a'],
      answer: 'A',
      analysis:
        '1 rad∈(0, π/2)，cos1≈0.5403；2 rad∈(π/2, π)，sin2≈0.9093；4 rad∈(π, 3π/2)，tan4=tan(4−π)≈1.158>1。所以 c>b>a，选 A。',
      source: '2025 安徽宣城模拟',
      difficulty: 3,
      tags: ['重点题型', '单调性', '比较大小']
    },
    {
      id: 'trig-graph-12',
      type: 'single',
      stem: '使函数 f(x)=cos(2x+φ) 为奇函数的最小正数 φ 为：',
      options: ['A. π/2', 'B. π', 'C. π/4', 'D. π/8'],
      answer: 'A',
      analysis:
        'f(x)=cos(2x+φ) 为奇函数，则对任意 x 有 f(−x)=−f(x)，即 cos(−2x+φ)=−cos(2x+φ)。展开得 cos2x·cosφ+sin2x·sinφ=−cos2x·cosφ+sin2x·sinφ，所以 2cos2x·cosφ=0 恒成立，cosφ=0，φ=π/2+kπ（k∈Z）。最小正数为 π/2，此时 f(x)=−sin2x 为奇函数，选 A。',
      source: '奇偶性·参数问题',
      difficulty: 2,
      tags: ['重点题型', '奇偶性']
    },
    {
      id: 'trig-graph-13',
      type: 'single',
      stem: '（2025 广东广州模拟）函数 y=tan(x+π/6) 的一个对称中心是：',
      options: ['A. (0, 0)', 'B. (π/3, 0)', 'C. (4π/9, 0)', 'D. 以上选项都不对'],
      answer: 'B',
      analysis:
        'y=tan x 的对称中心为 (kπ/2, 0)（k∈Z）。令 x+π/6=kπ/2，得 x=kπ/2−π/6。取 k=1 得 x=π/3，所以 (π/3, 0) 是一个对称中心，选 B。',
      source: '2025 广东广州模拟',
      difficulty: 2,
      tags: ['重点题型', '对称中心']
    },
    {
      id: 'trig-graph-14',
      type: 'single',
      stem: '（2022 新高考全国 I 卷）记函数 f(x)=sin(ωx+π/4)+b（ω>0）的最小正周期为 T。若 2π/3 < T < π，且 y=f(x) 的图象关于点 (3π/2, 2) 中心对称，则 f(π/2)=：',
      options: ['A. 1', 'B. 3/2', 'C. 5/2', 'D. 3'],
      answer: 'A',
      analysis:
        '由 T=2π/ω 及 2π/3<T<π 得 2<ω<3。图象关于点 (3π/2, 2) 中心对称，所以 b=2，且 sin(3πω/2+π/4)=0，即 3πω/2+π/4=kπ（k∈Z），得 ω=(4k−1)/6。结合 2<ω<3 得 k=4，ω=5/2。所以 f(π/2)=sin(5π/4+π/4)+2=sin(3π/2)+2=−1+2=1，选 A。',
      source: '2022 新高考全国 I 卷',
      difficulty: 3,
      tags: ['重点题型', '周期性', '对称中心']
    },
    {
      id: 'trig-graph-15',
      type: 'fill',
      stem: '函数 y=3tan(2x+π/3) 的最小正周期为____。',
      answer: 'π/2',
      accept: ['π/2', 'π / 2', 'pi/2'],
      analysis: '正切型函数 y=Atan(ωx+φ) 的最小正周期 T=π/|ω|，这里 ω=2，所以 T=π/2。',
      source: '周期性',
      difficulty: 1,
      tags: ['周期性']
    },
    {
      id: 'trig-graph-16',
      type: 'single',
      stem: '函数 y=2sin(2x+π/3) 的图象的一条对称轴方程是：',
      options: ['A. x=π/6', 'B. x=π/12', 'C. x=−π/6', 'D. x=π/3'],
      answer: 'B',
      analysis:
        '令 2x+π/3=π/2+kπ（k∈Z），得 2x=π/6+kπ，即 x=π/12+kπ/2。取 k=0 得 x=π/12，选 B。',
      source: '对称轴',
      difficulty: 2,
      tags: ['对称轴']
    },
    {
      id: 'trig-graph-17',
      type: 'judge',
      stem: '函数 y=tan x 在其定义域内是增函数。',
      answer: '错',
      analysis:
        'y=tan x 只在每一个区间 (−π/2+kπ, π/2+kπ)（k∈Z）内单调递增，在整个定义域内不是增函数。例如 π/4<3π/4，但 tan(π/4)=1>tan(3π/4)=−1。',
      source: '易错辨析',
      difficulty: 1,
      tags: ['单调性']
    },
    {
      id: 'trig-graph-18',
      type: 'single',
      stem: '（2025 湖北武汉模拟）已知函数 f(x)=3sin(2x+π/6)，则下列说法正确的是：',
      options: [
        'A. 图象关于点 (π/6, 0) 对称',
        'B. 图象关于点 (π/3, 0) 对称',
        'C. 图象关于直线 x=π/6 对称',
        'D. 图象关于直线 x=π/3 对称'
      ],
      answer: 'C',
      analysis:
        '当 x=π/6 时，2x+π/6=π/3+π/6=π/2，f(π/6)=3sin(π/2)=3，取得最大值，所以直线 x=π/6 是对称轴，C 正确；x=π/6 时函数值为 3≠0，不是对称中心，A 错误。x=π/3 时 2x+π/6=5π/6，f=3/2，既不是最值也不是 0，B、D 错误。',
      source: '2025 湖北武汉模拟',
      difficulty: 2,
      tags: ['重点题型', '对称轴', '对称中心']
    },
    {
      id: 'trig-graph-19',
      type: 'short',
      stem: '已知函数 f(x)=2sin(2x−π/6)。\n（1）求 f(x) 的最小正周期；\n（2）求 f(x) 在区间 [0, π/2] 上的值域；\n（3）求 f(x) 的单调递增区间。',
      answer:
        '（1）T=π；\n（2）值域为 [−1, 2]；\n（3）单调递增区间为 [−π/6+kπ, π/3+kπ]（k∈Z）。',
      analysis:
        '（1）ω=2，最小正周期 T=2π/ω=π。\n（2）当 x∈[0, π/2] 时，t=2x−π/6∈[−π/6, 5π/6]，sin t∈[−1/2, 1]，所以 f(x)=2sin t∈[−1, 2]。\n（3）令 −π/2+2kπ ≤ 2x−π/6 ≤ π/2+2kπ（k∈Z），得 −π/3+2kπ ≤ 2x ≤ 2π/3+2kπ，即 −π/6+kπ ≤ x ≤ π/3+kπ（k∈Z）。所以单调递增区间为 [−π/6+kπ, π/3+kπ]（k∈Z）。',
      source: '综合·值域与单调性',
      difficulty: 3,
      tags: ['重点题型', '值域与最值', '单调性', '综合']
    }
  ]
}
