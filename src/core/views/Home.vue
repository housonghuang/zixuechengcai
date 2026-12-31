<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getAvailableGrades, getSubjectsForGrade } from '../registry'
import { DEFAULT_GRADE, getGrade } from '../grades'
import {
  getLastGrade,
  getLastSubject,
  setLastGrade,
  setLastSubject
} from '../storage/prefs'
import { useRecent } from '../storage/recent'
import { useTheme, type ThemeChoice } from '../storage/theme'

const route = useRoute()
const router = useRouter()

const availableGrades = computed(() => getAvailableGrades())

const selectedGrade = computed(() => {
  const g = String(route.params.gradeId || '')
  if (availableGrades.value.some((x) => x.id === g)) return g
  const last = getLastGrade()
  if (availableGrades.value.some((x) => x.id === last)) return last
  return availableGrades.value[0]?.id ?? DEFAULT_GRADE
})

const gradeInfo = computed(() => getGrade(selectedGrade.value))
const gradeSubjects = computed(() => getSubjectsForGrade(selectedGrade.value))

const lastSubject = ref(getLastSubject())
const lastSubjectInfo = computed(() =>
  gradeSubjects.value.find((x) => x.id === lastSubject.value)
)

const recent = useRecent()
const recentList = computed(() => recent.value.slice(0, 5))
const recentExpanded = ref(false)

const { choice: themeChoice, setTheme } = useTheme()
const themeOptions: { id: ThemeChoice; icon: string; label: string }[] = [
  { id: 'dark', icon: '🌙', label: '深色' },
  { id: 'light', icon: '☀️', label: '浅色' },
  { id: 'system', icon: '💻', label: '跟随系统' }
]

function selectGrade(id: string) {
  setLastGrade(id)
  router.replace(`/${id}`)
}

function selectSubject(id: string) {
  setLastSubject(id)
  lastSubject.value = id
}
</script>

<template>
  <div>
    <h1 class="page-title">自学成才</h1>
    <p class="page-sub">
      当前年级：{{ gradeInfo?.name }}。选择学科开始，系统会记住你上次的年级和科目。
    </p>

    <div class="theme-picker">
      <span class="theme-label">显示主题</span>
      <div class="theme-options">
        <button
          v-for="t in themeOptions"
          :key="t.id"
          :class="{ on: themeChoice === t.id }"
          :aria-pressed="themeChoice === t.id"
          @click="setTheme(t.id)"
        >
          <span>{{ t.icon }}</span>
          {{ t.label }}
        </button>
      </div>
    </div>

    <div class="grade-picks">
      <button
        v-for="g in availableGrades"
        :key="g.id"
        :class="{ on: g.id === selectedGrade }"
        @click="selectGrade(g.id)"
      >
        {{ g.short }}
      </button>
    </div>

    <RouterLink
      v-if="lastSubjectInfo"
      class="continue"
      :to="`/${selectedGrade}/${lastSubjectInfo.id}`"
    >
      继续上次：{{ lastSubjectInfo.name }} →
    </RouterLink>

    <section v-if="recentList.length" class="recent">
      <div class="recent-head">
        <h2>最近学习</h2>
        <button
          v-if="recentList.length > 1"
          class="recent-more"
          :aria-expanded="recentExpanded"
          @click="recentExpanded = !recentExpanded"
        >
          {{ recentExpanded ? '收起' : `更多（${recentList.length - 1}）` }}
        </button>
      </div>
      <div class="recent-list" :class="{ 'show-all': recentExpanded }">
        <RouterLink
          v-for="(r, i) in recentList"
          :key="`${r.gradeId}/${r.subjectId}/${r.chapterId}/${r.lessonId}`"
          :class="{ extra: i > 0 }"
          :to="`/${r.gradeId ?? DEFAULT_GRADE}/${r.subjectId}/${r.chapterId}/${r.lessonId}`"
        >
          <span class="r-title">{{ r.title }}</span>
          <span class="r-meta">
            {{ r.subjectName }} · {{ r.chapterTitle }} ·
            {{ new Date(r.at).toLocaleDateString('zh-CN') }}
          </span>
        </RouterLink>
      </div>
    </section>

    <div v-if="gradeSubjects.length" class="subjects">
      <RouterLink
        v-for="s in gradeSubjects"
        :key="s.id"
        :to="`/${selectedGrade}/${s.id}`"
        class="subject"
        :style="{ '--accent': s.color }"
        @click="selectSubject(s.id)"
      >
        <div class="top">
          <span class="icon">{{ s.icon }}</span>
          <span class="name">{{ s.name }}</span>
          <span v-if="s.id === lastSubject" class="last-tag">上次学习</span>
        </div>
        <p class="desc">{{ s.description }}</p>
        <div class="meta">
          {{ s.chapters.filter((c) => (c.gradeIds?.length ? c.gradeIds.includes(selectedGrade) : (c.gradeId ?? DEFAULT_GRADE) === selectedGrade)).length }} 章 →
        </div>
      </RouterLink>
    </div>

    <div v-else class="empty">
      {{ gradeInfo?.name }}暂无内容，后续会继续补充。
    </div>

    <RouterLink to="/help" class="help-card">
      <span class="help-icon">❓</span>
      <span class="help-body">
        <span class="help-title">使用说明 / 帮助</span>
        <span class="help-desc">数据只存本机、iPad / 安卓安装到主屏幕、学习流程与常见问题</span>
      </span>
      <span class="help-arrow">→</span>
    </RouterLink>
  </div>
</template>

<style scoped>
.theme-picker {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 14px;
}
.theme-label {
  font-size: 12.5px;
  color: var(--muted);
}
.theme-options {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.theme-options button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #1e293b;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 13px;
  font-size: 12.5px;
  cursor: pointer;
  transition: 0.2s;
}
.theme-options button:hover {
  border-color: #3b82f6;
  color: #dbeafe;
}
.theme-options button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.grade-picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 14px;
}
.grade-picks button {
  background: #1e293b;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12.5px;
  cursor: pointer;
  transition: 0.2s;
}
.grade-picks button:hover {
  border-color: #3b82f6;
}
.grade-picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.continue {
  display: inline-block;
  margin-top: 12px;
  background: #1e293b;
  border: 1px solid #3b82f6;
  color: #bfdbfe;
  border-radius: 9px;
  padding: 7px 14px;
  font-size: 12.5px;
  text-decoration: none;
}
.continue:hover {
  background: #172554;
}
.recent {
  margin-top: 20px;
}
.recent-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}
.recent h2 {
  margin: 0;
  font-size: 14px;
  color: #93c5fd;
}
.recent-more {
  display: none;
  background: #1e293b;
  border: 1px solid #334155;
  color: #93c5fd;
  border-radius: 999px;
  padding: 3px 12px;
  font-size: 11.5px;
  cursor: pointer;
  font-family: inherit;
}
.recent-more:hover {
  border-color: #3b82f6;
}
.recent-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.recent-list a {
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 8px 12px;
  text-decoration: none;
  color: #e2e8f0;
  font-size: 12.5px;
}
.recent-list a:hover {
  border-color: #3b82f6;
}
.r-title {
  font-weight: 700;
}
.r-meta {
  color: #64748b;
  font-size: 11px;
}
@media (max-width: 820px) {
  .recent-list a.extra {
    display: none;
  }
  .recent-list.show-all a.extra {
    display: flex;
  }
  .recent-more {
    display: inline-block;
  }
}
.subjects {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  margin-top: 22px;
}
.subject {
  display: block;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 20px;
  text-decoration: none;
  color: inherit;
  transition: 0.2s;
}
.subject:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}
.top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.icon {
  font-size: 26px;
}
.name {
  font-size: 18px;
  font-weight: 800;
  color: #e2e8f0;
}
.last-tag {
  margin-left: auto;
  font-size: 10.5px;
  color: #fbbf24;
  border: 1px solid #92400e;
  background: #451a03;
  border-radius: 999px;
  padding: 1px 8px;
}
.desc {
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.7;
  margin: 0;
  min-height: 44px;
}
.meta {
  margin-top: 14px;
  font-size: 12px;
  color: var(--accent);
}
.help-card {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  padding: 15px 18px;
  background: #1e293b;
  border: 1px dashed #475569;
  border-radius: 14px;
  text-decoration: none;
  color: inherit;
  transition: 0.2s;
}
.help-card:hover {
  border-color: #3b82f6;
  background: #172554;
}
.help-icon {
  font-size: 20px;
}
.help-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.help-title {
  font-size: 14px;
  font-weight: 700;
  color: #e2e8f0;
}
.help-desc {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.6;
}
.help-arrow {
  margin-left: auto;
  color: #64748b;
}
.empty {
  margin-top: 22px;
  background: #1e293b;
  border: 1px dashed #334155;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 13.5px;
}
</style>
