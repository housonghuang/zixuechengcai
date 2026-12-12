<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { subjects } from '../registry'
import { DEFAULT_GRADE } from '../grades'

const route = useRoute()
const router = useRouter()
const q = ref(String(route.query.q ?? ''))

watch(
  () => route.query.q,
  (v) => {
    q.value = String(v ?? '')
  }
)

function clean(s: string) {
  return s.replace(/[#>*`|_\-]/g, ' ').replace(/\s+/g, ' ').trim()
}

interface Hit {
  kind: 'lesson' | 'question'
  subjectId: string
  subjectName: string
  chapterId: string
  chapterTitle: string
  lessonId: string
  lessonTitle: string
  text: string
  tags?: string[]
  link: string
}

const index = computed<Hit[]>(() => {
  const items: Hit[] = []
  for (const s of subjects) {
    for (const ch of s.chapters) {
      for (const l of ch.lessons) {
        const base = {
          subjectId: s.id,
          subjectName: s.name,
          chapterId: ch.id,
          chapterTitle: ch.title,
          lessonId: l.id,
          lessonTitle: l.title
        }
        items.push({
          kind: 'lesson',
          ...base,
          text: clean(l.body),
          link: `/${ch.gradeId ?? DEFAULT_GRADE}/${s.id}/${ch.id}/${l.id}`
        })
        for (const e of s.exercises?.[l.id] ?? []) {
          items.push({
            kind: 'question',
            ...base,
            text: clean(e.stem + ' ' + (e.analysis ?? '')),
            tags: e.tags,
            link: `/${ch.gradeId ?? DEFAULT_GRADE}/${s.id}/${ch.id}/${l.id}`
          })
        }
      }
      for (const e of ch.exercises ?? []) {
        items.push({
          kind: 'question',
          subjectId: s.id,
          subjectName: s.name,
          chapterId: ch.id,
          chapterTitle: ch.title,
          lessonId: 'unit',
          lessonTitle: '单元过关练习',
          text: clean(e.stem + ' ' + (e.analysis ?? '')),
          tags: e.tags,
          link: `/${ch.gradeId ?? DEFAULT_GRADE}/${s.id}/${ch.id}/unit`
        })
      }
    }
  }
  return items
})

const results = computed(() => {
  const term = q.value.trim().toLowerCase()
  if (!term) return []
  return index.value
    .filter((i) => {
      const hay = (i.text + ' ' + (i.tags ?? []).join(' ')).toLowerCase()
      return hay.includes(term) || i.lessonTitle.toLowerCase().includes(term)
    })
    .slice(0, 50)
})

function snip(text: string) {
  const term = q.value.trim()
  if (!term) return text.slice(0, 90)
  const i = text.toLowerCase().indexOf(term.toLowerCase())
  if (i < 0) return text.slice(0, 90)
  const start = Math.max(0, i - 28)
  return (start > 0 ? '…' : '') + text.slice(start, start + 90) + '…'
}

function search() {
  const term = q.value.trim()
  router.replace({ path: '/search', query: term ? { q: term } : {} })
}
</script>

<template>
  <div>
    <div class="crumb">
      <RouterLink to="/">学科</RouterLink>
      <span>/</span>
      <span>搜索</span>
    </div>

    <h1 class="page-title">🔍 搜索</h1>
    <p class="page-sub">搜索知识点、小节内容和题目；支持标签，如“追及相遇”“离子共存”“传送带”。</p>

    <form class="search-bar" @submit.prevent="search">
      <input v-model="q" placeholder="输入关键词，如：Fe³⁺、离子共存、Na₂O₂" />
      <button type="submit">搜索</button>
    </form>

    <div v-if="q.trim()" class="result-count">
      找到 {{ results.length }} 条结果{{ results.length >= 50 ? '（仅显示前 50 条）' : '' }}
    </div>

    <ul v-if="results.length" class="results">
      <li v-for="(r, i) in results" :key="i">
        <RouterLink :to="r.link">
          <div class="hit-head">
            <span class="kind" :class="r.kind">{{ r.kind === 'lesson' ? '小节' : '题目' }}</span>
            <span class="hit-title">{{ r.lessonTitle }}</span>
            <span class="hit-path">{{ r.subjectName }} / {{ r.chapterTitle }}</span>
          </div>
          <div class="hit-text">{{ snip(r.text) }}</div>
          <div v-if="r.tags?.length" class="hit-tags">
            <span v-for="t in r.tags.slice(0, 5)" :key="t" class="hit-tag">{{ t }}</span>
          </div>
        </RouterLink>
      </li>
    </ul>

    <div v-else-if="q.trim()" class="empty">没有找到相关内容，换个关键词试试。</div>
  </div>
</template>

<style scoped>
.crumb {
  font-size: 12px;
  color: #64748b;
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.crumb a {
  color: #60a5fa;
  text-decoration: none;
}
.search-bar {
  display: flex;
  gap: 8px;
  margin: 16px 0;
}
.search-bar input {
  flex: 1;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 14px;
  color: #e2e8f0;
  font-size: 14px;
  outline: none;
}
.search-bar input:focus {
  border-color: #3b82f6;
}
.search-bar button {
  background: #3b82f6;
  color: #fff;
  border: 0;
  border-radius: 10px;
  padding: 0 20px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
.result-count {
  font-size: 12.5px;
  color: #94a3b8;
  margin-bottom: 10px;
}
.results {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 10px;
}
.results a {
  display: block;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px 16px;
  text-decoration: none;
  transition: 0.2s;
}
.results a:hover {
  border-color: #3b82f6;
}
.hit-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.kind {
  font-size: 10.5px;
  border-radius: 999px;
  padding: 1px 8px;
  border: 1px solid;
}
.kind.lesson {
  color: #93c5fd;
  background: #172554;
  border-color: #1e3a8a;
}
.kind.question {
  color: #fbbf24;
  background: #451a03;
  border-color: #92400e;
}
.hit-title {
  color: #e2e8f0;
  font-weight: 700;
  font-size: 14px;
}
.hit-path {
  color: #64748b;
  font-size: 11px;
  margin-left: auto;
}
.hit-text {
  margin-top: 6px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
.hit-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.hit-tag {
  font-size: 10.5px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 1px 8px;
}
.empty {
  color: #94a3b8;
  background: #1e293b;
  border: 1px dashed #334155;
  border-radius: 12px;
  padding: 22px;
  text-align: center;
  font-size: 13px;
}
</style>
