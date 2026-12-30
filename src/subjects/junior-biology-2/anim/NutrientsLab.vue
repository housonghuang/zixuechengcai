<script setup lang="ts">
import { computed, ref } from 'vue'

type NutrientKey = 'carb' | 'fat' | 'protein' | 'water' | 'salt' | 'vitamin'
type DefKey = 'va' | 'vc' | 'vd' | 'fe' | 'iodine'

interface Nutrient {
  key: NutrientKey
  name: string
  short: string
  bar: number
  color: string
  role: [string, string]
  source: [string, string]
  energy: string
  lack: string
}

const nutrients: Nutrient[] = [
  {
    key: 'carb', name: '糖类', short: '主要供能', bar: 1, color: 'var(--jb2-amber)',
    role: ['人体最重要的供能物质', '生命活动所需能量主要由它提供'],
    source: ['米饭、馒头、面条', '马铃薯、甘薯、甜食'],
    energy: '供能（约 55%～65% 能量来自糖类）', lack: '长期摄入不足会乏力、消瘦'
  },
  {
    key: 'fat', name: '脂肪', short: '备用能源', bar: 0.72, color: 'var(--jb2-amber-deep)',
    role: ['人体内重要的备用能源物质', '也参与构成细胞膜等结构'],
    source: ['食用油、坚果、肥肉', '蛋黄、奶制品'],
    energy: '供能（备用能源，过多易肥胖）', lack: '过少影响脂溶性维生素吸收'
  },
  {
    key: 'protein', name: '蛋白质', short: '建造修复', bar: 0.55, color: 'var(--jb2-rose)',
    role: ['建造和修复身体的重要原料', '生长发育、细胞更新都离不开它'],
    source: ['瘦肉、鱼、蛋、奶', '豆类及豆制品'],
    energy: '也能供能，但主要用途不是供能', lack: '不足会影响生长发育与组织修复'
  },
  {
    key: 'water', name: '水', short: '运输溶剂', bar: 0, color: 'var(--jb2-water)',
    role: ['细胞的主要组成成分', '运输养料与废物、调节体温'],
    source: ['饮用水、汤、粥', '蔬菜和水果中含量丰富'],
    energy: '不供能', lack: '缺水会影响各项生命活动'
  },
  {
    key: 'salt', name: '无机盐', short: '构成调节', bar: 0, color: 'var(--jb2-cyan)',
    role: ['构成组织与维持正常生理活动', '含钙、铁、碘、磷等'],
    source: ['奶、豆、瘦肉、海产品', '蔬菜、加碘盐'],
    energy: '不供能', lack: '缺钙佝偻病、缺铁贫血、缺碘甲状腺肿'
  },
  {
    key: 'vitamin', name: '维生素', short: '维持代谢', bar: 0, color: 'var(--jb2-green)',
    role: ['维持人体正常代谢和健康', '需求量小但作用重要'],
    source: ['新鲜蔬菜、水果', '动物肝脏、蛋奶、粗粮'],
    energy: '不供能', lack: '缺 A 夜盲、缺 C 坏血病、缺 D 佝偻病'
  }
]

const deficiencies: { key: DefKey; name: string; symptom: string; nutrient: NutrientKey; tip: string }[] = [
  { key: 'va', name: '缺维生素 A', symptom: '夜盲症', nutrient: 'vitamin', tip: '维生素 A 有助于维持正常视觉，缺乏时傍晚或暗处看不清；动物肝脏、胡萝卜中较丰富。' },
  { key: 'vc', name: '缺维生素 C', symptom: '坏血病', nutrient: 'vitamin', tip: '维生素 C 缺乏易出现牙龈出血、伤口愈合慢；新鲜蔬菜和水果中含量丰富。' },
  { key: 'vd', name: '缺维生素 D / 钙', symptom: '佝偻病', nutrient: 'vitamin', tip: '儿童缺钙或维生素 D 易患佝偻病，老年人易患骨质疏松；多晒太阳有助合成维生素 D。' },
  { key: 'fe', name: '缺铁', symptom: '缺铁性贫血', nutrient: 'salt', tip: '铁是血红蛋白的重要成分，缺铁会使红细胞运输氧的能力下降；瘦肉、动物肝脏含铁较多。' },
  { key: 'iodine', name: '缺碘', symptom: '地方性甲状腺肿', nutrient: 'salt', tip: '碘是合成甲状腺激素的原料，缺碘易患地方性甲状腺肿；食用加碘盐可预防。' }
]

const nutrient = ref<NutrientKey>('carb')
const deficiency = ref<DefKey>('va')
const cur = computed(() => nutrients.find((n) => n.key === nutrient.value)!)
const defCur = computed(() => deficiencies.find((d) => d.key === deficiency.value)!)

function pickDefense(key: DefKey) {
  deficiency.value = key
  nutrient.value = deficiencies.find((d) => d.key === key)!.nutrient
}
function reset() {
  nutrient.value = 'carb'
  deficiency.value = 'va'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">食物中的营养物质与作用</span>
      <span class="sub">六类营养物质的供能特点、食物来源与常见缺乏症</span>
    </div>

    <div class="picks">
      <button v-for="n in nutrients" :key="n.key" :class="{ on: nutrient === n.key }" @click="nutrient = n.key">
        {{ n.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="d in deficiencies" :key="d.key" :class="{ on: deficiency === d.key }" @click="pickDefense(d.key)">
        {{ d.name }} → {{ d.symptom }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="六类营养物质的供能柱状对比、主要作用与缺乏症示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">六大营养物质 · 糖类、脂肪、蛋白质供能，水、无机盐、维生素不供能</text>

      <rect x="12" y="32" width="278" height="272" rx="12" class="panel" />
      <text x="26" y="54" class="acc" font-size="12">六类营养物质（点击高亮）</text>
      <g v-for="(n, i) in nutrients" :key="n.key" :class="['row-item', { on: nutrient === n.key }]" @click="nutrient = n.key">
        <rect x="24" :y="62 + i * 39" width="254" height="34" rx="8" class="row-bg" :class="{ on: nutrient === n.key }" />
        <circle :cx="42" :cy="79 + i * 39" r="8" :class="'fill-' + n.key" />
        <text x="58" :y="83 + i * 39" class="t" font-size="11.5">{{ n.name }}</text>
        <rect x="112" :y="73 + i * 39" width="72" height="10" rx="5" class="bar-bg" />
        <rect v-if="n.bar > 0" x="112" :y="73 + i * 39" :width="72 * n.bar" height="10" rx="5" :class="'fill-' + n.key" />
        <text x="192" :y="83 + i * 39" class="muted" font-size="10">{{ n.short }}</text>
      </g>
      <text x="26" y="296" class="muted" font-size="9.5">柱状长度表示供能相对重要性（后三类不供能）</text>

      <rect x="302" y="32" width="346" height="272" rx="12" class="panel" />
      <text x="318" y="54" class="acc" font-size="12">当前聚焦：{{ cur.name }}</text>
      <circle cx="374" cy="136" r="50" class="plate" :class="'stroke-' + cur.key" />
      <circle cx="374" cy="136" :r="26 + cur.bar * 14" :class="'fill-' + cur.key" :opacity="0.28" />
      <text x="374" y="140" text-anchor="middle" :class="'fill-' + cur.key" font-size="16" font-weight="700">{{ cur.name }}</text>
      <text x="374" y="204" text-anchor="middle" class="muted" font-size="10">{{ cur.energy }}</text>

      <text x="446" y="92" class="acc" font-size="11">主要作用</text>
      <text x="446" y="112" class="t" font-size="10.5">{{ cur.role[0] }}</text>
      <text x="446" y="130" class="t" font-size="10.5">{{ cur.role[1] }}</text>
      <text x="446" y="164" class="acc" font-size="11">常见来源</text>
      <text x="446" y="184" class="t" font-size="10.5">{{ cur.source[0] }}</text>
      <text x="446" y="202" class="t" font-size="10.5">{{ cur.source[1] }}</text>

      <rect x="318" y="226" width="314" height="62" rx="9" class="panel-alt" />
      <text x="330" y="247" class="acc" font-size="10.5">合理营养：全面而平衡</text>
      <text x="330" y="268" class="t" font-size="10.5">{{ cur.lack }}</text>
      <text x="330" y="282" class="muted" font-size="9.5">不挑食、不偏食，一日三餐按时进餐</text>

      <rect x="12" y="314" width="636" height="94" rx="12" class="panel" />
      <text x="26" y="334" class="acc" font-size="11.5">常见缺乏症对照（点击切换）</text>
      <g v-for="(d, i) in deficiencies" :key="d.key" class="def-chip" @click="pickDefense(d.key)">
        <rect :x="26 + i * 122" y="342" width="114" height="26" rx="8" class="chip-bg" :class="{ on: deficiency === d.key }" />
        <text :x="83 + i * 122" y="359" text-anchor="middle" :class="deficiency === d.key ? 'acc' : 't'" font-size="10">
          {{ d.name }}
        </text>
      </g>
      <text x="26" y="390" class="t" font-size="10.5">{{ defCur.tip }}</text>
    </svg>

    <div class="controls">
      <button class="ctrl primary" @click="reset">重置</button>
      <span class="readout">当前：{{ cur.name }}｜{{ defCur.name }} 易患「{{ defCur.symptom }}」</span>
    </div>

    <div class="row">
      <b>要点：</b>糖类是主要供能物质，脂肪是备用能源，蛋白质是建造和修复身体的重要原料；水、无机盐、维生素不供能但不可或缺。
      <span class="readout">已选 {{ cur.name }} · {{ defCur.symptom }}</span>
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
.row-item, .def-chip { cursor: pointer; }
.row-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.row-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.bar-bg { fill: var(--jb2-border); }
.plate { fill: var(--jb2-panel-alt); stroke-width: 2.5; }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.fill-carb { fill: var(--jb2-amber); }
.fill-fat { fill: var(--jb2-amber-deep); }
.fill-protein { fill: var(--jb2-rose); }
.fill-water { fill: var(--jb2-water); }
.fill-salt { fill: var(--jb2-cyan); }
.fill-vitamin { fill: var(--jb2-green); }
.stroke-carb { stroke: var(--jb2-amber); }
.stroke-fat { stroke: var(--jb2-amber-deep); }
.stroke-protein { stroke: var(--jb2-rose); }
.stroke-water { stroke: var(--jb2-water); }
.stroke-salt { stroke: var(--jb2-cyan); }
.stroke-vitamin { stroke: var(--jb2-green); }
</style>
