import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../core/views/Home.vue'
import SubjectView from '../core/views/SubjectView.vue'
import ChapterView from '../core/views/ChapterView.vue'
import UnitTestView from '../core/views/UnitTestView.vue'
import LessonView from '../core/views/LessonView.vue'
import WrongBookView from '../core/views/WrongBookView.vue'
import SearchView from '../core/views/SearchView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/wrongbook', name: 'wrongbook', component: WrongBookView },
    { path: '/search', name: 'search', component: SearchView },
    { path: '/:subjectId', name: 'subject', component: SubjectView },
    { path: '/:subjectId/:chapterId', name: 'chapter', component: ChapterView },
    { path: '/:subjectId/:chapterId/unit', name: 'unit-test', component: UnitTestView },
    { path: '/:subjectId/:chapterId/:lessonId', name: 'lesson', component: LessonView },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
