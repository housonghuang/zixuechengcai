<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'classify' | 'symbol' | 'table'
const rows = [
  { z: 1, sym: 'H', name: '氢', kind: '非金属', val: '+1' },
  { z: 2, sym: 'He', name: '氦', kind: '稀有气体', val: '0' },
  { z: 3, sym: 'Li', name: '锂', kind: '金属', val: '+1' },
  { z: 4, sym: 'Be', name: '铍', kind: '金属', val: '+2' },
  { z: 5, sym: 'B', name: '硼', kind: '非金属', val: '+3' },
  { z: 6, sym: 'C', name: '碳', kind: '非金属', val: '+4 / −4' },
  { z: 7, sym: 'N', name: '氮', kind: '非金属', val: '−3 / +5' },
  { z: 8, sym: 'O', name: '氧', kind: '非金属', val: '−2' },
  { z: 9, sym: 'F', name: '氟', kind: '非金属', val: '−1' },
  { z: 10, sym: 'Ne', name: '氖', kind: '稀有气体', val: '0' },
  { z: 11, sym: 'Na', name: '钠', kind: '金属', val: '+1' },
  { z: 12, sym: 'Mg', name: '镁', kind: '金属', val: '+2' },
  { z: 13, sym: 'Al', name: '铝', kind: '金属', val: '+3' },
  { z: 14, sym: 'Si', name: '硅', kind: '非金属', val: '+4' },
  { z: 15, sym: 'P', name: '磷', kind: '非金属', val: '−3 / +5' },
  { z: 16, sym: 'S', name: '硫', kind: '非金属', val: '−2 / +4 / +6' },
  { z: 17, sym: 'Cl', name: '氯', kind: '非金属', val: '−1 / +1 / +5 / +7' },
  { z: 18, sym: 'Ar', name: '氩', kind: '稀有气体', val: '0' }
]
const sampleSymbols = ['H', 'He', 'C', 'N', 'O', 'Na', 'Mg', 'Al', 'S', 'Cl', 'Fe', 'Cu']

const view = ref<View>('table')
const selected = ref(8)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 9000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const demoZ = computed(() => Math.min(18, 1 + Math.floor(p.value * 18)))
const demoEl = computed(() => rows[demoZ.value - 1])
const cur = computed(() => rows.find((r) => r.z === selected.value)!)
const symbolsLit = computed(() => Math.min(sampleSymbols.length, 1 + Math.floor(p.value * sampleSymbols.length)))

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
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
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
function setView(v: View) {
  view.value = v
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'table'
  selected.value = 8
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9-lab">
    <div class="head">
      <span class="title">元素、元素符号与元素周期表前 18 号</span>
      <span class="sub">切换分类、符号与周期表视图，点击原子序数查看质子数与化合价</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: view === 'classify' }" @click="setView('classify')">元素分类</button>
      <button type="button" :class="{ on: view === 'symbol' }" @click="setView('symbol')">元素符号书写</button>
      <button type="button" :class="{ on: view === 'table' }" @click="setView('table')">周期表前 18 号</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="元素分类、元素符号书写规则与前18号元素周期表交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">
        {{ view === 'classify' ? '元素分类：金属、非金属与稀有气体' : view === 'symbol' ? '元素符号书写：一大二小' : '元素周期表前 18 号（点击原子序数查看）' }}
      </text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">
        播放：质子数 {{ demoZ }} → {{ demoEl.name }}（{{ demoEl.sym }}）
      </text>

      <g v-if="view === 'table'">
        <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
        <g v-for="(r, i) in rows" :key="r.z" class="jc-click" @click="selected = r.z">
          <rect
            :x="26 + (i % 9) * 44"
            :y="92 + Math.floor(i / 9) * 82"
            width="40"
            height="70"
            rx="7"
            :class="selected === r.z ? 'jc-fill-warn' : 'jc-chip'"
          />
          <text :x="46 + (i % 9) * 44" :y="109 + Math.floor(i / 9) * 82" text-anchor="middle" class="jc-muted" font-size="9">{{ r.z }}</text>
          <text :x="46 + (i % 9) * 44" :y="132 + Math.floor(i / 9) * 82" text-anchor="middle" class="jc-title" font-size="14" font-weight="700">{{ r.sym }}</text>
          <text :x="46 + (i % 9) * 44" :y="150 + Math.floor(i / 9) * 82" text-anchor="middle" class="jc-txt" font-size="9">{{ r.name }}</text>
        </g>
        <text x="28" y="270" class="jc-muted" font-size="9.5">第一周期：H、He；第二周期：Li~Ne；第三周期：Na~Ar</text>
        <text x="28" y="294" class="jc-accent" font-size="10">质子数决定元素种类：{{ demoZ }} 个质子 → {{ demoEl.name }}元素（{{ demoEl.sym }}）</text>

        <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">所选元素信息</text>
        <text x="460" y="124" class="jc-title" font-size="13" font-weight="700">{{ cur.z }}. {{ cur.sym }} · {{ cur.name }}</text>
        <text x="460" y="152" class="jc-txt" font-size="10.5">质子数：{{ cur.z }}</text>
        <text x="460" y="174" class="jc-txt" font-size="10.5">元素类别：{{ cur.kind }}</text>
        <text x="460" y="196" class="jc-txt" font-size="10.5">常见化合价：{{ cur.val }}</text>
        <rect x="458" y="214" width="176" height="84" rx="8" class="jc-callout" />
        <text x="468" y="234" class="jc-muted" font-size="9.5">元素是具有相同质子数</text>
        <text x="468" y="250" class="jc-muted" font-size="9.5">（核电荷数）的一类原子的</text>
        <text x="468" y="266" class="jc-muted" font-size="9.5">总称，与中子数无关。</text>
        <text x="468" y="286" class="jc-accent" font-size="9.5">决定种类：质子数</text>
      </g>

      <g v-else-if="view === 'classify'">
        <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
        <rect x="30" y="92" width="122" height="194" rx="10" class="jc-fill-accent" />
        <text x="91" y="118" text-anchor="middle" class="jc-title" font-size="12">金属元素</text>
        <text x="91" y="144" text-anchor="middle" class="jc-txt" font-size="9.5">锂·铍·钠·镁·铝</text>
        <text x="91" y="166" text-anchor="middle" class="jc-muted" font-size="9">大多带「钅」旁</text>
        <text x="91" y="190" text-anchor="middle" class="jc-muted" font-size="9">（汞除外）</text>
        <text x="91" y="222" text-anchor="middle" class="jc-accent" font-size="9.5">最外层电子一般＜4</text>
        <text x="91" y="244" text-anchor="middle" class="jc-muted" font-size="9">易失电子，显正价</text>

        <rect x="162" y="92" width="122" height="194" rx="10" class="jc-fill-good" />
        <text x="223" y="118" text-anchor="middle" class="jc-title" font-size="12">非金属元素</text>
        <text x="223" y="144" text-anchor="middle" class="jc-txt" font-size="9.5">氢·碳·氮·氧·硫·氯</text>
        <text x="223" y="166" text-anchor="middle" class="jc-muted" font-size="9">「石」旁固态、「气」头气态</text>
        <text x="223" y="190" text-anchor="middle" class="jc-muted" font-size="9">「氵」旁液态（溴）</text>
        <text x="223" y="222" text-anchor="middle" class="jc-good" font-size="9.5">最外层电子一般≥4</text>
        <text x="223" y="244" text-anchor="middle" class="jc-muted" font-size="9">易得电子，可显负价</text>

        <rect x="294" y="92" width="122" height="194" rx="10" class="jc-purple" />
        <text x="355" y="118" text-anchor="middle" class="jc-title" font-size="12">稀有气体</text>
        <text x="355" y="144" text-anchor="middle" class="jc-txt" font-size="9.5">氦·氖·氩</text>
        <text x="355" y="166" text-anchor="middle" class="jc-muted" font-size="9">最外层达到稳定结构</text>
        <text x="355" y="222" text-anchor="middle" class="jc-accent" font-size="9.5">化学性质很不活泼</text>
        <text x="355" y="244" text-anchor="middle" class="jc-muted" font-size="9">可作保护气、电光源</text>

        <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">质子数决定元素</text>
        <circle cx="546" cy="164" :r="22 + 2 * Math.sin(p * 12)" class="jc-fill-warn" />
        <text x="546" y="161" text-anchor="middle" class="jc-warn" font-size="11" font-weight="700">{{ demoZ }}p⁺</text>
        <text x="546" y="177" text-anchor="middle" class="jc-title" font-size="10">{{ demoEl.sym }}</text>
        <text x="546" y="216" text-anchor="middle" class="jc-txt" font-size="12">{{ demoEl.name }}元素</text>
        <text x="546" y="238" text-anchor="middle" class="jc-muted" font-size="9.5">质子数 = {{ demoZ }}</text>
        <text x="460" y="278" class="jc-muted" font-size="9.5">质子数不同 → 元素种类不同</text>
        <text x="460" y="296" class="jc-muted" font-size="9.5">同位素中子数不同仍属同种元素</text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="418" height="246" rx="12" class="jc-stage" />
        <text x="30" y="98" class="jc-accent" font-size="12">书写规则：一个字母必须大写；两个字母「一大二小」</text>
        <g v-for="(s, i) in sampleSymbols" :key="s">
          <rect
            :x="30 + (i % 6) * 66"
            :y="118 + Math.floor(i / 6) * 74"
            width="58"
            height="60"
            rx="9"
            :class="i < symbolsLit ? 'jc-fill-accent' : 'jc-chip'"
          />
          <text :x="59 + (i % 6) * 66" :y="158 + Math.floor(i / 6) * 74" text-anchor="middle" class="jc-title" font-size="18" font-weight="700">{{ s }}</text>
        </g>
        <text x="30" y="286" class="jc-muted" font-size="10">错误示例：NA（应为 Na）、cl（应为 Cl）、CA（应为 Ca）</text>
        <rect x="446" y="70" width="200" height="246" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">符号的意义</text>
        <text x="460" y="126" class="jc-title" font-size="10.5">宏观意义</text>
        <text x="460" y="146" class="jc-txt" font-size="10">表示一种元素，如 O 表示氧元素</text>
        <text x="460" y="180" class="jc-title" font-size="10.5">微观意义</text>
        <text x="460" y="200" class="jc-txt" font-size="10">表示一个原子，如 O 表示一个氧原子</text>
        <text x="460" y="234" class="jc-title" font-size="10.5">前面加数字</text>
        <text x="460" y="254" class="jc-txt" font-size="10">2H 只表示 2 个氢原子（不再表示宏观意义）</text>
        <text x="460" y="286" class="jc-warn" font-size="10">切勿写成元素名称的拼音缩写</text>
      </g>

      <rect x="14" y="328" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">核心规律</text>
      <text x="28" y="368" class="jc-txt" font-size="11">元素是具有相同质子数（核电荷数）的一类原子的总称；质子数决定元素种类，最外层电子数决定元素的化学性质。</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">质子数 {{ demoZ }} → {{ demoEl.sym }} · 当前选中 {{ cur.sym }}（{{ cur.kind }}，{{ cur.val }}）· 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row"><b>元素信息：</b><span>{{ cur.z }} 号元素 {{ cur.name }}（{{ cur.sym }}），质子数 {{ cur.z }}，属于{{ cur.kind }}，常见化合价 {{ cur.val }}。</span></div>
    <div class="note">地壳中含量居前四位的元素依次是氧、硅、铝、铁（养闺女贴）；生物细胞中含量最多的是氧，其次是碳、氢、氮。物质由元素组成，分子由原子构成，注意「宏观讲组成、微观讲构成」。</div>
  </div>
</template>
