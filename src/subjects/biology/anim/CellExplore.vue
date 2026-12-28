<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const tab = ref<'cell' | 'secretory'>('cell')
const cellType = ref<'plant' | 'animal'>('plant')
const selected = ref('nucleus')

interface OrganelleInfo {
  name: string
  membrane: string
  distribution: string
  fn: string
}

const infoMap: Record<string, OrganelleInfo> = {
  wall: { name: '细胞壁', membrane: '无膜结构（细胞外结构）', distribution: '植物细胞', fn: '主要成分是纤维素和果胶，起支持和保护作用，具有全透性。' },
  membrane: { name: '细胞膜', membrane: '单层膜', distribution: '所有细胞', fn: '将细胞与外界环境分隔开，控制物质进出细胞，进行细胞间信息交流。' },
  nucleus: { name: '细胞核', membrane: '双层核膜', distribution: '真核细胞', fn: '遗传信息库，是细胞代谢和遗传的控制中心。' },
  chloroplast: { name: '叶绿体', membrane: '双层膜', distribution: '绿色植物细胞', fn: '光合作用的场所；类囊体薄膜上分布色素，基质中含酶、少量 DNA 和核糖体。' },
  mitochondrion: { name: '线粒体', membrane: '双层膜', distribution: '动、植物细胞', fn: '有氧呼吸的主要场所；内膜向内折叠形成嵴，含少量 DNA 和核糖体。' },
  vacuole: { name: '液泡', membrane: '单层膜', distribution: '植物细胞（成熟细胞明显）', fn: '内含细胞液，调节植物细胞内环境，使细胞保持坚挺。' },
  er: { name: '内质网', membrane: '单层膜', distribution: '动、植物细胞', fn: '蛋白质加工和脂质合成的“车间”，与核膜、细胞膜相连。' },
  golgi: { name: '高尔基体', membrane: '单层膜', distribution: '动、植物细胞', fn: '对蛋白质进行加工、分类和包装；植物细胞中与细胞壁形成有关。' },
  ribosome: { name: '核糖体', membrane: '无膜结构', distribution: '所有细胞（原核、真核都有）', fn: '蛋白质合成的场所，由 rRNA 和蛋白质组成。' },
  lysosome: { name: '溶酶体', membrane: '单层膜', distribution: '动物细胞等', fn: '含多种水解酶，分解衰老、损伤的细胞器，吞噬并杀死侵入细胞的病菌。' },
  centrosome: { name: '中心体', membrane: '无膜结构', distribution: '动物和低等植物细胞', fn: '由两个互相垂直排列的中心粒及周围物质组成，与细胞有丝分裂有关。' }
}

const current = computed(() => infoMap[selected.value])

const steps = [
  { name: '核糖体', desc: '氨基酸脱水缩合形成肽链', detail: '游离的核糖体合成一段肽链后，转移到内质网上继续合成。' },
  { name: '内质网', desc: '肽链折叠、加工', detail: '内质网对肽链进行初步加工和折叠，形成具有一定空间结构的蛋白质。' },
  { name: '高尔基体', desc: '进一步修饰加工、分类包装', detail: '高尔基体对来自内质网的蛋白质进行进一步修饰加工，然后分类、包装成囊泡。' },
  { name: '囊泡', desc: '运输蛋白质', detail: '囊泡包裹着蛋白质向细胞膜移动，此过程需要细胞骨架参与并消耗能量。' },
  { name: '细胞膜', desc: '囊泡与细胞膜融合', detail: '囊泡与细胞膜融合，将蛋白质分泌到细胞外，这一过程属于胞吐，体现膜的流动性。' },
  { name: '细胞外', desc: '分泌蛋白释放', detail: '消化酶、抗体、部分激素等分泌蛋白被释放到细胞外发挥作用。' }
]
const stepIndex = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 1000
let rafId = 0
let last = 0
let elapsed = 0
let startFrom = 0

function stopRaf() {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  last = 0
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  elapsed += scalePlaybackDelta(dt, playbackSpeed.value)
  const offset = Math.floor(elapsed / STEP_MS)
  const nextIndex = Math.min(steps.length - 1, startFrom + offset)
  stepIndex.value = nextIndex
  if (startFrom + offset >= steps.length - 1) {
    playing.value = false
    stopRaf()
    return
  }
  rafId = requestAnimationFrame(tick)
}

function selectStep(i: number) {
  stopRaf()
  playing.value = false
  elapsed = 0
  stepIndex.value = i
}
function nextStep() {
  selectStep((stepIndex.value + 1) % steps.length)
}
function prevStep() {
  selectStep((stepIndex.value - 1 + steps.length) % steps.length)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  if (stepIndex.value >= steps.length - 1) stepIndex.value = 0
  startFrom = stepIndex.value
  elapsed = 0
  playing.value = true
  last = 0
  rafId = requestAnimationFrame(tick)
}
function resetSteps() {
  stopRaf()
  playing.value = false
  elapsed = 0
  stepIndex.value = 0
}

onBeforeUnmount(resetSteps)
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞器分工合作与分泌蛋白运输</span>
      <span class="sub">点击结构查看功能，或切换到分泌蛋白路线</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'cell' }" @click="tab = 'cell'">细胞结构探索</button>
      <button :class="{ on: tab === 'secretory' }" @click="tab = 'secretory'">分泌蛋白路线</button>
    </div>

    <template v-if="tab === 'cell'">
      <div class="picks cell-picks">
        <button :class="{ on: cellType === 'plant' }" @click="cellType = 'plant'; selected = 'nucleus'">植物细胞</button>
        <button :class="{ on: cellType === 'animal' }" @click="cellType = 'animal'; selected = 'nucleus'">动物细胞</button>
      </div>

      <div class="explore">
        <div class="stage">
          <svg v-if="cellType === 'plant'" viewBox="0 0 500 330" role="img" aria-label="植物细胞结构">
            <rect x="40" y="28" width="420" height="274" rx="24" fill="#1e293b" stroke="#84cc16" stroke-width="6" :class="{ hl: selected === 'wall' }" @click="selected = 'wall'" style="cursor: pointer" />
            <rect x="53" y="41" width="394" height="248" rx="20" fill="#0b1220" stroke="#4ade80" stroke-width="2" :class="{ hl: selected === 'membrane' }" @click="selected = 'membrane'" style="cursor: pointer" />
            <!-- 液泡 -->
            <ellipse cx="312" cy="176" rx="112" ry="80" fill="#0e2a3a" stroke="#38bdf8" stroke-width="2.5" :class="{ hl: selected === 'vacuole' }" @click="selected = 'vacuole'" style="cursor: pointer" />
            <text x="312" y="180" text-anchor="middle" font-size="12" fill="#7dd3fc">液泡</text>
            <!-- 细胞核 -->
            <circle cx="152" cy="146" r="46" fill="#312e81" stroke="#818cf8" stroke-width="2.5" :class="{ hl: selected === 'nucleus' }" @click="selected = 'nucleus'" style="cursor: pointer" />
            <circle cx="152" cy="146" r="20" fill="#4338ca" stroke="#a5b4fc" stroke-width="1.5" />
            <text x="152" y="150" text-anchor="middle" font-size="11" fill="#e0e7ff">细胞核</text>
            <!-- 内质网 -->
            <path d="M112 200 q24 -12 48 0 q24 12 48 0 M214 112 q22 -12 44 0 q22 12 44 0" fill="none" stroke="#fb923c" stroke-width="3" :class="{ hl: selected === 'er' }" @click="selected = 'er'" style="cursor: pointer" />
            <!-- 高尔基体 -->
            <path d="M225 258 q24 -14 48 0 M230 270 q22 -12 44 0 M235 282 q18 -10 36 0" fill="none" stroke="#c084fc" stroke-width="3" :class="{ hl: selected === 'golgi' }" @click="selected = 'golgi'" style="cursor: pointer" />
            <!-- 叶绿体 -->
            <g v-for="(p, i) in [[114, 88], [396, 98], [402, 246], [108, 276], [246, 76]]" :key="i" :class="{ hl: selected === 'chloroplast' }" @click="selected = 'chloroplast'" style="cursor: pointer">
              <ellipse :cx="p[0]" :cy="p[1]" rx="22" ry="12" fill="#14532d" stroke="#4ade80" stroke-width="2" />
              <line :x1="p[0] - 9" :y1="p[1]" :x2="p[0] + 9" :y2="p[1]" stroke="#86efac" stroke-width="2" />
            </g>
            <!-- 线粒体 -->
            <g v-for="(p, i) in [[254, 118], [398, 176], [180, 276]]" :key="'m' + i" :class="{ hl: selected === 'mitochondrion' }" @click="selected = 'mitochondrion'" style="cursor: pointer">
              <ellipse :cx="p[0]" :cy="p[1]" rx="17" ry="9" fill="#7c2d12" stroke="#fb923c" stroke-width="2" />
              <path :d="`M${p[0] - 9} ${p[1]} q4 -5 8 0 q4 5 8 0`" fill="none" stroke="#fdba74" stroke-width="1.5" />
            </g>
            <!-- 核糖体 -->
            <g :class="{ hl: selected === 'ribosome' }" @click="selected = 'ribosome'" style="cursor: pointer">
              <circle v-for="(p, i) in [[218, 206], [232, 214], [206, 220], [246, 224], [274, 98]]" :key="i" :cx="p[0]" :cy="p[1]" r="3.5" fill="#fde047" />
            </g>
            <text x="152" y="300" text-anchor="middle" font-size="11" fill="#94a3b8">点击细胞壁、细胞膜、细胞核、液泡、叶绿体、线粒体等结构</text>
          </svg>

          <svg v-else viewBox="0 0 500 330" role="img" aria-label="动物细胞结构">
            <ellipse cx="250" cy="165" rx="200" ry="126" fill="#1e293b" stroke="#f472b6" stroke-width="4" :class="{ hl: selected === 'membrane' }" @click="selected = 'membrane'" style="cursor: pointer" />
            <ellipse cx="250" cy="165" rx="184" ry="111" fill="#0b1220" stroke="#f9a8d4" stroke-width="1.5" />
            <!-- 细胞核 -->
            <circle cx="226" cy="144" r="48" fill="#312e81" stroke="#818cf8" stroke-width="2.5" :class="{ hl: selected === 'nucleus' }" @click="selected = 'nucleus'" style="cursor: pointer" />
            <circle cx="226" cy="144" r="21" fill="#4338ca" stroke="#a5b4fc" stroke-width="1.5" />
            <text x="226" y="148" text-anchor="middle" font-size="11" fill="#e0e7ff">细胞核</text>
            <!-- 内质网 -->
            <path d="M146 96 q24 -12 48 0 q24 12 48 0 M306 116 q22 -12 44 0 q22 12 44 0" fill="none" stroke="#fb923c" stroke-width="3" :class="{ hl: selected === 'er' }" @click="selected = 'er'" style="cursor: pointer" />
            <!-- 高尔基体 -->
            <path d="M214 232 q24 -14 48 0 M219 244 q22 -12 44 0 M224 256 q18 -10 36 0" fill="none" stroke="#c084fc" stroke-width="3" :class="{ hl: selected === 'golgi' }" @click="selected = 'golgi'" style="cursor: pointer" />
            <!-- 线粒体 -->
            <g v-for="(p, i) in [[126, 132], [342, 178], [170, 242], [302, 228]]" :key="i" :class="{ hl: selected === 'mitochondrion' }" @click="selected = 'mitochondrion'" style="cursor: pointer">
              <ellipse :cx="p[0]" :cy="p[1]" rx="18" ry="10" fill="#7c2d12" stroke="#fb923c" stroke-width="2" />
              <path :d="`M${p[0] - 10} ${p[1]} q4 -5 8 0 q4 5 8 0`" fill="none" stroke="#fdba74" stroke-width="1.5" />
            </g>
            <!-- 溶酶体 -->
            <g :class="{ hl: selected === 'lysosome' }" @click="selected = 'lysosome'" style="cursor: pointer">
              <circle cx="330" cy="142" r="15" fill="#4c1d95" stroke="#c084fc" stroke-width="2" />
              <circle cx="326" cy="140" r="2" fill="#e9d5ff" />
              <circle cx="334" cy="146" r="2" fill="#e9d5ff" />
            </g>
            <!-- 中心体 -->
            <g :class="{ hl: selected === 'centrosome' }" @click="selected = 'centrosome'" style="cursor: pointer">
              <rect x="144" y="182" width="28" height="8" rx="4" fill="#fbbf24" stroke="#fde68a" stroke-width="1.5" />
              <rect x="154" y="172" width="8" height="28" rx="4" fill="#fbbf24" stroke="#fde68a" stroke-width="1.5" />
            </g>
            <!-- 核糖体 -->
            <g :class="{ hl: selected === 'ribosome' }" @click="selected = 'ribosome'" style="cursor: pointer">
              <circle v-for="(p, i) in [[280, 92], [294, 100], [308, 90], [188, 214], [202, 222], [264, 204]]" :key="i" :cx="p[0]" :cy="p[1]" r="3.5" fill="#fde047" />
            </g>
            <text x="250" y="310" text-anchor="middle" font-size="11" fill="#94a3b8">点击细胞膜、细胞核、线粒体、内质网、高尔基体、溶酶体、中心体等结构</text>
          </svg>
        </div>

        <div class="info-panel">
          <div class="info-head">
            <b>{{ current.name }}</b>
            <span class="tag" :class="{ none: current.membrane.includes('无膜') }">{{ current.membrane }}</span>
          </div>
          <p class="dist"><b>分布：</b>{{ current.distribution }}</p>
          <p class="fn"><b>功能：</b>{{ current.fn }}</p>
          <p class="hint">提示：核糖体、中心体没有膜结构，不属于生物膜系统。</p>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="flow">
        <template v-for="(s, i) in steps" :key="s.name">
          <button class="flow-step" :class="{ on: i === stepIndex, done: i < stepIndex }" @click="selectStep(i)">
            <span class="n">{{ i + 1 }}</span>
            <b>{{ s.name }}</b>
            <small>{{ s.desc }}</small>
          </button>
          <span v-if="i < steps.length - 1" class="flow-arrow">→</span>
        </template>
      </div>

      <div class="detail">
        <b>{{ steps[stepIndex].name }}</b>
        <p>{{ steps[stepIndex].detail }}</p>
        <p class="hint">线粒体为分泌蛋白的合成、加工和运输提供能量（不构成运输路径上的膜结构）。</p>
      </div>

      <div class="controls">
        <button class="chip" @click="prevStep">← 上一步</button>
        <button class="btn" @click="togglePlay">{{ playing ? '⏸ 暂停' : '▶ 自动演示' }}</button>
        <button class="chip" @click="nextStep">下一步 →</button>
        <button class="chip" @click="resetSteps">重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.cell-picks {
  margin-bottom: 8px;
}
.explore {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 12px;
}
svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
svg .hl {
  filter: drop-shadow(0 0 5px #fbbf24);
}
.info-panel {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.info-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.info-head b {
  font-size: 15px;
  color: #fbbf24;
}
.tag {
  font-size: 10.5px;
  color: #86efac;
  background: #052e16;
  border: 1px solid #166534;
  border-radius: 999px;
  padding: 2px 8px;
}
.tag.none {
  color: #fde68a;
  background: #422006;
  border-color: #92400e;
}
.info-panel p {
  margin: 0;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.info-panel p b {
  color: #93c5fd;
}
.hint {
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.65;
  margin: 8px 0 0;
}
.flow {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 6px;
  margin: 10px 0;
}
.flow-step {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 10px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  cursor: pointer;
  min-width: 92px;
  flex: 1 1 100px;
  text-align: left;
}
.flow-step .n {
  font-size: 10px;
  background: #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 0 6px;
}
.flow-step b {
  font-size: 12.5px;
  color: #93c5fd;
}
.flow-step small {
  font-size: 10px;
  color: #94a3b8;
  line-height: 1.4;
}
.flow-step.on {
  background: #172554;
  border-color: #3b82f6;
}
.flow-step.on .n {
  background: #3b82f6;
  color: #fff;
}
.flow-step.done {
  border-color: #166534;
}
.flow-arrow {
  align-self: center;
  color: #fbbf24;
  font-size: 12px;
}
.detail {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.detail b {
  color: #fbbf24;
  font-size: 13px;
}
.detail p {
  margin: 6px 0 0;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.detail .hint {
  color: #94a3b8;
  font-size: 11.5px;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
  align-items: center;
}
.btn {
  border: 0;
  border-radius: 9px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  background: #3b82f6;
  color: #fff;
  cursor: pointer;
}
.btn:disabled {
  opacity: 0.5;
  cursor: default;
}
@media (max-width: 720px) {
  .explore {
    grid-template-columns: 1fr;
  }
  .flow-arrow {
    display: none;
  }
}
</style>
