<script setup lang="ts">
import { computed, ref } from 'vue'

type ZoneKey = 'mature' | 'elongation' | 'meristem' | 'cap'
type TopicKey = 'root' | 'bud' | 'nitrogen' | 'phosphorus' | 'potassium'

const zones: { key: ZoneKey; name: string; cell: string; func: string; y: number; h: number }[] = [
  { key: 'mature', name: '成熟区（根毛区）', cell: '表皮细胞向外突起形成根毛', func: '吸收水分和无机盐的主要部位；内部有导管运输水和无机盐。', y: 62, h: 70 },
  { key: 'elongation', name: '伸长区', cell: '细胞迅速伸长，体积增大', func: '下部细胞较小，越向上细胞越大，是根伸长最快的部位。', y: 132, h: 54 },
  { key: 'meristem', name: '分生区', cell: '细胞小、壁薄、核大、排列紧密', func: '具有很强的分裂能力，不断分裂增加细胞数量。', y: 186, h: 44 },
  { key: 'cap', name: '根冠', cell: '细胞较大、排列不整齐', func: '位于根尖最前端，起保护作用，帮助根向土中伸展。', y: 230, h: 36 }
]
const topics: { key: TopicKey; name: string; title: string; lines: string[]; tip: string }[] = [
  {
    key: 'root', name: '根为什么能长长', title: '根的生长依靠两个区',
    lines: ['分生区：细胞分裂 → 细胞数量增多', '伸长区：细胞伸长 → 细胞体积增大', '成熟区根毛吸收水分和无机盐'],
    tip: '根的生长一方面靠分生区细胞分裂增加数量，另一方面靠伸长区细胞体积增大。'
  },
  {
    key: 'bud', name: '枝条由芽发育成', title: '芽发育成枝条',
    lines: ['幼叶 → 叶', '芽轴 → 茎', '芽原基 → 芽', '木本植物茎加粗靠形成层细胞不断分裂'],
    tip: '枝条是芽发育成的；木本植物茎能逐年加粗，是因为形成层细胞能不断分裂。'
  },
  {
    key: 'nitrogen', name: '缺氮', title: '含氮的无机盐',
    lines: ['促进细胞分裂和生长，使枝叶繁茂', '缺氮：植株矮小瘦弱，叶片发黄', '应合理施肥，不能过量'],
    tip: '植物生长需要量最多的是含氮、磷、钾的无机盐。'
  },
  {
    key: 'phosphorus', name: '缺磷', title: '含磷的无机盐',
    lines: ['促进幼苗发育和花的开放', '使果实、种子提早成熟', '缺磷：植株特别矮小，根系不发达'],
    tip: '缺磷时根系发育不良、叶片暗绿，果实和种子成熟推迟。'
  },
  {
    key: 'potassium', name: '缺钾', title: '含钾的无机盐',
    lines: ['使茎秆健壮，促进淀粉的形成', '缺钾：茎秆软弱，容易倒伏', '叶片边缘和尖端呈褐色并焦枯'],
    tip: '钾肥能增强抗倒伏能力，促进有机物运输与淀粉形成。'
  }
]

const zone = ref<ZoneKey>('meristem')
const topic = ref<TopicKey>('root')
const activeZone = computed(() => zones.find((z) => z.key === zone.value)!)
const activeTopic = computed(() => topics.find((t) => t.key === topic.value)!)

function reset() {
  zone.value = 'meristem'
  topic.value = 'root'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">植株的生长：根尖与枝条的发育</span>
      <span class="sub">点选根尖四区观察细胞特点，切换生长主题看根伸长、芽发育与氮磷钾的作用</span>
    </div>

    <div class="picks">
      <button v-for="z in zones" :key="z.key" type="button" :class="{ on: zone === z.key }" @click="zone = z.key">
        {{ z.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="t in topics" :key="t.key" type="button" :class="{ on: topic === t.key }" @click="topic = t.key">
        {{ t.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="根尖四区结构、细胞特点与枝条发育及无机盐作用示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />

      <!-- 左：根尖纵切 -->
      <rect x="14" y="14" width="334" height="296" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">根尖纵切 · 由下至上四区</text>

      <!-- 土壤背景 -->
      <rect x="28" y="52" width="150" height="240" rx="6" class="soil-bg" />
      <text x="34" y="66" class="muted" font-size="9">土壤</text>

      <!-- 四区高亮与轮廓 -->
      <g v-for="z in zones" :key="z.key" class="clickable" @click="zone = z.key">
        <rect x="72" :y="z.y" width="62" :height="z.h" class="zone-bg" :class="{ on: zone === z.key }" />
        <line x1="138" :y1="z.y" x2="162" :y2="z.y + z.h / 2" class="leader" />
        <text x="168" :y="z.y + z.h / 2 + 3" :class="zone === z.key ? 'accent' : 'txt'" font-size="10">
          {{ z.name }}
        </text>
      </g>
      <path d="M72 62 L134 62 L134 230 Q122 266 103 266 Q84 266 72 230 Z" class="root-shape" />
      <path d="M72 62 L72 50 M134 62 L134 50" class="root-shape" />

      <!-- 根毛 -->
      <g v-for="i in 6" :key="i">
        <path :d="`M72 ${74 + i * 10} q-14 -3 -20 -7`" class="root-hair" />
        <path :d="`M134 ${74 + i * 10} q14 -3 20 -7`" class="root-hair" />
      </g>
      <!-- 细胞示意 -->
      <g v-for="i in 4" :key="i">
        <rect x="84" :y="142 + i * 12" width="38" height="9" rx="3" class="cell" />
      </g>
      <g v-for="i in 3" :key="i">
        <circle :cx="88 + i * 16" cy="206" r="6" class="cell" />
        <circle :cx="88 + i * 16" cy="220" r="6" class="cell" />
      </g>
      <g v-for="i in 4" :key="i">
        <circle :cx="82 + i * 13" :cy="242 + (i % 2) * 10" r="5" class="cap-cell" />
      </g>

      <!-- 放大细胞框 -->
      <rect x="218" y="178" width="116" height="114" rx="10" class="zoom" />
      <text x="276" y="196" text-anchor="middle" class="title-txt" font-size="10">{{ activeZone.name }}</text>
      <g v-if="zone === 'mature'">
        <rect x="252" y="212" width="48" height="36" rx="6" class="cell" />
        <path d="M252 228 q-20 -6 -28 -14 M300 228 q20 -6 28 -14" class="root-hair" />
        <circle cx="276" cy="230" r="5" class="nucleus" />
        <text x="276" y="266" text-anchor="middle" class="txt" font-size="9">表皮细胞 → 根毛</text>
        <text x="276" y="282" text-anchor="middle" class="muted" font-size="8.5">扩大吸收面积</text>
      </g>
      <g v-else-if="zone === 'elongation'">
        <rect x="244" y="206" width="64" height="62" rx="6" class="cell" />
        <circle cx="276" cy="237" r="6" class="nucleus" />
        <text x="276" y="282" text-anchor="middle" class="txt" font-size="9">细胞迅速伸长</text>
      </g>
      <g v-else-if="zone === 'meristem'">
        <rect v-for="i in 4" :key="i" :x="242 + (i % 2) * 34" :y="206 + Math.floor(i / 2) * 26"
          width="30" height="22" rx="3" class="cell" />
        <circle cx="257" cy="217" r="4" class="nucleus" />
        <circle cx="291" cy="243" r="4" class="nucleus" />
        <text x="276" y="282" text-anchor="middle" class="txt" font-size="9">细胞小、分裂旺盛</text>
      </g>
      <g v-else>
        <circle cx="258" cy="226" r="11" class="cap-cell" />
        <circle cx="288" cy="232" r="12" class="cap-cell" />
        <circle cx="274" cy="248" r="10" class="cap-cell" />
        <text x="276" y="282" text-anchor="middle" class="txt" font-size="9">保护根尖分生区</text>
      </g>

      <!-- 右上：生长主题 -->
      <rect x="360" y="14" width="286" height="296" rx="12" class="panel" />
      <text x="374" y="36" class="accent" font-size="13">{{ activeTopic.title }}</text>

      <g v-if="topic === 'root'">
        <rect x="376" y="54" width="118" height="92" rx="9" class="mini" />
        <text x="435" y="74" text-anchor="middle" class="title-txt" font-size="10.5">分生区</text>
        <g v-for="i in 4" :key="i">
          <circle :cx="410 + (i % 2) * 48" :cy="96 + Math.floor(i / 2) * 24" r="9" class="cell" />
        </g>
        <text x="435" y="140" text-anchor="middle" class="txt" font-size="9">细胞分裂：数量↑</text>
        <rect x="510" y="54" width="118" height="92" rx="9" class="mini" />
        <text x="569" y="74" text-anchor="middle" class="title-txt" font-size="10.5">伸长区</text>
        <rect x="548" y="88" width="42" height="32" rx="6" class="cell" />
        <line x1="548" y1="104" x2="548" y2="88" class="grow-arrow" />
        <line x1="590" y1="104" x2="590" y2="88" class="grow-arrow" />
        <text x="569" y="140" text-anchor="middle" class="txt" font-size="9">细胞伸长：体积↑</text>
      </g>

      <g v-else-if="topic === 'bud'">
        <!-- 芽与枝条 -->
        <path d="M424 194 L424 104" class="branch" />
        <path d="M424 150 q-34 -18 -46 -42 q32 0 46 42" class="leaf" />
        <path d="M424 130 q34 -18 46 -42 q-32 0 -46 42" class="leaf" />
        <path d="M424 106 q-14 -30 0 -46 q16 16 0 46" class="bud-shape" />
        <text x="376" y="230" class="txt" font-size="9.5">幼叶 → 叶</text>
        <text x="376" y="248" class="txt" font-size="9.5">芽轴 → 茎</text>
        <text x="376" y="266" class="txt" font-size="9.5">芽原基 → 芽</text>
        <text x="376" y="288" class="accent" font-size="9.5">木本茎加粗：形成层细胞分裂</text>
      </g>

      <g v-else>
        <!-- 缺素症状植株 -->
        <rect x="376" y="54" width="254" height="132" rx="9" class="mini" />
        <path d="M502 172 L502 92" class="branch" :class="{ weak: topic === 'potassium' }" />
        <path d="M502 148 q-28 -14 -38 -32 q26 -2 38 32" class="leaf" :class="{ deficient: topic === 'nitrogen' }" />
        <path d="M502 132 q28 -14 38 -32 q-26 -2 -38 32" class="leaf" :class="{ deficient: topic === 'nitrogen' }" />
        <path d="M502 106 q-18 -16 -22 -30 q18 2 22 30" class="leaf" :class="{ deficient: topic === 'nitrogen' }" />
        <path d="M502 172 q-18 8 -24 20 M502 172 q2 10 0 22 M502 172 q18 8 24 20" class="root"
          :class="{ tiny: topic === 'phosphorus' }" />
        <text x="502" y="212" text-anchor="middle" class="accent" font-size="10.5">{{ activeTopic.name }}症状示意</text>
      </g>

      <g v-for="(line, i) in activeTopic.lines" :key="i">
        <circle cx="378" :cy="238 + i * 21" r="3" :fill="i === 0 ? 'var(--jb2-green)' : 'var(--jb2-amber)'" />
        <text x="388" :y="242 + i * 21" class="txt" font-size="10">{{ line }}</text>
      </g>

      <!-- 底部读数 -->
      <rect x="14" y="320" width="632" height="88" rx="12" class="panel" />
      <text x="28" y="342" class="accent" font-size="11.5">当前选中：{{ activeZone.name }} · {{ activeZone.cell }}</text>
      <text x="28" y="364" class="txt" font-size="10.5">{{ activeZone.func }}</text>
      <text x="28" y="390" class="title-txt" font-size="10.5">{{ activeTopic.tip }}</text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">根尖：{{ activeZone.name }} · 主题：{{ activeTopic.name }}</span>
    </div>

    <div class="row">
      <b>要点：</b>
      <span>{{ activeZone.func }} {{ activeTopic.tip }}</span>
    </div>
    <div class="note">根尖四区由下至上依次是根冠、分生区、伸长区、成熟区；植物生长需要量最多的是含氮、磷、钾的无机盐，应合理施肥。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.mini { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.2; }
.zoom { fill: var(--jb2-panel); stroke: var(--jb2-accent-strong); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.soil-bg { fill: var(--jb2-soil); opacity: 0.25; }
.zone-bg { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; opacity: 0.45; }
.zone-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 2; opacity: 1; }
.root-shape { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.6; opacity: 0.85; }
.root-hair { fill: none; stroke: var(--jb2-green); stroke-width: 1.8; stroke-linecap: round; }
.cell { fill: var(--jb2-panel-alt); stroke: var(--jb2-green); stroke-width: 1.3; }
.cap-cell { fill: var(--jb2-amber-deep); stroke: var(--jb2-amber); stroke-width: 1.2; }
.nucleus { fill: var(--jb2-purple); }
.leader { stroke: var(--jb2-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.branch { fill: none; stroke: var(--jb2-soil); stroke-width: 3; stroke-linecap: round; }
.branch.weak { stroke: var(--jb2-amber-deep); stroke-dasharray: 5 3; }
.root { fill: none; stroke: var(--jb2-soil); stroke-width: 2; stroke-linecap: round; }
.root.tiny { stroke: var(--jb2-muted); stroke-width: 1.2; opacity: 0.6; }
.leaf { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.4; }
.leaf.deficient { fill: var(--jb2-amber); stroke: var(--jb2-amber-deep); }
.bud-shape { fill: var(--jb2-green); stroke: var(--jb2-green-deep); stroke-width: 1.4; }
.grow-arrow { stroke: var(--jb2-accent); stroke-width: 1.8; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
