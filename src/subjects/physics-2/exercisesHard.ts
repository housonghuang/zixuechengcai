import type { Exercise } from '../../core/types'

/** 高一下物理拔高题：每节 1 题（难度 3），并含每章 2 道多问综合题 */
export const exercisesHard: Record<string, Exercise[]> = {
  'curve-motion': [
    {
      id: 'curve-motion-7',
      type: 'single',
      stem: '一质点在 xOy 平面内运动，x 方向以 3 m/s 做匀速直线运动，y 方向从静止开始以 4 m/s² 做匀加速直线运动。t = 2 s 时质点的速度大小为：',
      options: ['5 m/s', '√73 m/s', '8 m/s', '11 m/s'],
      answer: 'B',
      analysis: 't = 2 s 时 vₓ = 3 m/s，v_y = at = 4×2 = 8 m/s，合速度 v = √(3² + 8²) = √73 m/s ≈ 8.54 m/s，B 正确。质点做匀变速曲线运动。',
      difficulty: 3,
      tags: ['曲线运动', '运动的合成与分解']
    }
  ],
  'motion-composition': [
    {
      id: 'motion-composition-7',
      type: 'single',
      stem: '河宽 60 m，船在静水中的速度为 5 m/s，水流速度为 4 m/s，小船以最短位移渡河，所需时间为：',
      options: ['12 s', '15 s', '20 s', '25 s'],
      answer: 'C',
      analysis: 'v船 > v水，最短位移等于河宽，合速度垂直河岸，v合 = √(v船² − v水²) = √(25 − 16) = 3 m/s，t = d/v合 = 60/3 = 20 s，C 正确。',
      difficulty: 3,
      tags: ['小船渡河']
    }
  ],
  'projectile-experiment': [
    {
      id: 'projectile-experiment-7',
      type: 'single',
      stem: '某平抛运动频闪照片上有 A、B、C 三点，相邻时间间隔相等，测得 A、B 水平距离为 0.2 m，B、C 水平距离为 0.2 m，A、B 竖直距离为 0.10 m，B、C 竖直距离为 0.20 m，g 取 10 m/s²，则平抛初速度为：',
      options: ['1 m/s', '2 m/s', '4 m/s', '0.5 m/s'],
      answer: 'B',
      analysis: '竖直方向 Δy = 0.20 − 0.10 = 0.10 m = gT²，得 T = 0.1 s；水平方向 v₀ = x/T = 0.2/0.1 = 2 m/s，B 正确。',
      difficulty: 3,
      tags: ['频闪照片', '初速度测量']
    }
  ],
  'projectile-motion': [
    {
      id: 'projectile-motion-7',
      type: 'single',
      stem: '从高 h 处以初速度 v₀ 水平抛出一个小球，小球落地时速度方向与水平方向成 45° 角，不计空气阻力，重力加速度为 g，则 v₀ 为：',
      options: ['√(gh)', '√(2gh)', '√(gh/2)', '2√(gh)'],
      answer: 'B',
      analysis: '落地时 v_y = √(2gh)，tan45° = v_y/v₀ = 1，所以 v₀ = v_y = √(2gh)，B 正确。',
      difficulty: 3,
      tags: ['平抛运动', '速度偏角']
    }
  ],
  'projectile-comprehensive': [
    {
      id: 'projectile-comprehensive-7',
      type: 'single',
      stem: '从高 1.8 m、底边长 2.4 m 的斜面顶端水平抛出一个小球，小球恰好落在斜面底端，g 取 10 m/s²，不计空气阻力，则平抛初速度为：',
      options: ['2 m/s', '3 m/s', '4 m/s', '6 m/s'],
      answer: 'C',
      analysis: '竖直方向 h = ½gt²，t = √(2×1.8/10) = 0.6 s；水平方向 x = v₀t，v₀ = 2.4/0.6 = 4 m/s，C 正确。',
      difficulty: 3,
      tags: ['平抛与斜面']
    },
    {
      id: 'projectile-comprehensive-8',
      type: 'short',
      stem: '从倾角为 37° 的斜面顶端以 v₀ = 6 m/s 的速度水平抛出一个小球，小球落在斜面上。g 取 10 m/s²，sin37° = 0.6，cos37° = 0.8，不计空气阻力。求：\n（1）小球在空中运动的时间 t；\n（2）抛出点到落点的距离 L；\n（3）小球离斜面最远时速度的大小。',
      answer: '（1）t = 0.9 s；（2）L = 6.75 m；（3）v = 7.5 m/s。',
      analysis: '（1）落回斜面时位移偏角等于斜面倾角：tan37° = gt/(2v₀)，t = 2v₀tan37°/g = 2×6×0.75/10 = 0.9 s。\n（2）水平位移 x = v₀t = 6×0.9 = 5.4 m，L = x/cos37° = 5.4/0.8 = 6.75 m。\n（3）离斜面最远时速度方向与斜面平行，v_y = v₀tan37° = 6×0.75 = 4.5 m/s，v = √(v₀² + v_y²) = √(36 + 20.25) = √56.25 = 7.5 m/s（或 v = v₀/cos37° = 7.5 m/s）。',
      difficulty: 3,
      tags: ['平抛与斜面'],
      source: '高考常考'
    },
    {
      id: 'projectile-comprehensive-9',
      type: 'short',
      stem: '从高 H = 1.8 m 的平台边缘水平抛出一个小球，平台前方水平距离 L = 2.4 m 处有一堵竖直墙，g 取 10 m/s²，不计空气阻力。求：\n（1）要使小球落在墙前的地面上（不碰到墙），初速度 v₀ 应满足的条件；\n（2）若墙高 h = 1.0 m，要使小球越过墙落在墙后的地面上，初速度 v₀ 至少为多大。',
      answer: '（1）v₀ < 4 m/s；（2）v₀ > 6 m/s（至少 6 m/s）。',
      analysis: '（1）小球落到地面所需时间 t₀ = √(2H/g) = √(2×1.8/10) = 0.6 s，水平射程 x = v₀t₀。要落在墙前，需 v₀t₀ < L，即 v₀ < 2.4/0.6 = 4 m/s。\n（2）小球恰好越过墙顶时，水平位移 L = 2.4 m，下落高度 H − h = 0.8 m，t₁ = √(2(H−h)/g) = √(2×0.8/10) = 0.4 s，v₀ = L/t₁ = 2.4/0.4 = 6 m/s。要越过墙，v₀ 应大于 6 m/s。',
      difficulty: 3,
      tags: ['平抛临界'],
      source: '高考常考'
    }
  ],
  'circular-motion': [
    {
      id: 'circular-motion-7',
      type: 'single',
      stem: '两轮通过不打滑的皮带传动，大轮半径为 3r，小轮半径为 r。a 为大轮边缘上一点，b 为小轮边缘上一点，c 为小轮上到轴距离为 r/2 的一点，则 a、b、c 三点的线速度大小之比 v_a : v_b : v_c 为：',
      options: ['3 : 1 : 1', '1 : 1 : 2', '2 : 2 : 1', '1 : 2 : 1'],
      answer: 'C',
      analysis: 'a、b 在皮带传动边缘，线速度大小相同，v_a = v_b；b、c 同轴，ω 相同，v_c = ω·(r/2) = v_b/2；所以 v_a : v_b : v_c = 2 : 2 : 1，C 正确。',
      difficulty: 3,
      tags: ['传动装置']
    }
  ],
  'centripetal-force': [
    {
      id: 'centripetal-force-7',
      type: 'single',
      stem: '光滑圆锥筒内壁与竖直方向的夹角为 θ，一质量为 m 的小物块在筒内距轴线 r 处随筒一起在水平面内做匀速圆周运动，重力加速度为 g，则其角速度为：',
      options: ['√(g/(r tanθ))', '√(g tanθ/r)', '√(g/(r sinθ))', '√(gr tanθ)'],
      answer: 'A',
      analysis: '物块受重力和支持力，支持力垂直于筒壁。竖直方向 N sinθ = mg，水平方向 N cosθ = mω²r，两式相除得 tanθ = g/(ω²r)，所以 ω = √(g/(r tanθ))，A 正确。',
      difficulty: 3,
      tags: ['向心力来源', '水平面圆周临界']
    }
  ],
  'centripetal-acceleration': [
    {
      id: 'centripetal-acceleration-7',
      type: 'single',
      stem: '两质点做匀速圆周运动，半径之比为 2 : 3，周期之比为 3 : 2，则它们的向心加速度大小之比为：',
      options: ['4 : 9', '9 : 4', '8 : 27', '27 : 8'],
      answer: 'C',
      analysis: 'a = 4π²r/T²，所以 a₁ : a₂ = (r₁/r₂)·(T₂/T₁)² = (2/3)×(2/3)² = (2/3)×(4/9) = 8/27，即 8 : 27，C 正确。',
      difficulty: 3,
      tags: ['向心加速度公式']
    }
  ],
  'circular-applications': [
    {
      id: 'circular-applications-7',
      type: 'single',
      stem: '小球在竖直平面内沿光滑圆轨道内侧做圆周运动，轨道半径为 R，小球恰好能通过最高点，重力加速度为 g，则小球在最低点时对轨道的压力大小为：',
      options: ['3mg', '5mg', '6mg', '7mg'],
      answer: 'C',
      analysis: '恰好通过最高点时 v₁ = √(gR)；从最高点到最低点机械能守恒：½mv₁² + 2mgR = ½mv₂²，得 v₂² = 5gR；最低点 N − mg = mv₂²/R = 5mg，N = 6mg；由牛顿第三定律，对轨道压力为 6mg，C 正确。',
      difficulty: 3,
      tags: ['竖直面圆周运动', '轻绳模型']
    }
  ],
  'circular-comprehensive': [
    {
      id: 'circular-comprehensive-7',
      type: 'single',
      stem: '质量分别为 1 kg、2 kg 的物块 A、B 用轻绳连接放在水平转盘上，轻绳过转轴，A、B 到转轴的距离分别为 0.1 m、0.2 m，两物块与转盘间动摩擦因数均为 0.5，最大静摩擦力等于滑动摩擦力，g 取 10 m/s²。转盘角速度由零逐渐增大，则两物块恰好要相对转盘滑动时的角速度为：',
      options: ['5 rad/s', '√30 rad/s', '√50 rad/s', '10 rad/s'],
      answer: 'B',
      analysis: '绳刚出现拉力时，B 所需向心力先达到最大静摩擦：m_Bω₁²r_B = μm_Bg，ω₁ = √(μg/r_B) = √(5/0.2) = 5 rad/s，此时 A 所需摩擦力 f_A = m_Aω₁²r_A = 2.5 N < 5 N。ω 继续增大，绳有拉力 T，对 B：T + μm_Bg = m_Bω²r_B；对 A：f_A + T = m_Aω²r_A，当 A 的摩擦力也达到最大时整体恰好滑动：μm_Ag + μm_Bg = (m_A r_A + m_B r_B)ω²，即 5 + 10 = (1×0.1 + 2×0.2)ω² = 0.5ω²，ω = √30 rad/s，B 正确。',
      difficulty: 3,
      tags: ['转盘临界', '圆周连接体'],
      source: '高考常考'
    },
    {
      id: 'circular-comprehensive-8',
      type: 'short',
      stem: '质量 m = 0.5 kg 的小球用长 L = 0.4 m 的轻绳系于 O 点，在竖直平面内做圆周运动，小球恰好能通过最高点，g 取 10 m/s²，不计空气阻力。求：\n（1）小球通过最高点时的速度大小 v₁；\n（2）小球通过最低点时的速度大小 v₂；\n（3）小球在最低点时绳的拉力大小 T。',
      answer: '（1）v₁ = 2 m/s；（2）v₂ = 2√5 m/s；（3）T = 30 N。',
      analysis: '（1）恰好通过最高点，绳拉力为零，重力提供向心力：mg = mv₁²/L，v₁ = √(gL) = √(10×0.4) = 2 m/s。\n（2）从最高点到最低点机械能守恒：½mv₁² + 2mgL = ½mv₂²，v₂² = v₁² + 4gL = 4 + 16 = 20，v₂ = 2√5 m/s ≈ 4.47 m/s。\n（3）最低点：T − mg = mv₂²/L = 0.5×20/0.4 = 25 N，T = 25 + 5 = 30 N（也等于 6mg）。',
      difficulty: 3,
      tags: ['竖直圆周临界', '轻绳模型']
    },
    {
      id: 'circular-comprehensive-9',
      type: 'short',
      stem: '质量分别为 m_A = 1 kg、m_B = 2 kg 的物块 A、B 用轻绳连接放在水平转盘上，轻绳过转轴，A、B 到转轴的距离分别为 r_A = 0.1 m、r_B = 0.2 m，两物块与转盘间动摩擦因数均为 μ = 0.5，最大静摩擦力等于滑动摩擦力，g 取 10 m/s²。转盘角速度缓慢增大。求：\n（1）轻绳刚要出现拉力时转盘的角速度 ω₁；\n（2）两物块恰好要相对转盘滑动时转盘的角速度 ω₂；\n（3）此时轻绳的拉力 T 和 A 所受摩擦力 f_A。',
      answer: '（1）ω₁ = 5 rad/s；（2）ω₂ = √30 rad/s；（3）T = 2 N，f_A = 5 N。',
      analysis: '（1）绳无拉力时，各自静摩擦力提供向心力。B 所需向心力先达到最大静摩擦：μm_Bg = m_Bω₁²r_B，ω₁ = √(μg/r_B) = √(0.5×10/0.2) = 5 rad/s；此时 A 的摩擦力 f_A = m_Aω₁²r_A = 2.5 N < μm_Ag = 5 N。\n（2）继续增大 ω，绳出现拉力 T，当 A 的摩擦力也达到最大时整体恰好滑动：对整体（绳拉力为内力）μm_Ag + μm_Bg = m_Aω₂²r_A + m_Bω₂²r_B，即 5 + 10 = (1×0.1 + 2×0.2)ω₂² = 0.5ω₂²，ω₂ = √30 rad/s ≈ 5.48 rad/s。\n（3）对 B：T + μm_Bg = m_Bω₂²r_B = 2×30×0.2 = 12 N，T = 12 − 10 = 2 N；对 A：f_A + T = m_Aω₂²r_A = 1×30×0.1 = 3 N，f_A = 1 N？注意方向：A 所需向心力为 3 N，绳拉力 T = 2 N 指向圆心，还需摩擦力 1 N？但前面整体列式得到 f_A = 5 N，方向应背离圆心？重新分析：若 B 有向外滑动趋势，绳拉 B 向圆心，同时绳拉 A 向外（背离圆心）！因此对 A：摩擦力（指向圆心）− T = m_Aω₂²r_A，f_A = 3 + 2 = 5 N（达到最大），方向指向圆心。对 B：摩擦力（指向圆心）+ T = 12 N，f_B = 10 N（最大）。整体：f_A + f_B = 15 N = (m_A r_A + m_B r_B)ω₂² = 0.5×30 = 15 N。所以 T = 2 N，f_A = 5 N。',
      difficulty: 3,
      tags: ['转盘临界', '圆周连接体'],
      source: '高考常考'
    }
  ],
  'planet-motion': [
    {
      id: 'planet-motion-7',
      type: 'single',
      stem: '月球绕地球公转的周期约为 27.3 天，轨道半径约为 3.84×10⁸ m。地球同步卫星的公转周期为 1 天，则同步卫星的轨道半径约为：',
      options: ['1.4×10⁷ m', '4.2×10⁷ m', '1.4×10⁸ m', '2.8×10⁸ m'],
      answer: 'B',
      analysis: '由开普勒第三定律 r³/T² = k（同一中心天体地球）：r同 = r月×(T同/T月)^(2/3) = 3.84×10⁸×(1/27.3)^(2/3) ≈ 3.84×10⁸×0.110 ≈ 4.2×10⁷ m，B 正确。',
      difficulty: 3,
      tags: ['周期定律']
    }
  ],
  gravitation: [
    {
      id: 'gravitation-7',
      type: 'single',
      stem: '两个质量均为 m 的小球固定，相距 L。在它们连线的中垂线上、距连线中点 h 处放一质量为 m₀ 的质点，则质点所受万有引力大小为（引力常量为 G）：',
      options: ['2Gmm₀/(h² + L²/4)', '2Gmm₀h/(h² + L²/4)^(3/2)', 'Gmm₀/(h² + L²/4)', 'Gmm₀h/(h² + L²/4)^(3/2)'],
      answer: 'B',
      analysis: '每个小球对质点的引力 F = Gmm₀/(h² + L²/4)，两引力大小相等，水平分量相互抵消，竖直分量相加：F合 = 2F·h/√(h² + L²/4) = 2Gmm₀h/(h² + L²/4)^(3/2)，B 正确。',
      difficulty: 3,
      tags: ['万有引力定律']
    }
  ],
  'gravitation-achievements': [
    {
      id: 'gravitation-achievements-7',
      type: 'single',
      stem: '两颗恒星组成双星系统，两星间距离为 L，公转周期为 T，引力常量为 G，则两星的总质量为：',
      options: ['4π²L³/(GT²)', '2π²L³/(GT²)', '4π²L²/(GT²)', 'GT²/(4π²L³)'],
      answer: 'A',
      analysis: '双星系统 G m₁m₂/L² = m₁ω²r₁ = m₂ω²r₂，r₁ + r₂ = L，得 G(m₁ + m₂)/L² = ω²L = 4π²L/T²，所以 m₁ + m₂ = 4π²L³/(GT²)，A 正确。',
      difficulty: 3,
      tags: ['双星模型', '天体质量']
    }
  ],
  spaceflight: [
    {
      id: 'spaceflight-7',
      type: 'single',
      stem: '卫星在半径为 r 的圆轨道上运行，要变轨到半径为 3r 的圆轨道上运行。卫星在原圆轨道与目标圆轨道上的线速度大小之比为：',
      options: ['3 : 1', '√3 : 1', '1 : √3', '9 : 1'],
      answer: 'B',
      analysis: '由 G Mm/r² = mv²/r 得 v = √(GM/r)，所以 v₁ : v₂ = √(3r/r) : 1 = √3 : 1，B 正确。卫星需在切点加速做离心运动进入转移轨道，到目标轨道切点再加速（或按具体轨道调整）。',
      difficulty: 3,
      tags: ['卫星变轨', '卫星运行规律']
    }
  ],
  relativity: [
    {
      id: 'relativity-7',
      type: 'single',
      stem: '一艘飞船以 0.6c 的速度相对地面匀速飞行，飞船上时钟测得经过的时间为 1 年，则地面上的观察者测得该过程经历的时间为：',
      options: ['0.8 年', '1 年', '1.25 年', '1.67 年'],
      answer: 'C',
      analysis: 'Δt = Δt₀/√(1 − v²/c²) = 1/√(1 − 0.6²) = 1/0.8 = 1.25 年，C 正确。',
      difficulty: 3,
      tags: ['时间延缓']
    }
  ],
  'gravitation-comprehensive': [
    {
      id: 'gravitation-comprehensive-7',
      type: 'single',
      stem: '双星系统中两星质量分别为 2m 和 m，相距 L，引力常量为 G，则双星系统的公转周期为：',
      options: ['2π√(L³/(3Gm))', '2π√(L³/(Gm))', '2π√(3L³/(Gm))', 'π√(L³/(3Gm))'],
      answer: 'A',
      analysis: '双星总质量 M = 3m，由 T = 2π√(L³/(G(m₁+m₂))) = 2π√(L³/(3Gm))，A 正确。',
      difficulty: 3,
      tags: ['双星模型']
    },
    {
      id: 'gravitation-comprehensive-8',
      type: 'short',
      stem: '两恒星组成双星系统，质量分别为 m₁ = 2m、m₂ = m，两星中心间距离为 L，在相互万有引力作用下绕连线上某点做匀速圆周运动，引力常量为 G。求：\n（1）两星的轨道半径 r₁、r₂；\n（2）双星系统的公转周期 T；\n（3）两星的线速度大小之比 v₁ : v₂。',
      answer: '（1）r₁ = L/3，r₂ = 2L/3；（2）T = 2π√(L³/(3Gm))；（3）v₁ : v₂ = 1 : 2。',
      analysis: '（1）双星角速度相同，m₁r₁ = m₂r₂，即 2m·r₁ = m·r₂，又 r₁ + r₂ = L，解得 r₁ = L/3，r₂ = 2L/3。\n（2）对 m₁：G·(2m·m)/L² = 2m·(4π²/T²)·(L/3)，得 2Gm/L² = 8π²L/(3T²)，T = 2π√(L³/(3Gm))。\n（3）v = ωr，ω 相同，v₁ : v₂ = r₁ : r₂ = 1 : 2。',
      difficulty: 3,
      tags: ['双星模型']
    },
    {
      id: 'gravitation-comprehensive-9',
      type: 'short',
      stem: '卫星在半径为 r 的圆轨道上绕地球运行，线速度大小为 v₁，周期为 T₁。现要使其进入半径为 3r 的圆轨道，需经过椭圆转移轨道。求：\n（1）卫星在半径 3r 圆轨道上的线速度 v₃ 与 v₁ 之比；\n（2）卫星在半径 r 圆轨道上和在半径 3r 圆轨道上分别应加速还是减速才能进入转移轨道；\n（3）椭圆转移轨道的周期 T转 与 T₁ 之比。',
      answer: '（1）v₁ : v₃ = √3 : 1；（2）在半径 r 圆轨道上需加速，在半径 3r 圆轨道上需减速；（3）T转 : T₁ = 2√2 : 1。',
      analysis: '（1）由 v = √(GM/r) 得 v₁ : v₃ = √(3r/r) : 1 = √3 : 1。\n（2）在半径 r 圆轨道上加速，所需向心力大于万有引力，做离心运动进入椭圆转移轨道；到达远地点（半径 3r 处）时速度小于该处圆轨道速度，需再加速进入半径 3r 圆轨道（从转移轨道看是加速）；若从 3r 圆轨道返回，则需减速做近心运动。按“低轨加速进入转移轨道、在高轨切点加速进入高轨圆轨道”的表述：在半径 r 圆轨道上加速；在转移轨道远地点需加速进入 3r 圆轨道（相对于 3r 圆轨道则是减速才能回到转移轨道）。\n（3）转移轨道半长轴 a = (r + 3r)/2 = 2r，由 a³/T² = k 得 T转/T₁ = (2r/r)^(3/2) = 2√2。',
      difficulty: 3,
      tags: ['卫星变轨'],
      source: '高考常考'
    }
  ],
  'work-power': [
    {
      id: 'work-power-7',
      type: 'single',
      stem: '质量 1000 kg 的机车额定功率为 60 kW，所受阻力恒为 2000 N，g 取 10 m/s²。当机车以恒定功率启动、速度为 10 m/s 时，其加速度大小为：',
      options: ['2 m/s²', '4 m/s²', '6 m/s²', '8 m/s²'],
      answer: 'B',
      analysis: 'P = Fv 得牵引力 F = P/v = 60000/10 = 6000 N；a = (F − f)/m = (6000 − 2000)/1000 = 4 m/s²，B 正确。',
      difficulty: 3,
      tags: ['机车启动']
    }
  ],
  'gravitational-potential': [
    {
      id: 'gravitational-potential-7',
      type: 'single',
      stem: '质量 2 kg 的物体从高 5 m 处以 10 m/s 的速度竖直上抛，g 取 10 m/s²，不计空气阻力，以抛出点所在水平面为零势能面，则物体到达最高点时重力势能的增加量为：',
      options: ['100 J', '200 J', '300 J', '400 J'],
      answer: 'B',
      analysis: '上升高度 h′ + h = v₀²/(2g) = 100/20 = 5 m；抛出点以上最大高度 H = 5 + 5 = 10 m；重力势能增加量 ΔE_p = mgH = 2×10×10 = 200 J（也等于初动能 ½mv₀² = 100 J 加上原重力势能 100 J），B 正确。',
      difficulty: 3,
      tags: ['重力势能', '重力做功']
    }
  ],
  'kinetic-energy': [
    {
      id: 'kinetic-energy-7',
      type: 'single',
      stem: '物块以 5 m/s 的初速度在粗糙水平面上滑行 2 m 后冲上光滑斜面，物块与水平面间动摩擦因数为 0.25，g 取 10 m/s²，则物块在斜面上能上升的最大高度为：',
      options: ['0.5 m', '0.75 m', '1.0 m', '1.25 m'],
      answer: 'B',
      analysis: '对全过程用动能定理：−μmgL − mgh = 0 − ½mv₀²，即 h = v₀²/(2g) − μL = 25/20 − 0.25×2 = 1.25 − 0.5 = 0.75 m，B 正确。',
      difficulty: 3,
      tags: ['动能定理', '多过程']
    }
  ],
  'mechanical-energy': [
    {
      id: 'mechanical-energy-7',
      type: 'single',
      stem: '一质量为 m 的物块从距竖直弹簧上端高 h 处由静止自由下落，物块与弹簧接触后继续向下运动，弹簧的最大压缩量为 x。弹簧劲度系数为 k，重力加速度为 g，不计空气阻力，则：',
      options: ['mg(h + x) = ½kx²', 'mgh = ½kx²', 'mgx = ½kx²', 'mg(h + x) = kx²'],
      answer: 'A',
      analysis: '从释放到弹簧压缩量最大（速度为零）的全过程，只有重力和弹簧弹力做功，系统机械能守恒，重力势能减少量等于弹簧弹性势能增加量：mg(h + x) = ½kx²，A 正确。',
      difficulty: 3,
      tags: ['弹簧系统', '机械能守恒定律']
    }
  ],
  'mechanical-energy-experiment': [
    {
      id: 'mechanical-energy-experiment-7',
      type: 'single',
      stem: '在“验证机械能守恒定律”实验中，打点周期为 0.02 s。纸带上某点 P 的相邻两点间距分别为 3.90 cm 和 4.30 cm，P 点距起始点 O 的高度差为 20.0 cm，g 取 9.8 m/s²，则 P 点速度和 gh 分别为：',
      options: ['2.05 m/s，1.96 m²/s²', '1.02 m/s，1.96 m²/s²', '2.05 m/s，0.98 m²/s²', '4.10 m/s，1.96 m²/s²'],
      answer: 'A',
      analysis: 'v_P = (0.0390 + 0.0430)/(2×0.02) = 0.082/0.04 = 2.05 m/s，½v_P² ≈ 2.10 m²/s²；gh = 9.8×0.200 = 1.96 m²/s²；在误差范围内两者相等，A 正确。',
      difficulty: 3,
      tags: ['瞬时速度', '验证机械能守恒']
    }
  ],
  'energy-comprehensive': [
    {
      id: 'energy-comprehensive-7',
      type: 'single',
      stem: '质量 1 kg 的滑块以 4 m/s 的初速度滑上静止在光滑水平面上的质量 1 kg 的木板，滑块与木板间动摩擦因数为 0.2，g 取 10 m/s²，滑块始终未滑离木板。则滑块与木板相对滑动的距离为：',
      options: ['1 m', '2 m', '4 m', '8 m'],
      answer: 'B',
      analysis: '系统动量守恒（水平方向合外力为零）：mv₀ = (m + M)v，v = 1×4/2 = 2 m/s；由能量守恒，摩擦生热 Q = ½mv₀² − ½(m+M)v² = 8 − 4 = 4 J；Q = μmg·Δx，Δx = 4/(0.2×1×10) = 2 m，B 正确。',
      difficulty: 3,
      tags: ['板块能量', '摩擦生热']
    },
    {
      id: 'energy-comprehensive-8',
      type: 'short',
      stem: '水平传送带长 L = 4 m，以 v = 4 m/s 的速度匀速运行。将质量 m = 1 kg 的物块无初速度轻放在传送带左端，物块与传送带间动摩擦因数 μ = 0.2，g 取 10 m/s²，物块可视为质点。求：\n（1）物块从左端运动到右端所用的时间；\n（2）物块在传送带上滑动过程中系统产生的内能 Q；\n（3）此过程中电动机多消耗的电能 ΔE电。',
      answer: '（1）t = 2 s；（2）Q = 8 J；（3）ΔE电 = 16 J。',
      analysis: '（1）物块加速度 a = μg = 2 m/s²，加速到带速所需时间 t₁ = v/a = 4/2 = 2 s，加速位移 x₁ = ½at₁² = ½×2×4 = 4 m = L，说明物块从左端到右端恰好一直匀加速到 4 m/s，t = 2 s。\n（2）传送带位移 x带 = vt = 4×2 = 8 m，相对位移 Δx = x带 − x₁ = 8 − 4 = 4 m；摩擦力 f = μmg = 0.2×1×10 = 2 N，Q = fΔx = 2×4 = 8 J。\n（3）物块动能增加 ΔE_k = ½mv² = ½×1×4² = 8 J，电动机多消耗的电能 ΔE电 = ΔE_k + Q = 8 + 8 = 16 J。',
      difficulty: 3,
      tags: ['传送带能量', '摩擦生热'],
      source: '高考常考'
    },
    {
      id: 'energy-comprehensive-9',
      type: 'short',
      stem: '质量 m = 2 kg 的物块从高 h = 0.8 m 的光滑斜面顶端由静止滑下，进入水平面后滑行距离 d = 2 m 后压缩一轻弹簧，物块与水平面间动摩擦因数 μ = 0.2，弹簧劲度系数 k = 400 N/m，g 取 10 m/s²。求：\n（1）物块滑到斜面底端时的速度大小 v；\n（2）弹簧被压缩到最短时弹簧的弹性势能 E_p；\n（3）弹簧的最大压缩量 x。',
      answer: '（1）v = 4 m/s；（2）E_p = 8 J；（3）x = 0.2 m。',
      analysis: '（1）斜面光滑，机械能守恒：mgh = ½mv²，v = √(2gh) = √(2×10×0.8) = 4 m/s。\n（2）从斜面顶端到弹簧压缩最短，由能量守恒：mgh = μmgd + E_p，E_p = 2×10×0.8 − 0.2×2×10×2 = 16 − 8 = 8 J。\n（3）E_p = ½kx²，x = √(2E_p/k) = √(2×8/400) = √0.04 = 0.2 m。',
      difficulty: 3,
      tags: ['弹簧系统', '多过程', '能量守恒'],
      source: '高考常考'
    }
  ]
}
