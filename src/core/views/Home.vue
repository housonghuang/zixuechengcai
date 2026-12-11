<script setup lang="ts">
import { subjects } from '../registry'
</script>

<template>
  <div>
    <h1 class="page-title">自学成才</h1>
    <p class="page-sub">选择学科开始。当前从化学必修第一册开始，数学 / 物理框架已预留。</p>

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
