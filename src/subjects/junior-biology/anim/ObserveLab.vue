<script setup lang="ts">
import { computed, ref } from 'vue'

type MethodKey = 'observe' | 'survey'
type TargetKey = 'ant' | 'moss' | 'dandelion'
type SiteKey = 'garden' | 'pond'

const methods: { key: MethodKey; name: string }[] = [
  { key: 'observe', name: '观察法' },
  { key: 'survey', name: '调查法' }
]
const targets: {
  key: TargetKey
  name: string
  x: number
  y: number
  note: string
}[] = [
  { key: 'ant', name: '蚂蚁', x: 316, y: 292, note: '身体分头、胸、腹三部分，有 3 对足、1 对触角，靠气味传递信息。' },
  { key: 'moss', name: '苔藓', x: 214, y: 304, note: '植株矮小，有茎和叶，没有真正的根，叶只有一层细胞。' },
  { key: 'dandelion', name: '蒲公英', x: 104, y: 238, note: '有根、茎、叶、花、果实和种子，种子带冠毛，靠风力传播。' }
]
const sites: { key: SiteKey; name: string; desc: string }[] = [
  { key: 'garden', name: '校园花坛', desc: '阳光充足，常见蒲公英、蚂蚁、苔藓等。' },
  { key: 'pond', name: '池塘岸边', desc: '水分充足，常见苔藓、浮萍、水草和小昆虫。' }
]

const observeSteps = [
  '确定观察目的：想认识哪种生物的什么特征？',
  '明确观察对象：选择要观察的生物，确定观察顺序与工具。',
  '做好观察记录：全面、细致、实事求是，可用文字、绘图或拍照记录。',
  '交流观察结果：与同学讨论，积极思考「为什么」。'
]
const surveySteps = [
  '明确调查目的和调查对象，制订合理的调查方案。',
  '范围很大时选取一部分对象作为样本（抽样调查）。',
  '调查过程中如实记录，不凭印象补写。',
  '对调查结果进行整理和分析，必要时用数学方法统计。'
]

interface RecordItem {
  name: string
  count: string
  habitat: string
  feature: string
}
const recordTable: Record<SiteKey, RecordItem[]> = {
  garden: [
    { name: '蒲公英', count: '6 株', habitat: '花坛向阳处', feature: '黄花、种子有冠毛' },
    { name: '蚂蚁', count: '12 只', habitat: '泥土缝隙附近', feature: '3 对足、有触角' },
    { name: '苔藓', count: '1 片', habitat: '墙角阴湿处', feature: '矮小、有茎叶无真根' },
    { name: '月季', count: '3 株', habitat: '花坛中央', feature: '有刺、开红花' }
  ],
  pond: [
    { name: '浮萍', count: '较多', habitat: '水面', feature: '叶片小而漂浮' },
    { name: '苔藓', count: '2 片', habitat: '岸边石上', feature: '喜阴湿、无真根' },
    { name: '水黾', count: '4 只', habitat: '水面', feature: '足细长、可浮于水面' },
    { name: '芦苇', count: '8 株', habitat: '浅水边', feature: '茎中空、有地下茎' }
  ]
}

const method = ref<MethodKey>('observe')
const target = ref<TargetKey>('ant')
const site = ref<SiteKey>('garden')
const lens = ref<0 | 2 | 5>(2)
const step = ref(0)
const recordIndex = ref(0)

const steps = computed(() => (method.value === 'observe' ? observeSteps : surveySteps))
const activeTarget = computed(() => targets.find((t) => t.key === target.value)!)
const activeSite = computed(() => sites.find((s) => s.key === site.value)!)
const records = computed(() => recordTable[site.value])
const lensScale = computed(() => (lens.value === 0 ? 1 : lens.value === 2 ? 1.25 : 1.6))
const progressPct = computed(() => ((step.value + 1) / 4) * 100)

function setMethod(m: MethodKey) {
  method.value = m
  step.value = 0
}
function nextStep() {
  step.value = (step.value + 1) % steps.value.length
}
function reset() {
  method.value = 'observe'
  target.value = 'ant'
  site.value = 'garden'
  lens.value = 2
  step.value = 0
  recordIndex.value = 0
}
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">观察周边环境中的生物</span>
      <span class="sub">观察法与调查法的步骤、放大镜视野切换、调查记录表</span>
    </div>

    <div class="picks">
      <button v-for="m in methods" :key="m.key" :class="{ on: method === m.key }" @click="setMethod(m.key)">
        {{ m.name }}
      </button>
      <span class="jb-sep"></span>
      <button v-for="t in targets" :key="t.key" :class="{ on: target === t.key }" @click="target = t.key">
        观察：{{ t.name }}
      </button>
      <span class="jb-sep"></span>
      <button :class="{ on: lens === 0 }" @click="lens = 0">肉眼</button>
      <button :class="{ on: lens === 2 }" @click="lens = 2">放大镜 2×</button>
      <button :class="{ on: lens === 5 }" @click="lens = 5">放大镜 5×</button>
    </div>

    <div v-if="method === 'survey'" class="picks sub-picks">
      <button v-for="s in sites" :key="s.key" :class="{ on: site === s.key }" @click="site = s.key; recordIndex = 0">
        调查地点：{{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 640 390" role="img" aria-label="观察周边环境中的生物：放大镜视野与科学方法步骤示意图">
      <rect x="0" y="0" width="640" height="390" class="jb-bg" />
      <rect x="14" y="14" width="400" height="330" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">
        {{ activeSite.name }} · {{ method === 'observe' ? '观察现场' : '调查区域' }}
      </text>
      <text x="400" y="36" text-anchor="end" class="jb-text" font-size="10">
        {{ lens === 0 ? '直接用肉眼观察' : `使用放大镜（${lens}×）` }}
      </text>

      <!-- 场景：地面、草、蒲公英、苔藓、蚂蚁 -->
      <path d="M24 296 Q120 282 220 292 T404 290 L404 336 L24 336 Z" class="jb-ground" />
      <line x1="24" y1="296" x2="404" y2="296" class="jb-line" />
      <g v-for="i in 8" :key="i" :transform="`translate(${40 + i * 45} 296)`" class="jb-grass">
        <path d="M0 0 q-7 -20 -2 -32 M0 0 q6 -16 10 -26 M2 0 q-1 -24 4 -34" />
      </g>

      <!-- 蒲公英 -->
      <g :class="['jb-organism', { on: target === 'dandelion' }]" @click="target = 'dandelion'">
        <path d="M104 296 L104 236" class="jb-stem" />
        <path d="M104 280 q-16 -10 -22 -4 M104 272 q14 -10 20 -4" class="jb-leaf" />
        <g v-for="(a, i) in [0, 45, 90, 135, 180, 225, 270, 315]" :key="i">
          <line x1="104" y1="234" :x2="104 + 15 * Math.cos((a * Math.PI) / 180)" :y2="234 + 15 * Math.sin((a * Math.PI) / 180)" class="jb-petal" />
        </g>
        <circle cx="104" cy="234" r="7" class="jb-accent-fill" />
        <text x="104" y="322" text-anchor="middle" class="jb-text" font-size="10">蒲公英</text>
      </g>

      <!-- 苔藓 -->
      <g :class="['jb-organism', { on: target === 'moss' }]" @click="target = 'moss'">
        <ellipse cx="214" cy="300" rx="36" ry="12" class="jb-moss" />
        <path d="M190 298 q-4 -18 2 -26 M202 298 q-2 -22 4 -30 M214 298 q2 -24 8 -32 M228 298 q4 -18 10 -24 M238 298 q4 -14 8 -18" class="jb-moss-line" />
        <text x="214" y="322" text-anchor="middle" class="jb-text" font-size="10">苔藓</text>
      </g>

      <!-- 蚂蚁 -->
      <g :class="['jb-organism', { on: target === 'ant' }]" @click="target = 'ant'">
        <ellipse cx="316" cy="292" rx="7" ry="5" class="jb-ant" />
        <ellipse cx="306" cy="291" rx="4" ry="3.5" class="jb-ant" />
        <ellipse cx="326" cy="292" rx="5" ry="4" class="jb-ant" />
        <path d="M303 288 l-7 -6 M303 294 l-7 6 M315 296 l-5 7 M319 296 l4 7 M323 296 l7 6 M322 288 l6 -6" class="jb-ant-leg" />
        <text x="316" y="322" text-anchor="middle" class="jb-text" font-size="10">蚂蚁</text>
      </g>

      <!-- 选中对象高亮圈 -->
      <circle :cx="activeTarget.x" :cy="activeTarget.y - 8" r="24" class="jb-focus" />

      <!-- 放大镜与主视野 -->
      <defs>
        <clipPath id="ob-lens-clip">
          <circle cx="298" cy="136" r="66" />
        </clipPath>
      </defs>
      <line x1="346" y1="184" x2="386" y2="224" class="jb-handle" />
      <circle cx="298" cy="136" r="68" class="jb-lens-rim" />
      <g clip-path="url(#ob-lens-clip)">
        <rect x="230" y="68" width="136" height="136" class="jb-lens-bg" />
        <g :transform="`translate(298 142) scale(${lensScale})`">
          <!-- 放大后的蚂蚁 -->
          <g v-if="target === 'ant'">
            <ellipse cx="-4" cy="0" rx="18" ry="12" class="jb-ant" />
            <ellipse cx="-28" cy="-2" rx="11" ry="10" class="jb-ant" />
            <ellipse cx="20" cy="0" rx="13" ry="10" class="jb-ant" />
            <path d="M-36 -8 l-14 -13 M-36 4 l-14 12 M-12 11 l-10 16 M2 11 l6 16 M16 10 l16 14 M14 -10 l12 -14 M-2 -11 l-4 -14" class="jb-ant-leg" />
            <line x1="-36" y1="-10" x2="-48" y2="-24" class="jb-ant-leg" />
            <line x1="-34" y1="6" x2="-48" y2="20" class="jb-ant-leg" />
            <circle cx="-32" cy="-5" r="2" class="jb-accent-fill" />
          </g>
          <!-- 放大后的苔藓叶（一层细胞） -->
          <g v-else-if="target === 'moss'">
            <path d="M0 44 Q-22 0 0 -40 Q22 0 0 44 Z" class="jb-moss-leaf" />
            <g v-for="row in 5" :key="row">
              <circle v-for="col in 3" :key="col" :cx="(col - 2) * 10" :cy="-28 + row * 15" r="5" class="jb-cell-dot" />
            </g>
            <text x="0" y="56" text-anchor="middle" class="jb-accent" font-size="9">叶仅一层细胞</text>
          </g>
          <!-- 放大后的蒲公英种子 -->
          <g v-else>
            <path d="M0 44 L0 -6" class="jb-stem" />
            <g v-for="(a, i) in [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]" :key="i">
              <line x1="0" y1="-8" :x2="32 * Math.cos((a * Math.PI) / 180)" :y2="-8 + 32 * Math.sin((a * Math.PI) / 180)" class="jb-petal" />
            </g>
            <circle cx="0" cy="-8" r="5" class="jb-accent-fill" />
          </g>
        </g>
        <text v-if="lens === 0" x="298" y="140" text-anchor="middle" class="jb-text" font-size="12">肉眼直接观察</text>
      </g>
      <circle cx="298" cy="136" r="66" :class="['jb-lens-inner', { off: lens === 0 }]" />
      <text x="298" y="220" text-anchor="middle" class="jb-accent" font-size="11">
        视野：{{ activeTarget.name }} · {{ lens === 0 ? '肉眼' : `${lens}× 放大镜` }}
      </text>

      <!-- 右侧方法步骤 -->
      <rect x="426" y="14" width="200" height="330" rx="12" class="jb-panel" />
      <text x="440" y="36" class="jb-accent" font-size="13">{{ method === 'observe' ? '观察法的基本步骤' : '调查法的基本步骤' }}</text>
      <g v-for="(s, i) in steps" :key="i" :class="['jb-step', { on: step === i }]" @click="step = i">
        <rect x="438" :y="52 + i * 70" width="176" height="60" rx="9" class="jb-panel" />
        <circle cx="456" :cy="72 + i * 70" r="11" class="jb-step-num" />
        <text x="456" :y="76 + i * 70" text-anchor="middle" class="jb-step-txt" font-size="11">{{ i + 1 }}</text>
        <text x="474" :y="76 + i * 70" class="jb-text" font-size="11">{{ s.slice(0, 11) }}</text>
        <text x="448" :y="98 + i * 70" class="jb-text" font-size="9.5">{{ s.slice(11, 23) }}</text>
      </g>

      <rect x="14" y="354" width="612" height="26" rx="8" class="jb-panel" />
      <text x="320" y="371" text-anchor="middle" class="jb-text" font-size="10.5">
        科学观察可以直接用肉眼，也可借助放大镜、显微镜等；观察与调查都要如实记录。
      </text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-chip" @click="nextStep">下一步 →</button>
      <button class="jb-chip" @click="reset">重置</button>
      <span class="jb-readout">第 {{ step + 1 }} / 4 步</span>
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>当前步骤 · {{ steps[step].slice(0, 14) }}</b><span class="jb-chip static">{{ method === 'observe' ? '观察法' : '调查法' }}</span></div>
        <p class="jb-text">{{ steps[step] }}</p>
        <p class="jb-text">{{ activeTarget.name }}：{{ activeTarget.note }}</p>
        <p class="jb-text">{{ activeSite.desc }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>调查记录表 · {{ activeSite.name }}</b><span class="jb-chip static">如实记录</span></div>
        <table class="jb-table">
          <thead><tr><th>生物名称</th><th>数量</th><th>生活环境</th><th>主要特征</th></tr></thead>
          <tbody>
            <tr
              v-for="(r, i) in records"
              :key="r.name"
              :class="{ on: recordIndex === i }"
              @click="recordIndex = i; target = r.name === '苔藓' ? 'moss' : r.name === '蚂蚁' ? 'ant' : 'dandelion'; lens = 5"
            >
              <td>{{ r.name }}</td><td>{{ r.count }}</td><td>{{ r.habitat }}</td><td>{{ r.feature }}</td>
            </tr>
          </tbody>
        </table>
        <p class="jb-note">点击记录行可用 5× 放大镜重点观察对应生物；不能凭记忆补写或改动调查数据。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.player {
  --jb-bg: #0b1220; --jb-panel: #0f172a; --jb-text: #e2e8f0;
  --jb-accent: #fbbf24; --jb-line: #334155; --jb-muted: #94a3b8;
  background: #1e293b; border: 1px solid #334155; border-radius: 16px;
  padding: 16px; margin: 20px 0; color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.sub-picks { margin-top: -4px; }
.jb-sep { width: 1px; height: 18px; background: #334155; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #334155; stroke-width: 1.4; fill: none; }
.jb-ground { fill: #14362b; stroke: #22c55e; stroke-width: 1.4; }
.jb-grass path { fill: none; stroke: #4ade80; stroke-width: 2; stroke-linecap: round; }
.jb-stem { fill: none; stroke: #4ade80; stroke-width: 2.5; }
.jb-leaf { fill: #14532d; stroke: #4ade80; stroke-width: 1.6; }
.jb-petal { stroke: #fde047; stroke-width: 2.2; stroke-linecap: round; }
.jb-accent-fill { fill: #fbbf24; }
.jb-moss { fill: #14532d; stroke: #4ade80; stroke-width: 1.5; }
.jb-moss-line { fill: none; stroke: #86efac; stroke-width: 2; stroke-linecap: round; }
.jb-ant { fill: #78350f; stroke: #fb923c; stroke-width: 1.5; }
.jb-ant-leg { fill: none; stroke: #fb923c; stroke-width: 1.4; stroke-linecap: round; }
.jb-organism { cursor: pointer; }
.jb-focus { fill: none; stroke: #fbbf24; stroke-width: 2; stroke-dasharray: 5 4; }
.jb-lens-rim { fill: #1e293b; stroke: #fbbf24; stroke-width: 5; }
.jb-lens-inner { fill: none; stroke: #93c5fd; stroke-width: 1.5; }
.jb-lens-inner.off { stroke-dasharray: 5 5; }
.jb-lens-bg { fill: #111c33; }
.jb-handle { stroke: #fbbf24; stroke-width: 9; stroke-linecap: round; }
.jb-moss-leaf { fill: #14532d; stroke: #86efac; stroke-width: 1.5; }
.jb-cell-dot { fill: #0f172a; stroke: #86efac; stroke-width: 1; }
.jb-step { cursor: pointer; }
.jb-step.on .jb-panel { fill: #172554; stroke: #3b82f6; }
.jb-step-num { fill: #0b1220; stroke: #fbbf24; stroke-width: 1.5; }
.jb-step.on .jb-step-num { fill: #fbbf24; }
.jb-step-txt { fill: #fbbf24; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin-top: 10px; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 12px; font-size: 12px; cursor: pointer; }
.jb-chip.static { cursor: default; font-size: 10.5px; padding: 2px 8px; color: #7dd3fc; border-color: #0e7490; background: #0e2a3a; }
.jb-readout { font-size: 11.5px; color: #94a3b8; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info p { margin: 6px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.jb-table { width: 100%; border-collapse: collapse; font-size: 11px; }
.jb-table th { background: #172554; color: #93c5fd; border: 1px solid #334155; padding: 5px 4px; }
.jb-table td { border: 1px solid #334155; padding: 5px 4px; text-align: center; color: #e2e8f0; }
.jb-table tr { cursor: pointer; }
.jb-table tr.on td { background: #172554; color: #bfdbfe; font-weight: 700; }
.jb-note { margin: 8px 0 0; font-size: 11.5px; color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; line-height: 1.7; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
