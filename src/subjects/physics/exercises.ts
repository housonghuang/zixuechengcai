import type { Exercise } from '../../core/types'

/** 物理基础题库：每节 3 道 */
export const exercises: Record<string, Exercise[]> = {
  particle: [
    {
      id: 'particle-1',
      type: 'single',
      stem: '下列情况中，能把物体看作质点的是：',
      options: [
        '研究地球自转时的地球',
        '研究地球公转时的地球',
        '研究火车通过桥梁所用时间时的火车',
        '研究乒乓球旋转时的乒乓球'
      ],
      answer: 'B',
      analysis: '研究公转时地球大小相对轨道可忽略，可看作质点。',
      difficulty: 1
    },
    {
      id: 'particle-2',
      type: 'single',
      stem: '关于参考系，下列说法正确的是：',
      options: [
        '只能选地面为参考系',
        '选择不同参考系，对同一运动的描述可能不同',
        '参考系一定是静止的物体',
        '参考系必须是物体本身'
      ],
      answer: 'B',
      analysis: '参考系可任意选择，选择不同，运动的描述可能不同。',
      difficulty: 1
    },
    {
      id: 'particle-3',
      type: 'judge',
      stem: '质点是一种理想化模型。',
      answer: '对',
      analysis: '质点忽略了物体的大小和形状，是理想化模型。',
      difficulty: 1
    }
  ],

  'time-displacement': [
    {
      id: 'time-displacement-1',
      type: 'single',
      stem: '关于位移和路程，下列说法正确的是：',
      options: ['位移是标量', '路程是矢量', '位移大小一定等于路程', '位移大小不会大于路程'],
      answer: 'D',
      analysis: '位移是矢量，路程是标量；位移大小 ≤ 路程。',
      difficulty: 1
    },
    {
      id: 'time-displacement-2',
      type: 'fill',
      stem: '物体从 A 沿直线运动到 B，再返回 A，整个过程的位移大小为____ m。',
      answer: '0',
      analysis: '初位置和末位置相同，位移为零。',
      difficulty: 1
    },
    {
      id: 'time-displacement-3',
      type: 'judge',
      stem: '单向直线运动中，位移大小等于路程。',
      answer: '对',
      analysis: '单向直线运动没有折返，位移大小等于轨迹长度。',
      difficulty: 1
    }
  ],

  velocity: [
    {
      id: 'velocity-1',
      type: 'single',
      stem: '平均速度的方向：',
      options: ['与路程方向相同', '与位移方向相同', '与运动方向相反', '无法确定'],
      answer: 'B',
      analysis: '平均速度是位移与时间的比值，方向与位移方向相同。',
      difficulty: 1
    },
    {
      id: 'velocity-2',
      type: 'fill',
      stem: '36 km/h = ____ m/s。',
      answer: '10',
      analysis: '1 m/s = 3.6 km/h，36 ÷ 3.6 = 10。',
      difficulty: 1
    },
    {
      id: 'velocity-3',
      type: 'judge',
      stem: '平均速率就是平均速度的大小。',
      answer: '错',
      analysis: '平均速率 = 路程/时间，平均速度 = 位移/时间，二者不同。',
      difficulty: 1
    }
  ],

  acceleration: [
    {
      id: 'acceleration-1',
      type: 'single',
      stem: '关于加速度，下列说法正确的是：',
      options: [
        '速度大，加速度一定大',
        '加速度大，速度一定大',
        '加速度方向与速度变化量方向相同',
        '加速度为负，物体一定减速'
      ],
      answer: 'C',
      analysis: '加速度方向与 Δv 方向相同；加速度大小与速度大小无必然联系。',
      difficulty: 2
    },
    {
      id: 'acceleration-2',
      type: 'single',
      stem: '物体做直线运动，加速度方向与速度方向相同，则物体：',
      options: ['加速', '减速', '匀速', '无法判断'],
      answer: 'A',
      analysis: 'a 与 v 同向时速度增大。',
      difficulty: 1
    },
    {
      id: 'acceleration-3',
      type: 'fill',
      stem: '速度在 2 s 内由 4 m/s 增加到 10 m/s，加速度大小为____ m/s²。',
      answer: '3',
      analysis: 'a = (10 − 4) / 2 = 3 m/s²。',
      difficulty: 2
    }
  ],

  'paper-tape': [
    {
      id: 'paper-tape-1',
      type: 'single',
      stem: '电磁打点计时器应使用：',
      options: ['直流电源', '低压交流电源', '220 V 交流电源', '干电池'],
      answer: 'B',
      analysis: '电磁打点计时器使用低压交流电源；电火花计时器使用 220 V 交流电源。',
      difficulty: 1
    },
    {
      id: 'paper-tape-2',
      type: 'fill',
      stem: '电源频率为 50 Hz 时，打点计时器的打点周期为____ s。',
      answer: '0.02',
      analysis: 'T = 1/f = 1/50 = 0.02 s。',
      difficulty: 1
    },
    {
      id: 'paper-tape-3',
      type: 'judge',
      stem: '实验时应先释放小车，再接通电源。',
      answer: '错',
      analysis: '应先接通电源，待打点稳定后再释放小车。',
      difficulty: 1
    }
  ],

  'velocity-time': [
    {
      id: 'velocity-time-1',
      type: 'single',
      stem: 'v-t 图像的斜率表示：',
      options: ['速度', '加速度', '位移', '路程'],
      answer: 'B',
      analysis: 'v-t 图像斜率 = Δv/Δt = 加速度。',
      difficulty: 1
    },
    {
      id: 'velocity-time-2',
      type: 'fill',
      stem: 'v₀ = 2 m/s，a = 3 m/s²，t = 4 s 时速度为____ m/s。',
      answer: '14',
      analysis: 'v = v₀ + at = 2 + 3×4 = 14 m/s。',
      difficulty: 2
    },
    {
      id: 'velocity-time-3',
      type: 'judge',
      stem: 'v-t 图线与时间轴围成的面积表示位移。',
      answer: '对',
      analysis: '面积表示位移，时间轴上方为正、下方为负。',
      difficulty: 1
    }
  ],

  'displacement-time': [
    {
      id: 'displacement-time-1',
      type: 'single',
      stem: '匀变速直线运动的位移公式是：',
      options: ['x = vt', 'x = v₀t + ½at²', 'x = ½at²', 'x = v₀t'],
      answer: 'B',
      analysis: '匀变速直线运动位移公式为 x = v₀t + ½at²。',
      difficulty: 1
    },
    {
      id: 'displacement-time-2',
      type: 'fill',
      stem: '汽车以 20 m/s 行驶，刹车加速度大小为 5 m/s²，刹车后 2 s 内位移为____ m。',
      answer: '30',
      analysis: 'x = v₀t − ½at² = 20×2 − ½×5×4 = 30 m。',
      difficulty: 2
    },
    {
      id: 'displacement-time-3',
      type: 'single',
      stem: '速度与位移的关系式是：',
      options: ['v² − v₀² = 2ax', 'v² + v₀² = 2ax', 'v − v₀ = 2ax', 'v² = 2ax'],
      answer: 'A',
      analysis: '由 v = v₀ + at 和 x = v₀t + ½at² 消去 t 得 v² − v₀² = 2ax。',
      difficulty: 2
    }
  ],

  'motion-images': [
    {
      id: 'motion-images-1',
      type: 'single',
      stem: 'x-t 图像的斜率表示：',
      options: ['速度', '加速度', '位移', '路程'],
      answer: 'A',
      analysis: 'x-t 图像的斜率 Δx/Δt 表示速度。',
      difficulty: 1
    },
    {
      id: 'motion-images-2',
      type: 'single',
      stem: 'v-t 图像与时间轴围成的面积表示：',
      options: ['速度', '加速度', '位移', '路程'],
      answer: 'C',
      analysis: 'v-t 图线与时间轴围成的面积表示位移，时间轴下方为负。',
      difficulty: 1
    },
    {
      id: 'motion-images-3',
      type: 'judge',
      stem: 'v-t 图像中两条图线的交点表示两物体相遇。',
      answer: '错',
      analysis: 'v-t 图像交点表示速度相等，不是相遇；x-t 图像交点才表示相遇。',
      difficulty: 2
    }
  ],

  pursuit: [
    {
      id: 'pursuit-1',
      type: 'single',
      stem: '后车追前车时，两车距离最小的临界条件是：',
      options: ['后车速度为零', '两车速度相等', '两车位移相等', '前车速度为零'],
      answer: 'B',
      analysis: '速度相等时，后车相对前车的速度为零，距离出现极值。',
      difficulty: 2
    },
    {
      id: 'pursuit-2',
      type: 'fill',
      stem: '同向追及，后车初始落后前车 20 m，追上时两车位移之差为____ m。',
      answer: '20',
      analysis: '追上时 x后 = x前 + 20，故位移之差为 20 m。',
      difficulty: 1
    },
    {
      id: 'pursuit-3',
      type: 'judge',
      stem: '追及问题中，直接用两车位移相等就能判断追上。',
      answer: '错',
      analysis: '还要考虑初始距离，并且要先判断速度相等时是否已经追上。',
      difficulty: 2
    }
  ],

  'free-fall': [
    {
      id: 'free-fall-1',
      type: 'single',
      stem: '自由落体运动是：',
      options: ['初速度为零的匀加速直线运动', '匀速直线运动', '加速度逐渐增大的运动', '与质量有关的运动'],
      answer: 'A',
      analysis: '自由落体只受重力，初速度为零，加速度为 g。',
      difficulty: 1
    },
    {
      id: 'free-fall-2',
      type: 'fill',
      stem: '物体从 20 m 高处自由下落，g 取 10 m/s²，落地时间约为____ s。',
      answer: '2',
      analysis: 'h = ½gt²，t = √(2h/g) = √4 = 2 s。',
      difficulty: 2
    },
    {
      id: 'free-fall-3',
      type: 'judge',
      stem: '真空中，轻重不同的物体自由下落的加速度相同。',
      answer: '对',
      analysis: '自由落体加速度与质量无关。',
      difficulty: 1
    }
  ],

  'gravity-elastic': [
    {
      id: 'gravity-elastic-1',
      type: 'single',
      stem: '重力的方向是：',
      options: ['垂直向下', '竖直向下', '指向地心', '沿支持面'],
      answer: 'B',
      analysis: '重力方向竖直向下，不一定指向地心。',
      difficulty: 1
    },
    {
      id: 'gravity-elastic-2',
      type: 'fill',
      stem: '弹簧劲度系数为 200 N/m，伸长 0.1 m 时弹力为____ N。',
      answer: '20',
      analysis: 'F = kx = 200 × 0.1 = 20 N。',
      difficulty: 2
    },
    {
      id: 'gravity-elastic-3',
      type: 'judge',
      stem: '杆的弹力一定沿杆方向。',
      answer: '错',
      analysis: '杆的弹力方向不一定沿杆，要结合平衡条件判断。',
      difficulty: 2
    }
  ],

  'hooke-law': [
    {
      id: 'hooke-law-1',
      type: 'single',
      stem: '弹簧劲度系数为 200 N/m，伸长 0.05 m 时弹力为：',
      options: ['4 N', '10 N', '20 N', '40 N'],
      answer: 'B',
      analysis: 'F = kx = 200×0.05 = 10 N。',
      difficulty: 1
    },
    {
      id: 'hooke-law-2',
      type: 'judge',
      stem: 'F-x 图像的斜率表示弹簧的劲度系数。',
      answer: '对',
      analysis: '由 F=kx 可知，F-x 图像斜率即 k。',
      difficulty: 2
    }
  ],

  friction: [
    {
      id: 'friction-1',
      type: 'single',
      stem: '静摩擦力的方向：',
      options: ['与运动方向相反', '与相对运动趋势方向相反', '与压力方向相同', '一定与拉力相反'],
      answer: 'B',
      analysis: '静摩擦力阻碍相对运动趋势，方向与趋势相反。',
      difficulty: 1
    },
    {
      id: 'friction-2',
      type: 'fill',
      stem: '物体对地面的压力为 50 N，动摩擦因数为 0.2，滑动摩擦力为____ N。',
      answer: '10',
      analysis: 'f = μN = 0.2 × 50 = 10 N。',
      difficulty: 2
    },
    {
      id: 'friction-3',
      type: 'judge',
      stem: '摩擦力一定阻碍物体的运动。',
      answer: '错',
      analysis: '摩擦力也可以是动力，如传送带带动物体加速。',
      difficulty: 2
    }
  ],

  'force-composition': [
    {
      id: 'force-composition-1',
      type: 'single',
      stem: '两个力 F₁ = 3 N、F₂ = 4 N，它们的合力范围是：',
      options: ['1 N ~ 7 N', '3 N ~ 4 N', '0 ~ 7 N', '一定为 7 N'],
      answer: 'A',
      analysis: '合力范围 |F₁−F₂| ≤ F ≤ F₁+F₂，即 1~7 N。',
      difficulty: 2
    },
    {
      id: 'force-composition-2',
      type: 'fill',
      stem: '两个等大的分力均为 10 N，夹角为 120°，合力为____ N。',
      answer: '10',
      analysis: 'F合 = 2Fcos(θ/2) = 2×10×cos60° = 10 N。',
      difficulty: 3
    },
    {
      id: 'force-composition-3',
      type: 'judge',
      stem: '合力一定大于每一个分力。',
      answer: '错',
      analysis: '合力可能小于分力，如两个分力反向时。',
      difficulty: 1
    }
  ],

  'force-experiment': [
    {
      id: 'force-experiment-1',
      type: 'single',
      stem: '探究两个互成角度的力的合成规律时，两次都把橡皮条拉到同一 O 点，目的是：',
      options: ['减小摩擦', '保证等效替代', '增大合力', '改变方向'],
      answer: 'B',
      analysis: '同一 O 点说明一个力与两个力的作用效果相同，体现等效替代。',
      difficulty: 1
    },
    {
      id: 'force-experiment-2',
      type: 'fill',
      stem: '用一个力代替两个力且效果相同，这种物理方法是____。',
      answer: '等效替代',
      analysis: '合力与分力是等效替代关系。',
      difficulty: 1
    }
  ],

  equilibrium: [
    {
      id: 'equilibrium-1',
      type: 'single',
      stem: '共点力平衡的条件是：',
      options: ['合力为零', '合力恒定', '速度为零', '加速度最大'],
      answer: 'A',
      analysis: '共点力平衡时合力为零。',
      difficulty: 1
    },
    {
      id: 'equilibrium-2',
      type: 'fill',
      stem: '物体受三个共点力平衡，其中两个力的合力为 5 N，第三个力大小为____ N。',
      answer: '5',
      analysis: '三力平衡时，任意两力的合力与第三力等大反向。',
      difficulty: 2
    },
    {
      id: 'equilibrium-3',
      type: 'judge',
      stem: '匀速直线运动是平衡状态。',
      answer: '对',
      analysis: '平衡状态包括静止和匀速直线运动。',
      difficulty: 1
    }
  ],

  'newton-first': [
    {
      id: 'newton-first-1',
      type: 'single',
      stem: '惯性大小由什么决定：',
      options: ['速度', '质量', '受力', '加速度'],
      answer: 'B',
      analysis: '质量是惯性大小的唯一量度。',
      difficulty: 1
    },
    {
      id: 'newton-first-2',
      type: 'judge',
      stem: '惯性是一种力。',
      answer: '错',
      analysis: '惯性是物体保持运动状态的性质，不是力。',
      difficulty: 1
    },
    {
      id: 'newton-first-3',
      type: 'fill',
      stem: '牛顿第一定律指出，力是改变物体____的原因。',
      answer: '运动状态',
      analysis: '力不是维持运动的原因，而是改变运动状态的原因。',
      difficulty: 1
    }
  ],

  'newton-second': [
    {
      id: 'newton-second-1',
      type: 'single',
      stem: 'F合 = ma 中的 F合 是：',
      options: ['某一个力', '合外力', '重力', '支持力'],
      answer: 'B',
      analysis: '牛顿第二定律中的 F 是物体受到的合外力。',
      difficulty: 1
    },
    {
      id: 'newton-second-2',
      type: 'fill',
      stem: '质量为 2 kg 的物体受到 6 N 的合外力，加速度为____ m/s²。',
      answer: '3',
      analysis: 'a = F/m = 6/2 = 3 m/s²。',
      difficulty: 2
    },
    {
      id: 'newton-second-3',
      type: 'judge',
      stem: '加速度的方向与合外力的方向相同。',
      answer: '对',
      analysis: '由 F合 = ma 可知 a 与 F合 同向。',
      difficulty: 1
    }
  ],

  'acceleration-experiment': [
    {
      id: 'acceleration-experiment-1',
      type: 'single',
      stem: '探究加速度与力的关系时，应保持不变的物理量是：',
      options: ['拉力', '小车质量', '加速度', '位移'],
      answer: 'B',
      analysis: '探究 a 与 F 的关系时，采用控制变量法，保持小车质量不变。',
      difficulty: 1
    },
    {
      id: 'acceleration-experiment-2',
      type: 'judge',
      stem: '该实验前需要平衡摩擦力。',
      answer: '对',
      analysis: '垫高木板一端，使小车不挂砂桶时能匀速下滑，以消除摩擦力的影响。',
      difficulty: 1
    }
  ],

  'newton-third': [
    {
      id: 'newton-third-1',
      type: 'single',
      stem: '关于作用力与反作用力，下列说法正确的是：',
      options: ['作用在同一物体上', '大小相等、方向相反', '可以相互抵消', '性质一定不同'],
      answer: 'B',
      analysis: '作用力与反作用力等大、反向、共线，作用在不同物体上。',
      difficulty: 1
    },
    {
      id: 'newton-third-2',
      type: 'judge',
      stem: '作用力与反作用力可以相互抵消。',
      answer: '错',
      analysis: '它们作用在不同物体上，不能抵消。',
      difficulty: 1
    },
    {
      id: 'newton-third-3',
      type: 'fill',
      stem: '作用力与反作用力总是大小____。',
      answer: '相等',
      analysis: '牛顿第三定律：等大、反向、共线。',
      difficulty: 1
    }
  ],

  weightlessness: [
    {
      id: 'weightlessness-1',
      type: 'single',
      stem: '超重时：',
      options: ['重力增大', '视重增大', '加速度向下', '速度一定向上'],
      answer: 'B',
      analysis: '超重时视重（支持力/拉力）大于实重，重力不变。',
      difficulty: 1
    },
    {
      id: 'weightlessness-2',
      type: 'fill',
      stem: '质量 50 kg 的人站在电梯中，电梯以 2 m/s² 向上加速，g 取 10 m/s²，支持力为____ N。',
      answer: '600',
      analysis: 'N − mg = ma，N = m(g+a) = 50×12 = 600 N。',
      difficulty: 3
    },
    {
      id: 'weightlessness-3',
      type: 'judge',
      stem: '失重时物体的重力变小。',
      answer: '错',
      analysis: '失重时重力不变，只是视重变小。',
      difficulty: 1
    }
  ]
}
