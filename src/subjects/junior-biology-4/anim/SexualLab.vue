<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Mode = 'flower' | 'insect' | 'amphibian' | 'bird'
type Metamorphosis = 'complete' | 'incomplete'

const modes: { key: Mode; label: string }[] = [
  { key: 'flower', label: '开花与结果' },
  { key: 'insect', label: '昆虫发育' },
  { key: 'amphibian', label: '两栖生殖' },
  { key: 'bird', label: '鸟的生殖' }
]

const mode = ref<Mode>('flower')
const metamorphosis = ref<Metamorphosis>('complete')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 6400
let raf = 0
let last = 0

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
function wrap(text: string, max = 14): string[] {
  const out: string[] = []
  for (let i = 0; i < text.length; i += max) out.push(text.slice(i, i + max))
  return out.slice(0, 5)
}

const stageIdx = computed(() => Math.min(3, Math.floor(progress.value * 4)))
const stages = computed(() => {
  if (mode.value === 'flower') return ['开花传粉', '受精', '子房发育', '果实种子形成']
  if (mode.value === 'insect') {
    return metamorphosis.value === 'complete'
      ? ['受精卵', '幼虫', '蛹', '成虫']
      : ['受精卵', '若虫', '成虫', '成虫产卵']
  }
  if (mode.value === 'amphibian') return ['水中受精', '蝌蚪（鳃）', '长出四肢', '成蛙（肺+皮肤）']
  return ['体内受精', '形成卵细胞', '胚盘发育', '雏鸟出壳']
})

const info = computed(() => {
  if (mode.value === 'flower') {
    return {
      heading: '花的主要结构是雄蕊与雌蕊',
      bullets: ['花粉落到柱头上完成传粉', '精子与卵细胞结合成受精卵', '子房发育成果实'],
      callout: '胚珠发育成种子，受精卵发育成胚；经过两性生殖细胞结合，属于有性生殖。'
    }
  }
  if (mode.value === 'insect') {
    return metamorphosis.value === 'complete'
      ? {
          heading: '完全变态发育：卵 → 幼虫 → 蛹 → 成虫',
          bullets: ['如家蚕、蜜蜂、菜粉蝶', '幼虫与成虫差异很大', '蛹期完成身体重构'],
          callout: '完全变态有蛹期，幼虫与成虫在形态结构和生活习性上明显不同。'
        }
      : {
          heading: '不完全变态：卵 → 若虫 → 成虫',
          bullets: ['如蝗虫、蟋蟀、螳螂', '没有蛹期', '若虫与成虫相似、翅未成熟'],
          callout: '不完全变态不经过蛹期，若虫经过蜕皮逐渐长成成虫。'
        }
  }
  if (mode.value === 'amphibian') {
    return {
      heading: '两栖动物：水中受精、变态发育',
      bullets: ['精子和卵细胞在水中结合', '幼体蝌蚪用鳃呼吸', '成体用肺呼吸、皮肤辅助'],
      callout: '由蝌蚪发育成蛙，形态和呼吸器官发生显著变化，属于变态发育。'
    }
  }
  return {
    heading: '鸟类：体内受精、卵生',
    bullets: ['胚盘是胚胎发育的部位', '卵黄和卵白提供营养', '气室提供氧气'],
    callout: '卵细胞在体内受精后产出，亲鸟孵卵、育雏能明显提高后代成活率。'
  }
})
const bulletLines = computed(() => info.value.bullets.map((b) => wrap(b, 15)))
const calloutLines = computed(() => wrap(info.value.callout, 14))

/* 花朵：传粉与果实形成 */
const pollenT = computed(() => clamp01(progress.value / 0.35))
const pollenX = computed(() => lerp(194, 152, pollenT.value))
const pollenY = computed(() => lerp(132, 116, pollenT.value) - 16 * Math.sin(Math.PI * pollenT.value))
const fruitT = computed(() => clamp01((progress.value - 0.35) / 0.55))
const fruitRx = computed(() => 24 + 24 * fruitT.value)
const fruitRy = computed(() => 20 + 22 * fruitT.value)

/* 两栖：沿路径移动并变态 */
const amphibianWaypoints: [number, number][] = [[92, 246], [174, 258], [252, 232], [352, 186]]
const amphibianPos = computed<[number, number]>(() => {
  const u = progress.value * 3
  const i = Math.min(2, Math.floor(u))
  const t = u - i
  return [
    lerp(amphibianWaypoints[i][0], amphibianWaypoints[i + 1][0], t),
    lerp(amphibianWaypoints[i][1], amphibianWaypoints[i + 1][1], t)
  ]
})
const tadpoleTail = computed(() => 1 - clamp01((progress.value - 0.52) / 0.25))
const frogLegs = computed(() => clamp01((progress.value - 0.45) / 0.4))

/* 鸟卵：胚盘发育 */
const embryoR = computed(() => 3 + 24 * clamp01((progress.value - 0.35) / 0.55))
const birdPulse = computed(() => 1 + 0.06 * Math.sin(progress.value * Math.PI * 12))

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (progress.value >= 1) progress.value -= 1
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
function jump(i: number) {
  progress.value = i / 4 + 0.03
}
function setMode(m: Mode) {
  mode.value = m
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  mode.value = 'flower'
  metamorphosis.value = 'complete'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb4-player">
    <div class="head">
      <span class="title">有性生殖：开花结果、昆虫、两栖与鸟的生殖</span>
      <span class="sub">切换类群或变态类型，播放受精与发育过程</span>
    </div>

    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="setMode(m.key)">
        {{ m.label }}
      </button>
      <template v-if="mode === 'insect'">
        <button type="button" :class="{ on: metamorphosis === 'complete' }" @click="metamorphosis = 'complete'; progress = 0">
          完全变态
        </button>
        <button type="button" :class="{ on: metamorphosis === 'incomplete' }" @click="metamorphosis = 'incomplete'; progress = 0">
          不完全变态
        </button>
      </template>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="开花传粉结果、昆虫变态发育、两栖动物与鸟卵发育交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="jb4-sexual-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 主图 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="title-txt" font-size="12">{{ info.heading }}</text>
      <text x="430" y="36" text-anchor="end" class="accent" font-size="10">{{ stages[stageIdx] }}</text>
      <line x1="28" y1="46" x2="430" y2="46" class="divider" />

      <!-- 开花与结果 -->
      <g v-if="mode === 'flower'">
        <!-- 花瓣 -->
        <ellipse cx="152" cy="112" rx="16" ry="32" class="petal" />
        <ellipse cx="192" cy="138" rx="16" ry="30" transform="rotate(60 192 138)" class="petal" />
        <ellipse cx="190" cy="184" rx="16" ry="30" transform="rotate(120 190 184)" class="petal" />
        <ellipse cx="114" cy="184" rx="16" ry="30" transform="rotate(60 114 184)" class="petal" />
        <ellipse cx="112" cy="138" rx="16" ry="30" transform="rotate(120 112 138)" class="petal" />
        <!-- 雌蕊 -->
        <path d="M152 118 L152 206" class="pistil" />
        <ellipse cx="152" cy="116" rx="12" ry="6" class="stigma" />
        <text x="152" y="102" text-anchor="middle" class="txt" font-size="9">柱头</text>
        <!-- 雄蕊 -->
        <path d="M194 176 L194 134" class="stamen" />
        <ellipse cx="194" cy="132" rx="8" ry="5" class="anther" />
        <path d="M108 176 L108 134" class="stamen" />
        <ellipse cx="108" cy="132" rx="8" ry="5" class="anther" />
        <text x="204" y="124" class="amber-txt" font-size="9">花药（花粉）</text>
        <!-- 花粉运动 -->
        <g v-if="progress < 0.38">
          <circle :cx="pollenX" :cy="pollenY" r="4.5" class="pollen" />
          <circle :cx="pollenX - 9" :cy="pollenY + 8" r="3.5" class="pollen" />
          <text x="236" y="148" class="accent" font-size="9.5">传粉 → 受精</text>
          <line x1="202" y1="144" x2="232" y2="146" class="leader" />
        </g>
        <!-- 子房与果实 -->
        <ellipse cx="152" cy="224" :rx="fruitRx" :ry="fruitRy" class="ovary" />
        <g :opacity="fruitT">
          <ellipse cx="152" cy="224" :rx="fruitRx - 4" :ry="fruitRy - 4" class="fruit" />
        </g>
        <circle :cx="140" :cy="222" :r="3 + 4 * fruitT" class="seed" />
        <circle :cx="154" :cy="230" :r="3 + 4 * fruitT" class="seed" />
        <circle :cx="164" :cy="216" :r="3 + 4 * fruitT" class="seed" />
        <text x="76" y="290" class="muted" font-size="9">子房 → 果实；胚珠 → 种子</text>
        <line x1="128" y1="250" x2="120" y2="280" class="leader" />
        <!-- 发育对应表 -->
        <rect x="262" y="86" width="164" height="202" rx="10" class="callout" />
        <text x="274" y="108" class="accent" font-size="10.5">发育对应关系</text>
        <text x="274" y="136" class="txt" font-size="9.8">子房 → 果实</text>
        <text x="274" y="164" class="txt" font-size="9.8">胚珠 → 种子</text>
        <text x="274" y="192" class="txt" font-size="9.8">受精卵 → 胚</text>
        <text x="274" y="220" class="title-txt" font-size="9.8">子房壁 → 果皮</text>
        <text x="274" y="254" class="green-txt" font-size="9.5">两性生殖细胞结合</text>
        <text x="274" y="272" class="green-txt" font-size="9.5">→ 有性生殖</text>
      </g>

      <!-- 昆虫发育 -->
      <g v-else-if="mode === 'insect'">
        <!-- 完全变态四阶段 -->
        <g v-if="metamorphosis === 'complete'">
          <g v-for="(s, i) in stages" :key="s" @click="jump(i)" class="clickable">
            <rect :x="28 + i * 103" y="92" width="93" height="148" rx="10" class="stage-card" :class="{ on: stageIdx === i }" />
            <text :x="74 + i * 103" y="112" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'title-txt'" font-size="10">
              {{ s }}
            </text>
            <!-- 卵 -->
            <g v-if="i === 0">
              <ellipse :cx="74 + i * 103" cy="174" rx="10" ry="15" class="egg" />
              <ellipse :cx="74 + i * 103" cy="198" rx="9" ry="13" class="egg" />
            </g>
            <!-- 幼虫 -->
            <g v-else-if="i === 1">
              <circle v-for="k in 5" :key="k" :cx="136 + k * 10" :cy="178 - (k % 2) * 4" r="8" class="larva" />
              <circle cx="184" cy="176" r="9" class="larva-head" />
            </g>
            <!-- 蛹 -->
            <g v-else-if="i === 2">
              <ellipse :cx="74 + i * 103" cy="176" rx="24" ry="34" class="cocoon" />
              <ellipse :cx="74 + i * 103" cy="176" rx="12" ry="24" class="pupa" />
            </g>
            <!-- 成虫 -->
            <g v-else>
              <ellipse cx="380" cy="176" rx="6" ry="22" class="moth-body" />
              <path d="M380 160 Q344 130 342 168 Q356 184 380 176 Z" class="moth-wing" />
              <path d="M380 160 Q416 130 418 168 Q404 184 380 176 Z" class="moth-wing" />
              <path d="M380 186 Q352 190 350 212 Q368 208 380 190 Z" class="moth-wing" />
              <path d="M380 186 Q408 190 410 212 Q392 208 380 190 Z" class="moth-wing" />
            </g>
            <path
              v-if="i < 3"
              :d="`M${123 + i * 103} 166 L${129 + i * 103} 166`"
              class="chain-arrow"
              marker-end="url(#jb4-sexual-arrow)"
            />
          </g>
          <text x="28" y="266" class="txt" font-size="10">例：家蚕、蜜蜂、菜粉蝶、蚊、蝇</text>
          <text x="28" y="288" class="green-txt" font-size="10">有蛹期；幼虫与成虫形态、习性差异显著</text>
        </g>
        <!-- 不完全变态三阶段 -->
        <g v-else>
          <g v-for="(s, i) in stages.slice(0, 3)" :key="s" @click="jump(i)" class="clickable">
            <rect :x="28 + i * 140" y="92" width="126" height="148" rx="10" class="stage-card" :class="{ on: stageIdx === i }" />
            <text :x="91 + i * 140" y="112" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'title-txt'" font-size="10">
              {{ s }}
            </text>
            <g v-if="i === 0">
              <ellipse :cx="91" cy="174" rx="10" ry="15" class="egg" />
              <ellipse :cx="112" cy="196" rx="9" ry="13" class="egg" />
            </g>
            <g v-else-if="i === 1">
              <ellipse cx="231" cy="176" rx="22" ry="10" class="hopper" />
              <circle cx="254" cy="174" r="7" class="hopper" />
              <path d="M220 180 Q206 196 196 202 M244 180 Q256 198 268 202" class="leg" />
            </g>
            <g v-else>
              <ellipse cx="371" cy="174" rx="30" ry="12" class="hopper" />
              <path d="M356 168 Q380 138 404 168 Z" class="wing" />
              <circle cx="400" cy="172" r="9" class="hopper" />
              <path d="M356 182 Q334 206 318 210 M388 182 Q410 206 424 210" class="leg" />
            </g>
            <path
              v-if="i < 2"
              :d="`M${156 + i * 140} 166 L${164 + i * 140} 166`"
              class="chain-arrow"
              marker-end="url(#jb4-sexual-arrow)"
            />
          </g>
          <text x="28" y="266" class="txt" font-size="10">例：蝗虫、蟋蟀、螳螂、蝉</text>
          <text x="28" y="288" class="amber-txt" font-size="10">无蛹期；若虫经蜕皮逐渐发育为成虫</text>
        </g>
      </g>

      <!-- 两栖动物 -->
      <g v-else-if="mode === 'amphibian'">
        <path d="M14 200 L286 200 L330 226 L444 226 L444 304 L14 304 Z" class="land" />
        <rect x="14" y="200" width="280" height="104" class="water" />
        <line x1="14" y1="200" x2="286" y2="200" class="water-line" />
        <text x="28" y="224" class="cyan-txt" font-size="9.5">水中：体外受精、幼体发育</text>
        <text x="330" y="246" class="soil-txt" font-size="9.5">陆地：成体生活</text>
        <!-- 受精卵团 -->
        <g v-if="stageIdx === 0">
          <circle v-for="(p, k) in [[80, 258], [96, 266], [110, 254], [94, 246], [122, 268]]" :key="k" :cx="p[0]" :cy="p[1]" r="7" class="egg" />
          <text x="140" y="264" class="txt" font-size="9.5">精子和卵细胞在水中结合</text>
        </g>
        <!-- 变态中的个体 -->
        <g :transform="`translate(${amphibianPos[0]} ${amphibianPos[1]})`">
          <ellipse cx="0" cy="0" :rx="12 + 8 * frogLegs" :ry="8 + 3 * frogLegs" class="frog-body" />
          <circle :cx="13 + 4 * frogLegs" :cy="-5 - 3 * frogLegs" :r="5 + 3 * frogLegs" class="frog-body" />
          <path v-if="tadpoleTail > 0.02" :d="`M-12 0 Q-36 ${-6 * tadpoleTail} -44 ${4 * tadpoleTail} Q-30 8 -12 4 Z`" class="tail" :opacity="tadpoleTail" />
          <g :opacity="frogLegs">
            <path d="M-8 6 Q-20 22 -30 24 M8 6 Q16 24 26 24" class="leg" />
            <path d="M4 -4 Q12 -20 22 -18" class="leg" :opacity="frogLegs * 0.8" />
          </g>
        </g>
        <!-- 呼吸方式说明 -->
        <g v-if="stageIdx <= 1">
          <text x="28" y="290" class="cyan-txt" font-size="10">幼体蝌蚪：用鳃呼吸，尾游泳</text>
        </g>
        <g v-else>
          <text x="28" y="290" class="green-txt" font-size="10">成体：用肺呼吸，皮肤辅助呼吸</text>
        </g>
        <text x="340" y="288" class="title-txt" font-size="10">变态发育</text>
      </g>

      <!-- 鸟的生殖 -->
      <g v-else>
        <ellipse cx="196" cy="188" rx="76" ry="104" class="eggshell" />
        <ellipse cx="196" cy="188" rx="70" ry="98" class="albumen" />
        <circle cx="196" cy="210" r="44" class="yolk" />
        <path d="M154 118 Q196 96 238 118 Q196 132 154 118 Z" class="aircell" />
        <circle cx="196" cy="166" :r="embryoR * birdPulse" class="embryo" />
        <circle v-if="progress > 0.65" cx="196" cy="166" r="4" class="embryo-eye" />
        <text x="286" y="92" class="txt" font-size="9.5">卵壳（保护）</text>
        <line x1="264" y1="118" x2="282" y2="92" class="leader" />
        <text x="286" y="136" class="cyan-txt" font-size="9.5">气室（提供氧气）</text>
        <line x1="232" y1="118" x2="282" y2="134" class="leader" />
        <text x="286" y="180" :class="stageIdx >= 2 ? 'accent' : 'txt'" font-size="9.5">胚盘（胚胎发育部位）</text>
        <line x1="210" y1="166" x2="282" y2="178" class="leader" />
        <text x="286" y="222" class="amber-txt" font-size="9.5">卵黄（主要营养）</text>
        <line x1="240" y1="210" x2="282" y2="220" class="leader" />
        <text x="286" y="262" class="cyan-txt" font-size="9.5">卵白（营养与保护）</text>
        <line x1="258" y1="256" x2="282" y2="260" class="leader" />
        <text x="28" y="296" class="green-txt" font-size="10">体内受精、卵生；孵卵和育雏提高后代成活率</text>
      </g>

      <!-- 右侧要点 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel2" />
      <text x="470" y="36" class="accent" font-size="12">结构与要点</text>
      <g v-for="(lines, i) in bulletLines" :key="i">
        <text v-for="(line, j) in lines" :key="j" x="470" :y="58 + i * 38 + j * 15" class="txt" font-size="9.5">
          {{ j === 0 ? '· ' : '' }}{{ line }}
        </text>
      </g>
      <rect x="466" y="182" width="170" height="118" rx="9" class="callout" />
      <text x="476" y="202" class="title-txt" font-size="10.5">{{ stages[stageIdx] }}</text>
      <text v-for="(line, i) in calloutLines" :key="i" x="476" :y="222 + i * 16" class="txt" font-size="9.5">
        {{ line }}
      </text>

      <!-- 底部阶段导航 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">发育阶段（点击定位）</text>
      <g v-for="(s, i) in stages" :key="s" class="clickable" @click="jump(i)">
        <rect :x="28 + i * 154" y="358" width="144" height="36" rx="8" class="chip" :class="{ on: stageIdx === i }" />
        <text :x="100 + i * 154" y="381" text-anchor="middle" :class="stageIdx === i ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ s }}
        </text>
        <path
          v-if="i < 3"
          :d="`M${174 + i * 154} 376 L${179 + i * 154} 376`"
          class="chain-arrow"
          marker-end="url(#jb4-sexual-arrow)"
        />
      </g>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">
        {{ modes.find((m) => m.key === mode)!.label }} · {{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×
      </span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>{{ info.callout }}</span>
    </div>
    <div class="note">
      有性生殖经过精子与卵细胞结合成受精卵，再由受精卵发育为新个体，后代具有双亲的遗传特性，变异类型更丰富。
    </div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.panel2 { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.divider { stroke: var(--jb4-border); stroke-width: 1; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.green-txt { fill: var(--jb4-green); }
.amber-txt { fill: var(--jb4-amber); }
.cyan-txt { fill: var(--jb4-cyan); }
.soil-txt { fill: var(--jb4-soil); }
.petal { fill: var(--jb4-organ); fill-opacity: 0.65; stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.pistil { stroke: var(--jb4-green-deep); stroke-width: 3; stroke-linecap: round; }
.stigma { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1; }
.stamen { stroke: var(--jb4-amber); stroke-width: 2; }
.anther { fill: var(--jb4-amber); }
.pollen { fill: var(--jb4-amber); stroke: var(--jb4-white); stroke-width: 1; }
.ovary { fill: var(--jb4-organ-2); fill-opacity: 0.55; stroke: var(--jb4-organ-stroke); stroke-width: 2; }
.fruit { fill: var(--jb4-green); fill-opacity: 0.6; stroke: var(--jb4-green-deep); stroke-width: 1.6; }
.seed { fill: var(--jb4-amber); stroke: var(--jb4-soil); stroke-width: 1; }
.stage-card { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1.2; }
.stage-card.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 2; }
.egg { fill: var(--jb4-white); stroke: var(--jb4-organ-stroke); stroke-width: 1.4; }
.larva { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1; }
.larva-head { fill: var(--jb4-green-deep); }
.cocoon { fill: var(--jb4-amber); fill-opacity: 0.45; stroke: var(--jb4-amber); stroke-width: 1.6; }
.pupa { fill: var(--jb4-organ); stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.moth-body { fill: var(--jb4-organ-stroke); }
.moth-wing { fill: var(--jb4-amber); fill-opacity: 0.65; stroke: var(--jb4-soil); stroke-width: 1; }
.hopper { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.2; }
.wing { fill: var(--jb4-cyan); fill-opacity: 0.55; stroke: var(--jb4-cyan); stroke-width: 1; }
.leg { fill: none; stroke: var(--jb4-green-deep); stroke-width: 2; stroke-linecap: round; }
.land { fill: var(--jb4-soil); fill-opacity: 0.35; stroke: var(--jb4-soil); stroke-width: 1.5; }
.water { fill: var(--jb4-water); fill-opacity: 0.18; }
.water-line { stroke: var(--jb4-water); stroke-width: 2; stroke-dasharray: 6 4; }
.frog-body { fill: var(--jb4-green); stroke: var(--jb4-green-deep); stroke-width: 1.4; }
.tail { fill: var(--jb4-green); fill-opacity: 0.7; stroke: var(--jb4-green-deep); stroke-width: 1; }
.eggshell { fill: var(--jb4-amber); fill-opacity: 0.16; stroke: var(--jb4-amber); stroke-width: 2.4; }
.albumen { fill: var(--jb4-cyan); fill-opacity: 0.18; }
.yolk { fill: var(--jb4-amber); fill-opacity: 0.65; stroke: var(--jb4-soil); stroke-width: 1.4; }
.aircell { fill: var(--jb4-cyan); fill-opacity: 0.45; stroke: var(--jb4-cyan); stroke-width: 1; }
.embryo { fill: var(--jb4-rose); stroke: var(--jb4-rose-deep); stroke-width: 1.4; }
.embryo-eye { fill: var(--jb4-white); }
.leader { stroke: var(--jb4-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.chip { fill: var(--jb4-panel); stroke: var(--jb4-border); stroke-width: 1; }
.chip.on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.chain-arrow { stroke: var(--jb4-muted); stroke-width: 1.4; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
