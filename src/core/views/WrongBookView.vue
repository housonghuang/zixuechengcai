<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { subjects } from '../registry'
import {
  useWrongBook,
  setMastered,
  removeWrong,
  clearWrongBook,
  exportWrongBook,
  importWrongBook
} from '../storage/wrongbook'

const store = useWrongBook()
const route = useRoute()
const router = useRouter()
const subjectFilter = ref('all')
const statusFilter = ref<'all' | 'unmastered' | 'mastered'>('all')
const activeTag = ref(String(route.query.tag ?? ''))
const importInput = ref<HTMLInputElement | null>(null)

watch(
  () => route.query.tag,
  (v) => {
    activeTag.value = String(v ?? '')
  }
)

function setTag(tag: string) {
  activeTag.value = tag
  router.replace({ path: '/wrongbook', query: tag ? { tag } : {} })
}

const TYPE_LABELS: Record<string, string> = {
  single: '单选',
  multiple: '多选',
  judge: '判断',
  fill: '填空',
  short: '解答'
}

const DIFF_LABELS: Record<number, string> = {
  1: '基础',
  2: '中档',
  3: '拔高'
}

const stats = computed(() => {
  const total = store.items.length
  const mastered = store.items.filter((i) => i.mastered).length
  return { total, mastered, unmastered: total - mastered }
})

const filtered = computed(() =>
  store.items.filter((i) => {
    if (subjectFilter.value !== 'all' && i.subjectId !== subjectFilter.value) return false
    if (statusFilter.value === 'unmastered' && i.mastered) return false
    if (statusFilter.value === 'mastered' && !i.mastered) return false
    if (activeTag.value && !(i.tags ?? []).includes(activeTag.value)) return false
    return true
  })
)

const tagStats = computed(() => {
  const map = new Map<string, number>()
  for (const item of store.items) {
    if (item.mastered) continue
    for (const t of item.tags ?? []) map.set(t, (map.get(t) ?? 0) + 1)
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 18)
})

function subjectName(id: string) {
  return subjects.find((s) => s.id === id)?.name ?? id
}

function formatDate(t: number) {
  if (!t) return ''
  return new Date(t).toLocaleDateString('zh-CN')
}

function reviewLink(item: {
  gradeId?: string
  subjectId: string
  chapterId: string
  lessonId: string
}) {
  const g = item.gradeId ?? 'g1s1'
  if (item.lessonId === 'unit') return `/${g}/${item.subjectId}/${item.chapterId}/unit`
  return `/${g}/${item.subjectId}/${item.chapterId}/${item.lessonId}`
}

function exportFile() {
  const blob = new Blob([exportWrongBook()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `zixue-wrongbook-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function triggerImport() {
  importInput.value?.click()
}

async function onImport(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    const text = await file.text()
    const res = importWrongBook(text)
    alert(`导入完成：新增 ${res.added} 条，合并 ${res.merged} 条`)
  } catch {
    alert('导入失败：文件格式不正确')
  }
  input.value = ''
}

function clearAll() {
  if (confirm('确定清空全部错题吗？此操作不可恢复。')) clearWrongBook()
}
</script>

<template>
  <div>
    <div class="crumb">
      <RouterLink to="/">学科</RouterLink>
      <span>/</span>
      <span>错题本</span>
    </div>

    <h1 class="page-title">📕 错题本</h1>
    <p class="page-sub">答错的题会自动收录；建议定期重做，掌握后标记为已掌握。</p>

    <div class="stats">
      <span class="stat">共 <b>{{ stats.total }}</b> 题</span>
      <span class="stat unmastered">待掌握 <b>{{ stats.unmastered }}</b></span>
      <span class="stat mastered">已掌握 <b>{{ stats.mastered }}</b></span>
    </div>

    <div v-if="tagStats.length" class="weak">
      <div class="weak-title">薄弱知识点 <span>按未掌握错题统计</span></div>
      <div class="weak-list">
        <button
          v-for="[tag, count] in tagStats"
          :key="tag"
          class="weak-tag"
          :class="{ on: activeTag === tag }"
          @click="setTag(activeTag === tag ? '' : tag)"
        >
          {{ tag }} <b>{{ count }}</b>
        </button>
        <button v-if="activeTag" class="weak-clear" @click="setTag('')">清除筛选</button>
      </div>
    </div>

    <div class="toolbar">
      <select v-model="subjectFilter" class="sel">
        <option value="all">全部学科</option>
        <option v-for="s in subjects" :key="s.id" :value="s.id">{{ s.name }}</option>
      </select>
      <select v-model="statusFilter" class="sel">
        <option value="all">全部状态</option>
        <option value="unmastered">待掌握</option>
        <option value="mastered">已掌握</option>
      </select>
      <button class="btn" @click="exportFile">导出备份</button>
      <button class="btn" @click="triggerImport">导入备份</button>
      <button class="btn danger" @click="clearAll">清空</button>
      <input ref="importInput" type="file" accept="application/json,.json" class="file" @change="onImport" />
    </div>

    <div v-if="!store.items.length" class="empty">
      还没有错题。去任意小节做练习，答错的题会自动出现在这里。
    </div>

    <div v-else-if="!filtered.length" class="empty">当前筛选条件下没有错题。</div>

    <ul v-else class="list">
      <li v-for="item in filtered" :key="item.id" class="card" :class="{ done: item.mastered }">
        <div class="tags">
          <span class="tag subject">{{ subjectName(item.subjectId) }}</span>
          <span class="tag">{{ item.lessonTitle || item.lessonId }}</span>
          <span class="tag">{{ TYPE_LABELS[item.type] ?? item.type }}</span>
          <span v-if="item.difficulty" class="tag">{{ DIFF_LABELS[item.difficulty] }}</span>
          <span v-if="item.source" class="tag source">{{ item.source }}</span>
          <span v-for="t in (item.tags ?? []).slice(0, 6)" :key="t" class="tag ktag">{{ t }}</span>
          <span v-if="item.mastered" class="tag mastered">已掌握</span>
        </div>

        <div class="stem">{{ item.stem }}</div>

        <div class="answers">
          <div class="ans-line">
            <span class="ans-label">我的答案</span>
            <span class="ans-user">{{ item.userAnswer || '（未作答）' }}</span>
          </div>
          <div class="ans-line">
            <span class="ans-label">正确答案</span>
            <span class="ans-right">{{ item.answer }}</span>
          </div>
        </div>

        <div v-if="item.analysis" class="analysis">{{ item.analysis }}</div>

        <div class="meta">
          <span>错 {{ item.wrongCount }} 次</span>
          <span v-if="item.correctCount">答对 {{ item.correctCount }} 次</span>
          <span v-if="item.lastWrongAt">最近错于 {{ formatDate(item.lastWrongAt) }}</span>
        </div>

        <div class="actions">
          <RouterLink class="act link" :to="reviewLink(item)">去重做</RouterLink>
          <button class="act" @click="setMastered(item.id, !item.mastered)">
            {{ item.mastered ? '取消掌握' : '标记已掌握' }}
          </button>
          <button class="act danger" @click="removeWrong(item.id)">移除</button>
        </div>
      </li>
    </ul>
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
.stats {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 14px 0;
}
.stat {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12.5px;
  color: #94a3b8;
}
.stat b {
  color: #e2e8f0;
}
.stat.unmastered b {
  color: #fca5a5;
}
.stat.mastered b {
  color: #86efac;
}
.weak {
  margin: 4px 0 16px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px 14px;
}
.weak-title {
  font-size: 13px;
  font-weight: 700;
  color: #fbbf24;
  margin-bottom: 8px;
}
.weak-title span {
  font-size: 11.5px;
  font-weight: 400;
  color: #94a3b8;
  margin-left: 6px;
}
.weak-list {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.weak-tag {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 11.5px;
  cursor: pointer;
}
.weak-tag b {
  color: #fca5a5;
  margin-left: 2px;
}
.weak-tag.on {
  background: #450a0a;
  border-color: #b91c1c;
  color: #fecaca;
}
.weak-clear {
  background: #172554;
  border: 1px solid #1e3a8a;
  color: #93c5fd;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 11.5px;
  cursor: pointer;
}
.toolbar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.sel {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 12.5px;
}
.btn {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 8px;
  padding: 7px 14px;
  font-size: 12.5px;
  cursor: pointer;
}
.btn:hover {
  background: #475569;
}
.btn.danger {
  background: #450a0a;
  color: #fca5a5;
}
.btn.danger:hover {
  background: #7f1d1d;
}
.file {
  display: none;
}
.empty {
  color: #94a3b8;
  background: #1e293b;
  border: 1px dashed #334155;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  font-size: 13.5px;
}
.list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 14px;
}
.card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 16px 18px;
}
.card.done {
  opacity: 0.75;
  border-color: #14532d;
}
.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.tag {
  font-size: 10.5px;
  color: #93c5fd;
  background: #172554;
  border: 1px solid #1e3a8a;
  border-radius: 999px;
  padding: 2px 8px;
}
.tag.source {
  color: #fbbf24;
  background: #451a03;
  border-color: #92400e;
}
.tag.mastered {
  color: #86efac;
  background: #052e16;
  border-color: #166534;
}
.tag.ktag {
  color: #c4b5fd;
  background: #2e1065;
  border-color: #5b21b6;
}
.stem {
  font-size: 14.5px;
  color: #e2e8f0;
  line-height: 1.8;
  white-space: pre-wrap;
}
.answers {
  margin-top: 10px;
  display: grid;
  gap: 4px;
}
.ans-line {
  display: flex;
  gap: 10px;
  font-size: 13px;
}
.ans-label {
  color: #64748b;
  flex: 0 0 64px;
}
.ans-user {
  color: #fca5a5;
}
.ans-right {
  color: #86efac;
  white-space: pre-wrap;
}
.analysis {
  margin-top: 10px;
  background: #0b1220;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 13px;
  color: #cbd5e1;
  line-height: 1.8;
  white-space: pre-wrap;
}
.meta {
  margin-top: 10px;
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 11.5px;
  color: #64748b;
}
.actions {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}
.act {
  background: #334155;
  color: #cbd5e1;
  border: 0;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
}
.act:hover {
  background: #475569;
}
.act.link {
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  color: #93c5fd;
}
.act.danger {
  background: #450a0a;
  color: #fca5a5;
}
.act.danger:hover {
  background: #7f1d1d;
}
</style>
