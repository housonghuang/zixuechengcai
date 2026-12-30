<script setup lang="ts">
import { computed, ref } from 'vue'

type LayerKey = 'grain' | 'veg' | 'meat' | 'milk' | 'oil'
type SafetyKey = 'sprout' | 'mold' | 'expired' | 'wash' | 'separate'

interface Layer {
  key: LayerKey
  name: string
  level: string
  amount: string
  role: [string, string]
  color: string
  group: string
}
interface CaseItem {
  key: SafetyKey
  name: string
  safe: boolean
  reason: [string, string]
}

const layers: Layer[] = [
  { key: 'oil', name: '油脂类', level: '最少', amount: '烹调油、盐宜少', role: ['提供脂肪与储能', '过多易导致肥胖、高血压'], color: 'var(--jb2-amber-deep)', group: '少油少盐' },
  { key: 'milk', name: '奶类、豆类', level: '适量', amount: '每天饮奶、常吃豆制品', role: ['补钙与优质蛋白质', '有助骨骼和牙齿健康'], color: 'var(--jb2-cyan)', group: '奶蛋豆' },
  { key: 'meat', name: '鱼、禽、肉、蛋', level: '适量', amount: '鱼禽肉蛋轮换搭配', role: ['提供蛋白质和铁', '蛋白质是建造修复原料'], color: 'var(--jb2-rose)', group: '肉蛋鱼' },
  { key: 'veg', name: '蔬菜、水果', level: '较多', amount: '餐餐有蔬菜、天天吃水果', role: ['提供维生素和无机盐', '富含膳食纤维，助消化'], color: 'var(--jb2-green)', group: '蔬果' },
  { key: 'grain', name: '谷薯类', level: '最多', amount: '米饭、面食、薯类为主食', role: ['富含糖类，主要供能', '是全天的能量基础'], color: 'var(--jb2-amber)', group: '主食' }
]

const cases: CaseItem[] = [
  { key: 'sprout', name: '发芽马铃薯', safe: false, reason: ['发芽或变绿的马铃薯含龙葵素，', '有毒，不能食用。'] },
  { key: 'mold', name: '霉变花生/玉米', safe: false, reason: ['霉变食物含黄曲霉毒素，耐热且', '危害健康，不能食用或喂食。'] },
  { key: 'expired', name: '过期食品', safe: false, reason: ['超过保质期可能腐败变质，', '购买前看生产日期与保质期。'] },
  { key: 'wash', name: '清洗果蔬', safe: true, reason: ['蔬菜水果食用前充分洗净，', '必要时浸泡或削皮去残留。'] },
  { key: 'separate', name: '生熟分开', safe: true, reason: ['生熟案板刀具分开，肉蛋煮熟，', '防止病菌交叉污染。'] }
]

const layer = ref<LayerKey>('grain')
const safety = ref<SafetyKey>('wash')
const curLayer = computed(() => layers.find((l) => l.key === layer.value)!)
const curCase = computed(() => cases.find((c) => c.key === safety.value)!)

function layerPoints(index: number): string {
  const topW = 84 + index * 44
  const botW = topW + 36
  const y = 62 + index * 38
  const cx = 162
  return `${cx - topW / 2},${y} ${cx + topW / 2},${y} ${cx + botW / 2},${y + 34} ${cx - botW / 2},${y + 34}`
}
function reset() {
  layer.value = 'grain'
  safety.value = 'wash'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">合理营养与食品安全</span>
      <span class="sub">平衡膳食宝塔的层级搭配与常见食品安全判断</span>
    </div>

    <div class="picks">
      <button v-for="l in [...layers].reverse()" :key="l.key" :class="{ on: layer === l.key }" @click="layer = l.key">
        {{ l.name }}（{{ l.level }}）
      </button>
    </div>
    <div class="picks">
      <button v-for="c in cases" :key="c.key" :class="{ on: safety === c.key }" @click="safety = c.key">
        {{ c.safe ? '✓' : '✗' }} {{ c.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="平衡膳食宝塔五层搭配与食品安全判断示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">合理营养 = 全面而平衡｜一日三餐按时进餐，早中晚能量约 3 : 4 : 3</text>

      <rect x="12" y="32" width="300" height="272" rx="12" class="panel" />
      <text x="26" y="52" class="acc" font-size="12">平衡膳食宝塔（由下至上需求量递减）</text>
      <g v-for="(l, i) in layers" :key="l.key" class="tower" @click="layer = l.key">
        <polygon :points="layerPoints(i)" class="tower-layer" :class="[{ on: layer === l.key }, 'tower-fill-' + l.key]" />
        <text x="162" :y="82 + i * 38" text-anchor="middle" class="tower-txt" font-size="11">
          {{ l.name }} · {{ l.level }}
        </text>
      </g>
      <text x="26" y="292" class="muted" font-size="9.5">点击各层查看作用；不挑食、不偏食、不暴饮暴食</text>

      <rect x="324" y="32" width="324" height="272" rx="12" class="panel" />
      <text x="338" y="52" class="acc" font-size="12">一餐搭配 · 当前高亮：{{ curLayer.name }}</text>
      <g v-for="(g, i) in ['主食', '蔬果', '肉蛋鱼', '奶蛋豆', '少油少盐']" :key="g">
        <rect :x="338 + (i % 3) * 100" :y="64 + Math.floor(i / 3) * 58" width="92" height="48" rx="8"
          class="dish" :class="{ on: curLayer.group === g }" />
        <text :x="384 + (i % 3) * 100" :y="93 + Math.floor(i / 3) * 58" text-anchor="middle"
          :class="curLayer.group === g ? 'acc' : 't'" font-size="11">{{ g }}</text>
      </g>
      <rect x="338" y="188" width="296" height="44" rx="9" class="panel-alt" />
      <text x="350" y="206" class="acc" font-size="10.5">{{ curLayer.name }}：{{ curLayer.role[0] }}</text>
      <text x="350" y="224" class="t" font-size="10">{{ curLayer.role[1] }} · {{ curLayer.amount }}</text>

      <text x="338" y="254" class="acc" font-size="11.5">食品安全判断</text>
      <circle cx="352" cy="278" r="12" :class="curCase.safe ? 'safe' : 'unsafe'" />
      <text x="352" y="283" text-anchor="middle" class="badge-txt" font-size="13">{{ curCase.safe ? '✓' : '✗' }}</text>
      <text x="372" y="274" :class="curCase.safe ? 'ok-text' : 'bad-text'" font-size="11" font-weight="700">
        {{ curCase.name }}：{{ curCase.safe ? '可以（正确处理）' : '不可以食用' }}
      </text>
      <text x="372" y="290" class="muted" font-size="9.5">{{ curCase.reason[0] }}</text>

      <rect x="12" y="314" width="636" height="94" rx="12" class="panel" />
      <text x="26" y="334" class="acc" font-size="11.5">常见食品安全情境（点击切换）</text>
      <g v-for="(c, i) in cases" :key="c.key" class="case-chip" @click="safety = c.key">
        <rect :x="26 + i * 122" y="342" width="114" height="26" rx="8" class="chip-bg" :class="{ on: safety === c.key }" />
        <text :x="83 + i * 122" y="359" text-anchor="middle" :class="safety === c.key ? 'acc' : 't'" font-size="10">
          {{ c.safe ? '安全' : '危险' }}：{{ c.name }}
        </text>
      </g>
      <text x="26" y="390" class="t" font-size="10.5">{{ curCase.reason[0] }}{{ curCase.reason[1] }}</text>
    </svg>

    <div class="controls">
      <button class="ctrl primary" @click="reset">重置</button>
      <span class="readout">{{ curLayer.name }}（{{ curLayer.level }}）｜{{ curCase.name }}：{{ curCase.safe ? '做法正确' : '禁止食用' }}</span>
    </div>

    <div class="row">
      <b>要点：</b>按平衡膳食宝塔均衡摄取各类食物，一日三餐定时定量；不吃发芽马铃薯、霉变或过期食品，果蔬洗净、生熟分开。
      <span class="readout">{{ curCase.reason[1] }}</span>
    </div>
  </div>
</template>

<style scoped>
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
.ctrl { background: var(--jb2-bg); border: 1px solid var(--jb2-border); color: var(--jb2-text); border-radius: 9px; padding: 7px 14px; font-size: 12px; cursor: pointer; }
.ctrl.primary { background: var(--jb2-accent-strong); border-color: var(--jb2-accent-strong); color: var(--jb2-white); font-weight: 700; }
.readout { font-size: 12px; color: var(--jb2-muted); }
.bg { fill: var(--jb2-bg); }
.panel { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.panel-alt { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1; }
.t { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.acc { fill: var(--jb2-title); font-weight: 700; }
.tower, .case-chip { cursor: pointer; }
.tower-layer { opacity: 0.42; stroke: var(--jb2-border); stroke-width: 1.2; }
.tower-layer.on { opacity: 0.95; stroke: var(--jb2-title); stroke-width: 2.4; }
.tower-txt { fill: var(--jb2-text); font-weight: 700; }
.dish { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1.2; }
.dish.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 2; }
.safe { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.6; }
.unsafe { fill: var(--jb2-rose-deep); stroke: var(--jb2-rose); stroke-width: 1.6; }
.badge-txt { fill: var(--jb2-white); font-weight: 700; }
.ok-text { fill: var(--jb2-green); }
.bad-text { fill: var(--jb2-rose); }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.tower-fill-oil { fill: var(--jb2-amber-deep); }
.tower-fill-milk { fill: var(--jb2-cyan); }
.tower-fill-meat { fill: var(--jb2-rose); }
.tower-fill-veg { fill: var(--jb2-green); }
.tower-fill-grain { fill: var(--jb2-amber); }
</style>
