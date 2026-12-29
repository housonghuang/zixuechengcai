<script setup lang="ts">
import { computed, ref } from 'vue'

const levels = ['细胞', '组织', '器官', '植物体'] as const
const tissues = [
  { name: '分生组织', desc: '细胞小、细胞壁薄、细胞核大，具有很强的分裂能力，能不断产生新细胞。' },
  { name: '保护组织', desc: '覆盖在植物体表面，具有保护内部柔嫩部分的功能，如表皮。' },
  { name: '营养组织', desc: '细胞壁薄、液泡较大，能储藏营养物质；含叶绿体的营养组织还能进行光合作用。' },
  { name: '输导组织', desc: '导管运输水和无机盐，筛管运输有机物，贯穿植物体各处。' },
  { name: '机械组织', desc: '细胞壁厚，对植物体起支撑和保护作用。' }
]
const organs = [
  { name: '根', kind: '营养器官', desc: '吸收水和无机盐，固定植物体。', x: 200, y: 306 },
  { name: '茎', kind: '营养器官', desc: '支撑植物体，输导水和有机物。', x: 200, y: 232 },
  { name: '叶', kind: '营养器官', desc: '光合作用的主要器官，制造有机物。', x: 152, y: 200 },
  { name: '花', kind: '生殖器官', desc: '与果实和种子的形成有直接关系。', x: 200, y: 128 },
  { name: '果实', kind: '生殖器官', desc: '保护种子，帮助种子传播。', x: 252, y: 196 },
  { name: '种子', kind: '生殖器官', desc: '萌发形成新植株，繁殖后代。', x: 252, y: 130 }
]

const level = ref(0)
const tissue = ref(0)
const organ = ref('叶')
const showCompare = ref(true)
const activeOrgan = computed(() => organs.find((o) => o.name === organ.value)!)
const progressPct = computed(() => ((level.value + 1) / levels.length) * 100)
function reset() {
  level.value = 0
  tissue.value = 0
  organ.value = '叶'
  showCompare.value = true
}
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">植物体的结构层次</span>
      <span class="sub">细胞 → 组织 → 器官 → 植物体；与动物体对比，植物体没有「系统」这一层次</span>
    </div>

    <div class="picks">
      <button v-for="(lv, i) in levels" :key="lv" :class="{ on: level === i }" @click="level = i">{{ lv }}</button>
      <span class="jb-sep"></span>
      <button :class="{ on: showCompare }" @click="showCompare = !showCompare">{{ showCompare ? '隐藏动物体对比' : '对比动物体（无系统）' }}</button>
      <template v-if="level === 1">
        <button v-for="(t, i) in tissues" :key="t.name" :class="{ on: tissue === i }" @click="tissue = i">{{ t.name }}</button>
      </template>
      <template v-else-if="level >= 2">
        <button v-for="o in organs" :key="o.name" :class="{ on: organ === o.name }" @click="organ = o.name; if (level < 3) level = 2">{{ o.name }}</button>
      </template>
    </div>

    <svg viewBox="0 0 660 400" role="img" aria-label="植物体结构层次、五种组织、六大器官及与动物体无系统对比示意图">
      <rect x="0" y="0" width="660" height="400" class="jb-bg" />

      <!-- 顶部植物体层次流程 -->
      <g v-for="(lv, i) in levels" :key="lv">
        <rect :x="20 + i * 152" y="16" width="126" height="42" rx="10" :class="['jb-level', { on: level === i }]" @click="level = i" />
        <text :x="83 + i * 152" y="43" text-anchor="middle" :class="level === i ? 'jb-accent' : 'jb-text'" font-size="13">{{ lv }}</text>
        <text v-if="i < 3" :x="154 + i * 152" y="43" text-anchor="middle" class="jb-accent" font-size="14">→</text>
      </g>
      <rect x="520" y="20" width="120" height="34" rx="9" class="jb-badge" />
      <text x="580" y="42" text-anchor="middle" class="jb-accent" font-size="11">植物体无系统</text>

      <!-- 左侧主图 -->
      <rect x="14" y="72" width="430" height="294" rx="12" class="jb-panel" />
      <text x="28" y="94" class="jb-accent" font-size="13">{{ levels[level] }}层次示意</text>

      <!-- 细胞 -->
      <template v-if="level === 0">
        <rect x="132" y="124" width="200" height="176" rx="14" class="jb-wall" />
        <rect x="140" y="132" width="184" height="160" rx="10" class="jb-cyto" />
        <ellipse cx="234" cy="216" rx="62" ry="56" class="jb-vacuole" />
        <circle cx="176" cy="172" r="22" class="jb-nucleus" />
        <ellipse cx="290" cy="164" rx="13" ry="8" class="jb-chloroplast" />
        <text x="229" y="340" text-anchor="middle" class="jb-text" font-size="10.5">植物细胞是植物体结构和功能的基本单位</text>
      </template>

      <!-- 组织 -->
      <template v-else-if="level === 1">
        <g v-for="(t, i) in tissues" :key="t.name" :class="['jb-tissue', { on: tissue === i }]" @click="tissue = i">
          <rect :x="28 + (i % 3) * 136" :y="114 + Math.floor(i / 3) * 116" width="128" height="100" rx="10" class="jb-quote" />
          <text :x="92 + (i % 3) * 136" :y="136 + Math.floor(i / 3) * 116" text-anchor="middle" class="jb-accent" font-size="10.5">{{ t.name }}</text>
          <circle v-if="i === 0" :cx="92 + (i % 3) * 136" :cy="178 + Math.floor(i / 3) * 116" r="18" class="jb-cell-block" />
          <path v-else-if="i === 1" :d="`M${48 + (i % 3) * 136} ${188 + Math.floor(i / 3) * 116} L${136 + (i % 3) * 136} ${188 + Math.floor(i / 3) * 116}`" class="jb-protect" />
          <ellipse v-else-if="i === 2" :cx="92 + (i % 3) * 136" :cy="178 + Math.floor(i / 3) * 116" rx="30" ry="20" class="jb-chloroplast" />
          <path v-else-if="i === 3" :d="`M${50 + (i % 3) * 136} ${192 + Math.floor(i / 3) * 116} L${134 + (i % 3) * 136} ${156 + Math.floor(i / 3) * 116} M${50 + (i % 3) * 136} ${162 + Math.floor(i / 3) * 116} L${134 + (i % 3) * 136} ${194 + Math.floor(i / 3) * 116}`" class="jb-vessel" />
          <rect v-else :x="62 + (i % 3) * 136" :y="156 + Math.floor(i / 3) * 116" width="60" height="40" rx="5" class="jb-fiber-block" />
        </g>
        <text x="229" y="352" text-anchor="middle" class="jb-text" font-size="10.5">细胞分化形成组织：分生、保护、营养、输导、机械组织</text>
      </template>

      <!-- 器官 / 植物体：整株植物 + 高亮所选器官 -->
      <template v-else>
        <g :class="{ dim: level === 3 }">
          <!-- 根 -->
          <path d="M200 282 Q196 318 184 344 M200 282 Q204 320 218 344 M200 282 L200 350 M200 292 Q176 306 166 326 M200 292 Q224 306 234 326" :class="['jb-root', { on: organ === '根' && level === 2 }]" />
          <!-- 茎 -->
          <path d="M200 284 L200 156" :class="['jb-stem', { on: organ === '茎' && level === 2 }]" />
          <!-- 叶 -->
          <path d="M200 226 Q156 226 130 194 Q160 174 200 214 Z" :class="['jb-leaf', { on: organ === '叶' && level === 2 }]" />
          <path d="M200 206 Q244 200 272 174 Q240 154 200 196 Z" :class="['jb-leaf', { on: organ === '叶' && level === 2 }]" />
          <!-- 花 -->
          <g :class="{ on: organ === '花' && level === 2 }">
            <g v-for="(a, i) in [0, 60, 120, 180, 240, 300]" :key="i">
              <ellipse cx="200" cy="112" rx="11" ry="20" :transform="`rotate(${a} 200 134)`" class="jb-petal" />
            </g>
            <circle cx="200" cy="134" r="11" class="jb-accent-fill" />
          </g>
          <!-- 果实与种子 -->
          <ellipse cx="256" cy="234" rx="18" ry="22" :class="['jb-fruit', { on: organ === '果实' && level === 2 }]" />
          <ellipse cx="258" cy="158" rx="10" ry="14" :class="['jb-seed', { on: organ === '种子' && level === 2 }]" />
          <!-- 器官标签 -->
          <g v-if="level === 2" class="jb-labels">
            <text x="164" y="332" :class="activeOrgan.name === '根' ? 'jb-accent' : 'jb-text'" font-size="10">根</text>
            <text x="210" y="266" :class="activeOrgan.name === '茎' ? 'jb-accent' : 'jb-text'" font-size="10">茎</text>
            <text x="126" y="182" :class="activeOrgan.name === '叶' ? 'jb-accent' : 'jb-text'" font-size="10">叶</text>
            <text x="164" y="104" :class="activeOrgan.name === '花' ? 'jb-accent' : 'jb-text'" font-size="10">花</text>
            <text x="280" y="238" :class="activeOrgan.name === '果实' ? 'jb-accent' : 'jb-text'" font-size="10">果实</text>
            <text x="274" y="150" :class="activeOrgan.name === '种子' ? 'jb-accent' : 'jb-text'" font-size="10">种子</text>
          </g>
        </g>
        <text x="229" y="356" text-anchor="middle" class="jb-text" font-size="10.5">
          {{ level === 2 ? `${activeOrgan.name}（${activeOrgan.kind}）：${activeOrgan.desc}` : '绿色开花植物体由根、茎、叶、花、果实、种子六大器官直接构成' }}
        </text>
      </template>

      <!-- 右侧：与动物体对比 -->
      <rect x="456" y="72" width="190" height="294" rx="12" class="jb-panel" />
      <text x="470" y="96" class="jb-accent" font-size="12">结构层次对比</text>
      <template v-if="showCompare">
        <rect x="468" y="110" width="166" height="86" rx="9" class="jb-quote" />
        <text x="480" y="132" class="jb-accent" font-size="11">动物体</text>
        <text x="480" y="154" class="jb-text" font-size="9.5">细胞 → 组织 → 器官</text>
        <text x="480" y="176" class="jb-text" font-size="9.5">→ 系统 → 动物体</text>
        <rect x="468" y="208" width="166" height="86" rx="9" :class="['jb-quote', { on: true }]" />
        <text x="480" y="230" class="jb-accent" font-size="11">植物体</text>
        <text x="480" y="252" class="jb-text" font-size="9.5">细胞 → 组织 → 器官</text>
        <text x="480" y="274" class="jb-accent" font-size="9.5">→ 植物体（无系统）</text>
      </template>
      <template v-else>
        <rect x="468" y="110" width="166" height="128" rx="9" class="jb-quote" />
        <text x="480" y="134" class="jb-accent" font-size="11">
          {{ level === 1 ? tissues[tissue].name : level >= 2 ? activeOrgan.name + '（' + activeOrgan.kind + '）' : '植物细胞' }}
        </text>
        <text x="480" y="158" class="jb-text" font-size="9.5">{{ level === 1 ? tissues[tissue].desc.slice(0, 15) : level >= 2 ? activeOrgan.desc.slice(0, 15) : '细胞壁、液泡、叶绿体' }}</text>
        <text x="480" y="178" class="jb-text" font-size="9.5">{{ level === 1 ? tissues[tissue].desc.slice(15, 30) : level >= 2 ? activeOrgan.desc.slice(15, 30) : '构成植物体基本单位' }}</text>
        <text x="480" y="198" class="jb-text" font-size="9.5">{{ level === 1 ? tissues[tissue].desc.slice(30, 45) : '' }}</text>
        <text x="480" y="218" class="jb-text" font-size="9.5">{{ level === 1 ? tissues[tissue].desc.slice(45, 60) : '' }}</text>
      </template>
      <text x="470" y="322" class="jb-note-svg" font-size="10">六大器官：</text>
      <text x="470" y="340" class="jb-text" font-size="9.5">营养器官：根、茎、叶</text>
      <text x="470" y="356" class="jb-text" font-size="9.5">生殖器官：花、果实、种子</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-chip" @click="level = (level + 1) % levels.length">下一层次 →</button>
      <button class="jb-chip" @click="reset">重置</button>
      <span class="jb-readout">{{ level + 1 }} / 4 层次</span>
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ level === 1 ? tissues[tissue].name : level >= 2 ? activeOrgan.name : '植物细胞' }}</b><span class="jb-chip static">{{ levels[level] }}层次</span></div>
        <p class="jb-text">
          <template v-if="level === 0">植物细胞是植物体结构和功能的基本单位，具有细胞壁、液泡，绿色部分细胞还有叶绿体。</template>
          <template v-else-if="level === 1">{{ tissues[tissue].desc }}</template>
          <template v-else-if="level === 2">{{ activeOrgan.name }}属于{{ activeOrgan.kind }}，{{ activeOrgan.desc }}绿色开花植物有根、茎、叶、花、果实、种子六大器官。</template>
          <template v-else>绿色开花植物体由六大器官直接构成：根、茎、叶是营养器官，花、果实、种子是生殖器官；各器官相互配合完成生命活动。</template>
        </p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>与动物体的关键区别</b><span class="jb-chip static">中考常考</span></div>
        <p class="jb-text">动物体：细胞 → 组织 → 器官 → <b>系统</b> → 动物体；植物体：细胞 → 组织 → 器官 → 植物体，<b>没有系统</b>这一结构层次。</p>
        <p class="jb-note">植物的五大组织是分生组织、保护组织、营养组织、输导组织、机械组织；动物的四大组织是上皮、肌肉、神经、结缔组织，注意区分。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.player {
  --jb-bg: #0b1220; --jb-panel: #0f172a; --jb-text: #e2e8f0;
  --jb-accent: #fbbf24; --jb-line: #334155;
  background: #1e293b; border: 1px solid #334155; border-radius: 16px;
  padding: 16px; margin: 20px 0; color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.jb-sep { width: 1px; height: 18px; background: #334155; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #334155; stroke-width: 1.2; }
.jb-level { fill: #111c33; stroke: #334155; stroke-width: 1.4; cursor: pointer; }
.jb-level.on { fill: #172554; stroke: #3b82f6; stroke-width: 2.4; }
.jb-badge { fill: #422006; stroke: #fbbf24; stroke-width: 1.5; }
.jb-wall { fill: #1e293b; stroke: #86efac; stroke-width: 9; }
.jb-cyto { fill: #12243a; }
.jb-vacuole { fill: #0e2a3a; stroke: #7dd3fc; stroke-width: 2.5; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 2; }
.jb-chloroplast { fill: #14532d; stroke: #4ade80; stroke-width: 2; }
.jb-tissue { cursor: pointer; }
.jb-quote { fill: #111c33; stroke: #334155; stroke-width: 1.2; }
.jb-quote.on { fill: #422006; stroke: #fbbf24; stroke-width: 2.4; }
.jb-tissue.on .jb-quote { fill: #172554; stroke: #3b82f6; stroke-width: 2.4; }
.jb-cell-block { fill: #312e81; stroke: #a78bfa; stroke-width: 2; }
.jb-protect { stroke: #86efac; stroke-width: 6; stroke-linecap: round; }
.jb-vessel { stroke: #38bdf8; stroke-width: 3; }
.jb-fiber-block { fill: #334155; stroke: #94a3b8; stroke-width: 2; }
.jb-root { fill: none; stroke: #d97706; stroke-width: 4; stroke-linecap: round; }
.jb-root.on, .jb-stem.on, .jb-leaf.on { stroke: #fbbf24; stroke-width: 8; }
.jb-stem { fill: none; stroke: #4ade80; stroke-width: 6; stroke-linecap: round; }
.jb-leaf { fill: #14532d; stroke: #4ade80; stroke-width: 2; }
.jb-petal { fill: #831843; stroke: #f472b6; stroke-width: 1.5; }
.jb-accent-fill { fill: #fbbf24; }
.jb-fruit { fill: #7c2d12; stroke: #fb923c; stroke-width: 2; }
.jb-fruit.on, .jb-seed.on { stroke: #fbbf24; stroke-width: 5; }
.jb-seed { fill: #422006; stroke: #fbbf24; stroke-width: 2; }
.jb-note-svg { fill: #fbbf24; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin-top: 10px; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 12px; font-size: 12px; cursor: pointer; }
.jb-chip.static { cursor: default; font-size: 10.5px; padding: 2px 8px; color: #7dd3fc; border-color: #0e7490; background: #0e2a3a; }
.jb-readout { font-size: 11.5px; color: #94a3b8; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info p { margin: 7px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.jb-info p b { color: #93c5fd; }
.jb-note { margin: 8px 0 0; font-size: 11.5px; color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; line-height: 1.7; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
