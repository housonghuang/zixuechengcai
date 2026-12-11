<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getSubject } from '../registry'

const route = useRoute()
const subject = computed(() => getSubject(String(route.params.subjectId)))
</script>

<template>
  <div v-if="subject">
    <h1 class="page-title">{{ subject.icon }} {{ subject.name }}</h1>
    <p class="page-sub">{{ subject.description }}</p>

    <div class="chapters">
      <RouterLink
        v-for="ch in subject.chapters"
        :key="ch.id"
        :to="`/${subject.id}/${ch.id}`"
        class="chapter"
      >
        <div class="t">{{ ch.title }}</div>
        <div class="s">{{ ch.summary }}</div>
        <div class="m">{{ ch.lessons.length }} 节 →</div>
      </RouterLink>
    </div>
  </div>
  <div v-else class="empty">没有找到该学科。</div>
</template>

<style scoped>
.chapters {
  display: grid;
  gap: 12px;
  margin-top: 22px;
  max-width: 760px;
}
.chapter {
  display: block;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 16px 18px;
  text-decoration: none;
  color: inherit;
  transition: 0.2s;
}
.chapter:hover {
  border-color: #3b82f6;
  transform: translateX(3px);
}
.t {
  font-weight: 700;
  color: #e2e8f0;
  font-size: 15px;
}
.s {
  font-size: 13px;
  color: #94a3b8;
  margin-top: 6px;
  line-height: 1.7;
}
.m {
  margin-top: 10px;
  font-size: 12px;
  color: #60a5fa;
}
.empty {
  color: #94a3b8;
}
</style>
