<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getChaptersForGrade, getSubject } from '../registry'
import { getGrade } from '../grades'
import { useWrongBook } from '../storage/wrongbook'

const route = useRoute()
const gradeId = computed(() => String(route.params.gradeId))
const grade = computed(() => getGrade(gradeId.value))
const subjectId = computed(() => String(route.params.subjectId))
const subject = computed(() => getSubject(subjectId.value))
const chapters = computed(() =>
  subject.value ? getChaptersForGrade(subject.value.id, gradeId.value) : []
)

const wrongBook = useWrongBook()

const wrongByTag = computed(() => {
  const map = new Map<string, number>()
  for (const item of wrongBook.items) {
    if (item.mastered) continue
    for (const t of item.tags ?? []) map.set(t, (map.get(t) ?? 0) + 1)
  }
  return map
})

function tagsOf(exercises: { tags?: string[] }[]) {
  const map = new Map<string, number>()
  for (const e of exercises) {
    for (const t of e.tags ?? []) map.set(t, (map.get(t) ?? 0) + 1)
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1])
}

const groups = computed(() =>
  chapters.value.map((ch) => ({
    id: ch.id,
    title: ch.title,
    lessons: ch.lessons.map((l) => ({
      id: l.id,
      title: l.title,
      tags: tagsOf(subject.value?.exercises?.[l.id] ?? [])
    })),
    unitTags: tagsOf(ch.exercises ?? [])
  }))
)

const allTags = computed(() => {
  const set = new Set<string>()
  for (const ch of groups.value) {
    for (const l of ch.lessons) for (const [t] of l.tags) set.add(t)
    for (const [t] of ch.unitTags) set.add(t)
  }
  return set
})
const totalWrong = computed(() => wrongBook.items.filter((i) => !i.mastered).length)

function searchLink(tag: string) {
  return { path: '/search', query: { q: tag } }
}
function wrongLink(tag: string) {
  return { path: '/wrongbook', query: { tag } }
}
function wrongCount(tag: string) {
  return wrongByTag.value.get(tag) ?? 0
}
function chapterLink(id: string) {
  return `/${gradeId.value}/${subject.value?.id}/${id}`
}
function lessonLink(chapterId: string, lessonId: string) {
  return `/${gradeId.value}/${subject.value?.id}/${chapterId}/${lessonId}`
}
</script>

<template>
  <div v-if="subject">
    <div class="crumb">
      <RouterLink :to="`/${gradeId}`">{{ grade?.short ?? gradeId }}</RouterLink>
      <span>/</span>
      <RouterLink :to="`/${gradeId}/${subject.id}`">{{ subject.icon }} {{ subject.name }}</RouterLink>
      <span>/</span>
      <span>知识点总览</span>
    </div>

    <h1 class="page-title">🧠 知识点总览</h1>
    <p class="page-sub">
      按章节和小节列出知识点。点击知识点可搜对应题目；有错题的知识点可直接进入错题本筛选。
    </p>

    <div class="summary">
      <span>共 <b>{{ allTags.size }}</b> 个知识点</span>
      <span>待掌握错题 <b class="warn">{{ totalWrong }}</b> 道</span>
    </div>

    <div v-for="ch in groups" :key="ch.id" class="chapter-block">
      <div class="chapter-head">
        <RouterLink class="chapter-title" :to="chapterLink(ch.id)">{{ ch.title }}</RouterLink>
        <span class="chapter-meta">{{ ch.lessons.length }} 节</span>
      </div>

      <div v-for="l in ch.lessons" :key="l.id" class="lesson-block">
        <RouterLink class="lesson-title" :to="lessonLink(ch.id, l.id)">{{ l.title }}</RouterLink>
        <div v-if="l.tags.length" class="kp-list">
          <div v-for="[tag, count] in l.tags" :key="tag" class="kp">
            <RouterLink class="kp-main" :to="searchLink(tag)">
              <span class="kp-name">{{ tag }}</span>
              <span class="kp-count">{{ count }} 题</span>
            </RouterLink>
            <RouterLink
              v-if="wrongCount(tag)"
              class="kp-wrong"
              :to="wrongLink(tag)"
              :title="`查看「${tag}」的错题`"
            >
              错 {{ wrongCount(tag) }}
            </RouterLink>
          </div>
        </div>
        <div v-else class="kp-empty">本节暂无知识点标签</div>
      </div>

      <div v-if="ch.unitTags.length" class="lesson-block unit-block">
        <div class="lesson-title plain">本章单元题</div>
        <div class="kp-list">
          <div v-for="[tag, count] in ch.unitTags" :key="tag" class="kp">
            <RouterLink class="kp-main" :to="searchLink(tag)">
              <span class="kp-name">{{ tag }}</span>
              <span class="kp-count">{{ count }} 题</span>
            </RouterLink>
            <RouterLink
              v-if="wrongCount(tag)"
              class="kp-wrong"
              :to="wrongLink(tag)"
              :title="`查看「${tag}」的错题`"
            >
              错 {{ wrongCount(tag) }}
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!groups.length" class="empty">该学科暂无知识点内容。</div>

    <div class="back">
      <RouterLink :to="`/${gradeId}/${subject.id}`">← 返回{{ subject.name }}目录</RouterLink>
    </div>
  </div>
  <div v-else class="empty">没有找到该学科。</div>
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
.summary {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin: 14px 0 18px;
  font-size: 12.5px;
  color: #94a3b8;
}
.summary b {
  color: #e2e8f0;
}
.summary b.warn {
  color: #fca5a5;
}
.chapter-block {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 16px 18px;
  margin-bottom: 14px;
}
.chapter-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
  padding-bottom: 10px;
  border-bottom: 1px solid #334155;
}
.chapter-title {
  font-size: 15.5px;
  font-weight: 700;
  color: #fbbf24;
  text-decoration: none;
}
.chapter-title:hover {
  text-decoration: underline;
}
.chapter-meta {
  font-size: 12px;
  color: #64748b;
}
.lesson-block {
  margin-top: 14px;
}
.lesson-title {
  display: inline-block;
  font-size: 13.5px;
  font-weight: 600;
  color: #93c5fd;
  text-decoration: none;
  margin-bottom: 8px;
}
.lesson-title:hover {
  text-decoration: underline;
}
.lesson-title.plain {
  color: #c4b5fd;
  cursor: default;
}
.kp-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.kp {
  display: flex;
  align-items: stretch;
  border: 1px solid #334155;
  border-radius: 9px;
  overflow: hidden;
  background: #0b1220;
}
.kp-main {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  text-decoration: none;
  color: #cbd5e1;
  font-size: 12px;
}
.kp-main:hover {
  background: #172554;
  color: #dbeafe;
}
.kp-count {
  font-size: 10.5px;
  color: #64748b;
}
.kp-wrong {
  display: flex;
  align-items: center;
  padding: 0 9px;
  background: #450a0a;
  border-left: 1px solid #7f1d1d;
  color: #fca5a5;
  font-size: 11px;
  text-decoration: none;
}
.kp-wrong:hover {
  background: #7f1d1d;
  color: #fee2e2;
}
.kp-empty {
  font-size: 12px;
  color: #64748b;
}
.unit-block {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px dashed #334155;
}
.back {
  margin-top: 24px;
}
.back a {
  color: #60a5fa;
  text-decoration: none;
  font-size: 13px;
}
.back a:hover {
  text-decoration: underline;
}
.empty {
  color: #94a3b8;
}
</style>
