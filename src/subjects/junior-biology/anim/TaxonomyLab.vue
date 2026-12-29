<script setup lang="ts">
import { computed, ref } from 'vue'

type ExampleKey = 'wolf' | 'peach'

interface Level {
  rank: string
  wolf: string
  peach: string
  wolfTrait: string
  peachTrait: string
  species: string
  common: string
  kinship: string
}

const levels: Level[] = [
  { rank: '界', wolf: '动物界', peach: '植物界', wolfTrait: '细胞无细胞壁、无叶绿体，摄取现成有机物', peachTrait: '细胞有细胞壁，绿色部分有叶绿体，能光合作用', species: '最多', common: '最少', kinship: '最远' },
  { rank: '门', wolf: '脊索动物门（脊椎动物亚门）', peach: '被子植物门', wolfTrait: '体内有由脊椎骨组成的脊柱', peachTrait: '种子外有果皮包被', species: '很多', common: '较少', kinship: '较远' },
  { rank: '纲', wolf: '哺乳纲', peach: '双子叶植物纲', wolfTrait: '体表被毛、体腔内有膈、胎生哺乳', peachTrait: '子叶 2 片，叶脉多为网状脉', species: '减少', common: '增多', kinship: '变近' },
  { rank: '目', wolf: '食肉目', peach: '蔷薇目', wolfTrait: '犬齿发达，以肉食为主；狼与虎同属此目', peachTrait: '桃与梅、李在蔷薇目下关系较近', species: '更少', common: '更多', kinship: '更近' },
  { rank: '科', wolf: '犬科', peach: '蔷薇科', wolfTrait: '吻部较长，四肢适于奔跑', peachTrait: '桃与梅、李同属蔷薇科，共同特征较多', species: '少', common: '多', kinship: '近' },
  { rank: '属', wolf: '犬属', peach: '桃属', wolfTrait: '与家犬、狐狸等有较近亲缘关系', peachTrait: '桃属植物具有共同的花、果实特征', species: '很少', common: '很多', kinship: '很近' },
  { rank: '种', wolf: '狼种', peach: '桃种', wolfTrait: '具有狼特有的形态与行为；狼与家犬同种，能繁殖产生有生殖能力的后代', peachTrait: '具有桃特有的特征；种是最基本的分类单位', species: '最少', common: '最多', kinship: '最近' }
]

const level = ref(6)
const example = ref<ExampleKey>('wolf')
const current = computed(() => levels[level.value])

const kinshipExamples = [
  { pair: '狼与家犬', rank: '种', text: '共同所属最低等级是种，共同特征最多，亲缘关系最近' },
  { pair: '狼与虎', rank: '目', text: '同属食肉目、哺乳纲，但不同科、不同属，亲缘关系较远' },
  { pair: '桃与玉米', rank: '门', text: '同属植物界，但桃是双子叶植物、玉米是单子叶植物，共同特征较少' }
]
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">从种到界：七个分类等级</span>
      <span class="sub">界、门、纲、目、科、属、种逐级点击，观察共同特征与亲缘关系的变化</span>
    </div>

    <div class="picks">
      <button :class="{ on: example === 'wolf' }" @click="example = 'wolf'">以狼为例</button>
      <button :class="{ on: example === 'peach' }" @click="example = 'peach'">以桃为例</button>
    </div>
    <div class="picks">
      <button v-for="(l, i) in levels" :key="l.rank" :class="{ on: level === i }" @click="level = i">
        {{ l.rank }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="界门纲目科属种七级分类阶梯、共同特征与亲缘关系变化及双名法示例">
      <rect x="0" y="0" width="660" height="420" class="jb-bg" />
      <text x="330" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        分类阶梯（大到小：界 → 门 → 纲 → 目 → 科 → 属 → 种）· 以{{ example === 'wolf' ? '狼' : '桃' }}为例
      </text>

      <!-- 左侧阶梯 -->
      <g v-for="(l, i) in levels" :key="l.rank" class="level-row" @click="level = i">
        <rect :x="20 + i * 16" :y="38 + i * 50" :width="334 - i * 32" :height="40" rx="9"
          class="step-bg" :class="{ on: level === i }" />
        <text :x="32 + i * 16" :y="64 + i * 50" class="jb-accent" font-size="14" font-weight="700">{{ l.rank }}</text>
        <text :x="62 + i * 16" :y="64 + i * 50" class="jb-text" font-size="11">
          {{ example === 'wolf' ? l.wolf : l.peach }}
        </text>
        <text :x="342 - i * 16" :y="64 + i * 50" text-anchor="end" class="jb-text" font-size="9.5">
          种类{{ l.species }} · 共同特征{{ l.common }}
        </text>
      </g>

      <!-- 右侧：当前层级解读 -->
      <rect x="376" y="38" width="270" height="210" rx="12" class="jb-panel" />
      <text x="390" y="60" class="jb-accent" font-size="13">
        {{ current.rank }}：{{ example === 'wolf' ? current.wolf : current.peach }}
      </text>
      <text x="390" y="86" class="jb-text" font-size="10.5">层级特征：</text>
      <text x="390" y="106" class="jb-text" font-size="10.5">
        {{ example === 'wolf' ? current.wolfTrait : current.peachTrait }}
      </text>
      <text x="390" y="138" class="jb-text" font-size="10.5">包含生物种类：{{ current.species }}</text>
      <text x="390" y="160" class="jb-text" font-size="10.5">共同特征：{{ current.common }}</text>
      <text x="390" y="182" class="jb-text" font-size="10.5">亲缘关系：{{ current.kinship }}</text>
      <!-- 趋势条 -->
      <text x="390" y="212" class="jb-accent" font-size="10">逐级向下（界 → 种）：</text>
      <rect x="390" y="220" width="110" height="7" rx="3" class="bar-bg" />
      <rect x="390" y="220" :width="110 - level * 14" height="7" rx="3" class="bar-species" />
      <text x="506" y="227" class="jb-text" font-size="9">种类减少</text>
      <rect x="390" y="234" width="110" height="7" rx="3" class="bar-bg" />
      <rect x="390" y="234" :width="16 + level * 15" height="7" rx="3" class="bar-common" />
      <text x="506" y="241" class="jb-text" font-size="9">共同特征增多</text>

      <!-- 双名法 -->
      <rect x="14" y="260" width="632" height="148" rx="12" class="jb-panel" />
      <text x="28" y="282" class="jb-accent" font-size="12">双名法（瑞典植物学家林奈创立）</text>
      <line x1="28" y1="290" x2="630" y2="290" class="jb-line" />
      <text x="28" y="316" class="binomial" font-size="20"><tspan font-style="italic">Oryza</tspan> <tspan font-style="italic">sativa</tspan> L.</text>
      <text x="250" y="306" class="jb-text" font-size="10.5"><tspan class="jb-accent">Oryza</tspan> 是属名（在前，首字母大写，拉丁文）</text>
      <text x="250" y="328" class="jb-text" font-size="10.5"><tspan class="jb-accent">sativa</tspan> 是种加词（在后，字母小写，拉丁文）</text>
      <text x="250" y="350" class="jb-text" font-size="10.5">L. 为命名人林奈的缩写；印刷时学名通常用斜体</text>
      <text x="28" y="380" class="jb-note-svg" font-size="10.5">
        判断亲缘关系：看两种生物共同所属的最低分类等级——等级越低（越接近“种”），亲缘关系越近
      </text>
      <text x="28" y="399" class="jb-text" font-size="10">
        狼与家犬同种，狼与虎同食肉目；同种的生物一定同属、同科、同目、同纲、同门、同界
      </text>
    </svg>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>{{ current.rank }}级：{{ example === 'wolf' ? current.wolf : current.peach }}</b>
          <span class="jb-chip">{{ current.kinship }}</span>
        </div>
        <p class="feature">{{ example === 'wolf' ? current.wolfTrait : current.peachTrait }}</p>
        <p class="feature">
          <b>规律：</b>分类单位越大，包含的生物种类越多，生物之间的共同特征越少，亲缘关系越远；分类单位越小，包含种类越少，共同特征越多，亲缘关系越近。
        </p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>亲缘关系判断与双名法</b></div>
        <table class="cmp">
          <thead><tr><th>比较</th><th>共同最低等级</th><th>结论</th></tr></thead>
          <tbody>
            <tr v-for="k in kinshipExamples" :key="k.pair">
              <th>{{ k.pair }}</th><td>{{ k.rank }}</td><td>{{ k.text }}</td>
            </tr>
          </tbody>
        </table>
        <p class="jb-note">
          <b>双名法：</b>由林奈创立，学名＝属名＋种加词，均用拉丁文，属名首字母大写、种加词小写，印刷用斜体。种是最基本的分类单位。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>点击阶梯中任意等级（或用上方按钮）查看共同特征、种类数量与亲缘关系变化；切换“以狼为例 / 以桃为例”比较不同生物的分类位置。</p>
  </div>
</template>

<style scoped>
.player { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 16px; margin: 20px 0; color: #e2e8f0; }
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #475569; stroke-width: 1.2; fill: none; }
.level-row { cursor: pointer; }
.step-bg { fill: #0f172a; stroke: #334155; stroke-width: 1.3; }
.step-bg.on { fill: #172554; stroke: #fbbf24; stroke-width: 2.4; }
.bar-bg { fill: #1e293b; stroke: #334155; stroke-width: 1; }
.bar-species { fill: #38bdf8; }
.bar-common { fill: #4ade80; }
.binomial { fill: #7dd3fc; font-family: Georgia, serif; }
.jb-note-svg { fill: #fde68a; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.feature b { color: #93c5fd; }
.cmp { width: 100%; border-collapse: collapse; margin-top: 9px; font-size: 10.5px; }
.cmp th, .cmp td { border: 1px solid #334155; padding: 5px 4px; text-align: left; }
.cmp th { background: #172554; color: #93c5fd; }
.cmp td { color: #cbd5e1; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
