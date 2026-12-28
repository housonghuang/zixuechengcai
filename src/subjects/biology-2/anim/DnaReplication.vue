<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Phase = 0 | 1 | 2
type Generation = 0 | 1 | 2

interface Band {
  key: string
  label: string
  sub: string
  y: number
  ratio: number
  color: string
}

interface GenerationInfo {
  id: Generation
  label: string
  summary: string
  ratio: string
  bands: Band[]
}

const phases = [
  {
    name: '解旋',
    desc: '解旋酶使 DNA 双链解开，碱基对间的氢键断裂，消耗 ATP；解开的两条母链都作为复制的模板。'
  },
  {
    name: '合成子链',
    desc: '以两条母链为模板，游离的 4 种脱氧核苷酸按碱基互补配对原则与模板链配对，在 DNA 聚合酶等催化下连接成子链。'
  },
  {
    name: '形成子代 DNA',
    desc: '每条子链与其模板母链盘绕成双螺旋，形成 2 个子代 DNA 分子；每个子代 DNA 都保留一条母链和一条新合成的子链。'
  }
]

const generations: GenerationInfo[] = [
  {
    id: 0,
    label: '亲代',
    summary: '1 个 DNA 分子，两条链都是 ^15N 标记的母链。',
    ratio: '重带 100%',
    bands: [{ key: 'heavy', label: '重带', sub: '^15N/^15N', y: 136, ratio: 1, color: '#f472b6' }]
  },
  {
    id: 1,
    label: '第 1 次复制',
    summary: '产生 2 个 DNA 分子，每个都是 ^15N/^14N 杂合链，全部为中带。',
    ratio: '中带 100%',
    bands: [{ key: 'mid', label: '中带', sub: '^15N/^14N', y: 96, ratio: 1, color: '#fbbf24' }]
  },
  {
    id: 2,
    label: '第 2 次复制',
    summary: '共 4 个 DNA 分子：2 个中带（^15N/^14N），2 个轻带（^14N/^14N）。',
    ratio: '中带 : 轻带 = 1 : 1',
    bands: [
      { key: 'light', label: '轻带', sub: '^14N/^14N', y: 55, ratio: 0.5, color: '#34d399' },
      { key: 'mid', label: '中带', sub: '^15N/^14N', y: 96, ratio: 0.5, color: '#fbbf24' }
    ]
  }
]

const phase = ref<Phase>(0)
const generation = ref<Generation>(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const PHASE_MS = 2000
let raf = 0
let last = 0
let acc = 0

const currentPhase = computed(() => phases[phase.value])
const currentGen = computed(() => generations[generation.value])

const closedTop = ['A', 'T', 'G', 'C', 'A', 'T']
const closedBottom = ['T', 'A', 'C', 'G', 'T', 'A']
const topTemplate = ['A', 'T', 'G', 'C', 'A', 'T']
const topNew = ['T', 'A', 'C', 'G', 'T', 'A']
const bottomTemplate = ['T', 'A', 'C', 'G', 'T', 'A']
const bottomNew = ['A', 'T', 'G', 'C', 'A', 'T']

function freeX(i: number) {
  return 86 + i * 32
}
function closedX(i: number) {
  return 62 + i * 26
}
function xBase(i: number) {
  return 104 + i * 56
}
function daughterX(i: number) {
  return 56 + i * 48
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
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= PHASE_MS) {
    acc -= PHASE_MS
    phase.value = ((phase.value + 1) % 3) as Phase
  }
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
function setPhase(i: number) {
  playing.value = false
  stopRaf()
  acc = 0
  phase.value = i as Phase
}
function prevPhase() {
  setPhase((phase.value + phases.length - 1) % phases.length)
}
function nextPhase() {
  setPhase((phase.value + 1) % phases.length)
}
function reset() {
  playing.value = false
  stopRaf()
  acc = 0
  phase.value = 0
  generation.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
  acc = 0
})
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">DNA 的半保留复制</span>
      <span class="sub">观察解旋、子链合成与两个子代 DNA 的形成，并切换复制次数查看密度梯度离心结果</span>
    </div>

    <div class="picks">
      <span class="pick-label">过程：</span>
      <button v-for="(p, i) in phases" :key="p.name" :class="{ on: phase === i }" @click="setPhase(i)">
        {{ p.name }}
      </button>
    </div>

    <div class="stage-wrap">
      <div class="main">
        <svg viewBox="0 0 520 300" role="img" aria-label="DNA 半保留复制过程示意图">
          <rect class="b2-bg" x="0" y="0" width="520" height="300" rx="14" />
          <text class="b2-text big b2-accent" x="20" y="28" font-weight="700">DNA 半保留复制过程</text>
          <text class="b2-text small" x="500" y="28" text-anchor="end">{{ phases[phase].name }}</text>

          <!-- 阶段一：解旋 -->
          <g v-if="phase === 0">
            <path d="M40 138 H214 C274 138 300 92 478 92" fill="none" stroke="#60a5fa" stroke-width="7" stroke-linecap="round" />
            <path d="M40 176 H214 C274 176 300 222 478 222" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round" />
            <g v-for="(b, i) in closedTop" :key="i">
              <line :x1="closedX(i)" y1="142" :x2="closedX(i)" y2="172" stroke="#475569" stroke-width="2" />
              <text class="b2-text tiny" :x="closedX(i) - 7" y="162" text-anchor="middle">{{ b }}</text>
              <text class="b2-text tiny" :x="closedX(i) + 7" y="162" text-anchor="middle">{{ closedBottom[i] }}</text>
            </g>
            <circle cx="232" cy="157" r="21" fill="#f59e0b" />
            <text class="b2-dark tiny" x="232" y="155" text-anchor="middle" font-weight="700">解旋酶</text>
            <text class="b2-dark" x="232" y="169" text-anchor="middle" font-size="8">消耗 ATP</text>
            <text class="b2-text small old-blue" x="478" y="80" text-anchor="end">母链 1（模板）</text>
            <text class="b2-text small old-pink" x="478" y="246" text-anchor="end">母链 2（模板）</text>
            <text class="b2-text small" x="260" y="286" text-anchor="middle">解旋酶使碱基对间的氢键断裂，两条母链解开</text>
          </g>

          <!-- 阶段二：以母链为模板合成子链 -->
          <g v-else-if="phase === 1">
            <line x1="72" y1="92" x2="424" y2="92" stroke="#60a5fa" stroke-width="6" stroke-linecap="round" />
            <line x1="72" y1="136" x2="424" y2="136" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
            <line x1="72" y1="184" x2="424" y2="184" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
            <line x1="72" y1="228" x2="424" y2="228" stroke="#f472b6" stroke-width="6" stroke-linecap="round" />
            <g v-for="(b, i) in topTemplate" :key="'t' + i">
              <line :x1="xBase(i)" y1="96" :x2="xBase(i)" y2="132" stroke="#475569" stroke-width="2" />
              <text class="b2-text tiny" :x="xBase(i)" y="119" text-anchor="middle">{{ b }}—{{ topNew[i] }}</text>
            </g>
            <g v-for="(b, i) in bottomTemplate" :key="'b' + i">
              <line :x1="xBase(i)" y1="188" :x2="xBase(i)" y2="224" stroke="#475569" stroke-width="2" />
              <text class="b2-text tiny" :x="xBase(i)" y="211" text-anchor="middle">{{ b }}—{{ bottomNew[i] }}</text>
            </g>
            <text class="b2-text small old-blue" x="428" y="90">母链 1（模板）</text>
            <text class="b2-text small new-green" x="428" y="138">子链 1（新）</text>
            <text class="b2-text small new-green" x="428" y="186">子链 2（新）</text>
            <text class="b2-text small old-pink" x="428" y="228">母链 2（模板）</text>
            <g v-for="(b, i) in ['A', 'T', 'G', 'C']" :key="'f' + i">
              <circle :cx="freeX(i)" cy="262" r="11" fill="#0f172a" stroke="#34d399" stroke-width="1.5" />
              <text class="b2-text tiny" :x="freeX(i)" y="266" text-anchor="middle">{{ b }}</text>
            </g>
            <text class="b2-text tiny" x="202" y="266">游离的脱氧核苷酸（原料）</text>
            <text class="b2-text small" x="260" y="290" text-anchor="middle">DNA 聚合酶催化子链延伸：模板母链与子链碱基互补配对</text>
          </g>

          <!-- 阶段三：形成两个子代 DNA -->
          <g v-else>
            <rect class="b2-panel" x="16" y="44" width="238" height="210" rx="14" />
            <rect class="b2-panel" x="266" y="44" width="238" height="210" rx="14" />
            <text class="b2-text mid" x="135" y="68" text-anchor="middle" font-weight="700">子代 DNA ①</text>
            <text class="b2-text mid" x="385" y="68" text-anchor="middle" font-weight="700">子代 DNA ②</text>

            <!-- 子代 DNA ①：旧链（蓝）+ 新链（绿） -->
            <line x1="46" y1="110" x2="218" y2="110" stroke="#60a5fa" stroke-width="6" stroke-linecap="round" />
            <line x1="46" y1="164" x2="218" y2="164" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
            <g v-for="(p, i) in ['A—T', 'T—A', 'G—C', 'C—G']" :key="'d1' + i">
              <line :x1="daughterX(i) + 16" y1="114" :x2="daughterX(i) + 16" y2="160" stroke="#475569" stroke-width="2" />
              <text class="b2-text tiny" :x="daughterX(i) + 16" y="141" text-anchor="middle">{{ p }}</text>
            </g>
            <text class="b2-text tiny old-blue" x="135" y="98" text-anchor="middle">母链（旧）</text>
            <text class="b2-text tiny new-green" x="135" y="186" text-anchor="middle">子链（新合成）</text>

            <!-- 子代 DNA ②：新链（绿）+ 旧链（粉） -->
            <line x1="296" y1="110" x2="468" y2="110" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
            <line x1="296" y1="164" x2="468" y2="164" stroke="#f472b6" stroke-width="6" stroke-linecap="round" />
            <g v-for="(p, i) in ['T—A', 'A—T', 'C—G', 'G—C']" :key="'d2' + i">
              <line :x1="daughterX(i) + 256" y1="114" :x2="daughterX(i) + 256" y2="160" stroke="#475569" stroke-width="2" />
              <text class="b2-text tiny" :x="daughterX(i) + 256" y="141" text-anchor="middle">{{ p }}</text>
            </g>
            <text class="b2-text tiny new-green" x="385" y="98" text-anchor="middle">子链（新合成）</text>
            <text class="b2-text tiny old-pink" x="385" y="186" text-anchor="middle">母链（旧）</text>

            <text class="b2-text small b2-accent" x="260" y="278" text-anchor="middle">每个子代 DNA 都保留一条母链和一条新链——半保留复制</text>
          </g>
        </svg>

        <div class="phase-desc">
          <b>{{ currentPhase.name }}</b>
          <span>{{ currentPhase.desc }}</span>
        </div>
      </div>

      <aside class="side">
        <div class="side-title">同位素标记与密度梯度离心</div>
        <div class="picks gen-picks">
          <button v-for="g in generations" :key="g.id" :class="{ on: generation === g.id }" @click="generation = g.id">
            {{ g.label }}
          </button>
        </div>
        <svg viewBox="0 0 300 195" role="img" aria-label="^15N 标记 DNA 密度梯度离心结果示意图">
          <rect class="b2-bg" x="0" y="0" width="300" height="195" rx="12" />
          <text class="b2-text small" x="150" y="18" text-anchor="middle">密度梯度离心（^15N / ^14N）</text>
          <line x1="36" y1="55" x2="129" y2="55" stroke="#475569" stroke-width="1" stroke-dasharray="3 4" />
          <line x1="36" y1="96" x2="129" y2="96" stroke="#475569" stroke-width="1" stroke-dasharray="3 4" />
          <line x1="36" y1="136" x2="129" y2="136" stroke="#475569" stroke-width="1" stroke-dasharray="3 4" />
          <rect class="b2-panel" x="36" y="28" width="93" height="144" rx="22" />
          <g v-for="band in currentGen.bands" :key="band.key">
            <rect
              :x="82.5 - (78 * band.ratio) / 2"
              :y="band.y - 7"
              :width="78 * band.ratio"
              height="14"
              rx="7"
              :fill="band.color"
            />
            <text class="b2-text small" x="140" :y="band.y - 1" font-weight="700">{{ band.label }}</text>
            <text class="b2-text tiny" x="140" :y="band.y + 12">{{ band.sub }}</text>
          </g>
          <text class="b2-text tiny" x="150" y="188" text-anchor="middle">密度大的 DNA 位于离心管下方</text>
        </svg>
        <div class="gen-info">
          <b>{{ currentGen.label }} · {{ currentGen.ratio }}</b>
          <p>{{ currentGen.summary }}</p>
        </div>
      </aside>
    </div>

    <div class="controls">
      <button class="chip" @click="prevPhase">上一步</button>
      <button class="btn" @click="togglePlay">{{ playing ? '暂停' : '自动演示' }}</button>
      <button class="chip" @click="nextPhase">下一步</button>
      <button class="chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="notes">
      <p><b>半保留复制：</b>新合成的每个 DNA 分子中，都保留了原来 DNA 分子中的一条链；另一条链以母链为模板新合成。</p>
      <p><b>复制条件：</b>模板（DNA 两条母链）、原料（4 种游离的脱氧核苷酸）、酶（解旋酶、DNA 聚合酶等）、能量（ATP）；主要场所是细胞核，线粒体和叶绿体中也能进行。</p>
      <p><b>数量规律：</b>1 个 DNA 复制 n 次共产生 2ⁿ 个 DNA 分子，其中含亲代链的 DNA 始终为 2 个；复制 2 次后中带 : 轻带 = 1 : 1。</p>
    </div>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
  color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.pick-label { font-size: 12px; color: #94a3b8; }
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.stage-wrap { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 12px; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; background: #0b1220; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-dark { fill: #0f172a; }
.b2-accent { fill: #fbbf24; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.mid { font-size: 12.5px; }
.big { font-size: 14px; }
.old-blue { fill: #93c5fd; }
.old-pink { fill: #f9a8d4; }
.new-green { fill: #6ee7b7; }
.phase-desc {
  margin-top: 8px;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 9px 11px;
  font-size: 12px;
  line-height: 1.7;
  color: #cbd5e1;
}
.phase-desc b { color: #fbbf24; margin-right: 8px; }
.side { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px; }
.side-title { font-size: 12px; color: #fbbf24; font-weight: 700; margin-bottom: 6px; }
.gen-picks { margin-bottom: 6px; }
.gen-info { margin-top: 6px; font-size: 12px; color: #cbd5e1; line-height: 1.65; }
.gen-info b { color: #7dd3fc; display: block; margin-bottom: 2px; }
.gen-info p { margin: 0; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; align-items: center; }
.btn {
  border: 0;
  border-radius: 9px;
  padding: 7px 14px;
  font-size: 12.5px;
  font-weight: 700;
  background: #3b82f6;
  color: #fff;
  cursor: pointer;
}
.chip {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 9px;
  padding: 7px 12px;
  font-size: 12.5px;
  cursor: pointer;
}
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
@media (max-width: 760px) {
  .stage-wrap { grid-template-columns: 1fr; }
}
</style>
