import type { Exercise } from '../../core/types'

/** 物理中高难度题：实验、计算、高考改编 */
export const exercisesMore: Record<string, Exercise[]> = {
  particle: [
    {
      id: 'particle-4',
      type: 'single',
      stem: '甲车以 10 m/s 向东行驶，乙车以 10 m/s 向西行驶。以甲车为参考系，乙车的速度是：',
      options: ['0', '10 m/s 向东', '20 m/s 向东', '20 m/s 向西'],
      answer: 'D',
      analysis:
        '以甲车为参考系，乙车相对甲车的速度为 v乙 − v甲。取向东为正，v甲=+10 m/s，v乙=−10 m/s，相对速度 = −20 m/s，即 20 m/s 向西。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  'time-displacement': [
    {
      id: 'time-displacement-4',
      type: 'single',
      stem: '运动员沿周长 400 m 的跑道跑完一圈，用时 50 s。他的位移大小和路程分别是：',
      options: ['400 m，400 m', '0，400 m', '400 m，0', '0，0'],
      answer: 'B',
      analysis:
        '跑完一圈后回到出发点，初末位置相同，位移为 0；路程是轨迹长度，等于跑道周长 400 m。',
      difficulty: 2
    }
  ],

  velocity: [
    {
      id: 'velocity-4',
      type: 'short',
      stem: '物体通过前一半路程的速度为 v₁，通过后一半路程的速度为 v₂。求全程的平均速度。',
      answer: 'v̄ = 2v₁v₂ / (v₁ + v₂)。',
      analysis:
        '设总路程为 2s，则前半程时间 t₁=s/v₁，后半程时间 t₂=s/v₂。全程平均速度 = 2s/(t₁+t₂) = 2s / (s/v₁ + s/v₂) = 2v₁v₂/(v₁+v₂)。注意不是 (v₁+v₂)/2。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'velocity-5',
      type: 'single',
      stem: '关于瞬时速度，下列说法正确的是：',
      options: ['瞬时速度是标量', '瞬时速度的方向就是物体的运动方向', '瞬时速度的大小叫平均速率', '瞬时速度只能取正值'],
      answer: 'B',
      analysis:
        '瞬时速度是矢量，方向为该时刻的运动方向；其大小叫速率；平均速率是路程与时间的比值，不是瞬时速度的大小。',
      difficulty: 2
    }
  ],

  acceleration: [
    {
      id: 'acceleration-4',
      type: 'single',
      stem: '物体做直线运动，加速度方向与速度方向相反，且加速度大小逐渐减小。则物体的速度：',
      options: ['逐渐增大', '逐渐减小，且减小得越来越慢', '逐渐减小，且减小得越来越快', '保持不变'],
      answer: 'B',
      analysis:
        'a 与 v 反向，速度减小；a 减小说明单位时间内速度变化量减小，所以速度减小得越来越慢，但仍继续减小。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'paper-tape': [
    {
      id: 'paper-tape-4',
      type: 'short',
      stem:
        '纸带上相邻计数点间距依次为 2.0 cm、3.0 cm、4.0 cm、5.0 cm，相邻计数点时间间隔 T=0.1 s。求加速度大小和打第 2 个计数点时的速度。',
      answer: 'a = 1.0 m/s²；v₂ = 0.35 m/s。',
      analysis:
        '由 Δx = aT²，Δx = 1.0 cm = 0.01 m，a = 0.01/0.01 = 1.0 m/s²。第 2 个计数点的速度等于相邻两点间平均速度：v₂ = (3.0+4.0) cm / (2×0.1 s) = 0.35 m/s。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  'velocity-time': [
    {
      id: 'velocity-time-4',
      type: 'single',
      stem:
        '某物体 v-t 图像：0~2 s 内速度由 0 均匀增加到 4 m/s，2~4 s 内保持 4 m/s 不变。则 0~4 s 内的位移为：',
      options: ['8 m', '12 m', '16 m', '20 m'],
      answer: 'B',
      analysis:
        'v-t 图线与时间轴围成面积表示位移。0~2 s 三角形面积 = ½×2×4 = 4 m；2~4 s 矩形面积 = 2×4 = 8 m；总位移 = 12 m。',
      difficulty: 2
    }
  ],

  'displacement-time': [
    {
      id: 'displacement-time-4',
      type: 'short',
      stem: '汽车以 20 m/s 行驶，刹车加速度大小为 5 m/s²。求刹车后 6 s 内的位移。',
      answer: '40 m。',
      analysis:
        '先判断停止时间：t₀ = v₀/a = 20/5 = 4 s。6 s 时汽车早已停止，位移按 4 s 计算：x = v₀²/(2a) = 400/10 = 40 m。不能直接把 t=6 s 代入位移公式。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  'free-fall': [
    {
      id: 'free-fall-4',
      type: 'short',
      stem: '物体自由下落，最后 1 s 内的位移为 25 m，g 取 10 m/s²。求物体下落的总高度。',
      answer: '45 m。',
      analysis:
        '设总时间为 t，则 h = ½gt²，最后 1 s 前下落高度为 ½g(t−1)²。由 ½gt² − ½g(t−1)² = 25，得 10t − 5 = 25，t = 3 s。总高度 h = ½×10×9 = 45 m。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'free-fall-5',
      type: 'single',
      stem: '自由落体运动中，第 1 s 内和第 2 s 内的位移之比是：',
      options: ['1 : 1', '1 : 2', '1 : 3', '1 : 4'],
      answer: 'C',
      analysis:
        '第 1 s 内位移 = ½g×1² = 5 m；前 2 s 位移 = ½g×2² = 20 m，第 2 s 内位移 = 20−5 = 15 m，故 5:15 = 1:3。',
      difficulty: 2
    }
  ],

  'gravity-elastic': [
    {
      id: 'gravity-elastic-4',
      type: 'single',
      stem: '弹簧原长 10 cm，挂 2 N 重物时长度变为 12 cm。挂 4 N 重物时，弹簧长度为（未超过弹性限度）：',
      options: ['12 cm', '13 cm', '14 cm', '16 cm'],
      answer: 'C',
      analysis:
        '由 2 N 对应伸长 2 cm，得 k = 100 N/m。挂 4 N 时伸长 4 cm，长度 = 10+4 = 14 cm。',
      difficulty: 2
    }
  ],

  'hooke-law': [
    {
      id: 'hooke-law-4',
      type: 'short',
      stem: '某弹簧的 F-x 图像为过原点的直线，当 F=2 N 时 x=2 cm，当 F=4 N 时 x=4 cm。求劲度系数，并说明图像斜率的物理意义。',
      answer: 'k = 100 N/m；斜率表示弹簧的劲度系数。',
      analysis:
        'x=2 cm=0.02 m 时 F=2 N，k=F/x=2/0.02=100 N/m。F-x 图像斜率 ΔF/Δx 即劲度系数，斜率越大弹簧越“硬”。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  friction: [
    {
      id: 'friction-4',
      type: 'multiple',
      stem: '关于摩擦力，下列说法正确的是：',
      options: [
        '静摩擦力的大小由平衡条件或牛顿第二定律决定',
        '滑动摩擦力的大小为 f = μN',
        '摩擦力一定阻碍物体的运动',
        '摩擦力的方向与相对运动或相对运动趋势方向相反'
      ],
      answer: 'ABD',
      analysis:
        '静摩擦力大小不能直接用 μN，要由平衡或牛二求；滑动摩擦力 f=μN；摩擦力可以是动力，不一定阻碍运动；方向与“相对”运动或趋势相反。',
      difficulty: 3
    },
    {
      id: 'friction-5',
      type: 'short',
      stem: '质量 5 kg 的物体放在水平面上，动摩擦因数 0.2，用 12 N 的水平拉力拉物体（g 取 10 m/s²）。求物体受到的摩擦力和加速度。',
      answer: '摩擦力 10 N；加速度 0.4 m/s²。',
      analysis:
        'N = mg = 50 N，最大静摩擦力近似等于滑动摩擦力 f = μN = 0.2×50 = 10 N。拉力 12 N > 10 N，物体滑动，摩擦力为 10 N。合力 = 12−10 = 2 N，a = F合/m = 2/5 = 0.4 m/s²。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'force-composition': [
    {
      id: 'force-composition-4',
      type: 'short',
      stem: '三个共点力大小分别为 3 N、4 N、5 N，求它们合力的最大值和最小值。',
      answer: '最大值 12 N，最小值 0。',
      analysis:
        '三个力同向时合力最大，为 3+4+5=12 N。3 N 与 4 N 的合力范围是 1~7 N，可以取 5 N，与第三个力 5 N 等大反向，故合力最小为 0。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'force-experiment': [
    {
      id: 'force-experiment-4',
      type: 'single',
      stem: '探究两个互成角度的力的合成规律时，两次都要把橡皮条拉到同一位置 O 点，其目的是：',
      options: ['减小摩擦', '保证等效替代', '增大合力', '改变力的方向'],
      answer: 'B',
      analysis:
        '两次拉到同一 O 点，说明一个力与两个力产生了相同的效果，体现等效替代思想。',
      difficulty: 2
    }
  ],

  equilibrium: [
    {
      id: 'equilibrium-4',
      type: 'short',
      stem: '物体受三个共点力处于平衡状态，其中两个力大小分别为 6 N 和 8 N，且互相垂直。求第三个力的大小和方向。',
      answer: '第三个力大小为 10 N，方向与这两个力的合力方向相反。',
      analysis:
        '6 N 与 8 N 垂直，合力 = √(6²+8²)=10 N。三力平衡时，第三个力与这两个力的合力等大反向，故为 10 N。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'newton-first': [
    {
      id: 'newton-first-4',
      type: 'single',
      stem: '汽车紧急刹车时，乘客身体会向前倾，这是因为：',
      options: ['乘客受到向前的力', '乘客具有惯性', '汽车对乘客有推力', '重力方向改变'],
      answer: 'B',
      analysis:
        '刹车时汽车减速，乘客由于惯性保持原来的运动状态，所以身体前倾。不是受到向前的力。',
      difficulty: 2
    }
  ],

  'newton-second': [
    {
      id: 'newton-second-4',
      type: 'short',
      stem: '质量 2 kg 的物体放在水平面上，受到 6 N 的水平拉力，摩擦力为 2 N。求物体的加速度和 2 s 末的速度（初速度为零）。',
      answer: 'a = 2 m/s²；v = 4 m/s。',
      analysis:
        '合力 F合 = 6−2 = 4 N，a = F合/m = 4/2 = 2 m/s²。由 v = at = 2×2 = 4 m/s。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'newton-second-5',
      type: 'multiple',
      stem: '关于牛顿第二定律，下列说法正确的是：',
      options: [
        'F合 = ma 中 F合 是物体受到的合外力',
        '加速度方向与合外力方向相同',
        '加速度方向一定与速度方向相同',
        '质量是惯性大小的量度'
      ],
      answer: 'ABD',
      analysis:
        'a 与 F合 同向，但不一定与速度同向；减速时 a 与 v 反向。质量是惯性大小的量度。',
      difficulty: 2
    }
  ],

  'acceleration-experiment': [
    {
      id: 'acceleration-experiment-4',
      type: 'single',
      stem: '探究加速度与力的关系时，若没有平衡摩擦力，则 a-F 图像：',
      options: ['过原点', '在 F 轴上有截距', '在 a 轴上有截距', '是一条曲线'],
      answer: 'B',
      analysis:
        '没有平衡摩擦力时，必须施加一定拉力克服摩擦力后小车才开始加速，所以图线在 F 轴上有截距。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  'newton-third': [
    {
      id: 'newton-third-4',
      type: 'single',
      stem: '马拉车加速前进时，马拉车的力与车拉马的力：',
      options: ['马拉车的力更大', '车拉马的力更大', '两者大小相等', '无法比较'],
      answer: 'C',
      analysis:
        '马拉车的力与车拉马的力是一对作用力与反作用力，总是大小相等、方向相反，作用在不同物体上。车能加速是因为地面对车的摩擦力大于车受到的阻力。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  weightlessness: [
    {
      id: 'weightlessness-4',
      type: 'short',
      stem: '质量 50 kg 的人站在电梯中的体重计上，电梯以 2 m/s² 的加速度减速上升（g 取 10 m/s²）。求体重计示数，并判断超重还是失重。',
      answer: '示数 400 N，处于失重状态。',
      analysis:
        '减速上升时加速度方向向下。由 mg − N = ma，得 N = m(g−a) = 50×8 = 400 N。N < mg，失重。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'weightlessness-5',
      type: 'single',
      stem: '完全失重时，物体对支持面的压力：',
      options: ['等于重力', '大于重力', '等于零', '无法确定'],
      answer: 'C',
      analysis:
        '完全失重时 a=g 且方向向下，支持力 N = m(g−g) = 0，视重为零。',
      difficulty: 2
    }
  ],

  'motion-images': [
    {
      id: 'motion-images-4',
      type: 'single',
      stem: '某物体的 x-t 图像是一条倾斜直线，说明物体做：',
      options: ['匀速直线运动', '匀加速直线运动', '静止', '曲线运动'],
      answer: 'A',
      analysis: 'x-t 图像斜率恒定，速度恒定，故为匀速直线运动。',
      difficulty: 1
    },
    {
      id: 'motion-images-5',
      type: 'multiple',
      stem: '关于 v-t 图像，下列说法正确的是：',
      options: ['斜率表示加速度', '面积表示位移', '交点表示两物体相遇', '纵截距表示初速度'],
      answer: 'ABD',
      analysis: 'v-t 图像交点表示速度相等，不是相遇；x-t 图像交点才表示相遇。',
      difficulty: 2
    },
    {
      id: 'motion-images-6',
      type: 'single',
      stem: 'x-t 图像中两条图线的交点表示：',
      options: ['两物体速度相等', '两物体相遇', '两物体加速度相等', '两物体都静止'],
      answer: 'B',
      analysis: '同一时刻位置相同，即两物体相遇。',
      difficulty: 1
    },
    {
      id: 'motion-images-7',
      type: 'single',
      stem: 'v-t 图像中两条图线的交点表示：',
      options: ['两物体相遇', '两物体速度相等', '两物体加速度相等', '两物体位移相等'],
      answer: 'B',
      analysis: '交点处速度相同；追及问题中这是距离出现极值的临界点。',
      difficulty: 2
    },
    {
      id: 'motion-images-8',
      type: 'judge',
      stem: 'x-t 图像上某点切线的斜率减小，说明物体速度减小。',
      answer: '对',
      analysis: 'x-t 图像切线斜率表示瞬时速度，斜率减小说明速度减小。',
      difficulty: 2
    },
    {
      id: 'motion-images-9',
      type: 'single',
      stem: '若 v-t 图线在时间轴下方，则该段时间内物体的位移：',
      options: ['为正', '为负', '为零', '无法判断'],
      answer: 'B',
      analysis: '时间轴下方的面积取负值，表示位移为负。',
      difficulty: 2
    }
  ],

  pursuit: [
    {
      id: 'pursuit-4',
      type: 'short',
      stem: '后车以 20 m/s 行驶，加速度大小为 2 m/s² 做匀减速；前车以 10 m/s 匀速。初始相距 30 m。求两车最小距离。',
      answer: '5 m。',
      analysis:
        '速度相等时距离最小：20−2t=10，t=5 s。后车位移 x后=20×5−½×2×25=75 m；前车位移 x前=10×5=50 m。距离 = 30+50−75=5 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-5',
      type: 'short',
      stem: '后车以 20 m/s、加速度大小 2 m/s² 匀减速，前车以 10 m/s 匀速，初始相距 20 m。求追上所需时间。',
      answer: '约 2.76 s。',
      analysis:
        '设追上时间为 t，则 20t−t² = 10t+20，即 t²−10t+20=0，解得 t=(10−√20)/2≈2.76 s（第一次追上）。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-6',
      type: 'fill',
      stem: '两物体相向运动，速度分别为 4 m/s 和 6 m/s，初始相距 50 m，经过____ s 相遇。',
      answer: '5',
      analysis: '相向运动时 x1+x2=50，即 (4+6)t=50，t=5 s。',
      difficulty: 2
    },
    {
      id: 'pursuit-7',
      type: 'single',
      stem: '用 v-t 图像处理追及问题时，两条图线之间的面积差表示：',
      options: ['速度差', '加速度差', '两者距离的变化', '位移之和'],
      answer: 'C',
      analysis: '面积表示位移，两图线面积差即两者位移差，也就是距离的变化。',
      difficulty: 2
    },
    {
      id: 'pursuit-8',
      type: 'single',
      stem: '前车突然刹车，后车同向行驶。判断能否追尾的临界条件仍是：',
      options: ['后车速度为零', '两车速度相等', '两车位移相等', '前车停止'],
      answer: 'B',
      analysis: '速度相等时两车距离最小；若此时未追尾，则不会追尾。',
      difficulty: 2
    },
    {
      id: 'pursuit-9',
      type: 'judge',
      stem: '后车追前车时，两车速度相等时距离一定最小。',
      answer: '对',
      analysis: '速度相等前距离减小，之后距离增大，故此时距离最小。',
      difficulty: 2
    }
  ],

  'newton-first': [
    {
      id: 'newton-first-4',
      type: 'single',
      stem: '汽车紧急刹车时，乘客身体会向前倾，这是因为：',
      options: ['乘客受到向前的力', '乘客具有惯性', '汽车对乘客有推力', '重力方向改变'],
      answer: 'B',
      analysis:
        '刹车时汽车减速，乘客由于惯性保持原来的运动状态，所以身体前倾。不是受到向前的力。',
      difficulty: 2
    },
    {
      id: 'newton-first-5',
      type: 'multiple',
      stem: '关于惯性，下列说法正确的是：',
      options: ['惯性大小只与质量有关', '速度越大惯性越大', '惯性不是力', '静止的物体没有惯性'],
      answer: 'AC',
      analysis: '质量是惯性大小的唯一量度；惯性是性质，不是力；静止物体也有惯性。',
      difficulty: 2
    },
    {
      id: 'newton-first-6',
      type: 'single',
      stem: '汽车急转弯时乘客身体向外倾，原因是：',
      options: ['乘客受到离心力', '乘客具有惯性', '汽车对乘客有推力', '重力方向改变'],
      answer: 'B',
      analysis: '乘客由于惯性保持原来的运动方向，身体相对汽车向外倾。',
      difficulty: 2
    },
    {
      id: 'newton-first-7',
      type: 'judge',
      stem: '力是维持物体运动的原因。',
      answer: '错',
      analysis: '力是改变物体运动状态的原因，不是维持运动的原因。',
      difficulty: 1
    }
  ],

  equilibrium: [
    {
      id: 'equilibrium-4',
      type: 'short',
      stem: '物体受三个共点力处于平衡状态，其中两个力大小分别为 6 N 和 8 N，且互相垂直。求第三个力的大小和方向。',
      answer: '第三个力大小为 10 N，方向与这两个力的合力方向相反。',
      analysis:
        '6 N 与 8 N 垂直，合力 = √(6²+8²)=10 N。三力平衡时，第三个力与这两个力的合力等大反向，故为 10 N。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'equilibrium-5',
      type: 'short',
      stem: '物体受三个共点力平衡，其中两个力为 6 N 和 8 N 且互相垂直。求第三个力。',
      answer: '10 N，方向与 6 N 和 8 N 的合力方向相反。',
      analysis: '6 N 与 8 N 的合力为 √(36+64)=10 N，第三个力与之等大反向。',
      difficulty: 3
    },
    {
      id: 'equilibrium-6',
      type: 'single',
      stem: '悬挂物体的两根绳，在保持结点位置不变的情况下增大两绳夹角，绳的拉力：',
      options: ['增大', '减小', '不变', '先减小后增大'],
      answer: 'A',
      analysis: '两绳拉力的合力等于重力，夹角增大时，分力需增大才能维持相同合力。',
      difficulty: 3
    },
    {
      id: 'equilibrium-7',
      type: 'multiple',
      stem: '关于平衡状态，下列说法正确的是：',
      options: ['静止是平衡状态', '匀速直线运动是平衡状态', '平衡时合力为零', '平衡时速度一定为零'],
      answer: 'ABC',
      analysis: '平衡状态包括静止和匀速直线运动，速度不一定为零。',
      difficulty: 2
    }
  ],

  'velocity-time': [
    {
      id: 'velocity-time-4',
      type: 'single',
      stem:
        '某物体 v-t 图像：0~2 s 内速度由 0 均匀增加到 4 m/s，2~4 s 内保持 4 m/s 不变。则 0~4 s 内的位移为：',
      options: ['8 m', '12 m', '16 m', '20 m'],
      answer: 'B',
      analysis:
        '0~2 s 三角形面积 = ½×2×4 = 4 m；2~4 s 矩形面积 = 2×4 = 8 m；总位移 = 12 m。',
      difficulty: 2
    },
    {
      id: 'velocity-time-5',
      type: 'fill',
      stem: '某物体 v-t 图像为过原点的直线，2 s 时速度为 6 m/s，则加速度为____ m/s²。',
      answer: '3',
      analysis: 'a = Δv/Δt = 6/2 = 3 m/s²。',
      difficulty: 1
    },
    {
      id: 'velocity-time-6',
      type: 'short',
      stem: '物体 v-t 图像：0~2 s 速度由 0 增至 4 m/s，2~4 s 保持 4 m/s。求 0~4 s 的位移。',
      answer: '12 m。',
      analysis: '面积法：0~2 s 三角形面积 ½×2×4=4 m；2~4 s 矩形面积 2×4=8 m；总位移 12 m。',
      difficulty: 2
    }
  ],

  'displacement-time': [
    {
      id: 'displacement-time-4',
      type: 'short',
      stem: '汽车以 20 m/s 行驶，刹车加速度大小为 5 m/s²。求刹车后 6 s 内的位移。',
      answer: '40 m。',
      analysis:
        '停止时间 t₀ = 20/5 = 4 s。6 s 时汽车早已停止，位移按 4 s 计算：x = v₀²/(2a) = 400/10 = 40 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'displacement-time-5',
      type: 'short',
      stem: '汽车以 15 m/s 行驶，刹车加速度大小为 5 m/s²。求刹车后 4 s 内的位移。',
      answer: '22.5 m。',
      analysis: '停止时间 t₀=15/5=3 s，4 s 时已停止。位移 x=v₀²/(2a)=225/10=22.5 m。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'displacement-time-6',
      type: 'fill',
      stem: '物体从静止开始做匀加速直线运动，加速度 2 m/s²，位移 9 m 时速度为____ m/s。',
      answer: '6',
      analysis: '由 v²=2ax=2×2×9=36，得 v=6 m/s。',
      difficulty: 2
    }
  ],

  'newton-second': [
    {
      id: 'newton-second-4',
      type: 'short',
      stem: '质量 2 kg 的物体放在水平面上，受到 6 N 的水平拉力，摩擦力为 2 N。求物体的加速度和 2 s 末的速度（初速度为零）。',
      answer: 'a = 2 m/s²；v = 4 m/s。',
      analysis:
        '合力 F合 = 6−2 = 4 N，a = F合/m = 4/2 = 2 m/s²。由 v = at = 2×2 = 4 m/s。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'newton-second-5',
      type: 'multiple',
      stem: '关于牛顿第二定律，下列说法正确的是：',
      options: [
        'F合 = ma 中 F合 是物体受到的合外力',
        '加速度方向与合外力方向相同',
        '加速度方向一定与速度方向相同',
        '质量是惯性大小的量度'
      ],
      answer: 'ABD',
      analysis:
        'a 与 F合 同向，但不一定与速度同向；减速时 a 与 v 反向。质量是惯性大小的量度。',
      difficulty: 2
    },
    {
      id: 'newton-second-6',
      type: 'short',
      stem: '光滑水平面上，质量 2 kg 和 3 kg 的两物体用轻绳连接，用 10 N 的水平力拉 2 kg 物体。求加速度和绳的拉力。',
      answer: 'a=2 m/s²，绳的拉力 6 N。',
      analysis: '整体法：a=F/(m₁+m₂)=10/5=2 m/s²。隔离 3 kg 物体：T=m₂a=3×2=6 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-7',
      type: 'single',
      stem: '物体所受合外力突然变为零时，物体的加速度：',
      options: ['立即变为零', '保持不变', '逐渐减小', '方向改变'],
      answer: 'A',
      analysis: '由 F合=ma，合外力为零时加速度立即为零（瞬时性）。',
      difficulty: 2
    }
  ],

  'paper-tape': [
    {
      id: 'paper-tape-4',
      type: 'short',
      stem:
        '纸带上相邻计数点间距依次为 2.0 cm、3.0 cm、4.0 cm、5.0 cm，相邻计数点时间间隔 T=0.1 s。求加速度大小和打第 2 个计数点时的速度。',
      answer: 'a = 1.0 m/s²；v₂ = 0.35 m/s。',
      analysis:
        '由 Δx = aT²，Δx = 1.0 cm = 0.01 m，a = 0.01/0.01 = 1.0 m/s²。v₂ = (3.0+4.0)cm/(2×0.1s) = 0.35 m/s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'paper-tape-5',
      type: 'short',
      stem: '纸带相邻计数点间距为 1.2 cm、2.0 cm、2.8 cm、3.6 cm，T=0.1 s。求加速度和打第 2 个计数点时的速度。',
      answer: 'a=0.8 m/s²；v₂=0.24 m/s。',
      analysis: 'Δx=0.8 cm=0.008 m，a=Δx/T²=0.008/0.01=0.8 m/s²。v₂=(2.0+2.8)cm/(2×0.1s)=0.24 m/s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'paper-tape-6',
      type: 'fill',
      stem: '纸带上某点瞬时速度等于相邻两点间的____速度。',
      answer: '平均',
      analysis: '匀变速直线运动中，某段时间中间时刻的瞬时速度等于该段时间的平均速度。',
      difficulty: 1
    }
  ],

  weightlessness: [
    {
      id: 'weightlessness-4',
      type: 'short',
      stem: '质量 50 kg 的人站在电梯中的体重计上，电梯以 2 m/s² 的加速度减速上升（g 取 10 m/s²）。求体重计示数，并判断超重还是失重。',
      answer: '示数 400 N，处于失重状态。',
      analysis:
        '减速上升时加速度方向向下。由 mg − N = ma，得 N = m(g−a) = 50×8 = 400 N。N < mg，失重。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'weightlessness-5',
      type: 'single',
      stem: '完全失重时，物体对支持面的压力：',
      options: ['等于重力', '大于重力', '等于零', '无法确定'],
      answer: 'C',
      analysis: '完全失重时 a=g 且方向向下，N = m(g−g) = 0，视重为零。',
      difficulty: 2
    },
    {
      id: 'weightlessness-6',
      type: 'single',
      stem: '电梯钢索突然断裂，电梯中的人处于：',
      options: ['超重', '失重', '完全失重', '平衡'],
      answer: 'C',
      analysis: '钢索断裂后人和电梯都以 g 向下加速，处于完全失重。',
      difficulty: 2
    },
    {
      id: 'weightlessness-7',
      type: 'judge',
      stem: '完全失重时，物体所受的重力消失了。',
      answer: '错',
      analysis: '重力仍然存在，只是视重为零；重力大小为 mg。',
      difficulty: 1
    }
  ],

  friction: [
    {
      id: 'friction-4',
      type: 'multiple',
      stem: '关于摩擦力，下列说法正确的是：',
      options: [
        '静摩擦力的大小由平衡条件或牛顿第二定律决定',
        '滑动摩擦力的大小为 f = μN',
        '摩擦力一定阻碍物体的运动',
        '摩擦力的方向与相对运动或相对运动趋势方向相反'
      ],
      answer: 'ABD',
      analysis:
        '静摩擦力大小不能直接用 μN；滑动摩擦力 f=μN；摩擦力可以是动力；方向与“相对”运动或趋势相反。',
      difficulty: 3
    },
    {
      id: 'friction-5',
      type: 'short',
      stem: '质量 5 kg 的物体放在水平面上，动摩擦因数 0.2，用 12 N 的水平拉力拉物体（g 取 10 m/s²）。求物体受到的摩擦力和加速度。',
      answer: '摩擦力 10 N；加速度 0.4 m/s²。',
      analysis:
        'N = mg = 50 N，滑动摩擦力 f = μN = 10 N。拉力 12 N > 10 N，物体滑动，摩擦力 10 N。合力 2 N，a = 2/5 = 0.4 m/s²。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'friction-6',
      type: 'short',
      stem: '水平传送带以 2 m/s 匀速运动，将初速度为零的物体轻放上去，动摩擦因数 0.2，g 取 10 m/s²。求物体加速到与传送带同速所需时间。',
      answer: '1 s。',
      analysis: '滑动摩擦力 f=μmg，a=μg=2 m/s²。由 v=at，t=2/2=1 s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'friction-7',
      type: 'fill',
      stem: '最大静摩擦力为 8 N，用 5 N 的水平力推静止物体，物体受到的摩擦力为____ N。',
      answer: '5',
      analysis: '5 N 小于最大静摩擦力，物体静止，静摩擦力等于推力 5 N。',
      difficulty: 2
    }
  ]
}
