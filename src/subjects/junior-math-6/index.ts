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
import SimilarLab from './anim/SimilarLab.vue'
import TrigLab from './anim/TrigLab.vue'
import ViewModelLab from './anim/ViewModelLab.vue'
import ProbabilityLab from './anim/ProbabilityLab.vue'

const COACH_LESSONS = [
  "j6-similar-concept",
  "j6-similar-parallel",
  "j6-similar-judge",
  "j6-similar-property",
  "j6-similar-apply",
  "j6-similar-homothetic",
  "j6-trig-concept",
  "j6-trig-special",
  "j6-trig-solve",
  "j6-trig-apply",
  "j6-projection",
  "j6-view-draw",
  "j6-view-restore",
  "j6-prob-event",
  "j6-prob-concept",
  "j6-prob-list",
  "j6-prob-frequency"
] as const

const GRADE = 'g9s2'

/** 专题交互动画：每个小节至少挂 1 个专属实验台 */
const LAB_ANIMS: Record<string, AnimDef> = {
  "similar-concept": { component: SimilarLab, props: { initialTab: "concept", only: ["concept"], title: "图形的相似：形状相同与相似比" } },
  "similar-parallel": { component: SimilarLab, props: { initialTab: "parallel", only: ["parallel"], title: "平行线分线段成比例：A 字型与 X 字型" } },
  "similar-judge": { component: SimilarLab, props: { initialTab: "judge", only: ["judge"], title: "相似三角形的判定：AA、SAS、SSS" } },
  "similar-property": { component: SimilarLab, props: { initialTab: "property", only: ["property"], title: "相似三角形的性质：对应线段、周长与面积" } },
  "similar-apply": { component: SimilarLab, props: { initialTab: "apply", only: ["apply"], title: "相似三角形的实际应用：测高与测距" } },
  "similar-homothetic": { component: SimilarLab, props: { initialTab: "homothetic", only: ["homothetic"], title: "位似：放大、缩小与坐标变化" } },
  "trig-concept": { component: TrigLab, props: { initialTab: "concept", only: ["concept"], title: "锐角三角函数：正弦、余弦与正切" } },
  "trig-special": { component: TrigLab, props: { initialTab: "special", only: ["special"], title: "特殊角的三角函数值：30°、45°、60°" } },
  "trig-solve": { component: TrigLab, props: { initialTab: "solve", only: ["solve"], title: "解直角三角形：边角关系与求解" } },
  "trig-apply": { component: TrigLab, props: { initialTab: "apply", only: ["apply"], title: "解直角三角形的应用：仰角、坡度与方位角" } },
  "view-projection": { component: ViewModelLab, props: { initialTab: "projection", only: ["projection"], title: "投影：平行投影、中心投影与正投影" } },
  "view-draw": { component: ViewModelLab, props: { initialTab: "draw", only: ["draw"], title: "三视图的画法：主视图、左视图与俯视图" } },
  "view-restore": { component: ViewModelLab, props: { initialTab: "restore", only: ["restore"], title: "由三视图还原几何体：尺寸、表面积与体积" } },
  "prob-event": { component: ProbabilityLab, props: { initialTab: "event", only: ["event"], title: "随机事件：必然、不可能与可能" } },
  "prob-concept": { component: ProbabilityLab, props: { initialTab: "concept", only: ["concept"], title: "概率：等可能事件的概率与几何概率" } },
  "prob-list": { component: ProbabilityLab, props: { initialTab: "list", only: ["list"], title: "用列举法求概率：列表法与树状图法" } },
  "prob-frequency": { component: ProbabilityLab, props: { initialTab: "frequency", only: ["frequency"], title: "用频率估计概率：大量试验与估计数量" } }
}

const lessonLabs: Record<string, string[]> = {
  "j6-similar-concept": ["similar-concept"],
  "j6-similar-parallel": ["similar-parallel"],
  "j6-similar-judge": ["similar-judge"],
  "j6-similar-property": ["similar-property"],
  "j6-similar-apply": ["similar-apply"],
  "j6-similar-homothetic": ["similar-homothetic"],
  "j6-trig-concept": ["trig-concept"],
  "j6-trig-special": ["trig-special"],
  "j6-trig-solve": ["trig-solve"],
  "j6-trig-apply": ["trig-apply"],
  "j6-projection": ["view-projection"],
  "j6-view-draw": ["view-draw"],
  "j6-view-restore": ["view-restore"],
  "j6-prob-event": ["prob-event"],
  "j6-prob-concept": ["prob-concept"],
  "j6-prob-list": ["prob-list"],
  "j6-prob-frequency": ["prob-frequency"]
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

export const juniorMath6: Subject = {
  id: 'junior-math-6',
  name: '数学',
  short: '数学',
  icon: '🎲',
  color: '#8b5cf6',
  description:
    '人教版九年级下册：相似、锐角三角函数、投影与视图、随机事件的概率',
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
