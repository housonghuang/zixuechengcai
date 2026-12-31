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
import QuadraticLab from './anim/QuadraticLab.vue'
import QuadFuncLab from './anim/QuadFuncLab.vue'
import InverseLab from './anim/InverseLab.vue'
import RotateLab from './anim/RotateLab.vue'
import CircleLab from './anim/CircleLab.vue'
import CircleLineLab from './anim/CircleLineLab.vue'

const COACH_LESSONS = [
  "j5-quadratic-concept",
  "j5-quadratic-complete",
  "j5-quadratic-formula",
  "j5-quadratic-factor",
  "j5-quadratic-vieta",
  "j5-quadratic-apply",
  "j5-quadfunc-concept",
  "j5-quadfunc-ax2",
  "j5-quadfunc-vertex",
  "j5-quadfunc-general",
  "j5-quadfunc-equation",
  "j5-quadfunc-apply",
  "j5-inverse-concept",
  "j5-inverse-graph",
  "j5-inverse-apply",
  "j5-rotate-concept",
  "j5-rotate-center",
  "j5-rotate-symmetric",
  "j5-rotate-origin",
  "j5-circle-concept",
  "j5-circle-three",
  "j5-circle-chord",
  "j5-circle-central",
  "j5-circle-inscribed",
  "j5-circle-arc",
  "j5-circle-line",
  "j5-circle-tangent",
  "j5-circle-incircle",
  "j5-circle-polygon"
] as const

const GRADE = 'g9s1'

/** 专题交互动画：每个小节至少挂 1 个专属实验台 */
const LAB_ANIMS: Record<string, AnimDef> = {
  "quadratic-concept": { component: QuadraticLab, props: { initialTab: "concept", only: ["concept"], title: "一元二次方程：认识一般形式" } },
  "quadratic-complete": { component: QuadraticLab, props: { initialTab: "complete", only: ["complete"], title: "配方法：凑成完全平方式" } },
  "quadratic-formula": { component: QuadraticLab, props: { initialTab: "formula", only: ["formula"], title: "公式法：判别式与求根公式" } },
  "quadratic-factor": { component: QuadraticLab, props: { initialTab: "factor", only: ["factor"], title: "因式分解法：化积求解与防漏根" } },
  "quadratic-vieta": { component: QuadraticLab, props: { initialTab: "vieta", only: ["vieta"], title: "根与系数的关系：两根之和与两根之积" } },
  "quadratic-apply": { component: QuadraticLab, props: { initialTab: "apply", only: ["apply"], title: "一元二次方程的应用：建模与检验取舍" } },
  "quadfunc-concept": { component: QuadFuncLab, props: { initialTab: "concept", only: ["concept"], title: "二次函数：认识 y = ax² + bx + c" } },
  "quadfunc-ax2": { component: QuadFuncLab, props: { initialTab: "ax2", only: ["ax2"], title: "y = ax² 的图象与性质" } },
  "quadfunc-vertex": { component: QuadFuncLab, props: { initialTab: "vertex", only: ["vertex"], title: "顶点式：平移与顶点" } },
  "quadfunc-general": { component: QuadFuncLab, props: { initialTab: "general", only: ["general"], title: "一般式：对称轴、顶点与最值" } },
  "quadfunc-equation": { component: QuadFuncLab, props: { initialTab: "equation", only: ["equation"], title: "二次函数与一元二次方程：交点与判别式" } },
  "quadfunc-apply": { component: QuadFuncLab, props: { initialTab: "apply", only: ["apply"], title: "实际问题：利润、拱桥与抛物线模型" } },
  "inverse-concept": { component: InverseLab, props: { initialTab: "concept", only: ["concept"], title: "反比例函数：认识 y = k/x" } },
  "inverse-graph": { component: InverseLab, props: { initialTab: "graph", only: ["graph"], title: "反比例函数图象：双曲线与 k 的符号" } },
  "inverse-apply": { component: InverseLab, props: { initialTab: "apply", only: ["apply"], title: "反比例函数应用：面积、工程与物理" } },
  "rotate-concept": { component: RotateLab, props: { initialTab: "concept", only: ["concept"], title: "图形的旋转：三要素与性质" } },
  "rotate-center": { component: RotateLab, props: { initialTab: "center", only: ["center"], title: "中心对称：旋转 180° 与对称点" } },
  "rotate-symmetric": { component: RotateLab, props: { initialTab: "symmetric", only: ["symmetric"], title: "中心对称图形：识别与性质" } },
  "rotate-origin": { component: RotateLab, props: { initialTab: "origin", only: ["origin"], title: "关于原点对称：坐标变化规律" } },
  "circle-concept": { component: CircleLab, props: { initialTab: "concept", only: ["concept"], title: "圆的概念：弦、弧、直径与对称性" } },
  "circle-three": { component: CircleLab, props: { initialTab: "three", only: ["three"], title: "确定圆的条件：过三点的圆与外心" } },
  "circle-chord": { component: CircleLab, props: { initialTab: "chord", only: ["chord"], title: "垂径定理：半径、弦长与弦心距" } },
  "circle-central": { component: CircleLab, props: { initialTab: "central", only: ["central"], title: "圆心角、弧与弦的关系" } },
  "circle-inscribed": { component: CircleLab, props: { initialTab: "inscribed", only: ["inscribed"], title: "圆周角定理及其推论" } },
  "circle-arc": { component: CircleLab, props: { initialTab: "arc", only: ["arc"], title: "弧长、扇形面积与圆锥侧面积" } },
  "circle-line": { component: CircleLineLab, props: { initialTab: "line", only: ["line"], title: "直线与圆：d 与 r 判断位置关系" } },
  "circle-tangent": { component: CircleLineLab, props: { initialTab: "tangent", only: ["tangent"], title: "圆的切线：判定、性质与切线长" } },
  "circle-incircle": { component: CircleLineLab, props: { initialTab: "incircle", only: ["incircle"], title: "三角形的内切圆：内心与等面积法" } },
  "circle-polygon": { component: CircleLineLab, props: { initialTab: "polygon", only: ["polygon"], title: "正多边形与圆：中心角、边心距与计算" } }
}

const lessonLabs: Record<string, string[]> = {
  "j5-quadratic-concept": ["quadratic-concept"],
  "j5-quadratic-complete": ["quadratic-complete"],
  "j5-quadratic-formula": ["quadratic-formula"],
  "j5-quadratic-factor": ["quadratic-factor"],
  "j5-quadratic-vieta": ["quadratic-vieta"],
  "j5-quadratic-apply": ["quadratic-apply"],
  "j5-quadfunc-concept": ["quadfunc-concept"],
  "j5-quadfunc-ax2": ["quadfunc-ax2"],
  "j5-quadfunc-vertex": ["quadfunc-vertex"],
  "j5-quadfunc-general": ["quadfunc-general"],
  "j5-quadfunc-equation": ["quadfunc-equation"],
  "j5-quadfunc-apply": ["quadfunc-apply"],
  "j5-inverse-concept": ["inverse-concept"],
  "j5-inverse-graph": ["inverse-graph"],
  "j5-inverse-apply": ["inverse-apply"],
  "j5-rotate-concept": ["rotate-concept"],
  "j5-rotate-center": ["rotate-center"],
  "j5-rotate-symmetric": ["rotate-symmetric"],
  "j5-rotate-origin": ["rotate-origin"],
  "j5-circle-concept": ["circle-concept"],
  "j5-circle-three": ["circle-three"],
  "j5-circle-chord": ["circle-chord"],
  "j5-circle-central": ["circle-central"],
  "j5-circle-inscribed": ["circle-inscribed"],
  "j5-circle-arc": ["circle-arc"],
  "j5-circle-line": ["circle-line"],
  "j5-circle-tangent": ["circle-tangent"],
  "j5-circle-incircle": ["circle-incircle"],
  "j5-circle-polygon": ["circle-polygon"]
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

export const juniorMath5: Subject = {
  id: 'junior-math-5',
  name: '数学',
  short: '数学',
  icon: '🧮',
  color: '#6366f1',
  description:
    '人教版九年级上册：一元二次方程、二次函数、反比例函数、旋转、圆、直线与圆的位置关系',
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
