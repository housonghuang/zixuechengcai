<script setup lang="ts">
import { computed, ref } from 'vue'

type ThreatKey = 'habitat' | 'overuse' | 'pollution' | 'invasive' | 'climate'
type MeasureKey = 'habitat-protect' | 'reserve' | 'exsitu' | 'law' | 'lowcarbon'

const threats: { key: ThreatKey; label: string; desc: string; priority: MeasureKey }[] = [
  { key: 'habitat', label: '栖息地丧失', desc: '开垦、修路和城市建设使栖息地丧失与碎片化，种群被分割、食物和繁殖场所减少。', priority: 'reserve' },
  { key: 'overuse', label: '过度开发', desc: '乱捕滥猎、过度采挖和超载捕捞使种群数量急剧下降，甚至濒临灭绝。', priority: 'law' },
  { key: 'pollution', label: '环境污染', desc: '废水、废气和农药等污染毒害生物，改变水体与土壤环境，破坏生态系统。', priority: 'lowcarbon' },
  { key: 'invasive', label: '外来物种入侵', desc: '外来物种因缺少天敌而大量繁殖，抢占资源、挤压本地物种的生存空间。', priority: 'law' },
  { key: 'climate', label: '气候变化', desc: '气温升高与极端天气改变栖息地和生物节律，威胁物种生存。', priority: 'lowcarbon' }
]
const measures: { key: MeasureKey; label: string; desc: string; tier: number }[] = [
  { key: 'habitat-protect', label: '保护栖息环境', desc: '保护生物的栖息环境、保护生态系统的多样性，是保护生物多样性的根本措施。', tier: 0 },
  { key: 'reserve', label: '建立自然保护区', desc: '建立自然保护区属于就地保护，是保护生物多样性最有效的措施。', tier: 1 },
  { key: 'exsitu', label: '迁地保护', desc: '动物园、植物园、水族馆和种质库等迁地保护，是就地保护的重要补充。', tier: 2 },
  { key: 'law', label: '法制管理', desc: '制定并严格执行相关法律法规，加强检疫与执法，规范开发利用行为。', tier: 2 },
  { key: 'lowcarbon', label: '绿色低碳', desc: '节能减排、绿色出行、合理消费与可持续利用，维护生态安全。', tier: 2 }
]
const tiers = ['根本措施：保护栖息环境与生态系统', '最有效措施：建立自然保护区', '配套措施与个人行动']

const threatKey = ref<ThreatKey>('habitat')
const measureKey = ref<MeasureKey>('reserve')
const currentThreat = computed(() => threats.find((t) => t.key === threatKey.value)!)
const currentMeasure = computed(() => measures.find((m) => m.key === measureKey.value)!)
const isPriority = computed(() => currentThreat.value.priority === measureKey.value)
const advice = computed(() =>
  isPriority.value
    ? `针对「${currentThreat.value.label}」，所选对策正是优先措施；同时要牢记：保护栖息环境与生态系统是根本措施。`
    : `针对「${currentThreat.value.label}」，可优先配合「${measures.find((m) => m.key === currentThreat.value.priority)!.label}」；当前所选对策可作为综合保护的一环。`
)

function reset() {
  threatKey.value = 'habitat'
  measureKey.value = 'reserve'
}
</script>

<template>
  <div class="player jb4-player">
    <div class="head">
      <span class="title">人与自然和谐共生：威胁与保护</span>
      <span class="sub">先选威胁、再选保护措施，观察生态系统变化与对策层级</span>
    </div>

    <div class="picks">
      <button v-for="t in threats" :key="t.key" type="button" :class="{ on: threatKey === t.key }" @click="threatKey = t.key">
        {{ t.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="m in measures" :key="m.key" type="button" :class="{ on: measureKey === m.key }" @click="measureKey = m.key">
        {{ m.label }}
      </button>
      <button type="button" @click="reset">重置</button>
      <span class="readout">威胁：{{ currentThreat.label }} · 对策：{{ currentMeasure.label }}</span>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="生物多样性面临的主要威胁与对应保护措施交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="ha-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-green)" />
        </marker>
      </defs>

      <!-- 左侧：威胁情景 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12">威胁：{{ currentThreat.label }}</text>
      <text x="430" y="36" text-anchor="end" class="rose" font-size="10">生态压力</text>

      <path d="M28 240 Q120 186 230 222 Q330 180 430 226 L430 284 L28 284 Z" class="hill" />
      <path d="M28 254 Q220 238 430 256 L430 284 L28 284 Z" class="river" />
      <g :opacity="threatKey === 'overuse' ? 0.25 : 1">
        <path d="M70 232 L70 176 M132 226 L132 172 M356 224 L356 170" class="tree-trunk" />
        <circle cx="70" cy="168" r="20" class="crown" />
        <circle cx="132" cy="164" r="18" class="crown" />
        <circle cx="356" cy="162" r="19" class="crown" />
        <ellipse cx="248" cy="236" rx="11" ry="6" class="animal" />
        <path d="M244 230 L242 218 M254 230 L256 218" class="animal" />
        <path d="M290 120 Q302 106 314 120 Q302 130 290 120 Z" class="animal" />
      </g>

      <g v-if="threatKey === 'habitat'">
        <rect x="28" y="242" width="402" height="24" rx="3" class="road" />
        <line x1="28" y1="254" x2="430" y2="254" class="road-line" />
        <path d="M180 152 L180 236 M274 152 L274 236" class="fence" />
        <text x="229" y="84" text-anchor="middle" class="rose" font-size="10">栖息地被道路与开垦分割、碎片化</text>
      </g>
      <g v-else-if="threatKey === 'overuse'">
        <path d="M186 82 L186 176 Q186 194 204 194 Q222 194 222 176" class="net" />
        <path d="M186 110 L222 110 M186 138 L222 138 M186 166 L222 166 M204 82 L204 194" class="net" />
        <path d="M248 96 L248 150 L258 158" class="hook" />
        <text x="229" y="216" text-anchor="middle" class="rose" font-size="10">乱捕滥猎、过度采挖与超载捕捞</text>
      </g>
      <g v-else-if="threatKey === 'pollution'">
        <rect x="304" y="120" width="88" height="86" rx="6" class="factory" />
        <rect x="326" y="82" width="16" height="40" class="chimney" />
        <circle cx="334" cy="70" r="12" class="smoke" />
        <circle cx="354" cy="58" r="15" class="smoke" />
        <path d="M28 260 Q220 246 430 264" class="dirty-water" />
        <text x="180" y="96" text-anchor="middle" class="rose" font-size="10">废水、废气与农药污染环境</text>
      </g>
      <g v-else-if="threatKey === 'invasive'">
        <circle cx="232" cy="190" r="32" class="invasive" />
        <circle cx="268" cy="204" r="24" class="invasive" />
        <circle cx="204" cy="212" r="20" class="invasive" />
        <text x="229" y="84" text-anchor="middle" class="rose" font-size="10">外来物种缺少天敌，大量繁殖</text>
        <text x="229" y="104" text-anchor="middle" class="txt" font-size="9">本地物种生存空间被挤压</text>
      </g>
      <g v-else>
        <circle cx="360" cy="92" r="30" class="hot-sun" />
        <path d="M296 112 Q306 100 316 112 M296 130 Q306 118 316 130" class="heat" />
        <path d="M120 258 Q220 248 320 260" class="dry-river" />
        <text x="188" y="90" text-anchor="middle" class="rose" font-size="10">气候变暖、极端天气增多</text>
      </g>
      <text x="229" y="302" text-anchor="middle" class="muted" font-size="9">{{ currentThreat.desc.slice(0, 29) }}</text>

      <!-- 右侧：保护对策 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel" />
      <text x="470" y="36" class="accent" font-size="12">对策：{{ currentMeasure.label }}</text>

      <g v-if="measureKey === 'habitat-protect'">
        <path d="M480 220 Q550 160 622 220 L622 252 L480 252 Z" class="eco-hill" />
        <path d="M510 210 L510 166 M552 204 L552 152 M594 210 L594 168" class="tree-trunk" />
        <circle cx="510" cy="158" r="15" class="crown" />
        <circle cx="552" cy="144" r="17" class="crown" />
        <circle cx="594" cy="160" r="15" class="crown" />
        <circle cx="484" cy="116" r="9" class="dot-green" />
        <circle cx="550" cy="92" r="9" class="dot-green" />
        <circle cx="616" cy="116" r="9" class="dot-green" />
        <path d="M492 120 L542 98 M558 98 L608 120 M492 120 L550 150 L608 120" class="web" />
        <text x="551" y="276" text-anchor="middle" class="accent" font-size="10">根本措施</text>
        <text x="551" y="294" text-anchor="middle" class="txt" font-size="8.5">保护栖息环境与生态系统</text>
      </g>
      <g v-else-if="measureKey === 'reserve'">
        <rect x="478" y="92" width="146" height="136" rx="10" class="reserve-area" />
        <path d="M490 196 L490 112 M612 196 L612 112 M490 112 Q551 84 612 112" class="reserve-fence" />
        <path d="M510 186 L510 148 M582 186 L582 148" class="tree-trunk" />
        <circle cx="510" cy="140" r="13" class="crown" />
        <circle cx="582" cy="140" r="13" class="crown" />
        <ellipse cx="550" cy="198" rx="10" ry="6" class="animal" />
        <rect x="510" y="60" width="82" height="24" rx="7" class="tag-on" />
        <text x="551" y="76" text-anchor="middle" class="accent" font-size="9">自然保护区</text>
        <text x="551" y="256" text-anchor="middle" class="accent" font-size="10">就地保护 · 最有效措施</text>
        <text x="551" y="278" text-anchor="middle" class="txt" font-size="8.5">保护生物及其栖息环境</text>
      </g>
      <g v-else-if="measureKey === 'exsitu'">
        <rect x="474" y="82" width="70" height="88" rx="9" class="chip" />
        <text x="509" y="104" text-anchor="middle" class="title-txt" font-size="9.5">植物园</text>
        <path d="M509 154 L509 122 M509 134 L498 124 M509 134 L520 124" class="plant" />
        <rect x="558" y="82" width="70" height="88" rx="9" class="chip" />
        <text x="593" y="104" text-anchor="middle" class="title-txt" font-size="9.5">种质库</text>
        <rect x="572" y="122" width="42" height="34" rx="4" class="seed-box" />
        <circle cx="584" cy="140" r="4" class="dot-amber" />
        <circle cx="598" cy="140" r="4" class="dot-amber" />
        <rect x="474" y="186" width="154" height="48" rx="9" class="callout" />
        <text x="551" y="206" text-anchor="middle" class="txt" font-size="9">动物园、水族馆迁地保护</text>
        <text x="551" y="224" text-anchor="middle" class="muted" font-size="8.5">为濒危物种保留种群</text>
        <text x="551" y="264" text-anchor="middle" class="accent" font-size="9.5">就地保护的补充措施</text>
      </g>
      <g v-else-if="measureKey === 'law'">
        <path d="M551 74 L610 94 L610 148 Q610 196 551 222 Q492 196 492 148 L492 94 Z" class="shield" />
        <text x="551" y="156" text-anchor="middle" class="on-txt" font-size="26">法</text>
        <text x="551" y="258" text-anchor="middle" class="accent" font-size="10">依法保护与检疫</text>
        <text x="551" y="278" text-anchor="middle" class="txt" font-size="8.5">禁止乱捕滥猎、严控外来物种</text>
        <text x="551" y="294" text-anchor="middle" class="muted" font-size="8.5">加强执法与国际合作</text>
      </g>
      <g v-else>
        <circle cx="551" cy="124" r="34" class="leaf-bg" />
        <path d="M532 142 Q530 106 568 102 Q570 138 532 142 Z" class="leaf" />
        <path d="M534 140 Q550 124 566 106" class="leaf-vein" />
        <path d="M500 196 L602 196 M516 196 L536 174 L570 174 L590 196" class="bike" />
        <circle cx="522" cy="200" r="10" class="wheel" />
        <circle cx="580" cy="200" r="10" class="wheel" />
        <text x="551" y="244" text-anchor="middle" class="accent" font-size="10">绿色低碳生活</text>
        <text x="551" y="264" text-anchor="middle" class="txt" font-size="8.5">节能减排、可持续利用</text>
        <text x="551" y="282" text-anchor="middle" class="muted" font-size="8.5">人与自然和谐共生</text>
      </g>

      <!-- 措施层级 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">保护措施层级（随右侧对策高亮）</text>
      <g v-for="(t, i) in tiers" :key="t">
        <rect :x="28 + i * 202" y="358" width="188" height="36" rx="8" :class="currentMeasure.tier === i ? 'tag-on' : 'chip'" />
        <text :x="122 + i * 202" y="381" text-anchor="middle" :class="currentMeasure.tier === i ? 'accent' : 'txt'" font-size="9">
          {{ i + 1 }}. {{ t }}
        </text>
      </g>
    </svg>

    <div class="row"><b>配对：</b><span>{{ advice }}</span></div>
    <div class="row"><b>对策：</b><span>{{ currentMeasure.desc }}</span></div>
    <div class="note">保护生物的栖息环境、保护生态系统的多样性是根本措施；建立自然保护区是最有效措施，并配合迁地保护、法制管理与绿色低碳行动。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.rose { fill: var(--jb4-rose); }
.on-txt { fill: var(--jb4-on-text); }
.hill { fill: var(--jb4-green-deep); fill-opacity: 0.45; }
.river { fill: var(--jb4-water); fill-opacity: 0.55; }
.tree-trunk { stroke: var(--jb4-soil); stroke-width: 5; stroke-linecap: round; }
.crown { fill: var(--jb4-green); fill-opacity: 0.85; }
.animal { fill: var(--jb4-organ); stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.road { fill: var(--jb4-ink); }
.road-line { stroke: var(--jb4-amber); stroke-width: 2; stroke-dasharray: 10 10; }
.fence { stroke: var(--jb4-rose); stroke-width: 2; stroke-dasharray: 6 5; }
.net { fill: none; stroke: var(--jb4-rose); stroke-width: 1.5; }
.hook { fill: none; stroke: var(--jb4-rose); stroke-width: 2.4; stroke-linecap: round; }
.factory { fill: var(--jb4-ink); stroke: var(--jb4-border); stroke-width: 1.4; }
.chimney { fill: var(--jb4-soil); }
.smoke { fill: var(--jb4-muted); fill-opacity: 0.7; }
.dirty-water { fill: none; stroke: var(--jb4-rose); stroke-width: 5; stroke-opacity: 0.7; }
.invasive { fill: var(--jb4-purple); fill-opacity: 0.7; stroke: var(--jb4-rose-deep); stroke-width: 1.5; }
.hot-sun { fill: var(--jb4-amber); fill-opacity: 0.8; }
.heat { fill: none; stroke: var(--jb4-rose); stroke-width: 2; }
.dry-river { fill: none; stroke: var(--jb4-soil); stroke-width: 4; stroke-dasharray: 8 6; }
.eco-hill { fill: var(--jb4-green-deep); fill-opacity: 0.6; }
.dot-green { fill: var(--jb4-green); }
.dot-amber { fill: var(--jb4-amber); }
.web { fill: none; stroke: var(--jb4-green); stroke-width: 1.4; }
.reserve-area { fill: var(--jb4-on); stroke: var(--jb4-green); stroke-width: 1.6; }
.reserve-fence { fill: none; stroke: var(--jb4-green-deep); stroke-width: 2; }
.tag-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.5; }
.chip { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1.2; }
.plant { fill: none; stroke: var(--jb4-green); stroke-width: 2.2; stroke-linecap: round; }
.seed-box { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.shield { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 2.2; }
.leaf-bg { fill: var(--jb4-on); stroke: var(--jb4-green); stroke-width: 1.5; }
.leaf { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.4; }
.leaf-vein { stroke: var(--jb4-bg); stroke-width: 1.4; }
.bike { fill: none; stroke: var(--jb4-accent); stroke-width: 2.6; stroke-linecap: round; }
.wheel { fill: none; stroke: var(--jb4-cyan); stroke-width: 2; }
</style>
