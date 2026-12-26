import type { Exercise } from '../../core/types'

/** 高一下物理精讲例题配套题：全部带「重点题型」标签，覆盖各节高考常考题型 */
export const exercisesCoach: Record<string, Exercise[]> = {
  'curve-motion': [
    {
      id: 'curve-motion-coach-1',
      type: 'single',
      stem: '一物体在恒定合力作用下沿曲线从 A 运动到 B，轨迹向下弯曲。下列说法正确的是：',
      options: ['物体的速率一定增大', '合力方向可能沿轨迹在 A 点的切线方向', '合力方向一定指向轨迹的凹侧', '物体的加速度一定变化'],
      answer: 'C',
      analysis: '做曲线运动的物体所受合力指向轨迹凹侧，C 正确；合力沿切线方向时物体做直线运动，B 错误；合力恒定则加速度不变，D 错误；速率可能增大、减小或不变，A 错误。',
      difficulty: 2,
      tags: ['重点题型', '轨迹与合力', '曲线运动']
    }
  ],
  'motion-composition': [
    {
      id: 'motion-composition-coach-1',
      type: 'single',
      stem: '河宽 120 m，船在静水中的速度为 4 m/s，水流速度为 3 m/s。小船渡河的最短时间和最短位移分别为：',
      options: ['30 s，120 m', '40 s，120 m', '30 s，150 m', '120/7 s，120 m'],
      answer: 'A',
      analysis: '最短时间时船头垂直河岸，t_min = d/v船 = 120/4 = 30 s；因为 v船 > v水，最短位移等于河宽 120 m，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '小船渡河']
    },
    {
      id: 'motion-composition-coach-2',
      type: 'single',
      stem: '物体 A 在水平面上以速度 v 向右匀速运动，通过跨过定滑轮的绳拉物体 B 竖直上升。当绳与水平方向夹角为 60° 时，物体 B 的速度大小为：',
      options: ['0.5v', '√3v/2', 'v', '2v'],
      answer: 'A',
      analysis: '把 A 的速度沿绳方向和垂直绳方向分解，沿绳方向分速度等于 B 的速度：v_B = v cos60° = 0.5v，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '关联速度']
    }
  ],
  'projectile-experiment': [
    {
      id: 'projectile-experiment-coach-1',
      type: 'single',
      stem: '某同学用描迹法研究平抛运动，以抛出点为坐标原点，得到轨迹上一点 P 的坐标为 (0.4 m, 0.2 m)，g 取 10 m/s²，则小球平抛的初速度为：',
      options: ['1 m/s', '2 m/s', '4 m/s', '8 m/s'],
      answer: 'B',
      analysis: '竖直方向 y = ½gt²，t = √(2y/g) = √(2×0.2/10) = 0.2 s；水平方向 v₀ = x/t = 0.4/0.2 = 2 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '初速度测量']
    }
  ],
  'projectile-motion': [
    {
      id: 'projectile-motion-coach-1',
      type: 'single',
      stem: '从高 20 m 处以 15 m/s 的速度水平抛出一个小球，g 取 10 m/s²，不计空气阻力，小球落地时速度方向与水平方向夹角的正切值为：',
      options: ['3/4', '4/3', '4/5', '3/5'],
      answer: 'B',
      analysis: 't = √(2h/g) = √(2×20/10) = 2 s，v_y = gt = 20 m/s，tanθ = v_y/v₀ = 20/15 = 4/3，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '平抛运动', '速度偏角']
    }
  ],
  'projectile-comprehensive': [
    {
      id: 'projectile-comprehensive-coach-1',
      type: 'single',
      stem: '从倾角为 37° 的斜面顶端以 8 m/s 的速度水平抛出一个小球，小球落在斜面上，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则小球在空中运动的时间为：',
      options: ['0.8 s', '1.0 s', '1.2 s', '1.5 s'],
      answer: 'C',
      analysis: '落回斜面时位移偏角等于 37°，tan37° = gt/(2v₀)，t = 2v₀tan37°/g = 2×8×0.75/10 = 1.2 s，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '平抛与斜面']
    },
    {
      id: 'projectile-comprehensive-coach-2',
      type: 'single',
      stem: '在水平地面上方高 0.8 m 处水平击出一个球，球离竖直球网的水平距离为 4 m，网高 0.6 m。若球恰好擦网而过，g 取 10 m/s²，不计空气阻力，则击球的速度大小为：',
      options: ['10 m/s', '15 m/s', '20 m/s', '30 m/s'],
      answer: 'C',
      analysis: '球擦网时下落高度 h = 0.8 − 0.6 = 0.2 m，t = √(2h/g) = √(2×0.2/10) = 0.2 s，v₀ = x/t = 4/0.2 = 20 m/s，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '平抛临界']
    },
    {
      id: 'projectile-comprehensive-coach-3',
      type: 'single',
      stem: '某平抛运动的轨迹方程为 y = gx²/(2v₀²)，作出 y-x² 图像为过原点的直线，测得斜率为 0.05（国际单位），g 取 10 m/s²，则平抛初速度为：',
      options: ['5 m/s', '10 m/s', '20 m/s', '50 m/s'],
      answer: 'B',
      analysis: 'y-x² 图像斜率 k = g/(2v₀²) = 0.05，v₀² = g/(2k) = 10/(2×0.05) = 100，v₀ = 10 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '平抛图像']
    }
  ],
  'circular-motion': [
    {
      id: 'circular-motion-coach-1',
      type: 'single',
      stem: '两轮通过不打滑的皮带传动，大轮半径为 2R，小轮半径为 R。a 为大轮边缘上一点，b 为小轮边缘上一点，c 为小轮上到轴距离为 R/2 的一点，则 a、b、c 三点向心加速度大小之比为：',
      options: ['1 : 2 : 1', '2 : 2 : 1', '1 : 4 : 1', '2 : 4 : 1'],
      answer: 'A',
      analysis: 'v_a = v_b，ω_b = 2ω_a；c 与 b 同轴，ω_c = ω_b = 2ω_a，v_c = ω_c·(R/2) = v_b/2；由 a = vω 得 a_a : a_b : a_c = (v_aω_a) : (v_bω_b) : (v_cω_c) = 1 : 2 : 1，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '传动装置']
    },
    {
      id: 'circular-motion-coach-2',
      type: 'single',
      stem: '某质点做匀速圆周运动，半径为 0.2 m，转速为 30 r/min，则其线速度大小为：',
      options: ['0.1π m/s', '0.2π m/s', '0.4π m/s', '2π m/s'],
      answer: 'B',
      analysis: 'n = 30 r/min = 0.5 r/s，ω = 2πn = π rad/s，v = ωr = π×0.2 = 0.2π m/s ≈ 0.63 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '周期与转速']
    }
  ],
  'centripetal-force': [
    {
      id: 'centripetal-force-coach-1',
      type: 'single',
      stem: '长为 0.5 m 的细绳一端固定，另一端系一小球在水平面内做圆锥摆运动，绳与竖直方向夹角为 37°，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则小球的角速度为：',
      options: ['2.5 rad/s', '4 rad/s', '5 rad/s', '10 rad/s'],
      answer: 'C',
      analysis: 'mg tan37° = mω²L sin37°，ω = √(g/(L cos37°)) = √(10/(0.5×0.8)) = √25 = 5 rad/s，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '圆锥摆', '向心力来源']
    }
  ],
  'centripetal-acceleration': [
    {
      id: 'centripetal-acceleration-coach-1',
      type: 'single',
      stem: '皮带传动（不打滑）的两个轮子半径之比 r₁ : r₂ = 2 : 1，则两轮边缘上点的向心加速度大小之比 a₁ : a₂ 为：',
      options: ['2 : 1', '1 : 2', '4 : 1', '1 : 4'],
      answer: 'B',
      analysis: '皮带不打滑，边缘线速度大小相同，a = v²/r，所以 a₁ : a₂ = r₂ : r₁ = 1 : 2，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '向心加速度', '传动比较']
    }
  ],
  'circular-applications': [
    {
      id: 'circular-applications-coach-1',
      type: 'single',
      stem: '长 0.5 m 的轻杆一端固定，另一端系一质量 1 kg 的小球，小球在竖直平面内做圆周运动，通过最高点时速度为 1 m/s，g 取 10 m/s²，则此时轻杆对小球的作用力为：',
      options: ['8 N，方向向上', '8 N，方向向下', '2 N，方向向上', '2 N，方向向下'],
      answer: 'A',
      analysis: 'v² = 1 < gL = 5，重力大于所需向心力，杆对球提供向上的支持力：mg − N = mv²/L，N = 10 − 1×1/0.5 = 10 − 2 = 8 N，方向向上，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '轻杆模型', '竖直面圆周运动']
    },
    {
      id: 'circular-applications-coach-2',
      type: 'single',
      stem: '质量 1000 kg 的汽车以 20 m/s 的速度通过半径为 40 m 的拱形桥最高点时，恰好对桥面没有压力，g 取 10 m/s²，则汽车的速度为：',
      options: ['10 m/s', '20 m/s', '30 m/s', '40 m/s'],
      answer: 'B',
      analysis: '恰好对桥面无压力时 N = 0，mg = mv²/r，v = √(gr) = √(10×40) = 20 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '拱形桥']
    }
  ],
  'circular-comprehensive': [
    {
      id: 'circular-comprehensive-coach-1',
      type: 'single',
      stem: '物块紧贴竖直圆筒内壁随圆筒一起绕竖直轴匀速转动而不滑下，物块到轴的距离 r = 0.2 m，物块与筒壁间动摩擦因数 μ = 0.5，最大静摩擦力等于滑动摩擦力，g 取 10 m/s²，则圆筒角速度至少为：',
      options: ['5 rad/s', '10 rad/s', '20 rad/s', '2.5 rad/s'],
      answer: 'B',
      analysis: 'N = mω²r，mg ≤ μN = μmω²r，ω ≥ √(g/(μr)) = √(10/(0.5×0.2)) = √100 = 10 rad/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '水平面圆周临界']
    },
    {
      id: 'circular-comprehensive-coach-2',
      type: 'single',
      stem: '小球从半径 R = 0.4 m 的四分之一光滑圆弧轨道顶端由静止滑下，从轨道底端水平飞出，轨道底端距水平地面高 h = 0.8 m，g 取 10 m/s²，不计空气阻力，则小球落地点到飞出点的水平距离为：',
      options: ['0.4√2 m', '0.8√2 m', '1.6 m', '0.8 m'],
      answer: 'B',
      analysis: '下滑过程机械能守恒：mgR = ½mv²，v = √(2gR) = √8 = 2√2 m/s；平抛时间 t = √(2h/g) = √(2×0.8/10) = 0.4 s；水平距离 x = vt = 2√2×0.4 = 0.8√2 m ≈ 1.13 m，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '圆周与平抛', '机械能守恒']
    }
  ],
  'planet-motion': [
    {
      id: 'planet-motion-coach-1',
      type: 'single',
      stem: '两颗行星绕太阳做椭圆运动，轨道半长轴之比为 1 : 4，则它们的公转周期之比为：',
      options: ['1 : 2', '1 : 4', '1 : 8', '1 : 16'],
      answer: 'C',
      analysis: '由开普勒第三定律 a³/T² = k 得 T ∝ a^(3/2)，T₁ : T₂ = 1^(3/2) : 4^(3/2) = 1 : 8，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '周期定律']
    }
  ],
  gravitation: [
    {
      id: 'gravitation-coach-1',
      type: 'single',
      stem: '已知地球半径为 R，表面重力加速度为 g，忽略地球自转，则距地面高度为 R 处的重力加速度为：',
      options: ['g/2', 'g/4', 'g/8', 'g/16'],
      answer: 'B',
      analysis: '由 GM = gR²，高度 R 处 g′ = GM/(R + R)² = gR²/(4R²) = g/4，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '黄金代换', '重力与自转']
    }
  ],
  'gravitation-achievements': [
    {
      id: 'gravitation-achievements-coach-1',
      type: 'single',
      stem: '某行星的半径是地球半径的 2 倍，表面重力加速度是地球表面重力加速度的 1/2，忽略自转，则该行星质量与地球质量之比为：',
      options: ['1 : 2', '1 : 1', '2 : 1', '4 : 1'],
      answer: 'C',
      analysis: '由 GM = gR² 得 M ∝ gR²，M星/M地 = (g星/g地)·(R星/R地)² = (1/2)×2² = 2，即 2 : 1，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '黄金代换', '天体质量']
    },
    {
      id: 'gravitation-achievements-coach-2',
      type: 'single',
      stem: '一颗卫星贴近某行星表面做匀速圆周运动，周期为 T，引力常量为 G，则该行星的平均密度为：',
      options: ['3π/(GT²)', '3π/(2GT²)', '6π/(GT²)', 'GT²/(3π)'],
      answer: 'A',
      analysis: '近地卫星 r ≈ R，M = 4π²R³/(GT²)，V = (4/3)πR³，ρ = M/V = 3π/(GT²)，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '天体密度']
    }
  ],
  spaceflight: [
    {
      id: 'spaceflight-coach-1',
      type: 'single',
      stem: '两颗人造卫星绕地球做匀速圆周运动，轨道半径之比 r₁ : r₂ = 1 : 4，则它们的线速度大小之比 v₁ : v₂ 为：',
      options: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'],
      answer: 'B',
      analysis: '由 v = √(GM/r) 得 v₁ : v₂ = √(r₂/r₁) = √4 = 2 : 1，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '卫星运行规律']
    },
    {
      id: 'spaceflight-coach-2',
      type: 'single',
      stem: '地球同步卫星与静止在地球赤道上的物体相比，下列说法正确的是：',
      options: ['两者角速度相同，同步卫星的线速度较大', '两者线速度相同，同步卫星的角速度较大', '两者向心加速度相同', '同步卫星的周期小于赤道上物体的自转周期'],
      answer: 'A',
      analysis: '同步卫星与地球自转同步，角速度、周期相同；同步卫星轨道半径大于地球半径，v = ωr、a = ω²r 均更大，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '同步卫星']
    }
  ],
  relativity: [
    {
      id: 'relativity-coach-1',
      type: 'single',
      stem: '一飞船以 0.8c 的速度相对地面匀速飞行，飞船上有一根沿运动方向放置、静止长度为 1 m 的杆，则地面上测得该杆的长度为：',
      options: ['0.6 m', '0.8 m', '1 m', '0.4 m'],
      answer: 'A',
      analysis: 'l = l₀√(1 − v²/c²) = 1×√(1 − 0.8²) = √0.36 = 0.6 m，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '长度收缩']
    }
  ],
  'gravitation-comprehensive': [
    {
      id: 'gravitation-comprehensive-coach-1',
      type: 'single',
      stem: '双星系统中两星质量之比 m₁ : m₂ = 1 : 2，则两星的轨道半径之比 r₁ : r₂ 和线速度大小之比 v₁ : v₂ 分别为：',
      options: ['1 : 2，1 : 2', '2 : 1，2 : 1', '1 : 2，2 : 1', '2 : 1，1 : 2'],
      answer: 'B',
      analysis: '双星角速度相同，m₁r₁ = m₂r₂，r₁ : r₂ = m₂ : m₁ = 2 : 1；v = ωr，v₁ : v₂ = r₁ : r₂ = 2 : 1，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '双星模型']
    },
    {
      id: 'gravitation-comprehensive-coach-2',
      type: 'single',
      stem: '卫星在半径为 r 的圆轨道上运行，要变轨到半径为 3r 的圆轨道，下列说法正确的是：',
      options: ['在半径 r 轨道上加速，做离心运动进入转移轨道', '在半径 r 轨道上减速，做近心运动进入转移轨道', '在半径 r 轨道上加速后，卫星的加速度变大', '变轨前后卫星的机械能不变'],
      answer: 'A',
      analysis: '在半径 r 轨道上加速，所需向心力大于万有引力，做离心运动进入更高轨道，A 正确；同一点万有引力不变，加速度不变，C 错误；加速后机械能增大，D 错误。',
      difficulty: 2,
      tags: ['重点题型', '卫星变轨']
    }
  ],
  'work-power': [
    {
      id: 'work-power-coach-1',
      type: 'single',
      stem: '质量 2 kg 的物体在水平面上运动，受到与水平方向成 37° 斜向上的拉力 F = 10 N 作用，移动 2 m。已知物体与水平面间动摩擦因数 μ = 0.5，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则合外力做的功为：',
      options: ['2 J', '4 J', '8 J', '16 J'],
      answer: 'A',
      analysis: '拉力做功 W_F = Fl cos37° = 10×2×0.8 = 16 J；支持力 N = mg − F sin37° = 20 − 6 = 14 N，摩擦力 f = μN = 7 N，摩擦力做功 W_f = −f·l = −14 J；重力、支持力不做功；W合 = 16 − 14 = 2 J，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '功', '正功与负功']
    },
    {
      id: 'work-power-coach-2',
      type: 'single',
      stem: '质量 2000 kg 的机车额定功率为 80 kW，行驶中所受阻力恒为 4000 N，以恒定功率启动，g 取 10 m/s²。当机车速度为 10 m/s 时，其加速度大小为：',
      options: ['1 m/s²', '2 m/s²', '3 m/s²', '4 m/s²'],
      answer: 'B',
      analysis: 'F = P/v = 80000/10 = 8000 N，a = (F − f)/m = (8000 − 4000)/2000 = 2 m/s²，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '机车启动', '功率']
    }
  ],
  'gravitational-potential': [
    {
      id: 'gravitational-potential-coach-1',
      type: 'single',
      stem: '劲度系数为 200 N/m 的弹簧被压缩 0.1 m，则弹簧的弹性势能为：',
      options: ['0.5 J', '1 J', '2 J', '20 J'],
      answer: 'B',
      analysis: 'E_p = ½kx² = ½×200×0.1² = 1 J，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '弹性势能']
    }
  ],
  'kinetic-energy': [
    {
      id: 'kinetic-energy-coach-1',
      type: 'single',
      stem: '物块以 6 m/s 的初速度在水平面上滑行，物块与水平面间动摩擦因数为 0.2，g 取 10 m/s²，则物块能滑行的最大距离为：',
      options: ['4.5 m', '9 m', '18 m', '36 m'],
      answer: 'B',
      analysis: '由动能定理 −μmgx = 0 − ½mv₀²，x = v₀²/(2μg) = 36/(2×0.2×10) = 9 m，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '动能定理', '多过程']
    },
    {
      id: 'kinetic-energy-coach-2',
      type: 'single',
      stem: '从高 5 m 处以 10 m/s 的速度水平抛出一个小球，g 取 10 m/s²，不计空气阻力，小球落地时的速度大小为：',
      options: ['10 m/s', '10√2 m/s', '10√3 m/s', '20 m/s'],
      answer: 'B',
      analysis: '由动能定理 mgh = ½mv² − ½mv₀²，v = √(v₀² + 2gh) = √(100 + 100) = 10√2 m/s ≈ 14.1 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '动能定理', '曲线运动动能定理']
    }
  ],
  'mechanical-energy': [
    {
      id: 'mechanical-energy-coach-1',
      type: 'single',
      stem: '轻绳跨过光滑定滑轮，两端分别系质量 3 kg 和 1 kg 的物块 A、B，由静止释放，g 取 10 m/s²，不计阻力，当 A 下降 0.5 m 时速度大小为：',
      options: ['√5 m/s', '√10 m/s', '2√5 m/s', '5 m/s'],
      answer: 'A',
      analysis: '系统机械能守恒：(m_A − m_B)gh = ½(m_A + m_B)v²，(3 − 1)×10×0.5 = ½×4×v²，10 = 2v²，v = √5 m/s ≈ 2.24 m/s，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '连接体机械能守恒']
    }
  ],
  'mechanical-energy-experiment': [
    {
      id: 'mechanical-energy-experiment-coach-1',
      type: 'single',
      stem: '在“验证机械能守恒定律”实验中，测得重物从 O 点到 P 点下落高度 h = 0.25 m，P 点速度 v = 2.20 m/s，g 取 9.8 m/s²，则：',
      options: ['gh = 2.45 m²/s²，½v² = 2.42 m²/s²，在误差范围内机械能守恒', 'gh = 2.45 m²/s²，½v² = 2.42 m²/s²，机械能不守恒', 'gh = 2.42 m²/s²，½v² = 2.45 m²/s²，在误差范围内机械能守恒', '无法判断'],
      answer: 'A',
      analysis: 'gh = 9.8×0.25 = 2.45 m²/s²，½v² = ½×2.20² = 2.42 m²/s²；两者相差约 1.2%，是由于阻力做负功使动能增加量略小于重力势能减少量，在误差范围内验证了机械能守恒，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '验证机械能守恒', '实验误差']
    }
  ],
  'energy-comprehensive': [
    {
      id: 'energy-comprehensive-coach-1',
      type: 'single',
      stem: '水平传送带以 3 m/s 的速度匀速运行，将质量 1 kg 的物块无初速度轻放在传送带上，物块与传送带间动摩擦因数为 0.3，g 取 10 m/s²，则物块与传送带达到共同速度前电动机多消耗的电能为：',
      options: ['4.5 J', '9 J', '13.5 J', '18 J'],
      answer: 'B',
      analysis: 'a = μg = 3 m/s²，t = v/a = 1 s，物块位移 x = ½vt = 1.5 m，传送带位移 x带 = vt = 3 m，相对位移 Δx = 1.5 m；f = μmg = 3 N，Q = fΔx = 4.5 J；ΔE_k = ½mv² = 4.5 J；ΔE电 = ΔE_k + Q = 9 J，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '传送带能量', '摩擦生热']
    }
  ]
}
