import type { Exercise } from '../../core/types'

/** 第三批：图像/追及综合、实验、牛顿定律（含高考与模拟改编） */
export const exercisesMore3: Record<string, Exercise[]> = {
  'motion-images': [
    {
      id: 'motion-images-18',
      type: 'single',
      stem: '下列图像中，一定表示物体做匀速直线运动的是：',
      options: ['x-t 图像是倾斜直线', 'v-t 图像是倾斜直线', 'x-t 图像是曲线', 'a-t 图像是倾斜直线'],
      answer: 'A',
      analysis: 'x-t 图像斜率恒定，速度恒定，表示匀速直线运动；v-t 倾斜直线表示匀变速。',
      difficulty: 2
    },
    {
      id: 'motion-images-19',
      type: 'short',
      stem: '某物体 v-t 图像：0~2 s 速度由 0 增至 6 m/s，2~4 s 保持 6 m/s，4~6 s 由 6 m/s 减至 0。求 0~6 s 内的位移和平均速度。',
      answer: '位移 24 m，平均速度 4 m/s。',
      analysis: '面积法：½×2×6=6 m；2×6=12 m；½×2×6=6 m；总位移 24 m。平均速度 = 24/6 = 4 m/s。',
      difficulty: 3
    },
    {
      id: 'motion-images-20',
      type: 'single',
      stem: 'x-t 图像中两条图线的交点表示两物体：',
      options: ['速度相等', '相遇', '加速度相等', '都静止'],
      answer: 'B',
      analysis: '同一时刻位置相同，即相遇。',
      difficulty: 1
    },
    {
      id: 'motion-images-21',
      type: 'short',
      stem: '某物体 v-t 图像：0~2 s 速度为 +4 m/s 保持不变，2~4 s 速度为 −4 m/s 保持不变。求 0~4 s 的位移和路程。',
      answer: '位移 0，路程 16 m。',
      analysis: '0~2 s 位移 +8 m，2~4 s 位移 −8 m，总位移 0；路程为两段大小之和 8+8=16 m。',
      difficulty: 3
    },
    {
      id: 'motion-images-22',
      type: 'fill',
      stem: 'a-t 图像与时间轴围成的面积表示____。',
      answer: '速度变化量',
      analysis: 'Δv = a·Δt，面积即速度变化量。',
      difficulty: 1
    },
    {
      id: 'motion-images-23',
      type: 'single',
      stem: '由 x-t 图像的斜率可以直接求出：',
      options: ['速度', '加速度', '位移', '路程'],
      answer: 'A',
      analysis: 'x-t 斜率 = Δx/Δt = 速度。',
      difficulty: 1
    },
    {
      id: 'motion-images-24',
      type: 'multiple',
      stem: '关于 v-t 图像，下列说法正确的是：',
      options: ['斜率表示加速度', '面积表示位移', '纵截距表示初速度', '交点表示相遇'],
      answer: 'ABC',
      analysis: 'v-t 交点表示速度相等，不是相遇。',
      difficulty: 2
    },
    {
      id: 'motion-images-25',
      type: 'short',
      stem: '某物体 v-t 图像：0~2 s 速度由 2 m/s 增至 6 m/s，2~4 s 保持 6 m/s，4~6 s 由 6 m/s 减至 2 m/s。求 0~6 s 的位移和平均速度。',
      answer: '位移 28 m，平均速度约 4.67 m/s。',
      analysis: '面积：½×(2+6)×2=8；2×6=12；½×(6+2)×2=8；总 28 m。平均速度 28/6≈4.67 m/s。',
      difficulty: 3
    },
    {
      id: 'motion-images-26',
      type: 'single',
      stem: '甲、乙两物体同时由静止开始做匀加速直线运动，v-t 图像中甲图线比乙图线陡。则经过相同时间：',
      options: ['甲的速度大、位移大', '乙的速度大、位移大', '两者速度相同', '两者位移相同'],
      answer: 'A',
      analysis: 'v-t 图线越陡加速度越大。相同时间内甲的速度 v=at 更大；位移 x=½at² 也更大。',
      source: '教材习题改编',
      difficulty: 2
    }
  ],

  pursuit: [
    {
      id: 'pursuit-18',
      type: 'short',
      stem: '后车从静止以 2 m/s² 加速，前车以 6 m/s 匀速，初始相距 4 m。求速度相等时的距离，并判断能否追上。',
      answer: '最大距离 13 m；能追上，追上时间约 6.61 s。',
      analysis: '2t=6，t=3 s。后车 9 m，前车 18 m，距离 = 4+18−9=13 m。之后距离减小，解 t²−6t−4=0 得 t≈6.61 s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-19',
      type: 'short',
      stem: '后车以 12 m/s 匀速，前车从 4 m/s 开始以 1 m/s² 加速，初始相距 40 m。求速度相等时的距离，并判断能否追上。',
      answer: '最小距离 8 m；追不上。',
      analysis: '12=4+t，t=8 s。后车 96 m，前车 4×8+½×64=64 m，距离 = 40+64−96=8 m。之后前车更快，追不上。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-20',
      type: 'short',
      stem: '后车以 16 m/s、加速度大小 2 m/s² 减速，前车以 8 m/s 匀速，初始相距 20 m。求最小距离，并判断能否追上。',
      answer: '最小距离 4 m；追不上。',
      analysis: '16−2t=8，t=4 s。后车 48 m，前车 32 m，距离 = 20+32−48=4 m。之后距离增大，追不上。',
      source: '高考模拟改编',
      difficulty: 3
    },
    {
      id: 'pursuit-21',
      type: 'short',
      stem: '后车以 8 m/s 匀速，前车以 16 m/s、加速度大小 2 m/s² 减速，初始相距 12 m。前车 8 s 停止。求追上时间。',
      answer: '约 9.5 s。',
      analysis: '前车 8 s 内位移 64 m，后车 8 s 内 64 m，仍相距 12 m；前车停止后后车再走 12 m 需 1.5 s，故 9.5 s。',
      source: '高考模拟改编',
      difficulty: 3
    },
    {
      id: 'pursuit-22',
      type: 'short',
      stem: '前车以 10 m/s 行驶，刹车加速度大小 2 m/s²；后车以 15 m/s 匀速，初始相距 10 m。求后车追上时间。',
      answer: '约 1.53 s。',
      analysis: '前车位移 10t−t²，后车 15t。追上时 15t=10+10t−t²，得 t²+5t−10=0，t≈1.53 s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-23',
      type: 'short',
      stem: '两车同向匀速行驶，后车 20 m/s，前车 12 m/s，初始相距 16 m。求追上时间。',
      answer: '2 s。',
      analysis: '相对速度 8 m/s，t=16/8=2 s。',
      difficulty: 2
    },
    {
      id: 'pursuit-24',
      type: 'short',
      stem: 'A、B 两物体相向运动，A 以 6 m/s 匀速，B 从 4 m/s 开始以 1 m/s² 加速，初始相距 50 m。求相遇时间。',
      answer: '约 4.14 s。',
      analysis: '6t + 4t + ½t² = 50，即 t²+20t−100=0，t≈4.14 s。',
      source: '高考模拟改编',
      difficulty: 3
    },
    {
      id: 'pursuit-25',
      type: 'single',
      stem: 'v-t 图像中，两图线之间的面积差表示：',
      options: ['速度差', '加速度差', '两者距离的变化', '位移之和'],
      answer: 'C',
      analysis: '面积表示位移，面积差即位移差，也就是距离变化。',
      difficulty: 2
    },
    {
      id: 'pursuit-26',
      type: 'multiple',
      stem: '关于追及问题，下列说法正确的是：',
      options: [
        '速度相等是距离出现极值的临界条件',
        '加速追匀速时，速度相等时距离最大',
        '减速追匀速时，速度相等时距离最小',
        '只要位移相等就一定追上'
      ],
      answer: 'ABC',
      analysis: '还要考虑初始距离和是否已经追上；位移相等不一定追上。',
      difficulty: 2
    },
    {
      id: 'pursuit-27',
      type: 'single',
      stem: '甲车以 20 m/s 向东行驶，乙车以 20 m/s 向西行驶。以甲车为参考系，乙车速度大小为：',
      options: ['0', '20 m/s', '40 m/s', '10 m/s'],
      answer: 'C',
      analysis: '相对速度 = 20−(−20)=40 m/s。',
      difficulty: 2
    },
    {
      id: 'pursuit-28',
      type: 'short',
      stem: '自行车以 6 m/s 匀速经过路口，此时汽车从静止开始以 3 m/s² 同向加速。求汽车追上自行车所需时间。',
      answer: '4 s。',
      analysis: '追上时位移相等：½×3×t² = 6t，即 1.5t²=6t，解得 t=4 s（t=0 为出发点，舍去）。',
      source: '教材习题改编',
      difficulty: 2
    }
  ],

  'paper-tape': [
    {
      id: 'paper-tape-9',
      type: 'short',
      stem: '纸带相邻计数点间距为 1.5 cm、2.5 cm、3.5 cm、4.5 cm，T=0.1 s。求加速度和打第 2 个计数点时的速度。',
      answer: 'a=1.0 m/s²；v₂=0.30 m/s。',
      analysis: 'Δx=1.0 cm=0.01 m，a=0.01/0.01=1.0 m/s²；v₂=(2.5+3.5)cm/(0.2s)=0.30 m/s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'paper-tape-10',
      type: 'single',
      stem: '使用打点计时器时，正确的操作顺序是：',
      options: ['先释放小车，再接通电源', '先接通电源，再释放小车', '同时进行', '无所谓'],
      answer: 'B',
      analysis: '先接通电源，待打点稳定后再释放小车。',
      difficulty: 1
    }
  ],

  'hooke-law': [
    {
      id: 'hooke-law-5',
      type: 'short',
      stem: '某弹簧 F-x 数据：F=1 N 时 x=2 cm，F=2 N 时 x=4 cm，F=3 N 时 x=6 cm。求劲度系数；挂 4 N 时形变量为多少？',
      answer: 'k=50 N/m；x=8 cm。',
      analysis: 'k=F/x=1/0.02=50 N/m；F=4 N 时 x=F/k=0.08 m=8 cm。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'hooke-law-6',
      type: 'single',
      stem: 'F-x 图像没有过原点，最可能的原因是：',
      options: ['弹簧超过弹性限度', '原长测量有误差或弹簧自重影响', '劲度系数太大', '拉力方向改变'],
      answer: 'B',
      analysis: '原长测量误差或弹簧自重会使图线不过原点。',
      difficulty: 2
    },
    {
      id: 'hooke-law-7',
      type: 'fill',
      stem: '弹簧原长 10 cm，挂 2 N 重物后长 12 cm，该弹簧的劲度系数为____ N/m。',
      answer: '100',
      analysis: '形变量 x=12−10=2 cm=0.02 m，k=F/x=2/0.02=100 N/m。',
      source: '教材习题改编',
      difficulty: 2
    }
  ],

  'force-experiment': [
    {
      id: 'force-experiment-5',
      type: 'multiple',
      stem: '探究两个互成角度的力的合成规律时，正确的操作有：',
      options: [
        '两次把橡皮条拉到同一 O 点',
        '弹簧测力计与木板平行',
        '两个分力夹角越大越好',
        '记录力的大小和方向'
      ],
      answer: 'ABD',
      analysis: '夹角不宜过大或过小；其余操作正确。',
      difficulty: 2
    }
  ],

  'acceleration-experiment': [
    {
      id: 'acceleration-experiment-5',
      type: 'short',
      stem: '探究 a 与 F 关系时，a-F 图像在 F 轴上有截距。说明什么？应如何改进？',
      answer: '说明没有平衡摩擦力；应垫高木板一端，使小车不挂砂桶时能匀速下滑。',
      analysis: '未平衡摩擦力时，必须先施加一定拉力克服摩擦，小车才开始加速，故图线在 F 轴有截距。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'acceleration-experiment-6',
      type: 'single',
      stem: '实验中要求砂桶和砂的总质量远小于小车质量，目的是：',
      options: ['减小摩擦', '使绳的拉力近似等于砂桶重力', '增大加速度', '便于测量'],
      answer: 'B',
      analysis: '只有砂桶质量远小于小车质量时，绳的拉力才近似等于砂桶重力。',
      difficulty: 2
    },
    {
      id: 'acceleration-experiment-7',
      type: 'single',
      stem: '保持拉力不变，a 与 1/m 的图像应为：',
      options: ['过原点的直线', '不过原点的直线', '曲线', '水平线'],
      answer: 'A',
      analysis: 'a=F/m，F 不变时 a 与 1/m 成正比，图像为过原点直线。',
      difficulty: 2
    }
  ],

  'newton-second': [
    {
      id: 'newton-second-10',
      type: 'short',
      stem: '光滑水平面上，质量 2 kg 和 3 kg 的两物体用轻绳连接，用 15 N 的水平力拉 2 kg 物体。求加速度和绳的拉力。',
      answer: 'a=3 m/s²，T=9 N。',
      analysis: '整体 a=15/(2+3)=3 m/s²；隔离 3 kg 物体 T=3×3=9 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-11',
      type: 'short',
      stem: '质量 1 kg 的物体放在水平面上，受到 5 N 的水平拉力，摩擦力为 1 N。求物体的加速度和 2 s 末的速度（初速度为零）。',
      answer: 'a=4 m/s²；v=8 m/s。',
      analysis: '合力 F合=5−1=4 N，a=F合/m=4/1=4 m/s²；由 v=at=4×2=8 m/s。',
      source: '教材习题改编',
      difficulty: 2
    }
  ],

  weightlessness: [
    {
      id: 'weightlessness-8',
      type: 'short',
      stem: '质量 50 kg 的人站在电梯中的体重计上，g 取 10 m/s²。电梯先以 2 m/s² 向上加速 2 s，再匀速 4 s，最后以 2 m/s² 向下加速 2 s。分别求三阶段的体重计示数。',
      answer: '600 N、500 N、400 N。',
      analysis: '向上加速：N=m(g+a)=50×12=600 N；匀速：N=mg=500 N；向下加速：N=m(g−a)=50×8=400 N。',
      source: '高考模拟改编',
      difficulty: 3
    },
    {
      id: 'weightlessness-9',
      type: 'single',
      stem: '完全失重时，物体对支持面的压力：',
      options: ['等于重力', '大于重力', '等于零', '无法确定'],
      answer: 'C',
      analysis: 'a=g 向下，N=m(g−g)=0。',
      difficulty: 1
    },
    {
      id: 'weightlessness-10',
      type: 'single',
      stem: '人站在体重计上迅速下蹲，体重计的示数变化是：',
      options: ['一直增大', '一直减小', '先减小后增大，最后恢复原示数', '先增大后减小'],
      answer: 'C',
      analysis: '下蹲初期向下加速，处于失重，示数减小；后期向下减速，处于超重，示数增大；停止后恢复 mg。',
      source: '经典题改编',
      difficulty: 3
    }
  ],

  equilibrium: [
    {
      id: 'equilibrium-8',
      type: 'short',
      stem: '物体受三个共点力平衡，其中两个力为 5 N 和 12 N 且互相垂直。求第三个力。',
      answer: '13 N，方向与 5 N、12 N 的合力方向相反。',
      analysis: '合力 √(25+144)=13 N，第三个力等大反向。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'equilibrium-9',
      type: 'single',
      stem: '悬挂物体的两根绳，保持结点位置不变，增大两绳夹角，绳的拉力：',
      options: ['增大', '减小', '不变', '先减小后增大'],
      answer: 'A',
      analysis: '两绳合力等于重力，夹角增大时分力需增大。',
      difficulty: 3
    }
  ],

  friction: [
    {
      id: 'friction-10',
      type: 'single',
      stem: '物体静止在粗糙斜面上，它受到的静摩擦力方向：',
      options: ['沿斜面向下', '沿斜面向上', '垂直斜面向上', '竖直向上'],
      answer: 'B',
      analysis: '重力沿斜面向下的分力有使物体下滑的趋势，静摩擦力沿斜面向上。',
      difficulty: 2
    },
    {
      id: 'friction-11',
      type: 'fill',
      stem: '质量 2 kg 的物体在水平面上滑动，动摩擦因数 0.3，g 取 10 m/s²，滑动摩擦力为____ N。',
      answer: '6',
      analysis: 'N=mg=20 N，f=μN=0.3×20=6 N。',
      source: '教材习题改编',
      difficulty: 1
    }
  ],

  'newton-third': [
    {
      id: 'newton-third-5',
      type: 'multiple',
      stem: '关于作用力与反作用力和平衡力，下列说法正确的是：',
      options: [
        '作用力与反作用力作用在不同物体上',
        '平衡力作用在同一物体上',
        '作用力与反作用力可以抵消',
        '平衡力的合力为零'
      ],
      answer: 'ABD',
      analysis: '作用力与反作用力异体，不能抵消；平衡力同体，合力为零。',
      difficulty: 2
    }
  ],

  'newton-first': [
    {
      id: 'newton-first-8',
      type: 'single',
      stem: '同一物体在地球和月球上，惯性大小：',
      options: ['地球上大', '月球上大', '相同', '无法比较'],
      answer: 'C',
      analysis: '惯性只与质量有关，物体质量不变，惯性相同。',
      difficulty: 2
    }
  ],

  'free-fall': [
    {
      id: 'free-fall-8',
      type: 'short',
      stem: '物体自由下落，最后 1 s 内位移为 35 m，g 取 10 m/s²。求下落总高度。',
      answer: '80 m。',
      analysis: '设总时间 t，½gt²−½g(t−1)²=35，得 10t−5=35，t=4 s；h=½×10×16=80 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'free-fall-9',
      type: 'single',
      stem: '自由落体运动的 v-t 图像是：',
      options: ['过原点的倾斜直线', '水平线', '曲线', '不过原点的直线'],
      answer: 'A',
      analysis: 'v=gt，v 与 t 成正比，图像为过原点倾斜直线。',
      difficulty: 1
    }
  ],

  'displacement-time': [
    {
      id: 'displacement-time-9',
      type: 'short',
      stem: '汽车以 20 m/s 行驶，司机反应时间 0.5 s，之后刹车加速度大小 5 m/s²。求从发现情况到停止的总距离。',
      answer: '50 m。',
      analysis: '反应距离 = 20×0.5=10 m；刹车距离 = v₀²/(2a)=400/10=40 m；总 50 m。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  velocity: [
    {
      id: 'velocity-8',
      type: 'short',
      stem: '物体通过前一半路程速度为 4 m/s，后一半路程速度为 6 m/s。求全程平均速度。',
      answer: '4.8 m/s。',
      analysis: '设总路程 2s，t=s/4+s/6=5s/12，平均速度 2s/(5s/12)=4.8 m/s。',
      difficulty: 3
    }
  ],

  acceleration: [
    {
      id: 'acceleration-7',
      type: 'single',
      stem: '物体速度为零时，加速度：',
      options: ['一定为零', '一定不为零', '可能不为零', '无法判断'],
      answer: 'C',
      analysis: '速度为零时加速度可以不为零，如竖直上抛最高点、弹簧振子最大位移处。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'time-displacement': [
    {
      id: 'time-displacement-5',
      type: 'multiple',
      stem: '关于位移和路程，下列说法正确的是：',
      options: [
        '位移是矢量，路程是标量',
        '位移大小不会大于路程',
        '单向直线运动中位移大小等于路程',
        '位移大小一定等于路程'
      ],
      answer: 'ABC',
      analysis: '只有单向直线运动时位移大小才等于路程。',
      difficulty: 2
    }
  ]
}
