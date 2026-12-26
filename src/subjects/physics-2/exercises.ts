import type { Exercise } from '../../core/types'

/** 高一下物理基础题库：每节 4 题（难度 1） */
export const exercises: Record<string, Exercise[]> = {
  'curve-motion': [
    {
      id: 'curve-motion-1',
      type: 'single',
      stem: '关于曲线运动，下列说法正确的是：',
      options: ['曲线运动一定是变速运动', '曲线运动的加速度一定变化', '曲线运动的速率一定变化', '曲线运动所受合力一定变化'],
      answer: 'A',
      analysis: '曲线运动的速度方向时刻改变，所以一定是变速运动，A 正确；平抛运动是匀变速曲线运动，加速度不变，B 错误；匀速圆周运动速率不变，C 错误；平抛运动所受合力（重力）不变，D 错误。',
      difficulty: 1,
      tags: ['曲线运动', '速度方向']
    },
    {
      id: 'curve-motion-2',
      type: 'single',
      stem: '物体做曲线运动的条件是：',
      options: ['物体所受合力为零', '物体所受合力方向与速度方向在同一直线上', '物体所受合力方向与速度方向不在同一直线上', '物体所受合力大小不断变化'],
      answer: 'C',
      analysis: '当合力方向与速度方向不在同一直线上时，物体做曲线运动，C 正确；合力为零时物体静止或做匀速直线运动，合力与速度共线时做直线运动。',
      difficulty: 1,
      tags: ['曲线运动条件']
    },
    {
      id: 'curve-motion-3',
      type: 'single',
      stem: '一物体在恒定合力作用下做曲线运动，某时刻速度方向与合力方向夹角为钝角，则该时刻物体：',
      options: ['速率增大', '速率减小', '速率不变', '做匀速圆周运动'],
      answer: 'B',
      analysis: '合力与速度夹角为钝角时，合力在速度方向上的分量与速度反向，速率减小，B 正确；夹角为锐角时速率增大，夹角为直角时速率不变。',
      difficulty: 1,
      tags: ['轨迹与合力', '速率变化']
    },
    {
      id: 'curve-motion-4',
      type: 'judge',
      stem: '做曲线运动的物体，其速度方向沿轨迹上该点的切线方向。',
      answer: '对',
      analysis: '曲线运动中物体在某一点的速度方向就是轨迹上该点的切线方向。',
      difficulty: 1,
      tags: ['速度方向']
    }
  ],
  'motion-composition': [
    {
      id: 'motion-composition-1',
      type: 'single',
      stem: '河宽 100 m，船在静水中的速度为 4 m/s，水流速度为 3 m/s，则小船渡河的最短时间为：',
      options: ['20 s', '25 s', '28.6 s', '100 s'],
      answer: 'B',
      analysis: '最短时间时船头垂直河岸，t = d/v船 = 100/4 = 25 s，B 正确。水流速度不影响渡河时间。',
      difficulty: 1,
      tags: ['小船渡河']
    },
    {
      id: 'motion-composition-2',
      type: 'single',
      stem: '上题中，若小船以最短位移渡河，则最短位移为：',
      options: ['100 m', '75 m', '125 m', '133 m'],
      answer: 'A',
      analysis: '因为 v船 = 4 m/s > v水 = 3 m/s，船头可偏向上游使合速度垂直河岸，最短位移等于河宽 100 m，A 正确。',
      difficulty: 1,
      tags: ['小船渡河']
    },
    {
      id: 'motion-composition-3',
      type: 'single',
      stem: '河宽 60 m，船在静水中的速度为 3 m/s，水流速度为 5 m/s，则小船渡河的最短位移为：',
      options: ['60 m', '75 m', '100 m', '120 m'],
      answer: 'C',
      analysis: '因为 v船 < v水，合速度不可能垂直河岸。当船速与合速度垂直时位移最短，s_min = d·v水/v船 = 60×5/3 = 100 m，C 正确。',
      difficulty: 1,
      tags: ['小船渡河']
    },
    {
      id: 'motion-composition-4',
      type: 'single',
      stem: '两个互成角度的匀速直线运动的合运动一定是：',
      options: ['匀速直线运动', '匀加速直线运动', '匀变速曲线运动', '变速曲线运动'],
      answer: 'A',
      analysis: '两个分运动速度均为恒量，合速度也是恒量（大小、方向都不变），所以合运动是匀速直线运动，A 正确。',
      difficulty: 1,
      tags: ['合运动性质']
    }
  ],
  'projectile-experiment': [
    {
      id: 'projectile-experiment-1',
      type: 'single',
      stem: '在“探究平抛运动的特点”实验中，斜槽末端必须保持水平，其目的是：',
      options: ['使小球获得较大的初速度', '保证小球离开斜槽后做平抛运动', '减小小球与斜槽间的摩擦', '使小球运动时间更长'],
      answer: 'B',
      analysis: '斜槽末端水平时，小球离开槽口的速度沿水平方向，只受重力，做平抛运动，B 正确。',
      difficulty: 1,
      tags: ['探究平抛运动特点']
    },
    {
      id: 'projectile-experiment-2',
      type: 'single',
      stem: '实验中每次都让小球从斜槽上同一位置由静止释放，目的是：',
      options: ['使小球运动时间相同', '使小球初速度相同', '使小球所受重力相同', '使小球下落高度相同'],
      answer: 'B',
      analysis: '同一位置由静止释放，小球到达槽口时的速度相同，保证每次平抛的初速度相同，B 正确。',
      difficulty: 1,
      tags: ['实验操作']
    },
    {
      id: 'projectile-experiment-3',
      type: 'fill',
      stem: '某频闪照片上相邻两像点的时间间隔为 T，水平相邻像点间距均为 x，竖直相邻像点间距之差均为 Δy，重力加速度为 g，则小球平抛的初速度 v₀ = ____（用 x、Δy、g 表示）。',
      answer: 'x√(g/Δy)',
      accept: ['x*sqrt(g/Δy)', 'x√(g/Δy)'],
      analysis: '竖直方向自由落体，由 Δy = gT² 得 T = √(Δy/g)；水平方向匀速，v₀ = x/T = x√(g/Δy)。',
      difficulty: 1,
      tags: ['频闪照片', '初速度测量']
    },
    {
      id: 'projectile-experiment-4',
      type: 'judge',
      stem: '在“探究平抛运动的特点”实验中，坐标原点应取斜槽末端的槽口端点。',
      answer: '错',
      analysis: '坐标原点应取小球在斜槽末端时球心在白纸上的投影点，而不是槽口端点。',
      difficulty: 1,
      tags: ['实验误差']
    }
  ],
  'projectile-motion': [
    {
      id: 'projectile-motion-1',
      type: 'single',
      stem: '平抛运动的物体在空中飞行的时间：',
      options: ['只由初速度决定', '只由下落高度决定', '由初速度和下落高度共同决定', '由物体的质量决定'],
      answer: 'B',
      analysis: '平抛运动竖直方向为自由落体，h = ½gt²，所以 t = √(2h/g)，只由下落高度决定，与初速度、质量无关，B 正确。',
      difficulty: 1,
      tags: ['平抛运动']
    },
    {
      id: 'projectile-motion-2',
      type: 'single',
      stem: '从高 20 m 处水平抛出一小球，初速度为 10 m/s，g 取 10 m/s²，不计空气阻力，则小球落地时间和水平位移分别为：',
      options: ['1 s，10 m', '2 s，20 m', '2 s，10 m', '4 s，40 m'],
      answer: 'B',
      analysis: '竖直方向 h = ½gt²，t = √(2h/g) = √(2×20/10) = 2 s；水平位移 x = v₀t = 10×2 = 20 m，B 正确。',
      difficulty: 1,
      tags: ['平抛运动']
    },
    {
      id: 'projectile-motion-3',
      type: 'single',
      stem: '平抛运动中，某时刻速度与水平方向夹角为 θ，位移与水平方向夹角为 α，则：',
      options: ['tanθ = tanα', 'tanθ = 2tanα', 'tanα = 2tanθ', 'θ = 2α'],
      answer: 'B',
      analysis: 'tanθ = v_y/v₀ = gt/v₀，tanα = y/x = (½gt²)/(v₀t) = gt/(2v₀)，所以 tanθ = 2tanα，B 正确。',
      difficulty: 1,
      tags: ['速度偏角', '位移偏角']
    },
    {
      id: 'projectile-motion-4',
      type: 'single',
      stem: '以 20 m/s 的初速度、与水平方向成 30° 角斜向上抛出一小球，g 取 10 m/s²，不计空气阻力，小球上升的最大高度为：',
      options: ['2.5 m', '5 m', '10 m', '20 m'],
      answer: 'B',
      analysis: '竖直分速度 v_y0 = v₀sin30° = 10 m/s，最大高度 H = v_y0²/(2g) = 100/20 = 5 m，B 正确。',
      difficulty: 1,
      tags: ['斜抛运动']
    }
  ],
  'projectile-comprehensive': [
    {
      id: 'projectile-comprehensive-1',
      type: 'single',
      stem: '从倾角为 37° 的斜面顶端水平抛出一个小球，小球落在斜面上，初速度为 v₀，g 取 10 m/s²，则小球在空中运动的时间为：',
      options: ['0.75v₀/10 s', '1.5v₀/10 s', '2v₀/10 s', '0.5v₀/10 s'],
      answer: 'B',
      analysis: '落回斜面时位移偏角等于斜面倾角，tan37° = gt/(2v₀)，t = 2v₀tan37°/g = 2v₀×0.75/10 = 1.5v₀/10 s，B 正确。',
      difficulty: 2,
      tags: ['平抛与斜面']
    },
    {
      id: 'projectile-comprehensive-2',
      type: 'single',
      stem: '小球水平抛出后垂直撞击倾角为 45° 的斜面，初速度为 v₀，不计空气阻力，则小球在空中运动的时间为：',
      options: ['v₀/g', '2v₀/g', 'v₀/(2g)', '√2v₀/g'],
      answer: 'A',
      analysis: '垂直撞斜面时速度方向与斜面垂直，tan45° = v₀/(gt)，所以 t = v₀/g，A 正确。',
      difficulty: 2,
      tags: ['平抛与斜面']
    },
    {
      id: 'projectile-comprehensive-3',
      type: 'single',
      stem: '平抛运动的轨迹方程为 y = gx²/(2v₀²)，若以 y 为纵轴、x² 为横轴作出图像，则图线的斜率为：',
      options: ['g/(2v₀²)', '2v₀²/g', 'g/v₀²', 'v₀²/(2g)'],
      answer: 'A',
      analysis: '由 y = [g/(2v₀²)]·x² 可知，y-x² 图像为过原点的直线，斜率 k = g/(2v₀²)，A 正确。',
      difficulty: 2,
      tags: ['平抛图像']
    },
    {
      id: 'projectile-comprehensive-4',
      type: 'single',
      stem: '在倾角为 θ 的光滑斜面上，从某点沿水平方向以初速度 v₀ 抛出一个小物块，则物块沿斜面向下方向的加速度为：',
      options: ['g', 'g sinθ', 'g cosθ', 'g tanθ'],
      answer: 'B',
      analysis: '物块在光滑斜面上只受重力和支持力，沿斜面向下的合力为 mg sinθ，加速度 a = g sinθ。物块做类平抛运动，沿水平方向匀速、沿斜面向下匀加速，B 正确。',
      difficulty: 2,
      tags: ['类平抛运动']
    }
  ],
  'circular-motion': [
    {
      id: 'circular-motion-1',
      type: 'single',
      stem: '关于同轴转动的两个点，下列说法正确的是：',
      options: ['线速度相同', '角速度相同', '周期不同', '向心加速度相同'],
      answer: 'B',
      analysis: '同轴转动的各点角速度相同、周期相同，线速度 v = ωr 与半径有关，向心加速度 a = ω²r 也与半径有关，B 正确。',
      difficulty: 1,
      tags: ['传动装置', '角速度']
    },
    {
      id: 'circular-motion-2',
      type: 'single',
      stem: '皮带传动（不打滑）的两个轮子边缘上的点，下列说法正确的是：',
      options: ['线速度大小相同', '角速度相同', '周期相同', '向心加速度相同'],
      answer: 'A',
      analysis: '皮带不打滑时，两轮边缘各点在相同时间内通过的弧长相等，线速度大小相同；角速度与半径成反比，A 正确。',
      difficulty: 1,
      tags: ['传动装置', '线速度']
    },
    {
      id: 'circular-motion-3',
      type: 'single',
      stem: '某质点做匀速圆周运动，半径 r = 0.5 m，角速度 ω = 4 rad/s，则其线速度和周期分别为：',
      options: ['2 m/s，π/2 s', '2 m/s，π s', '0.125 m/s，π/2 s', '8 m/s，2π s'],
      answer: 'A',
      analysis: 'v = ωr = 4×0.5 = 2 m/s；T = 2π/ω = 2π/4 = π/2 s，A 正确。',
      difficulty: 1,
      tags: ['圆周运动', '周期与转速']
    },
    {
      id: 'circular-motion-4',
      type: 'single',
      stem: '某飞轮转速为 600 r/min，则其角速度为：',
      options: ['10π rad/s', '20π rad/s', '600π rad/s', '1200π rad/s'],
      answer: 'B',
      analysis: 'n = 600 r/min = 10 r/s，ω = 2πn = 20π rad/s，B 正确。',
      difficulty: 1,
      tags: ['周期与转速']
    }
  ],
  'centripetal-force': [
    {
      id: 'centripetal-force-1',
      type: 'single',
      stem: '关于向心力，下列说法正确的是：',
      options: ['向心力是物体受到的一种新的性质力', '向心力是效果力，由其他力或它们的合力提供', '向心力既改变速度大小又改变速度方向', '做匀速圆周运动的物体受力分析时要画出向心力'],
      answer: 'B',
      analysis: '向心力是效果力，由重力、弹力、摩擦力等实际的力或它们的合力提供；向心力只改变速度方向，不改变速度大小；受力分析时不能单独画向心力，B 正确。',
      difficulty: 1,
      tags: ['向心力']
    },
    {
      id: 'centripetal-force-2',
      type: 'single',
      stem: '质量 2 kg 的物体以 4 m/s 的速率做半径为 0.5 m 的匀速圆周运动，所需向心力为：',
      options: ['16 N', '32 N', '64 N', '128 N'],
      answer: 'C',
      analysis: 'F = mv²/r = 2×4²/0.5 = 64 N，C 正确。',
      difficulty: 1,
      tags: ['向心力公式']
    },
    {
      id: 'centripetal-force-3',
      type: 'single',
      stem: '长为 L 的细绳一端固定，另一端系一小球在水平面内做圆锥摆运动，绳与竖直方向夹角为 θ，则小球所受向心力为：',
      options: ['mg sinθ', 'mg cosθ', 'mg tanθ', 'mg/sinθ'],
      answer: 'C',
      analysis: '小球受重力和绳拉力，竖直方向 T cosθ = mg，水平方向合力（向心力）F = T sinθ = mg tanθ，C 正确。',
      difficulty: 1,
      tags: ['圆锥摆', '向心力来源']
    },
    {
      id: 'centripetal-force-4',
      type: 'judge',
      stem: '做匀速圆周运动的物体，向心力只改变速度的方向，不改变速度的大小。',
      answer: '对',
      analysis: '向心力始终指向圆心，与速度方向垂直，只改变速度方向，不改变速度大小。',
      difficulty: 1,
      tags: ['向心力']
    }
  ],
  'centripetal-acceleration': [
    {
      id: 'centripetal-acceleration-1',
      type: 'single',
      stem: '质点做匀速圆周运动，线速度大小为 4 m/s，半径为 2 m，则向心加速度大小为：',
      options: ['2 m/s²', '4 m/s²', '8 m/s²', '16 m/s²'],
      answer: 'C',
      analysis: 'a = v²/r = 4²/2 = 8 m/s²，C 正确。',
      difficulty: 1,
      tags: ['向心加速度公式']
    },
    {
      id: 'centripetal-acceleration-2',
      type: 'single',
      stem: '同轴转动的轮子上有 A、B 两点，到轴的距离之比 r_A : r_B = 1 : 2，则它们的向心加速度大小之比 a_A : a_B 为：',
      options: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'],
      answer: 'A',
      analysis: '同轴转动角速度 ω 相同，a = ω²r，所以 a_A : a_B = r_A : r_B = 1 : 2，A 正确。',
      difficulty: 1,
      tags: ['向心加速度', '传动比较']
    },
    {
      id: 'centripetal-acceleration-3',
      type: 'single',
      stem: '皮带传动（不打滑）的两个轮子半径之比 r₁ : r₂ = 2 : 1，则两轮边缘上点的向心加速度大小之比 a₁ : a₂ 为：',
      options: ['2 : 1', '1 : 2', '4 : 1', '1 : 4'],
      answer: 'B',
      analysis: '皮带不打滑，两轮边缘线速度大小 v 相同，a = v²/r，所以 a₁ : a₂ = r₂ : r₁ = 1 : 2，B 正确。',
      difficulty: 1,
      tags: ['向心加速度', '传动比较']
    },
    {
      id: 'centripetal-acceleration-4',
      type: 'single',
      stem: '关于匀速圆周运动，下列说法正确的是：',
      options: ['加速度不变', '是匀变速运动', '是变加速运动', '所受合力为零'],
      answer: 'C',
      analysis: '匀速圆周运动向心加速度大小不变、方向时刻改变，加速度是变化的，所以是变加速运动，C 正确；所受合力提供向心力，不为零。',
      difficulty: 1,
      tags: ['方向变化']
    }
  ],
  'circular-applications': [
    {
      id: 'circular-applications-1',
      type: 'single',
      stem: '火车以规定速度通过外轨高于内轨的弯道时，轮缘对内外轨均无侧向挤压。若火车速度大于规定速度，则：',
      options: ['仍无侧向挤压', '外轨对轮缘有侧向压力', '内轨对轮缘有侧向压力', '火车一定向外侧翻'],
      answer: 'B',
      analysis: '规定速度 v₀ = √(gr tanθ)，此时重力与支持力的合力恰好提供向心力。速度大于 v₀ 时所需向心力更大，外轨对轮缘产生向内的侧向压力，B 正确。',
      difficulty: 1,
      tags: ['火车转弯']
    },
    {
      id: 'circular-applications-2',
      type: 'single',
      stem: '汽车以速度 v 通过半径为 r 的拱形桥最高点，重力加速度为 g，则汽车对桥面的压力：',
      options: ['大于 mg', '等于 mg', '小于 mg，处于失重状态', '小于 mg，处于超重状态'],
      answer: 'C',
      analysis: '最高点 mg − N = mv²/r，N = mg − mv²/r < mg，处于失重状态；由牛顿第三定律，汽车对桥面压力也小于 mg，C 正确。',
      difficulty: 1,
      tags: ['拱形桥']
    },
    {
      id: 'circular-applications-3',
      type: 'single',
      stem: '小球在竖直平面内做圆周运动，最高点用轻绳拉着小球（轻绳模型），能通过最高点的最小速度为（绳长 r，重力加速度 g）：',
      options: ['0', '√(gr)', '√(2gr)', '2√(gr)'],
      answer: 'B',
      analysis: '轻绳只能提供拉力，最高点最小速度时绳拉力恰好为零，mg = m v²/r，得 v_min = √(gr)，B 正确。轻杆模型最小速度可以为 0。',
      difficulty: 1,
      tags: ['竖直面圆周运动', '轻绳模型']
    },
    {
      id: 'circular-applications-4',
      type: 'single',
      stem: '关于离心运动，下列说法正确的是：',
      options: ['物体受到离心力的作用', '物体所受向心力大于所需向心力时做离心运动', '物体所受合力不足以提供所需向心力时做离心运动', '离心运动一定是沿半径方向向外运动'],
      answer: 'C',
      analysis: '离心运动不是受到离心力，而是提供的向心力不足或突然消失，物体逐渐远离圆心；若向心力突然消失，物体沿切线飞出，C 正确。',
      difficulty: 1,
      tags: ['离心运动']
    }
  ],
  'circular-comprehensive': [
    {
      id: 'circular-comprehensive-1',
      type: 'single',
      stem: '物块放在水平转盘上随转盘一起匀速转动，物块与转盘间的动摩擦因数为 μ，物块到转轴的距离为 r，最大静摩擦力等于滑动摩擦力，g 为重力加速度，则转盘不使物块滑动的最大角速度为：',
      options: ['√(μg/r)', '√(μgr)', '√(g/(μr))', 'μg/r'],
      answer: 'A',
      analysis: '静摩擦力提供向心力，mω²r ≤ μmg，得 ω ≤ √(μg/r)，A 正确。',
      difficulty: 2,
      tags: ['转盘临界', '水平面圆周临界']
    },
    {
      id: 'circular-comprehensive-2',
      type: 'single',
      stem: '长为 L 的细绳一端固定，另一端系一小球在水平面内做圆锥摆运动，绳与竖直方向夹角为 θ，重力加速度为 g，则小球的角速度为：',
      options: ['√(g/L)', '√(g/(L cosθ))', '√(g/(L sinθ))', '√(g tanθ/L)'],
      answer: 'B',
      analysis: '小球做圆周运动的半径 r = L sinθ，mg tanθ = mω²r，得 ω = √(g tanθ/(L sinθ)) = √(g/(L cosθ))，B 正确。',
      difficulty: 2,
      tags: ['圆锥摆']
    },
    {
      id: 'circular-comprehensive-3',
      type: 'single',
      stem: '物块紧贴竖直圆筒内壁随圆筒一起绕竖直轴匀速转动而不滑下，物块与筒壁间动摩擦因数为 μ，物块到轴的距离为 r，最大静摩擦力等于滑动摩擦力，g 为重力加速度，则圆筒角速度至少为：',
      options: ['√(μg/r)', '√(g/(μr))', '√(μgr)', '√(gr/μ)'],
      answer: 'B',
      analysis: '筒壁支持力提供向心力 N = mω²r；竖直方向静摩擦力平衡重力，mg ≤ μN = μmω²r，得 ω ≥ √(g/(μr))，B 正确。',
      difficulty: 2,
      tags: ['水平面圆周临界']
    },
    {
      id: 'circular-comprehensive-4',
      type: 'single',
      stem: '两个物块 A、B 用轻绳连接放在水平转盘上，轻绳过转轴，两物块随转盘一起转动，则：',
      options: ['A、B 的线速度一定相同', 'A、B 的角速度相同', '轻绳拉力一定为零', 'A、B 的向心加速度一定相同'],
      answer: 'B',
      analysis: '两物块随同一转盘转动，角速度相同，B 正确；线速度、向心加速度还与半径有关，不一定相同；绳拉力是否为零取决于向心力由谁提供。',
      difficulty: 2,
      tags: ['圆周连接体']
    }
  ],
  'planet-motion': [
    {
      id: 'planet-motion-1',
      type: 'single',
      stem: '根据开普勒第一定律，行星绕太阳运动的轨道是：',
      options: ['圆', '椭圆，太阳在圆心', '椭圆，太阳在一个焦点上', '抛物线'],
      answer: 'C',
      analysis: '所有行星绕太阳运动的轨道都是椭圆，太阳处在椭圆的一个焦点上，C 正确。',
      difficulty: 1,
      tags: ['开普勒定律', '椭圆轨道']
    },
    {
      id: 'planet-motion-2',
      type: 'single',
      stem: '开普勒第三定律 a³/T² = k 中的常量 k：',
      options: ['与行星质量有关', '与行星和太阳质量都有关', '只与中心天体太阳的质量有关', '对任何中心天体都相同'],
      answer: 'C',
      analysis: 'k 是一个常量，只与中心天体（太阳）的质量有关，与环绕行星无关；不同中心天体 k 不同，C 正确。',
      difficulty: 1,
      tags: ['周期定律']
    },
    {
      id: 'planet-motion-3',
      type: 'single',
      stem: '某行星沿椭圆轨道绕太阳运动，当它从近日点运动到远日点的过程中，其速率：',
      options: ['一直增大', '一直减小', '先增大后减小', '保持不变'],
      answer: 'B',
      analysis: '由开普勒第二定律，行星与太阳连线在相等时间内扫过相等面积，近日点速率最大、远日点速率最小，从近日点到远日点速率一直减小，B 正确。',
      difficulty: 1,
      tags: ['面积定律', '行星运动']
    },
    {
      id: 'planet-motion-4',
      type: 'fill',
      stem: '某行星绕太阳运动的轨道半长轴是地球轨道半长轴的 4 倍，则它绕太阳运行的周期为____年。',
      answer: '8',
      analysis: '由 a³/T² = k 得 T ∝ a^(3/2)，T = 4^(3/2) 年 = 8 年。',
      difficulty: 1,
      tags: ['周期定律']
    }
  ],
  gravitation: [
    {
      id: 'gravitation-1',
      type: 'single',
      stem: '关于万有引力定律 F = Gm₁m₂/r²，下列说法正确的是：',
      options: ['r 是两物体半径之和', 'r 是两质点间的距离或两均匀球体球心间的距离', 'G 是引力常量，由牛顿测出', '两物体间引力只作用在一个物体上'],
      answer: 'B',
      analysis: 'r 是两质点间距离；对质量分布均匀的球体，r 为两球心间距离，B 正确。G 由卡文迪许用扭秤实验测出，C 错误；两物体间引力是一对作用力与反作用力，D 错误。',
      difficulty: 1,
      tags: ['万有引力定律']
    },
    {
      id: 'gravitation-2',
      type: 'single',
      stem: '首次在实验室较精确测出引力常量的科学家是：',
      options: ['牛顿', '开普勒', '卡文迪许', '伽利略'],
      answer: 'C',
      analysis: '英国物理学家卡文迪许用扭秤实验较精确地测出了引力常量，C 正确。',
      difficulty: 1,
      tags: ['引力常量', '卡文迪许']
    },
    {
      id: 'gravitation-3',
      type: 'single',
      stem: '已知地球表面重力加速度为 g，地球半径为 R，引力常量为 G，忽略地球自转，则地球质量 M 可表示为：',
      options: ['gR/G', 'gR²/G', 'gR/G²', 'G/(gR²)'],
      answer: 'B',
      analysis: '忽略自转时 mg = GMm/R²，得 GM = gR²，M = gR²/G，B 正确。',
      difficulty: 1,
      tags: ['黄金代换']
    },
    {
      id: 'gravitation-4',
      type: 'fill',
      stem: '两个质量均为 1 kg 的质点相距 1 m，引力常量 G = 6.67×10⁻¹¹ N·m²/kg²，则它们之间的万有引力大小为____N（用科学记数法表示）。',
      answer: '6.67×10⁻¹¹',
      analysis: 'F = Gm₁m₂/r² = 6.67×10⁻¹¹×1×1/1² = 6.67×10⁻¹¹ N。',
      difficulty: 1,
      tags: ['万有引力定律']
    }
  ],
  'gravitation-achievements': [
    {
      id: 'gravitation-achievements-1',
      type: 'single',
      stem: '已知地球表面重力加速度 g、地球半径 R 和引力常量 G，则地球质量为：',
      options: ['gR²/G', 'gR/G', 'gR²/G²', 'GR²/g'],
      answer: 'A',
      analysis: '忽略地球自转，mg = GMm/R²，解得 M = gR²/G，A 正确。',
      difficulty: 1,
      tags: ['称量地球质量', '黄金代换']
    },
    {
      id: 'gravitation-achievements-2',
      type: 'single',
      stem: '卫星绕某行星做匀速圆周运动，轨道半径为 r，周期为 T，引力常量为 G，则该行星的质量为：',
      options: ['4π²r³/(GT²)', '4π²r²/(GT²)', 'GT²/(4π²r³)', '4π²r³/(GT)'],
      answer: 'A',
      analysis: '万有引力提供向心力：GMm/r² = m(4π²/T²)r，解得 M = 4π²r³/(GT²)，A 正确。',
      difficulty: 1,
      tags: ['天体质量']
    },
    {
      id: 'gravitation-achievements-3',
      type: 'single',
      stem: '一颗卫星贴近某行星表面做匀速圆周运动，周期为 T，引力常量为 G，则该行星的平均密度为：',
      options: ['3π/(GT²)', '3π/(GT)', 'GT²/(3π)', '4π/(3GT²)'],
      answer: 'A',
      analysis: '近地卫星 r ≈ R，M = 4π²R³/(GT²)，行星体积 V = (4/3)πR³，密度 ρ = M/V = 3π/(GT²)，A 正确。',
      difficulty: 1,
      tags: ['天体密度']
    },
    {
      id: 'gravitation-achievements-4',
      type: 'judge',
      stem: '用环绕法（G Mm/r² = m(4π²/T²)r）可以求出做匀速圆周运动的卫星的质量。',
      answer: '错',
      analysis: '环绕卫星的质量 m 在方程两边被约去，只能求出中心天体的质量，不能求出卫星质量。',
      difficulty: 1,
      tags: ['天体质量']
    }
  ],
  spaceflight: [
    {
      id: 'spaceflight-1',
      type: 'single',
      stem: '地球的第一宇宙速度约为：',
      options: ['7.9 km/s', '11.2 km/s', '16.7 km/s', '3.0×10⁸ m/s'],
      answer: 'A',
      analysis: '第一宇宙速度 v₁ = √(GM/R) = √(gR) ≈ 7.9 km/s，A 正确；11.2 km/s 是第二宇宙速度，16.7 km/s 是第三宇宙速度。',
      difficulty: 1,
      tags: ['宇宙速度']
    },
    {
      id: 'spaceflight-2',
      type: 'single',
      stem: '两颗人造卫星绕地球做匀速圆周运动，轨道半径 r₁ < r₂，则：',
      options: ['v₁ < v₂，T₁ > T₂', 'v₁ > v₂，T₁ < T₂', 'v₁ > v₂，T₁ > T₂', 'v₁ < v₂，T₁ < T₂'],
      answer: 'B',
      analysis: '由万有引力提供向心力得 v = √(GM/r)，T = 2π√(r³/GM)，轨道半径越小，线速度越大、周期越小，即“高轨低速大周期”，B 正确。',
      difficulty: 1,
      tags: ['卫星运行规律']
    },
    {
      id: 'spaceflight-3',
      type: 'single',
      stem: '关于地球同步卫星，下列说法正确的是：',
      options: ['可以定点在北京上空', '周期为 24 h，位于赤道上方', '运行速度大于 7.9 km/s', '质量越大，离地面越高'],
      answer: 'B',
      analysis: '同步卫星与地球自转同步，周期 24 h，必须位于赤道平面内、相对地面静止，B 正确；其轨道半径、速度由地球质量和周期决定，与卫星质量无关，速度约 3.1 km/s，小于 7.9 km/s。',
      difficulty: 1,
      tags: ['同步卫星']
    },
    {
      id: 'spaceflight-4',
      type: 'single',
      stem: '人造卫星在低轨道上加速后，将：',
      options: ['做近心运动进入更低轨道', '做离心运动进入更高轨道', '仍在原轨道做匀速圆周运动', '沿原轨道切线做匀速直线运动'],
      answer: 'B',
      analysis: '卫星在低轨道加速后，所需向心力大于万有引力，做离心运动，进入更高轨道，B 正确；减速则做近心运动进入低轨道。',
      difficulty: 1,
      tags: ['卫星变轨']
    }
  ],
  relativity: [
    {
      id: 'relativity-1',
      type: 'single',
      stem: '狭义相对论的两条基本假设是：',
      options: ['相对性原理和光速不变原理', '万有引力定律和相对性原理', '光速不变原理和能量守恒定律', '相对性原理和牛顿第二定律'],
      answer: 'A',
      analysis: '狭义相对论的两条基本假设是相对性原理和光速不变原理，A 正确。',
      difficulty: 1,
      tags: ['相对论时空观', '光速不变']
    },
    {
      id: 'relativity-2',
      type: 'single',
      stem: '关于长度收缩效应，下列说法正确的是：',
      options: ['物体沿运动方向的长度会收缩', '物体垂直于运动方向的长度会收缩', '物体沿各个方向的长度都收缩', '长度收缩效应在低速下也很明显'],
      answer: 'A',
      analysis: '长度收缩只发生在沿运动方向上，垂直于运动方向的长度不变；低速时 v ≪ c，效应可忽略，A 正确。',
      difficulty: 1,
      tags: ['长度收缩']
    },
    {
      id: 'relativity-3',
      type: 'single',
      stem: '某时钟随高速飞船相对地面运动，地面上的观察者认为：',
      options: ['飞船上的时钟变快', '飞船上的时钟变慢', '飞船上的时钟快慢不变', '无法判断'],
      answer: 'B',
      analysis: '由时间延缓效应，运动的时钟变慢，地面观察者认为飞船上的时钟变慢，B 正确。',
      difficulty: 1,
      tags: ['时间延缓']
    },
    {
      id: 'relativity-4',
      type: 'single',
      stem: '关于牛顿力学的适用范围，下列说法正确的是：',
      options: ['适用于宏观、低速、弱引力情形', '适用于微观粒子的高速运动', '适用于接近光速的运动', '适用于强引力场中的天体运动'],
      answer: 'A',
      analysis: '牛顿力学适用于宏观、低速、弱引力情形；微观需要量子力学，高速需要相对论，强引力场需要广义相对论，A 正确。',
      difficulty: 1,
      tags: ['牛顿力学局限性']
    }
  ],
  'gravitation-comprehensive': [
    {
      id: 'gravitation-comprehensive-1',
      type: 'single',
      stem: '关于双星系统，下列说法正确的是：',
      options: ['两星的线速度大小一定相等', '两星的周期和角速度相同', '两星的轨道半径一定相等', '两星间的万有引力大小不相等'],
      answer: 'B',
      analysis: '双星绕连线上同一点转动，周期、角速度相同，B 正确；两星间万有引力是一对作用力与反作用力，大小相等；由 m₁r₁ = m₂r₂ 知质量大的半径小，线速度 v = ωr 一般不等。',
      difficulty: 2,
      tags: ['双星模型']
    },
    {
      id: 'gravitation-comprehensive-2',
      type: 'single',
      stem: '双星系统中两星质量分别为 m₁、m₂，质量 m₁ > m₂，则：',
      options: ['m₁ 的轨道半径较大', 'm₂ 的轨道半径较大', '两星轨道半径相等', '无法比较轨道半径'],
      answer: 'B',
      analysis: '双星角速度相同，由 m₁ω²r₁ = m₂ω²r₂ 得 m₁r₁ = m₂r₂，质量小的 m₂ 轨道半径较大，B 正确。',
      difficulty: 2,
      tags: ['双星模型']
    },
    {
      id: 'gravitation-comprehensive-3',
      type: 'single',
      stem: '卫星在椭圆轨道上经过 P 点（近地点）时，与它所在圆轨道上经过 P 点时相比，下列说法正确的是：',
      options: ['加速度相同，速度相同', '加速度相同，速度不同', '加速度不同，速度相同', '加速度不同，速度不同'],
      answer: 'B',
      analysis: '同一点 P 到地心距离相同，万有引力相同，加速度相同；但椭圆轨道近地点速度大于对应圆轨道速度，速度不同，B 正确。',
      difficulty: 2,
      tags: ['卫星变轨']
    },
    {
      id: 'gravitation-comprehensive-4',
      type: 'fill',
      stem: '两颗卫星绕同一中心天体在同一平面内同向做匀速圆周运动，周期分别为 T₁、T₂（T₁ < T₂），则两卫星相邻两次相距最近的时间间隔为____（用 T₁、T₂ 表示）。',
      answer: 'T₁T₂/(T₂−T₁)',
      accept: ['T1T2/(T2-T1)'],
      analysis: '两卫星角速度 ω₁ = 2π/T₁，ω₂ = 2π/T₂，相邻两次相距最近时角度差为 2π：(ω₁ − ω₂)t = 2π，解得 t = T₁T₂/(T₂ − T₁)。',
      difficulty: 2,
      tags: ['卫星追及']
    }
  ],
  'work-power': [
    {
      id: 'work-power-1',
      type: 'single',
      stem: '用大小为 10 N 的水平拉力拉一物体沿水平面移动 2 m，则拉力做的功为：',
      options: ['5 J', '10 J', '20 J', '40 J'],
      answer: 'C',
      analysis: 'W = Fl cosα = 10×2×cos0° = 20 J，C 正确。',
      difficulty: 1,
      tags: ['功']
    },
    {
      id: 'work-power-2',
      type: 'single',
      stem: '用大小为 10 N、与水平方向成 60° 角的斜向上拉力拉一物体沿水平面移动 2 m，则拉力做的功为：',
      options: ['10 J', '17.3 J', '20 J', '34.6 J'],
      answer: 'A',
      analysis: 'W = Fl cosα = 10×2×cos60° = 10×2×0.5 = 10 J，A 正确。',
      difficulty: 1,
      tags: ['功']
    },
    {
      id: 'work-power-3',
      type: 'single',
      stem: '某力在 4 s 内对物体做功 20 J，则该力在这段时间内的平均功率为：',
      options: ['2 W', '4 W', '5 W', '80 W'],
      answer: 'C',
      analysis: 'P = W/t = 20/4 = 5 W，C 正确。',
      difficulty: 1,
      tags: ['功率']
    },
    {
      id: 'work-power-4',
      type: 'single',
      stem: '一机车额定功率为 60 kW，行驶过程中所受阻力恒为 2000 N，以恒定功率启动，则机车能达到的最大速度为：',
      options: ['12 m/s', '20 m/s', '30 m/s', '40 m/s'],
      answer: 'C',
      analysis: '当牵引力等于阻力时速度最大，v_max = P额/f = 60×10³/2000 = 30 m/s，C 正确。',
      difficulty: 1,
      tags: ['机车启动']
    }
  ],
  'gravitational-potential': [
    {
      id: 'gravitational-potential-1',
      type: 'single',
      stem: '质量 2 kg 的物体位于距地面高 5 m 处，取地面为零势能面，g 取 10 m/s²，则物体的重力势能为：',
      options: ['10 J', '50 J', '100 J', '200 J'],
      answer: 'C',
      analysis: 'E_p = mgh = 2×10×5 = 100 J，C 正确。',
      difficulty: 1,
      tags: ['重力势能']
    },
    {
      id: 'gravitational-potential-2',
      type: 'single',
      stem: '物体沿不同路径从高处 A 点运动到低处 B 点，则重力做功：',
      options: ['沿直线路径最大', '沿曲线路径最小', '与路径无关，只与 A、B 高度差有关', '与参考平面的选取有关'],
      answer: 'C',
      analysis: '重力做功 W_G = mg(h_A − h_B)，与路径无关，只与初末位置高度差有关，与参考平面选取无关，C 正确。',
      difficulty: 1,
      tags: ['重力做功']
    },
    {
      id: 'gravitational-potential-3',
      type: 'single',
      stem: '物体下落过程中，重力做正功，则物体的重力势能：',
      options: ['增加', '减少', '不变', '先增加后减少'],
      answer: 'B',
      analysis: '重力做正功，重力势能减少，W_G = −ΔE_p，B 正确。',
      difficulty: 1,
      tags: ['重力势能']
    },
    {
      id: 'gravitational-potential-4',
      type: 'fill',
      stem: '劲度系数 k = 200 N/m 的弹簧被压缩 0.1 m，则弹簧的弹性势能为____J。',
      answer: '1',
      analysis: 'E_p = ½kx² = ½×200×0.1² = 1 J。',
      difficulty: 1,
      tags: ['弹性势能']
    }
  ],
  'kinetic-energy': [
    {
      id: 'kinetic-energy-1',
      type: 'single',
      stem: '质量 2 kg 的物体以 3 m/s 的速度运动，其动能为：',
      options: ['3 J', '6 J', '9 J', '18 J'],
      answer: 'C',
      analysis: 'E_k = ½mv² = ½×2×3² = 9 J，C 正确。',
      difficulty: 1,
      tags: ['动能']
    },
    {
      id: 'kinetic-energy-2',
      type: 'single',
      stem: '质量 1 kg 的物体从静止开始，在 2 N 的恒定合力作用下沿力的方向移动 4 m，则物体的末速度为：',
      options: ['2 m/s', '4 m/s', '8 m/s', '16 m/s'],
      answer: 'B',
      analysis: '由动能定理 W合 = ½mv²，2×4 = ½×1×v²，得 v = 4 m/s，B 正确。',
      difficulty: 1,
      tags: ['动能定理']
    },
    {
      id: 'kinetic-energy-3',
      type: 'single',
      stem: '关于动能定理，下列说法正确的是：',
      options: ['只适用于恒力做功', '只适用于直线运动', '既适用于恒力也适用于变力，既适用于直线也适用于曲线运动', '只适用于单个过程'],
      answer: 'C',
      analysis: '动能定理既适用于恒力也适用于变力做功，既适用于直线也适用于曲线运动，既适用于单过程也适用于多过程，C 正确。',
      difficulty: 1,
      tags: ['动能定理']
    },
    {
      id: 'kinetic-energy-4',
      type: 'fill',
      stem: '质量 2 kg 的物体速度由 2 m/s 增大到 4 m/s，其动能变化量为____J。',
      answer: '12',
      analysis: 'ΔE_k = ½mv₂² − ½mv₁² = ½×2×(4² − 2²) = 12 J。',
      difficulty: 1,
      tags: ['动能']
    }
  ],
  'mechanical-energy': [
    {
      id: 'mechanical-energy-1',
      type: 'single',
      stem: '物体机械能守恒的条件是：',
      options: ['物体只受重力作用', '只有重力或系统内弹力做功', '物体所受合力为零', '物体做匀速直线运动'],
      answer: 'B',
      analysis: '在只有重力或系统内弹力做功的物体系统内，机械能守恒，B 正确；物体可以受其他力，只要其他力不做功或做功代数和为零即可。',
      difficulty: 1,
      tags: ['机械能守恒条件']
    },
    {
      id: 'mechanical-energy-2',
      type: 'single',
      stem: '不计空气阻力，物体做自由落体运动的过程中：',
      options: ['动能增加，重力势能增加', '动能增加，重力势能减少，机械能守恒', '动能减少，重力势能增加', '机械能逐渐减少'],
      answer: 'B',
      analysis: '自由落体只有重力做功，动能增加、重力势能减少，总机械能守恒，B 正确。',
      difficulty: 1,
      tags: ['机械能守恒定律']
    },
    {
      id: 'mechanical-energy-3',
      type: 'single',
      stem: '关于系统机械能守恒，下列说法正确的是：',
      options: ['系统机械能守恒时，系统内每个物体的机械能一定守恒', '系统机械能守恒时，系统内单个物体的机械能可能不守恒', '系统内只有重力做功时，系统机械能一定不守恒', '系统机械能守恒时，系统内一定没有弹力做功'],
      answer: 'B',
      analysis: '系统机械能守恒时，系统内物体间的作用力（如绳拉力）可以做功，使机械能在物体间转移，单个物体机械能可能不守恒，B 正确。',
      difficulty: 1,
      tags: ['连接体机械能守恒']
    },
    {
      id: 'mechanical-energy-4',
      type: 'fill',
      stem: '物体从高 h 处沿光滑斜面由静止滑下，到达斜面底端时的速度大小为____（重力加速度为 g）。',
      answer: '√(2gh)',
      accept: ['sqrt(2gh)'],
      analysis: '斜面光滑，只有重力做功，机械能守恒：mgh = ½mv²，v = √(2gh)。',
      difficulty: 1,
      tags: ['机械能守恒定律']
    }
  ],
  'mechanical-energy-experiment': [
    {
      id: 'mechanical-energy-experiment-1',
      type: 'single',
      stem: '在“验证机械能守恒定律”的实验中，需要测量的物理量是：',
      options: ['重物的质量', '重物下落的高度和对应时刻的速度', '重物的体积', '重物的密度'],
      answer: 'B',
      analysis: '验证 mgh = ½mv² 时质量 m 可约去，不需要测质量；需要测重物下落的高度和对应时刻的速度，B 正确。',
      difficulty: 1,
      tags: ['验证机械能守恒']
    },
    {
      id: 'mechanical-energy-experiment-2',
      type: 'single',
      stem: '使用打点计时器做“验证机械能守恒定律”实验时，正确的操作是：',
      options: ['先释放纸带，再接通电源', '先接通电源，待打点稳定后再释放纸带', '释放纸带的同时接通电源', '先测好速度再释放纸带'],
      answer: 'B',
      analysis: '应先接通电源，待打点计时器工作稳定后再释放纸带，B 正确。',
      difficulty: 1,
      tags: ['打点计时器']
    },
    {
      id: 'mechanical-energy-experiment-3',
      type: 'single',
      stem: '在纸带上选取连续三个计数点 A、B、C，相邻计数点时间间隔为 T，测得 A、C 间距离为 x，则 B 点的瞬时速度为：',
      options: ['x/T', 'x/(2T)', '2x/T', 'x/(4T)'],
      answer: 'B',
      analysis: 'B 点瞬时速度等于 AC 段的平均速度，v_B = x/(2T)，B 正确。',
      difficulty: 1,
      tags: ['瞬时速度']
    },
    {
      id: 'mechanical-energy-experiment-4',
      type: 'judge',
      stem: '由于空气阻力和纸带与限位孔间的摩擦，验证机械能守恒实验中测得的动能增加量通常略小于重力势能减少量。',
      answer: '对',
      analysis: '阻力做负功，部分重力势能转化为内能，所以 ΔE_k 略小于 ΔE_p。',
      difficulty: 1,
      tags: ['实验误差']
    }
  ],
  'energy-comprehensive': [
    {
      id: 'energy-comprehensive-1',
      type: 'single',
      stem: '除重力、弹力外，其他力对物体做的功等于：',
      options: ['物体动能的变化', '物体重力势能的变化', '物体机械能的变化', '物体内能的变化'],
      answer: 'C',
      analysis: '由功能关系，除重力、系统内弹力外其他力做的功等于物体机械能的变化，W其他 = ΔE机，C 正确。',
      difficulty: 1,
      tags: ['功能关系']
    },
    {
      id: 'energy-comprehensive-2',
      type: 'single',
      stem: '质量为 m 的滑块在质量为 M 的木板上滑动，滑块与木板间滑动摩擦力大小为 f，滑块相对木板滑动的距离为 d，则该过程中系统产生的内能为：',
      options: ['fd', 'f·x滑', 'f·x板', '0'],
      answer: 'A',
      analysis: '一对滑动摩擦力做功之和的绝对值等于摩擦产生的内能，Q = f·Δx相对 = fd，A 正确。',
      difficulty: 1,
      tags: ['摩擦生热']
    },
    {
      id: 'energy-comprehensive-3',
      type: 'single',
      stem: '物块以初速度为零轻放到水平匀速运动的传送带上，经一段时间与传送带达到共同速度，此过程中物块与传送带间无相对滑动前的摩擦生热为 Q，物块动能为 E_k，则：',
      options: ['Q = 2E_k', 'Q = E_k', 'Q = ½E_k', 'Q = 0'],
      answer: 'B',
      analysis: '物块匀加速到带速过程中，物块位移 x = ½vt，传送带位移 x带 = vt，相对位移 Δx = ½vt = x，Q = f·Δx = f·x = ΔE_k = E_k，B 正确。',
      difficulty: 2,
      tags: ['传送带能量', '摩擦生热']
    },
    {
      id: 'energy-comprehensive-4',
      type: 'judge',
      stem: '能量既不会凭空产生，也不会凭空消失，只能从一种形式转化为其他形式，或从一个物体转移到其他物体，总量保持不变。',
      answer: '对',
      analysis: '这是能量守恒定律的内容。',
      difficulty: 1,
      tags: ['能量守恒']
    }
  ]
}
