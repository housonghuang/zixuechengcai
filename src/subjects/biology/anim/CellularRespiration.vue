<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'aerobic' | 'anaerobic' | 'yeast'

const tab = ref<Tab>('aerobic')
const step = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const INTERVAL_MS = 1800
let raf = 0
let last = 0
let acc = 0

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

function nextAerobic() {
  step.value = (step.value + 1) % aerobicSteps.length
}

function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  acc += scalePlaybackDelta(dt, playbackSpeed.value)
  while (acc >= INTERVAL_MS) {
    acc -= INTERVAL_MS
    nextAerobic()
  }
  raf = requestAnimationFrame(tick)
}

const aerobicSteps = [
  {
    name: '第一阶段：糖酵解',
    place: '细胞质基质',
    reaction: 'C₆H₁₂O₆ → 2 丙酮酸 + 4[H]',
    energy: '少量能量',
    energyPct: 5,
    detail: '1 分子葡萄糖分解成 2 分子丙酮酸，产生少量 [H]，释放少量能量，不需要氧气参与。'
  },
  {
    name: '第二阶段：丙酮酸彻底分解',
    place: '线粒体基质',
    reaction: '2 丙酮酸 + 6H₂O → 6CO₂ + 20[H]',
    energy: '少量能量',
    energyPct: 10,
    detail: '丙酮酸和水彻底分解成 CO₂ 和 [H]，释放少量能量；CO₂ 中的氧来自丙酮酸和水。'
  },
  {
    name: '第三阶段：[H] 与 O₂ 结合',
    place: '线粒体内膜',
    reaction: '24[H] + 6O₂ → 12H₂O',
    energy: '大量能量',
    energyPct: 40,
    detail: '前两阶段产生的 [H] 与 O₂ 结合生成水，释放大量能量，生成大量 ATP。水中的氧全部来自 O₂。'
  }
]

const anaerobicTypes = {
  alcohol: {
    name: '酒精发酵',
    step2: '2 丙酮酸 + 4[H] → 2C₂H₅OH（酒精）+ 2CO₂',
    total: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 少量能量',
    examples: '酵母菌、多数植物细胞、苹果果实'
  },
  lactate: {
    name: '乳酸发酵',
    step2: '2 丙酮酸 + 4[H] → 2C₃H₆O₃（乳酸）',
    total: 'C₆H₁₂O₆ → 2C₃H₆O₃ + 少量能量',
    examples: '乳酸菌、动物骨骼肌细胞、马铃薯块茎、甜菜块根、玉米胚'
  }
} as const
const anaerobicType = ref<'alcohol' | 'lactate'>('alcohol')
const anaerobicInfo = computed(() => anaerobicTypes[anaerobicType.value])

function moveAerobic() {
  nextAerobic()
}
function toggleAerobic() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function switchTab(t: Tab) {
  tab.value = t
  playing.value = false
  stopRaf()
  acc = 0
}
function resetAerobic() {
  playing.value = false
  stopRaf()
  acc = 0
  step.value = 0
}

onBeforeUnmount(resetAerobic)

const current = computed(() => aerobicSteps[step.value])
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞呼吸的过程与探究</span>
      <span class="sub">切换呼吸方式，分步查看场所、物质变化和能量释放</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'aerobic' }" @click="switchTab('aerobic')">有氧呼吸</button>
      <button :class="{ on: tab === 'anaerobic' }" @click="switchTab('anaerobic')">无氧呼吸</button>
      <button :class="{ on: tab === 'yeast' }" @click="switchTab('yeast')">酵母菌呼吸探究</button>
    </div>

    <!-- 有氧呼吸 -->
    <template v-if="tab === 'aerobic'">
      <div class="stage">
        <svg viewBox="0 0 420 250" role="img" aria-label="有氧呼吸三个阶段示意">
          <!-- 细胞质基质 -->
          <rect x="8" y="8" width="404" height="234" rx="18" fill="#0b1220" stroke="#475569" stroke-width="2" />
          <text x="20" y="28" font-size="11" fill="#94a3b8">细胞质基质</text>

          <!-- 线粒体 -->
          <ellipse cx="270" cy="140" rx="122" ry="84" fill="#1e293b" stroke="#fb923c" stroke-width="3" />
          <ellipse cx="270" cy="140" rx="106" ry="68" fill="#431407" stroke="#fdba74" stroke-width="1.5" />
          <path d="M180 140 q20 -26 40 0 q20 26 40 0 q20 -26 40 0 q20 26 40 0" fill="none" stroke="#fb923c" stroke-width="2" opacity="0.7" />
          <text x="270" y="222" text-anchor="middle" font-size="11" fill="#fdba74">线粒体（基质 + 内膜）</text>

          <!-- 阶段节点 -->
          <g :class="{ active: step === 0 }">
            <rect x="28" y="78" width="126" height="62" rx="12" fill="#0b1220" stroke="#38bdf8" stroke-width="2" />
            <text x="91" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#7dd3fc">① 糖酵解</text>
            <text x="91" y="118" text-anchor="middle" font-size="9.5" fill="#cbd5e1">葡萄糖 → 2 丙酮酸</text>
            <text x="91" y="132" text-anchor="middle" font-size="9.5" fill="#94a3b8">+ 4[H] + 少量能量</text>
          </g>
          <line x1="154" y1="108" x2="180" y2="112" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3" />

          <g :class="{ active: step === 1 }">
            <rect x="196" y="74" width="132" height="58" rx="12" fill="#431407" stroke="#fb923c" stroke-width="2" />
            <text x="262" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#fdba74">② 线粒体基质</text>
            <text x="262" y="114" text-anchor="middle" font-size="9.5" fill="#fed7aa">丙酮酸 + H₂O → CO₂</text>
            <text x="262" y="126" text-anchor="middle" font-size="9.5" fill="#fed7aa">+ 20[H] + 少量能量</text>
          </g>

          <g :class="{ active: step === 2 }">
            <rect x="196" y="152" width="146" height="54" rx="12" fill="#1e1b4b" stroke="#818cf8" stroke-width="2" />
            <text x="269" y="173" text-anchor="middle" font-size="11" font-weight="700" fill="#c7d2fe">③ 线粒体内膜</text>
            <text x="269" y="190" text-anchor="middle" font-size="9.5" fill="#e0e7ff">24[H] + 6O₂ → 12H₂O</text>
            <text x="269" y="201" text-anchor="middle" font-size="9" fill="#fde68a">大量能量 → 大量 ATP</text>
          </g>
        </svg>

        <div class="info">
          <div class="step-title">
            <b>{{ current.name }}</b>
            <span class="tag">{{ current.place }}</span>
          </div>
          <div class="reaction">{{ current.reaction }}</div>
          <p class="detail">{{ current.detail }}</p>
          <div class="energy">
            <span>能量释放：<b>{{ current.energy }}</b></span>
            <div class="track"><i :style="{ width: current.energyPct + '%', background: '#fbbf24' }"></i></div>
          </div>
          <p class="total">总反应式：C₆H₁₂O₆ + 6O₂ + 6H₂O →（酶）6CO₂ + 12H₂O + 能量</p>
        </div>
      </div>

      <div class="controls">
        <button class="btn" @click="toggleAerobic">{{ playing ? '⏸ 暂停' : '▶ 自动播放' }}</button>
        <button class="chip" @click="moveAerobic">下一步</button>
        <button class="chip" @click="resetAerobic">重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <span class="hint">当前：第 {{ step + 1 }} / 3 阶段</span>
      </div>

      <div class="cards">
        <div class="box">
          <b>O₂ 的去向</b>
          <p>O₂ 只参与第三阶段，与 [H] 结合生成水；生成的水中的氧全部来自 O₂。</p>
        </div>
        <div class="box">
          <b>CO₂ 的来源</b>
          <p>CO₂ 只在第二阶段产生，其中的氧来自丙酮酸和水，而不是 O₂。</p>
        </div>
        <div class="box">
          <b>能量转化</b>
          <p>1 mol 葡萄糖彻底氧化分解释放约 2870 kJ 能量，大部分以热能散失，少部分储存在 ATP 中。</p>
        </div>
      </div>
    </template>

    <!-- 无氧呼吸 -->
    <template v-else-if="tab === 'anaerobic'">
      <div class="picks">
        <button :class="{ on: anaerobicType === 'alcohol' }" @click="anaerobicType = 'alcohol'">酒精发酵（产生 CO₂）</button>
        <button :class="{ on: anaerobicType === 'lactate' }" @click="anaerobicType = 'lactate'">乳酸发酵（不产生 CO₂）</button>
      </div>

      <div class="anaerobic-stage">
        <svg viewBox="0 0 440 200" role="img" aria-label="无氧呼吸两阶段示意">
          <rect x="8" y="8" width="424" height="184" rx="18" fill="#0b1220" stroke="#475569" stroke-width="2" />
          <text x="20" y="28" font-size="11" fill="#94a3b8">全部在细胞质基质中进行</text>

          <rect x="28" y="62" width="150" height="82" rx="12" fill="#0e2a3a" stroke="#38bdf8" stroke-width="2" />
          <text x="103" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#7dd3fc">第一阶段</text>
          <text x="103" y="104" text-anchor="middle" font-size="10" fill="#cbd5e1">葡萄糖 → 2 丙酮酸</text>
          <text x="103" y="120" text-anchor="middle" font-size="10" fill="#cbd5e1">+ 4[H] + 少量能量</text>

          <line x1="178" y1="103" x2="232" y2="103" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4" />
          <text x="205" y="94" text-anchor="middle" font-size="9.5" fill="#fde68a">不释放能量</text>

          <rect x="234" y="52" width="186" height="102" rx="12" fill="#1e1b4b" stroke="#818cf8" stroke-width="2" />
          <text x="327" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#c7d2fe">第二阶段</text>
          <text x="327" y="98" text-anchor="middle" font-size="10" fill="#e0e7ff">
            {{ anaerobicType === 'alcohol' ? '2 丙酮酸 + 4[H] → 2 酒精 + 2CO₂' : '2 丙酮酸 + 4[H] → 2 乳酸' }}
          </text>
          <text x="327" y="120" text-anchor="middle" font-size="10" fill="#fde68a">不产生 ATP</text>
          <text x="327" y="138" text-anchor="middle" font-size="9.5" fill="#94a3b8">大部分能量仍储存在有机物中</text>
        </svg>

        <div class="info">
          <div class="step-title">
            <b>{{ anaerobicInfo.name }}</b>
            <span class="tag">场所：细胞质基质</span>
          </div>
          <div class="reaction">{{ anaerobicInfo.total }}</div>
          <p class="detail">无氧呼吸只在第一阶段释放少量能量，生成少量 ATP；葡萄糖中大部分能量仍储存在酒精或乳酸中。</p>
          <p class="detail"><b>实例：</b>{{ anaerobicInfo.examples }}</p>
          <p class="detail">
            {{ anaerobicType === 'alcohol' ? '酵母菌无氧呼吸产生酒精和 CO₂，可用于酿酒；多数植物细胞缺氧时也进行酒精发酵。' : '乳酸发酵不产生 CO₂；人体剧烈运动时骨骼肌会进行乳酸发酵，但主要仍以有氧呼吸为主。' }}
          </p>
        </div>
      </div>

      <div class="cards">
        <div class="box">
          <b>有氧呼吸 vs 无氧呼吸</b>
          <p>有氧呼吸彻底氧化分解有机物，释放大量能量；无氧呼吸不彻底，只在第一阶段产生少量能量。</p>
        </div>
        <div class="box">
          <b>共同点</b>
          <p>第一阶段完全相同，都在细胞质基质中把葡萄糖分解为丙酮酸；都需要酶的催化。</p>
        </div>
        <div class="box">
          <b>产物判断</b>
          <p>无氧呼吸产生酒精时有 CO₂ 释放；产生乳酸时没有 CO₂ 释放。</p>
        </div>
      </div>
    </template>

    <!-- 酵母菌探究 -->
    <template v-else>
      <div class="yeast-grid">
        <div class="box">
          <b>探究酵母菌细胞呼吸的方式</b>
          <p>酵母菌是兼性厌氧菌：有氧时进行有氧呼吸，无氧时进行无氧呼吸产生酒精和 CO₂。两组实验相互对照，都是实验组（对比实验）。</p>
        </div>
        <div class="box">
          <b>CO₂ 的检测</b>
          <ul>
            <li>澄清石灰水：变浑浊（CO₂ 越多浑浊越明显）</li>
            <li>溴麝香草酚蓝溶液：由蓝变绿再变黄</li>
          </ul>
          <p>有氧装置需持续通入空气，并先用 NaOH 溶液除去空气中的 CO₂。</p>
        </div>
        <div class="box">
          <b>酒精的检测</b>
          <ul>
            <li>橙色的重铬酸钾溶液在酸性条件下与酒精反应变成灰绿色</li>
          </ul>
          <p>无氧装置应密封放置一段时间，消耗掉瓶内原有 O₂ 后再连通检测装置。</p>
        </div>
        <div class="box">
          <b>影响细胞呼吸的因素</b>
          <ul>
            <li>温度：影响酶活性</li>
            <li>O₂ 浓度：促进有氧呼吸、抑制无氧呼吸</li>
            <li>CO₂ 浓度：较高浓度抑制细胞呼吸</li>
            <li>水分：干燥储存种子，果蔬保持一定湿度</li>
          </ul>
        </div>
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
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.stage {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 12px;
}
.stage svg,
.anaerobic-stage svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.stage svg g.active rect {
  filter: drop-shadow(0 0 6px #fbbf24);
}
.info {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.step-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.step-title b {
  color: #fbbf24;
  font-size: 14px;
}
.tag {
  font-size: 10.5px;
  color: #7dd3fc;
  background: #0e2a3a;
  border: 1px solid #0e7490;
  border-radius: 999px;
  padding: 2px 9px;
}
.reaction {
  margin-top: 10px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 9px;
  padding: 9px 10px;
  font-size: 12.5px;
  color: #bae6fd;
  font-family: Consolas, monospace;
  line-height: 1.6;
}
.detail {
  margin: 8px 0 0;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.75;
}
.detail b {
  color: #93c5fd;
}
.energy {
  margin-top: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px;
  align-items: center;
  font-size: 12px;
  color: #cbd5e1;
}
.energy b {
  color: #fbbf24;
}
.track {
  height: 10px;
  border-radius: 999px;
  background: #1e293b;
  overflow: hidden;
}
.track i {
  display: block;
  height: 100%;
  border-radius: 999px;
  transition: width 0.3s ease;
}
.total {
  margin: 10px 0 0;
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.65;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}
.hint {
  font-size: 11.5px;
  color: #94a3b8;
}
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
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 10px;
}
.cards .box b,
.yeast-grid .box b {
  color: #93c5fd;
  font-size: 13px;
}
.cards .box p,
.yeast-grid .box p {
  margin: 6px 0 0;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.7;
}
.picks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.anaerobic-stage {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 12px;
}
.yeast-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.yeast-grid ul {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.8;
}
@media (max-width: 720px) {
  .stage,
  .anaerobic-stage,
  .yeast-grid,
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
