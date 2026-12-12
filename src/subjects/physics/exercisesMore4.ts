import type { Exercise } from '../../core/types'

/** 第四批：多过程运动、连接体、传送带、图像/追及综合 */
export const exercisesMore4: Record<string, Exercise[]> = {
  'motion-images': [
    {
      id: 'motion-images-27',
      type: 'short',
      stem: '甲、乙两物体从同一地点同时出发做直线运动，v-t 图像中甲为过原点、斜率 2 m/s² 的直线，乙为 v=8 m/s 的水平线。求两物体速度相等的时刻及此时两者的距离。',
      answer: 't=4 s；距离 16 m。',
      analysis:
        '速度相等：2t=8，t=4 s。甲位移 x甲=½×2×4²=16 m；乙位移 x乙=8×4=32 m；两者距离 = 32−16=16 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'motion-images-28',
      type: 'short',
      stem: '某物体 x-t 图像：0~2 s 由 x=0 到 x=4 m，2~4 s 停在 x=4 m，4~6 s 由 x=4 m 回到 x=0。求 0~6 s 的平均速度和平均速率。',
      answer: '平均速度 0；平均速率约 1.33 m/s。',
      analysis:
        '总位移 = 0−0 = 0，故平均速度为 0。总路程 = 4+0+4 = 8 m，平均速率 = 8/6 ≈ 1.33 m/s。',
      difficulty: 3
    },
    {
      id: 'motion-images-29',
      type: 'short',
      stem: '某物体 v-t 图像：0~2 s 速度由 0 增至 4 m/s，2~6 s 保持 4 m/s，6~8 s 由 4 m/s 减至 0。求 0~8 s 的位移和平均速度。',
      answer: '位移 24 m；平均速度 3 m/s。',
      analysis:
        '面积法：½×2×4=4 m；4×4=16 m；½×2×4=4 m；总位移 24 m。平均速度 = 24/8 = 3 m/s。',
      difficulty: 2
    },
    {
      id: 'motion-images-30',
      type: 'short',
      stem: '某物体 v-t 图像：0~2 s 速度恒为 +6 m/s，2~4 s 速度恒为 −6 m/s。求 0~4 s 的位移和路程。',
      answer: '位移 0；路程 24 m。',
      analysis:
        '0~2 s 位移 +12 m，2~4 s 位移 −12 m，总位移 0。路程为两段大小之和：12+12 = 24 m。',
      difficulty: 3
    },
    {
      id: 'motion-images-31',
      type: 'fill',
      stem: '某物体 a-t 图像：0~3 s 加速度为 2 m/s²，3~5 s 加速度为 −1 m/s²。若初速度为零，则 5 s 末速度为____ m/s。',
      answer: '4',
      analysis: 'a-t 图像面积表示速度变化量：Δv = 2×3 + (−1)×2 = 6−2 = 4 m/s，故 v=4 m/s。',
      difficulty: 2
    },
    {
      id: 'motion-images-32',
      type: 'single',
      stem: '某物体 v-t 图像是一条平行于时间轴的直线，且位于时间轴下方。该物体做：',
      options: ['静止', '沿负方向的匀速直线运动', '沿正方向的匀速直线运动', '匀减速直线运动'],
      answer: 'B',
      analysis: '图线平行于时间轴说明速度恒定，位于时间轴下方说明速度为负，即沿负方向匀速运动。',
      difficulty: 1
    },
    {
      id: 'motion-images-33',
      type: 'single',
      stem: '甲、乙两物体同时由静止开始做匀加速直线运动，v-t 图像中甲、乙的斜率分别为 3 m/s² 和 1 m/s²。2 s 末两物体的位移之比为：',
      options: ['1:1', '3:1', '1:3', '9:1'],
      answer: 'B',
      analysis: 'x=½at²，时间相同，位移与加速度成正比，故 x甲:x乙 = 3:1。',
      difficulty: 1
    },
    {
      id: 'motion-images-34',
      type: 'short',
      stem: '某物体 v-t 图像：0~2 s 速度恒为 4 m/s，2~5 s 速度恒为 −2 m/s。求 0~5 s 的位移和路程。',
      answer: '位移 2 m；路程 14 m。',
      analysis:
        '0~2 s 位移 +8 m；2~5 s 位移 −6 m；总位移 2 m。路程 = 8+6 = 14 m。',
      difficulty: 3
    }
  ],

  pursuit: [
    {
      id: 'pursuit-29',
      type: 'short',
      stem: '后车从静止以 2 m/s² 加速，前车以 10 m/s 匀速，初始相距 9 m。求速度相等时的距离，并求后车追上前的最大距离和追上时间。',
      answer: '速度相等时（t=5 s）距离最大 34 m；追上时间约 10.8 s。',
      analysis:
        '2t=10，t=5 s。后车位移 25 m，前车位移 50 m，距离 = 9+50−25 = 34 m（最大）。设追上时间 T：½×2×T² = 9+10T，即 T²−10T−9=0，T=(10+√136)/2≈10.8 s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-30',
      type: 'short',
      stem: '后车以 15 m/s 匀速，前车从 5 m/s 开始以 1 m/s² 加速，初始相距 60 m。求速度相等时的距离，并判断能否追上。',
      answer: '最小距离 10 m；追不上。',
      analysis:
        '15=5+t，t=10 s。后车位移 150 m；前车位移 5×10+½×1×100=100 m；距离 = 60+100−150 = 10 m（最小）。之后前车速度大于后车，距离增大，追不上。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-31',
      type: 'short',
      stem: '后车以 18 m/s、加速度大小 2 m/s² 减速，前车以 6 m/s 匀速，初始相距 40 m。求最小距离，并判断能否追上。',
      answer: '最小距离 4 m；追不上。',
      analysis:
        '18−2t=6，t=6 s。后车位移 18×6−½×2×36=72 m；前车位移 36 m；距离 = 40+36−72 = 4 m。之后距离增大，追不上。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-32',
      type: 'short',
      stem: '前车以 10 m/s 匀速，后车以 20 m/s 同向行驶。后车司机发现前车后经 0.5 s 反应时间，再以 4 m/s² 的加速度刹车，前车始终匀速。求两车不相撞的最小初始距离。',
      answer: '17.5 m。',
      analysis:
        '反应时间内后车走 10 m，前车走 5 m，距离缩短 5 m。之后相对速度 10 m/s，相对加速度 4 m/s²，继续缩短 10²/(2×4)=12.5 m。最小初始距离 = 5+12.5 = 17.5 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-33',
      type: 'short',
      stem: 'A 以 8 m/s 匀速向右，B 从静止开始以 2 m/s² 向左加速，初始相距 40 m。求相遇时间。',
      answer: '约 3.48 s。',
      analysis:
        '相向运动：8t + ½×2×t² = 40，即 t²+8t−40=0，t=(−8+√224)/2≈3.48 s。',
      source: '高考模拟改编',
      difficulty: 3
    },
    {
      id: 'pursuit-34',
      type: 'short',
      stem: '前车以 12 m/s 匀速经过路口。2 s 后，后车从路口由静止以 3 m/s² 同向加速。求后车启动后追上前车所需时间。',
      answer: '约 9.7 s。',
      analysis:
        '后车启动时前车已在前方 24 m。设后车启动后经 t 追上：½×3×t² = 24+12t，即 t²−8t−16=0，t=(8+√128)/2≈9.7 s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'pursuit-35',
      type: 'short',
      stem: '两物体同向运动，甲在后。甲从静止匀加速到 10 m/s 用 5 s，乙始终以 10 m/s 匀速。求 0~5 s 内两者距离的增加量。',
      answer: '25 m。',
      analysis:
        '甲位移 = ½×5×10 = 25 m；乙位移 = 10×5 = 50 m；距离增加 50−25 = 25 m（即 v-t 图像中两图线间的三角形面积）。',
      difficulty: 2
    },
    {
      id: 'pursuit-36',
      type: 'short',
      stem: '前车从静止以 2 m/s² 加速，达到 10 m/s 后匀速；后车同时从静止以 3 m/s² 加速，达到 12 m/s 后匀速。初始相距 20 m。求后车追上前的最大距离和追上时间。',
      answer: '4 s 时距离最大 12 m；追上时间约 9.5 s。',
      analysis:
        '4 s 时后车达 12 m/s，位移 24 m；前车位移 16 m，距离 = 20+16−24 = 12 m。5 s 时前车达 10 m/s，后车位移 24+12=36 m，前车位移 25 m，距离 = 20+25−36 = 9 m。之后两车都匀速，后车相对速度 2 m/s，还需 9/2=4.5 s。总时间 5+4.5 = 9.5 s。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  'displacement-time': [
    {
      id: 'displacement-time-10',
      type: 'short',
      stem: '汽车从静止以 2 m/s² 加速 5 s，然后匀速 10 s，最后以 3 m/s² 减速到停止。求总位移。',
      answer: '约 141.7 m。',
      analysis:
        '加速 5 s 末速度 10 m/s，位移 ½×2×25=25 m；匀速位移 10×10=100 m；减速位移 v²/(2a)=100/6≈16.7 m；总位移 ≈141.7 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'displacement-time-11',
      type: 'short',
      stem: '列车长 200 m，以 20 m/s 匀速通过长 1000 m 的隧道。求列车完全通过隧道所需时间。',
      answer: '60 s。',
      analysis: '完全通过时车头需行驶“隧道长+车长” = 1000+200 = 1200 m，t = 1200/20 = 60 s。',
      difficulty: 2
    },
    {
      id: 'displacement-time-12',
      type: 'short',
      stem: '物体从静止以 4 m/s² 加速 3 s，然后以 6 m/s² 减速到停止。求总位移。',
      answer: '30 m。',
      analysis:
        '加速末速度 v=4×3=12 m/s，位移 x₁=½×4×9=18 m；减速位移 x₂=v²/(2a)=144/12=12 m；总位移 30 m。',
      difficulty: 3
    },
    {
      id: 'displacement-time-13',
      type: 'short',
      stem: '汽车以 72 km/h 行驶，司机反应时间 0.6 s，之后以 4 m/s² 的加速度刹车。求从发现情况到停止的总距离。',
      answer: '62 m。',
      analysis:
        '72 km/h=20 m/s。反应距离 = 20×0.6=12 m；刹车距离 = 20²/(2×4)=50 m；总距离 62 m。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'displacement-time-14',
      type: 'short',
      stem: '物体前 2 s 以 4 m/s 匀速运动，后 3 s 从 4 m/s 匀减速到 0。求总位移和全程平均速度。',
      answer: '位移 14 m；平均速度 2.8 m/s。',
      analysis: '前段 4×2=8 m；后段 ½×3×4=6 m；总位移 14 m。平均速度 = 14/5 = 2.8 m/s。',
      difficulty: 2
    },
    {
      id: 'displacement-time-15',
      type: 'short',
      stem: '物体做匀变速直线运动，初速度 4 m/s，加速度 2 m/s²。求第 3 s 内的位移。',
      answer: '9 m。',
      analysis:
        '第 3 s 内平均速度等于 2.5 s 时刻的瞬时速度：v=4+2×2.5=9 m/s，故第 3 s 内位移 = 9×1 = 9 m。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  friction: [
    {
      id: 'friction-12',
      type: 'short',
      stem: '水平传送带长 4 m，以 2 m/s 匀速运动。将初速度为零的物体轻放在左端，动摩擦因数 0.2，g 取 10 m/s²。求物体从左端运动到右端的时间。',
      answer: '2.5 s。',
      analysis:
        '加速阶段 a=μg=2 m/s²，达到带速需 t₁=2/2=1 s，位移 x₁=½×2×1=1 m。剩余 3 m 随带匀速，t₂=3/2=1.5 s。总时间 2.5 s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'friction-13',
      type: 'short',
      stem: '水平传送带长 2 m，以 1 m/s 匀速运动。将物体轻放在一端，动摩擦因数 0.5，g 取 10 m/s²。求物体运动到另一端的时间。',
      answer: '2.1 s。',
      analysis:
        'a=μg=5 m/s²，达到带速需 t₁=1/5=0.2 s，位移 x₁=½×5×0.04=0.1 m。剩余 1.9 m 匀速，t₂=1.9/1=1.9 s。总时间 2.1 s。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'friction-14',
      type: 'short',
      stem: '物体以 4 m/s 的初速度滑上以 2 m/s 同向匀速运动的水平传送带，动摩擦因数 0.2，g 取 10 m/s²。求物体减速到与传送带同速所需时间和位移。',
      answer: 't=1 s；x=3 m。',
      analysis:
        '物体相对传送带向前滑动，摩擦力向后，a=μg=2 m/s²。由 v=v₀−at 得 2=4−2t，t=1 s。位移 x=(4+2)/2×1=3 m。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'friction-15',
      type: 'short',
      stem: '物体 A（1 kg）叠放在 B（2 kg）上，B 放在光滑水平面上，A、B 间最大静摩擦力为 2 N。用水平力 F 拉 B，为使 A、B 保持相对静止，F 最大不能超过多少？',
      answer: '6 N。',
      analysis:
        'A 的最大加速度 a_max=f_max/m_A=2/1=2 m/s²。整体法 F_max=(m_A+m_B)a_max=3×2=6 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'friction-16',
      type: 'short',
      stem: '质量 2 kg 的物体从倾角 30° 的斜面下滑，动摩擦因数 0.2，g 取 10 m/s²。求物体下滑的加速度。',
      answer: '约 3.3 m/s²。',
      analysis:
        '沿斜面：mg sin30°−f=ma；垂直斜面：N=mg cos30°；f=μN=0.2×2×10×0.866≈3.46 N。合力 = 10−3.46=6.54 N，a=6.54/2≈3.3 m/s²。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'newton-second': [
    {
      id: 'newton-second-12',
      type: 'short',
      stem: '定滑轮两端分别挂 3 kg 和 2 kg 的物体，绳和滑轮质量及摩擦均不计，g 取 10 m/s²。求两物体的加速度和绳的张力。',
      answer: 'a=2 m/s²；T=24 N。',
      analysis:
        '整体：a=(m₁−m₂)g/(m₁+m₂)=(3−2)×10/5=2 m/s²。对 3 kg 物体：m₁g−T=m₁a，T=3×(10−2)=24 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-13',
      type: 'short',
      stem: '光滑水平面上有三个物体，质量依次为 1 kg、2 kg、3 kg，用轻绳依次连接，用 12 N 的水平力拉 1 kg 物体。求加速度及两段绳的张力。',
      answer: 'a=2 m/s²；两段张力分别为 10 N 和 6 N。',
      analysis:
        '整体 a=12/(1+2+3)=2 m/s²。拉 2 kg 与 3 kg 的绳：T₁=(2+3)×2=10 N；拉 3 kg 的绳：T₂=3×2=6 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-14',
      type: 'short',
      stem: '水平桌面上质量 2 kg 的物体通过轻绳跨过桌边定滑轮，连接质量 1 kg 的悬挂物体。桌面动摩擦因数 0.2，g 取 10 m/s²。求加速度和绳的张力。',
      answer: 'a=2 m/s²；T=8 N。',
      analysis:
        '摩擦力 f=μ m₁g=0.2×20=4 N。整体：(m₂g−f)=(m₁+m₂)a，即 10−4=3a，a=2 m/s²。对悬挂物体：m₂g−T=m₂a，T=1×(10−2)=8 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-15',
      type: 'short',
      stem: '物体 A（2 kg）叠放在 B（3 kg）上，B 放在光滑水平面上，A、B 间最大静摩擦力为 4 N。用水平力 F=10 N 拉 B，求 A 的加速度和 A 受到的摩擦力。',
      answer: 'a=2 m/s²；f=4 N。',
      analysis:
        '假设一起运动：a=F/(m_A+m_B)=10/5=2 m/s²。A 所需摩擦力 f=m_A a=4 N，恰好等于最大静摩擦力，故一起运动，f=4 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-16',
      type: 'fill',
      stem: '质量 500 kg 的电梯以 1 m/s² 的加速度向上加速，g 取 10 m/s²，钢索拉力为____ N。',
      answer: '5500',
      analysis: '由 T−mg=ma，T=m(g+a)=500×11=5500 N。',
      difficulty: 2
    },
    {
      id: 'newton-second-17',
      type: 'short',
      stem: '光滑斜面倾角 30°，斜面上质量 2 kg 的物体通过跨过顶端定滑轮的轻绳，连接竖直悬挂的质量 2 kg 物体，g 取 10 m/s²。求加速度和绳的张力。',
      answer: 'a=2.5 m/s²；T=15 N。',
      analysis:
        '沿绳方向：m₂g−m₁g sin30°=(m₁+m₂)a，即 20−10=4a，a=2.5 m/s²。对悬挂物体：m₂g−T=m₂a，T=2×(10−2.5)=15 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'newton-second-18',
      type: 'short',
      stem: '光滑水平面上，A（3 kg）、B（1 kg）用轻绳连接，B 受到 2 N 的恒定摩擦阻力。用 8 N 的水平力拉 A，求加速度和绳的张力。',
      answer: 'a=1.5 m/s²；T=3.5 N。',
      analysis:
        '整体：F−f=(m_A+m_B)a，即 8−2=4a，a=1.5 m/s²。对 B：T−f=m_B a，T=1.5+2=3.5 N。',
      source: '高考模拟改编',
      difficulty: 3
    }
  ],

  weightlessness: [
    {
      id: 'weightlessness-11',
      type: 'fill',
      stem: '质量 800 kg 的电梯以 2 m/s² 的加速度减速上升，g 取 10 m/s²，钢索拉力为____ N。',
      answer: '6400',
      analysis: '减速上升时加速度方向向下。由 mg−T=ma，T=m(g−a)=800×8=6400 N。',
      difficulty: 2
    },
    {
      id: 'weightlessness-12',
      type: 'short',
      stem: '质量 60 kg 的人站在电梯中的体重计上，电梯以 1 m/s² 的加速度向下加速，g 取 10 m/s²。求体重计示数，并判断超重还是失重。',
      answer: '示数 540 N；失重。',
      analysis: '由 mg−N=ma，N=m(g−a)=60×9=540 N。N<mg，处于失重状态。',
      difficulty: 2
    },
    {
      id: 'weightlessness-13',
      type: 'short',
      stem: '质量 50 kg 的人站在电梯中的体重计上，g 取 10 m/s²。电梯从静止以 2 m/s² 向上加速 3 s，再匀速 5 s，最后以 2 m/s² 减速到停止。求整个过程中体重计示数的最大值和最小值。',
      answer: '最大值 600 N；最小值 400 N。',
      analysis:
        '向上加速：N=m(g+a)=50×12=600 N；匀速：500 N；减速上升时加速度向下：N=m(g−a)=50×8=400 N。故最大 600 N，最小 400 N。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'weightlessness-14',
      type: 'multiple',
      stem: '关于完全失重，下列说法正确的是：',
      options: ['物体所受重力消失了', '物体对支持面的压力为零', '物体仍受重力作用', '物体的加速度等于 g 且方向向下'],
      answer: 'BCD',
      analysis: '完全失重时重力仍存在，只是视重为零；加速度为 g 且方向向下。',
      difficulty: 2
    }
  ],

  equilibrium: [
    {
      id: 'equilibrium-10',
      type: 'short',
      stem: '重 20 N 的物体用两根轻绳悬挂，两绳与竖直方向的夹角均为 30°。求每根绳的张力。',
      answer: '约 11.5 N。',
      analysis: '两绳拉力的竖直分量之和等于重力：2T cos30°=20，T=20/(2×0.866)≈11.5 N。',
      source: '教材习题改编',
      difficulty: 3
    },
    {
      id: 'equilibrium-11',
      type: 'short',
      stem: '物体在三个共点力作用下平衡，其中 F₁=10 N 水平向右，F₂=10 N 与 F₁ 成 120°。求第三个力 F₃ 的大小和方向。',
      answer: 'F₃=10 N，方向与 F₁、F₂ 的合力方向相反。',
      analysis: '两个 10 N 的力夹角 120°，合力 = 2×10×cos60° = 10 N。三力平衡时 F₃ 与合力等大反向，故为 10 N。',
      difficulty: 2
    }
  ]
}
