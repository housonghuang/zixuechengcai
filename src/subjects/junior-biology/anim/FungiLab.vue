<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type FungusKey = 'yeast' | 'penicillium' | 'aspergillus' | 'mushroom'
type ReproKey = 'spore' | 'budding'

const fungi: { key: FungusKey; name: string; kind: string; structure: string; use: string }[] = [
  {
    key: 'yeast',
    name: '酵母菌',
    kind: '单细胞真菌',
    structure: '卵形细胞，有细胞壁、细胞膜、细胞质、成形的细胞核和明显的液泡',
    use: '出芽生殖（条件不适宜时也可孢子生殖）；发酵产生二氧化碳和酒精，用于制作馒头、面包和酿酒'
  },
  {
    key: 'penicillium',
    name: '青霉',
    kind: '多细胞霉菌',
    structure: '由菌丝构成：伸入营养物质吸收养料的营养菌丝，和向上生长、顶端呈扫帚状的直立菌丝；孢子青绿色',
    use: '孢子生殖；青霉能产生青霉素（重要抗生素）'
  },
  {
    key: 'aspergillus',
    name: '曲霉',
    kind: '多细胞霉菌',
    structure: '由菌丝构成；直立菌丝顶端膨大呈放射状，孢子可呈黑、黄、绿、橙等颜色',
    use: '孢子生殖；可用于制酱、腐乳等（颜色来自孢子，不是叶绿素）'
  },
  {
    key: 'mushroom',
    name: '蘑菇',
    kind: '大型多细胞真菌',
    structure: '食用部分是露出地面的子实体（菌盖和菌柄），菌盖下面的菌褶里产生孢子；地下有吸收营养的菌丝',
    use: '孢子生殖；蘑菇、木耳、银耳可食用，也是生态系统中的分解者'
  }
]

const sporeSteps = [
  { name: '产生孢子', tip: '青霉、曲霉的直立菌丝顶端产生孢子；蘑菇在菌盖下面的菌褶里产生孢子。' },
  { name: '随气流飘散', tip: '孢子轻小，可随气流飘散到各处；孢子只是一个生殖细胞，不是种子。' },
  { name: '萌发', tip: '孢子落到温暖、潮湿、有有机物的地方，萌发长出菌丝。' },
  { name: '形成新个体', tip: '菌丝不断生长，逐渐形成新的霉菌或子实体，完成孢子生殖。' }
]
const buddingSteps = [
  { name: '长出芽体', tip: '营养条件良好时，酵母菌母细胞上长出一个小芽体。' },
  { name: '芽体长大', tip: '芽体逐渐长大，细胞核分裂后一部分遗传物质进入芽体。' },
  { name: '脱离成新个体', tip: '芽体与母细胞分离，成为能独立生活的新酵母菌，这就是出芽生殖。' }
]

const fungus = ref<FungusKey>('yeast')
const repro = ref<ReproKey>('budding')
const playing = ref(false)
const progress = ref(0)
const { speed: playbackSpeed } = usePlaybackSpeed()

const timeline = computed(() => (repro.value === 'spore' ? sporeSteps : buddingSteps))
const total = computed(() => timeline.value.length)
const STEP_MS = 1600
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total.value)
const phase = computed(() => progress.value - Math.floor(progress.value))
const progressPct = computed(() => (progress.value / total.value) * 100)
const current = computed(() => timeline.value[step.value])
const currentFungus = computed(() => fungi.find((f) => f.key === fungus.value)!)

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / STEP_MS
  if (progress.value >= total.value) progress.value -= total.value
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
}
function setRepro(k: ReproKey) {
  repro.value = k
  progress.value = 0
}
function jump(i: number) {
  progress.value = Math.min(i, total.value - 1)
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">真菌：酵母菌、青霉、曲霉与蘑菇</span>
      <span class="sub">观察各类真菌结构，播放孢子生殖与酵母菌出芽生殖过程</span>
    </div>

    <div class="picks">
      <button v-for="f in fungi" :key="f.key" :class="{ on: fungus === f.key }" @click="fungus = f.key">
        {{ f.name }}
      </button>
    </div>
    <div class="picks">
      <button :class="{ on: repro === 'spore' }" @click="setRepro('spore')">孢子生殖 · 播放</button>
      <button :class="{ on: repro === 'budding' }" @click="setRepro('budding')">出芽生殖 · 播放（酵母菌）</button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="酵母菌、青霉、曲霉、蘑菇结构及孢子生殖与出芽生殖过程示意图">
      <rect x="0" y="0" width="660" height="420" class="jb-bg" />
      <text x="177" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        {{ currentFungus.name }}（{{ currentFungus.kind }}）结构
      </text>
      <text x="500" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        {{ repro === 'spore' ? '孢子生殖' : '出芽生殖' }} · {{ current.name }}
      </text>

      <!-- 左侧结构区 -->
      <rect x="14" y="34" width="326" height="252" rx="12" class="jb-panel" />

      <!-- 酵母菌 -->
      <g v-if="fungus === 'yeast'">
        <ellipse cx="168" cy="156" rx="62" ry="50" class="cell-wall" />
        <ellipse cx="168" cy="156" rx="54" ry="42" class="cytoplasm" />
        <circle cx="146" cy="146" r="13" class="nucleus" />
        <circle cx="192" cy="168" r="15" class="vacuole" />
        <!-- 芽体 -->
        <ellipse cx="242" cy="120" rx="24" ry="20" class="bud" />
        <ellipse cx="242" cy="120" rx="17" ry="13" class="cytoplasm" />
        <circle cx="242" cy="120" r="6" class="nucleus" />
        <text x="28" y="88" class="jb-accent" font-size="10">单细胞真菌，有成形的细胞核</text>
        <line x1="146" y1="146" x2="66" y2="112" class="jb-line" />
        <text x="28" y="108" class="jb-text" font-size="9.5">细胞核</text>
        <line x1="192" y1="168" x2="256" y2="184" class="jb-line" />
        <text x="260" y="188" class="jb-text" font-size="9.5">液泡</text>
        <line x1="238" y1="108" x2="266" y2="84" class="jb-line" />
        <text x="262" y="80" class="jb-text" font-size="9.5">芽体</text>
        <line x1="112" y1="124" x2="58" y2="152" class="jb-line" />
        <text x="28" y="156" class="jb-text" font-size="9.5">细胞壁</text>
        <text x="177" y="252" text-anchor="middle" class="jb-text" font-size="10">营养良好时出芽生殖；条件不适宜时也能孢子生殖</text>
        <text x="177" y="272" text-anchor="middle" class="jb-accent" font-size="10">发酵产生 CO₂ 和酒精 → 馒头、面包、酿酒</text>
      </g>

      <!-- 青霉 -->
      <g v-else-if="fungus === 'penicillium'">
        <path d="M40 250 q80 -10 260 0" class="jb-line" />
        <g v-for="(x, i) in [76, 116, 156, 196, 236, 276]" :key="i">
          <path :d="`M${x} 250 q-8 -22 0 -40`" class="hypha" />
        </g>
        <path v-for="(x, i) in [116, 176, 236]" :key="'up' + i" :d="`M${x} 210 q4 -60 0 -118`" class="hypha tall" />
        <g v-for="(x, i) in [116, 176, 236]" :key="'br' + i">
          <path :d="`M${x} 92 q-22 -14 -30 -30 M${x} 92 q0 -18 0 -36 M${x} 92 q22 -14 30 -30`" class="hypha" />
          <circle v-for="(dx, di) in [-30, 0, 30]" :key="di" :cx="x + dx" :cy="56" r="5" class="spore pen" />
          <circle v-for="(dx, di) in [-24, 0, 24]" :key="'s' + di" :cx="x + dx" :cy="46" r="4" class="spore pen" />
        </g>
        <text x="28" y="80" class="jb-text" font-size="9.5">青绿色孢子（扫帚状）</text>
        <text x="28" y="230" class="jb-text" font-size="9.5">营养菌丝（吸收养料）</text>
        <text x="266" y="150" class="jb-text" font-size="9.5">直立菌丝</text>
        <text x="177" y="272" text-anchor="middle" class="jb-accent" font-size="10">青霉能产生青霉素，是重要的抗生素</text>
      </g>

      <!-- 曲霉 -->
      <g v-else-if="fungus === 'aspergillus'">
        <path d="M40 250 q80 -10 260 0" class="jb-line" />
        <g v-for="(x, i) in [76, 116, 156, 196, 236, 276]" :key="i">
          <path :d="`M${x} 250 q-8 -22 0 -40`" class="hypha" />
        </g>
        <path v-for="(x, i) in [108, 178, 248]" :key="'up' + i" :d="`M${x} 210 q4 -62 0 -112`" class="hypha tall" />
        <g v-for="(c, i) in [
          { x: 108, y: 88, color: '#fbbf24' },
          { x: 178, y: 88, color: '#a78bfa' },
          { x: 248, y: 88, color: '#4ade80' }
        ]" :key="'head' + i">
          <circle :cx="c.x" :cy="c.y" r="24" class="aspergillus-head" :fill="c.color" />
          <circle v-for="(a, ai) in [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]" :key="ai"
            :cx="c.x + Math.cos(a * Math.PI / 180) * 22"
            :cy="c.y + Math.sin(a * Math.PI / 180) * 22" r="3.2" class="spore-dot" />
        </g>
        <text x="28" y="80" class="jb-accent" font-size="9.5">放射状孢子头</text>
        <text x="28" y="230" class="jb-text" font-size="9.5">营养菌丝</text>
        <text x="177" y="272" text-anchor="middle" class="jb-text" font-size="10">孢子可呈黑、黄、绿、橙等颜色（不是叶绿素）</text>
      </g>

      <!-- 蘑菇 -->
      <g v-else>
        <path d="M40 248 q80 -12 260 0" class="jb-line" />
        <g v-for="(x, i) in [72, 102, 132, 162, 192, 222, 252, 282]" :key="i">
          <path :d="`M${x} 248 q${(x - 177) * 0.2} -18 ${(x - 177) * 0.3} -28`" class="hypha" />
        </g>
        <path d="M152 224 q24 -8 48 0 l-4 -84 l-40 0 z" class="stem" />
        <path d="M84 140 q0 -68 94 -68 q94 0 94 68 q-94 20 -188 0 z" class="cap" />
        <path d="M94 140 q84 14 174 0" class="gills" />
        <g v-for="(x, i) in [112, 136, 160, 184, 208, 232, 256]" :key="i">
          <path :d="`M${x} 140 l${(x - 177) * 0.14} 12`" class="gill-line" />
        </g>
        <text x="28" y="82" class="jb-accent" font-size="10">子实体（菌盖 + 菌柄）</text>
        <line x1="140" y1="86" x2="112" y2="88" class="jb-line" />
        <line x1="240" y1="146" x2="296" y2="122" class="jb-line" />
        <text x="270" y="116" class="jb-text" font-size="9.5">菌褶（产孢子）</text>
        <line x1="94" y1="230" x2="56" y2="220" class="jb-line" />
        <text x="28" y="218" class="jb-text" font-size="9.5">地下菌丝</text>
      </g>

      <!-- 右侧：生殖过程播放 -->
      <rect x="352" y="34" width="294" height="252" rx="12" class="jb-panel" />
      <text x="499" y="56" text-anchor="middle" class="jb-text" font-size="10">
        {{ repro === 'spore' ? '绝大多数真菌靠孢子繁殖后代' : '酵母菌在营养良好时的主要生殖方式' }}
      </text>

      <template v-if="repro === 'spore'">
        <template v-if="step === 0">
          <path d="M420 196 q0 -60 0 -90" class="hypha tall" />
          <g v-for="(dx, i) in [-24, 0, 24]" :key="i">
            <circle :cx="420 + dx" :cy="106" r="6" class="spore pen" />
          </g>
          <text x="499" y="230" text-anchor="middle" class="jb-accent" font-size="11">直立菌丝顶端 / 菌褶内产生孢子</text>
        </template>
        <template v-else-if="step === 1">
          <g v-for="(p, i) in [
            { x: 402 + phase * 60, y: 132 },
            { x: 462 + phase * 80, y: 108 - phase * 12 },
            { x: 430 + phase * 130, y: 168 + phase * 10 },
            { x: 388 + phase * 30, y: 186 }
          ]" :key="i">
            <circle :cx="p.x" :cy="p.y" r="6" class="spore pen" />
            <path :d="`M${p.x - 10} ${p.y} l-8 0`" class="wind" />
          </g>
          <text x="499" y="230" text-anchor="middle" class="jb-accent" font-size="11">孢子轻小，随气流飘散</text>
        </template>
        <template v-else-if="step === 2">
          <path d="M400 208 q100 -10 200 0" class="jb-line" />
          <circle cx="499" cy="192" r="7" class="spore pen" />
          <path :d="`M499 184 q-6 -14 0 -${14 + phase * 22}`" class="hypha tall" />
          <text x="499" y="230" text-anchor="middle" class="jb-accent" font-size="11">落到温暖、潮湿、有有机物处萌发</text>
        </template>
        <template v-else>
          <path d="M400 208 q100 -10 200 0" class="jb-line" />
          <path d="M499 208 q-4 -40 -12 -66 M499 208 q4 -42 14 -70 M499 176 q-28 -14 -36 -26" class="hypha tall" />
          <circle cx="463" cy="150" r="5" class="spore pen" />
          <circle cx="513" cy="138" r="5" class="spore pen" />
          <text x="499" y="230" text-anchor="middle" class="jb-accent" font-size="11">长出菌丝，形成新个体</text>
        </template>
      </template>

      <template v-else>
        <template v-if="step === 0">
          <ellipse cx="468" cy="156" rx="52" ry="44" class="cell-wall" />
          <ellipse cx="468" cy="156" rx="44" ry="36" class="cytoplasm" />
          <circle cx="456" cy="148" r="10" class="nucleus" />
          <circle :cx="524 + phase * 6" :cy="132" :r="8 + phase * 10" class="bud" />
          <text x="499" y="230" text-anchor="middle" class="jb-accent" font-size="11">母细胞上长出小芽体</text>
        </template>
        <template v-else-if="step === 1">
          <ellipse cx="456" cy="156" rx="52" ry="44" class="cell-wall" />
          <ellipse cx="456" cy="156" rx="44" ry="36" class="cytoplasm" />
          <circle cx="444" cy="148" r="9" class="nucleus" />
          <ellipse :cx="522" :cy="132" :rx="20 + phase * 12" :ry="17 + phase * 10" class="bud" />
          <circle cx="522" cy="132" r="8" class="nucleus" />
          <text x="499" y="230" text-anchor="middle" class="jb-accent" font-size="11">芽体逐渐长大，得到一份细胞核</text>
        </template>
        <template v-else>
          <ellipse cx="432" cy="156" rx="46" ry="38" class="cell-wall" />
          <ellipse cx="432" cy="156" rx="38" ry="30" class="cytoplasm" />
          <circle cx="422" cy="148" r="9" class="nucleus" />
          <ellipse :cx="534 + phase * 20" :cy="140" rx="32" ry="28" class="bud" />
          <ellipse :cx="534 + phase * 20" :cy="140" rx="26" ry="22" class="cytoplasm" />
          <circle :cx="534 + phase * 20" :cy="140" r="8" class="nucleus" />
          <text x="499" y="230" text-anchor="middle" class="jb-accent" font-size="11">芽体脱离，成为新个体</text>
          <text x="499" y="256" text-anchor="middle" class="jb-text" font-size="9.5">一个母细胞可依次长出多个芽体</text>
        </template>
      </template>

      <!-- 步骤条与提示 -->
      <rect x="14" y="298" width="632" height="110" rx="12" class="jb-panel" />
      <g v-for="(t, i) in timeline" :key="t.name" class="step-chip" @click="jump(i)">
        <rect :x="24 + i * (604 / total)" :y="310" :width="(604 / total) - 8" height="36" rx="8"
          class="chip-bg" :class="{ on: step === i }" />
        <text :x="24 + i * (604 / total) + (604 / total - 8) / 2" y="333" text-anchor="middle"
          :class="step === i ? 'jb-accent' : 'jb-text'" font-size="10.5">
          {{ i + 1 }}. {{ t.name }}
        </text>
      </g>
      <text x="28" y="370" class="jb-text" font-size="10.5">{{ current.tip }}</text>
      <text x="28" y="394" class="jb-accent" font-size="10">真菌有成形的细胞核（真核生物），无叶绿体；孢子只是一个生殖细胞，不是种子</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>

    <div class="controls">
      <button class="btn" @click="togglePlay">{{ playing ? '暂停' : '播放生殖过程' }}</button>
      <button class="jb-chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>{{ currentFungus.name }}</b>
          <span class="jb-chip">{{ currentFungus.kind }}</span>
        </div>
        <p class="feature"><b>结构：</b>{{ currentFungus.structure }}</p>
        <p class="feature"><b>生殖与应用：</b>{{ currentFungus.use }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>两种生殖方式对比</b><span class="jb-chip">{{ current.name }}</span></div>
        <p class="feature"><b>孢子生殖：</b>青霉、曲霉、蘑菇等绝大多数真菌用孢子繁殖，孢子轻小可随气流飘散，落到适宜环境萌发。</p>
        <p class="feature"><b>出芽生殖：</b>酵母菌营养条件良好时，母细胞长出芽体，长大脱离后成为新个体；条件不适宜时也能进行孢子生殖。</p>
        <p class="jb-note"><b>易错提醒：</b>真菌有成形的细胞核（与细菌最主要的区别）；蘑菇、木耳是真菌不是植物；发霉食物不能切掉霉斑后继续食用。</p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>点击 4 种真菌观察结构图，切换“孢子生殖 / 出芽生殖”并播放，可点击步骤条跳转或用倍速控件调节速度。</p>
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
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #64748b; stroke-width: 1.2; }
.cell-wall { fill: #78350f; stroke: #fbbf24; stroke-width: 2.2; }
.cytoplasm { fill: #0e7490; opacity: 0.65; }
.nucleus { fill: #7c2d12; stroke: #fbbf24; stroke-width: 1.6; }
.vacuole { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 1.6; }
.bud { fill: #b45309; stroke: #fde68a; stroke-width: 2; }
.hypha { fill: none; stroke: #4ade80; stroke-width: 2.2; stroke-linecap: round; }
.hypha.tall { stroke: #86efac; stroke-width: 3; }
.spore { fill: #4ade80; stroke: #bbf7d0; stroke-width: 1; }
.spore.pen { fill: #4ade80; }
.spore-dot { fill: #0b1220; }
.aspergillus-head { opacity: 0.75; }
.cap { fill: #9f1239; stroke: #fb7185; stroke-width: 2; }
.stem { fill: #78350f; stroke: #fbbf24; stroke-width: 2; }
.gills { fill: none; stroke: #fde68a; stroke-width: 2; }
.gill-line { stroke: #fbbf24; stroke-width: 1.2; }
.wind { fill: none; stroke: #38bdf8; stroke-width: 1.8; }
.step-chip { cursor: pointer; }
.chip-bg { fill: #0b1220; stroke: #334155; stroke-width: 1; }
.chip-bg.on { fill: #172554; stroke: #fbbf24; stroke-width: 1.8; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin: 8px 0 2px; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; border-radius: 999px; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
.btn { border: 0; border-radius: 9px; padding: 7px 14px; font-size: 12.5px; font-weight: 700; background: #3b82f6; color: #fff; cursor: pointer; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 7px 12px; font-size: 12px; cursor: pointer; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info .jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; cursor: default; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.feature b { color: #93c5fd; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
