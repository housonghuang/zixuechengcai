<script setup lang="ts">
import { computed, ref } from 'vue'

type Stoma = 'open' | 'closed'
type ViewKey = 'plant' | 'stoma' | 'meaning'

const views: { key: ViewKey; name: string; desc: string }[] = [
  { key: 'plant', name: '整株运输', desc: '根毛吸收 → 导管向上运输 → 叶片气孔散失水蒸气' },
  { key: 'stoma', name: '气孔放大', desc: '气孔由两个保卫细胞围成，是蒸腾失水的门户与气体交换的窗口' },
  { key: 'meaning', name: '蒸腾意义', desc: '促进水分吸收与运输、降低叶片温度、参与生物圈水循环' }
]
const meanings = [
  { title: '促进吸水与运输', detail: '蒸腾拉力促进根吸收水分，带动水和无机盐沿导管向上运输。' },
  { title: '降低叶片温度', detail: '水变成水蒸气带走热量，避免强光下叶片被灼伤。' },
  { title: '参与水循环', detail: '蒸腾散失的水蒸气进入大气，参与生物圈的水循环。' }
]

const stoma = ref<Stoma>('open')
const view = ref<ViewKey>('plant')
const activeView = computed(() => views.find((v) => v.key === view.value)!)
const open = computed(() => stoma.value === 'open')

function reset() {
  stoma.value = 'open'
  view.value = 'plant'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">水的利用与散失：蒸腾作用</span>
      <span class="sub">切换气孔开闭与观察视角，观察根毛吸水、导管运输与水蒸气散失</span>
    </div>

    <div class="picks">
      <button type="button" :class="{ on: open }" @click="stoma = 'open'">气孔开放（保卫细胞吸水膨胀）</button>
      <button type="button" :class="{ on: !open }" @click="stoma = 'closed'">气孔闭合（保卫细胞失水收缩）</button>
    </div>
    <div class="picks">
      <button v-for="v in views" :key="v.key" type="button" :class="{ on: view === v.key }" @click="view = v.key">
        {{ v.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="根毛吸水与导管运输、保卫细胞围成的气孔开闭及蒸腾作用意义示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="wat-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-water)" />
        </marker>
        <marker id="wat-arrow-a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-amber)" />
        </marker>
      </defs>

      <!-- 左：主视图 -->
      <rect x="14" y="14" width="390" height="296" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">{{ activeView.name }} · 气孔{{ open ? '开放' : '闭合' }}</text>

      <!-- 整株运输 -->
      <g v-if="view === 'plant'">
        <rect x="28" y="238" width="362" height="52" class="soil-bg" />
        <line x1="28" y1="238" x2="390" y2="238" class="soil-line" />
        <path d="M204 238 L204 108" class="stem" />
        <path d="M204 238 q-28 10 -44 30 M204 238 q6 14 4 36 M204 238 q28 10 44 30" class="root" />
        <ellipse cx="152" cy="156" rx="44" ry="22" class="leaf" />
        <ellipse cx="256" cy="148" rx="44" ry="22" class="leaf" />
        <ellipse cx="204" cy="112" rx="34" ry="18" class="leaf" />
        <!-- 导管 -->
        <line x1="204" y1="232" x2="204" y2="116" class="xylem" />
        <!-- 根毛吸水箭头 -->
        <line x1="126" y1="272" x2="186" y2="250" class="water-line" marker-end="url(#wat-arrow)" />
        <line x1="282" y1="272" x2="222" y2="250" class="water-line" marker-end="url(#wat-arrow)" />
        <text x="72" y="278" class="water-txt" font-size="10">成熟区根毛吸水</text>
        <text x="214" y="196" class="water-txt" font-size="9.5">导管向上运输</text>
        <!-- 蒸腾失水 -->
        <g :opacity="open ? 1 : 0.12">
          <line x1="146" y1="136" x2="112" y2="82" class="vapor-line" marker-end="url(#wat-arrow)" />
          <line x1="262" y1="128" x2="296" y2="76" class="vapor-line" marker-end="url(#wat-arrow)" />
          <line x1="204" y1="94" x2="204" y2="54" class="vapor-line" marker-end="url(#wat-arrow)" />
          <text x="204" y="60" text-anchor="middle" class="water-txt" font-size="10.5">水蒸气散失（蒸腾作用）</text>
        </g>
        <text x="204" y="294" text-anchor="middle" class="txt" font-size="10">
          {{ open ? '气孔开放：水蒸气经气孔大量散失' : '气孔闭合：蒸腾作用几乎停止' }}
        </text>
      </g>

      <!-- 气孔放大 -->
      <g v-else-if="view === 'stoma'">
        <text x="209" y="66" text-anchor="middle" class="txt" font-size="10.5">
          {{ open ? '保卫细胞吸水膨胀 → 气孔张开' : '保卫细胞失水收缩 → 气孔闭合' }}
        </text>
        <!-- 两个保卫细胞 -->
        <path :d="open
          ? 'M205 110 Q140 120 140 190 Q140 250 205 256 Q175 220 175 184 Q175 148 205 110 Z'
          : 'M205 110 Q150 126 162 190 Q150 246 205 256 Q196 220 196 184 Q196 148 205 110 Z'"
          class="guard" />
        <path :d="open
          ? 'M213 110 Q278 120 278 190 Q278 250 213 256 Q243 220 243 184 Q243 148 213 110 Z'
          : 'M213 110 Q268 126 256 190 Q268 246 213 256 Q222 220 222 184 Q222 148 213 110 Z'"
          class="guard" />
        <g v-for="(cy, i) in [140, 168, 196, 224]" :key="i">
          <circle :cx="open ? 158 : 176" :cy="cy" r="4" class="chloro" />
          <circle :cx="open ? 260 : 242" :cy="cy" r="4" class="chloro" />
        </g>
        <text x="209" y="282" text-anchor="middle" class="accent" font-size="11">
          气孔（由两个保卫细胞围成）
        </text>
        <g v-if="open">
          <line x1="209" y1="180" x2="209" y2="96" class="vapor-line" marker-end="url(#wat-arrow)" />
          <text x="209" y="90" text-anchor="middle" class="water-txt" font-size="10">水蒸气散失</text>
          <line x1="120" y1="176" x2="178" y2="180" class="gas-line" marker-end="url(#wat-arrow-a)" />
          <text x="104" y="170" text-anchor="end" class="co2-txt" font-size="9.5">CO₂ 进入</text>
          <line x1="298" y1="176" x2="240" y2="180" class="gas-line" marker-end="url(#wat-arrow)" />
          <text x="314" y="170" class="o2-txt" font-size="9.5">O₂ 进出</text>
        </g>
        <text v-else x="209" y="306" text-anchor="middle" class="muted" font-size="9.5">
          夜间或严重缺水时气孔闭合，减少水分散失
        </text>
      </g>

      <!-- 蒸腾意义 -->
      <g v-else>
        <g v-for="(m, i) in meanings" :key="m.title">
          <rect x="30" :y="56 + i * 80" width="358" height="66" rx="10" class="mini" />
          <circle cx="58" :cy="89 + i * 80" r="16" class="icon" />
          <text x="58" :y="94 + i * 80" text-anchor="middle" class="ink" font-size="12">{{ i + 1 }}</text>
          <text x="86" :y="82 + i * 80" class="accent" font-size="11.5">{{ m.title }}</text>
          <text x="86" :y="104 + i * 80" class="txt" font-size="9.8">{{ m.detail }}</text>
        </g>
      </g>

      <!-- 右上：状态与去向 -->
      <rect x="416" y="14" width="230" height="296" rx="12" class="panel" />
      <text x="430" y="36" class="accent" font-size="13">水分去向与气孔</text>
      <text x="430" y="62" class="txt" font-size="10">根吸收的水分：</text>
      <text x="430" y="84" class="water-txt" font-size="10">绝大部分 → 蒸腾散失</text>
      <rect x="430" y="92" width="200" height="12" rx="6" class="bar-bg" />
      <rect x="430" y="92" width="180" height="12" rx="6" class="bar-fill" />
      <text x="430" y="124" class="txt" font-size="10">极少部分 → 光合作用等生命活动</text>
      <rect x="430" y="132" width="200" height="12" rx="6" class="bar-bg" />
      <rect x="430" y="132" :width="open ? 20 : 200" height="12" rx="6" class="bar-fill" :opacity="open ? 0.55 : 0.2" />
      <line x1="430" y1="160" x2="632" y2="160" class="line" />
      <text x="430" y="182" class="accent" font-size="11">气孔：{{ open ? '开放' : '闭合' }}</text>
      <text x="430" y="204" class="txt" font-size="10">由两个保卫细胞围成</text>
      <text x="430" y="224" class="txt" font-size="10">是蒸腾失水的「门户」</text>
      <text x="430" y="244" class="txt" font-size="10">也是气体交换的「窗口」</text>
      <text x="430" y="274" class="muted" font-size="9.5">移栽植物常剪去部分枝叶、</text>
      <text x="430" y="292" class="muted" font-size="9.5">遮阴以降低蒸腾、提高成活率</text>

      <!-- 底部 -->
      <rect x="14" y="320" width="632" height="88" rx="12" class="panel" />
      <text x="28" y="342" class="accent" font-size="11.5">{{ activeView.name }}：{{ activeView.desc }}</text>
      <text x="28" y="368" class="txt" font-size="10.5">
        水分由成熟区根毛吸收，经导管向上运输，绝大部分通过叶片气孔以水蒸气形式散失，这就是蒸腾作用。
      </text>
      <text x="28" y="392" class="title-txt" font-size="10.5">
        {{ open ? '保卫细胞吸水膨胀时气孔张开，蒸腾作用增强。' : '保卫细胞失水收缩时气孔闭合，水分散失减少。' }}
      </text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">气孔：{{ open ? '开放' : '闭合' }} · 视角：{{ activeView.name }}</span>
    </div>

    <div class="row">
      <b>判读：</b>
      <span>气孔由两个保卫细胞围成；{{ open ? '气孔开放，水蒸气大量散失，促进水分吸收与运输并降低叶温。' : '气孔闭合，减少水分散失，同时气体交换也减弱。' }}</span>
    </div>
    <div class="note">蒸腾作用能促进根对水分的吸收和水、无机盐的运输，降低叶片温度，并参与生物圈的水循环；移栽时剪枝、遮阴可减弱蒸腾。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.mini { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.2; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.ink { fill: var(--jb2-ink); }
.water-txt { fill: var(--jb2-water); }
.co2-txt { fill: var(--jb2-co2); }
.o2-txt { fill: var(--jb2-oxygen); }
.soil-bg { fill: var(--jb2-soil); opacity: 0.3; }
.soil-line { stroke: var(--jb2-soil); stroke-width: 2; }
.stem { fill: none; stroke: var(--jb2-green); stroke-width: 4; stroke-linecap: round; }
.root { fill: none; stroke: var(--jb2-soil); stroke-width: 2; stroke-linecap: round; }
.leaf { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.6; }
.xylem { stroke: var(--jb2-cyan); stroke-width: 3; stroke-dasharray: 6 4; }
.water-line { stroke: var(--jb2-water); stroke-width: 2.4; }
.vapor-line { stroke: var(--jb2-water); stroke-width: 2.4; stroke-dasharray: 5 3; }
.gas-line { stroke: var(--jb2-amber); stroke-width: 2; }
.guard { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 2; }
.chloro { fill: var(--jb2-green); }
.icon { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.4; }
.bar-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.bar-fill { fill: var(--jb2-water); }
.line { stroke: var(--jb2-border); stroke-width: 1.3; }
</style>
