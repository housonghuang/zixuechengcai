<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'tx' | 'tl'
interface StepInfo {
  name: string
  desc: string
}

const stepMap: Record<Tab, StepInfo[]> = {
  tx: [
    {
      name: '解旋',
      desc: 'RNA 聚合酶使 DNA 双链解开，暴露其中一条链作为模板链；转录主要发生在细胞核中。'
    },
    {
      name: '互补配对与延伸',
      desc: '以 DNA 模板链为模板，游离的 4 种核糖核苷酸按 A—U、T—A、G—C、C—G 配对，在 RNA 聚合酶催化下连接成 mRNA。'
    },
    {
      name: 'mRNA 释放',
      desc: 'mRNA 合成后从 DNA 上释放，DNA 双链恢复；mRNA 通过核孔进入细胞质，作为翻译的模板。'
    }
  ],
  tl: [
    {
      name: '起始',
      desc: '核糖体结合 mRNA，携带甲硫氨酸的 tRNA 以反密码子 UAC 与起始密码子 AUG 互补配对。'
    },
    {
      name: '延伸',
      desc: '核糖体读取下一个密码子 GCU，携带丙氨酸的 tRNA（反密码子 CGA）与之配对，相邻氨基酸之间形成肽键。'
    },
    {
      name: '终止',
      desc: '核糖体到达终止密码子 UAA，没有 tRNA 与之配对，翻译终止，含 2 个氨基酸的多肽链释放。'
    }
  ]
}

const tab = ref<Tab>('tx')
const step = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const STEP_MS = 2200
let raf = 0
let last = 0
let acc = 0

const steps = computed(() => stepMap[tab.value])
const current = computed(() => steps.value[Math.min(step.value, steps.value.length - 1)])

const templateBases = 'TACCGAATT'.split('')
const codingBases = 'ATGGCTTAA'.split('')
const mrnaBases = 'AUGGCUUAA'.split('')
const freeBases = ['A', 'U', 'G', 'C']
const codons = [
  { codon: 'AUG', anticodon: 'UAC', aa: '甲硫氨酸', kind: '起始密码子' },
  { codon: 'GCU', anticodon: 'CGA', aa: '丙氨酸', kind: '密码子' },
  { codon: 'UAA', anticodon: '', aa: '', kind: '终止密码子' }
]
const codonCenters = [122, 308, 494]

const txBaseCount = computed(() => (tab.value === 'tx' && step.value >= 1 ? mrnaBases.length : 0))
const aminoCount = computed(() => (tab.value === 'tl' ? (step.value === 0 ? 1 : 2) : 0))
const peptide = computed(() => {
  if (tab.value !== 'tl') return '—'
  return step.value === 0 ? '甲硫氨酸' : '甲硫氨酸—丙氨酸'
})

function txX(i: number) {
  return 170 + i * 44
}
function mrnaX(i: number) {
  return 60 + i * 62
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
  while (acc >= STEP_MS) {
    acc -= STEP_MS
    step.value = (step.value + 1) % steps.value.length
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
function setStep(i: number) {
  playing.value = false
  stopRaf()
  acc = 0
  step.value = Math.max(0, Math.min(steps.value.length - 1, i))
}
function nextStep() {
  setStep((step.value + 1) % steps.value.length)
}
function prevStep() {
  setStep((step.value - 1 + steps.value.length) % steps.value.length)
}
function setTab(next: Tab) {
  if (tab.value === next) return
  playing.value = false
  stopRaf()
  acc = 0
  tab.value = next
  step.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  acc = 0
  step.value = 0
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
      <span class="title">基因指导蛋白质的合成</span>
      <span class="sub">切换转录与翻译，逐步观察碱基配对和肽链形成</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'tx' }" @click="setTab('tx')">转录</button>
      <button :class="{ on: tab === 'tl' }" @click="setTab('tl')">翻译</button>
    </div>

    <div class="stage-wrap">
      <div class="main">
        <svg v-if="tab === 'tx'" viewBox="0 0 620 300" role="img" aria-label="转录示意图：以 DNA 模板链合成 mRNA">
          <rect class="b2-bg" x="0" y="0" width="620" height="300" rx="14" />
          <text class="b2-text big b2-accent" x="30" y="26" font-weight="700">转录：DNA 模板链 → mRNA</text>
          <rect x="16" y="42" width="588" height="244" rx="26" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="8 5" />
          <text class="b2-text small lilac" x="30" y="64">场所：细胞核（主要）</text>

          <g v-if="step === 0">
            <line x1="70" y1="108" x2="550" y2="108" stroke="#93c5fd" stroke-width="6" stroke-linecap="round" />
            <line x1="70" y1="196" x2="550" y2="196" stroke="#f9a8d4" stroke-width="6" stroke-linecap="round" />
            <text class="b2-text small blue" x="70" y="92">非模板链</text>
            <text class="b2-text small pink" x="70" y="220">模板链（3'→5'）</text>
            <g v-for="(b, i) in codingBases" :key="'c0' + i">
              <text class="b2-text small" :x="txX(i)" y="128" text-anchor="middle">{{ b }}</text>
              <text class="b2-text small" :x="txX(i)" y="182" text-anchor="middle">{{ templateBases[i] }}</text>
              <line :x1="txX(i)" y1="136" :x2="txX(i)" y2="172" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 4" />
            </g>
            <ellipse cx="320" cy="246" rx="100" ry="22" fill="#f59e0b" opacity="0.2" stroke="#fbbf24" stroke-width="1.5" />
            <text class="b2-text small amber" x="320" y="250" text-anchor="middle">RNA 聚合酶</text>
            <text class="b2-text small" x="310" y="282" text-anchor="middle">DNA 双链解开，暴露模板链（氢键断裂）</text>
          </g>

          <g v-else-if="step === 1">
            <line x1="70" y1="70" x2="550" y2="70" stroke="#93c5fd" stroke-width="5" stroke-linecap="round" opacity="0.6" />
            <text class="b2-text small blue" x="70" y="56">非模板链</text>
            <line x1="70" y1="208" x2="550" y2="208" stroke="#f9a8d4" stroke-width="6" stroke-linecap="round" />
            <text class="b2-text small pink" x="70" y="230">模板链（3'→5'）</text>
            <line x1="148" y1="136" x2="544" y2="136" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
            <text class="b2-text small green" x="70" y="124">mRNA（5'→3'）</text>
            <g v-for="(b, i) in mrnaBases" :key="'m1' + i">
              <text class="b2-text small green" :x="txX(i)" y="158" text-anchor="middle" font-weight="700">{{ b }}</text>
              <line :x1="txX(i)" y1="164" :x2="txX(i)" y2="184" stroke="#475569" stroke-width="2" />
              <text class="b2-text small" :x="txX(i)" y="196" text-anchor="middle">{{ templateBases[i] }}</text>
            </g>
            <ellipse cx="562" cy="162" rx="34" ry="30" fill="#f59e0b" opacity="0.25" stroke="#fbbf24" stroke-width="1.5" />
            <text class="b2-text" x="562" y="166" text-anchor="middle" font-size="8.5">RNA聚合酶</text>
            <g v-for="(b, i) in freeBases" :key="'f' + i">
              <circle :cx="110 + i * 34" cy="252" r="11" fill="#0f172a" stroke="#34d399" stroke-width="1.5" />
              <text class="b2-text tiny" :x="110 + i * 34" y="256" text-anchor="middle">{{ b }}</text>
            </g>
            <text class="b2-text tiny" x="246" y="256">游离的核糖核苷酸（原料）</text>
            <text class="b2-text small" x="310" y="282" text-anchor="middle">A—U、T—A、G—C、C—G 互补配对，合成 mRNA 子链</text>
          </g>

          <g v-else>
            <line x1="70" y1="92" x2="550" y2="92" stroke="#93c5fd" stroke-width="6" stroke-linecap="round" />
            <line x1="70" y1="150" x2="550" y2="150" stroke="#f9a8d4" stroke-width="6" stroke-linecap="round" />
            <text class="b2-text small blue" x="70" y="78">非模板链</text>
            <text class="b2-text small pink" x="70" y="172">模板链</text>
            <text class="b2-text small green" x="550" y="78" text-anchor="end">DNA 双链恢复</text>
            <g v-for="(b, i) in codingBases" :key="'c2' + i">
              <text class="b2-text small" :x="txX(i)" y="114" text-anchor="middle">{{ b }}</text>
              <text class="b2-text small" :x="txX(i)" y="138" text-anchor="middle">{{ templateBases[i] }}</text>
              <line :x1="txX(i)" y1="118" :x2="txX(i)" y2="132" stroke="#475569" stroke-width="1.5" />
            </g>
            <line x1="150" y1="228" x2="544" y2="228" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
            <text class="b2-text small green" x="70" y="232">mRNA 释放</text>
            <text v-for="(b, i) in mrnaBases" :key="'m2' + i" class="b2-text small green" :x="txX(i)" y="218" text-anchor="middle" font-weight="700">{{ b }}</text>
            <text class="b2-text small" x="310" y="282" text-anchor="middle">mRNA 释放后通过核孔进入细胞质，DNA 双链恢复</text>
          </g>
        </svg>

        <svg v-else viewBox="0 0 620 300" role="img" aria-label="翻译示意图：mRNA 密码子与 tRNA 反密码子配对合成多肽链">
          <rect class="b2-bg" x="0" y="0" width="620" height="300" rx="14" />
          <text class="b2-text small lilac" x="20" y="22">场所：核糖体（细胞质）</text>
          <text class="b2-text small" x="600" y="22" text-anchor="end">mRNA：5' → 3'</text>

          <!-- 当前核糖体位置 -->
          <rect :x="codonCenters[step] - 72" y="88" width="144" height="172" rx="34" fill="#fbbf24" opacity="0.06" />
          <rect :x="codonCenters[step] - 72" y="88" width="144" height="172" rx="34" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="8 5" />
          <text class="b2-text tiny amber" :x="codonCenters[step]" y="82" text-anchor="middle">核糖体</text>

          <!-- mRNA 与密码子 -->
          <line x1="36" y1="240" x2="584" y2="240" stroke="#34d399" stroke-width="5" stroke-linecap="round" />
          <text class="b2-text small green" x="18" y="260">mRNA</text>
          <rect
            v-for="(c, ci) in codons"
            :key="'box' + ci"
            class="codon-box"
            :class="{ active: step === ci, stop: ci === 2 }"
            :x="codonCenters[ci] - 80"
            y="194"
            width="160"
            height="42"
            rx="12"
          />
          <text
            v-for="(b, i) in mrnaBases"
            :key="'base' + i"
            class="b2-text mid"
            :x="mrnaX(i)"
            y="222"
            text-anchor="middle"
            font-weight="700"
          >{{ b }}</text>
          <text
            v-for="(c, ci) in codons"
            :key="'cl' + ci"
            class="b2-text tiny"
            :class="ci === 2 ? 'stop-text' : step >= ci ? 'green' : ''"
            :x="codonCenters[ci]"
            y="260"
            text-anchor="middle"
          >{{ c.kind }}</text>

          <!-- 已配对的 tRNA -->
          <g v-for="(c, ci) in codons.slice(0, 2)" :key="'trna' + ci">
            <template v-if="step >= ci">
              <rect :x="codonCenters[ci] - 40" y="30" width="80" height="28" rx="14" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5" />
              <text class="b2-text small" :x="codonCenters[ci]" y="48" text-anchor="middle" font-weight="700">{{ c.aa }}</text>
              <line :x1="codonCenters[ci]" y1="58" :x2="codonCenters[ci]" y2="84" stroke="#93c5fd" stroke-width="2" />
              <rect class="trna-box" :x="codonCenters[ci] - 46" y="84" width="92" height="76" rx="20" />
              <text class="b2-text tiny" :x="codonCenters[ci]" y="102" text-anchor="middle">tRNA</text>
              <text class="b2-text mid amber" :x="codonCenters[ci]" y="130" text-anchor="middle" font-weight="700">{{ c.anticodon }}</text>
              <text class="b2-text tiny" :x="codonCenters[ci]" y="148" text-anchor="middle">反密码子</text>
              <line
                v-for="j in 3"
                :key="j"
                :x1="codonCenters[ci] + (j - 2) * 62"
                y1="154"
                :x2="codonCenters[ci] + (j - 2) * 62"
                y2="212"
                stroke="#94a3b8"
                stroke-width="1.5"
                stroke-dasharray="3 4"
              />
            </template>
          </g>

          <!-- 肽键 -->
          <g v-if="step >= 1">
            <line x1="162" y1="44" x2="268" y2="44" stroke="#34d399" stroke-width="3" />
            <text class="b2-text tiny green" x="215" y="36" text-anchor="middle">肽键</text>
          </g>

          <!-- 终止密码子 -->
          <g v-if="step === 2">
            <rect class="stop-box" x="448" y="84" width="92" height="80" rx="18" />
            <text class="b2-text small stop-text" x="494" y="116" text-anchor="middle">无 tRNA 配对</text>
            <text class="b2-text tiny" x="494" y="136" text-anchor="middle">翻译终止</text>
          </g>

          <text class="b2-text small" x="310" y="286" text-anchor="middle">
            {{ step === 0 ? 'AUG 与反密码子 UAC 配对，携带甲硫氨酸' : step === 1 ? 'GCU 与反密码子 CGA 配对，相邻氨基酸形成肽键' : '终止密码子 UAA 不编码氨基酸，多肽链释放' }}
          </text>
        </svg>

        <div class="picks step-picks">
          <button v-for="(s, i) in steps" :key="s.name" :class="{ on: step === i }" @click="setStep(i)">
            {{ i + 1 }}. {{ s.name }}
          </button>
        </div>
      </div>

      <aside class="info">
        <div class="info-head">
          <b>{{ current.name }}</b>
          <span class="tag">{{ tab === 'tx' ? '转录' : '翻译' }}</span>
        </div>
        <p class="desc">{{ current.desc }}</p>
        <div v-if="tab === 'tx'" class="stats">
          <div class="stat"><small>主要场所</small><b>细胞核</b></div>
          <div class="stat"><small>模板</small><b>DNA 模板链</b></div>
          <div class="stat"><small>mRNA 碱基数</small><b>{{ txBaseCount }}</b></div>
        </div>
        <div v-else class="stats">
          <div class="stat"><small>场所</small><b>核糖体</b></div>
          <div class="stat"><small>氨基酸数</small><b>{{ aminoCount }}</b></div>
          <div class="stat wide"><small>多肽链</small><b>{{ peptide }}</b></div>
        </div>
        <div v-if="tab === 'tl'" class="codon-table">
          <div class="codon-row head-row"><span>密码子</span><span>反密码子</span><span>氨基酸</span></div>
          <div
            v-for="(c, ci) in codons"
            :key="'row' + ci"
            class="codon-row"
            :class="{ active: step === ci }"
          >
            <span>{{ c.codon }}</span>
            <span>{{ c.anticodon || '—' }}</span>
            <span>{{ c.aa || '不编码氨基酸' }}</span>
          </div>
        </div>
        <ul v-else class="facts">
          <li>模板：DNA 的一条链（模板链）</li>
          <li>原料：4 种核糖核苷酸</li>
          <li>酶：RNA 聚合酶；能量：ATP</li>
          <li>配对：A—U、T—A、G—C、C—G</li>
        </ul>
      </aside>
    </div>

    <div class="controls">
      <button class="chip" @click="prevStep">上一步</button>
      <button class="btn" @click="togglePlay">{{ playing ? '暂停' : '自动演示' }}</button>
      <button class="chip" @click="nextStep">下一步</button>
      <button class="chip" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
    </div>

    <div class="notes">
      <p><b>转录：</b>以 DNA 的一条链为模板，按碱基互补配对原则合成 RNA，主要场所是细胞核；产物有 mRNA、tRNA、rRNA 等。</p>
      <p><b>翻译：</b>以 mRNA 为模板，tRNA 运输氨基酸，密码子（位于 mRNA 上）与反密码子（位于 tRNA 上）互补配对；核糖体沿 mRNA 从 5' 端向 3' 端移动。</p>
      <p><b>密码子：</b>共 64 种，其中 61 种决定氨基酸，3 种为终止密码子（UAA、UAG、UGA）；AUG 是起始密码子，决定甲硫氨酸，终止密码子不编码氨基酸。</p>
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
.tabs { display: flex; gap: 6px; margin-bottom: 10px; }
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 18px;
  font-size: 12.5px;
  cursor: pointer;
}
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.stage-wrap { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 12px; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; background: #0b1220; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #fbbf24; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.mid { font-size: 13px; }
.big { font-size: 14px; }
.lilac { fill: #c4b5fd; }
.blue { fill: #93c5fd; }
.pink { fill: #f9a8d4; }
.green { fill: #6ee7b7; }
.amber { fill: #fcd34d; }
.stop-text { fill: #fca5a5; }
.codon-box { fill: rgba(52, 211, 153, 0.08); stroke: #334155; stroke-width: 1.5; }
.codon-box.active { stroke: #fbbf24; stroke-width: 2.5; fill: rgba(251, 191, 36, 0.12); }
.codon-box.stop { stroke: #f87171; }
.codon-box.stop.active { stroke: #f87171; stroke-width: 3; fill: rgba(248, 113, 113, 0.16); }
.trna-box { fill: #0f172a; stroke: #fbbf24; stroke-width: 2; }
.stop-box { fill: #0f172a; stroke: #f87171; stroke-width: 2; stroke-dasharray: 6 4; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 0; align-items: center; }
.step-picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  cursor: pointer;
}
.step-picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.info-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.info-head b { color: #fbbf24; font-size: 15px; }
.tag {
  font-size: 10.5px;
  color: #7dd3fc;
  background: #0e2a3a;
  border: 1px solid #0e7490;
  border-radius: 999px;
  padding: 2px 9px;
}
.desc { margin: 8px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 10px; }
.stat { background: #0f172a; border: 1px solid #334155; border-radius: 9px; padding: 7px 9px; display: flex; flex-direction: column; gap: 3px; }
.stat.wide { grid-column: span 2; }
.stat small { font-size: 10px; color: #94a3b8; }
.stat b { font-size: 12.5px; color: #7dd3fc; }
.facts { margin: 10px 0 0; padding-left: 18px; font-size: 11.5px; color: #cbd5e1; line-height: 1.75; }
.codon-table { margin-top: 10px; border: 1px solid #334155; border-radius: 9px; overflow: hidden; }
.codon-row { display: grid; grid-template-columns: 0.8fr 0.9fr 1.3fr; gap: 4px; padding: 5px 8px; font-size: 11px; color: #cbd5e1; border-top: 1px solid #1e293b; }
.codon-row:first-child { border-top: 0; }
.codon-row.head-row { background: #0f172a; color: #94a3b8; font-size: 10px; }
.codon-row.active { background: #172554; color: #fef3c7; }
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
