<script setup lang="ts">
import { computed, ref } from 'vue'

type ModeKey = 'features' | 'judge'

interface Feature {
  key: string
  name: string
  short: string
  desc: string
  example: string
  cx: number
  cy: number
}
const features: Feature[] = [
  { key: 'nutrition', name: '生活需要营养', short: '营养', desc: '生物的生活需要营养：动物摄取食物，绿色植物通过光合作用制造有机物。', example: '兔子吃草、小麦进行光合作用', cx: 200, cy: 62 },
  { key: 'respire', name: '能进行呼吸', short: '呼吸', desc: '绝大多数生物需要吸入氧气，呼出二氧化碳，分解有机物释放能量。', example: '人呼吸、种子萌发也需要氧气', cx: 322, cy: 108 },
  { key: 'waste', name: '能排出体内废物', short: '排废', desc: '生物能将体内产生的废物排到体外：人排汗、排尿和呼出气体，植物落叶带走废物。', example: '出汗、呼气、秋天落叶', cx: 344, cy: 214 },
  { key: 'response', name: '能对外界刺激作出反应', short: '应激', desc: '生物能对外界刺激作出反应，有利于适应环境。', example: '含羞草受触碰合拢、葵花向太阳', cx: 272, cy: 310 },
  { key: 'growth', name: '能生长、发育和繁殖', short: '生长繁殖', desc: '生物能由小长大，发育到一定阶段会繁殖后代，保证种族延续。', example: '种子萌发成植株、母鸡孵小鸡', cx: 128, cy: 310 },
  { key: 'heredity', name: '有遗传和变异特性', short: '遗传变异', desc: '亲代与子代相似是遗传，子代与亲代及子代之间有差异是变异。', example: '种瓜得瓜（遗传）；一母生九子（变异）', cx: 56, cy: 214 },
  { key: 'cell', name: '除病毒外由细胞构成', short: '细胞构成', desc: '除病毒外，生物体结构和功能的基本单位都是细胞。', example: '草履虫只有一个细胞，人由多种细胞构成', cx: 78, cy: 108 }
]

interface CaseItem {
  key: string
  name: string
  living: boolean
  reason: string
}
const cases: CaseItem[] = [
  { key: 'robot', name: '会弹琴的机器人', living: false, reason: '机器人不能呼吸、不需要营养、不能生长繁殖，也不是由细胞构成的，不是生物。' },
  { key: 'mimosa', name: '受触碰合拢的含羞草', living: true, reason: '含羞草需要营养、能呼吸、能对外界刺激作出反应，还能生长繁殖，是植物。' },
  { key: 'stalactite', name: '慢慢「长大」的钟乳石', living: false, reason: '钟乳石「长大」只是无机盐不断沉积，不是靠细胞生长与繁殖，不是生物。' },
  { key: 'coral', name: '珊瑚（珊瑚虫分泌的骨骼）', living: false, reason: '珊瑚是珊瑚虫分泌的石灰质骨骼，本身没有生命活动；珊瑚虫才是生物。' },
  { key: 'virus', name: '流感病毒', living: true, reason: '病毒能繁殖后代、有遗传和变异特性，属于生物；但它没有细胞结构，必须寄生在活细胞中。' },
  { key: 'stone', name: '干燥的石头的「风化」', living: false, reason: '风化是物理、化学作用，不涉及营养、呼吸、繁殖等生命活动，不是生物。' },
  { key: 'yeast', name: '发面用的酵母菌', living: true, reason: '酵母菌是单细胞真菌，需要营养、能呼吸、能出芽繁殖，由细胞构成，是生物。' },
  { key: 'deadtree', name: '已枯死、不再有任何生命活动的树干', living: false, reason: '判断是否为生物要看是否有生命活动；已完全枯死、无生命活动的树干不再是生物。' }
]

const mode = ref<ModeKey>('features')
const lit = ref<boolean[]>(features.map(() => false))
const selected = ref(0)
const caseIndex = ref(0)
const answers = ref<Record<string, boolean | null>>({})
const feedback = ref('')

const litCount = computed(() => lit.value.filter(Boolean).length)
const currentFeature = computed(() => features[selected.value])
const currentCase = computed(() => cases[caseIndex.value])

function pickFeature(i: number) {
  selected.value = i
  lit.value[i] = true
}
function lightNext() {
  const next = lit.value.findIndex((v) => !v)
  if (next >= 0) {
    lit.value[next] = true
    selected.value = next
  } else {
    lit.value = features.map(() => false)
    selected.value = 0
  }
}
function lightAll() {
  lit.value = features.map(() => true)
}
function judge(answer: boolean) {
  answers.value[currentCase.value.key] = answer
  feedback.value =
    answer === currentCase.value.living
      ? `判断正确：${currentCase.value.reason}`
      : `再想一想：${currentCase.value.reason}`
}
function setCase(i: number) {
  caseIndex.value = i
  feedback.value = answers.value[cases[i].key] !== undefined && answers.value[cases[i].key] !== null ? `已作答：${cases[i].reason}` : ''
}
function reset() {
  lit.value = features.map(() => false)
  selected.value = 0
  mode.value = 'features'
  caseIndex.value = 0
  answers.value = {}
  feedback.value = ''
}
const correctCount = computed(
  () => cases.filter((c) => answers.value[c.key] === c.living).length
)
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">生物的特征</span>
      <span class="sub">7 项基本特征逐项点亮，并用「是生物吗」情境判断巩固</span>
    </div>

    <div class="picks">
      <button :class="{ on: mode === 'features' }" @click="mode = 'features'">特征逐项点亮</button>
      <button :class="{ on: mode === 'judge' }" @click="mode = 'judge'">情境判断「是生物吗」</button>
      <span class="jb-sep"></span>
      <template v-if="mode === 'features'">
        <button v-for="(f, i) in features" :key="f.key" :class="{ on: selected === i, lit: lit[i] }" @click="pickFeature(i)">
          {{ lit[i] ? '✓ ' : '' }}{{ f.short }}
        </button>
      </template>
      <template v-else>
        <button v-for="(c, i) in cases" :key="c.key" :class="{ on: caseIndex === i }" @click="setCase(i)">
          {{ c.name.slice(0, 7) }}
        </button>
      </template>
    </div>

    <svg viewBox="0 0 640 400" role="img" aria-label="生物七项基本特征关系图与情境判断示意图">
      <rect x="0" y="0" width="640" height="400" class="jb-bg" />
      <rect x="14" y="14" width="378" height="350" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">
        {{ mode === 'features' ? '生物的 7 项基本特征' : '判断依据：是否具备生命活动' }}
      </text>
      <text x="380" y="36" text-anchor="end" class="jb-text" font-size="10.5">
        {{ mode === 'features' ? `已点亮 ${litCount} / 7` : `已答对 ${correctCount} / ${cases.length}` }}
      </text>

      <!-- 中心与连线 -->
      <line
        v-for="f in features"
        :key="'l-' + f.key"
        x1="200"
        y1="196"
        :x2="f.cx"
        :y2="f.cy"
        :class="['jb-link', { on: mode === 'features' && (lit[features.indexOf(f)] || selected === features.indexOf(f)) }]"
      />
      <circle cx="200" cy="196" r="52" class="jb-hub" />
      <text x="200" y="192" text-anchor="middle" class="jb-accent" font-size="18" font-weight="700">生物</text>
      <text x="200" y="212" text-anchor="middle" class="jb-text" font-size="9.5">7 项共同特征</text>

      <!-- 7 个特征圆牌 -->
      <g
        v-for="(f, i) in features"
        :key="f.key"
        :class="['jb-node', { on: mode === 'features' && (lit[i] || selected === i), sel: mode === 'features' && selected === i }]"
        @click="mode = 'features'; pickFeature(i)"
      >
        <circle :cx="f.cx" :cy="f.cy" r="34" class="jb-node-bg" />
        <text :x="f.cx" :y="f.cy - 2" text-anchor="middle" class="jb-text" font-size="11">{{ f.short }}</text>
        <text :x="f.cx" :y="f.cy + 15" text-anchor="middle" class="jb-accent" font-size="9">{{ lit[i] ? '已点亮' : i + 1 }}</text>
      </g>

      <!-- 右侧情景插画 -->
      <rect x="404" y="14" width="222" height="350" rx="12" class="jb-panel" />
      <text x="418" y="36" class="jb-accent" font-size="12">
        {{ mode === 'features' ? '实例：' + currentFeature.short : '当前情境' }}
      </text>

      <template v-if="mode === 'features'">
        <!-- 含羞草 / 应激 -->
        <g v-if="currentFeature.key === 'response'">
          <path d="M515 290 L515 150" class="jb-stem" />
          <path d="M515 210 q-34 -22 -52 -6 q24 22 52 6 M515 210 q34 -22 52 -6 q-24 22 -52 6 M515 162 q-30 -20 -46 -4 q22 20 46 4 M515 162 q30 -20 46 -4 q-22 20 -46 4" class="jb-leaf" />
          <circle cx="515" cy="140" r="10" class="jb-accent-fill" />
          <text x="515" y="86" text-anchor="middle" class="jb-text" font-size="10">触碰 → 小叶合拢、叶柄下垂</text>
          <path d="M515 96 L515 122" class="jb-arrow" />
        </g>
        <!-- 营养 / 光合 -->
        <g v-else-if="currentFeature.key === 'nutrition'">
          <circle cx="515" cy="98" r="24" class="jb-accent-fill" />
          <text x="515" y="102" text-anchor="middle" class="jb-dark" font-size="10">光能</text>
          <path d="M515 124 L515 148" class="jb-arrow" />
          <ellipse cx="515" cy="200" rx="46" ry="24" class="jb-leaf" />
          <path d="M515 224 L515 268" class="jb-stem" />
          <text x="515" y="292" text-anchor="middle" class="jb-text" font-size="10">CO₂ + 水 → 有机物 + O₂</text>
        </g>
        <!-- 呼吸 -->
        <g v-else-if="currentFeature.key === 'respire'">
          <circle cx="515" cy="196" r="54" class="jb-org" />
          <text x="515" y="200" text-anchor="middle" class="jb-text" font-size="11">细胞</text>
          <path d="M430 164 L462 180" class="jb-arrow" />
          <text x="434" y="150" class="jb-text" font-size="10">O₂ 进入</text>
          <path d="M568 210 L600 226" class="jb-arrow" />
          <text x="562" y="248" class="jb-text" font-size="10">CO₂ 排出</text>
          <text x="515" y="300" text-anchor="middle" class="jb-text" font-size="10">分解有机物，释放能量</text>
        </g>
        <!-- 细胞构成 -->
        <g v-else-if="currentFeature.key === 'cell'">
          <ellipse cx="515" cy="196" rx="76" ry="52" class="jb-org" />
          <circle cx="515" cy="196" r="22" class="jb-nucleus" />
          <text x="515" y="200" text-anchor="middle" class="jb-text" font-size="9">细胞核</text>
          <text x="515" y="286" text-anchor="middle" class="jb-text" font-size="10">除病毒外，都由细胞构成</text>
        </g>
        <!-- 其余特征通用示意 -->
        <g v-else>
          <circle cx="515" cy="168" r="48" class="jb-org" />
          <text x="515" y="164" text-anchor="middle" class="jb-accent" font-size="12">{{ currentFeature.short }}</text>
          <text x="515" y="184" text-anchor="middle" class="jb-text" font-size="9">生命活动</text>
          <path d="M515 222 L515 258" class="jb-arrow" />
          <circle cx="515" cy="282" r="18" class="jb-nucleus" />
        </g>
        <rect x="416" y="316" width="198" height="36" rx="8" class="jb-quote" />
        <text x="515" y="339" text-anchor="middle" class="jb-text" font-size="10">{{ currentFeature.example }}</text>
      </template>

      <template v-else>
        <rect x="418" y="58" width="194" height="92" rx="10" class="jb-quote" />
        <text x="515" y="88" text-anchor="middle" class="jb-accent" font-size="13">{{ currentCase.name }}</text>
        <text x="515" y="114" text-anchor="middle" class="jb-text" font-size="10">它是生物吗？</text>
        <text x="515" y="136" text-anchor="middle" class="jb-text" font-size="10">依据 7 项特征逐一分析</text>
        <circle cx="515" cy="220" r="48" :class="['jb-verdict', { yes: answers[currentCase.key] === true, no: answers[currentCase.key] === false }]" />
        <text x="515" y="216" text-anchor="middle" class="jb-accent" font-size="14">
          {{ answers[currentCase.key] === undefined || answers[currentCase.key] === null ? '待判断' : answers[currentCase.key] ? '是生物' : '不是生物' }}
        </text>
        <text x="515" y="238" text-anchor="middle" class="jb-text" font-size="9.5">
          {{ answers[currentCase.key] === undefined || answers[currentCase.key] === null ? '' : answers[currentCase.key] === currentCase.living ? '✓ 判断正确' : '✗ 再想一想' }}
        </text>
      </template>

      <rect x="14" y="372" width="612" height="24" rx="8" class="jb-panel" />
      <text x="320" y="388" text-anchor="middle" class="jb-text" font-size="10">
        生物的共同特征：营养、呼吸、排废、应激、生长繁殖、遗传变异、（除病毒外）由细胞构成。
      </text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: (mode === 'features' ? (litCount / 7) * 100 : (correctCount / cases.length) * 100) + '%' }"></i></div>
    <div class="controls">
      <template v-if="mode === 'features'">
        <button class="jb-chip" @click="lightNext">逐项点亮下一项</button>
        <button class="jb-chip" @click="lightAll">全部点亮</button>
      </template>
      <template v-else>
        <button class="jb-chip" :class="{ on: answers[currentCase.key] === true }" @click="judge(true)">是生物</button>
        <button class="jb-chip" :class="{ on: answers[currentCase.key] === false }" @click="judge(false)">不是生物</button>
        <button class="jb-chip" @click="setCase((caseIndex + 1) % cases.length)">下一情境 →</button>
      </template>
      <button class="jb-chip" @click="reset">重置</button>
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ mode === 'features' ? currentFeature.name : currentCase.name }}</b><span class="jb-chip static">{{ mode === 'features' ? `第 ${selected + 1} / 7 项` : `已答对 ${correctCount} 题` }}</span></div>
        <p class="jb-text">{{ mode === 'features' ? currentFeature.desc : feedback || '先点击「是生物」或「不是生物」作出判断，再看分析。' }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>要点提示</b><span class="jb-chip static">中考常考</span></div>
        <p class="jb-text">判断一个物体是不是生物，关键看它是否具有上述生命活动；能「长大」或会「运动」不一定是生物（如钟乳石、机器人）。</p>
        <p class="jb-note">病毒没有细胞结构，但能繁殖、有遗传和变异，仍属于生物，因此说「除病毒外，生物都由细胞构成」。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.player {
  --jb-bg: #0b1220; --jb-panel: #0f172a; --jb-text: #e2e8f0;
  --jb-accent: #fbbf24; --jb-line: #334155;
  background: #1e293b; border: 1px solid #334155; border-radius: 16px;
  padding: 16px; margin: 20px 0; color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button.lit:not(.on) { border-color: #16a34a; color: #86efac; }
.jb-sep { width: 1px; height: 18px; background: #334155; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #334155; stroke-width: 1.2; }
.jb-link { stroke: #334155; stroke-width: 2; }
.jb-link.on { stroke: #fbbf24; stroke-width: 3; }
.jb-hub { fill: #172554; stroke: #3b82f6; stroke-width: 2.5; }
.jb-node { cursor: pointer; }
.jb-node-bg { fill: #1e293b; stroke: #475569; stroke-width: 1.6; }
.jb-node.on .jb-node-bg { fill: #14532d; stroke: #4ade80; stroke-width: 2.2; }
.jb-node.sel .jb-node-bg { fill: #172554; stroke: #fbbf24; stroke-width: 2.8; }
.jb-stem { fill: none; stroke: #4ade80; stroke-width: 3; stroke-linecap: round; }
.jb-leaf { fill: #14532d; stroke: #4ade80; stroke-width: 1.6; }
.jb-org { fill: #0f172a; stroke: #60a5fa; stroke-width: 2; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 1.8; }
.jb-accent-fill { fill: #fbbf24; }
.jb-dark { fill: #1e293b; }
.jb-arrow { fill: none; stroke: #fbbf24; stroke-width: 2.2; stroke-linecap: round; }
.jb-quote { fill: #111c33; stroke: #0e7490; stroke-width: 1.2; }
.jb-verdict { fill: #1e293b; stroke: #64748b; stroke-width: 2; }
.jb-verdict.yes { fill: #14532d; stroke: #4ade80; }
.jb-verdict.no { fill: #422006; stroke: #fb923c; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin-top: 10px; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 12px; font-size: 12px; cursor: pointer; }
.jb-chip.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.jb-chip.static { cursor: default; font-size: 10.5px; padding: 2px 8px; color: #7dd3fc; border-color: #0e7490; background: #0e2a3a; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info p { margin: 6px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.jb-note { margin: 8px 0 0; font-size: 11.5px; color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; line-height: 1.7; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
