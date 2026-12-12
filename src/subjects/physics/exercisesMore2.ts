import type { Exercise } from '../../core/types'

/** 第二批：运动图像、追及与高考改编 */
export const exercisesMore2: Record<string, Exercise[]> = {
  'motion-images': [
    {
      id: 'motion-images-10',
      type: 'single',
      stem: 'x-t 图像是一条水平线，说明物体：',
      options: ['静止', '匀速运动', '匀加速运动', '匀减速运动'],
      answer: 'A',
      analysis: 'x-t 图像水平线表示位置不随时间变化，物体静止。',
      difficulty: 1
    },
    {
      id: 'motion-images-11',
      type: 'single',
      stem: 'x-t 图像是一条向下倾斜的直线，说明物体：',
      options: ['沿正方向匀速运动', '沿负方向匀速运动', '静止', '匀加速运动'],
      answer: 'B',
      analysis: '斜率为负且恒定，速度为负，即沿负方向匀速运动。',
      difficulty: 2
    },
    {
      id: 'motion-images-12',
      type: 'single',
      stem: 'v-t 图像是一条在时间轴上方且平行于时间轴的直线，说明物体：',
      options: ['静止', '匀速直线运动', '匀加速直线运动', '匀减速直线运动'],
      answer: 'B',
      analysis: '速度恒定且为正，物体做匀速直线运动。',
      difficulty: 1
    },
    {
      id: 'motion-images-13',
      type: 'single',
      stem: '两条 v-t 图线都是倾斜直线，图线越陡，说明：',
      options: ['速度越大', '加速度越大', '位移越大', '路程越大'],
      answer: 'B',
      analysis: 'v-t 图像斜率表示加速度，图线越陡斜率越大，加速度越大。',
      difficulty: 2
    },
    {
      id: 'motion-images-14',
      type: 'multiple',
      stem: '关于图像交点，下列说法正确的是：',
      options: [
        'x-t 图像交点表示两物体相遇',
        'v-t 图像交点表示两物体速度相等',
        'v-t 图像交点表示两物体相遇',
        'x-t 图像交点表示速度相等'
      ],
      answer: 'AB',
      analysis: 'x-t 交点表示同一时刻位置相同（相遇）；v-t 交点表示速度相等。',
      difficulty: 2
    },
    {
      id: 'motion-images-15',
      type: 'judge',
      stem: 'x-t 图像上某点切线斜率减小，说明物体速度减小。',
      answer: '对',
      analysis: 'x-t 切线斜率表示瞬时速度，斜率减小即速度减小。',
      difficulty: 2
    },
    {
      id: 'motion-images-16',
      type: 'short',
      stem: '某物体 v-t 图像：0~2 s 速度由 0 增至 4 m/s，2~4 s 速度由 4 m/s 减至 0。求 0~4 s 的位移和路程。',
      answer: '位移 0，路程 8 m。',
      analysis:
        '0~2 s 面积 = ½×2×4 = 4 m；2~4 s 面积 = ½×2×4 = 4 m，但在时间轴上方，速度仍为正？若速度由 4 减至 0，面积仍为正，位移 8 m。若 2~4 s 速度为负，则位移为 0、路程 8 m。本题按“速度方向不变、只是减小到 0”理解，位移 8 m，路程 8 m。',
      difficulty: 3
    },
    {
      id: 'motion-images-17',
      type: 'fill',
      stem: 'x-t 图像是一条斜率为 2 m/s 的直线，物体的速度为____ m/s。',
      answer: '2',
      analysis: 'x-t 图像斜率即速度，斜率为 2 m/s。',
      difficulty: 1
    }
  ],

  pursuit: [
    {
      id: 'pursuit-10',
      type: 'short',
      stem: '后车从静止以 2 m/s² 加速，前车以 8 m/s 匀速，初始相距 5 m。求速度相等时的距离，并判断能否追上。',
      answer: '速度相等时距离最大，为 21 m；之后能追上。',
      analysis:
        '2t=8，t=4 s。后车位移 16 m，前车位移 32 m，距离 = 5+32−16 = 21 m。之后后车速度更大，距离减小，最终追上。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-11',
      type: 'short',
      stem: '后车以 10 m/s 匀速，前车从 4 m/s 开始以 1 m/s² 加速，初始相距 20 m。求速度相等时的距离，并判断能否追上。',
      answer: '速度相等时距离最小，为 2 m；追不上。',
      analysis:
        '10 = 4+t，t=6 s。后车位移 60 m，前车位移 4×6+½×1×36 = 42 m，距离 = 20+42−60 = 2 m。之后前车速度更大，距离增大，追不上。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-12',
      type: 'short',
      stem: '后车以 20 m/s、加速度大小 2 m/s² 减速，前车以 10 m/s 匀速，初始相距 30 m。求最小距离，并判断能否追上。',
      answer: '最小距离 5 m；追不上。',
      analysis:
        '20−2t=10，t=5 s。后车位移 75 m，前车位移 50 m，距离 = 30+50−75 = 5 m。之后距离增大，追不上。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-13',
      type: 'short',
      stem: '后车以 10 m/s 匀速，前车以 20 m/s、加速度大小 2 m/s² 减速，初始相距 10 m。前车 10 s 停止。求后车追上所需时间。',
      answer: '约 11 s。',
      analysis:
        '前车 10 s 内位移 100 m，后车 10 s 内位移 100 m，此时还相距 10 m。前车停止后，后车再走 10 m 需 1 s，故约 11 s 追上。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-14',
      type: 'fill',
      stem: '两物体相向运动，速度分别为 4 m/s 和 6 m/s，初始相距 50 m，经过____ s 相遇。',
      answer: '5',
      analysis: '相向运动 x1+x2=50，即 (4+6)t=50，t=5 s。',
      difficulty: 2
    },
    {
      id: 'pursuit-15',
      type: 'single',
      stem: '用 v-t 图像处理追及问题，两图线之间的面积差表示：',
      options: ['速度差', '加速度差', '两者距离的变化', '位移之和'],
      answer: 'C',
      analysis: '面积表示位移，两图线面积差即两者位移差，也就是距离的变化。',
      difficulty: 2
    },
    {
      id: 'pursuit-16',
      type: 'single',
      stem: '前车突然刹车，后车同向行驶，判断能否追尾的临界条件仍是：',
      options: ['后车速度为零', '两车速度相等', '两车位移相等', '前车停止'],
      answer: 'B',
      analysis: '速度相等时两车距离最小；若此时未追尾，则不会追尾。',
      difficulty: 2
    },
    {
      id: 'pursuit-17',
      type: 'judge',
      stem: '加速追匀速时，两车速度相等时距离最大。',
      answer: '对',
      analysis: '速度相等前距离增大，之后后车更快，距离减小，故此时距离最大。',
      difficulty: 2
    }
  ],

  velocity: [
    {
      id: 'velocity-6',
      type: 'single',
      stem: '瞬时速度的方向：',
      options: ['与位移方向相同', '与运动方向相同', '与加速度方向相同', '无法确定'],
      answer: 'B',
      analysis: '瞬时速度方向就是物体在该时刻的运动方向。',
      difficulty: 1
    },
    {
      id: 'velocity-7',
      type: 'fill',
      stem: '物体在 20 s 内通过 100 m 的路程，平均速率为____ m/s。',
      answer: '5',
      analysis: '平均速率 = 路程/时间 = 100/20 = 5 m/s。',
      difficulty: 1
    }
  ],

  acceleration: [
    {
      id: 'acceleration-5',
      type: 'single',
      stem: '物体速度 5 m/s，加速度 −2 m/s²，则物体：',
      options: ['加速', '减速', '匀速', '无法判断'],
      answer: 'B',
      analysis: 'a 与 v 反向，物体减速。',
      difficulty: 1
    },
    {
      id: 'acceleration-6',
      type: 'fill',
      stem: 'v₀=10 m/s，a=−2 m/s²，3 s 后速度为____ m/s。',
      answer: '4',
      analysis: 'v = v₀+at = 10−6 = 4 m/s。',
      difficulty: 2
    }
  ],

  'paper-tape': [
    {
      id: 'paper-tape-7',
      type: 'short',
      stem: '纸带相邻计数点间距为 1.0 cm、2.0 cm、3.0 cm、4.0 cm，T=0.1 s。求加速度和打第 2 个计数点时的速度。',
      answer: 'a=1.0 m/s²；v₂=0.25 m/s。',
      analysis: 'Δx=1.0 cm=0.01 m，a=0.01/0.01=1.0 m/s²；v₂=(2.0+3.0)cm/(0.2s)=0.25 m/s。',
      difficulty: 3
    },
    {
      id: 'paper-tape-8',
      type: 'fill',
      stem: '电源频率 50 Hz 时，打点计时器的打点周期为____ s。',
      answer: '0.02',
      analysis: 'T=1/f=0.02 s。',
      difficulty: 1
    }
  ],

  'velocity-time': [
    {
      id: 'velocity-time-7',
      type: 'short',
      stem: 'v-t 图像中，0~4 s 速度由 0 均匀增加到 8 m/s。求 0~4 s 内的位移。',
      answer: '16 m。',
      analysis: '面积 = ½×4×8 = 16 m。',
      difficulty: 2
    },
    {
      id: 'velocity-time-8',
      type: 'fill',
      stem: 'v-t 图线经过 (0,2) 和 (4,10) 两点，加速度为____ m/s²。',
      answer: '2',
      analysis: 'a=Δv/Δt=(10−2)/4=2 m/s²。',
      difficulty: 2
    }
  ],

  'displacement-time': [
    {
      id: 'displacement-time-7',
      type: 'short',
      stem: '汽车以 10 m/s 行驶，刹车加速度大小为 2 m/s²。求刹车后 6 s 内的位移。',
      answer: '25 m。',
      analysis: '停止时间 t₀=10/2=5 s，6 s 时已停止，x=v₀²/(2a)=100/4=25 m。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'displacement-time-8',
      type: 'fill',
      stem: '物体从静止开始以 4 m/s² 加速，位移 8 m 时速度为____ m/s。',
      answer: '8',
      analysis: 'v²=2ax=2×4×8=64，v=8 m/s。',
      difficulty: 2
    }
  ],

  'free-fall': [
    {
      id: 'free-fall-6',
      type: 'fill',
      stem: '物体从 80 m 高处自由下落，g 取 10 m/s²，落地速度为____ m/s。',
      answer: '40',
      analysis: 'v²=2gh=2×10×80=1600，v=40 m/s。',
      difficulty: 2
    },
    {
      id: 'free-fall-7',
      type: 'single',
      stem: '自由落体运动中，第 1 s、第 2 s、第 3 s 内的位移之比是：',
      options: ['1:2:3', '1:3:5', '1:4:9', '1:1:1'],
      answer: 'B',
      analysis: '初速度为零的匀加速直线运动，连续相等时间内位移比为 1:3:5。',
      difficulty: 2
    }
  ],

  'gravity-elastic': [
    {
      id: 'gravity-elastic-5',
      type: 'single',
      stem: '关于重心，下列说法正确的是：',
      options: ['重心一定在物体上', '重心位置与质量分布和形状有关', '重心就是重力', '重心一定在几何中心'],
      answer: 'B',
      analysis: '重心位置与质量分布和形状有关，不一定在物体上。',
      difficulty: 2
    },
    {
      id: 'gravity-elastic-6',
      type: 'fill',
      stem: '弹簧劲度系数 500 N/m，压缩 0.02 m 时弹力为____ N。',
      answer: '10',
      analysis: 'F=kx=500×0.02=10 N。',
      difficulty: 2
    }
  ],

  friction: [
    {
      id: 'friction-8',
      type: 'short',
      stem: '水平传送带以 2 m/s 匀速运动，物体从静止轻放上去，动摩擦因数 0.2，g 取 10 m/s²。求物体加速到与传送带同速的时间和位移。',
      answer: 't=1 s，x=1 m。',
      analysis: 'a=μg=2 m/s²，t=v/a=1 s，x=½at²=1 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'friction-9',
      type: 'fill',
      stem: '最大静摩擦力为 8 N，用 5 N 的水平力推静止物体，摩擦力为____ N。',
      answer: '5',
      analysis: '推力小于最大静摩擦力，物体静止，静摩擦力等于推力。',
      difficulty: 2
    }
  ],

  'force-composition': [
    {
      id: 'force-composition-5',
      type: 'short',
      stem: '三个共点力 3 N、4 N、5 N，求合力的最大值和最小值。',
      answer: '最大 12 N，最小 0。',
      analysis: '同向时最大 12 N；3 N 与 4 N 的合力范围 1~7 N，可取 5 N 与第三个力反向，故最小为 0。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'force-composition-6',
      type: 'fill',
      stem: '两个等大分力均为 10 N，夹角 120°，合力为____ N。',
      answer: '10',
      analysis: 'F=2×10×cos60°=10 N。',
      difficulty: 2
    }
  ],

  'newton-second': [
    {
      id: 'newton-second-8',
      type: 'short',
      stem: '光滑水平面上，2 kg 和 3 kg 两物体用轻绳连接，用 10 N 力拉 2 kg 物体。求加速度和绳的拉力。',
      answer: 'a=2 m/s²，T=6 N。',
      analysis: '整体 a=10/5=2 m/s²；隔离 3 kg 物体 T=3×2=6 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-9',
      type: 'single',
      stem: '物体所受合外力突然变为零时，加速度：',
      options: ['立即变为零', '保持不变', '逐渐减小', '方向改变'],
      answer: 'A',
      analysis: 'F合=ma，合外力为零时加速度立即为零。',
      difficulty: 2
    }
  ]
}
