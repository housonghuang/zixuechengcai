<script setup lang="ts">
import { computed, ref } from 'vue'

type SeedKey = 'bean' | 'corn'
type PartKey = '胚芽' | '胚轴' | '胚根' | '子叶' | '胚乳'
type CoverKey = 'naked' | 'covered'

const seeds: { key: SeedKey; name: string }[] = [
  { key: 'bean', name: '菜豆种子（双子叶）' },
  { key: 'corn', name: '玉米种子（单子叶）' }
]
const parts: PartKey[] = ['胚芽', '胚轴', '胚根', '子叶', '胚乳']

const seed = ref<SeedKey>('bean')
const part = ref<PartKey>('子叶')
const cover = ref<CoverKey>('covered')

const partInfo: Record<PartKey, string> = {
  胚芽: '发育成茎和叶；胚芽、胚轴、胚根、子叶共同组成胚，胚是新植物的幼体。',
  胚轴: '发育成连接根和茎的部分；菜豆和玉米种子中都有胚轴。',
  胚根: '种子萌发时最先突破种皮，发育成根。',
  子叶: '菜豆种子有 2 片肥厚子叶，营养物质主要储存在子叶中；玉米种子只有 1 片子叶，主要转运营养。',
  胚乳: '玉米种子中发达，营养物质（富含淀粉）主要储存在胚乳中，滴加碘液会变蓝；菜豆种子成熟后通常无胚乳。'
}

const coverText = computed(() =>
  cover.value === 'naked'
    ? '裸子植物：种子裸露，外面没有果皮包被。松的球果由鳞片组成，鳞片不是果皮，所以球果不是果实；银杏的“白果”也是种子。代表：松、杉、柏、银杏、苏铁。'
    : '被子植物：种子外面有果皮包被，种子和果皮共同构成果实。果皮能保护种子并帮助传播。代表：桃、李、苹果、水稻、玉米、向日葵；一粒玉米其实是一个果实。'
)
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">种子植物：菜豆种子与玉米种子</span>
      <span class="sub">比较剖面结构、辨认胚的各部分，并切换裸子植物与被子植物的果皮包被</span>
    </div>

    <div class="picks">
      <button v-for="s in seeds" :key="s.key" :class="{ on: seed === s.key }" @click="seed = s.key">
        {{ s.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="p in parts" :key="p" :class="{ on: part === p }" @click="part = p">
        标注：{{ p }}
      </button>
    </div>
    <div class="picks">
      <button :class="{ on: cover === 'naked' }" @click="cover = 'naked'">裸子植物 · 种子裸露</button>
      <button :class="{ on: cover === 'covered' }" @click="cover = 'covered'">被子植物 · 有果皮包被</button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="菜豆种子与玉米种子纵剖面结构及裸子植物、被子植物种子包被对比示意图">
      <rect x="0" y="0" width="660" height="420" class="jb-bg" />
      <text x="330" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        种子结构剖面（点击图中结构可高亮）· 当前标注：{{ part }}
      </text>

      <!-- 菜豆种子 -->
      <g class="pick-panel" @click="seed = 'bean'">
        <rect x="14" y="34" width="306" height="234" rx="12" class="jb-panel" :class="{ sel: seed === 'bean' }" />
        <text x="167" y="55" text-anchor="middle" class="jb-accent" font-size="13">菜豆种子剖面</text>
        <text x="167" y="70" text-anchor="middle" class="jb-text" font-size="10">种皮 + 胚（子叶 2 片）</text>
        <!-- 种皮 -->
        <path d="M78 152 q-14 -54 46 -64 q44 -8 80 12 q38 22 36 66 q-2 44 -42 56 q-48 12 -86 -8 q-32 -18 -34 -62 z" class="seed-coat" />
        <!-- 两片子叶 -->
        <path d="M92 148 q-4 -42 40 -50 q38 -4 62 18 q-26 24 -26 58 q0 30 24 44 q-42 6 -72 -14 q-28 -18 -28 -56 z" class="cotyledon" :class="{ on: part === '子叶' }" @click.stop="part = '子叶'" />
        <path d="M112 148 q4 -42 48 -44 q38 0 64 24 q24 24 20 54 q-4 30 -34 40 q-34 10 -62 -12 q-36 -26 -36 -62 z" class="cotyledon back" :class="{ on: part === '子叶' }" @click.stop="part = '子叶'" />
        <!-- 胚芽 -->
        <path d="M180 118 q-14 -18 -4 -28 q8 -6 14 8 q10 -14 18 -6 q6 8 -6 18 q12 0 12 10 q-2 10 -18 10" class="embryo" :class="{ on: part === '胚芽' }" @click.stop="part = '胚芽'" />
        <!-- 胚轴 -->
        <path d="M184 128 q4 16 2 28" class="embryo thick" :class="{ on: part === '胚轴' }" @click.stop="part = '胚轴'" />
        <!-- 胚根 -->
        <path d="M186 156 q14 12 10 30 q-4 12 -16 14" class="embryo thick" :class="{ on: part === '胚根' }" @click.stop="part = '胚根'" />
        <!-- 标注 -->
        <line x1="192" y1="98" x2="248" y2="92" class="jb-line" />
        <text x="252" y="95" class="jb-text" font-size="10">胚芽</text>
        <line x1="188" y1="142" x2="248" y2="140" class="jb-line" />
        <text x="252" y="143" class="jb-text" font-size="10">胚轴</text>
        <line x1="194" y1="186" x2="248" y2="190" class="jb-line" />
        <text x="252" y="193" class="jb-text" font-size="10">胚根</text>
        <line x1="120" y1="178" x2="44" y2="206" class="jb-line" />
        <text x="24" y="220" class="jb-text" font-size="10">子叶（2 片）</text>
        <line x1="88" y1="104" x2="44" y2="100" class="jb-line" />
        <text x="24" y="94" class="jb-text" font-size="10">种皮</text>
        <text x="167" y="256" text-anchor="middle" class="jb-accent" font-size="10">营养主要储存在子叶中</text>
      </g>

      <!-- 玉米种子 -->
      <g class="pick-panel" @click="seed = 'corn'">
        <rect x="340" y="34" width="306" height="234" rx="12" class="jb-panel" :class="{ sel: seed === 'corn' }" />
        <text x="493" y="55" text-anchor="middle" class="jb-accent" font-size="13">玉米种子纵剖面</text>
        <text x="493" y="70" text-anchor="middle" class="jb-text" font-size="10">果皮和种皮紧贴 + 胚乳 + 胚（子叶 1 片）</text>
        <!-- 外形 -->
        <path d="M468 82 q28 -8 54 0 q14 42 10 100 q-4 62 -38 78 q-34 -16 -38 -78 q-4 -58 12 -100 z" class="seed-coat" />
        <!-- 胚乳 -->
        <path d="M472 90 q24 -6 46 0 q12 40 8 94 q-4 56 -31 68 q-27 -12 -31 -68 q-4 -54 8 -94 z" class="endosperm" :class="{ on: part === '胚乳' }" @click.stop="part = '胚乳'" />
        <!-- 子叶（盾片） -->
        <path d="M470 116 q14 2 20 18 q6 34 2 68 q-12 12 -22 -4 q-8 -38 0 -82 z" class="scutellum" :class="{ on: part === '子叶' }" @click.stop="part = '子叶'" />
        <!-- 胚芽 -->
        <path d="M486 140 q-10 -14 -2 -22 q8 -4 12 8 q8 -10 14 -2 q4 8 -6 16" class="embryo" :class="{ on: part === '胚芽' }" @click.stop="part = '胚芽'" />
        <!-- 胚轴 -->
        <path d="M492 148 q2 16 0 28" class="embryo thick" :class="{ on: part === '胚轴' }" @click.stop="part = '胚轴'" />
        <!-- 胚根 -->
        <path d="M492 176 q10 10 8 24 q-4 10 -14 10" class="embryo thick" :class="{ on: part === '胚根' }" @click.stop="part = '胚根'" />
        <line x1="502" y1="126" x2="576" y2="112" class="jb-line" />
        <text x="580" y="115" class="jb-text" font-size="10">胚芽</text>
        <line x1="494" y1="162" x2="576" y2="158" class="jb-line" />
        <text x="580" y="161" class="jb-text" font-size="10">胚轴</text>
        <line x1="502" y1="200" x2="576" y2="204" class="jb-line" />
        <text x="580" y="207" class="jb-text" font-size="10">胚根</text>
        <line x1="474" y1="160" x2="414" y2="170" class="jb-line" />
        <text x="356" y="174" class="jb-text" font-size="10">子叶（1 片）</text>
        <line x1="526" y1="120" x2="576" y2="84" class="jb-line" />
        <text x="580" y="87" class="jb-text" font-size="10">胚乳</text>
        <line x1="512" y1="88" x2="576" y2="66" class="jb-line" />
        <text x="580" y="69" class="jb-text" font-size="9.5">果皮和种皮</text>
        <text x="493" y="256" text-anchor="middle" class="jb-accent" font-size="10">营养主要储存在胚乳中（滴碘液变蓝）</text>
      </g>

      <!-- 裸子 / 被子切换 -->
      <rect x="14" y="280" width="632" height="128" rx="12" class="jb-panel" />
      <text x="26" y="300" class="jb-accent" font-size="12">
        {{ cover === 'naked' ? '裸子植物：种子裸露，无果皮包被' : '被子植物：种子外有果皮包被，形成果实' }}
      </text>

      <template v-if="cover === 'naked'">
        <!-- 松球果鳞片与裸露种子 -->
        <g v-for="(y, i) in [320, 344, 368, 388]" :key="i">
          <path :d="`M70 ${y - 10} q44 -14 88 0 q-44 18 -88 0 z`" class="scale" />
          <circle :cx="114" :cy="y - 2" r="4" class="naked-seed" />
        </g>
        <path d="M114 306 q-40 46 0 90 q40 -44 0 -90 z" class="cone-outline" />
        <text x="114" y="406" text-anchor="middle" class="jb-text" font-size="9.5">松的球果（鳞片不是果皮）</text>
        <path d="M250 350 l70 0" class="arrow" />
        <path d="M312 344 l8 6 l-8 6" class="arrow" />
        <ellipse cx="380" cy="350" rx="18" ry="12" class="naked-seed big" />
        <text x="380" y="384" text-anchor="middle" class="jb-accent" font-size="11">裸露的种子</text>
        <text x="446" y="332" class="jb-text" font-size="11">没有果皮包被 → 不是果实</text>
        <text x="446" y="354" class="jb-text" font-size="11">代表：松、杉、柏、银杏、苏铁</text>
        <text x="446" y="380" class="jb-note-svg" font-size="10.5">“白果”（银杏）和松球果里的都是种子</text>
      </template>
      <template v-else>
        <!-- 桃果实剖面 -->
        <circle cx="140" cy="352" r="52" class="fruit-flesh" />
        <path d="M140 300 q10 -20 26 -20" class="jb-line" />
        <ellipse cx="140" cy="352" rx="24" ry="30" class="fruit-pit" />
        <ellipse cx="140" cy="352" rx="12" ry="17" class="naked-seed big" />
        <text x="140" y="404" text-anchor="middle" class="jb-text" font-size="9.5">果皮（果肉+硬核）包被种子</text>
        <path d="M250 350 l70 0" class="arrow" />
        <path d="M312 344 l8 6 l-8 6" class="arrow" />
        <text x="446" y="326" class="jb-accent" font-size="11">种子 + 果皮 = 果实</text>
        <text x="446" y="348" class="jb-text" font-size="11">果皮保护种子，也帮助传播</text>
        <text x="446" y="370" class="jb-text" font-size="11">代表：桃、李、苹果、玉米、水稻</text>
        <text x="446" y="392" class="jb-note-svg" font-size="10.5">一粒玉米是果实（果皮与种皮紧贴）</text>
      </template>
    </svg>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>当前结构：{{ part }}</b>
          <span class="jb-chip">{{ seed === 'bean' ? '菜豆种子' : '玉米种子' }}</span>
        </div>
        <p class="feature">{{ partInfo[part] }}</p>
        <table class="cmp">
          <thead><tr><th>比较</th><th>菜豆种子</th><th>玉米种子</th></tr></thead>
          <tbody>
            <tr><th>外层</th><td>种皮</td><td>果皮和种皮紧贴</td></tr>
            <tr><th>子叶</th><td>2 片</td><td>1 片</td></tr>
            <tr><th>营养储存</th><td>子叶</td><td>胚乳</td></tr>
          </tbody>
        </table>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>{{ cover === 'naked' ? '裸子植物' : '被子植物' }}</b></div>
        <p class="feature">{{ coverText }}</p>
        <p class="jb-note">
          <b>关键点：</b>胚由胚芽、胚轴、胚根、子叶四部分组成，是新植物的幼体、种子的主要部分；裸子与被子植物的根本区别只看<b>种子外有无果皮包被</b>。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>先切换菜豆/玉米，再点选胚芽、胚轴、胚根、子叶或胚乳观察图中高亮，最后切换裸子/被子植物比较果皮包被。</p>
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
.jb-panel.sel { stroke: #fbbf24; stroke-width: 2.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #94a3b8; stroke-width: 1.2; fill: none; }
.pick-panel { cursor: pointer; }
.seed-coat { fill: #78350f; stroke: #fbbf24; stroke-width: 2; }
.cotyledon { fill: #166534; stroke: #4ade80; stroke-width: 1.8; cursor: pointer; }
.cotyledon.back { fill: #14532d; opacity: 0.85; }
.cotyledon.on, .endosperm.on, .scutellum.on, .embryo.on { fill: #f59e0b; stroke: #fde68a; stroke-width: 2.6; }
.endosperm { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 1.4; cursor: pointer; }
.scutellum { fill: #0e7490; stroke: #67e8f9; stroke-width: 1.4; cursor: pointer; }
.embryo { fill: #4ade80; stroke: #bbf7d0; stroke-width: 1.2; cursor: pointer; }
.embryo.thick { fill: none; stroke: #4ade80; stroke-width: 4; stroke-linecap: round; }
.scale { fill: #78350f; stroke: #fbbf24; stroke-width: 1.2; }
.cone-outline { fill: none; stroke: #d97706; stroke-width: 1.5; stroke-dasharray: 4 3; }
.naked-seed { fill: #fbbf24; stroke: #fde68a; stroke-width: 1; }
.naked-seed.big { fill: #f59e0b; stroke: #fde68a; stroke-width: 2; }
.arrow { fill: none; stroke: #fbbf24; stroke-width: 2.2; stroke-linecap: round; }
.fruit-flesh { fill: #9f1239; stroke: #fb7185; stroke-width: 2; }
.fruit-pit { fill: #78350f; stroke: #fbbf24; stroke-width: 2; }
.jb-note-svg { fill: #fde68a; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.cmp { width: 100%; border-collapse: collapse; margin-top: 9px; font-size: 11px; }
.cmp th, .cmp td { border: 1px solid #334155; padding: 5px 4px; text-align: center; }
.cmp th { background: #172554; color: #93c5fd; }
.cmp td { color: #cbd5e1; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
