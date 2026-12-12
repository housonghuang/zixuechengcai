import type { Exercise } from '../../core/types'

/** 物理单元过关：每章 8 道 */
export const unitExercises: Record<string, Exercise[]> = {
  p1: [
    {
      id: 'p1-u1',
      type: 'single',
      stem: '下列情况中，能把物体看作质点的是：',
      options: ['研究地球自转', '研究地球公转', '研究火车过桥时间', '研究乒乓球旋转'],
      answer: 'B',
      analysis: '研究公转时地球大小可忽略。',
      difficulty: 1
    },
    {
      id: 'p1-u2',
      type: 'single',
      stem: '关于参考系，下列说法正确的是：',
      options: ['只能选地面', '选择不同参考系描述可能不同', '参考系必须静止', '参考系必须是物体本身'],
      answer: 'B',
      analysis: '参考系可任意选择，描述可能不同。',
      difficulty: 1
    },
    {
      id: 'p1-u3',
      type: 'judge',
      stem: '位移是矢量，路程是标量。',
      answer: '对',
      analysis: '位移有方向，路程只有大小。',
      difficulty: 1
    },
    {
      id: 'p1-u4',
      type: 'fill',
      stem: '物体从 A 到 B 再返回 A，整个过程位移大小为____ m。',
      answer: '0',
      analysis: '初末位置相同，位移为零。',
      difficulty: 1
    },
    {
      id: 'p1-u5',
      type: 'single',
      stem: '平均速度的方向：',
      options: ['与路程方向相同', '与位移方向相同', '与运动方向相反', '无法确定'],
      answer: 'B',
      analysis: '平均速度方向与位移方向相同。',
      difficulty: 1
    },
    {
      id: 'p1-u6',
      type: 'fill',
      stem: '物体沿周长 400 m 的跑道跑一圈，用时 100 s，平均速率为____ m/s。',
      answer: '4',
      analysis: '平均速率 = 路程/时间 = 400/100 = 4 m/s。',
      difficulty: 2
    },
    {
      id: 'p1-u7',
      type: 'fill',
      stem: '速度在 3 s 内由 2 m/s 增加到 11 m/s，加速度大小为____ m/s²。',
      answer: '3',
      analysis: 'a = (11−2)/3 = 3 m/s²。',
      difficulty: 2
    },
    {
      id: 'p1-u8',
      type: 'multiple',
      stem: '关于加速度，下列说法正确的是：',
      options: [
        'a 与 v 同向时物体加速',
        'a 大时 v 一定大',
        'a 的方向与 Δv 的方向相同',
        'a 减小时速度一定减小'
      ],
      answer: 'AC',
      analysis: 'a 与 v 同向加速；a 与 Δv 同向；a 减小但同向时速度仍增大。',
      difficulty: 2
    },
    {
      id: 'p1-u9',
      type: 'single',
      stem: 'x-t 图像的斜率表示：',
      options: ['速度', '加速度', '位移', '路程'],
      answer: 'A',
      analysis: 'x-t 图像斜率 Δx/Δt 表示速度。',
      difficulty: 1
    },
    {
      id: 'p1-u10',
      type: 'short',
      stem: '物体前一半时间以 v₁ 匀速运动，后一半时间以 v₂ 匀速运动。求全程平均速度。',
      answer: 'v̄ = (v₁ + v₂) / 2。',
      analysis: '设总时间为 2t，总位移 = v₁t + v₂t，平均速度 = (v₁+v₂)t / 2t = (v₁+v₂)/2。',
      difficulty: 2
    }
  ],

  p2: [
    {
      id: 'p2-u1',
      type: 'single',
      stem: '电磁打点计时器使用：',
      options: ['直流电源', '低压交流电源', '220 V 交流电源', '干电池'],
      answer: 'B',
      analysis: '电磁打点计时器使用低压交流电源。',
      difficulty: 1
    },
    {
      id: 'p2-u2',
      type: 'fill',
      stem: '电源频率 50 Hz，打点周期为____ s。',
      answer: '0.02',
      analysis: 'T = 1/f = 0.02 s。',
      difficulty: 1
    },
    {
      id: 'p2-u3',
      type: 'single',
      stem: 'v-t 图像的斜率表示：',
      options: ['速度', '加速度', '位移', '路程'],
      answer: 'B',
      analysis: '斜率 = 加速度。',
      difficulty: 1
    },
    {
      id: 'p2-u4',
      type: 'fill',
      stem: 'v₀ = 4 m/s，a = 2 m/s²，t = 3 s 时速度为____ m/s。',
      answer: '10',
      analysis: 'v = v₀ + at = 4 + 6 = 10 m/s。',
      difficulty: 2
    },
    {
      id: 'p2-u5',
      type: 'single',
      stem: '匀变速直线运动的位移公式是：',
      options: ['x = vt', 'x = v₀t + ½at²', 'x = ½at²', 'x = v₀t'],
      answer: 'B',
      analysis: '位移公式 x = v₀t + ½at²。',
      difficulty: 1
    },
    {
      id: 'p2-u6',
      type: 'fill',
      stem: '物体从 45 m 高处自由下落，g 取 10 m/s²，落地时间约为____ s。',
      answer: '3',
      analysis: 't = √(2h/g) = √9 = 3 s。',
      difficulty: 2
    },
    {
      id: 'p2-u7',
      type: 'short',
      stem: '汽车以 20 m/s 行驶，刹车加速度大小为 4 m/s²，求刹车后 3 s 内的位移。',
      answer: '先判断停止时间 t₀ = 20/4 = 5 s；3 s 内仍在运动，x = 20×3 − ½×4×9 = 42 m。',
      analysis: '刹车问题先判断停止时间，再代入位移公式。',
      difficulty: 3
    },
    {
      id: 'p2-u8',
      type: 'judge',
      stem: '匀变速直线运动中，相邻相等时间内的位移差为定值。',
      answer: '对',
      analysis: 'Δx = aT²，为定值。',
      difficulty: 2
    },
    {
      id: 'p2-u9',
      type: 'single',
      stem: 'v-t 图像：0~2 s 速度由 0 增至 4 m/s，2~4 s 保持 4 m/s。0~4 s 位移为：',
      options: ['8 m', '12 m', '16 m', '20 m'],
      answer: 'B',
      analysis: '面积法：½×2×4 + 2×4 = 4+8 = 12 m。',
      difficulty: 2
    },
    {
      id: 'p2-u10',
      type: 'short',
      stem: '后车以 20 m/s、加速度大小 2 m/s² 匀减速，前车以 10 m/s 匀速，初始相距 25 m。求追上所需时间。',
      answer: '5 s。',
      analysis: '20t−t²=10t+25 → t²−10t+25=0 → (t−5)²=0，t=5 s。此时恰好追上。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  p3: [
    {
      id: 'p3-u1',
      type: 'single',
      stem: '重力的方向是：',
      options: ['垂直向下', '竖直向下', '指向地心', '沿支持面'],
      answer: 'B',
      analysis: '重力方向竖直向下。',
      difficulty: 1
    },
    {
      id: 'p3-u2',
      type: 'fill',
      stem: '弹簧劲度系数 300 N/m，伸长 0.05 m，弹力为____ N。',
      answer: '15',
      analysis: 'F = kx = 300×0.05 = 15 N。',
      difficulty: 2
    },
    {
      id: 'p3-u3',
      type: 'single',
      stem: '静摩擦力的方向：',
      options: ['与运动方向相反', '与相对运动趋势方向相反', '与压力方向相同', '一定与拉力相反'],
      answer: 'B',
      analysis: '静摩擦力阻碍相对运动趋势。',
      difficulty: 1
    },
    {
      id: 'p3-u4',
      type: 'fill',
      stem: '压力为 80 N，动摩擦因数 0.25，滑动摩擦力为____ N。',
      answer: '20',
      analysis: 'f = μN = 0.25×80 = 20 N。',
      difficulty: 2
    },
    {
      id: 'p3-u5',
      type: 'single',
      stem: '两个力 5 N 和 8 N，合力范围是：',
      options: ['3 N ~ 13 N', '5 N ~ 8 N', '0 ~ 13 N', '一定 13 N'],
      answer: 'A',
      analysis: '|5−8| ≤ F ≤ 5+8，即 3~13 N。',
      difficulty: 2
    },
    {
      id: 'p3-u6',
      type: 'fill',
      stem: '两个等大分力均为 20 N，夹角 60°，合力为____ N。',
      answer: '34.6',
      accept: ['20√3', '34.64', '34.6'],
      analysis: 'F = 2×20×cos30° ≈ 34.6 N。',
      difficulty: 3
    },
    {
      id: 'p3-u7',
      type: 'multiple',
      stem: '关于共点力平衡，下列说法正确的是：',
      options: ['合力为零', '可以是静止状态', '可以是匀速直线运动', '速度一定为零'],
      answer: 'ABC',
      analysis: '平衡状态包括静止和匀速直线运动，速度不一定为零。',
      difficulty: 2
    },
    {
      id: 'p3-u8',
      type: 'judge',
      stem: '摩擦力一定阻碍物体的运动。',
      answer: '错',
      analysis: '摩擦力也可以是动力。',
      difficulty: 1
    },
    {
      id: 'p3-u9',
      type: 'single',
      stem: '物体受三个共点力平衡，其中两个力为 6 N 和 8 N 且互相垂直，第三个力为：',
      options: ['2 N', '10 N', '14 N', '48 N'],
      answer: 'B',
      analysis: '6 N 与 8 N 的合力为 √(36+64)=10 N，第三个力与之等大反向。',
      difficulty: 2
    },
    {
      id: 'p3-u10',
      type: 'short',
      stem: '两个等大的力均为 10 N，夹角 120°，与第三个力平衡。求第三个力。',
      answer: '10 N，方向与这两个力的合力方向相反。',
      analysis: '两个 10 N 力的合力 = 2×10×cos60° = 10 N，第三个力与之等大反向。',
      difficulty: 3
    }
  ],

  p4: [
    {
      id: 'p4-u1',
      type: 'single',
      stem: '惯性大小由什么决定：',
      options: ['速度', '质量', '受力', '加速度'],
      answer: 'B',
      analysis: '质量是惯性大小的量度。',
      difficulty: 1
    },
    {
      id: 'p4-u2',
      type: 'fill',
      stem: '质量 4 kg 的物体受到 12 N 的合外力，加速度为____ m/s²。',
      answer: '3',
      analysis: 'a = F/m = 12/4 = 3 m/s²。',
      difficulty: 2
    },
    {
      id: 'p4-u3',
      type: 'single',
      stem: '关于作用力与反作用力，正确的是：',
      options: ['作用在同一物体', '大小相等、方向相反', '可以抵消', '性质不同'],
      answer: 'B',
      analysis: '等大、反向、共线、异体。',
      difficulty: 1
    },
    {
      id: 'p4-u4',
      type: 'multiple',
      stem: '关于超重与失重，下列说法正确的是：',
      options: [
        '超重时加速度向上',
        '失重时加速度向下',
        '超重时重力变大',
        '完全失重时视重为零'
      ],
      answer: 'ABD',
      analysis: '超重、失重时重力不变；完全失重时视重为零。',
      difficulty: 2
    },
    {
      id: 'p4-u5',
      type: 'fill',
      stem: '质量 60 kg 的人站在电梯中，电梯以 1 m/s² 向下加速，g 取 10 m/s²，支持力为____ N。',
      answer: '540',
      analysis: 'N = m(g−a) = 60×9 = 540 N。',
      difficulty: 3
    },
    {
      id: 'p4-u6',
      type: 'judge',
      stem: '作用力与反作用力可以相互抵消。',
      answer: '错',
      analysis: '它们作用在不同物体上，不能抵消。',
      difficulty: 1
    },
    {
      id: 'p4-u7',
      type: 'judge',
      stem: '加速度的方向与合外力的方向相同。',
      answer: '对',
      analysis: 'F合 = ma，a 与 F合 同向。',
      difficulty: 1
    },
    {
      id: 'p4-u8',
      type: 'short',
      stem: '质量 50 kg 的人站在电梯中的体重计上，电梯以 2 m/s² 向上加速（g 取 10 m/s²）。求体重计示数，并判断超重还是失重。',
      answer: 'N = m(g+a) = 50×12 = 600 N，示数为 600 N；N > mg，处于超重状态。',
      analysis: '加速度向上，视重大于实重，为超重。',
      difficulty: 3
    },
    {
      id: 'p4-u9',
      type: 'single',
      stem: '惯性大小由什么决定：',
      options: ['速度', '质量', '受力', '加速度'],
      answer: 'B',
      analysis: '质量是惯性大小的唯一量度。',
      difficulty: 1
    },
    {
      id: 'p4-u10',
      type: 'short',
      stem: '光滑水平面上，质量 2 kg 和 3 kg 的两物体用轻绳连接，用 10 N 的水平力拉 2 kg 物体。求加速度和绳的拉力。',
      answer: 'a=2 m/s²，T=6 N。',
      analysis: '整体法 a=10/(2+3)=2 m/s²；隔离 3 kg 物体 T=m₂a=3×2=6 N。',
      source: '高考真题改编',
      difficulty: 3
    }
  ]
}
