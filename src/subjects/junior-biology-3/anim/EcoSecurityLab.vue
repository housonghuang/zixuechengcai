<script setup lang="ts">
import { computed, ref } from 'vue'

type ViewKey = 'reserve' | 'lowcarbon' | 'restore' | 'invasive' | 'law'
type ThreatKey = 'invasive' | 'disposable' | 'pollution'

const views: {
  key: ViewKey
  label: string
  title: string
  points: string[]
  duty: string
}[] = [
  {
    key: 'reserve',
    label: '建立自然保护区',
    title: '就地保护 · 保护生物多样性',
    points: ['保护野生动植物及其栖息地', '划定核心区、缓冲区和实验区', '是保护生物多样性最有效的措施'],
    duty: '不进入保护区核心区，不惊扰、不捕杀野生动物'
  },
  {
    key: 'lowcarbon',
    label: '绿色低碳生活',
    title: '节约资源 · 减少碳排放',
    points: ['节约用水用电，减少浪费', '绿色出行：步行、骑行、公共交通', '垃圾分类，少用一次性塑料制品'],
    duty: '从身边小事做起，践行低碳、节约的生活方式'
  },
  {
    key: 'restore',
    label: '生态修复',
    title: '恢复受损生态系统的功能',
    points: ['植树造林、退耕还林还草、退田还湖', '治理水土流失与土地荒漠化', '修复湿地，改善水与土壤环境'],
    duty: '爱护花草树木，不随意破坏植被与水域'
  },
  {
    key: 'invasive',
    label: '防范外来物种入侵',
    title: '严防外来物种破坏本地生态平衡',
    points: ['外来物种缺少天敌，可能大量繁殖', '如水葫芦、福寿螺会挤占本地物种生存空间', '不随意引进、放生或丢弃外来生物'],
    duty: '不购买、不随意放生外来宠物和水生生物'
  },
  {
    key: 'law',
    label: '法规与责任',
    title: '生态安全是国家安全的重要组成部分',
    points: ['遵守环境保护与野生动物保护法律法规', '防治污染，保护生物多样性', '发现破坏生态行为及时劝阻或举报'],
    duty: '增强生态安全意识，依法履行保护环境的责任'
  }
]

const threats: { key: ThreatKey; label: string; impact: string; action: string }[] = [
  { key: 'invasive', label: '随意放生外来物种', impact: '挤占本地物种生存空间', action: '不引种、不放生' },
  { key: 'disposable', label: '大量使用一次性用品', impact: '浪费资源、增加垃圾与碳排放', action: '自带餐具、重复使用' },
  { key: 'pollution', label: '污水废气直接排放', impact: '污染水体与大气，破坏生态平衡', action: '达标排放、绿色生产' }
]

const view = ref<ViewKey>('reserve')
const activeThreats = ref<Record<ThreatKey, boolean>>({
  invasive: false,
  disposable: false,
  pollution: false
})

const activeView = computed(() => views.find((v) => v.key === view.value)!)
const threatCount = computed(() => threats.filter((t) => activeThreats.value[t.key]).length)
const score = computed(() => Math.max(20, 100 - threatCount.value * 25))
const levelText = computed(() =>
  threatCount.value === 0 ? '生态安全状态良好' : threatCount.value === 1 ? '存在明显风险' : '风险较高，需立即治理'
)

function toggleThreat(key: ThreatKey) {
  activeThreats.value[key] = !activeThreats.value[key]
}
function reset() {
  view.value = 'reserve'
  activeThreats.value = { invasive: false, disposable: false, pollution: false }
}
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">维护生态安全：措施与责任</span>
      <span class="sub">切换保护措施并开关风险情景，观察生态安全状态如何变化</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">
        {{ v.label }}
      </button>
    </div>
    <div class="picks">
      <button
        v-for="th in threats"
        :key="th.key"
        type="button"
        :class="{ on: activeThreats[th.key] }"
        @click="toggleThreat(th.key)"
      >
        {{ activeThreats[th.key] ? '⚠ ' : '✓ ' }}{{ th.label }}
      </button>
      <button type="button" @click="reset">重置</button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="生态安全风险情景与保护措施、个人责任示意图">
      <rect x="0" y="0" width="660" height="420" class="svg-bg" />

      <!-- 左：生态安全状态 -->
      <rect x="14" y="14" width="330" height="286" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">生态安全状态评估</text>
      <text x="28" y="54" class="muted" font-size="9.5">生态安全是国家安全的重要组成部分</text>

      <!-- 盾牌 -->
      <path d="M179 72 L226 88 L226 134 Q226 170 179 190 Q132 170 132 134 L132 88 Z"
        :class="threatCount === 0 ? 'shield safe' : threatCount === 1 ? 'shield warn' : 'shield danger'" />
      <text x="179" y="130" text-anchor="middle" class="ink" font-size="24" font-weight="700">{{ score }}</text>
      <text x="179" y="152" text-anchor="middle" class="ink" font-size="9.5">生态安全指数</text>
      <text x="179" y="208" text-anchor="middle" class="title-txt" font-size="11">{{ levelText }}</text>

      <!-- 风险情景列表 -->
      <g v-for="(th, i) in threats" :key="th.key">
        <rect x="28" :y="222 + i * 24" width="302" height="20" rx="6"
          :class="activeThreats[th.key] ? 'threat on' : 'threat'" />
        <text x="38" :y="236 + i * 24" :class="activeThreats[th.key] ? 'rose' : 'txt'" font-size="9.5">
          {{ activeThreats[th.key] ? '⚠ ' + th.label + '：' + th.impact : '✓ ' + th.label + '：' + th.action }}
        </text>
      </g>

      <!-- 右：措施详情 -->
      <rect x="356" y="14" width="290" height="286" rx="12" class="panel" />
      <text x="370" y="36" class="accent" font-size="13">{{ activeView.title }}</text>
      <rect x="370" y="50" width="262" height="112" rx="10" class="chip" />
      <text x="382" y="72" class="title-txt" font-size="11">{{ activeView.label }}</text>
      <text v-for="(p, i) in activeView.points" :key="i" x="382" :y="94 + i * 21" class="txt" font-size="9.8">
        {{ i + 1 }}. {{ p }}
      </text>
      <rect x="370" y="174" width="262" height="110" rx="10" class="chip" />
      <text x="382" y="196" class="title-txt" font-size="11">我们每个人的责任</text>
      <text x="382" y="218" class="txt" font-size="10">{{ activeView.duty }}</text>
      <text x="382" y="242" class="muted" font-size="9.5">保护生物多样性，不乱扔垃圾、</text>
      <text x="382" y="258" class="muted" font-size="9.5">不捕杀野生动物、不破坏栖息地；</text>
      <text x="382" y="274" class="muted" font-size="9.5">发现破坏生态的行为及时劝阻或举报。</text>

      <!-- 底部总结 -->
      <rect x="14" y="310" width="632" height="98" rx="12" class="panel" />
      <text x="28" y="332" class="accent" font-size="11.5">维护生态安全的途径</text>
      <text x="152" y="332" class="txt" font-size="10.5">保护生物多样性 · 防治污染 · 节约资源 · 生态修复 · 防范外来物种入侵</text>
      <text x="28" y="354" class="txt" font-size="10.5">
        建立自然保护区是保护生物多样性最有效的措施；面对全球性环境问题，需要各国共同合作。
      </text>
      <text x="28" y="376" class="muted" font-size="9.5">
        当前风险情景 {{ threatCount }} 项：{{ threatCount ? threats.filter((t) => activeThreats[t.key]).map((t) => t.label).join('、') : '无，应继续保持绿色低碳的生活方式' }}
      </text>
      <rect x="28" y="386" width="596" height="8" rx="4" class="progress-track" />
      <rect x="28" y="386" :width="596 * score / 100" height="8" rx="4"
        :class="score >= 75 ? 'progress-fill good' : score >= 50 ? 'progress-fill warn' : 'progress-fill bad'" />
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: score + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">生态安全指数 {{ score }} / 100 · 风险情景 {{ threatCount }} 项 · {{ levelText }}</span>
    </div>

    <div class="row">
      <b>要点：</b>
      <span>生态安全属国家安全；建立自然保护区、绿色低碳生活、生态修复、防范外来物种入侵及法律法规共同守护生物圈。</span>
    </div>
    <div class="note">点击风险情景按钮可模拟人为破坏对生态安全指数的影响，点击「重置」恢复良好状态。</div>
  </div>
</template>

<style scoped>
.svg-bg { fill: var(--jb3-bg); }
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.4; }
.chip { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.shield { stroke-width: 2.4; }
.shield.safe { fill: var(--jb3-green); stroke: var(--jb3-green-deep); }
.shield.warn { fill: var(--jb3-amber); stroke: var(--jb3-amber-deep); }
.shield.danger { fill: var(--jb3-rose); stroke: var(--jb3-rose-deep); }
.threat { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.threat.on { fill: var(--jb3-rose-deep); stroke: var(--jb3-rose); stroke-width: 1.4; opacity: 0.85; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-amber); }
.title-txt { fill: var(--jb3-title); }
.rose { fill: var(--jb3-amber); }
.ink { fill: var(--jb3-ink); }
.progress-track { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.progress-fill.good { fill: var(--jb3-green); }
.progress-fill.warn { fill: var(--jb3-amber); }
.progress-fill.bad { fill: var(--jb3-rose); }
.controls { margin-top: 8px; }
</style>
