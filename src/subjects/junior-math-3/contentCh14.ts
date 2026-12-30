import type { Chapter } from '../../core/types'

export const chapterJ14: Chapter = {
  id: 'jm14',
  title: '第十四章 全等三角形',
  summary: '全等三角形的概念与性质，SSS、SAS、ASA、AAS、HL 五种判定方法，角的平分线的性质与判定，以及全等三角形常见模型。',
  lessons: [
    {
      id: 'j3-congruent-concept',
      title: '全等三角形及其性质',
      body: String.raw`## 全等三角形及其性质

### 知识梳理

能够完全重合的两个图形叫做全等形；能够完全重合的两个三角形叫做全等三角形。重合的顶点叫做对应顶点，重合的边叫做对应边，重合的角叫做对应角。

$\triangle ABC$ 与 $\triangle DEF$ 全等记作 $\triangle ABC\cong\triangle DEF$，读作“三角形 $ABC$ 全等于三角形 $DEF$”。用符号表示全等三角形时，通常把对应顶点的字母写在对应的位置上，例如 $A$ 与 $D$、$B$ 与 $E$、$C$ 与 $F$ 分别对应。

**全等三角形的性质**：
1. 全等三角形的对应边相等；
2. 全等三角形的对应角相等；
3. 全等三角形的周长相等、面积相等；
4. 全等三角形的对应中线、对应高、对应角平分线分别相等。

**全等变换**：把图形沿着某条直线平移、沿某条直线翻折或绕某一点旋转，得到的图形与原图形全等。平移、翻折、旋转只改变图形的位置，不改变图形的形状和大小。

**寻找对应元素的方法**：对应顶点写在对应位置；对应边所对的角是对应角，对应角所对的边是对应边；有公共边或公共角时，公共部分常是对应部分；有对顶角时，对顶角常是对应角。

### 典型题型与典型例题

**题型 1 识别对应顶点、对应边、对应角**

识别特征：给出全等符号表示或两个全等三角形图形，要求写出对应边、对应角。
方法：按字母顺序找对应顶点；对应边、对应角成对写出，注意“对应”二字不能丢。

**题型 2 利用性质求边长与角度**

识别特征：已知全等及部分边长、角度，求未知边或角。
方法：先确定对应边、对应角，再由“对应边相等、对应角相等”列式计算。

**题型 3 利用性质证明线段或角相等**

识别特征：要证明两条线段相等或两个角相等，且图中存在全等三角形。
方法：先证全等，再由性质得对应元素相等；注意书写对应顺序。

**题型 4 全等变换与图案设计**

识别特征：平移、翻折、旋转后的图形，或判断两个图形是否全等。
方法：观察是否能完全重合；变换前后对应元素不变，注意旋转角、翻折线的作用。

**典型例题**

**例 1** 已知 $\triangle ABE\cong\triangle ACD$，写出对应边和对应角。

**解答**：对应顶点为 $A\leftrightarrow A$，$B\leftrightarrow C$，$E\leftrightarrow D$。对应边：$AB=AC$，$BE=CD$，$AE=AD$；对应角：$\angle B=\angle C$，$\angle E=\angle D$，$\angle BAE=\angle CAD$。

**例 2** 已知 $\triangle ABC\cong\triangle DEF$，$AB=5$，$BC=7$，$\angle A=40^\circ$，$\angle B=60^\circ$。求 $DE,EF$ 的长及 $\angle D,\angle E$ 的度数。

**解答**：对应边 $DE=AB=5$，$EF=BC=7$；对应角 $\angle D=\angle A=40^\circ$，$\angle E=\angle B=60^\circ$。

**例 3** 如图，$\triangle ABC$ 绕点 $A$ 顺时针旋转 $90^\circ$ 得到 $\triangle ADE$，若 $BC=3$，$AC=2$，求 $DE$ 和 $AE$ 的长。

**解答**：旋转前后图形全等，所以 $\triangle ABC\cong\triangle ADE$，故 $DE=BC=3$，$AE=AC=2$。

### 易错提醒

> ⚠️ **易错**：①写全等式时对应顶点位置写错，导致后续对应边、对应角找错；②认为“面积相等或周长相等的两个三角形全等”，这是错误的；③在全等变换中误以为对应角位置不变，实际上旋转、翻折会改变角的位置。
> 🎯 **中考与广东名校常考**：全等三角形的对应关系与性质常作为几何证明的第一步，广东中考及广州、深圳名校期中期末常在填空与解答题中考查。
> 📌 例题精讲：点击下方「例题精讲」，完成 4 道同类型自测题，按“自测作答 → 分步解析 → 方法提炼”学习。`,
      mindmap: ''
    },
    {
      id: 'j3-congruent-sss',
      title: '三角形全等的判定（SSS）',
      body: String.raw`## 三角形全等的判定（SSS）

### 知识梳理

**边边边判定（SSS）**：三边分别相等的两个三角形全等，简写成“边边边”或“SSS”。

符号语言：在 $\triangle ABC$ 和 $\triangle DEF$ 中，
$$\begin{cases}AB=DE\\ BC=EF\\ AC=DF\end{cases}\implies \triangle ABC\cong\triangle DEF\ (\text{SSS}).$$

**书写规范**：先写“在 $\triangle ABC$ 和 $\triangle DEF$ 中”，用大括号列出三组条件，再写结论并注明判定依据；对应顶点顺序要一致。

**SSS 的应用**：判定两个三角形全等；证明角相等、线段相等；说明三角形的稳定性。判定两个三角形全等需要三组边分别对应相等，注意“对应”二字，不能把不对应的边混用。

**尺规作图与 SSS**：已知三边作三角形，依据就是 SSS；作一个角等于已知角，也可通过构造三边对应相等的三角形来说明作法正确。

### 典型题型与典型例题

**题型 1 直接用 SSS 判定全等**

识别特征：题目给出三组边相等，或图中存在公共边、中点、等边等条件。
方法：找出三组对应边；有公共边时公共边是对应边；中点把线段分成两条相等的线段。

**题型 2 用 SSS 证明角或线段相等**

识别特征：要证明的两个角或线段分别位于两个三角形中。
方法：先证两个三角形全等（SSS），再由全等三角形对应角（边）相等得到结论。

**题型 3 添加条件使三角形全等**

识别特征：给出部分条件，要求添加一个条件使两个三角形全等。
方法：对照 SSS 缺少的边补充条件，注意补上的边必须与已知两边对应。

**题型 4 尺规作图与作角**

识别特征：要求作一个角等于已知角、作三边已知的三角形。
方法：保留作图痕迹，用 SSS 说明所作图形与原三角形全等。

**典型例题**

**例 1** 如图，$AB=AC$，$BD=CD$。求证：$\triangle ABD\cong\triangle ACD$。

**解答**：在 $\triangle ABD$ 和 $\triangle ACD$ 中，$AB=AC$，$BD=CD$，$AD=AD$（公共边），所以 $\triangle ABD\cong\triangle ACD\ (\text{SSS})$。

**例 2** 如图，$AB=DE$，$AC=DF$，$BE=CF$。求证：$\angle A=\angle D$。

**解答**：由 $BE=CF$ 得 $BE+EC=CF+EC$，即 $BC=EF$。在 $\triangle ABC$ 和 $\triangle DEF$ 中，$AB=DE$，$AC=DF$，$BC=EF$，所以 $\triangle ABC\cong\triangle DEF\ (\text{SSS})$，故 $\angle A=\angle D$。

**例 3** 如图，点 $C$ 是线段 $AB$ 的中点，$AD=CE$，$CD=BE$。求证：$\triangle ACD\cong\triangle CBE$，并判断 $CD$ 与 $BE$ 的位置关系。

**解答**：因为 $C$ 是 $AB$ 中点，所以 $AC=CB$。又 $AD=CE$，$CD=BE$，所以在 $\triangle ACD$ 和 $\triangle CBE$ 中三组边分别相等，$\triangle ACD\cong\triangle CBE\ (\text{SSS})$。由全等得 $\angle ACD=\angle CBE$，这两个角是同位角，所以 $CD\parallel BE$。

### 易错提醒

> ⚠️ **易错**：①写全等证明时没有对应顺序，把 $\triangle ABC\cong\triangle DEF$ 写成 $\triangle ABC\cong\triangle EDF$；②利用中点、公共边时没有先写出等量代换，如 $BE=CF\Rightarrow BC=EF$ 要去掉或加上公共线段；③误以为“两边和一角”就能判定全等，SSS 只认三组边。
> 🎯 **中考与广东名校常考**：SSS 判定是广东中考几何证明题的基础，广州、深圳名校期中期末常与中点、公共边、平行线结合命题。
> 📌 例题精讲：点击下方「例题精讲」，完成 4 道同类型自测题，按“自测作答 → 分步解析 → 方法提炼”学习。`,
      mindmap: ''
    },
    {
      id: 'j3-congruent-sas',
      title: '三角形全等的判定（SAS）',
      body: String.raw`## 三角形全等的判定（SAS）

### 知识梳理

**边角边判定（SAS）**：两边和它们的夹角分别相等的两个三角形全等，简写成“边角边”或“SAS”。

符号语言：在 $\triangle ABC$ 和 $\triangle DEF$ 中，
$$\begin{cases}AB=DE\\ \angle B=\angle E\\ BC=EF\end{cases}\implies \triangle ABC\cong\triangle DEF\ (\text{SAS}).$$

**“夹角”是关键**：两边必须夹着所给的角。若两边和其中一边的对角分别相等（即“SSA”），两个三角形不一定全等。例如固定两边 $2,3$ 和长度为 $3$ 的边所对的 $30^\circ$ 角，可以画出形状不同的三角形，所以不能用 SSA 判定。

**书写规范**：大括号中按“边—角—边”顺序列出条件，其中角必须由这两条边夹成；结论注明“SAS”。

**常见模型**：对顶角相等、公共角、同角或等角的余角（补角）相等，常用来提供夹角相等；垂直得 $90^\circ$，角平分线得两个相等角。

### 典型题型与典型例题

**题型 1 直接用 SAS 判定全等**

识别特征：已知两组边和它们的夹角相等，或图中隐含对顶角、公共角。
方法：先找夹角，再列“边—角—边”，注意角的顶点必须是两条边的公共端点。

**题型 2 用 SAS 证明线段或角相等**

识别特征：要证的线段或角分散在两个三角形中，且两边夹角关系明显。
方法：先证全等，再用对应边、对应角相等；注意证明三角形全等时条件的先后顺序。

**题型 3 SAS 与平行线、垂直结合**

识别特征：出现平行线、垂直或“同角的余角相等”。
方法：由平行线得内错角（同位角）相等；由垂直得 $90^\circ$；再找夹边构造 SAS。

**题型 4 判断条件能否判定全等**

识别特征：给出若干条件组合，问是否能判定全等。
方法：检查是否为“两边及其夹角”；若是“两边及一边的对角”则不能判定；可举反例说明。

**典型例题**

**例 1** 如图，$AB=AD$，$\angle BAC=\angle DAC$。求证：$\triangle ABC\cong\triangle ADC$。

**解答**：在 $\triangle ABC$ 和 $\triangle ADC$ 中，$AB=AD$，$\angle BAC=\angle DAC$，$AC=AC$（公共边），所以 $\triangle ABC\cong\triangle ADC\ (\text{SAS})$。

**例 2** 如图，$AO=DO$，$BO=CO$。求证：$\triangle AOB\cong\triangle DOC$。

**解答**：因为 $\angle AOB$ 与 $\angle DOC$ 是对顶角，所以 $\angle AOB=\angle DOC$。在 $\triangle AOB$ 和 $\triangle DOC$ 中，$AO=DO$，$\angle AOB=\angle DOC$，$BO=CO$，所以 $\triangle AOB\cong\triangle DOC\ (\text{SAS})$，从而 $AB=DC$。

**例 3** 如图，$AB\perp BC$，$DC\perp BC$，$AB=DC$。求证：$AC=DB$。

**解答**：因为 $AB\perp BC$，$DC\perp BC$，所以 $\angle ABC=\angle DCB=90^\circ$。在 $\triangle ABC$ 和 $\triangle DCB$ 中，$AB=DC$，$\angle ABC=\angle DCB$，$BC=CB$（公共边），所以 $\triangle ABC\cong\triangle DCB\ (\text{SAS})$，故 $AC=DB$。

### 易错提醒

> ⚠️ **易错**：①把“两边及其中一边的对角”当作 SAS，误用 SSA 判定全等；②书写大括号条件时角的顺序放错，角不是两边的夹角；③利用垂直或平行线找角时，没有先写出角相等的依据。
> 🎯 **中考与广东名校常考**：SAS 是广东中考与广州深圳名校期中期末几何证明的核心判定，常与垂直、对顶角、中点、平行线综合考查，也常要求判断 SSA 能否判定全等。
> 📌 例题精讲：点击下方「例题精讲」，完成 4 道同类型自测题，按“自测作答 → 分步解析 → 方法提炼”学习。`,
      mindmap: ''
    },
    {
      id: 'j3-congruent-asa',
      title: '三角形全等的判定（ASA、AAS）',
      body: String.raw`## 三角形全等的判定（ASA、AAS）

### 知识梳理

**角边角判定（ASA）**：两角和它们的夹边分别相等的两个三角形全等，简写成“角边角”或“ASA”。

符号语言：在 $\triangle ABC$ 和 $\triangle DEF$ 中，
$$\begin{cases}\angle B=\angle E\\ BC=EF\\ \angle C=\angle F\end{cases}\implies \triangle ABC\cong\triangle DEF\ (\text{ASA}).$$

**角角边判定（AAS）**：两角分别相等且其中一组等角的对边相等的两个三角形全等，简写成“角角边”或“AAS”。

符号语言：在 $\triangle ABC$ 和 $\triangle DEF$ 中，
$$\begin{cases}\angle A=\angle D\\ \angle B=\angle E\\ BC=EF\end{cases}\implies \triangle ABC\cong\triangle DEF\ (\text{AAS}).$$

**AAS 与 ASA 的关系**：因为三角形内角和为 $180^\circ$，两组角相等时第三组角也相等，所以 AAS 可以转化为 ASA。

**常见隐含条件**：公共边、对顶角、公共角、平行线得到的内错角或同位角相等、同角（等角）的余角或补角相等。书写时注意边必须是“夹边”（ASA）或“等角的对边”（AAS）。

### 典型题型与典型例题

**题型 1 用 ASA 判定全等**

识别特征：已知两个角相等，且这两个角之间的边相等。
方法：检查边是否夹在两个角之间；按“角—边—角”列出条件。

**题型 2 用 AAS 判定全等**

识别特征：已知两个角相等，且已知一条边是其中某个角的对边。
方法：按“角—角—边”列出条件；也可由内角和先推出第三角相等，再用 ASA。

**题型 3 添加条件判定全等**

识别特征：已有一边一角或两角，要求添加一个条件。
方法：根据 ASA 或 AAS 的需要补充角或边；注意不要添加不能构成判定的条件。

**题型 4 与平行线、中点、垂直综合**

识别特征：图形中有平行线、中点、垂线等。
方法：平行线提供角相等，中点提供边相等，垂直提供直角，再选择 ASA 或 AAS。

**典型例题**

**例 1** 如图，$\angle B=\angle E$，$\angle C=\angle F$，$BC=EF$。求证：$\triangle ABC\cong\triangle DEF$。

**解答**：在 $\triangle ABC$ 和 $\triangle DEF$ 中，$\angle B=\angle E$，$BC=EF$，$\angle C=\angle F$，所以 $\triangle ABC\cong\triangle DEF\ (\text{ASA})$。

**例 2** 如图，点 $D$ 在 $AB$ 上，点 $E$ 在 $AC$ 上，$\angle B=\angle C$，$\angle BAD=\angle CAE$，$AB=AC$。求证：$\triangle ABD\cong\triangle ACE$。

**解答**：在 $\triangle ABD$ 和 $\triangle ACE$ 中，$\angle B=\angle C$，$\angle BAD=\angle CAE$，$AB=AC$，其中 $AB$ 是 $\angle B$ 的对边（不是两角的夹边），$AC$ 是 $\angle C$ 的对边，所以 $\triangle ABD\cong\triangle ACE\ (\text{AAS})$。

**例 3** 如图，$AB\parallel CD$，$AB=CD$，点 $E,F$ 在 $BD$ 上，且 $BE=DF$。求证：$\triangle ABE\cong\triangle CDF$。

**解答**：因为 $AB\parallel CD$，所以 $\angle B=\angle D$（两直线平行，内错角相等）。由 $BE=DF$ 得 $BE+EF=DF+EF$，即 $BF=DE$；又 $AB=CD$，在 $\triangle ABE$ 和 $\triangle CDF$ 中，$AB=CD$，$\angle B=\angle D$，$BE=DF$，所以 $\triangle ABE\cong\triangle CDF\ (\text{SAS})$。本题也可用 AAS 或 ASA 的变式，关键是把平行线得到的角用准。

### 易错提醒

> ⚠️ **易错**：①把 AAS 的边误写成“夹边”，实际上 AAS 的边是一组等角的对边；②用 ASA 时没有检查边是否夹在两个角之间；③书写条件时把“边”放在中间却写成了不对应的边。
> 🎯 **中考与广东名校常考**：ASA、AAS 是广东中考几何证明的高频判定，广州、深圳名校期中期末常与平行线、中点、垂线结合，要求规范书写证明过程。
> 📌 例题精讲：点击下方「例题精讲」，完成 4 道同类型自测题，按“自测作答 → 分步解析 → 方法提炼”学习。`,
      mindmap: ''
    },
    {
      id: 'j3-congruent-hl',
      title: '直角三角形全等的判定（HL）',
      body: String.raw`## 直角三角形全等的判定（HL）

### 知识梳理

**斜边、直角边判定（HL）**：斜边和一条直角边分别相等的两个直角三角形全等，简写成“斜边、直角边”或“HL”。

符号语言：在 $\mathrm{Rt}\triangle ABC$ 和 $\mathrm{Rt}\triangle DEF$ 中，$\angle C=\angle F=90^\circ$，且
$$\begin{cases}AB=DE\\ AC=DF\end{cases}\implies \mathrm{Rt}\triangle ABC\cong\mathrm{Rt}\triangle DEF\ (\text{HL}).$$

**适用范围**：HL 只适用于直角三角形。书写时必须先说明两个三角形是直角三角形（或先写 $\angle C=\angle F=90^\circ$），再列斜边与一条直角边相等。

**为什么 HL 成立**：由勾股定理（八年级下册将学习），已知斜边和一条直角边，另一条直角边也随之确定，因此三边分别相等，可由 SSS 说明全等；在未学勾股定理前，HL 作为直角三角形特有的判定直接使用。

**与其他判定的关系**：一般三角形可用 SSS、SAS、ASA、AAS；直角三角形还可以用 HL。判定两个直角三角形全等时，若已有一组直角边和一组锐角相等，也可用 ASA 或 AAS。

### 典型题型与典型例题

**题型 1 直接用 HL 判定全等**

识别特征：两个直角三角形中，斜边和一条直角边分别相等。
方法：先指出直角，再列“斜边 = 斜边，直角边 = 直角边”，结论注明 HL。

**题型 2 用 HL 证明线段或角相等**

识别特征：图形中有垂直、角平分线，要证两条线段相等或两个角相等。
方法：找出两个直角三角形，用 HL 证全等，再由对应元素相等得结论。

**题型 3 添加条件使直角三角形全等**

识别特征：给出直角和部分边，要求添加一个条件。
方法：若已知斜边，可添加一条直角边用 HL；若已知一条直角边，可添加斜边或一个锐角用 HL、ASA、AAS。

**题型 4 HL 与角平分线综合**

识别特征：角平分线上的点到角两边作垂线，形成两个直角三角形。
方法：角平分线提供等角，公共斜边，可用 AAS 或 HL 证全等，得垂线段相等。

**典型例题**

**例 1** 如图，$\angle C=\angle D=90^\circ$，$AC=BD$。求证：$\triangle ABC\cong\triangle BAD$。

**解答**：因为 $\angle C=\angle D=90^\circ$，所以 $\triangle ABC$ 与 $\triangle BAD$ 都是直角三角形。在 $\mathrm{Rt}\triangle ABC$ 和 $\mathrm{Rt}\triangle BAD$ 中，$AB=BA$（公共斜边），$AC=BD$（直角边），所以 $\mathrm{Rt}\triangle ABC\cong\mathrm{Rt}\triangle BAD\ (\text{HL})$。

**例 2** 如图，$AB=AC$，$AD\perp BC$ 于点 $D$。求证：$BD=CD$。

**解答**：因为 $AD\perp BC$，所以 $\angle ADB=\angle ADC=90^\circ$，$\triangle ABD$ 与 $\triangle ACD$ 都是直角三角形。在 $\mathrm{Rt}\triangle ABD$ 和 $\mathrm{Rt}\triangle ACD$ 中，$AB=AC$（斜边），$AD=AD$（公共直角边），所以 $\mathrm{Rt}\triangle ABD\cong\mathrm{Rt}\triangle ACD\ (\text{HL})$，故 $BD=CD$。

**例 3** 如图，$BE=CF$，$\angle A=\angle D=90^\circ$，$AB=DC$。求证：$AF=DE$。

**解答**：因为 $\angle A=\angle D=90^\circ$，所以 $\triangle ABF$ 与 $\triangle DCE$ 都是直角三角形。由 $BE=CF$ 得 $BE+EF=CF+EF$，即 $BF=CE$。在 $\mathrm{Rt}\triangle ABF$ 和 $\mathrm{Rt}\triangle DCE$ 中，$BF=CE$（斜边），$AB=DC$（直角边），所以 $\mathrm{Rt}\triangle ABF\cong\mathrm{Rt}\triangle DCE\ (\text{HL})$，故 $AF=DE$。

### 易错提醒

> ⚠️ **易错**：①没有先说明是直角三角形就直接使用 HL；②把“斜边和一条直角边”误写成“两条边”（两条直角边相等是 SAS，不是 HL）；③由 $BE=CF$ 直接当作 $BF=CE$ 使用，没有写出同加 $EF$ 的推理过程。
> 🎯 **中考与广东名校常考**：HL 判定常与角平分线、垂直、等腰三角形结合，广东中考及广州、深圳名校期中期末常在几何证明题中考查规范书写。
> 📌 例题精讲：点击下方「例题精讲」，完成 4 道同类型自测题，按“自测作答 → 分步解析 → 方法提炼”学习。`,
      mindmap: ''
    },
    {
      id: 'j3-angle-bisector',
      title: '角的平分线',
      body: String.raw`## 角的平分线

### 知识梳理

**角平分线的性质**：角的平分线上的点到角的两边的距离相等。

符号语言：因为 $OC$ 平分 $\angle AOB$，点 $P$ 在 $OC$ 上，$PD\perp OA$ 于 $D$，$PE\perp OB$ 于 $E$，所以 $PD=PE$。

**角平分线的判定**：角的内部到角的两边距离相等的点在角的平分线上。

符号语言：因为 $PD\perp OA$，$PE\perp OB$，$PD=PE$，所以点 $P$ 在 $\angle AOB$ 的平分线上。

**使用要点**：
1. 性质与判定的条件和结论正好相反；
2. 点到角两边的“距离”是垂线段的长度，作辅助线时要作垂线，不能随便画一条线段；
3. 角平分线的性质常与全等三角形、面积、等腰三角形结合。

**尺规作角平分线**：以角的顶点为圆心、适当长为半径画弧，分别交角的两边于两点；再分别以这两点为圆心、大于两点距离一半的长为半径画弧，两弧在角的内部交于一点；过顶点与交点作射线，即为角的平分线。依据是 SSS 构造全等三角形。

角平分线还有一个常用模型：角平分线 + 平行线 $\Rightarrow$ 等腰三角形；角平分线 + 垂线 $\Rightarrow$ 构造全等或等腰三角形（“三线合一”的逆用）。

### 典型题型与典型例题

**题型 1 利用角平分线性质求距离或线段**

识别特征：已知点在角平分线上，且该点到角两边有垂线段。
方法：先找两条垂线段，直接用“角平分线上的点到角两边距离相等”；没有垂线时作垂线构造距离。

**题型 2 利用角平分线判定角平分线**

识别特征：已知点到角两边距离相等，要证某射线是角平分线。
方法：先作（或指出）两条垂线段，再根据判定定理得点在角平分线上。

**题型 3 角平分线与面积综合**

识别特征：三角形中一个内角平分线上的点到三边距离，或求三角形面积。
方法：角平分线上的点到角两边距离相等，常把大三角形面积分成两个小三角形面积之和。

**题型 4 尺规作图与角平分线模型**

识别特征：要求作角平分线，或角平分线与平行线、垂直结合。
方法：尺规作图保留痕迹；角平分线遇平行线得等腰三角形；遇垂线可构造全等。

**典型例题**

**例 1** 在 $\triangle ABC$ 中，$\angle C=90^\circ$，$AD$ 平分 $\angle BAC$，$CD=3$，$AB=10$。求 $\triangle ABD$ 的面积。

**解答**：过点 $D$ 作 $DE\perp AB$ 于 $E$。因为 $AD$ 平分 $\angle BAC$，$DC\perp AC$，$DE\perp AB$，所以 $DE=DC=3$。因此 $S_{\triangle ABD}=\dfrac12\times AB\times DE=\dfrac12\times10\times3=15$。

**例 2** 如图，点 $P$ 是 $\angle AOB$ 内部一点，$PD\perp OA$，$PE\perp OB$，且 $PD=PE$。求证：$OP$ 平分 $\angle AOB$。

**解答**：在 $\mathrm{Rt}\triangle OPD$ 和 $\mathrm{Rt}\triangle OPE$ 中，$PD=PE$，$OP=OP$（公共斜边），所以 $\mathrm{Rt}\triangle OPD\cong\mathrm{Rt}\triangle OPE\ (\text{HL})$，故 $\angle DOP=\angle EOP$，即 $OP$ 平分 $\angle AOB$。也可直接由角平分线的判定定理得到。

**例 3** 如图，$OC$ 平分 $\angle AOB$，$CD\parallel OB$ 交 $OA$ 于点 $D$。求证：$OD=CD$。

**解答**：因为 $OC$ 平分 $\angle AOB$，所以 $\angle AOC=\angle BOC$。因为 $CD\parallel OB$，所以 $\angle DCO=\angle BOC$（两直线平行，内错角相等）。因此 $\angle DOC=\angle DCO$，所以 $OD=CD$（等角对等边）。

### 易错提醒

> ⚠️ **易错**：①使用角平分线性质时，没有作两条垂线段就直接写某两条斜线段相等；②把“到角两边距离相等”误写成“到角两边线段相等”；③忽略“角的内部”这一条件，判定角平分线时点在角的外部不成立。
> 🎯 **中考与广东名校常考**：角平分线的性质与判定是广东中考与广州深圳名校期中期末几何高频考点，常与全等、面积、平行线、等腰三角形综合。
> 📌 例题精讲：点击下方「例题精讲」，完成 4 道同类型自测题，按“自测作答 → 分步解析 → 方法提炼”学习。`,
      mindmap: ''
    },
    {
      id: 'j3-topic-congruent',
      title: '专题：全等三角形综合模型',
      body: String.raw`## 专题：全等三角形综合模型

### 知识梳理

**手拉手模型**：两个共顶点的等腰三角形（或等边三角形、正方形）绕公共顶点旋转，常出现一对全等三角形。例如 $\triangle ABC$ 与 $\triangle ADE$ 都是等边三角形且共顶点 $A$，则 $\triangle ABD\cong\triangle ACE\ (\text{SAS})$，从而 $BD=CE$，$\angle BFC=60^\circ$（$F$ 为 $BD$ 与 $CE$ 的交点）。

**一线三等角模型（K 字模型）**：一条直线上有三个相等的角（常为 $90^\circ$），通过同角的余角相等得到另一组角相等，再结合一组边相等构造全等（AAS 或 ASA）。常见于等腰直角三角形的直角顶点在直线上、正方形边的旋转等。

**倍长中线法**：遇到三角形的中线，延长中线到 $E$ 使 $DE=AD$，连接 $BE$，则 $\triangle ADC\cong\triangle EDB\ (\text{SAS})$，从而把 $AC$ 转移到 $BE$、把角转移到 $\angle EBD$，用于证明线段或角的关系。口诀：“中线倍长，构造全等”。

**截长补短法**：证明线段和差关系 $a=b+c$ 时，可在长线段上截取一段等于 $b$，证余下部分等于 $c$（截长）；或延长短线段 $b$ 到 $d$ 使 $d=b+c$，证 $d=a$（补短）。关键是构造全等三角形。

**角平分线模型**：角平分线 + 平行线得等腰三角形；角平分线 + 垂线可构造全等；角平分线两侧有对称线段时可截取构造 SAS。

### 典型题型与典型例题

**题型 1 手拉手模型**

识别特征：共顶点的两个等腰三角形、等边三角形或正方形，求对应线段、角。
方法：找旋转中心与旋转角，用 SAS 证全等；对应线段相等，对应线段夹角等于旋转角。

**题型 2 一线三等角模型**

识别特征：一条直线上有三个相等角（常为直角），且有一组线段相等。
方法：由平角与同角（等角）的余角相等得一对角相等，再用 AAS 或 ASA 证全等；注意标注垂直符号。

**题型 3 倍长中线与截长补短**

识别特征：题目给出中线，或要证线段和差、线段不等关系。
方法：中线倍长构造全等转移线段；线段和差用截长补短，注意写出“截取”“延长”的辅助线作法及全等依据。

**题型 4 与角平分线、垂直综合**

识别特征：角平分线、垂直、平行线出现在同一图形中。
方法：角平分线作垂线构造全等；平行线提供角相等；必要时分类讨论。

**典型例题**

**例 1** 如图，$\triangle ABC$ 和 $\triangle ADE$ 都是等边三角形，点 $D$ 在 $BC$ 边上，连接 $CE$。求证：$BD=CE$。

**解答**：因为 $\triangle ABC$、$\triangle ADE$ 都是等边三角形，所以 $AB=AC$，$AD=AE$，$\angle BAC=\angle DAE=60^\circ$。于是 $\angle BAD=\angle BAC-\angle DAC=60^\circ-\angle DAC$，$\angle CAE=\angle DAE-\angle DAC=60^\circ-\angle DAC$，所以 $\angle BAD=\angle CAE$。在 $\triangle ABD$ 和 $\triangle ACE$ 中，$AB=AC$，$\angle BAD=\angle CAE$，$AD=AE$，所以 $\triangle ABD\cong\triangle ACE\ (\text{SAS})$，故 $BD=CE$。

**例 2** 如图，在 $\triangle ABC$ 中，$AD$ 是 $BC$ 边上的中线，$AB=5$，$AC=3$。求 $AD$ 的取值范围。

**解答**：延长 $AD$ 到 $E$，使 $DE=AD$，连接 $BE$。因为 $AD$ 是中线，所以 $BD=CD$。又 $\angle BDE=\angle CDA$（对顶角），$AD=DE$，所以 $\triangle BDE\cong\triangle CDA\ (\text{SAS})$，故 $BE=AC=3$。在 $\triangle ABE$ 中，$AB-BE<AE<AB+BE$，即 $5-3<2AD<5+3$，所以 $1<AD<4$。

**例 3** 如图，在 $\triangle ABC$ 中，$AB=AC$，$\angle BAC=90^\circ$，$D$ 为 $BC$ 中点，过 $D$ 作 $DE\perp DF$，分别交 $AB,AC$ 于 $E,F$。求证：$DE=DF$。

**解答**：连接 $AD$。因为 $AB=AC$，$\angle BAC=90^\circ$，$D$ 为 $BC$ 中点，所以 $AD\perp BC$，$AD=BD=CD$，且 $\angle B=\angle C=45^\circ$，$\angle BAD=\angle CAD=45^\circ$。因为 $DE\perp DF$，所以 $\angle EDF=90^\circ$，又 $\angle ADB=90^\circ$，所以 $\angle BDE=\angle ADF$（同角的余角相等）。在 $\triangle BDE$ 和 $\triangle ADF$ 中，$\angle B=\angle DAF=45^\circ$，$BD=AD$，$\angle BDE=\angle ADF$，所以 $\triangle BDE\cong\triangle ADF\ (\text{ASA})$，故 $DE=DF$。

### 易错提醒

> ⚠️ **易错**：①手拉手模型中没有先找旋转角，把对应顶点配错；②一线三等角中误以为三个角相等就自动全等，忘记还需要一组边相等；③倍长中线后忘记说明 $BD=CD$、对顶角相等，导致全等条件不完整；④截长补短辅助线叙述不清，没有写出截取点或延长后的等量关系。
> 🎯 **中考与广东名校常考**：手拉手、一线三等角、倍长中线、截长补短是广州、深圳名校期中期末几何压轴题的高频模型，广东中考也常以全等构造为核心考查推理能力。
> 📌 例题精讲：点击下方「例题精讲」，完成 4 道同类型自测题，按“自测作答 → 分步解析 → 方法提炼”学习。`,
      mindmap: ''
    }
  ]
}
