import type { Exercise } from '../../core/types'

/**
 * 初中数学七年级上册 第四章 整式的加减：4 个小节各 4 题，共 16 题。
 * 与例题精讲 4 个标签页考点一一呼应，全部带「重点题型」标签。
 */
export const exercisesCoachJ4: Record<string, Exercise[]> = {
  'jm-monomial': [
    {
      id: 'jm-monomial-c1',
      type: 'single',
      stem: '单项式 -5x²y³/6 的系数和次数分别是（　　）。',
      options: ['5/6，5', '-5/6，5', '-5/6，6', '-5，5'],
      answer: 'B',
      analysis:
        '单项式的系数是数字因数，包括符号，所以 -5x²y³/6 的系数是 -5/6；次数是所有字母的指数之和，x 的指数是 2，y 的指数是 3，次数为 2 + 3 = 5。分母 6 属于系数部分，不参与次数计算。因此选 B。',
      source: '广东中考改编',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'jm-monomial-c2',
      type: 'multiple',
      stem: '下列关于单项式、多项式与整式的说法中，正确的是（　　）（多选）。',
      options: [
        '单项式 -a²b 的系数是 -1，次数是 3',
        '多项式 x³ - 2x + 1 是三次三项式，常数项是 1',
        '1/x + 2 是多项式',
        '单独一个数 0 也是单项式'
      ],
      answer: 'ABD',
      analysis:
        '-a²b 的系数是 -1，次数为 2 + 1 = 3，A 正确；x³ - 2x + 1 共三项，最高次项 x³ 的次数是 3，常数项为 1，是三次三项式，B 正确；1/x + 2 的分母含字母 x，不是整式，更不是多项式，C 错误；单独的一个数或字母也是单项式，0 是单项式，D 正确。所以选 ABD。',
      source: '广州模拟改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'jm-monomial-c3',
      type: 'fill',
      stem: '多项式 3x²y - 2xy² + x - 5 的次数是____。',
      answer: '3',
      accept: ['3', '三', '3次', '三次'],
      analysis:
        '多项式的次数是次数最高项的次数。各项次数分别为：3x²y 的次数是 2 + 1 = 3，-2xy² 的次数是 1 + 2 = 3，x 的次数是 1，-5 的次数是 0。最高次数为 3，所以这个多项式的次数是 3。',
      source: '期末统考改编',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'jm-monomial-c4',
      type: 'short',
      stem:
        '（1）指出单项式 -4x²y³ 的系数和次数；（2）指出多项式 2a³b - a² + 3a - 1 的次数、项数和常数项；（3）若单项式 3x^m y² 的次数是 6，求 m 的值。',
      answer:
        '（1）-4x²y³ 的系数是 -4，次数是 2 + 3 = 5。（2）多项式 2a³b - a² + 3a - 1 共有 4 项，最高次项 2a³b 的次数是 3 + 1 = 4，所以它是四次四项式，常数项是 -1。（3）由单项式 3x^m y² 的次数是 6，得 m + 2 = 6，解得 m = 4。',
      autoGradable: false,
      analysis:
        '第（1）问按定义取数字因数连同符号作系数，字母指数相加得次数；第（2）问按符号拆项，最高次项的次数决定多项式的次数，不含字母的项是常数项且要带符号；第（3）问根据“所有字母指数之和等于次数”列方程 m + 2 = 6 求解。',
      source: '深圳中考改编',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  'jm-like-terms': [
    {
      id: 'jm-like-terms-c1',
      type: 'single',
      stem: '下列各组式子中，是同类项的是（　　）。',
      options: [
        '3a²b 与 -2ab²',
        '-5xy 与 2yx',
        '2x³ 与 2y³',
        '4a² 与 4a³'
      ],
      answer: 'B',
      analysis:
        '同类项要求所含字母相同，且相同字母的指数也分别相同。-5xy 与 2yx 都含 x、y，x 的指数都是 1，y 的指数都是 1，只是字母顺序不同，是同类项，B 正确；A 中 a、b 的指数不同，C、D 所含字母或指数不同，都不是同类项。故选 B。',
      source: '广东中考改编',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'jm-like-terms-c2',
      type: 'multiple',
      stem: '下列化简或说法中，正确的是（　　）（多选）。',
      options: [
        '3x - 5x = -2x',
        '2a²b + 3ab² = 5a²b²',
        '-4m²n + 4m²n = 0',
        '若 2x^a y² 与 -3x³ y^b 是同类项，则 a = 3，b = 2'
      ],
      answer: 'ACD',
      analysis:
        '3x - 5x = (3 - 5)x = -2x，A 正确；2a²b 与 3ab² 相同字母的指数不同，不是同类项，不能合并，B 错误；-4m²n 与 4m²n 是同类项，系数相加为 0，结果为 0，C 正确；由同类项定义得 a = 3，b = 2，D 正确。所以选 ACD。',
      source: '深圳模拟改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'jm-like-terms-c3',
      type: 'fill',
      stem: '合并同类项：5a² - 3a - 2a² + 4a = ____。',
      answer: '3a²+a',
      accept: ['3a²+a', '3a^2+a', 'a+3a²', 'a+3a^2'],
      analysis:
        '把同类项分组：5a² - 2a² = (5 - 2)a² = 3a²，-3a + 4a = (-3 + 4)a = a。合并同类项时只把系数相加，字母和字母的指数保持不变，所以结果为 3a² + a。',
      source: '期末统考改编',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'jm-like-terms-c4',
      type: 'short',
      stem:
        '（1）判断 3x²y 与 -5yx² 是否为同类项，并说明理由；（2）合并同类项：2m² - 3mn + 4m² + 5mn - 1；（3）若 -2x^m y³ 与 5x² y^n 是同类项，求 m + n 的值。',
      answer:
        '（1）是同类项。因为两项都含字母 x、y，且 x 的指数都是 2，y 的指数都是 1，同类项与系数和字母排列顺序无关。（2）2m² + 4m² = 6m²，-3mn + 5mn = 2mn，常数项为 -1，所以原式 = 6m² + 2mn - 1。（3）由同类项定义得 m = 2，n = 3，所以 m + n = 5。',
      autoGradable: false,
      analysis:
        '第（1）问抓住同类项的两个条件：所含字母相同、相同字母的指数分别相同，与系数无关；第（2）问先找同类项再合并，系数连同符号相加，字母和指数不变；第（3）问由相同字母的指数分别相等求出 m、n，再求和。',
      source: '广州中考改编',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  'jm-bracket': [
    {
      id: 'jm-bracket-c1',
      type: 'single',
      stem: '化简 (3a - 2b) - (a - 3b) 的结果是（　　）。',
      options: ['2a - 5b', '4a + b', '2a + b', '2a - b'],
      answer: 'C',
      analysis:
        '两个多项式相减，减式的每一项都要变号：(3a - 2b) - (a - 3b) = 3a - 2b - a + 3b。合并同类项得 (3 - 1)a + (-2 + 3)b = 2a + b，所以选 C。',
      source: '广东中考改编',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'jm-bracket-c2',
      type: 'multiple',
      stem: '下列去括号或化简中，正确的是（　　）（多选）。',
      options: [
        '-(a - b + c) = -a + b - c',
        '2(x - 3y) = 2x - 3y',
        '(3m² - 2m) - (m² - 2m) = 2m²',
        'a - (b - c) = a - b - c'
      ],
      answer: 'AC',
      analysis:
        '括号前是负号，去括号后括号内每一项都变号，-(a - b + c) = -a + b - c，A 正确；2(x - 3y) 要用分配律乘遍每一项，得 2x - 6y，B 错误；(3m² - 2m) - (m² - 2m) = 3m² - 2m - m² + 2m = 2m²，C 正确；a - (b - c) = a - b + c，D 错误。所以选 AC。',
      source: '名校期末改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'jm-bracket-c3',
      type: 'fill',
      stem: '化简：3(x² - 2x) - (x² - 5x) = ____。',
      answer: '2x²-x',
      accept: ['2x²-x', '2x^2-x', '-x+2x²', '-x+2x^2'],
      analysis:
        '先用分配律去括号：3(x² - 2x) = 3x² - 6x，-(x² - 5x) = -x² + 5x。所以原式 = 3x² - 6x - x² + 5x，合并同类项得 2x² - x。',
      source: '广东模拟改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'jm-bracket-c4',
      type: 'short',
      stem:
        '（1）去括号并合并同类项：4a - 2(a - 3b) - (2a - b)；（2）计算：(3x² - xy + 2y²) - (2x² + xy - y²)；（3）一个长方形的长为 (2x + 3)，宽为 (x - 1)，求这个长方形的周长（用含 x 的式子表示并化简）。',
      answer:
        '（1）原式 = 4a - 2a + 6b - 2a + b = (4 - 2 - 2)a + (6 + 1)b = 7b。（2）原式 = 3x² - xy + 2y² - 2x² - xy + y² = x² - 2xy + 3y²。（3）周长 = 2[(2x + 3) + (x - 1)] = 2(3x + 2) = 6x + 4。',
      autoGradable: false,
      analysis:
        '第（1）问注意 -2(a - 3b) 要用分配律乘遍两项，-(2a - b) 去括号后各项变号，最后合并同类项；第（2）问减式整体变号后再合并同类项；第（3）问先根据长方形周长公式列出含括号的式子，再由内到外去括号、合并同类项。',
      source: '深圳中考改编',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  'jm-topic-poly': [
    {
      id: 'jm-topic-poly-c1',
      type: 'single',
      stem: '先化简，再求值：(x² - 2xy) - 2(x² - 3xy)，其中 x = 2，y = -1，结果是（　　）。',
      options: ['-4', '4', '-12', '12'],
      answer: 'C',
      analysis:
        '先化简：(x² - 2xy) - 2(x² - 3xy) = x² - 2xy - 2x² + 6xy = -x² + 4xy。当 x = 2，y = -1 时，原式 = -2² + 4×2×(-1) = -4 - 8 = -12，所以选 C。',
      source: '广东中考改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'jm-topic-poly-c2',
      type: 'multiple',
      stem: '下列结论中，正确的是（　　）（多选）。',
      options: [
        '若 (x² + ax - 3) - (bx² - 2x + 1) 的值与 x 的取值无关，则 a = -2，b = 1',
        '若 A = 2x² - 3x + 1，B = -x² + 4x - 2，则 2A - B = 5x² - 10x + 4',
        '若 A - B = 2x² + x - 3，B = x² - 2x + 1，则 A = 3x² - x - 2',
        '若 (x² + ax - 2y + 3) - (bx² - 2x + 5) 的值与 x 的取值无关，则 a = 2，b = 1'
      ],
      answer: 'ABC',
      analysis:
        'A 中化简得 (1 - b)x² + (a + 2)x - 4，与 x 无关则 1 - b = 0、a + 2 = 0，得 b = 1、a = -2，正确；B 中 2A - B = 2(2x² - 3x + 1) - (-x² + 4x - 2) = 4x² - 6x + 2 + x² - 4x + 2 = 5x² - 10x + 4，正确；C 中 A = (A - B) + B = (2x² + x - 3) + (x² - 2x + 1) = 3x² - x - 2，正确；D 中化简得 (1 - b)x² + (a + 2)x - 2y - 2，应与 A 同解 a = -2、b = 1，D 错误。所以选 ABC。',
      source: '东莞模拟改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'jm-topic-poly-c3',
      type: 'fill',
      stem: '若多项式 (2x² + ax - 4) - (bx² - 3x + 1) 的值与 x 的取值无关，则 a + b = ____。',
      answer: '-1',
      accept: ['-1', '−1', '负1', '-1.0'],
      analysis:
        '先化简：(2x² + ax - 4) - (bx² - 3x + 1) = (2 - b)x² + (a + 3)x - 5。因为多项式的值与 x 的取值无关，所以含 x 的项的系数都为 0，即 2 - b = 0 且 a + 3 = 0，解得 b = 2，a = -3，所以 a + b = -3 + 2 = -1。',
      source: '佛山模拟改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'jm-topic-poly-c4',
      type: 'short',
      stem:
        '（1）先化简，再求值：2(a² - 2ab) - 3(a² - ab)，其中 a = -1，b = 3；（2）已知 A = 3x² - 2x + 1，B = x² + 4x - 3，求 A - 2B，并求当 x = -2 时 A - 2B 的值；（3）若关于 x 的多项式 (mx² - 3x + 2) - (2x² + nx - 1) 的值与 x 的取值无关，求 m、n 的值。',
      answer:
        '（1）原式 = 2a² - 4ab - 3a² + 3ab = -a² - ab。当 a = -1，b = 3 时，原式 = -(-1)² - (-1)×3 = -1 + 3 = 2。（2）A - 2B = (3x² - 2x + 1) - 2(x² + 4x - 3) = 3x² - 2x + 1 - 2x² - 8x + 6 = x² - 10x + 7。当 x = -2 时，原式 = (-2)² - 10×(-2) + 7 = 4 + 20 + 7 = 31。（3）原式 = (m - 2)x² + (-3 - n)x + 3。因为值与 x 的取值无关，所以 m - 2 = 0，-3 - n = 0，解得 m = 2，n = -3。',
      autoGradable: false,
      analysis:
        '第（1）问先按分配律去括号、合并同类项，再把 a、b 的值代入，注意负数乘方和符号；第（2）问把 B 看作整体乘 2 后相减，减式各项变号，再代入求值；第（3）问先化简成关于 x 的多项式，令含 x 的各项系数均为 0 列方程求 m、n。',
      source: '期末统考改编',
      difficulty: 3,
      tags: ['重点题型']
    }
  ]
}
