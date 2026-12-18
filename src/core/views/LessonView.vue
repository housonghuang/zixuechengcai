<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import markedKatex from 'marked-katex-extension'
import { getChapter, getChaptersForGrade, getLesson, getSubject } from '../registry'
import { getGrade } from '../grades'
import AnimHost from '../components/AnimHost.vue'
import ExerciseList from '../components/ExerciseList.vue'
import { recordRecent } from '../storage/recent'

const MindMap = defineAsyncComponent(() => import('../components/MindMap.vue'))

marked.use(markedKatex({ throwOnError: false, nonStandard: true }))

const route = useRoute()
const gradeId = computed(() => String(route.params.gradeId))
const grade = computed(() => getGrade(gradeId.value))
const subjectId = computed(() => String(route.params.subjectId))
const subject = computed(() => getSubject(subjectId.value))
const chapter = computed(() => getChapter(subjectId.value, String(route.params.chapterId)))
const lesson = computed(() =>
  getLesson(subjectId.value, String(route.params.chapterId), String(route.params.lessonId))
)

const articleRef = ref<HTMLElement | null>(null)
const showMolecular = ref(false)

function escapeAttr(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

const html = computed(() => {
  if (!lesson.value) return ''
  let out = marked.parse(lesson.value.body) as string
  for (const pair of lesson.value.equations ?? []) {
    if (!pair.molecular) continue
    const span =
      `<span class="eq-pair" data-ionic="${escapeAttr(pair.ionic)}" ` +
      `data-molecular="${escapeAttr(pair.molecular)}">${escapeHtml(pair.ionic)}</span>`
    out = out.split(pair.molecular).join(span)
  }
  let hidx = 0
  out = out.replace(
    /<h([23])>(.*?)<\/h\1>/g,
    (_full, level, text) => `<h${level} id="sec-${hidx++}">${text}</h${level}>`
  )
  return out
})

const toc = computed(() => {
  const body = lesson.value?.body ?? ''
  const out: { level: number; text: string; id: string }[] = []
  const re = /^(#{2,3})\s+(.+)$/gm
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(body))) {
    out.push({ level: m[1].length, text: m[2].replace(/[*`]/g, '').trim(), id: `sec-${i++}` })
  }
  return out
})

function gotoSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const hasEqPairs = computed(() => html.value.includes('class="eq-pair"'))

async function applyEqMode() {
  await nextTick()
  const root = articleRef.value
  if (!root) return
  root.querySelectorAll<HTMLElement>('.eq-pair').forEach((el) => {
    const text = showMolecular.value ? el.dataset.molecular : el.dataset.ionic
    if (text) el.textContent = text
  })
}

function toggleEq() {
  showMolecular.value = !showMolecular.value
  applyEqMode()
}

watch(html, () => {
  applyEqMode()
})

onMounted(() => {
  applyEqMode()
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(
  () => [subjectId.value, route.params.chapterId, route.params.lessonId],
  () => {
    const l = lesson.value
    const ch = chapter.value
    const s = subject.value
    if (l && ch && s) {
      recordRecent({
        gradeId: gradeId.value,
        subjectId: s.id,
        subjectName: s.name,
        chapterId: ch.id,
        chapterTitle: ch.title,
        lessonId: l.id,
        title: l.title
      })
    }
  },
  { immediate: true }
)

const showTop = ref(false)
function onScroll() {
  showTop.value = window.scrollY > 600
}
function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const exercises = computed(() => {
  const id = String(route.params.lessonId)
  return getSubject(subjectId.value)?.exercises?.[id] ?? []
})

const flatLessons = computed(() =>
  getChaptersForGrade(subjectId.value, gradeId.value).flatMap((ch) =>
    ch.lessons.map((l) => ({ chapterId: ch.id, lessonId: l.id, title: l.title }))
  )
)

const currentIndex = computed(() =>
  flatLessons.value.findIndex(
    (x) =>
      x.chapterId === String(route.params.chapterId) &&
      x.lessonId === String(route.params.lessonId)
  )
)

const prevLesson = computed(() =>
  currentIndex.value > 0 ? flatLessons.value[currentIndex.value - 1] : null
)

const nextLesson = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < flatLessons.value.length - 1
    ? flatLessons.value[currentIndex.value + 1]
    : null
)
</script>

<template>
  <div v-if="lesson && chapter && subject">
    <div class="crumb">
      <RouterLink :to="`/${gradeId}`">{{ grade?.short ?? gradeId }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}`">{{ subject.name }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}/${chapter.id}`">{{ chapter.title }}</RouterLink>
      <span>/</span>
      <span>{{ lesson.title }}</span>
    </div>

    <h1 class="page-title">{{ lesson.title }}</h1>

    <details v-if="toc.length" class="toc">
      <summary>本节目录</summary>
      <ul>
        <li v-for="h in toc" :key="h.id" :class="{ sub: h.level === 3 }">
          <a href="#" @click.prevent="gotoSection(h.id)">{{ h.text }}</a>
        </li>
      </ul>
    </details>

    <MindMap
      v-if="lesson.mindmap"
      :markdown="lesson.mindmap"
      :height="360"
      title="🧠 本节思维导图"
    />

    <div v-if="hasEqPairs" class="eq-switch">
      <span class="eq-switch-label">方程式显示</span>
      <button class="eq-switch-btn" @click="toggleEq">
        {{ showMolecular ? '显示离子方程式' : '显示普通方程式' }}
      </button>
    </div>

    <article ref="articleRef" class="md" v-html="html"></article>

    <AnimHost v-for="a in lesson.anims" :key="`${lesson.id}-${a}`" :subject-id="subjectId" :name="a" />

    <ExerciseList
      v-if="exercises.length"
      :exercises="exercises"
      :context="{
        gradeId,
        subjectId,
        chapterId: chapter.id,
        lessonId: lesson.id,
        lessonTitle: lesson.title
      }"
    />

    <nav class="lesson-nav">
      <RouterLink
        v-if="prevLesson"
        class="nav-item prev"
        :to="`/${gradeId}/${subject.id}/${prevLesson.chapterId}/${prevLesson.lessonId}`"
      >
        <span class="nav-dir">← 上一节</span>
        <span class="nav-title">{{ prevLesson.title }}</span>
      </RouterLink>
      <span v-else class="nav-item prev disabled">
        <span class="nav-dir">← 上一节</span>
        <span class="nav-title">已经是最开始</span>
      </span>

      <RouterLink class="nav-item dir" :to="`/${gradeId}/${subject.id}/${chapter.id}`">
        <span class="nav-dir">目录</span>
      </RouterLink>

      <RouterLink
        v-if="nextLesson"
        class="nav-item next"
        :to="`/${gradeId}/${subject.id}/${nextLesson.chapterId}/${nextLesson.lessonId}`"
      >
        <span class="nav-dir">下一节 →</span>
        <span class="nav-title">{{ nextLesson.title }}</span>
      </RouterLink>
      <span v-else class="nav-item next disabled">
        <span class="nav-dir">下一节 →</span>
        <span class="nav-title">已经是最后一节</span>
      </span>
    </nav>

    <button v-if="showTop" class="back-top" aria-label="回到顶部" @click="toTop">↑</button>
  </div>
  <div v-else class="empty">没有找到该内容。</div>
</template>

<style scoped>
.crumb {
  font-size: 12px;
  color: #64748b;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.crumb a {
  color: #60a5fa;
  text-decoration: none;
}
.eq-switch {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 14px 0 2px;
  font-size: 12.5px;
  color: #94a3b8;
}
.eq-switch-btn {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
  transition: 0.2s;
}
.eq-switch-btn:hover {
  background: #475569;
}
.md :deep(.eq-pair) {
  font-family: Consolas, 'Courier New', monospace;
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(59, 130, 246, 0.35);
  border-radius: 6px;
  padding: 1px 6px;
  color: #7dd3fc;
  line-height: 1.6;
}
.empty {
  color: #94a3b8;
}
.lesson-nav {
  margin-top: 36px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 10px;
  align-items: stretch;
}
.nav-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px 14px;
  text-decoration: none;
  color: #e2e8f0;
  transition: 0.2s;
  min-width: 0;
}
.nav-item:hover {
  border-color: #3b82f6;
}
.nav-item.next {
  text-align: right;
  align-items: flex-end;
}
.nav-item.dir {
  justify-content: center;
  align-items: center;
  text-align: center;
}
.nav-item.disabled {
  opacity: 0.45;
  cursor: default;
}
.nav-item.disabled:hover {
  border-color: #334155;
}
.nav-dir {
  font-size: 12px;
  color: #60a5fa;
  font-weight: 700;
}
.nav-title {
  font-size: 13px;
  color: #cbd5e1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}
@media (max-width: 640px) {
  .lesson-nav {
    grid-template-columns: 1fr;
  }
  .nav-item.next {
    text-align: left;
    align-items: flex-start;
  }
}
.toc {
  margin: 12px 0;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 10px 14px;
  font-size: 13px;
}
.toc summary {
  cursor: pointer;
  color: #93c5fd;
  font-weight: 700;
}
.toc ul {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: grid;
  gap: 4px;
}
.toc li.sub {
  padding-left: 16px;
}
.toc a {
  color: #cbd5e1;
  text-decoration: none;
}
.toc a:hover {
  color: #60a5fa;
}
.back-top {
  position: fixed;
  right: 20px;
  bottom: 24px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid #334155;
  background: #1e293b;
  color: #e2e8f0;
  font-size: 18px;
  cursor: pointer;
  z-index: 900;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
}
.back-top:hover {
  border-color: #3b82f6;
}
</style>
