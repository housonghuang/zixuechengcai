import type { Exercise } from '../../core/types'

/** 高一下物理中档题库：每节 2 题（难度 2，部分带「重点题型」） */
export const exercisesMore: Record<string, Exercise[]> = {
  'curve-motion': [
    {
      id: 'curve-motion-5',
      type: 'single',
      stem: '一质点沿曲线由 M 向 N 运动，轨迹向下弯曲，则该质点所受合力方向可能是：',
      options: ['沿运动方向指向 N', '沿切线方向指向 M', '指向轨迹弯曲的内侧（下方）', '指向轨迹弯曲的外侧（上方）'],
      answer: 'C',
      analysis: '做曲线运动的物体所受合力指向轨迹的凹侧（弯曲内侧），轨迹向下弯曲，合力应指向下方，C 正确。',
      difficulty: 2,
      tags: ['轨迹与合力']
    },
    {
      id: 'curve-motion-6',
      type: 'single',
      stem: '一物体在恒定合力作用下做曲线运动，其速率先减小后增大，则合力与速度的夹角：',
      options: ['一直为锐角', '一直为钝角', '由钝角变为锐角', '由锐角变为钝角'],
      answer: 'C',
      analysis: '合力与速度夹角为钝角时速率减小，为锐角时速率增大；速率先减小后增大，说明夹角由钝角变为锐角（经过直角时速率最小），C 正确。',
      difficulty: 2,
      tags: ['速率变化', '轨迹与合力']
    }
  ],
  'motion-composition': [
    {
      id: 'motion-composition-5',
      type: 'single',
      stem: '河宽 60 m，船在静水中的速度为 5 m/s，水流速度为 3 m/s，小船以最短位移渡河所需的时间为：',
      options: ['12 s', '15 s', '20 s', '10 s'],
      answer: 'B',
      analysis: 'v船 > v水，最短位移等于河宽，船头偏向上游使合速度垂直河岸，合速度 v = √(v船² − v水²) = √(25 − 9) = 4 m/s，t = d/v = 60/4 = 15 s，B 正确。',
      difficulty: 2,
      tags: ['小船渡河']
    },
    {
      id: 'motion-composition-6',
      type: 'single',
      stem: '如图所示（文字描述），人通过定滑轮用绳拉水平面上的物体 A，使物体 A 以速度 v 向右匀速运动，当绳与水平方向夹角为 θ 时，物体上升（绳端）的速度大小为：',
      options: ['v', 'v cosθ', 'v/cosθ', 'v sinθ'],
      answer: 'B',
      analysis: '把物体 A 的速度 v 沿绳方向和垂直绳方向分解，沿绳方向的分速度等于绳端（被拉物体）的速度，即 v绳 = v cosθ，B 正确。',
      difficulty: 2,
      tags: ['关联速度']
    }
  ],
  'projectile-experiment': [
    {
      id: 'projectile-experiment-5',
      type: 'single',
      stem: '某平抛运动频闪照片上相邻像点时间间隔为 0.1 s，水平相邻像点间距均为 0.15 m，竖直相邻像点间距依次为 0.05 m、0.15 m、0.25 m，g 取 10 m/s²，则平抛初速度为：',
      options: ['1.0 m/s', '1.5 m/s', '2.0 m/s', '2.5 m/s'],
      answer: 'B',
      analysis: '竖直方向 Δy = 0.15 − 0.05 = 0.10 m，Δy = gT² 得 T = 0.1 s，与频闪间隔一致；水平方向 v₀ = x/T = 0.15/0.1 = 1.5 m/s，B 正确。',
      difficulty: 2,
      tags: ['频闪照片', '初速度测量']
    },
    {
      id: 'projectile-experiment-6',
      type: 'single',
      stem: '某平抛运动轨迹上有 A、B、C 三点，坐标分别为 A(0, 0)、B(0.4 m, 0.2 m)、C(0.8 m, 0.8 m)，g 取 10 m/s²，则平抛初速度为：',
      options: ['1 m/s', '2 m/s', '4 m/s', '8 m/s'],
      answer: 'B',
      analysis: '水平间距相等（0.4 m），说明相邻两点时间间隔 T 相等；竖直方向 y_AB = 0.2 m，y_BC = 0.6 m，Δy = 0.4 m = gT²，T = √(0.4/10) = 0.2 s；v₀ = x/T = 0.4/0.2 = 2 m/s，B 正确。',
      difficulty: 2,
      tags: ['描迹法', '初速度测量']
    }
  ],
  'projectile-motion': [
    {
      id: 'projectile-motion-5',
      type: 'single',
      stem: '从高 45 m 处以 20 m/s 的速度水平抛出一个小球，g 取 10 m/s²，不计空气阻力，小球落地时的速度大小为：',
      options: ['20 m/s', '30 m/s', '10√13 m/s', '10√5 m/s'],
      answer: 'C',
      analysis: 't = √(2h/g) = √(2×45/10) = 3 s，v_y = gt = 30 m/s，落地速度 v = √(v₀² + v_y²) = √(400 + 900) = 10√13 m/s ≈ 36.1 m/s，C 正确。',
      difficulty: 2,
      tags: ['平抛运动']
    },
    {
      id: 'projectile-motion-6',
      type: 'single',
      stem: '以 20 m/s 的初速度、与水平方向成 45° 角斜向上抛出一小球，g 取 10 m/s²，不计空气阻力，小球落回抛出点所在水平面的水平射程为：',
      options: ['20 m', '30 m', '40 m', '80 m'],
      answer: 'C',
      analysis: '射程 R = v₀²sin2θ/g = 20²×sin90°/10 = 400/10 = 40 m，C 正确。',
      difficulty: 2,
      tags: ['斜抛运动']
    }
  ],
  'projectile-comprehensive': [
    {
      id: 'projectile-comprehensive-5',
      type: 'single',
      stem: '从倾角为 30° 的斜面顶端以 10 m/s 的速度水平抛出一个小球，小球落在斜面上，g 取 10 m/s²，则抛出点到落点的距离为：',
      options: ['10 m', '40/3 m', '20 m', '20√3/3 m'],
      answer: 'B',
      analysis: '落回斜面时位移偏角为 30°，tan30° = gt/(2v₀)，得 t = 2v₀tan30°/g = 2×10×(√3/3)/10 = 2√3/3 s；水平位移 x = v₀t = 20√3/3 m，抛出点到落点距离 L = x/cos30° = (20√3/3)/(√3/2) = 40/3 m，B 正确。',
      difficulty: 2,
      tags: ['平抛与斜面'],
      source: '高考常考'
    },
    {
      id: 'projectile-comprehensive-6',
      type: 'single',
      stem: '在水平地面上方高 0.45 m 处水平击出一个球，球离竖直球网的水平距离为 3 m，网高 0.25 m。若球恰好擦网而过，g 取 10 m/s²，不计空气阻力，则击球的速度大小为：',
      options: ['10 m/s', '15 m/s', '20 m/s', '30 m/s'],
      answer: 'B',
      analysis: '球擦网时下落高度 h = 0.45 − 0.25 = 0.20 m，由 h = ½gt² 得 t = √(2×0.20/10) = 0.2 s；水平方向匀速，v₀ = x/t = 3/0.2 = 15 m/s，B 正确。',
      difficulty: 2,
      tags: ['平抛临界'],
      source: '高考常考'
    }
  ],
  'circular-motion': [
    {
      id: 'circular-motion-5',
      type: 'single',
      stem: '自行车大齿轮有 48 齿，小齿轮有 16 齿，后轮半径为 0.3 m。若大齿轮转速为 1 r/s，链条不打滑，则自行车后轮边缘的线速度约为：',
      options: ['0.6π m/s', '1.2π m/s', '1.8π m/s', '2.4π m/s'],
      answer: 'C',
      analysis: '大、小齿轮边缘线速度相同，齿数比等于半径比，ω大·48 = ω小·16，ω小 = 3ω大 = 3×2π rad/s = 6π rad/s；后轮与小齿轮同轴，ω后 = 6π rad/s，v = ω后R = 6π×0.3 = 1.8π m/s ≈ 5.65 m/s，C 正确。',
      difficulty: 2,
      tags: ['传动装置']
    },
    {
      id: 'circular-motion-6',
      type: 'single',
      stem: '钟表上的时针、分针、秒针的角速度大小之比为：',
      options: ['1 : 12 : 720', '1 : 60 : 3600', '1 : 12 : 60', '720 : 12 : 1'],
      answer: 'A',
      analysis: '时针周期 12 h，分针周期 1 h，秒针周期 1 min，ω = 2π/T，所以 ω时 : ω分 : ω秒 = 1/12 : 1/1 : 60/1 = 1 : 12 : 720，A 正确。',
      difficulty: 2,
      tags: ['周期与转速']
    }
  ],
  'centripetal-force': [
    {
      id: 'centripetal-force-5',
      type: 'single',
      stem: '长为 1 m 的细绳一端固定，另一端系一小球在水平面内做圆锥摆运动，绳与竖直方向夹角为 37°，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则小球的角速度为：',
      options: ['2.5 rad/s', '3.54 rad/s', '5 rad/s', '12.5 rad/s'],
      answer: 'B',
      analysis: 'mg tan37° = mω²L sin37°，得 ω = √(g/(L cos37°)) = √(10/(1×0.8)) = √12.5 ≈ 3.54 rad/s，B 正确。',
      difficulty: 2,
      tags: ['圆锥摆', '向心力公式']
    },
    {
      id: 'centripetal-force-6',
      type: 'single',
      stem: '质量 1 kg 的物块放在水平转盘上，到转轴的距离为 0.2 m，随转盘以 5 rad/s 的角速度做匀速圆周运动，则物块所需向心力为：',
      options: ['1 N', '2.5 N', '5 N', '10 N'],
      answer: 'C',
      analysis: 'F = mω²r = 1×5²×0.2 = 5 N，由静摩擦力提供，C 正确。',
      difficulty: 2,
      tags: ['向心力来源', '水平转盘']
    }
  ],
  'centripetal-acceleration': [
    {
      id: 'centripetal-acceleration-5',
      type: 'single',
      stem: '地球半径约为 6400 km，自转周期为 24 h，则地球赤道上物体随地球自转的向心加速度约为：',
      options: ['0.034 m/s²', '0.34 m/s²', '3.4 m/s²', '34 m/s²'],
      answer: 'A',
      analysis: 'a = 4π²R/T² = 4×3.14²×6.4×10⁶/(86400)² ≈ 0.034 m/s²，A 正确。',
      difficulty: 2,
      tags: ['向心加速度公式']
    },
    {
      id: 'centripetal-acceleration-6',
      type: 'single',
      stem: '某质点做匀速圆周运动，作出向心加速度 a 随线速度平方 v² 变化的图像为过原点的直线，斜率为 2（均为国际单位），则圆周运动的半径为：',
      options: ['0.25 m', '0.5 m', '1 m', '2 m'],
      answer: 'B',
      analysis: 'a = v²/r，a-v² 图像斜率 k = 1/r = 2，所以 r = 0.5 m，B 正确。',
      difficulty: 2,
      tags: ['向心加速度公式']
    }
  ],
  'circular-applications': [
    {
      id: 'circular-applications-5',
      type: 'single',
      stem: '质量 1000 kg 的汽车以 10 m/s 的速度通过半径为 20 m 的凹形桥最低点，g 取 10 m/s²，则桥面对汽车的支持力为：',
      options: ['5000 N', '10000 N', '15000 N', '20000 N'],
      answer: 'C',
      analysis: '最低点 N − mg = mv²/r，N = mg + mv²/r = 1000×10 + 1000×10²/20 = 10000 + 5000 = 15000 N，C 正确，处于超重状态。',
      difficulty: 2,
      tags: ['拱形桥']
    },
    {
      id: 'circular-applications-6',
      type: 'single',
      stem: '某铁路转弯处内外轨高度差形成的倾角为 θ，tanθ = 0.75，弯道半径 r = 120 m，g 取 10 m/s²，则火车通过该弯道的设计（规定）速度为：',
      options: ['20 m/s', '30 m/s', '40 m/s', '50 m/s'],
      answer: 'B',
      analysis: '规定速度时重力与支持力的合力提供向心力：mg tanθ = m v₀²/r，v₀ = √(gr tanθ) = √(10×120×0.75) = √900 = 30 m/s，B 正确。',
      difficulty: 2,
      tags: ['火车转弯']
    }
  ],
  'circular-comprehensive': [
    {
      id: 'circular-comprehensive-5',
      type: 'single',
      stem: '长 0.4 m 的轻杆一端固定，另一端系一质量 0.5 kg 的小球，小球在竖直平面内做圆周运动，通过最高点时速度为 2 m/s，g 取 10 m/s²，则此时轻杆对小球的作用力：',
      options: ['大小为 5 N，方向向上', '大小为 5 N，方向向下', '大小为零', '大小为 10 N，方向向上'],
      answer: 'C',
      analysis: 'v² = 4 = gL = 10×0.4，即 v = √(gL)，重力恰好提供向心力，mg = mv²/L = 5 N，杆对小球作用力为零，C 正确。',
      difficulty: 2,
      tags: ['竖直圆周临界', '轻杆模型']
    },
    {
      id: 'circular-comprehensive-6',
      type: 'single',
      stem: 'A、B 两物块放在同一水平转盘上，质量相等，到转轴的距离之比 r_A : r_B = 1 : 2，两物块与转盘间动摩擦因数相同，最大静摩擦力等于滑动摩擦力。转盘角速度逐渐增大，则：',
      options: ['A 先滑动', 'B 先滑动', 'A、B 同时滑动', '无法判断'],
      answer: 'B',
      analysis: '静摩擦力提供向心力，临界角速度 ω_max = √(μg/r)，半径越大临界角速度越小；r_B > r_A，所以 B 先达到最大静摩擦先滑动，B 正确。',
      difficulty: 2,
      tags: ['转盘临界', '圆周连接体']
    }
  ],
  'planet-motion': [
    {
      id: 'planet-motion-5',
      type: 'single',
      stem: '地球公转周期为 1 年，火星公转轨道半长轴约为地球的 1.52 倍，则火星公转周期约为：',
      options: ['1.52 年', '1.87 年', '2.31 年', '3.04 年'],
      answer: 'B',
      analysis: '由 a³/T² = k 得 T火 = T地×(a火/a地)^(3/2) = 1×1.52^1.5 ≈ 1.87 年，B 正确。',
      difficulty: 2,
      tags: ['周期定律']
    },
    {
      id: 'planet-motion-6',
      type: 'single',
      stem: '某行星沿椭圆轨道绕太阳运动，近日点到太阳的距离为 r₁，远日点到太阳的距离为 r₂，则行星在近日点与远日点的速率之比为：',
      options: ['r₁ : r₂', 'r₂ : r₁', '(r₁/r₂)²', '(r₂/r₁)²'],
      answer: 'B',
      analysis: '由开普勒第二定律，行星与太阳连线在相等时间内扫过相等面积，近日点与远日点附近可视为弧长 vΔt 与半径的乘积相等：v₁r₁ = v₂r₂，所以 v₁ : v₂ = r₂ : r₁，B 正确。',
      difficulty: 2,
      tags: ['面积定律']
    }
  ],
  gravitation: [
    {
      id: 'gravitation-5',
      type: 'single',
      stem: '一半径为 R、质量为 M 的均匀球体，在球内挖去一个半径为 R/2、与球心相切的球形空腔，则剩余部分对球心处一质量为 m 的质点的万有引力大小为：',
      options: ['GMm/(8R²)', 'GMm/(4R²)', 'GMm/(2R²)', 'GMm/R²'],
      answer: 'C',
      analysis: '完整球体对球心处质点的引力为零。挖去的球半径 R/2，体积为原来的 1/8，质量 M/8，球心到原球心距离 R/2，对球心处质点引力 F挖 = G(M/8)m/(R/2)² = GMm/(2R²)。剩余部分引力与 F挖 大小相等、方向相反（背离空腔），大小为 GMm/(2R²)，C 正确。',
      difficulty: 2,
      tags: ['割补法'],
      source: '高考常考'
    },
    {
      id: 'gravitation-6',
      type: 'single',
      stem: '已知地球质量为 M、半径为 R、自转周期为 T，引力常量为 G，则地球赤道上物体的重力加速度为：',
      options: ['GM/R²', 'GM/R² − 4π²R/T²', 'GM/R² + 4π²R/T²', '4π²R/T²'],
      answer: 'B',
      analysis: '赤道上物体随地球自转，万有引力与支持力的合力提供向心力：GMm/R² − mg = m(4π²/T²)R，得 g = GM/R² − 4π²R/T²，B 正确。',
      difficulty: 2,
      tags: ['重力与自转']
    }
  ],
  'gravitation-achievements': [
    {
      id: 'gravitation-achievements-5',
      type: 'single',
      stem: '一颗卫星绕某行星做匀速圆周运动，轨道半径为行星半径的 2 倍，周期为 T，引力常量为 G，则该行星的平均密度为：',
      options: ['3π/(GT²)', '24π/(GT²)', '32π/(GT²)', '96π/(GT²)'],
      answer: 'B',
      analysis: 'r = 2R，由 GMm/r² = m(4π²/T²)r 得 M = 4π²(2R)³/(GT²) = 32π²R³/(GT²)；行星体积 V = (4/3)πR³，密度 ρ = M/V = 24π/(GT²)，B 正确。',
      difficulty: 2,
      tags: ['天体密度']
    },
    {
      id: 'gravitation-achievements-6',
      type: 'single',
      stem: '已知地球表面重力加速度 g = 10 m/s²，地球半径 R = 6.4×10⁶ m，引力常量 G = 6.67×10⁻¹¹ N·m²/kg²，则地球质量约为：',
      options: ['6.1×10²⁴ kg', '6.1×10²⁰ kg', '6.1×10²⁷ kg', '6.1×10³⁰ kg'],
      answer: 'A',
      analysis: 'M = gR²/G = 10×(6.4×10⁶)²/(6.67×10⁻¹¹) ≈ 6.1×10²⁴ kg，A 正确。',
      difficulty: 2,
      tags: ['称量地球质量', '黄金代换']
    }
  ],
  spaceflight: [
    {
      id: 'spaceflight-5',
      type: 'single',
      stem: '已知地球半径 R = 6.4×10⁶ m，表面重力加速度 g = 10 m/s²，则近地卫星的运行周期约为：',
      options: ['24 h', '84 min', '60 min', '2 h'],
      answer: 'B',
      analysis: '近地卫星 mg = m(4π²/T²)R，T = 2π√(R/g) = 2π√(6.4×10⁶/10) ≈ 2π×800 s ≈ 5024 s ≈ 84 min，B 正确。',
      difficulty: 2,
      tags: ['近地卫星', '宇宙速度']
    },
    {
      id: 'spaceflight-6',
      type: 'single',
      stem: '地球同步卫星与静止在地球赤道上的物体相比，下列说法正确的是：',
      options: ['两者角速度相同，同步卫星的线速度较大', '两者线速度相同，同步卫星的角速度较大', '两者向心加速度相同', '同步卫星的周期小于赤道上物体的自转周期'],
      answer: 'A',
      analysis: '同步卫星与地球自转同步，角速度、周期相同；同步卫星轨道半径大于地球半径，由 v = ωr 知同步卫星线速度较大，a = ω²r 也较大，A 正确。',
      difficulty: 2,
      tags: ['同步卫星']
    }
  ],
  relativity: [
    {
      id: 'relativity-5',
      type: 'single',
      stem: '一飞船以 0.6c 的速度相对地面匀速飞行，飞船上有一根沿运动方向放置、静止长度为 1 m 的杆，则地面上测得该杆的长度为：',
      options: ['1 m', '0.8 m', '0.6 m', '0.5 m'],
      answer: 'B',
      analysis: 'l = l₀√(1 − v²/c²) = 1×√(1 − 0.6²) = 0.8 m，B 正确。',
      difficulty: 2,
      tags: ['长度收缩']
    },
    {
      id: 'relativity-6',
      type: 'single',
      stem: '若 1 g 质量完全转化为能量，则释放的能量约为（c = 3.0×10⁸ m/s）：',
      options: ['9×10¹⁰ J', '9×10¹³ J', '9×10¹⁶ J', '9×10¹⁹ J'],
      answer: 'B',
      analysis: 'E = mc² = 1×10⁻³×(3.0×10⁸)² = 9×10¹³ J，B 正确。',
      difficulty: 2,
      tags: ['质能方程']
    }
  ],
  'gravitation-comprehensive': [
    {
      id: 'gravitation-comprehensive-5',
      type: 'single',
      stem: '双星系统中两星质量之比 m₁ : m₂ = 2 : 1，则两星做圆周运动的轨道半径之比 r₁ : r₂ 为：',
      options: ['2 : 1', '1 : 2', '1 : 1', '4 : 1'],
      answer: 'B',
      analysis: '双星角速度相同，万有引力提供向心力：m₁ω²r₁ = m₂ω²r₂，得 r₁ : r₂ = m₂ : m₁ = 1 : 2，B 正确。',
      difficulty: 2,
      tags: ['双星模型']
    },
    {
      id: 'gravitation-comprehensive-6',
      type: 'fill',
      stem: '两星质量分别为 m₁、m₂，相距 L，绕连线上某点做匀速圆周运动，引力常量为 G，则双星系统的周期为____。',
      answer: '2π√(L³/(G(m₁+m₂)))',
      accept: ['2π*sqrt(L³/(G(m1+m2)))'],
      analysis: '由 G m₁m₂/L² = m₁ω²r₁ = m₂ω²r₂ 及 r₁ + r₂ = L，得 ω = √(G(m₁+m₂)/L³)，T = 2π/ω = 2π√(L³/(G(m₁+m₂)))。',
      difficulty: 2,
      tags: ['双星模型']
    }
  ],
  'work-power': [
    {
      id: 'work-power-5',
      type: 'single',
      stem: '质量 1000 kg 的机车以 0.5 m/s² 的加速度由静止开始做匀加速直线运动，所受阻力恒为 1000 N，额定功率为 30 kW，g 取 10 m/s²，则匀加速运动能维持的时间为：',
      options: ['20 s', '30 s', '40 s', '60 s'],
      answer: 'C',
      analysis: '匀加速阶段牵引力 F = f + ma = 1000 + 1000×0.5 = 1500 N；达到额定功率时速度 v₁ = P额/F = 30000/1500 = 20 m/s；t₁ = v₁/a = 20/0.5 = 40 s，C 正确。',
      difficulty: 2,
      tags: ['机车启动'],
      source: '高考常考'
    },
    {
      id: 'work-power-6',
      type: 'single',
      stem: '质量 2 kg 的物块在水平面上滑动，所受滑动摩擦力大小为 4 N，物块相对地面滑行 5 m，则摩擦力对物块做的功和产生的内能分别为：',
      options: ['20 J，20 J', '−20 J，20 J', '−20 J，0', '20 J，0'],
      answer: 'B',
      analysis: '摩擦力方向与位移方向相反，W_f = −f·x = −4×5 = −20 J；物块相对地面（接触面静止）位移为 5 m，摩擦生热 Q = f·Δx相对 = 4×5 = 20 J，B 正确。',
      difficulty: 2,
      tags: ['正功与负功', '摩擦生热']
    }
  ],
  'gravitational-potential': [
    {
      id: 'gravitational-potential-5',
      type: 'single',
      stem: '质量 1 kg 的物体从高 10 m 处落到高 2 m 处，g 取 10 m/s²，则重力做的功和重力势能的变化量分别为：',
      options: ['80 J，增加 80 J', '80 J，减少 80 J', '−80 J，增加 80 J', '−80 J，减少 80 J'],
      answer: 'B',
      analysis: 'W_G = mg(h₁ − h₂) = 1×10×(10 − 2) = 80 J；重力做正功，重力势能减少 80 J，ΔE_p = −80 J，B 正确。',
      difficulty: 2,
      tags: ['重力做功', '重力势能']
    },
    {
      id: 'gravitational-potential-6',
      type: 'single',
      stem: '劲度系数为 100 N/m 的弹簧被压缩 0.2 m 后恢复到原长，则弹力做的功为：',
      options: ['−2 J', '2 J', '4 J', '0'],
      answer: 'B',
      analysis: '弹簧压缩 0.2 m 时弹性势能 E_p = ½kx² = ½×100×0.2² = 2 J；恢复到原长弹性势能减少 2 J，弹力做正功 W弹 = −ΔE_p弹 = 2 J，B 正确。',
      difficulty: 2,
      tags: ['弹性势能']
    }
  ],
  'kinetic-energy': [
    {
      id: 'kinetic-energy-5',
      type: 'single',
      stem: '物块以 10 m/s 的初速度在水平面上滑行，物块与水平面间动摩擦因数为 0.2，g 取 10 m/s²，则物块能滑行的最大距离为：',
      options: ['10 m', '20 m', '25 m', '50 m'],
      answer: 'C',
      analysis: '由动能定理 −μmgx = 0 − ½mv₀²，得 x = v₀²/(2μg) = 100/(2×0.2×10) = 25 m，C 正确。',
      difficulty: 2,
      tags: ['动能定理']
    },
    {
      id: 'kinetic-energy-6',
      type: 'single',
      stem: '一物体在水平面上受水平力 F 作用，F 随位移 x 变化的图像为过原点的直线：x = 0 时 F = 0，x = 4 m 时 F = 10 N。物体质量 2 kg，从静止开始运动，则 x = 4 m 时物体的速度为：',
      options: ['2√5 m/s', '4√5 m/s', '10 m/s', '20 m/s'],
      answer: 'A',
      analysis: 'F-x 图像与 x 轴围成的面积表示功，W = ½×4×10 = 20 J；由动能定理 W = ½mv²，20 = ½×2×v²，得 v = √20 = 2√5 m/s，A 正确。',
      difficulty: 2,
      tags: ['变力做功', '动能定理']
    }
  ],
  'mechanical-energy': [
    {
      id: 'mechanical-energy-5',
      type: 'single',
      stem: '质量为 m 的小球从光滑圆弧轨道顶端由静止滑下，轨道半径为 R，顶端与圆心等高，小球到达最低点时对轨道的压力大小为：',
      options: ['mg', '2mg', '3mg', '4mg'],
      answer: 'C',
      analysis: '下滑高度 h = R，机械能守恒：mgR = ½mv²，v² = 2gR；最低点 N − mg = mv²/R = 2mg，N = 3mg；由牛顿第三定律，对轨道压力为 3mg，C 正确。',
      difficulty: 2,
      tags: ['机械能守恒定律']
    },
    {
      id: 'mechanical-energy-6',
      type: 'single',
      stem: '轻绳跨过光滑定滑轮，两端分别系质量 2 kg 和 1 kg 的物块 A、B，由静止释放，g 取 10 m/s²，不计阻力，当 A 下降 1 m 时速度大小为：',
      options: ['√(20/3) m/s', '√10 m/s', '10/3 m/s', '√5 m/s'],
      answer: 'A',
      analysis: '系统机械能守恒：(m_A − m_B)gh = ½(m_A + m_B)v²，(2 − 1)×10×1 = ½×3×v²，v = √(20/3) m/s ≈ 2.58 m/s，A 正确。',
      difficulty: 2,
      tags: ['连接体机械能守恒']
    }
  ],
  'mechanical-energy-experiment': [
    {
      id: 'mechanical-energy-experiment-5',
      type: 'single',
      stem: '在“验证机械能守恒定律”实验中，打出的纸带第 1、2 两点间距明显小于 2 mm，可能的原因是：',
      options: ['重物质量太大', '先释放纸带后接通电源', '打点计时器使用了直流电源', '纸带没有保持竖直'],
      answer: 'B',
      analysis: '若先释放纸带后接通电源，重物已经下落一段距离才开始打点，第 1、2 点间距会明显小于自由落体在 0.02 s 内下落的约 2 mm，B 正确。',
      difficulty: 2,
      tags: ['打点计时器', '实验误差']
    },
    {
      id: 'mechanical-energy-experiment-6',
      type: 'single',
      stem: '用摆球和光电门验证机械能守恒：摆球直径 d = 1.0 cm，通过光电门时间 Δt = 5.0×10⁻³ s，摆球下降高度 h = 0.20 m，g 取 10 m/s²，则：',
      options: ['½v² = 2.0 J/kg，gh = 2.0 J/kg，验证成立', '½v² = 1.0 J/kg，gh = 2.0 J/kg，验证不成立', '½v² = 4.0 J/kg，gh = 2.0 J/kg，验证不成立', '无法计算'],
      answer: 'A',
      analysis: 'v = d/Δt = 0.01/0.005 = 2 m/s，½v² = 2 J/kg；gh = 10×0.2 = 2 J/kg；两者在误差范围内相等，验证成立，A 正确。',
      difficulty: 2,
      tags: ['光电门', '验证机械能守恒']
    }
  ],
  'energy-comprehensive': [
    {
      id: 'energy-comprehensive-5',
      type: 'single',
      stem: '水平传送带以 2 m/s 的速度匀速运行，将质量 1 kg 的物块无初速度轻放在传送带上，物块与传送带间动摩擦因数为 0.2，g 取 10 m/s²，则物块与传送带达到共同速度前系统产生的内能和电动机为此多消耗的电能分别为：',
      options: ['2 J，4 J', '4 J，2 J', '2 J，2 J', '4 J，4 J'],
      answer: 'A',
      analysis: 'a = μg = 2 m/s²，加速时间 t = v/a = 1 s，物块位移 x = ½vt = 1 m，传送带位移 x带 = vt = 2 m，相对位移 Δx = 1 m；f = μmg = 2 N，Q = fΔx = 2 J；ΔE_k = ½mv² = 2 J，电动机多消耗电能 ΔE电 = ΔE_k + Q = 4 J，A 正确。',
      difficulty: 2,
      tags: ['传送带能量', '摩擦生热'],
      source: '高考常考'
    },
    {
      id: 'energy-comprehensive-6',
      type: 'single',
      stem: '物块从高 h 的光滑斜面顶端由静止滑下，进入水平面后受到恒定阻力（动摩擦因数为 μ）而减速，最终停下，则物块在水平面上滑行的距离为：',
      options: ['μh', 'h/μ', 'μh/2', '2μh'],
      answer: 'B',
      analysis: '对全过程用动能定理：mgh − μmgx = 0，得 x = h/μ，B 正确。',
      difficulty: 2,
      tags: ['多过程', '动能定理']
    }
  ]
}
