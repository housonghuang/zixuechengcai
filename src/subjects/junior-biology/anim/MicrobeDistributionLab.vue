<script setup lang="ts">
import { computed, ref } from 'vue'

type DishKey = 'bacteria' | 'fungi'

const steps = [
  {
    name: '配制培养基',
    action: '牛肉汁（或土壤浸出液、牛奶）与琼脂混合加热',
    purpose: '牛肉汁等提供水分和有机物等营养；琼脂使液体凝固成固体，为微生物生长提供适宜场所。'
  },
  {
    name: '高温灭菌',
    action: '培养基与培养皿一同高温加热，随后冷却',
    purpose: '杀死其中原有的细菌和真菌（包括芽孢），排除杂菌干扰。必须冷却后再接种，否则会杀死待接种的微生物。'
  },
  {
    name: '接种',
    action: '用无菌棉棒蘸取池水、土壤或手心样本涂抹；或开盖暴露一段时间',
    purpose: '把少量细菌或真菌转移到培养基上。操作要迅速，只掀开一侧皿盖，防止杂菌落入。'
  },
  {
    name: '培养与对照',
    action: '放在温暖处培养，另设一套灭菌后不接种的培养皿',
    purpose: '让微生物生长形成菌落；不接种的一组作对照，变量是有无接种，证明菌落来自所检测的环境。'
  }
]

const dish = ref<DishKey>('bacteria')
const step = ref(0)
const currentStep = computed(() => steps[step.value])

const bacteriaColonies = [
  { x: 112, y: 128, r: 7 }, { x: 150, y: 108, r: 5 }, { x: 186, y: 138, r: 8 },
  { x: 132, y: 176, r: 6 }, { x: 204, y: 186, r: 5 }, { x: 244, y: 148, r: 7 },
  { x: 96, y: 166, r: 4.5 }, { x: 170, y: 198, r: 6 }, { x: 226, y: 110, r: 5 }
]
const fungiColonies = [
  { x: 424, y: 128, r: 28, color: '#4ade80' },
  { x: 526, y: 160, r: 34, color: '#a78bfa' },
  { x: 460, y: 196, r: 22, color: '#fbbf24' }
]
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">微生物的分布：菌落与培养实验</span>
      <span class="sub">对比细菌菌落和真菌菌落，按“配制培养基 → 灭菌 → 接种 → 培养”逐步观察</span>
    </div>

    <div class="picks">
      <button :class="{ on: dish === 'bacteria' }" @click="dish = 'bacteria'">细菌菌落（较小、光滑）</button>
      <button :class="{ on: dish === 'fungi' }" @click="dish = 'fungi'">真菌菌落（较大、绒毛状）</button>
    </div>
    <div class="picks">
      <button v-for="(s, i) in steps" :key="s.name" :class="{ on: step === i }" @click="step = i">
        {{ i + 1 }}. {{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="细菌菌落与真菌菌落培养皿对比及检测环境中细菌真菌的实验步骤示意图">
      <rect x="0" y="0" width="660" height="420" class="jb-bg" />
      <text x="330" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        菌落对比（单个细菌或真菌繁殖形成的肉眼可见集合体）
      </text>

      <!-- 细菌培养皿 -->
      <g class="pick-panel" @click="dish = 'bacteria'">
        <rect x="14" y="34" width="306" height="214" rx="12" class="jb-panel" :class="{ sel: dish === 'bacteria' }" />
        <text x="167" y="56" text-anchor="middle" class="jb-accent" font-size="12">细菌菌落</text>
        <circle cx="167" cy="148" r="82" class="dish" />
        <circle cx="167" cy="148" r="72" class="agar" />
        <g v-for="(c, i) in bacteriaColonies" :key="i">
          <circle :cx="c.x" :cy="c.y" :r="c.r" class="b-colony" />
          <circle :cx="c.x - 1.5" :cy="c.y - 1.5" :r="c.r * 0.35" class="b-shine" />
        </g>
        <text x="167" y="240" text-anchor="middle" class="jb-text" font-size="10">较小，表面光滑黏稠或粗糙干燥，多为白色</text>
      </g>

      <!-- 真菌培养皿 -->
      <g class="pick-panel" @click="dish = 'fungi'">
        <rect x="340" y="34" width="306" height="214" rx="12" class="jb-panel" :class="{ sel: dish === 'fungi' }" />
        <text x="493" y="56" text-anchor="middle" class="jb-accent" font-size="12">真菌（霉菌）菌落</text>
        <circle cx="493" cy="148" r="82" class="dish" />
        <circle cx="493" cy="148" r="72" class="agar" />
        <g v-for="(c, i) in fungiColonies" :key="i">
          <g v-for="(a, ai) in [0, 45, 90, 135, 180, 225, 270, 315]" :key="ai">
            <line
              :x1="c.x" :y1="c.y"
              :x2="c.x + Math.cos(a * Math.PI / 180) * c.r"
              :y2="c.y + Math.sin(a * Math.PI / 180) * c.r"
              class="hypha"
            />
          </g>
          <circle :cx="c.x" :cy="c.y" :r="c.r" class="f-colony" :fill="c.color" />
          <circle :cx="c.x" :cy="c.y" :r="c.r * 0.42" class="f-core" />
        </g>
        <text x="493" y="240" text-anchor="middle" class="jb-text" font-size="10">较大，常呈绒毛状、絮状或蜘蛛网状，有多种孢子颜色</text>
      </g>

      <!-- 实验步骤流程 -->
      <rect x="14" y="260" width="632" height="148" rx="12" class="jb-panel" />
      <g v-for="(s, i) in steps" :key="s.name" class="step-box" @click="step = i">
        <rect :x="24 + i * 154" y="278" width="142" height="36" rx="8" class="step-bg" :class="{ on: step === i }" />
        <text :x="95 + i * 154" y="301" text-anchor="middle" :class="step === i ? 'jb-accent' : 'jb-text'" font-size="11">
          {{ i + 1 }}. {{ s.name }}
        </text>
        <path v-if="i < 3" :d="`M${168 + i * 154} 296 l8 0`" class="arrow" />
      </g>

      <!-- 当前步骤示意 -->
      <rect x="24" y="324" width="612" height="74" rx="9" class="step-detail" />
      <template v-if="step === 0">
        <path d="M52 342 l10 0 l-4 42 l-2 0 z" class="flask" />
        <path d="M62 360 l6 0 l6 22 l-18 0 z" class="flask" />
        <path d="M52 370 q20 -6 34 0 l-4 14 l-26 0 z" class="broth" />
        <text x="112" y="352" class="jb-accent" font-size="11">牛肉汁 + 琼脂</text>
        <text x="112" y="374" class="jb-text" font-size="10">牛肉汁供营养，琼脂使培养基凝固</text>
      </template>
      <template v-else-if="step === 1">
        <rect x="48" y="342" width="58" height="44" rx="6" class="autoclave" />
        <path d="M62 338 q-6 -10 2 -14 M78 336 q-6 -10 2 -14 M94 338 q-6 -10 2 -14" class="steam" />
        <text x="112" y="352" class="jb-accent" font-size="11">高温灭菌（杀死原有微生物及芽孢）</text>
        <text x="112" y="374" class="jb-text" font-size="10">灭菌后必须冷却，再接种，避免烫死待接种微生物</text>
      </template>
      <template v-else-if="step === 2">
        <path d="M48 352 q28 -6 56 0 l-6 32 l-44 0 z" class="dish-small" />
        <line x1="52" y1="352" x2="78" y2="352" class="jb-line" />
        <path d="M86 336 l24 22" class="swab" />
        <circle cx="112" cy="360" r="3" class="swab-tip" />
        <text x="132" y="352" class="jb-accent" font-size="11">无菌棉棒涂抹 / 开盖暴露 = 接种</text>
        <text x="132" y="374" class="jb-text" font-size="10">仅掀开一侧皿盖、时间尽量短，防止杂菌落入</text>
      </template>
      <template v-else>
        <rect x="48" y="340" width="54" height="46" rx="6" class="incubator" />
        <text x="75" y="368" text-anchor="middle" class="jb-accent" font-size="10">温暖</text>
        <circle cx="132" cy="362" r="16" class="dish-small" />
        <text x="132" y="366" text-anchor="middle" class="jb-text" font-size="9">接种组</text>
        <circle cx="184" cy="362" r="16" class="dish-small control" />
        <text x="184" y="366" text-anchor="middle" class="jb-text" font-size="9">不接种</text>
        <text x="214" y="352" class="jb-accent" font-size="11">设置不接种的对照组（变量：有无接种）</text>
        <text x="214" y="374" class="jb-text" font-size="10">对照组无菌落、接种组有菌落，说明菌落来自所检测的环境</text>
      </template>
    </svg>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>菌落比较</b>
          <span class="jb-chip">当前观察：{{ dish === 'bacteria' ? '细菌菌落' : '真菌菌落' }}</span>
        </div>
        <table class="cmp">
          <thead><tr><th>项目</th><th>细菌菌落</th><th>真菌菌落</th></tr></thead>
          <tbody>
            <tr :class="{ on: dish === 'bacteria' }"><th>大小</th><td>较小</td><td>较大（几倍到几十倍）</td></tr>
            <tr :class="{ on: dish === 'fungi' }"><th>形态</th><td>光滑黏稠或粗糙干燥</td><td>常呈绒毛状、絮状或蜘蛛网状</td></tr>
            <tr :class="{ on: dish === 'fungi' }"><th>颜色</th><td>多为白色，较单一</td><td>红、褐、绿、黑、黄等</td></tr>
          </tbody>
        </table>
        <p class="feature">菌落是一个细菌或真菌大量繁殖后形成的肉眼可见集合体；凭菌落特征只能初步判断是细菌还是真菌，要确定种类还需显微镜观察。</p>
      </div>
      <div class="jb-info">
        <div class="name-row">
          <b>第 {{ step + 1 }} 步：{{ currentStep.name }}</b>
          <span class="jb-chip">{{ step + 1 }} / 4</span>
        </div>
        <p class="feature"><b>操作：</b>{{ currentStep.action }}</p>
        <p class="feature"><b>目的：</b>{{ currentStep.purpose }}</p>
        <p class="jb-note">
          <b>无菌规范：</b>操作前洗净双手，使用无菌棉棒，观察后及时封存并按要求处理，切勿随意打开已长满菌落的培养皿。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>点击上方菌落按钮切换培养皿，点击步骤按钮查看配制培养基、高温灭菌、接种、培养与对照的具体操作和目的。</p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.jb-panel.sel { stroke: #fbbf24; stroke-width: 2.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #94a3b8; stroke-width: 1.2; fill: none; }
.pick-panel { cursor: pointer; }
.dish { fill: #1e293b; stroke: #94a3b8; stroke-width: 3; }
.agar { fill: #3f3f46; stroke: #71717a; stroke-width: 1; }
.b-colony { fill: #f8fafc; stroke: #cbd5e1; stroke-width: 1; }
.b-shine { fill: #ffffff; }
.f-colony { opacity: 0.8; }
.f-core { fill: #0b1220; opacity: 0.45; }
.hypha { stroke: #cbd5e1; stroke-width: 1.2; opacity: 0.8; }
.step-box { cursor: pointer; }
.step-bg { fill: #0b1220; stroke: #334155; stroke-width: 1; }
.step-bg.on { fill: #172554; stroke: #fbbf24; stroke-width: 1.8; }
.arrow { fill: none; stroke: #fbbf24; stroke-width: 2; }
.step-detail { fill: #0b1220; stroke: #334155; stroke-width: 1; }
.flask { fill: none; stroke: #93c5fd; stroke-width: 2; }
.broth { fill: #b45309; stroke: #fbbf24; stroke-width: 1.2; }
.autoclave, .incubator { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 1.6; }
.steam { fill: none; stroke: #fbbf24; stroke-width: 2; stroke-linecap: round; }
.dish-small { fill: #3f3f46; stroke: #94a3b8; stroke-width: 1.5; }
.dish-small.control { fill: #1e293b; stroke: #fbbf24; stroke-dasharray: 3 2; }
.swab { fill: none; stroke: #e2e8f0; stroke-width: 2.4; stroke-linecap: round; }
.swab-tip { fill: #fbbf24; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.feature b { color: #93c5fd; }
.cmp { width: 100%; border-collapse: collapse; margin-top: 9px; font-size: 11px; }
.cmp th, .cmp td { border: 1px solid #334155; padding: 5px 4px; text-align: center; }
.cmp th { background: #172554; color: #93c5fd; }
.cmp td { color: #cbd5e1; }
.cmp tr.on td { background: #422006; color: #fde68a; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
