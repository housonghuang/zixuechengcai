<script setup lang="ts">
import { computed, ref } from 'vue'

type Fn = 'sin' | 'cos' | 'tan'
const fn = ref<Fn>('sin')

const signs: Record<Fn, string[]> = {
  sin: ['+', '+', '−', '−'],
  cos: ['+', '−', '−', '+'],
  tan: ['+', '−', '+', '−']
}
const names = ['第一象限', '第二象限', '第三象限', '第四象限']
const label = computed(() => (fn.value === 'sin' ? 'sinα' : fn.value === 'cos' ? 'cosα' : 'tanα'))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">三角函数符号规律</span>
      <span class="sub">一全正，二正弦，三正切，四余弦</span>
    </div>

    <div class="tabs">
      <button :class="{ on: fn === 'sin' }" @click="fn = 'sin'">sinα</button>
      <button :class="{ on: fn === 'cos' }" @click="fn = 'cos'">cosα</button>
      <button :class="{ on: fn === 'tan' }" @click="fn = 'tan'">tanα</button>
    </div>

    <div class="grid">
      <div v-for="(n, i) in names" :key="n" class="quad" :class="signs[fn][i] === '+' ? 'pos' : 'neg'">
        <div class="q-name">{{ n }}</div>
        <div class="q-sign">{{ label }} {{ signs[fn][i] }}</div>
      </div>
    </div>

    <div class="note">符号由终边所在象限决定；记忆口诀：一全正，二正弦，三正切，四余弦。</div>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 8px 0; }
.tabs button { background: #0b1220; border: 1px solid #334155; color: #94a3b8; border-radius: 999px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.quad { border-radius: 12px; padding: 18px; border: 1px solid; }
.quad.pos { background: #052e16; border-color: #166534; color: #86efac; }
.quad.neg { background: #450a0a; border-color: #991b1b; color: #fca5a5; }
.q-name { font-size: 12.5px; opacity: 0.85; }
.q-sign { margin-top: 6px; font-size: 20px; font-weight: 800; font-family: Consolas, 'Courier New', monospace; }
.note { margin-top: 12px; font-size: 12.5px; color: #94a3b8; line-height: 1.7; }
</style>
