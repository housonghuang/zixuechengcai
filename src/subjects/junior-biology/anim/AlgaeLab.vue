<script setup lang="ts">
import { computed, ref } from 'vue'

type PlantKey = 'algae' | 'moss' | 'fern'
type AspectKey = 'shape' | 'organs' | 'tissue' | 'repro' | 'air'

const plants: { key: PlantKey; name: string; ex: string }[] = [
  { key: 'algae', name: '藻类植物', ex: '衣藻、水绵、海带、紫菜' },
  { key: 'moss', name: '苔藓植物', ex: '葫芦藓、墙藓、地钱' },
  { key: 'fern', name: '蕨类植物', ex: '肾蕨、贯众、满江红、桫椤' }
]
const aspects: { key: AspectKey; name: string }[] = [
  { key: 'shape', name: '形态对比' },
  { key: 'organs', name: '根·茎·叶' },
  { key: 'tissue', name: '输导组织' },
  { key: 'repro', name: '生殖方式' },
  { key: 'air', name: '苔藓叶与空气' }
]

const active = ref<PlantKey>('moss')
const aspect = ref<AspectKey>('shape')

const rows = [
  {
    key: 'algae' as PlantKey,
    name: '藻类植物',
    home: '大多在水中，少数在潮湿处',
    organs: '无根、茎、叶的分化',
    tissue: '无输导组织',
    repro: '孢子繁殖',
    special: '海带的“叶状体”“固着器”不是真正的叶和根；释放的氧气是大气氧的重要来源'
  },
  {
    key: 'moss' as PlantKey,
    name: '苔藓植物',
    home: '阴湿的陆地',
    organs: '有茎、叶，无真正的根（仅假根）',
    tissue: '无输导组织',
    repro: '孢子繁殖',
    special: '叶只有一层细胞，二氧化硫等有毒气体可从背、腹两面侵入，是监测空气污染的指示植物'
  },
  {
    key: 'fern' as PlantKey,
    name: '蕨类植物',
    home: '森林、山野的阴湿处',
    organs: '有真正的根、茎、叶',
    tissue: '有输导组织',
    repro: '孢子繁殖',
    special: '叶背有孢子囊群；古代蕨类植物的遗体经过漫长变化形成了今天的煤'
  }
]

const current = computed(() => rows.find((r) => r.key === active.value)!)
const aspectText = computed(() => {
  switch (aspect.value) {
    case 'shape':
      return '三类植物由简单到复杂、由水生到陆生：藻类没有根茎叶分化；苔藓有了茎和叶但植株矮小；蕨类有真正的根、茎、叶和输导组织，长得更高大。'
    case 'organs':
      return '看“根、茎、叶”：藻类全无；苔藓有茎、叶但只有固着用的假根；蕨类有真正的根、茎、叶。海带的“叶状体”和“固着器”都不是真正的叶和根。'
    case 'tissue':
      return '看“输导组织”：只有蕨类植物体内有输导组织，能把根吸收的水和无机盐运到植株各处；藻类和苔藓都没有输导组织，所以苔藓植株矮小且离不开阴湿环境。'
    case 'repro':
      return '藻类、苔藓、蕨类都不结种子，都靠孢子繁殖后代，统称为孢子植物。孢子只是一个生殖细胞，不是种子；蕨类的孢子囊群常排列在叶片背面。'
    case 'air':
      return '苔藓植物的叶只有一层细胞，二氧化硫等有毒气体能从叶片背、腹两面直接侵入细胞，因此它的生长状况能反映空气污染程度，是监测空气污染程度的指示植物。'
  }
})
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">藻类、苔藓植物和蕨类植物</span>
      <span class="sub">点击类群与比较项目，观察形态、根茎叶、输导组织与孢子繁殖的差异</span>
    </div>

    <div class="picks">
      <button v-for="p in plants" :key="p.key" :class="{ on: active === p.key }" @click="active = p.key">
        {{ p.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="a in aspects" :key="a.key" :class="{ on: aspect === a.key }" @click="aspect = a.key">
        {{ a.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 415" role="img" aria-label="藻类、苔藓植物和蕨类植物形态结构与生殖方式对比示意图">
      <rect x="0" y="0" width="660" height="415" class="jb-bg" />
      <text x="330" y="24" text-anchor="middle" class="jb-accent" font-size="13">
        三类孢子植物形态与结构对比 · 当前比较：{{ aspects.find((a) => a.key === aspect)!.name }}
      </text>

      <!-- 藻类 -->
      <g class="pick-panel" @click="active = 'algae'">
        <rect x="14" y="38" width="202" height="272" rx="12" class="jb-panel" :class="{ sel: active === 'algae' }" />
        <text x="115" y="60" text-anchor="middle" class="jb-accent" font-size="13">藻类植物</text>
        <text x="115" y="76" text-anchor="middle" class="jb-text" font-size="10">衣藻 · 水绵 · 海带</text>
        <path d="M26 104 q22 -8 44 0 t44 0 t44 0 t44 0" class="jb-line water" />
        <path d="M26 250 q22 -8 44 0 t44 0 t44 0 t44 0" class="jb-line water" />
        <!-- 衣藻 -->
        <circle cx="58" cy="134" r="15" class="org-green" :class="{ hi: aspect === 'organs' && active === 'algae' }" />
        <path d="M58 134 a10 10 0 0 1 10 -10" class="cup" />
        <circle cx="64" cy="127" r="2.2" class="jb-accent" />
        <path d="M46 122 q-10 -12 -16 -12 M50 120 q-4 -14 -10 -18" class="jb-line" />
        <text x="58" y="168" text-anchor="middle" class="jb-text" font-size="9">衣藻（单细胞）</text>
        <!-- 水绵 -->
        <path d="M104 124 q12 -14 24 0 t24 0 t24 0 t24 0" class="filament" />
        <path d="M104 124 q12 14 24 0 t24 0 t24 0 t24 0" class="filament" />
        <text x="164" y="166" text-anchor="middle" class="jb-text" font-size="9">水绵（螺旋叶绿体）</text>
        <!-- 海带 -->
        <path d="M115 275 q-4 -16 0 -26" class="jb-line" />
        <path d="M115 250 q-24 -20 -18 -46 q6 -18 18 -22 q12 4 18 22 q6 26 -18 46 z" class="org-brown" />
        <path d="M98 272 q8 -6 17 -4 q9 -2 17 4" class="jb-line thick" />
        <text x="115" y="292" text-anchor="middle" class="jb-text" font-size="9">固着器（非真根）</text>
        <text x="115" y="302" text-anchor="middle" class="jb-text" font-size="9">叶状体（非真叶）</text>
      </g>

      <!-- 苔藓植物 -->
      <g class="pick-panel" @click="active = 'moss'">
        <rect x="229" y="38" width="202" height="272" rx="12" class="jb-panel" :class="{ sel: active === 'moss' }" />
        <text x="330" y="60" text-anchor="middle" class="jb-accent" font-size="13">苔藓植物</text>
        <text x="330" y="76" text-anchor="middle" class="jb-text" font-size="10">葫芦藓 · 墙藓 · 地钱</text>
        <g v-for="(dx, i) in [-46, -22, 0, 22, 46]" :key="i">
          <path :d="`M${330 + dx} 268 q${dx * 0.25} -46 0 -92`" class="jb-line stem" />
          <path :d="`M${330 + dx} 220 q-16 -8 -20 -20 q16 2 20 14`" class="leaf" :class="{ on: aspect === 'air' }" />
          <path :d="`M${330 + dx} 220 q16 -8 20 -20 q-16 2 -20 14`" class="leaf" :class="{ on: aspect === 'air' }" />
          <path :d="`M${330 + dx} 194 q-14 -8 -16 -18 q14 2 16 12`" class="leaf" :class="{ on: aspect === 'air' }" />
          <path :d="`M${330 + dx} 194 q14 -8 16 -18 q-14 2 -16 12`" class="leaf" :class="{ on: aspect === 'air' }" />
          <path :d="`M${330 + dx} 268 q-10 12 -16 16 M${330 + dx} 268 q10 12 16 16`" class="rhizoid" />
        </g>
        <!-- 蒴柄与蒴囊 -->
        <path d="M330 176 q4 -28 0 -52" class="jb-line" />
        <ellipse cx="330" cy="116" rx="9" ry="13" class="capsule" :class="{ hi: aspect === 'repro' }" />
        <path d="M330 103 q8 -8 12 -4" class="jb-line" />
        <text x="352" y="116" class="jb-accent" font-size="9">蒴囊（产孢子）</text>
        <text x="330" y="298" text-anchor="middle" class="jb-text" font-size="9">假根（固着，无真根）</text>
        <text x="330" y="308" text-anchor="middle" class="jb-text" font-size="9">叶只有一层细胞</text>
      </g>

      <!-- 蕨类植物 -->
      <g class="pick-panel" @click="active = 'fern'">
        <rect x="444" y="38" width="202" height="272" rx="12" class="jb-panel" :class="{ sel: active === 'fern' }" />
        <text x="545" y="60" text-anchor="middle" class="jb-accent" font-size="13">蕨类植物</text>
        <text x="545" y="76" text-anchor="middle" class="jb-text" font-size="10">肾蕨 · 贯众 · 桫椤</text>
        <!-- 真根与地下茎 -->
        <path d="M545 272 q-22 16 -34 22 M545 272 q-6 20 -12 26 M545 272 q22 16 34 22 M545 272 q8 20 14 26" class="jb-line root" :class="{ hi: aspect === 'tissue' }" />
        <path d="M495 268 q50 -8 100 0" class="jb-line thick" />
        <text x="545" y="304" text-anchor="middle" class="jb-text" font-size="9">真根 · 地下茎 · 输导组织</text>
        <!-- 三片羽状叶 -->
        <g v-for="(frond, fi) in [
          { x: 545, top: 98, dir: 0 },
          { x: 500, top: 124, dir: -1 },
          { x: 590, top: 124, dir: 1 }
        ]" :key="fi">
          <path :d="`M545 266 Q${frond.x + frond.dir * 8} 180 ${frond.x} ${frond.top}`" class="jb-line stem" />
          <g v-for="(n, ni) in [0, 1, 2, 3, 4]" :key="ni">
            <ellipse
              :cx="frond.x + (frond.dir === 0 ? -1 : frond.dir) * (16 - ni * 1.5) - 10"
              :cy="frond.top + 18 + ni * 26"
              rx="12" ry="5.5"
              :transform="`rotate(-24 ${frond.x - 10} ${frond.top + 18 + ni * 26})`"
              class="fern-leaf"
            />
            <ellipse
              :cx="frond.x + 10"
              :cy="frond.top + 18 + ni * 26"
              rx="12" ry="5.5"
              :transform="`rotate(24 ${frond.x + 10} ${frond.top + 18 + ni * 26})`"
              class="fern-leaf"
            />
          </g>
        </g>
        <!-- 孢子囊群 -->
        <g v-if="aspect === 'repro' || active === 'fern'">
          <circle cx="527" cy="150" r="3" class="sorus" />
          <circle cx="562" cy="150" r="3" class="sorus" />
          <circle cx="527" cy="186" r="3" class="sorus" />
          <circle cx="562" cy="186" r="3" class="sorus" />
          <circle cx="527" cy="222" r="3" class="sorus" />
          <circle cx="562" cy="222" r="3" class="sorus" />
        </g>
        <text x="545" y="286" text-anchor="middle" class="jb-accent" font-size="9" v-if="aspect === 'repro'">
          叶背孢子囊群 → 孢子繁殖
        </text>
      </g>

      <!-- 比较维度标记 -->
      <g v-if="aspect === 'organs' || aspect === 'tissue' || aspect === 'repro'">
        <rect x="14" y="320" width="632" height="40" rx="10" class="jb-panel" />
        <text x="115" y="345" text-anchor="middle" class="jb-text" font-size="11">
          {{ aspect === 'organs' ? '无根、茎、叶分化' : aspect === 'tissue' ? '无输导组织' : '用孢子繁殖' }}
        </text>
        <text x="330" y="345" text-anchor="middle" class="jb-text" font-size="11">
          {{ aspect === 'organs' ? '有茎、叶，无真根（假根）' : aspect === 'tissue' ? '无输导组织' : '蒴囊内产生孢子' }}
        </text>
        <text x="545" y="345" text-anchor="middle" class="jb-text" font-size="11">
          {{ aspect === 'organs' ? '有真正的根、茎、叶' : aspect === 'tissue' ? '有输导组织' : '叶背孢子囊群产生孢子' }}
        </text>
      </g>

      <!-- 苔藓叶一层细胞与空气污染指示放大图 -->
      <g v-else-if="aspect === 'air'">
        <rect x="14" y="320" width="632" height="86" rx="10" class="jb-panel" />
        <text x="26" y="337" class="jb-accent" font-size="11">苔藓叶横切放大：只有一层细胞</text>
        <g v-for="(cx, i) in [180, 212, 244, 276, 308, 340, 372, 404]" :key="i">
          <rect :x="cx" y="350" width="28" height="18" rx="3" class="leaf-cell" />
          <circle :cx="cx + 14" :cy="359" r="3.2" class="chloroplast" />
        </g>
        <text x="292" y="346" text-anchor="middle" class="jb-text" font-size="9">上表面（背面）</text>
        <text x="292" y="382" text-anchor="middle" class="jb-text" font-size="9">下表面（腹面）</text>
        <g v-for="(x, i) in [200, 260, 320, 380]" :key="i">
          <path :d="`M${x} 322 l0 24`" class="pollute" />
          <path :d="`M${x - 4} 340 l4 6 l4 -6`" class="pollute" />
          <path :d="`M${x} 398 l0 -24`" class="pollute" />
          <path :d="`M${x - 4} 382 l4 -6 l4 6`" class="pollute" />
        </g>
        <text x="455" y="358" class="jb-text" font-size="10">SO₂ 等有毒气体从背、腹两面</text>
        <text x="455" y="374" class="jb-text" font-size="10">直接侵入细胞 → 监测空气污染的</text>
        <text x="455" y="390" class="jb-accent" font-size="11">指示植物</text>
      </g>

      <!-- 形态对比默认提示 -->
      <g v-else>
        <rect x="14" y="320" width="632" height="40" rx="10" class="jb-panel" />
        <text x="330" y="345" text-anchor="middle" class="jb-text" font-size="11">
          演化趋势：由水生到陆生、由简单到复杂（三者均为孢子植物，受精过程仍离不开水）
        </text>
      </g>
    </svg>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>当前类群：{{ current.name }}</b>
          <span class="jb-chip">代表：{{ plants.find((p) => p.key === active)!.ex }}</span>
        </div>
        <table class="cmp">
          <thead>
            <tr><th>项目</th><th>藻类</th><th>苔藓</th><th>蕨类</th></tr>
          </thead>
          <tbody>
            <tr :class="{ on: aspect === 'organs' }">
              <th>根·茎·叶</th><td>无分化</td><td>有茎叶、假根</td><td>真根、茎、叶</td>
            </tr>
            <tr :class="{ on: aspect === 'tissue' }">
              <th>输导组织</th><td>无</td><td>无</td><td>有</td>
            </tr>
            <tr :class="{ on: aspect === 'repro' }">
              <th>生殖方式</th><td>孢子</td><td>孢子</td><td>孢子</td>
            </tr>
          </tbody>
        </table>
        <p class="feature">{{ current.special }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>交互解读 · {{ aspects.find((a) => a.key === aspect)!.name }}</b></div>
        <p class="feature">{{ aspectText }}</p>
        <p class="jb-note">
          <b>易错提醒：</b>海带、紫菜没有根、茎、叶分化；苔藓只有假根且无输导组织；三类都用孢子繁殖，孢子不是种子。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>点击上方类群按钮或图中卡片切换观察对象，再点击比较维度按钮切换 SVG 中的结构标记与放大示意。</p>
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
.jb-line { stroke: #94a3b8; stroke-width: 1.4; fill: none; }
.jb-line.water { stroke: #38bdf8; opacity: 0.65; }
.jb-line.thick { stroke-width: 2.6; }
.jb-line.stem { stroke: #4ade80; stroke-width: 2.2; }
.jb-line.root { stroke: #fbbf24; stroke-width: 2; }
.jb-line.root.hi { stroke-width: 3.4; }
.pick-panel { cursor: pointer; }
.org-green { fill: #14532d; stroke: #4ade80; stroke-width: 2; }
.org-green.hi { stroke: #fbbf24; stroke-width: 3; }
.cup { fill: none; stroke: #86efac; stroke-width: 3; }
.filament { fill: none; stroke: #4ade80; stroke-width: 2; }
.org-brown { fill: #78350f; stroke: #fbbf24; stroke-width: 2; }
.leaf { fill: #166534; stroke: #4ade80; stroke-width: 1; }
.leaf.on { fill: #14532d; stroke: #fbbf24; stroke-width: 1.6; }
.rhizoid { fill: none; stroke: #a8a29e; stroke-width: 1; }
.capsule { fill: #7c2d12; stroke: #fbbf24; stroke-width: 1.6; }
.capsule.hi { stroke: #fde047; stroke-width: 3; }
.fern-leaf { fill: #14532d; stroke: #4ade80; stroke-width: 1; }
.sorus { fill: #fbbf24; }
.leaf-cell { fill: #14532d; stroke: #4ade80; stroke-width: 1.2; }
.chloroplast { fill: #86efac; }
.pollute { fill: none; stroke: #fb7185; stroke-width: 2; stroke-linecap: round; }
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
.cmp tr.on td { background: #422006; color: #fde68a; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
