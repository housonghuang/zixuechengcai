import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../core/views/Home.vue'
import SubjectView from '../core/views/SubjectView.vue'
import ChapterView from '../core/views/ChapterView.vue'
import UnitTestView from '../core/views/UnitTestView.vue'
import PaperView from '../core/views/PaperView.vue'
import KnowledgeView from '../core/views/KnowledgeView.vue'
import LessonView from '../core/views/LessonView.vue'
import WrongBookView from '../core/views/WrongBookView.vue'
import SearchView from '../core/views/SearchView.vue'
import HelpView from '../core/views/HelpView.vue'
import { getAvailableGrades } from '../core/registry'
import { isGrade } from '../core/grades'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/wrongbook', name: 'wrongbook', component: WrongBookView },
    { path: '/search', name: 'search', component: SearchView },
    { path: '/help', name: 'help', component: HelpView },
    { path: '/:gradeId', name: 'grade', component: Home },
    { path: '/:gradeId/:subjectId', name: 'subject', component: SubjectView },
    { path: '/:gradeId/:subjectId/paper', name: 'paper', component: PaperView },
    { path: '/:gradeId/:subjectId/knowledge', name: 'knowledge', component: KnowledgeView },
    { path: '/:gradeId/:subjectId/:chapterId', name: 'chapter', component: ChapterView },
    { path: '/:gradeId/:subjectId/:chapterId/unit', name: 'unit-test', component: UnitTestView },
    { path: '/:gradeId/:subjectId/:chapterId/:lessonId', name: 'lesson', component: LessonView },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  const g = to.params.gradeId
  if (!g) return true
  const id = String(g)
  if (!isGrade(id)) return '/'
  if (!getAvailableGrades().some((x) => x.id === id)) return '/'
  return true
})

export default router
