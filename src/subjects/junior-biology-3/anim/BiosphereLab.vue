<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type LayerKey = 'all' | 'air' | 'water' | 'rock'
type EcoKey = 'forest' | 'grassland' | 'desert' | 'wetland' | 'ocean' | 'farmland'

const layers: { key: LayerKey; label: string; range: string }[] = [
  { key: 'all', label: '生物圈整体', range: '大气圈的底部、水圈的大部、岩石圈的表面' },
  { key: 'air', label: '大气圈底部', range: '鸟类、昆虫、微生物可到达的高度范围' },
  { key: 'water', label: '水圈大部', range: '海洋、河流、湖泊等，水生生物分布在其中' },
  { key: 'rock', label: '岩石圈表面', range: '陆生生物的「立足点」，也是人类的主要活动范围' }
]

const ecosystems: {
  key: EcoKey
  label: string
  env: string
  life: string
  role: string
  tag: string
}[] = [
  { key: 'forest', label: '森林', env: '湿热或半湿润，树木茂密', life: '乔木、灌木、鸟类、兽类、真菌', role: '涵养水源、保持水土、调节气候', tag: '「地球之肺」' },
  { key: 'grassland', label: '草原', env: '半干旱，以草本植物为主', life: '禾本科草、牛、羊、鼠、鹰', role: '防风固沙、维持草食动物群落', tag: '畜牧业基地' },
  { key: 'desert', label: '荒漠', env: '干旱少雨、昼夜温差大', life: '仙人掌、骆驼、蜥蜴、耐旱灌木', role: '生物种类稀少，自动调节能力弱', tag: '耐旱适应' },
  { key: 'wetland', label: '湿地', env: '沼泽、滩涂、浅水地带', life: '芦苇、水鸟、鱼类、浮游生物', role: '净化水质、蓄洪抗旱', tag: '「地球之肾」' },
  { key: 'ocean', label: '海洋', env: '咸水环境，光照随深度减弱', life: '藻类、珊瑚、鱼类、鲸、贝类', role: '调节全球气候，提供丰富生物资源', tag: '覆盖约 71% 地表' },
  { key: 'farmland', label: '农田', env: '人工管理，作物品种单一', life: '农作物、家畜、害虫、杂草', role: '提供粮食，需人工维持，自动调节能力弱', tag: '人工生态系统' }
]

const layer = ref<LayerKey>('all')
const eco = ref<EcoKey>('forest')
const t = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 5000
let raf = 0
let last = 0

const activeLayer = computed(() => layers.find((l) => l.key === layer.value)!)
const activeEco = computed(() => ecosystems.find((e) => e.key === eco.value)!)
const progressPct = computed(() => t.value * 100)
const drops = Array.from({ length: 6 }, (_, i) => ({ x: 96 + i * 34, offset: i * 0.16 }))
const vapors = Array.from({ length: 4 }, (_, i) => ({ x: 74 + i * 52, offset: i * 0.25 }))

function dropY(offset: number) {
  const f = (t.value + offset) % 1
  return 86 + f * 74
}
function vaporY(offset: number) {
  const f = (t.value + offset) % 1
  return 178 - f * 78
}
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
  t.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (t.value >= 1) t.value -= 1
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
function setLayer(key: LayerKey) {
  layer.value = key
}
function setEco(key: EcoKey) {
  eco.value = key
}
function reset() {
  playing.value = false
  stopRaf()
  layer.value = 'all'
  eco.value = 'forest'
  t.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">生物圈：范围与多样的生态系统</span>
      <span class="sub">查看生物圈的三大圈层范围，比较不同生态系统的特点与联系</span>
    </div>

    <div class="picks">
      <button v-for="l in layers" :key="l.key" type="button" :class="{ on: layer === l.key }" @click="setLayer(l.key)">
        {{ l.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="e in ecosystems" :key="e.key" type="button" :class="{ on: eco === e.key }" @click="setEco(e.key)">
        {{ e.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="生物圈大气圈底部、水圈大部和岩石圈表面范围及多样生态系统示意图">
      <rect x="0" y="0" width="660" height="420" class="svg-bg" />
      <defs>
        <marker id="jb3-bio-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" class="arrow-head" />
        </marker>
      </defs>

      <!-- 左：生物圈剖面 -->
      <rect x="14" y="14" width="330" height="286" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">生物圈的范围（最大的生态系统）</text>
      <text x="28" y="54" class="muted" font-size="9.5">各圈层相互交错，并非界限分明的独立层次</text>

      <!-- 大气圈底部 -->
      <rect x="28" y="66" width="302" height="66" rx="8" :class="layer === 'air' ? 'layer on' : 'layer'" />
      <text x="40" y="86" class="title-txt" font-size="11">大气圈的底部</text>
      <text x="40" y="102" class="muted" font-size="9">鸟类、昆虫、细菌等可生活于此</text>
      <path d="M228 96 q10 -12 22 0 q12 -12 24 0" class="bird" />
      <path d="M264 122 q10 -10 20 0 q10 -10 20 0" class="bird" />

      <!-- 水圈大部 -->
      <rect x="28" y="140" width="302" height="82" rx="8" :class="layer === 'water' ? 'water-band on' : 'water-band'" />
      <text x="40" y="160" class="title-txt" font-size="11">水圈的大部</text>
      <text x="40" y="176" class="muted" font-size="9">海洋、江河湖泊，多数生物在水面下 150 m 内</text>
      <path d="M218 202 q14 -10 26 0 q14 -10 26 0 q14 -10 26 0" class="wave" />
      <circle cx="252" cy="190" r="4" class="fish" />
      <path d="M248 190 l-8 -4 l0 8 Z" class="fish" />
      <circle cx="298" cy="198" r="3" class="fish" />
      <text x="318" y="214" text-anchor="end" class="muted" font-size="8.5">海沟深处也有生命</text>

      <!-- 岩石圈表面 -->
      <rect x="28" y="230" width="302" height="58" rx="8" :class="layer === 'rock' ? 'rock-band on' : 'rock-band'" />
      <text x="40" y="250" class="title-txt" font-size="11">岩石圈的表面</text>
      <text x="40" y="266" class="muted" font-size="9">一切陆生生物的「立足点」，人类主要活动范围</text>
      <path d="M40 278 Q90 268 140 276 T240 276 T318 274" class="ground" />
      <path d="M260 276 l0 -18 M260 258 q-12 -12 -18 -4 q10 -2 18 4 M260 258 q12 -12 18 -4 q-10 -2 -18 4" class="tree" />

      <!-- 水循环动点 -->
      <g v-if="playing">
        <circle v-for="(v, i) in vapors" :key="'v' + i" :cx="v.x" :cy="vaporY(v.offset)" r="3" class="vapor" />
        <circle v-for="(d, i) in drops" :key="'d' + i" :cx="d.x" :cy="dropY(d.offset)" r="2.6" class="drop" />
      </g>
      <line x1="72" y1="214" x2="72" y2="144" class="cycle-line" marker-end="url(#jb3-bio-arrow)" />
      <line x1="186" y1="144" x2="186" y2="214" class="cycle-line" marker-end="url(#jb3-bio-arrow)" />
      <text x="80" y="132" class="muted" font-size="8.5">蒸发</text>
      <text x="194" y="132" class="muted" font-size="8.5">降水</text>

      <!-- 右：多样生态系统 -->
      <rect x="356" y="14" width="290" height="286" rx="12" class="panel" />
      <text x="370" y="36" class="accent" font-size="13">多样的生态系统</text>
      <text x="370" y="54" class="muted" font-size="9.5">点击类型查看环境、代表生物与生态作用</text>

      <rect x="370" y="68" width="262" height="68" rx="10" class="chip" />
      <text x="384" y="90" class="title-txt" font-size="13">{{ activeEco.label }}生态系统</text>
      <text x="618" y="90" text-anchor="end" class="accent" font-size="10">{{ activeEco.tag }}</text>
      <text x="384" y="112" class="txt" font-size="10">环境：{{ activeEco.env }}</text>
      <text x="384" y="128" class="txt" font-size="10">代表生物：{{ activeEco.life }}</text>

      <rect x="370" y="146" width="262" height="60" rx="10" class="chip" />
      <text x="384" y="166" class="title-txt" font-size="10.5">主要作用</text>
      <text x="384" y="186" class="txt" font-size="10">{{ activeEco.role }}</text>

      <rect x="370" y="216" width="262" height="68" rx="10" class="chip" />
      <text x="384" y="236" class="title-txt" font-size="10.5">彼此联系，构成统一整体</text>
      <text x="384" y="254" class="txt" font-size="9.5">河流把森林、草原与海洋连成一体；</text>
      <text x="384" y="272" class="muted" font-size="9.5">大气环流与生物迁移使各生态系统相互影响。</text>

      <!-- 底部结论 -->
      <rect x="14" y="310" width="632" height="98" rx="12" class="panel" />
      <text x="28" y="332" class="accent" font-size="11.5">圈层判读</text>
      <text x="112" y="332" class="txt" font-size="10.5">{{ activeLayer.range }}</text>
      <text x="28" y="354" class="txt" font-size="10.5">
        生物圈包括大气圈的底部、水圈的大部和岩石圈的表面，是地球上最大的生态系统，也是所有生物共同的家园。
      </text>
      <text x="28" y="376" class="muted" font-size="9.5">
        「生物圈Ⅱ号」实验失败说明：人类目前尚不能建造长期适合人类生存的人工生态系统，必须保护生物圈。
      </text>
      <rect x="28" y="386" width="596" height="8" rx="4" class="progress-track" />
      <rect x="28" y="386" :width="596 * progressPct / 100" height="8" rx="4" class="progress-fill" />
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放水循环' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ activeLayer.label }} · {{ activeEco.label }}生态系统</span>
    </div>

    <div class="row">
      <b>要点：</b>
      <span>生物圈是最大的生态系统；其中森林被称为「地球之肺」，湿地被称为「地球之肾」，各类生态系统相互关联。</span>
    </div>
    <div class="note">提示：岩石圈「表面」是陆生生物的立足点，并不是整个岩石圈；水圈是「大部」而非全部。</div>
  </div>
</template>

<style scoped>
.svg-bg { fill: var(--jb3-bg); }
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.4; }
.chip { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1; }
.layer { fill: var(--jb3-panel); stroke: var(--jb3-border); stroke-width: 1.2; }
.layer.on { fill: var(--jb3-on); stroke: var(--jb3-accent-strong); stroke-width: 2; }
.water-band { fill: var(--jb3-water); opacity: 0.18; stroke: var(--jb3-border); stroke-width: 1.2; }
.water-band.on { opacity: 0.42; stroke: var(--jb3-accent-strong); stroke-width: 2; }
.rock-band { fill: var(--jb3-soil); opacity: 0.24; stroke: var(--jb3-border); stroke-width: 1.2; }
.rock-band.on { opacity: 0.48; stroke: var(--jb3-accent-strong); stroke-width: 2; }
.bird { fill: none; stroke: var(--jb3-accent); stroke-width: 1.6; }
.wave { fill: none; stroke: var(--jb3-cyan); stroke-width: 1.8; }
.fish { fill: var(--jb3-cyan); stroke: var(--jb3-accent-strong); stroke-width: 1; }
.ground { fill: none; stroke: var(--jb3-soil); stroke-width: 3; }
.tree { fill: none; stroke: var(--jb3-green); stroke-width: 2; }
.vapor { fill: var(--jb3-cyan); }
.drop { fill: var(--jb3-blue); }
.cycle-line { stroke: var(--jb3-accent); stroke-width: 1.4; }
.arrow-head { fill: var(--jb3-accent); }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-amber); }
.title-txt { fill: var(--jb3-title); }
.progress-track { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.progress-fill { fill: var(--jb3-accent-strong); }
.controls { margin-top: 8px; }
</style>
