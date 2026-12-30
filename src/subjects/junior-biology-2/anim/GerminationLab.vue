<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type CondKey = 'water' | 'temp' | 'air'

const conditions: { key: CondKey; label: string; tip: string }[] = [
  { key: 'water', label: '一定的水分', tip: '干燥的种子不能萌发' },
  { key: 'temp', label: '适宜的温度', tip: '低温抑制种子的萌发' },
  { key: 'air', label: '充足的空气', tip: '种子淹没在水中会缺氧' }
]
const stages = [
  { name: '吸胀', hint: '种子吸水膨胀，种皮变软', tip: '种子先吸收水分，种子内的营养物质开始转运，为胚的发育提供养料。' },
  { name: '胚根突破种皮', hint: '胚根最先发育成根', tip: '胚根最先突破种皮，发育成根；这是判断种子萌发的关键标志。' },
  { name: '胚轴伸长', hint: '胚芽发育成茎和叶', tip: '胚轴伸长，连接根和茎；胚芽逐渐发育成茎和叶，子叶（或胚乳）提供营养。' },
  { name: '形成幼苗', hint: '长出根、茎、叶', tip: '胚根发育成根、胚芽发育成茎和叶、胚轴连接根和茎，一株幼苗形成。' }
]

const conds = ref<Record<CondKey, boolean>>({ water: true, temp: true, air: true })
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const STEP_MS = 1900
const total = stages.length
let raf = 0
let last = 0

const ready = computed(() => conds.value.water && conds.value.temp && conds.value.air)
const step = computed(() => Math.floor(progress.value) % total)
const progressPct = computed(() => (progress.value / total) * 100)
const missing = computed(() => conditions.filter((c) => !conds.value[c.key]))
const current = computed(() => stages[step.value])
const radicle = computed(() => (ready.value ? clamp((progress.value - 0.72) / 0.9, 0, 1) : 0))
const shoot = computed(() => (ready.value ? clamp((progress.value - 1.65) / 1.2, 0, 1) : 0))
const waterY = computed(() => (!conds.value.water ? 246 : conds.value.air ? 202 : 142))

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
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
function toggleCond(key: CondKey) {
  conds.value[key] = !conds.value[key]
}
function jump(i: number) {
  progress.value = i
}
function reset() {
  playing.value = false
  stopRaf()
  progress.value = 0
  conds.value = { water: true, temp: true, air: true }
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">种子的萌发：条件与过程</span>
      <span class="sub">开关外界条件看能否萌发，播放胚根先突破种皮到幼苗的全过程</span>
    </div>

    <div class="picks">
      <button
        v-for="c in conditions"
        :key="c.key"
        type="button"
        :class="{ on: conds[c.key] }"
        @click="toggleCond(c.key)"
      >
        {{ conds[c.key] ? '✓ ' : '✗ ' }}{{ c.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="(s, i) in stages" :key="s.name" type="button" :class="{ on: ready && step === i }" @click="jump(i)">
        {{ i + 1 }}. {{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="种子萌发的外界条件对照装置与胚根、胚芽发育过程示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="ger-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-accent)" />
        </marker>
      </defs>

      <!-- 左：条件装置 -->
      <rect x="14" y="14" width="278" height="290" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">萌发条件实验装置</text>
      <text x="28" y="54" class="muted" font-size="9.5">同时满足三项外界条件，种子才能萌发</text>

      <rect x="52" y="92" width="144" height="132" rx="8" class="glass" />
      <path :d="`M54 ${waterY} Q124 ${waterY - 5} 194 ${waterY} L194 222 L54 222 Z`" class="water" :opacity="conds.water ? 0.85 : 0" />
      <rect x="54" y="206" width="140" height="16" class="soil" />
      <ellipse cx="124" cy="202" rx="15" ry="10" class="seed" />
      <path d="M114 202 q10 -6 20 0" class="seed-line" />
      <g v-if="conds.air" :opacity="0.9">
        <circle cx="88" cy="188" r="3.5" class="bubble" />
        <circle cx="160" cy="180" r="2.8" class="bubble" />
        <circle cx="174" cy="164" r="2.2" class="bubble" />
      </g>
      <text x="124" y="247" text-anchor="middle" class="txt" font-size="9.5">
        {{ !conds.water ? '干燥：缺水' : !conds.air ? '水淹没：缺空气' : '适量水 + 充足空气' }}
      </text>

      <!-- 温度计 -->
      <rect x="226" y="96" width="16" height="86" rx="8" class="glass" />
      <circle cx="234" cy="190" r="12" :fill="conds.temp ? 'var(--jb2-amber)' : 'var(--jb2-blue)'" />
      <rect x="231" :y="conds.temp ? 118 : 162" width="6" :height="conds.temp ? 68 : 24" rx="3"
        :fill="conds.temp ? 'var(--jb2-amber)' : 'var(--jb2-blue)'" />
      <text x="234" y="216" text-anchor="middle" class="txt" font-size="9.5">
        {{ conds.temp ? '25℃ 适宜' : '4℃ 低温' }}
      </text>

      <g v-for="(c, i) in conditions" :key="c.key">
        <rect x="28" :y="262 + i * 13" width="6" height="6" rx="3"
          :fill="conds[c.key] ? 'var(--jb2-green)' : 'var(--jb2-rose)'" />
        <text x="40" :y="268 + i * 13" class="txt" font-size="9.5">
          {{ c.label }}：{{ conds[c.key] ? '满足' : c.tip }}
        </text>
      </g>

      <!-- 右：萌发过程 -->
      <rect x="304" y="14" width="342" height="290" rx="12" class="panel" />
      <text x="318" y="36" class="accent" font-size="13">萌发过程 · 胚根先突破种皮</text>
      <text x="632" y="36" text-anchor="end" class="title-txt" font-size="10.5">
        {{ ready ? current.name : '未萌发' }}
      </text>
      <line x1="318" y1="212" x2="632" y2="212" class="soil-line" />
      <rect x="318" y="212" width="314" height="58" class="soil-bg" />
      <text x="326" y="260" class="muted" font-size="9">土壤（胚根向下生长形成根）</text>

      <!-- 种子与胚 -->
      <g transform="translate(474 198)">
        <ellipse cx="0" cy="0" rx="34" ry="24" class="seed" />
        <path d="M-26 -6 Q0 -16 26 -6 Q20 14 0 16 Q-20 14 -26 -6 Z" class="cotyledon" />
        <text x="0" y="4" text-anchor="middle" class="ink" font-size="9.5">子叶</text>
        <!-- 胚根向下 -->
        <path
          :d="`M0 12 Q${-6 * radicle} ${12 + radicle * 44} ${-2 * radicle} ${12 + radicle * 82}`"
          class="radicle"
        />
        <path v-if="radicle > 0.6" :d="`M${-2 * radicle} ${12 + radicle * 60} q-12 8 -14 18`" class="root-hair" />
        <!-- 胚芽向上 -->
        <path
          :d="`M0 -12 Q${4 * shoot} ${-12 - shoot * 42} ${2 * shoot} ${-12 - shoot * 78}`"
          class="shoot"
          :opacity="shoot > 0.02 ? 1 : 0"
        />
        <path v-if="shoot > 0.35" :d="`M${2 * shoot} ${-12 - shoot * 58} q-24 -14 -28 -26 q22 -2 28 26`" class="leaf" />
        <path v-if="shoot > 0.55" :d="`M${2 * shoot} ${-12 - shoot * 66} q22 -14 28 -26 q-22 -2 -28 26`" class="leaf" />
      </g>

      <!-- 标注 -->
      <g v-if="ready">
        <line x1="440" y1="190" x2="368" y2="132" class="leader" />
        <text x="320" y="128" class="txt" font-size="9.5">胚芽 → 茎和叶</text>
        <line x1="506" y1="200" x2="574" y2="152" class="leader" />
        <text x="550" y="146" class="txt" font-size="9.5">子叶供营养</text>
        <line x1="478" y1="230" x2="392" y2="282" class="leader" />
        <text x="322" y="292" class="txt" font-size="9.5">胚根 → 根（最先突破）</text>
        <line x1="482" y1="182" x2="574" y2="276" class="leader" />
        <text x="550" y="290" class="txt" font-size="9.5">胚轴连接</text>
      </g>
      <g v-else>
        <rect x="344" y="98" width="262" height="56" rx="10" class="warn" />
        <text x="475" y="122" text-anchor="middle" class="rose" font-size="12">
          缺少：{{ missing.map((m) => m.label).join('、') }}
        </text>
        <text x="475" y="142" text-anchor="middle" class="txt" font-size="10">
          自身条件还需：完整且有生命力的胚、不休眠
        </text>
      </g>

      <!-- 底部时间轴 -->
      <rect x="14" y="314" width="632" height="94" rx="12" class="panel" />
      <g v-for="(s, i) in stages" :key="s.name" class="clickable" @click="jump(i)">
        <rect :x="24 + i * 155" y="324" width="148" height="42" rx="9" class="chip" :class="{ on: ready && step === i }" />
        <text :x="98 + i * 155" y="341" text-anchor="middle" :class="ready && step === i ? 'accent' : 'txt'" font-size="10.5">
          {{ i + 1 }}. {{ s.name }}
        </text>
        <text :x="98 + i * 155" y="357" text-anchor="middle" class="muted" font-size="8.8">{{ s.hint }}</text>
      </g>
      <text x="28" y="391" class="accent" font-size="10.5">
        {{ ready ? current.tip : '外界条件不具备时，种子处于休眠或停止萌发状态；菜豆营养来自子叶，玉米来自胚乳。' }}
      </text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放萌发过程' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">阶段 {{ step + 1 }} / {{ total }} · {{ ready ? current.name : '条件不足' }}</span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>
        {{ ready
          ? '三项外界条件同时具备，种子萌发；胚根最先突破种皮发育成根，胚芽发育成茎和叶，胚轴伸长连接根和茎。'
          : '缺少' + missing.map((m) => m.label).join('、') + '，种子不能萌发；对照实验每次只能改变一个条件。' }}
      </span>
    </div>
    <div class="note">自身条件：胚完整且有生命力、不在休眠期、有足够营养储备。可点击三个条件开关模拟对照实验，或用阶段按钮定位。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.rose { fill: var(--jb2-rose); }
.ink { fill: var(--jb2-ink); }
.glass { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.water { fill: var(--jb2-water); }
.soil { fill: var(--jb2-soil); }
.soil-bg { fill: var(--jb2-soil); opacity: 0.3; }
.soil-line { stroke: var(--jb2-soil); stroke-width: 2; }
.seed { fill: var(--jb2-amber-deep); stroke: var(--jb2-amber); stroke-width: 2; }
.seed-line { fill: none; stroke: var(--jb2-amber); stroke-width: 1.4; }
.bubble { fill: var(--jb2-cyan); }
.cotyledon { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); stroke-width: 1.2; }
.radicle { fill: none; stroke: var(--jb2-green); stroke-width: 4; stroke-linecap: round; }
.root-hair { fill: none; stroke: var(--jb2-green); stroke-width: 1.6; stroke-linecap: round; }
.shoot { fill: none; stroke: var(--jb2-green); stroke-width: 3.4; stroke-linecap: round; }
.leaf { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.4; }
.leader { stroke: var(--jb2-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.warn { fill: var(--jb2-rose-deep); stroke: var(--jb2-rose); stroke-width: 1.4; opacity: 0.85; }
.chip { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; }
.chip.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
