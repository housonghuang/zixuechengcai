<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getChapter, getSubject } from '../registry'
import ExerciseList from '../components/ExerciseList.vue'

const MindMap = defineAsyncComponent(() => import('../components/MindMap.vue'))

const route = useRoute()
const router = useRouter()
const subject = computed(() => getSubject(String(route.params.subjectId)))
const chapter = computed(() => getChapter(String(route.params.subjectId), String(route.params.chapterId)))

const showUnit = ref(route.query.unit === '1')

function scrollToUnit() {
  nextTick(() => {
    document.querySelector('.unit')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

function toggleUnit() {
  const next = !showUnit.value
  showUnit.value = next
  const query = { ...route.query }
  if (next) {
    query.unit = '1'
  } else {
    delete query.unit
  }
  router.replace({ query })
}

watch(
  () => route.query.unit,
  (v) => {
    showUnit.value = v === '1'
    if (v === '1') scrollToUnit()
  }
)

onMounted(() => {
  if (route.query.unit === '1') scrollToUnit()
})
</script>

<template>
  <div v-if="chapter && subject">
    <div class="crumb">
      <RouterLink :to="`/${subject.id}`">{{ subject.icon }} {{ subject.name }}</RouterLink>
      <span>/</span>
      <span>{{ chapter.title }}</span>
    </div>

    <h1 class="page-title">{{ chapter.title }}</h1>
    <p class="page-sub">{{ chapter.summary }}</p>

    <MindMap v-if="chapter.mindmap" :markdown="chapter.mindmap" />

    <ul class="lessons">
      <li v-for="l in chapter.lessons" :key="l.id" class="li-anim">
        <RouterLink :to="`/${subject.id}/${chapter.id}/${l.id}`">
          <span class="dot"></span>
          <span class="name">{{ l.title }}</span>
          <span v-if="l.anims?.length" class="has-anim">含动画</span>
          <span class="arrow">→</span>
        </RouterLink>
      </li>
    </ul>

    <section v-if="chapter.exercises?.length" class="unit">
      <div class="unit-head">
        <div>
          <h2>单元过关练习</h2>
          <p>{{ chapter.exercises.length }} 道题 · 建议正确率 80% 以上</p>
        </div>
        <button class="unit-btn" @click="toggleUnit">
          {{ showUnit ? '收起' : '开始过关' }}
        </button>
      </div>
      <ExerciseList v-if="showUnit" :exercises="chapter.exercises" :page-size="5" />
    </section>
  </div>
  <div v-else class="empty">没有找到该章节。</div>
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
.lessons {
  list-style: none;
  padding: 0;
  margin: 22px 0 0;
}
.lessons li + li {
  margin-top: 10px;
}
.lessons a {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 14px 18px;
  text-decoration: none;
  color: #e2e8f0;
  transition: 0.2s;
}
.lessons a:hover {
  border-color: #3b82f6;
  transform: translateX(3px);
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3b82f6;
}
.name {
  flex: 1;
  font-weight: 600;
}
.has-anim {
  font-size: 11px;
  color: #fbbf24;
  border: 1px solid #92400e;
  background: #451a03;
  padding: 2px 8px;
  border-radius: 999px;
}
.arrow {
  color: #64748b;
}
.empty {
  color: #94a3b8;
}
.unit {
  margin-top: 28px;
}
.unit-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.unit-head h2 {
  margin: 0;
  font-size: 17px;
  color: #fbbf24;
}
.unit-head p {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: #94a3b8;
}
.unit-btn {
  background: #f59e0b;
  color: #1f2937;
  border: 0;
  border-radius: 9px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}
.unit-btn:hover {
  background: #fbbf24;
}
</style>
