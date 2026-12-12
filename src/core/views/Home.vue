<script setup lang="ts">
import { computed } from 'vue'
import { subjects } from '../registry'
import { useRecent } from '../storage/recent'

const recent = useRecent()
const recentList = computed(() => recent.value.slice(0, 5))
</script>

<template>
  <div>
    <h1 class="page-title">自学成才</h1>
    <p class="page-sub">选择学科开始。当前从化学必修第一册开始，数学 / 物理框架已预留。</p>

    <section v-if="recentList.length" class="recent">
      <h2>最近学习</h2>
      <div class="recent-list">
        <RouterLink
          v-for="r in recentList"
          :key="`${r.subjectId}/${r.chapterId}/${r.lessonId}`"
          :to="`/${r.subjectId}/${r.chapterId}/${r.lessonId}`"
        >
          <span class="r-title">{{ r.title }}</span>
          <span class="r-meta">
            {{ r.subjectName }} · {{ r.chapterTitle }} ·
            {{ new Date(r.at).toLocaleDateString('zh-CN') }}
          </span>
        </RouterLink>
      </div>
    </section>

    <div class="subjects">
      <RouterLink
        v-for="s in subjects"
        :key="s.id"
        :to="`/${s.id}`"
        class="subject"
        :style="{ '--accent': s.color }"
      >
        <div class="top">
          <span class="icon">{{ s.icon }}</span>
          <span class="name">{{ s.name }}</span>
        </div>
        <p class="desc">{{ s.description }}</p>
        <div class="meta">{{ s.chapters.length }} 章 →</div>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.recent {
  margin-top: 20px;
}
.recent h2 {
  margin: 0 0 8px;
  font-size: 14px;
  color: #93c5fd;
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
</style>
