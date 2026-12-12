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
  ]
}
