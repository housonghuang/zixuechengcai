import type { Chapter } from '../../core/types'

export const chapter1: Chapter = {
  id: 's1',
  title: '第一章 空间向量与立体几何',
  summary: '用空间向量统一处理立体几何中的平行、垂直、距离与夹角问题，掌握基底表示、坐标运算与法向量方法。',
  lessons: [
    {
      id: 'space-vector-ops',
      title: '空间向量及其运算',
      body: `## 空间向量及其运算

### 1. 空间向量的概念
在空间中，既有大小又有方向的量叫做**空间向量**。向量的大小叫做向量的模，记作 $|\\vec{a}|$。
- 零向量：模为 $0$ 的向量，记作 $\\vec{0}$，方向任意；
- 单位向量：模为 $1$ 的向量；
- 相反向量：模相等、方向相反的向量，$\\vec{a}$ 的相反向量为 $-\\vec{a}$；
- 相等向量：模相等且方向相同的向量；空间向量可以平移，平移后仍表示同一向量。

### 2. 空间向量的线性运算
- **加法**：三角形法则 $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$；平行四边形法则以同起点的两向量为邻边。
- **减法**：$\\overrightarrow{AB}-\\overrightarrow{AC}=\\overrightarrow{CB}$（共起点，连终点，指向被减向量）。
- **数乘**：$\\lambda\\vec{a}$ 仍为向量，$|\\lambda\\vec{a}|=|\\lambda||\\vec{a}|$，$\\lambda>0$ 时同向，$\\lambda<0$ 时反向，$\\lambda=0$ 时为零向量。
- 运算律与平面向量相同：加法交换律、结合律，数乘分配律。

### 3. 共线与共面
- **共线向量定理**：对空间两个向量 $\\vec{a},\\vec{b}$（$\\vec{a}\\ne\\vec{0}$），$\\vec{a}\\parallel\\vec{b}\\iff$ 存在唯一实数 $\\lambda$，使 $\\vec{b}=\\lambda\\vec{a}$。三点 $A,B,P$ 共线 $\\iff\\overrightarrow{AP}=\\lambda\\overrightarrow{AB}$。
- **共面向量定理**：若 $\\vec{a},\\vec{b}$ 不共线，则向量 $\\vec{p}$ 与 $\\vec{a},\\vec{b}$ 共面 $\\iff$ 存在唯一有序实数组 $(x,y)$，使 $\\vec{p}=x\\vec{a}+y\\vec{b}$。
- **四点共面**：$P,A,B,C$ 四点共面 $\\iff\\overrightarrow{PA}=x\\overrightarrow{PB}+y\\overrightarrow{PC}$；若 $O$ 为空间任一点，则 $\\overrightarrow{OP}=x\\overrightarrow{OA}+y\\overrightarrow{OB}+z\\overrightarrow{OC}$ 且 $x+y+z=1$。

### 4. 空间向量的数量积
已知两个非零向量 $\\vec{a},\\vec{b}$，它们的夹角 $\\theta\\in[0,\\pi]$，定义
$$\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos\\theta$$
运算律：$\\vec{a}\\cdot\\vec{b}=\\vec{b}\\cdot\\vec{a}$，$(\\lambda\\vec{a})\\cdot\\vec{b}=\\lambda(\\vec{a}\\cdot\\vec{b})$，$(\\vec{a}+\\vec{b})\\cdot\\vec{c}=\\vec{a}\\cdot\\vec{c}+\\vec{b}\\cdot\\vec{c}$。
常用结论：$\\vec{a}\\cdot\\vec{a}=|\\vec{a}|^2$，$\\cos\\theta=\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$，$\\vec{a}\\perp\\vec{b}\\iff\\vec{a}\\cdot\\vec{b}=0$（$\\vec{a},\\vec{b}\\ne\\vec{0}$），
$|\\vec{a}\\pm\\vec{b}|^2=|\\vec{a}|^2\\pm2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2$。数量积不满足结合律。

### 5. 典型题型与典型例题
常见题型：① 用已知向量表示未知向量（如平行六面体中的体对角线）；② 判定共线、共面；③ 用数量积求夹角、模与垂直关系。

**典型例题 1**：在平行六面体 $ABCD-A_1B_1C_1D_1$ 中，设 $\\overrightarrow{AB}=\\vec{a}$，$\\overrightarrow{AD}=\\vec{b}$，$\\overrightarrow{AA_1}=\\vec{c}$，求 $\\overrightarrow{AC_1}$ 与 $\\overrightarrow{BD_1}$。
解：$\\overrightarrow{AC_1}=\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CC_1}=\\vec{a}+\\vec{b}+\\vec{c}$；
$\\overrightarrow{BD_1}=\\overrightarrow{BA}+\\overrightarrow{AD}+\\overrightarrow{DD_1}=-\\vec{a}+\\vec{b}+\\vec{c}$。

**典型例题 2**：已知 $|\\vec{a}|=2$，$|\\vec{b}|=2$，$|\\vec{c}|=3$，$\\vec{a}\\perp\\vec{b}$，$\\vec{c}$ 与 $\\vec{a},\\vec{b}$ 均成 $60^\\circ$ 角，求 $|\\vec{a}+\\vec{b}+\\vec{c}|$。
解：$\\vec{a}\\cdot\\vec{b}=0$，$\\vec{a}\\cdot\\vec{c}=2\\times3\\times\\frac12=3$，$\\vec{b}\\cdot\\vec{c}=3$，所以 $|\\vec{a}+\\vec{b}+\\vec{c}|^2=4+4+9+0+6+6=29$，故所求为 $\\sqrt{29}$。

> ⚠️ **易错**：向量夹角范围是 $[0,\\pi]$，数量积 $(\\vec{a}\\cdot\\vec{b})\\vec{c}\\ne\\vec{a}(\\vec{b}\\cdot\\vec{c})$；由 $\\vec{a}\\cdot\\vec{b}>0$ 推出夹角为锐角仍需排除同向；共面向量定理必须先保证 $\\vec{a},\\vec{b}$ 不共线。

> 📌 **典型例题**：空间向量线性运算、共面判定与数量积求模的动画、答案解析与方法提炼，见下方「空间向量及其运算 · 例题精讲」。

> 🎯 **高考常考**：用基底表示空间向量、共线与共面判定、数量积求夹角与模，是立体几何向量法的基础。`
    },
    {
      id: 'space-vector-basis',
      title: '空间向量基本定理',
      body: `## 空间向量基本定理

### 1. 空间向量基本定理
如果三个向量 $\\vec{a},\\vec{b},\\vec{c}$ **不共面**，那么对空间任一向量 $\\vec{p}$，存在唯一的有序实数组 $(x,y,z)$，使
$$\\vec{p}=x\\vec{a}+y\\vec{b}+z\\vec{c}$$
其中 $\\{\\vec{a},\\vec{b},\\vec{c}\\}$ 叫做空间的一个**基底**。基底不唯一，但一旦选定，同一向量的分解系数是唯一的。
- 若 $\\vec{a},\\vec{b},\\vec{c}$ 不共面，$x\\vec{a}+y\\vec{b}+z\\vec{c}=\\vec{0}\\iff x=y=z=0$。
- 判断三个向量能否构成基底：看它们是否**共面**。若其中一个可以表示成另外两个的组合（或存在不全为零的系数使 $x\\vec{a}+y\\vec{b}+z\\vec{c}=\\vec{0}$），则不能构成基底。

### 2. 正交分解与单位正交基底
若基底的三个向量两两垂直，且模都为 $1$，则称为**单位正交基底**，通常记作 $\\{\\vec{i},\\vec{j},\\vec{k}\\}$。把向量沿三个两两垂直的方向分解，叫做**正交分解**，这是建立空间直角坐标系的理论依据。

### 3. 用基底表示空间向量
平行六面体中，若 $\\overrightarrow{AB}=\\vec{a}$，$\\overrightarrow{AD}=\\vec{b}$，$\\overrightarrow{AA_1}=\\vec{c}$，则
$$\\overrightarrow{AC_1}=\\vec{a}+\\vec{b}+\\vec{c},\\quad \\overrightarrow{BD_1}=-\\vec{a}+\\vec{b}+\\vec{c},\\quad \\overrightarrow{A_1B}=-\\vec{a}-\\vec{c}$$
一般的空间多边形路径，按“首尾相接、合成位移”逐段相加即可。

### 4. 典型题型与典型例题
常见题型：① 用基底表示图中的未知向量；② 判断三个向量能否构成基底或证明四点共面；③ 利用 $x+y+z=1$ 求参数。

**典型例题 1**：已知四面体 $OABC$ 中，$\\overrightarrow{OA}=\\vec{a}$，$\\overrightarrow{OB}=\\vec{b}$，$\\overrightarrow{OC}=\\vec{c}$，$M$ 为 $BC$ 的中点，$G$ 为 $\\triangle ABC$ 的重心，用 $\\vec{a},\\vec{b},\\vec{c}$ 表示 $\\overrightarrow{OM}$ 与 $\\overrightarrow{OG}$。
解：$\\overrightarrow{OM}=\\overrightarrow{OB}+\\overrightarrow{BM}=\\vec{b}+\\frac12(\\vec{c}-\\vec{b})=\\frac12\\vec{b}+\\frac12\\vec{c}$；
$\\overrightarrow{OG}=\\overrightarrow{OA}+\\overrightarrow{AG}=\\vec{a}+\\frac23\\overrightarrow{AM}=\\vec{a}+\\frac23\\left(\\frac{\\vec{b}+\\vec{c}}{2}-\\vec{a}\\right)=\\frac13(\\vec{a}+\\vec{b}+\\vec{c})$。

**典型例题 2**：已知 $\\vec{p}=\\vec{a}+\\vec{b}$，$\\vec{q}=\\vec{b}+\\vec{c}$，$\\vec{r}=\\vec{c}+\\vec{a}$，判断 $\\vec{p},\\vec{q},\\vec{r}$ 是否共面。
解：若 $x\\vec{p}+y\\vec{q}+z\\vec{r}=\\vec{0}$，则 $(x+z)\\vec{a}+(x+y)\\vec{b}+(y+z)\\vec{c}=\\vec{0}$。由 $\\{\\vec{a},\\vec{b},\\vec{c}\\}$ 不共面得 $x+z=0$，$x+y=0$，$y+z=0$，解得 $x=y=z=0$，故 $\\vec{p},\\vec{q},\\vec{r}$ 不共面。

**典型例题 3**：已知 $A,B,C,M$ 四点共面，$O$ 为空间任一点，$\\overrightarrow{OM}=x\\overrightarrow{OA}+y\\overrightarrow{OB}+\\frac13\\overrightarrow{OC}$，则 $x+y=$？
解：由四点共面且 $O$ 在平面外，系数和为 $1$，得 $x+y+\\frac13=1$，所以 $x+y=\\frac23$。

> ⚠️ **易错**：把“向量共面”与“四点共面”混淆；使用 $x+y+z=1$ 时忘记前提“四点共面且 $O$ 不在该平面内”；三个向量中有两个共线时，它们与第三个向量一定共面，不能构成基底。

> 📌 **典型例题**：用基底表示向量、三向量共面与四点共面的交互演示、答案解析与方法提炼，见下方「空间向量基本定理 · 例题精讲」。

> 🎯 **高考常考**：用基底表示空间向量、判断基底或共面、用共面条件求参数，是空间向量解题的第一步。`
    },
    {
      id: 'space-vector-coord',
      title: '空间向量及其运算的坐标表示',
      body: `## 空间向量及其运算的坐标表示

### 1. 空间直角坐标系与点的坐标
以原点 $O$ 为公共原点，建立两两垂直的 $x,y,z$ 轴，得到空间直角坐标系 $Oxyz$。点 $P$ 的坐标为 $(x,y,z)$，对应向量 $\\overrightarrow{OP}=(x,y,z)$。两点 $A(x_1,y_1,z_1)$，$B(x_2,y_2,z_2)$，则
$$\\overrightarrow{AB}=(x_2-x_1,\\ y_2-y_1,\\ z_2-z_1)$$

### 2. 坐标运算
设 $\\vec{a}=(x_1,y_1,z_1)$，$\\vec{b}=(x_2,y_2,z_2)$，则
- $\\vec{a}\\pm\\vec{b}=(x_1\\pm x_2,\\ y_1\\pm y_2,\\ z_1\\pm z_2)$；
- $\\lambda\\vec{a}=(\\lambda x_1,\\lambda y_1,\\lambda z_1)$；
- $\\vec{a}\\cdot\\vec{b}=x_1x_2+y_1y_2+z_1z_2$；
- $|\\vec{a}|=\\sqrt{x_1^2+y_1^2+z_1^2}$；
- $\\cos\\theta=\\dfrac{x_1x_2+y_1y_2+z_1z_2}{\\sqrt{x_1^2+y_1^2+z_1^2}\\sqrt{x_2^2+y_2^2+z_2^2}}$；
- $\\vec{a}\\perp\\vec{b}\\iff x_1x_2+y_1y_2+z_1z_2=0$。

### 3. 平行与共面
- $\\vec{a}\\parallel\\vec{b}$（$\\vec{b}\\ne\\vec{0}$）$\\iff\\vec{a}=\\lambda\\vec{b}$，坐标对应成比例（注意零分量情形，不能简单写比例）。
- 三个向量 $\\vec{a},\\vec{b},\\vec{c}$ 共面 $\\iff$ 存在不全为零的 $x,y,z$ 使 $x\\vec{a}+y\\vec{b}+z\\vec{c}=\\vec{0}$，可通过解线性方程组或验证 $\\vec{c}=x\\vec{a}+y\\vec{b}$ 判断。
- 中点坐标：$A,B$ 中点为 $\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2},\\dfrac{z_1+z_2}{2}\\right)$；$\\triangle ABC$ 重心为 $\\left(\\dfrac{x_A+x_B+x_C}{3},\\dfrac{y_A+y_B+y_C}{3},\\dfrac{z_A+z_B+z_C}{3}\\right)$。

### 4. 典型题型与典型例题
常见题型：① 坐标运算求模与夹角；② 由垂直、平行条件求参数；③ 用坐标判断三角形形状或证明垂直。

**典型例题 1**：已知 $\\vec{a}=(1,2,-1)$，$\\vec{b}=(-2,1,0)$，求 $|\\vec{a}+\\vec{b}|$，$\\vec{a}\\cdot\\vec{b}$ 与 $\\vec{a},\\vec{b}$ 夹角的余弦值。
解：$\\vec{a}+\\vec{b}=(-1,3,-1)$，故 $|\\vec{a}+\\vec{b}|=\\sqrt{1+9+1}=\\sqrt{11}$；
$\\vec{a}\\cdot\\vec{b}=-2+2+0=0$，所以 $\\vec{a}\\perp\\vec{b}$，夹角为 $90^\\circ$，余弦值为 $0$。

**典型例题 2**：已知 $\\vec{a}=(2,-1,3)$，$\\vec{b}=(1,2,x)$，若 $\\vec{a}\\perp\\vec{b}$，求 $x$；若 $\\vec{a}\\parallel\\vec{b}$，判断是否可能。
解：$\\vec{a}\\perp\\vec{b}\\iff 2-2+3x=0\\Rightarrow x=0$；而 $2/1=-1/2$ 不成立，故不存在 $x$ 使 $\\vec{a}\\parallel\\vec{b}$。

**典型例题 3**：在正方体 $ABCD-A_1B_1C_1D_1$ 中，棱长为 $1$，以 $D$ 为原点，$DA,DC,DD_1$ 为坐标轴，求 $A_1C$ 与 $B_1D$ 所成角的余弦值。
解：各点坐标 $D(0,0,0)$，$A_1(1,0,1)$，$C(0,1,0)$，$B_1(1,1,1)$，$\\overrightarrow{A_1C}=(-1,1,-1)$，$\\overrightarrow{B_1D}=(-1,-1,-1)$，数量积为 $1-1+1=1$，模均为 $\\sqrt3$，故所成角余弦值为 $\\frac{1}{3}$。

> ⚠️ **易错**：向量坐标是“终点坐标减起点坐标”，不要写成加法；由坐标成比例判断平行时要单独考虑零向量与含零坐标的情况；异面直线所成角的余弦值取绝对值，范围是 $(0,\\frac{\\pi}{2}]$。

> 📌 **典型例题**：坐标运算求模与夹角、垂直平行条件及正方体中的坐标法，见下方「空间向量及其运算的坐标表示 · 例题精讲」。

> 🎯 **高考常考**：建系后用坐标求模、夹角、垂直与平行，是立体几何大题的标准起点。`
    },
    {
      id: 'space-vector-apply',
      title: '空间向量的应用',
      body: `## 空间向量的应用

### 1. 方向向量与法向量
- **直线的方向向量**：与直线 $l$ 平行或共线的非零向量 $\\vec{u}$。若 $P$ 在 $l$ 上，则 $Q\\in l\\iff\\overrightarrow{PQ}=t\\vec{u}$。
- **平面的法向量**：与平面 $\\alpha$ 垂直的非零向量 $\\vec{n}$。若 $A,B,C$ 在平面内且不共线，则 $\\vec{n}\\perp\\overrightarrow{AB}$，$\\vec{n}\\perp\\overrightarrow{AC}$，即 $\\vec{n}\\cdot\\overrightarrow{AB}=0$ 且 $\\vec{n}\\cdot\\overrightarrow{AC}=0$。求法向量：设 $\\vec{n}=(x,y,z)$，列两个方程，令其中一个未知数为 $1$（或合适数）求得一组非零解。

### 2. 用向量判断位置关系
设直线 $l$ 的方向向量为 $\\vec{u}$，平面 $\\alpha,\\beta$ 的法向量分别为 $\\vec{n}_1,\\vec{n}_2$：
| 关系 | 向量条件 |
|---|---|
| $l\\parallel\\alpha$（$l\\not\\subset\\alpha$） | $\\vec{u}\\cdot\\vec{n}_1=0$ |
| $l\\perp\\alpha$ | $\\vec{u}\\parallel\\vec{n}_1$ |
| $\\alpha\\parallel\\beta$ | $\\vec{n}_1\\parallel\\vec{n}_2$ |
| $\\alpha\\perp\\beta$ | $\\vec{n}_1\\cdot\\vec{n}_2=0$ |

### 3. 空间距离
- 点到平面距离：$P$ 到平面 $\\alpha$ 的距离 $d=\\dfrac{|\\overrightarrow{AP}\\cdot\\vec{n}|}{|\\vec{n}|}$（$A\\in\\alpha$）。
- 点到直线距离：$P$ 到直线 $l$（方向向量 $\\vec{u}$，$A\\in l$）的距离 $d=\\sqrt{|\\overrightarrow{AP}|^2-\\left(\\dfrac{\\overrightarrow{AP}\\cdot\\vec{u}}{|\\vec{u}|}\\right)^2}$。
- 两平行平面间距离：转化为其中一个平面上任一点到另一平面的距离。

### 4. 空间角
- **异面直线所成角** $\\theta\\in(0,\\frac{\\pi}{2}]$：$\\cos\\theta=\\dfrac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|}$。
- **直线与平面所成角** $\\theta\\in[0,\\frac{\\pi}{2}]$：$\\sin\\theta=\\dfrac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$。
- **二面角** $\\theta\\in[0,\\pi]$：设两半平面法向量夹角为 $\\varphi$，$|\\cos\\varphi|=\\dfrac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$，再结合图形判断 $\\theta$ 与 $\\varphi$ 相等还是互补（锐二面角取 $|\\cos|$，钝二面角取负值）。

### 5. 典型题型与典型例题
**典型例题 1**：在棱长为 $2$ 的正方体 $ABCD-A_1B_1C_1D_1$ 中，求点 $B_1$ 到平面 $A_1BD$ 的距离。
解：以 $D$ 为原点，$DA,DC,DD_1$ 为坐标轴，则 $B(2,2,0)$，$A_1(2,0,2)$，$B_1(2,2,2)$。$\\overrightarrow{DA_1}=(2,0,2)$，$\\overrightarrow{DB}=(2,2,0)$，设平面 $A_1BD$ 的法向量 $\\vec{n}=(x,y,z)$，由 $2x+2z=0$，$2x+2y=0$，取 $x=1$ 得 $\\vec{n}=(1,-1,-1)$。$\\overrightarrow{DB_1}=(2,2,2)$，距离 $d=\\dfrac{|\\overrightarrow{DB_1}\\cdot\\vec{n}|}{|\\vec{n}|}=\\dfrac{|2-2-2|}{\\sqrt3}=\\dfrac{2\\sqrt3}{3}$。

**典型例题 2**：正方体 $ABCD-A_1B_1C_1D_1$ 棱长为 $2$，求直线 $A_1C$ 与平面 $A_1BD$ 所成角的正弦值。
解：由例 1 坐标系，$\\overrightarrow{A_1C}=(-2,2,-2)$，平面 $A_1BD$ 的法向量 $\\vec{n}=(1,-1,-1)$，则
$\\sin\\theta=\\dfrac{|\\overrightarrow{A_1C}\\cdot\\vec{n}|}{|\\overrightarrow{A_1C}||\\vec{n}|}=\\dfrac{|-2-2+2|}{\\sqrt{12}\\cdot\\sqrt3}=\\dfrac{2}{6}=\\dfrac13$，所以所成角的正弦值为 $\\dfrac13$。

> ⚠️ **易错**：求法向量时得到的零向量要舍去；线面角用 $\\sin$，异面直线角取绝对值；二面角需根据图形判断锐钝，不能一律取绝对值；用坐标法前要证明三条轴两两垂直并说明建系合理性。

> 📌 **典型例题**：线面角、二面角、点到平面距离与存在性探索的动画、答案解析与方法提炼，见下方「空间向量的应用 · 例题精讲」。

> 🎯 **高考常考**：立体几何大题必考用空间向量求线面角、二面角、距离及探索点的位置。`
    }
  ]
}
