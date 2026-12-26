import type { Exercise } from '../../core/types'

/** 高一下物理精讲扩充配套题：覆盖各节新增常考题型，全部带「重点题型」标签 */
export const exercisesCoachMore: Record<string, Exercise[]> = {
  'curve-motion': [
    {
      id: 'curve-motion-coach-2',
      type: 'single',
      stem: '一物体在恒定合力作用下沿曲线从 M 运动到 N，轨迹向下弯曲，其速率先减小后增大。下列说法正确的是：',
      options: [
        '合力方向先与速度成钝角，后与速度成锐角',
        '合力方向始终与速度方向垂直',
        '物体的加速度先减小后增大',
        '物体做变加速曲线运动'
      ],
      answer: 'A',
      analysis: '合力恒定，加速度恒定，物体做匀变速曲线运动，C、D 错误；速率减小对应夹角为钝角，增大对应锐角，所以夹角由钝变锐，A 正确；合力始终与速度垂直时速率先不变，B 错误。',
      difficulty: 2,
      tags: ['重点题型', '曲线运动', '速率变化']
    }
  ],
  'motion-composition': [
    {
      id: 'motion-composition-coach-3',
      type: 'single',
      stem: '一物体同时参与两个分运动：x 方向以 3 m/s 做匀速直线运动，y 方向从静止开始以 4 m/s² 做匀加速直线运动。关于合运动，下列说法正确的是：',
      options: ['匀变速直线运动', '匀变速曲线运动', '匀速直线运动', '变加速曲线运动'],
      answer: 'B',
      analysis: '合初速度 3 m/s 沿 x 方向，合加速度 4 m/s² 沿 y 方向，二者垂直不共线且加速度恒定，所以合运动是匀变速曲线运动（类平抛），B 正确。',
      difficulty: 2,
      tags: ['重点题型', '合运动性质', '运动的合成与分解']
    }
  ],
  'projectile-experiment': [
    {
      id: 'projectile-experiment-coach-2',
      type: 'single',
      stem: '某平抛运动频闪照片上相邻像点时间间隔 T = 0.1 s，A、B、C 三点水平间距均为 0.20 m，竖直间距 AB = 0.10 m、BC = 0.20 m，g 取 10 m/s²。下列说法正确的是：',
      options: [
        '小球平抛的初速度为 2 m/s',
        'B 点竖直分速度为 1.0 m/s',
        'A 点就是平抛的抛出点',
        '相邻像点时间间隔为 0.2 s'
      ],
      answer: 'A',
      analysis: 'Δy = 0.10 m = gT²，得 T = 0.1 s；v₀ = x/T = 0.20/0.1 = 2 m/s，A 正确、D 错误；v_By = (0.10+0.20)/(2×0.1) = 1.5 m/s，B 错误；v_Ay = v_By − gT = 0.5 m/s ≠ 0，A 不是抛出点，C 错误。',
      difficulty: 2,
      tags: ['重点题型', '频闪照片', '初速度测量']
    }
  ],
  'projectile-motion': [
    {
      id: 'projectile-motion-coach-2',
      type: 'single',
      stem: '从高 20 m 处以 10 m/s 的速度水平抛出一个小球，g 取 10 m/s²，不计空气阻力，则小球落地时的速度大小和水平位移分别为：',
      options: ['10 m/s，20 m', '10√5 m/s，20 m', '20 m/s，10 m', '30 m/s，20 m'],
      answer: 'B',
      analysis: 't = √(2h/g) = 2 s，x = v₀t = 20 m，v_y = gt = 20 m/s，v = √(10² + 20²) = 10√5 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '平抛运动']
    },
    {
      id: 'projectile-motion-coach-3',
      type: 'single',
      stem: '以 20 m/s 的初速度、与水平方向成 30° 角斜向上抛出一小球，g 取 10 m/s²，不计空气阻力，则小球上升的最大高度和水平射程分别为：',
      options: ['5 m，20√3 m', '5 m，10√3 m', '10 m，20√3 m', '15 m，40√3 m'],
      answer: 'A',
      analysis: 'v_y0 = 20sin30° = 10 m/s，vₓ = 20cos30° = 10√3 m/s；H = v_y0²/(2g) = 5 m；t = 2v_y0/g = 2 s；R = vₓt = 20√3 m，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '斜抛运动']
    }
  ],
  'projectile-comprehensive': [
    {
      id: 'projectile-comprehensive-coach-4',
      type: 'single',
      stem: '小球以 6 m/s 的初速度水平抛出后，恰好垂直撞击倾角为 37° 的斜面，g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，则小球飞行的时间和撞击时的速度大小分别为：',
      options: ['0.6 s，10 m/s', '0.8 s，10 m/s', '0.8 s，8 m/s', '1.0 s，12 m/s'],
      answer: 'B',
      analysis: '垂直撞斜面时 tan37° = v₀/(gt)，t = v₀/(g tan37°) = 6/(10×0.75) = 0.8 s；v_y = gt = 8 m/s，v = √(6² + 8²) = 10 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '平抛与斜面']
    },
    {
      id: 'projectile-comprehensive-coach-5',
      type: 'single',
      stem: '在倾角为 30° 的光滑斜面上，从某点沿水平方向以初速度 v₀ 抛出一个小物块，g 取 10 m/s²，则物块沿斜面向下方向的加速度和运动性质分别为：',
      options: ['10 m/s²，匀变速曲线运动', '5 m/s²，匀变速曲线运动', '5 m/s²，匀速圆周运动', '10 m/s²，变加速曲线运动'],
      answer: 'B',
      analysis: '光滑斜面上物块沿斜面向下的合力为 mg sin30°，a = g sin30° = 5 m/s²，方向恒定；初速度与加速度垂直，物块做类平抛运动（匀变速曲线运动），B 正确。',
      difficulty: 2,
      tags: ['重点题型', '类平抛运动']
    }
  ],
  'circular-motion': [
    {
      id: 'circular-motion-coach-3',
      type: 'single',
      stem: '自行车大齿轮有 45 齿，小齿轮有 15 齿，后轮半径为 0.33 m。若大齿轮转速为 1 r/s，链条不打滑，则后轮边缘的线速度约为：',
      options: ['0.66π m/s', '1.32π m/s', '1.98π m/s', '2.64π m/s'],
      answer: 'C',
      analysis: 'ω大 = 2π rad/s，链条传动 ω大×45 = ω小×15，ω小 = 6π rad/s；后轮与小齿轮同轴，v = ω小R = 6π×0.33 = 1.98π m/s，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '传动装置', '周期与转速']
    }
  ],
  'centripetal-force': [
    {
      id: 'centripetal-force-coach-2',
      type: 'single',
      stem: '质量 1 kg 的物块放在水平转盘上，到转轴的距离为 0.2 m，随转盘以 5 rad/s 的角速度做匀速圆周运动，则物块所需向心力的大小及来源分别是：',
      options: ['5 N，静摩擦力', '5 N，重力', '1 N，静摩擦力', '25 N，绳的拉力'],
      answer: 'A',
      analysis: '竖直方向重力与支持力平衡，水平方向由指向圆心的静摩擦力提供向心力：F = mω²r = 1×5²×0.2 = 5 N，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '向心力来源', '水平转盘']
    },
    {
      id: 'centripetal-force-coach-3',
      type: 'single',
      stem: '光滑圆锥筒内壁与竖直方向的夹角为 θ，一物块在筒内距轴线 r 处随筒一起在水平面内做匀速圆周运动，重力加速度为 g，则所需向心力的来源和角速度分别为：',
      options: [
        '支持力的水平分量，ω = √(g/(r tanθ))',
        '重力，ω = √(g/r)',
        '静摩擦力，ω = √(μg/r)',
        '支持力的竖直分量，ω = √(gr tanθ)'
      ],
      answer: 'A',
      analysis: '支持力垂直于筒壁，竖直方向 N sinθ = mg，水平方向 N cosθ = mω²r，两式相除得 tanθ = g/(ω²r)，ω = √(g/(r tanθ))，向心力由支持力的水平分量提供，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '向心力来源', '水平面圆周临界']
    }
  ],
  'centripetal-acceleration': [
    {
      id: 'centripetal-acceleration-coach-2',
      type: 'single',
      stem: '某质点做匀速圆周运动，作出向心加速度 a 随角速度平方 ω² 变化的图像为过原点的直线，测得斜率为 0.5（均为国际单位）。当 ω = 4 rad/s 时，质点的向心加速度为：',
      options: ['2 m/s²', '4 m/s²', '8 m/s²', '16 m/s²'],
      answer: 'C',
      analysis: '由 a = ω²r 知 a-ω² 图像斜率 k = r = 0.5 m；当 ω = 4 rad/s 时 a = rω² = 0.5×16 = 8 m/s²，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '向心加速度公式']
    }
  ],
  'circular-applications': [
    {
      id: 'circular-applications-coach-3',
      type: 'single',
      stem: '某铁路转弯处的弯道半径为 300 m，内外轨高度差形成的倾角 θ 满足 tanθ = 0.05，g 取 10 m/s²，则火车通过该弯道的设计（规定）速度约为：',
      options: ['10 m/s', '12.2 m/s', '15 m/s', '20 m/s'],
      answer: 'B',
      analysis: 'mg tanθ = m v₀²/r，v₀ = √(gr tanθ) = √(10×300×0.05) = √150 ≈ 12.2 m/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '火车转弯']
    },
    {
      id: 'circular-applications-coach-4',
      type: 'single',
      stem: '质量 1000 kg 的汽车以 5 m/s 的速度通过半径为 20 m 的凹形桥最低点，g 取 10 m/s²，则桥面对汽车的支持力为：',
      options: ['7500 N', '10000 N', '11250 N', '12500 N'],
      answer: 'C',
      analysis: '凹形桥最低点：N − mg = mv²/r，N = mg + mv²/r = 1000×10 + 1000×5²/20 = 10000 + 1250 = 11250 N，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '拱形桥']
    }
  ],
  'circular-comprehensive': [
    {
      id: 'circular-comprehensive-coach-3',
      type: 'single',
      stem: '质量分别为 m_A = 1 kg、m_B = 2 kg 的物块 A、B 用轻绳连接放在水平转盘上，轻绳过转轴，A、B 到转轴的距离分别为 0.1 m、0.2 m，两物块与转盘间动摩擦因数均为 0.5，最大静摩擦力等于滑动摩擦力，g 取 10 m/s²。轻绳刚要出现拉力时和两物块恰好要滑动时转盘的角速度分别为：',
      options: ['5 rad/s，√30 rad/s', '√30 rad/s，5 rad/s', '5 rad/s，10 rad/s', '√50 rad/s，√30 rad/s'],
      answer: 'A',
      analysis: '绳无拉力时各自静摩擦力提供向心力，B 先达到最大静摩擦：ω₁ = √(μg/r_B) = √(5/0.2) = 5 rad/s；整体恰好滑动时 μm_Ag + μm_Bg = (m_A r_A + m_B r_B)ω₂²，即 5 + 10 = 0.5ω₂²，ω₂ = √30 rad/s，A 正确。',
      difficulty: 3,
      tags: ['重点题型', '转盘临界', '圆周连接体']
    },
    {
      id: 'circular-comprehensive-coach-4',
      type: 'single',
      stem: '质量 m = 0.5 kg 的小球用长 L = 0.4 m 的轻绳系于 O 点，在竖直平面内做圆周运动，小球恰好能通过最高点，g 取 10 m/s²，不计空气阻力，则小球通过最低点时的速度大小和绳的拉力分别为：',
      options: ['2√5 m/s，30 N', '2 m/s，30 N', '2√5 m/s，15 N', '4 m/s，30 N'],
      answer: 'A',
      analysis: '最高点 mg = mv₁²/L，v₁ = √(gL) = 2 m/s；机械能守恒 ½mv₁² + 2mgL = ½mv₂²，v₂ = 2√5 m/s；最低点 T − mg = mv₂²/L = 25 N，T = 30 N，A 正确。',
      difficulty: 3,
      tags: ['重点题型', '竖直圆周临界', '轻绳模型']
    }
  ],
  'planet-motion': [
    {
      id: 'planet-motion-coach-2',
      type: 'single',
      stem: '某行星沿椭圆轨道绕太阳运动，近日点到太阳的距离为 r₁，远日点到太阳的距离为 r₂，则行星在近日点与远日点的速率之比以及从近日点到远日点速率的变化分别为：',
      options: ['r₂ : r₁，一直减小', 'r₁ : r₂，一直增大', 'r₂ : r₁，先减小后增大', 'r₁ : r₂，先增大后减小'],
      answer: 'A',
      analysis: '由开普勒第二定律 v₁r₁ = v₂r₂，得 v₁ : v₂ = r₂ : r₁；从近日点到远日点距离增大，速率一直减小，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '面积定律']
    }
  ],
  gravitation: [
    {
      id: 'gravitation-coach-2',
      type: 'single',
      stem: '一半径为 R、质量为 M 的均匀球体，在球内挖去一个半径为 R/2、与球心相切的球形空腔，则剩余部分对球心处一质量为 m 的质点的万有引力大小为：',
      options: ['GMm/(8R²)', 'GMm/(4R²)', 'GMm/(2R²)', 'GMm/R²'],
      answer: 'C',
      analysis: '完整球对球心处质点引力为零；挖去小球质量 M/8，球心距原球心 R/2，引力 F挖 = G(M/8)m/(R/2)² = GMm/(2R²)；剩余部分引力与 F挖 大小相等、方向相反，大小为 GMm/(2R²)，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '割补法']
    },
    {
      id: 'gravitation-coach-3',
      type: 'single',
      stem: '已知地球质量为 M、半径为 R、自转周期为 T，引力常量为 G，则地球赤道上物体的重力加速度为：',
      options: ['GM/R²', 'GM/R² − 4π²R/T²', 'GM/R² + 4π²R/T²', '4π²R/T²'],
      answer: 'B',
      analysis: '赤道上物体随地球自转：GMm/R² − mg = m(4π²/T²)R，得 g = GM/R² − 4π²R/T²，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '重力与自转']
    }
  ],
  'gravitation-achievements': [
    {
      id: 'gravitation-achievements-coach-3',
      type: 'single',
      stem: '一颗卫星绕某行星做匀速圆周运动，轨道半径为行星半径的 2 倍，周期为 T，引力常量为 G，则该行星的平均密度为：',
      options: ['3π/(GT²)', '24π/(GT²)', '32π/(GT²)', '96π/(GT²)'],
      answer: 'B',
      analysis: 'r = 2R，M = 4π²(2R)³/(GT²) = 32π²R³/(GT²)，V = (4/3)πR³，ρ = M/V = 24π/(GT²)，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '天体密度']
    }
  ],
  spaceflight: [
    {
      id: 'spaceflight-coach-3',
      type: 'single',
      stem: '已知地球半径 R = 6.4×10⁶ m，地球表面重力加速度 g = 9.8 m/s²，则地球的第一宇宙速度约为：',
      options: ['3.2 km/s', '7.9 km/s', '11.2 km/s', '16.7 km/s'],
      answer: 'B',
      analysis: 'mg = m v₁²/R，v₁ = √(gR) = √(9.8×6.4×10⁶) ≈ 7.9×10³ m/s = 7.9 km/s，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '宇宙速度']
    },
    {
      id: 'spaceflight-coach-4',
      type: 'single',
      stem: '卫星在半径为 r 的圆轨道上运行，要变轨到半径为 3r 的圆轨道，下列说法正确的是：',
      options: [
        '在半径 r 轨道上加速，做离心运动进入转移轨道',
        '在半径 r 轨道上减速，做近心运动进入转移轨道',
        '变轨后卫星的机械能减小',
        '变轨前后卫星在同一点的加速度变大'
      ],
      answer: 'A',
      analysis: '在半径 r 轨道上加速，所需向心力大于万有引力，做离心运动进入更高轨道，A 正确；变轨时发动机做正功，机械能增大，C 错误；同一点万有引力相同，加速度相同，D 错误。',
      difficulty: 2,
      tags: ['重点题型', '卫星变轨']
    }
  ],
  relativity: [
    {
      id: 'relativity-coach-2',
      type: 'single',
      stem: '一艘飞船以 0.6c 的速度相对地面匀速飞行，飞船上时钟测得经过的时间为 1 年；若 1 g 质量完全转化为能量，则地面观察者测得的时间和释放的能量约为（c = 3.0×10⁸ m/s）：',
      options: ['1.25 年，9×10¹³ J', '0.8 年，9×10¹³ J', '1.25 年，9×10¹⁶ J', '1.67 年，9×10¹³ J'],
      answer: 'A',
      analysis: 'Δt = Δt₀/√(1 − 0.6²) = 1/0.8 = 1.25 年；E = mc² = 1×10⁻³×(3.0×10⁸)² = 9×10¹³ J，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '时间延缓', '质能方程']
    }
  ],
  'gravitation-comprehensive': [
    {
      id: 'gravitation-comprehensive-coach-3',
      type: 'single',
      stem: '双星系统中两星质量分别为 m₁ = 3m、m₂ = m，相距 L，在相互万有引力作用下绕连线上某点做匀速圆周运动，引力常量为 G，则两星的轨道半径和双星周期分别为：',
      options: [
        'L/4、3L/4，π√(L³/(Gm))',
        '3L/4、L/4，π√(L³/(Gm))',
        'L/4、3L/4，2π√(L³/(Gm))',
        'L/2、L/2，π√(L³/(3Gm))'
      ],
      answer: 'A',
      analysis: 'm₁r₁ = m₂r₂ 且 r₁ + r₂ = L，得 r₁ = L/4，r₂ = 3L/4；G·3m·m/L² = 3m·(4π²/T²)·(L/4)，化简得 T = π√(L³/(Gm))，A 正确。',
      difficulty: 3,
      tags: ['重点题型', '双星模型']
    },
    {
      id: 'gravitation-comprehensive-coach-4',
      type: 'single',
      stem: '两颗卫星绕同一中心天体在同一平面内同向做匀速圆周运动，周期分别为 T₁、T₂（T₁ < T₂），则两卫星相邻两次相距最近的时间间隔为：',
      options: ['T₁T₂/(T₂ − T₁)', 'T₁T₂/(T₁ + T₂)', '(T₂ − T₁)/2', '2T₁T₂/(T₂ − T₁)'],
      answer: 'A',
      analysis: 'ω₁ = 2π/T₁，ω₂ = 2π/T₂，ω₁ > ω₂；相距最近时 (ω₁ − ω₂)t = 2π，解得 t = T₁T₂/(T₂ − T₁)，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '卫星追及']
    },
    {
      id: 'gravitation-comprehensive-coach-5',
      type: 'single',
      stem: '关于近地卫星、地球同步卫星和静止在赤道上随地球自转的物体，三者线速度大小关系正确的是：',
      options: ['v近 > v同 > v赤', 'v近 > v赤 > v同', 'v同 > v近 > v赤', 'v赤 > v同 > v近'],
      answer: 'A',
      analysis: '近地卫星和同步卫星由万有引力提供向心力，v = √(GM/r)，r 越大 v 越小，所以 v近 > v同；同步卫星与赤道物体同轴转动，v = ωr，r 大则 v 大，所以 v同 > v赤；故 v近 > v同 > v赤，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '同步卫星']
    }
  ],
  'work-power': [
    {
      id: 'work-power-coach-3',
      type: 'single',
      stem: '质量 2 kg 的物块在水平面上滑动，所受滑动摩擦力大小为 4 N，物块相对地面滑行 5 m，则摩擦力对物块做的功和产生的内能分别为：',
      options: ['20 J，20 J', '−20 J，20 J', '−20 J，0', '20 J，0'],
      answer: 'B',
      analysis: '摩擦力方向与位移方向相反，W_f = −4×5 = −20 J；地面静止，Δx相对 = 5 m，Q = f·Δx相对 = 20 J，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '正功与负功', '摩擦生热']
    },
    {
      id: 'work-power-coach-4',
      type: 'single',
      stem: '质量 1000 kg 的机车以 0.5 m/s² 的加速度由静止开始做匀加速直线运动，所受阻力恒为 1000 N，额定功率为 30 kW，g 取 10 m/s²，则匀加速运动能维持的时间为：',
      options: ['20 s', '30 s', '40 s', '60 s'],
      answer: 'C',
      analysis: 'F = f + ma = 1500 N，v₁ = P额/F = 20 m/s，t₁ = v₁/a = 40 s，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '机车启动']
    }
  ],
  'gravitational-potential': [
    {
      id: 'gravitational-potential-coach-2',
      type: 'single',
      stem: '质量 1 kg 的物体从高 10 m 处落到高 2 m 处，g 取 10 m/s²，则重力做的功和重力势能的变化量分别为：',
      options: ['80 J，增加 80 J', '80 J，减少 80 J', '−80 J，增加 80 J', '−80 J，减少 80 J'],
      answer: 'B',
      analysis: 'W_G = mg(h₁ − h₂) = 1×10×8 = 80 J；重力做正功，重力势能减少 80 J，ΔE_p = −80 J，B 正确。',
      difficulty: 2,
      tags: ['重点题型', '重力做功', '重力势能']
    },
    {
      id: 'gravitational-potential-coach-3',
      type: 'single',
      stem: '质量 2 kg 的物体从地面竖直上升，以地面为零势能面，其重力势能 E_p 随高度 h 变化的图像为过原点的直线，测得斜率为 20 J/m，g 取 10 m/s²，则 h = 3 m 时物体的重力势能为：',
      options: ['60 J', '30 J', '20 J', '120 J'],
      answer: 'A',
      analysis: 'E_p-h 图像斜率 k = mg = 20 J/m，h = 3 m 时 E_p = kh = 20×3 = 60 J（或 mgh = 2×10×3 = 60 J），A 正确。',
      difficulty: 2,
      tags: ['重点题型', '重力势能']
    }
  ],
  'kinetic-energy': [
    {
      id: 'kinetic-energy-coach-3',
      type: 'single',
      stem: '一物体在水平面上受水平力 F 作用，F 随位移 x 变化的图像为过原点的直线：x = 0 时 F = 0，x = 4 m 时 F = 10 N。物体质量为 2 kg，从静止开始运动，则 x = 4 m 时物体的速度为：',
      options: ['2√5 m/s', '4√5 m/s', '10 m/s', '20 m/s'],
      answer: 'A',
      analysis: 'F-x 图线与 x 轴围成的面积表示功：W = ½×4×10 = 20 J；由 W = ½mv² 得 20 = ½×2×v²，v = √20 = 2√5 m/s，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '变力做功', '动能定理']
    }
  ],
  'mechanical-energy': [
    {
      id: 'mechanical-energy-coach-2',
      type: 'single',
      stem: '质量为 m 的小球从光滑圆弧轨道顶端由静止滑下，轨道半径为 R，顶端与圆心等高，小球到达最低点时对轨道的压力大小为：',
      options: ['mg', '2mg', '3mg', '4mg'],
      answer: 'C',
      analysis: 'mgR = ½mv²，v² = 2gR；最低点 N − mg = mv²/R = 2mg，N = 3mg；由牛顿第三定律，压力大小为 3mg，C 正确。',
      difficulty: 2,
      tags: ['重点题型', '机械能守恒定律']
    },
    {
      id: 'mechanical-energy-coach-3',
      type: 'single',
      stem: '一质量为 m 的物块从距竖直弹簧上端高 h 处由静止自由下落，物块与弹簧接触后继续向下运动，弹簧的最大压缩量为 x。弹簧劲度系数为 k，重力加速度为 g，不计空气阻力，则：',
      options: ['mg(h + x) = ½kx²', 'mgh = ½kx²', 'mgx = ½kx²', 'mg(h + x) = kx²'],
      answer: 'A',
      analysis: '从释放到弹簧压缩量最大，只有重力和弹簧弹力做功，系统机械能守恒：重力势能减少 mg(h + x) 等于弹性势能增加 ½kx²，A 正确。',
      difficulty: 3,
      tags: ['重点题型', '弹簧系统', '机械能守恒定律']
    }
  ],
  'mechanical-energy-experiment': [
    {
      id: 'mechanical-energy-experiment-coach-2',
      type: 'single',
      stem: '在“验证机械能守恒定律”实验中，打点周期为 0.02 s。纸带上某点 P 的相邻两点间距分别为 3.90 cm 和 4.30 cm，P 点距起始点 O 的高度差为 20.0 cm，g 取 9.8 m/s²，则 P 点速度和 gh 分别为：',
      options: ['2.05 m/s，1.96 m²/s²', '1.02 m/s，1.96 m²/s²', '2.05 m/s，0.98 m²/s²', '4.10 m/s，1.96 m²/s²'],
      answer: 'A',
      analysis: 'v_P = (0.0390 + 0.0430)/(2×0.02) = 2.05 m/s；gh = 9.8×0.200 = 1.96 m²/s²，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '瞬时速度', '验证机械能守恒']
    },
    {
      id: 'mechanical-energy-experiment-coach-3',
      type: 'single',
      stem: '用摆球和光电门验证机械能守恒：摆球直径 d = 1.0 cm，通过光电门时间 Δt = 5.0×10⁻³ s，摆球下降高度 h = 0.20 m，g 取 10 m/s²，则：',
      options: [
        '½v² = 2.0 J/kg，gh = 2.0 J/kg，验证成立',
        '½v² = 1.0 J/kg，gh = 2.0 J/kg，验证不成立',
        '½v² = 4.0 J/kg，gh = 2.0 J/kg，验证不成立',
        '无法计算'
      ],
      answer: 'A',
      analysis: 'v = d/Δt = 0.01/0.005 = 2 m/s，½v² = 2 J/kg；gh = 10×0.2 = 2 J/kg，两者在误差范围内相等，验证成立，A 正确。',
      difficulty: 2,
      tags: ['重点题型', '光电门', '验证机械能守恒']
    }
  ],
  'energy-comprehensive': [
    {
      id: 'energy-comprehensive-coach-2',
      type: 'single',
      stem: '质量 1 kg 的滑块以 4 m/s 的初速度滑上静止在光滑水平面上的质量 1 kg 的木板，滑块与木板间动摩擦因数为 0.2，g 取 10 m/s²，滑块始终未滑离木板。则滑块与木板相对滑动的距离为：',
      options: ['1 m', '2 m', '4 m', '8 m'],
      answer: 'B',
      analysis: '动量守恒：mv₀ = (m+M)v，v = 2 m/s；Q = ½mv₀² − ½(m+M)v² = 8 − 4 = 4 J；Q = μmg·Δx，Δx = 4/(0.2×1×10) = 2 m，B 正确。',
      difficulty: 3,
      tags: ['重点题型', '板块能量', '摩擦生热']
    },
    {
      id: 'energy-comprehensive-coach-3',
      type: 'single',
      stem: '质量 2 kg 的物块从高 0.8 m 的光滑斜面顶端由静止滑下，进入水平面后滑行 2 m 后压缩一轻弹簧，物块与水平面间动摩擦因数 0.2，弹簧劲度系数 400 N/m，g 取 10 m/s²，则弹簧最大弹性势能和最大压缩量分别为：',
      options: ['8 J，0.2 m', '16 J，0.2 m', '8 J，0.1 m', '16 J，0.4 m'],
      answer: 'A',
      analysis: 'mgh = 16 J，W_f = μmgd = 0.2×2×10×2 = 8 J；E_p = 16 − 8 = 8 J；由 E_p = ½kx² 得 x = √(2×8/400) = 0.2 m，A 正确。',
      difficulty: 3,
      tags: ['重点题型', '弹簧系统', '能量守恒']
    }
  ]
}
