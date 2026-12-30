<script setup lang="ts">
import { computed, ref } from 'vue'

type ChangeKey = 'height' | 'secondary' | 'organs' | 'maturation'
type HealthKey = 'nutrition' | 'sleep' | 'mind' | 'hygiene'

const changes: { key: ChangeKey; name: string; title: string; desc: string }[] = [
  { key: 'height', name: '身高突增', title: '显著特点：身高突增', desc: '青春期是生长发育的第二个高峰期，身高迅速增长，体重也明显增加。' },
  { key: 'secondary', name: '第二性征', title: '出现第二性征', desc: '在性激素作用下，男孩出现喉结突出、声音变粗、长出胡须等；女孩乳房发育、骨盆变宽、声音变细等。' },
  { key: 'organs', name: '内部器官完善', title: '内脏与神经系统更完善', desc: '心脏和肺等器官功能明显增强，神经系统调节能力大大提高，记忆力与思维力发展。' },
  { key: 'maturation', name: '月经与遗精', title: '生殖器官迅速发育成熟', desc: '女孩出现月经、男孩出现遗精，都是正常的生理现象，不必惊慌，应注意清洁与卫生。' }
]
const healths: { key: HealthKey; name: string; advice: string }[] = [
  { key: 'nutrition', name: '合理营养与锻炼', advice: '均衡摄入六类营养物质，保证蛋白质、钙和维生素；坚持体育锻炼，增强体质。' },
  { key: 'sleep', name: '充足睡眠', advice: '作息规律、不熬夜，保证充足睡眠，有利于生长激素分泌和身体发育。' },
  { key: 'mind', name: '正确对待心理变化', advice: '独立意识增强、有朦胧的性意识都属正常；与老师、家长坦诚沟通，专注学习，自尊自爱。' },
  { key: 'hygiene', name: '注意个人卫生', advice: '勤洗澡换衣，正确使用卫生用品，女生经期注意保暖与清洁，男生注意遗精后的清洁。' }
]

const change = ref<ChangeKey>('height')
const health = ref<HealthKey>('nutrition')
const activeChange = computed(() => changes.find((c) => c.key === change.value)!)
const activeHealth = computed(() => healths.find((h) => h.key === health.value)!)

function reset() {
  change.value = 'height'
  health.value = 'nutrition'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">青春期：身体变化与卫生保健</span>
      <span class="sub">切换身体变化主题与保健建议，观察身高突增曲线及青春期的科学应对</span>
    </div>

    <div class="picks">
      <button v-for="c in changes" :key="c.key" type="button" :class="{ on: change === c.key }" @click="change = c.key">
        {{ c.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="h in healths" :key="h.key" type="button" :class="{ on: health === h.key }" @click="health = h.key">
        {{ h.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="青春期身高增长速度曲线、身体变化标注与卫生保健建议示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="pub-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-amber)" />
        </marker>
      </defs>

      <!-- 左：身高增长曲线 -->
      <rect x="14" y="14" width="340" height="156" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">身高增长速度曲线（两个高峰期）</text>
      <line x1="44" y1="142" x2="336" y2="142" class="axis" />
      <line x1="44" y1="50" x2="44" y2="142" class="axis" />
      <text x="44" y="154" class="muted" font-size="8.5">婴儿</text>
      <text x="132" y="154" class="muted" font-size="8.5">儿童期</text>
      <text x="232" y="154" class="muted" font-size="8.5">青春期</text>
      <text x="308" y="154" class="muted" font-size="8.5">成年</text>
      <path d="M48 138 Q70 60 92 122 Q130 138 172 134 Q196 132 214 118 Q236 56 258 102 Q282 136 330 140"
        class="curve" :class="{ highlight: change === 'height' }" />
      <circle cx="72" cy="76" r="5" class="peak" />
      <text x="72" y="68" text-anchor="middle" class="muted" font-size="9">第一高峰</text>
      <circle cx="236" cy="74" r="6" :class="change === 'height' ? 'peak-on' : 'peak'" />
      <text x="236" y="64" text-anchor="middle" class="accent" font-size="9.5">第二高峰（身高突增）</text>
      <line x1="236" y1="80" x2="236" y2="140" class="guide" />

      <!-- 左下：身体变化示意 -->
      <rect x="14" y="180" width="340" height="130" rx="12" class="panel" />
      <text x="28" y="202" class="accent" font-size="13">身体变化：{{ activeChange.name }}</text>
      <!-- 简化人体轮廓 -->
      <circle cx="76" cy="230" r="12" class="body" />
      <path d="M76 242 L76 278 M76 250 L54 272 M76 250 L98 272 M76 278 L62 302 M76 278 L90 302" class="body-line" />
      <g v-if="change === 'height'">
        <line x1="126" y1="216" x2="126" y2="302" class="measure" marker-end="url(#pub-arrow)" />
        <text x="140" y="242" class="accent" font-size="11">身高迅速增长</text>
        <text x="140" y="262" class="txt" font-size="10">体重明显增加，骨骼快速生长</text>
        <text x="140" y="284" class="muted" font-size="9.5">保证营养、睡眠与运动</text>
      </g>
      <g v-else-if="change === 'secondary'">
        <circle cx="76" cy="232" r="17" class="ring" />
        <circle cx="76" cy="266" r="18" class="ring" />
        <text x="132" y="238" class="accent" font-size="11">男孩：喉结突出、声音变粗、长胡须</text>
        <text x="132" y="260" class="accent" font-size="11">女孩：乳房发育、骨盆变宽、声音变细</text>
        <text x="132" y="284" class="muted" font-size="9.5">由性激素调节，属于正常发育现象</text>
      </g>
      <g v-else-if="change === 'organs'">
        <circle cx="72" cy="228" r="5" class="organ-dot" />
        <circle cx="70" cy="256" r="6" class="organ-dot" />
        <circle cx="82" cy="256" r="6" class="organ-dot" />
        <text x="132" y="238" class="accent" font-size="11">心脏收缩有力，肺活量明显增大</text>
        <text x="132" y="260" class="accent" font-size="11">神经系统调节与分析能力增强</text>
        <text x="132" y="284" class="muted" font-size="9.5">适当体育锻炼可促进心肺功能</text>
      </g>
      <g v-else>
        <circle cx="76" cy="276" r="18" class="ring" />
        <text x="132" y="238" class="accent" font-size="11">女孩出现月经、男孩出现遗精</text>
        <text x="132" y="260" class="txt" font-size="10">是生殖器官成熟正常的生理表现</text>
        <text x="132" y="284" class="muted" font-size="9.5">注意清洁卫生，无需焦虑或羞怯</text>
      </g>

      <!-- 右：保健卡 -->
      <rect x="366" y="14" width="280" height="296" rx="12" class="panel" />
      <text x="380" y="36" class="accent" font-size="13">青春期卫生保健</text>
      <g v-for="(h, i) in healths" :key="h.key" class="clickable" @click="health = h.key">
        <rect x="380" :y="52 + i * 58" width="252" height="50" rx="9" class="care" :class="{ on: health === h.key }" />
        <circle cx="398" :cy="77 + i * 58" r="10" class="care-num" />
        <text x="398" :y="81 + i * 58" text-anchor="middle" class="ink" font-size="10">{{ i + 1 }}</text>
        <text x="416" :y="74 + i * 58" :class="health === h.key ? 'accent' : 'txt'" font-size="11">{{ h.name }}</text>
        <text x="416" :y="92 + i * 58" class="muted" font-size="9">{{ h.advice.slice(0, 16) }}</text>
      </g>

      <!-- 底部 -->
      <rect x="14" y="320" width="632" height="88" rx="12" class="panel" />
      <text x="28" y="342" class="accent" font-size="11.5">{{ activeChange.title }}：{{ activeChange.desc.slice(0, 34) }}</text>
      <text x="28" y="364" class="txt" font-size="10.5">{{ activeChange.desc.slice(34) }}</text>
      <text x="28" y="390" class="title-txt" font-size="10.5">保健建议 · {{ activeHealth.name }}：{{ activeHealth.advice }}</text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">变化：{{ activeChange.name }} · 保健：{{ activeHealth.name }}</span>
    </div>

    <div class="row">
      <b>要点：</b>
      <span>青春期是生长发育的第二个高峰期，显著特点是身高突增，并出现第二性征、月经或遗精等正常生理变化。</span>
    </div>
    <div class="note">应正确对待身体与心理变化，合理营养、坚持锻炼、充足睡眠、注意个人卫生，遇到困惑主动与家长或老师沟通。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.ink { fill: var(--jb2-ink); }
.axis { stroke: var(--jb2-border); stroke-width: 1.4; }
.curve { fill: none; stroke: var(--jb2-blue); stroke-width: 2.6; stroke-linecap: round; }
.curve.highlight { stroke: var(--jb2-amber); stroke-width: 3.4; }
.peak { fill: var(--jb2-blue); }
.peak-on { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); stroke-width: 2; }
.guide { stroke: var(--jb2-amber); stroke-width: 1.2; stroke-dasharray: 4 3; }
.body { fill: var(--jb2-panel); stroke: var(--jb2-cyan); stroke-width: 1.8; }
.body-line { fill: none; stroke: var(--jb2-cyan); stroke-width: 2.6; stroke-linecap: round; }
.measure { stroke: var(--jb2-amber); stroke-width: 2.4; }
.ring { fill: none; stroke: var(--jb2-rose); stroke-width: 2.2; stroke-dasharray: 4 3; }
.organ-dot { fill: var(--jb2-rose); }
.care { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; }
.care.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.care-num { fill: var(--jb2-amber); }
.clickable { cursor: pointer; }
</style>
