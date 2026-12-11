<script setup lang="ts">
import { computed } from 'vue'
import { getSubject } from '../registry'

const props = defineProps<{ subjectId: string; name: string }>()

const entry = computed(() => getSubject(props.subjectId)?.anims?.[props.name])
</script>

<template>
  <component :is="entry.component" v-if="entry" v-bind="entry.props || {}" />
  <div v-else class="missing">动画「{{ name }}」尚未在学科模块中注册</div>
</template>

<style scoped>
.missing {
  margin: 16px 0;
  padding: 14px 16px;
  border: 1px dashed #475569;
  border-radius: 12px;
  color: #94a3b8;
  font-size: 13px;
}
</style>
