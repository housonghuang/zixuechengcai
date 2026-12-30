<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

const stages = [
  { name: '吸收原料', hint: '根吸水、叶吸收 CO₂', tip: '根从土壤中吸收水分，经导管运到叶；叶片从空气中吸收二氧化碳。' },
  { name: '光能驱动', hint: '光在叶绿体中驱动反应', tip: '光是光合作用不可缺少的条件，叶绿体是光合作用的场所，绿叶在光下制造有机物。' },
  { name: '合成与释放', hint: '制造有机物并放出 O₂', tip: '二氧化碳和水在叶绿体中合成有机物（储存能量），并释放氧气到大气中。' },
  { name: '碘液检验', hint: '见光部分变蓝', tip: '暗处理→部分遮光→光照→酒精隔水加热脱色→加碘液，见光部分变蓝，说明产生了淀粉。' }
]

const light = ref(true)
const variegated = ref(false)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const STEP_MS = 1900
const total = stages.length
let raf = 0
let last = 0

const step = computed(() => Math.floor(progress.value) % total)
const progressPct = computed(() => (progress.value / total) * 100)
const current = computed(() => stages[step.value])
const active = computed(() => light.value)
const starch = computed(() => active.value && progress.value >= 2.6)
const o2Flow = computed(() => (active.value ? Math.max(0, Math.min(1, (progress.value - 1.5) / 1.1)) : 0))
const waterFlow = computed(() => Math.max(0, Math.min(1, (progress.value + 0.3) / 1.3)))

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
  if (progress.value >= total) progress.value -= total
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
  progress.value = i
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
  light.value = true
  variegated.value = false
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">光合作用：原料、条件与产物</span>
      <span class="sub">切换光照与叶片类型，播放 CO₂ + 水在叶绿体中合成有机物并释放 O₂ 的过程</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: light }" @click="light = !light">{{ light ? '☀ 有光照' : '☾ 无光照（暗处理）' }}</button>
      <button type="button" :class="{ on: variegated }" @click="variegated = !variegated">
        {{ variegated ? '白斑叶（部分无叶绿体）' : '全绿叶' }}
      </button>
    </div>
    <div class="picks">
      <button v-for="(s, i) in stages" :key="s.name" type="button" :class="{ on: step === i }" @click="jump(i)">
        {{ i + 1 }}. {{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="光合作用原料、条件、场所与产物及绿叶在光下制造有机物实验示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="pho-arrow-g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-green)" />
        </marker>
        <marker id="pho-arrow-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-blue)" />
        </marker>
        <marker id="pho-arrow-a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-amber)" />
        </marker>
      </defs>

      <!-- 左：植株与原料产物 -->
      <rect x="14" y="14" width="316" height="290" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">原料进入 · 产物释放</text>
      <circle cx="64" cy="74" r="20" :fill="light ? 'var(--jb2-amber)' : 'var(--jb2-muted)'" :opacity="light ? 1 : 0.4" />
      <g v-if="light" class="sun-rays">
        <line x1="64" y1="44" x2="64" y2="34" />
        <line x1="94" y1="74" x2="104" y2="74" />
        <line x1="42" y1="52" x2="35" y2="45" />
        <line x1="86" y1="52" x2="93" y2="45" />
      </g>
      <text x="112" y="70" class="txt" font-size="10">{{ light ? '光能：光合作用的必要条件' : '无光：不能进行光合作用' }}</text>
      <text x="112" y="86" class="muted" font-size="9.5">场所：叶绿体（主要在叶片）</text>

      <!-- 植株 -->
      <rect x="28" y="248" width="288" height="38" class="soil-bg" />
      <line x1="28" y1="248" x2="316" y2="248" class="soil-line" />
      <path d="M170 248 Q166 198 170 140" class="stem" />
      <path d="M170 226 q-32 -8 -46 -26 q26 -4 46 26" class="leaf" />
      <path d="M170 210 q30 -10 44 -28 q-26 -4 -44 28" class="leaf" />
      <g v-if="!variegated">
        <ellipse cx="132" cy="164" rx="34" ry="18" class="leaf" />
        <ellipse cx="212" cy="156" rx="36" ry="19" class="leaf" />
      </g>
      <g v-else>
        <ellipse cx="132" cy="164" rx="34" ry="18" class="leaf" />
        <path d="M132 146 Q166 156 132 182 Q100 172 132 146 Z" class="pale-patch" />
        <ellipse cx="212" cy="156" rx="36" ry="19" class="leaf" />
        <path d="M212 138 Q246 148 212 174 Q180 164 212 138 Z" class="pale-patch" />
        <text x="172" y="112" text-anchor="middle" class="muted" font-size="9">白色部分无叶绿体，不能制造淀粉</text>
      </g>
      <!-- 根 -->
      <path d="M170 248 q-22 14 -34 30 M170 248 q4 16 2 34 M170 248 q24 12 36 28" class="root" />

      <!-- CO₂ 进 -->
      <line x1="42" y1="160" x2="98" y2="162" class="co2-line" marker-end="url(#pho-arrow-a)" />
      <text x="40" y="150" class="co2-txt" font-size="10">CO₂ 进入</text>
      <!-- H₂O 向上 -->
      <line x1="122" y1="274" x2="162" y2="236" class="water-line" :opacity="waterFlow"
        marker-end="url(#pho-arrow-b)" />
      <text x="44" y="284" class="water-txt" font-size="10">H₂O 由根吸收↑</text>
      <!-- O₂ 放出 -->
      <line x1="246" y1="150" x2="300" y2="132" class="o2-line" :opacity="Math.max(0.15, o2Flow)"
        marker-end="url(#pho-arrow-b)" />
      <text x="252" y="122" class="o2-txt" font-size="10">O₂ 释放</text>
      <text x="172" y="274" text-anchor="middle" class="muted" font-size="9.5">
        {{ active ? '光合作用正在进行' : '无光，原料不能合成有机物' }}
      </text>

      <!-- 右上：叶绿体与反应式 -->
      <rect x="342" y="14" width="304" height="140" rx="12" class="panel" />
      <text x="356" y="36" class="accent" font-size="13">叶绿体中的反应</text>
      <ellipse cx="396" cy="96" rx="40" ry="28" class="chloroplast" />
      <g v-for="i in 3" :key="i">
        <rect :x="374 + i * 13" y="82" width="9" height="26" rx="4" class="grana" />
      </g>
      <text x="396" y="138" text-anchor="middle" class="muted" font-size="9">叶绿体</text>
      <text x="450" y="70" class="txt" font-size="11">二氧化碳 + 水</text>
      <line x1="450" y1="84" x2="626" y2="84" class="line" marker-end="url(#pho-arrow-g)" :opacity="active ? 1 : 0.3" />
      <text x="538" y="79" text-anchor="middle" :class="active ? 'accent' : 'muted'" font-size="9.5">
        {{ active ? '光能 / 叶绿体' : '缺少光照' }}
      </text>
      <text x="450" y="104" class="txt" font-size="11">有机物（储存能量）+ 氧气</text>
      <text x="450" y="130" class="muted" font-size="9.5">有机物主要以淀粉形式检验</text>

      <!-- 右下：绿叶在光下制造有机物实验 -->
      <rect x="342" y="164" width="304" height="140" rx="12" class="panel" />
      <text x="356" y="186" class="accent" font-size="13">实验：绿叶在光下制造有机物</text>
      <text x="356" y="204" class="muted" font-size="9.5">先暗处理 → 部分遮光 → 光照 → 酒精隔水脱色 → 加碘液</text>
      <path d="M376 274 Q432 218 518 236 Q556 250 612 234 Q604 288 522 290 Q438 294 376 274 Z" class="test-leaf" />
      <rect x="386" y="234" width="52" height="44" rx="6" class="foil" />
      <text x="412" y="258" text-anchor="middle" class="txt" font-size="9">遮光</text>
      <text x="534" y="264" text-anchor="middle" class="ink" font-size="10.5">
        {{ starch ? (variegated ? '见光绿处变蓝' : '见光部分变蓝') : '未见蓝色（无淀粉）' }}
      </text>
      <text x="356" y="294" class="accent" font-size="9.5">
        {{ starch ? '淀粉遇碘变蓝：见光部分制造了有机物' : '先暗处理耗尽原淀粉，再光照检验' }}
      </text>

      <!-- 底部阶段条 -->
      <rect x="14" y="314" width="632" height="94" rx="12" class="panel" />
      <g v-for="(s, i) in stages" :key="s.name" class="clickable" @click="jump(i)">
        <rect :x="24 + i * 155" y="324" width="148" height="42" rx="9" class="chip" :class="{ on: step === i }" />
        <text :x="98 + i * 155" y="341" text-anchor="middle" :class="step === i ? 'accent' : 'txt'" font-size="10.5">
          {{ i + 1 }}. {{ s.name }}
        </text>
        <text :x="98 + i * 155" y="357" text-anchor="middle" class="muted" font-size="8.8">{{ s.hint }}</text>
      </g>
      <text x="28" y="391" class="accent" font-size="10.5">{{ current.tip }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放原料→产物' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">阶段 {{ step + 1 }} / {{ total }} · {{ current.name }} · {{ active ? '有光' : '无光' }}</span>
    </div>

    <div class="row">
      <b>结论：</b>
      <span>
        光合作用以 CO₂ 和水为原料，在光下于叶绿体中制造有机物（储存能量）并释放 O₂。
        {{ active ? (variegated ? '白斑叶只有含叶绿体的绿色部分能制造淀粉。' : '见光部分加碘液变蓝，说明产生了淀粉。') : '无光时不能制造有机物，所以实验前需先暗处理消耗原有淀粉。' }}
      </span>
    </div>
    <div class="note">生产应用：合理密植、间作套种可提高光能利用率；温室适当延长光照或增加 CO₂ 浓度可提高产量。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.ink { fill: var(--jb2-ink); }
.co2-txt { fill: var(--jb2-co2); }
.water-txt { fill: var(--jb2-water); }
.o2-txt { fill: var(--jb2-oxygen); }
.soil-bg { fill: var(--jb2-soil); opacity: 0.32; }
.soil-line { stroke: var(--jb2-soil); stroke-width: 2; }
.stem { fill: none; stroke: var(--jb2-green); stroke-width: 4; stroke-linecap: round; }
.leaf { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.5; }
.pale-patch { fill: var(--jb2-white); stroke: var(--jb2-border); stroke-width: 1; }
.root { fill: none; stroke: var(--jb2-soil); stroke-width: 2; stroke-linecap: round; }
.sun-rays { stroke: var(--jb2-amber); stroke-width: 2; stroke-linecap: round; }
.co2-line { stroke: var(--jb2-co2); stroke-width: 2.4; }
.water-line { stroke: var(--jb2-water); stroke-width: 2.4; }
.o2-line { stroke: var(--jb2-oxygen); stroke-width: 2.4; }
.line { stroke: var(--jb2-green); stroke-width: 2; }
.chloroplast { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 2; }
.grana { fill: var(--jb2-green); }
.test-leaf { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.6; }
.foil { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.6; stroke-dasharray: 4 3; }
.chip { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; }
.chip.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
