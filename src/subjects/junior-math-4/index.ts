import { defineAsyncComponent } from 'vue'
import type { AnimDef, Exercise, Subject } from '../../core/types'
import { chapters } from './content'
import { mindmaps } from './mindmaps'
import { lessonMindmaps } from './lessonMindmaps'
import { exercises } from './exercises'
import { exercisesMore } from './exercisesMore'
import { exercisesHard } from './exercisesHard'
import { exercisesComprehensive } from './exercisesComprehensive'
import { exercisesCoach } from './exercisesCoach'
import { unitExercises } from './unitExercises'
import { lessonTags, chapterTags } from './tags'

const JuniorCoach = defineAsyncComponent(() => import('./anim/JuniorCoach.vue'))
import RadicalLab from './anim/RadicalLab.vue'
import PythagorasLab from './anim/PythagorasLab.vue'
import QuadLab from './anim/QuadLab.vue'
import FunctionLab from './anim/FunctionLab.vue'
import LinearLab from './anim/LinearLab.vue'
import StatsLab from './anim/StatsLab.vue'

const COACH_LESSONS = [
  "j4-radical-concept",
  "j4-radical-property",
  "j4-radical-multiply",
  "j4-radical-add",
  "j4-radical-mixed",
  "j4-pythagoras-theorem",
  "j4-pythagoras-proof",
  "j4-pythagoras-converse",
  "j4-pythagoras-apply",
  "j4-pythagoras-topic",
  "j4-quad-polygon",
  "j4-quad-parallelogram",
  "j4-quad-midsegment",
  "j4-quad-rectangle",
  "j4-quad-rhombus",
  "j4-quad-square",
  "j4-quad-topic",
  "j4-function-concept",
  "j4-function-notation",
  "j4-function-graph",
  "j4-function-apply",
  "j4-linear-concept",
  "j4-linear-graph",
  "j4-linear-determine",
  "j4-linear-equation",
  "j4-linear-apply",
  "j4-linear-topic",
  "j4-stats-average",
  "j4-stats-median",
  "j4-stats-variance",
  "j4-stats-quartile",
  "j4-stats-group",
  "j4-stats-topic"
] as const

const GRADE = 'g8s2'

/** 专题交互动画：每个小节至少挂 1 个专属实验台 */
const LAB_ANIMS: Record<string, AnimDef> = {
  "radical-concept": { component: RadicalLab, props: { initialTab: "concept", only: ["concept"], title: "二次根式的概念" } },
  "radical-property": { component: RadicalLab, props: { initialTab: "property", only: ["property"], title: "二次根式的性质" } },
  "radical-multiply": { component: RadicalLab, props: { initialTab: "multiply", only: ["multiply"], title: "二次根式的乘除" } },
  "radical-add": { component: RadicalLab, props: { initialTab: "add", only: ["add"], title: "二次根式的加减" } },
  "radical-mixed": { component: RadicalLab, props: { initialTab: "mixed", only: ["mixed"], title: "二次根式混合运算与化简" } },
  "pyth-theorem": { component: PythagorasLab, props: { initialTab: "theorem", only: ["theorem"], title: "勾股定理：两直角边与斜边" } },
  "pyth-proof": { component: PythagorasLab, props: { initialTab: "proof", only: ["proof"], title: "勾股定理的证明：面积拼图" } },
  "pyth-converse": { component: PythagorasLab, props: { initialTab: "converse", only: ["converse"], title: "勾股定理的逆定理：三边判直角" } },
  "pyth-apply": { component: PythagorasLab, props: { initialTab: "apply", only: ["apply"], title: "勾股定理的应用：梯子与折叠" } },
  "pyth-topic": { component: PythagorasLab, props: { initialTab: "topic", only: ["topic"], title: "最短路径：展开立体图形" } },
  "quad-polygon": { component: QuadLab, props: { initialTab: "polygon", only: ["polygon"], title: "多边形的内角和与外角和" } },
  "quad-parallelogram": { component: QuadLab, props: { initialTab: "parallelogram", only: ["parallelogram"], title: "平行四边形的性质与判定" } },
  "quad-midsegment": { component: QuadLab, props: { initialTab: "midsegment", only: ["midsegment"], title: "三角形中位线：平行且一半" } },
  "quad-rectangle": { component: QuadLab, props: { initialTab: "rectangle", only: ["rectangle"], title: "矩形：四个直角与相等对角线" } },
  "quad-rhombus": { component: QuadLab, props: { initialTab: "rhombus", only: ["rhombus"], title: "菱形：四边相等与垂直对角线" } },
  "quad-square": { component: QuadLab, props: { initialTab: "square", only: ["square"], title: "正方形：矩形与菱形的交汇" } },
  "quad-topic": { component: QuadLab, props: { initialTab: "topic", only: ["topic"], title: "中点四边形：对角线决定形状" } },
  "func-concept": { component: FunctionLab, props: { initialTab: "concept", only: ["concept"], title: "变量与函数：唯一对应关系" } },
  "func-notation": { component: FunctionLab, props: { initialTab: "notation", only: ["notation"], title: "函数的表示：解析式、列表与图象" } },
  "func-graph": { component: FunctionLab, props: { initialTab: "graph", only: ["graph"], title: "函数的图象：列表、描点、连线" } },
  "func-apply": { component: FunctionLab, props: { initialTab: "apply", only: ["apply"], title: "函数图象应用：从图象读取信息" } },
  "linear-concept": { component: LinearLab, props: { initialTab: "concept", only: ["concept"], title: "一次函数：解析式与参数 k、b" } },
  "linear-graph": { component: LinearLab, props: { initialTab: "graph", only: ["graph"], title: "一次函数图象：k 与 b 的作用" } },
  "linear-determine": { component: LinearLab, props: { initialTab: "determine", only: ["determine"], title: "待定系数法：两点确定一次函数" } },
  "linear-equation": { component: LinearLab, props: { initialTab: "equation", only: ["equation"], title: "一次函数与方程、不等式：看图象找解集" } },
  "linear-apply": { component: LinearLab, props: { initialTab: "apply", only: ["apply"], title: "一次函数应用：建立模型解决问题" } },
  "linear-topic": { component: LinearLab, props: { initialTab: "topic", only: ["topic"], title: "方案选择：比较两条直线的费用" } },
  "stats-average": { component: StatsLab, props: { initialTab: "average", only: ["average"], title: "平均数与加权平均数：权的作用" } },
  "stats-median": { component: StatsLab, props: { initialTab: "median", only: ["median"], title: "中位数与众数：位置与次数" } },
  "stats-variance": { component: StatsLab, props: { initialTab: "variance", only: ["variance"], title: "方差：描述数据的波动大小" } },
  "stats-quartile": { component: StatsLab, props: { initialTab: "quartile", only: ["quartile"], title: "四分位数与箱线图：看数据分布" } },
  "stats-group": { component: StatsLab, props: { initialTab: "group", only: ["group"], title: "频数分布：分组整理数据" } },
  "stats-topic": { component: StatsLab, props: { initialTab: "topic", only: ["topic"], title: "数据分析综合：多指标做决策" } }
}

const lessonLabs: Record<string, string[]> = {
  "j4-radical-concept": ["radical-concept"],
  "j4-radical-property": ["radical-property"],
  "j4-radical-multiply": ["radical-multiply"],
  "j4-radical-add": ["radical-add"],
  "j4-radical-mixed": ["radical-mixed"],
  "j4-pythagoras-theorem": ["pyth-theorem"],
  "j4-pythagoras-proof": ["pyth-proof"],
  "j4-pythagoras-converse": ["pyth-converse"],
  "j4-pythagoras-apply": ["pyth-apply"],
  "j4-pythagoras-topic": ["pyth-topic"],
  "j4-quad-polygon": ["quad-polygon"],
  "j4-quad-parallelogram": ["quad-parallelogram"],
  "j4-quad-midsegment": ["quad-midsegment"],
  "j4-quad-rectangle": ["quad-rectangle"],
  "j4-quad-rhombus": ["quad-rhombus"],
  "j4-quad-square": ["quad-square"],
  "j4-quad-topic": ["quad-topic"],
  "j4-function-concept": ["func-concept"],
  "j4-function-notation": ["func-notation"],
  "j4-function-graph": ["func-graph"],
  "j4-function-apply": ["func-apply"],
  "j4-linear-concept": ["linear-concept"],
  "j4-linear-graph": ["linear-graph"],
  "j4-linear-determine": ["linear-determine"],
  "j4-linear-equation": ["linear-equation"],
  "j4-linear-apply": ["linear-apply"],
  "j4-linear-topic": ["linear-topic"],
  "j4-stats-average": ["stats-average"],
  "j4-stats-median": ["stats-median"],
  "j4-stats-variance": ["stats-variance"],
  "j4-stats-quartile": ["stats-quartile"],
  "j4-stats-group": ["stats-group"],
  "j4-stats-topic": ["stats-topic"]
}

const lessonAnims: Record<string, string[]> = lessonLabs

function withMeta(list: Exercise[], fallback: 1 | 2 | 3, tags: string[]): Exercise[] {
  return list.map((e) => ({
    ...e,
    difficulty: e.difficulty ?? fallback,
    tags: [...new Set([...tags, ...(e.tags ?? [])])]
  }))
}

const chaptersWithExtras = chapters.map((c) => ({
  ...c,
  gradeId: GRADE,
  mindmap: mindmaps[c.id],
  exercises: unitExercises[c.id]?.map((e) => withMeta([e], 2, chapterTags[c.id] ?? [])[0]),
  lessons: c.lessons.map((l) => ({
    ...l,
    mindmap: lessonMindmaps[l.id],
    anims: [...(lessonAnims[l.id] ?? []), `${l.id}-coach`]
  }))
}))

const allExercises: Record<string, Exercise[]> = {}
for (const [key, list] of Object.entries(exercises)) {
  allExercises[key] = withMeta(list, 1, lessonTags[key] ?? [])
}
for (const [key, list] of Object.entries(exercisesMore)) {
  allExercises[key] = [
    ...(allExercises[key] ?? []),
    ...withMeta(list, 2, lessonTags[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesHard)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesComprehensive)) {
  allExercises[key] = [
    ...withMeta(list, 3, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}
for (const [key, list] of Object.entries(exercisesCoach)) {
  allExercises[key] = [
    ...withMeta(list, 2, lessonTags[key] ?? []),
    ...(allExercises[key] ?? [])
  ]
}

export const juniorMath4: Subject = {
  id: 'junior-math-4',
  name: '数学',
  short: '数学',
  icon: '📊',
  color: '#0ea5e9',
  description:
    '人教版八年级下册：二次根式、勾股定理、四边形、函数、一次函数、数据的分析',
  chapters: chaptersWithExtras,
  anims: {
    ...LAB_ANIMS,
    ...Object.fromEntries(
      COACH_LESSONS.map((lessonId) => [
        `${lessonId}-coach`,
        { component: JuniorCoach, props: { lessonId, title: '例题精讲' } }
      ])
    )
  },
  exercises: allExercises
}
