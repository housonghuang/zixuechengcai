<script setup lang="ts">
import { computed, ref } from 'vue'

type PartKey = 'membrane' | 'cytoplasm' | 'nucleus' | 'mitochondria'
type ViewKey = 'animal' | 'compare'

const parts: { key: PartKey; name: string; func: string }[] = [
  { key: 'membrane', name: '细胞膜', func: '保护细胞，控制物质进出细胞；动物细胞最外层就是细胞膜，没有细胞壁。' },
  { key: 'cytoplasm', name: '细胞质', func: '细胞膜以内、细胞核以外的部分，可流动，内含线粒体等结构，是生命活动的重要场所。' },
  { key: 'nucleus', name: '细胞核', func: '含有遗传物质，是细胞生命活动的控制中心；人口腔上皮细胞用稀碘液染色后细胞核更清晰。' },
  { key: 'mitochondria', name: '线粒体', func: '呼吸作用的主要场所，为细胞生命活动提供能量；动、植物细胞都有。' }
]
const prepSteps = [
  { name: '擦', desc: '用洁净纱布将载玻片和盖玻片擦拭干净。' },
  { name: '滴', desc: '在载玻片中央滴一滴生理盐水，保持口腔上皮细胞的正常形态。' },
  { name: '刮', desc: '用凉开水漱净口腔，用消毒牙签在口腔内侧壁上轻刮几下。' },
  { name: '涂', desc: '把牙签上附有碎屑的一端在生理盐水中轻轻涂抹几下，使细胞分散开。' },
  { name: '盖', desc: '用镊子夹起盖玻片，一边先接触水滴再缓缓放下，避免产生气泡。' },
  { name: '染', desc: '在盖玻片一侧滴加稀碘液，给细胞染色。' },
  { name: '吸', desc: '在盖玻片另一侧用吸水纸吸引，使稀碘液浸润标本全部。' }
]

const active = ref<PartKey>('membrane')
const view = ref<ViewKey>('animal')
const step = ref(0)
const currentPart = computed(() => parts.find((p) => p.key === active.value)!)
const progressPct = computed(() => ((step.value + 1) / prepSteps.length) * 100)
function reset() {
  active.value = 'membrane'
  view.value = 'animal'
  step.value = 0
}
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">动物细胞的结构与临时装片</span>
      <span class="sub">人口腔上皮细胞结构、与植物细胞对比、制作临时装片七步法</span>
    </div>

    <div class="picks">
      <button v-for="p in parts" :key="p.key" :class="{ on: active === p.key }" @click="active = p.key">{{ p.name }}</button>
      <span class="jb-sep"></span>
      <button :class="{ on: view === 'animal' }" @click="view = 'animal'">动物细胞</button>
      <button :class="{ on: view === 'compare' }" @click="view = 'compare'">与植物细胞对比</button>
    </div>
    <div class="picks sub-picks">
      <button v-for="(s, i) in prepSteps" :key="s.name" :class="{ on: step === i }" @click="step = i">{{ s.name }}</button>
    </div>

    <svg viewBox="0 0 660 410" role="img" aria-label="动物细胞结构、动植物细胞对比与人口腔上皮细胞临时装片步骤示意图">
      <rect x="0" y="0" width="660" height="410" class="jb-bg" />
      <rect x="14" y="14" width="416" height="362" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">
        {{ view === 'animal' ? '人口腔上皮细胞（动物细胞）' : '动物细胞与植物细胞对比' }}
      </text>
      <text x="416" y="36" text-anchor="end" class="jb-text" font-size="10">点击结构查看功能</text>

      <!-- 单细胞放大视图 -->
      <template v-if="view === 'animal'">
        <g :class="['jb-part', { on: active === 'membrane' }]" @click="active = 'membrane'">
          <path d="M96 198 Q104 118 202 104 Q312 92 350 166 Q378 232 318 292 Q244 340 154 300 Q82 268 96 198 Z" class="jb-membrane" />
        </g>
        <g :class="['jb-part', { on: active === 'cytoplasm' }]" @click="active = 'cytoplasm'">
          <path d="M104 198 Q112 126 204 112 Q304 100 342 168 Q368 230 310 284 Q240 330 158 292 Q92 262 104 198 Z" class="jb-cyto" />
        </g>
        <g :class="['jb-part', { on: active === 'mitochondria' }]" @click="active = 'mitochondria'">
          <g v-for="(m, i) in [{x: 146, y: 232, r: -24}, {x: 296, y: 146, r: 28}, {x: 274, y: 264, r: -10}]" :key="i" :transform="`translate(${m.x} ${m.y}) rotate(${m.r})`">
            <ellipse cx="0" cy="0" rx="14" ry="8" class="jb-mito" />
            <path d="M-9 0 q4 -5 9 0 t9 0" class="jb-cristae" />
          </g>
        </g>
        <g :class="['jb-part', { on: active === 'nucleus' }]" @click="active = 'nucleus'">
          <circle cx="222" cy="198" r="40" class="jb-nucleus" />
          <circle cx="234" cy="188" r="10" class="jb-nucleolus" />
          <text x="222" y="204" text-anchor="middle" class="jb-text" font-size="11">细胞核</text>
        </g>
        <!-- 引线标注 -->
        <line x1="104" y1="150" x2="40" y2="126" class="jb-leader" /><text x="28" y="122" class="jb-text" font-size="10.5">细胞膜</text>
        <line x1="150" y1="282" x2="40" y2="306" class="jb-leader" /><text x="28" y="320" class="jb-text" font-size="10.5">细胞质</text>
        <line x1="296" y1="146" x2="378" y2="118" class="jb-leader" /><text x="380" y="121" class="jb-text" font-size="10.5">线粒体</text>
        <line x1="252" y1="198" x2="378" y2="198" class="jb-leader" /><text x="380" y="201" class="jb-text" font-size="10.5">细胞核</text>
      </template>

      <!-- 动植物细胞对比视图 -->
      <template v-else>
        <text x="128" y="68" text-anchor="middle" class="jb-accent" font-size="12">动物细胞</text>
        <text x="320" y="68" text-anchor="middle" class="jb-accent" font-size="12">植物细胞</text>
        <!-- 动物细胞（缩小） -->
        <g transform="translate(10 22) scale(0.62)">
          <path d="M96 198 Q104 118 202 104 Q312 92 350 166 Q378 232 318 292 Q244 340 154 300 Q82 268 96 198 Z" :class="['jb-membrane', { on: active === 'membrane' }]" />
          <path d="M104 198 Q112 126 204 112 Q304 100 342 168 Q368 230 310 284 Q240 330 158 292 Q92 262 104 198 Z" class="jb-cyto" />
          <circle cx="222" cy="198" r="40" :class="['jb-nucleus', { on: active === 'nucleus' }]" />
          <ellipse cx="150" cy="236" rx="14" ry="8" :class="['jb-mito', { on: active === 'mitochondria' }]" transform="rotate(-20 150 236)" />
        </g>
        <text x="128" y="310" text-anchor="middle" class="jb-text" font-size="10">细胞膜 · 细胞质 · 细胞核 · 线粒体</text>
        <!-- 植物细胞（缩小） -->
        <g transform="translate(206 32) scale(0.6)">
          <rect x="58" y="62" width="300" height="266" rx="20" class="jb-wall" />
          <rect x="68" y="72" width="280" height="246" rx="14" :class="['jb-membrane', { on: active === 'membrane' }]" />
          <rect x="72" y="76" width="272" height="238" rx="12" class="jb-cyto" />
          <ellipse cx="222" cy="202" rx="94" ry="88" class="jb-vacuole" />
          <circle cx="130" cy="168" r="28" :class="['jb-nucleus', { on: active === 'nucleus' }]" />
          <ellipse cx="320" cy="188" rx="18" ry="11" class="jb-chloroplast" />
          <ellipse cx="128" cy="110" rx="13" ry="7.5" :class="['jb-mito', { on: active === 'mitochondria' }]" />
        </g>
        <text x="320" y="310" text-anchor="middle" class="jb-text" font-size="10">+ 细胞壁 · 液泡 · 叶绿体</text>
        <rect x="28" y="330" width="388" height="34" rx="8" class="jb-quote" />
        <text x="222" y="351" text-anchor="middle" class="jb-accent" font-size="10.5">共有：细胞膜、细胞质、细胞核、线粒体；植物细胞特有：细胞壁、液泡、叶绿体（绿色部分）</text>
      </template>

      <!-- 右侧：制作临时装片 -->
      <rect x="440" y="14" width="206" height="362" rx="12" class="jb-panel" />
      <text x="454" y="36" class="jb-accent" font-size="13">临时装片：{{ prepSteps[step].name }}</text>
      <text x="632" y="36" text-anchor="end" class="jb-text" font-size="10">{{ step + 1 }} / 7</text>
      <rect x="466" y="106" width="154" height="96" rx="6" class="jb-slide-glass" />
      <text x="543" y="218" text-anchor="middle" class="jb-text" font-size="10">载玻片</text>
      <ellipse v-if="step >= 1" cx="543" cy="154" rx="38" ry="20" class="jb-saline" />
      <g v-if="step === 1 || step === 5">
        <path d="M543 62 L543 116" class="jb-dropper" />
        <circle cx="543" cy="126" r="5" :class="['jb-drop', { iodine: step === 5 }]" />
        <text x="543" y="54" text-anchor="middle" class="jb-text" font-size="10">{{ step === 1 ? '滴生理盐水' : '滴稀碘液' }}</text>
      </g>
      <g v-if="step === 2">
        <path d="M600 82 L552 146" class="jb-toothpick" />
        <text x="600" y="70" text-anchor="middle" class="jb-text" font-size="9.5">消毒牙签</text>
      </g>
      <g v-if="step === 3">
        <circle cx="526" cy="150" r="4" class="jb-cell-dot" />
        <circle cx="546" cy="160" r="4" class="jb-cell-dot" />
        <circle cx="564" cy="146" r="4" class="jb-cell-dot" />
        <path d="M590 118 q-14 22 -28 34" class="jb-arrow" />
      </g>
      <g v-if="step === 4" transform="rotate(-16 543 154)">
        <rect x="490" y="122" width="106" height="64" rx="2" class="jb-coverslip" />
      </g>
      <g v-else-if="step >= 5">
        <rect x="490" y="122" width="106" height="64" rx="2" class="jb-coverslip flat" />
      </g>
      <g v-if="step === 6">
        <rect x="610" y="124" width="20" height="60" rx="3" class="jb-paper" />
        <path d="M606 154 L590 154" class="jb-arrow" />
        <text x="620" y="202" text-anchor="middle" class="jb-text" font-size="9">吸水纸</text>
      </g>
      <text x="543" y="248" text-anchor="middle" class="jb-accent" font-size="12">步骤 {{ prepSteps[step].name }}</text>
      <text x="454" y="276" class="jb-text" font-size="10.5">{{ prepSteps[step].desc.slice(0, 17) }}</text>
      <text x="454" y="296" class="jb-text" font-size="10.5">{{ prepSteps[step].desc.slice(17, 34) }}</text>
      <text x="454" y="316" class="jb-text" font-size="10.5">{{ prepSteps[step].desc.slice(34, 51) }}</text>
      <text x="454" y="336" class="jb-text" font-size="10.5">{{ prepSteps[step].desc.slice(51, 68) }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-chip" @click="step = (step + 1) % prepSteps.length">下一步 →</button>
      <button class="jb-chip" @click="reset">重置</button>
      <span class="jb-readout">装片步骤：{{ step + 1 }} / 7</span>
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ currentPart.name }}</b><span class="jb-chip static">动物细胞结构</span></div>
        <p class="jb-text">{{ currentPart.func }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>{{ prepSteps[step].name }} · 制作要点</b><span class="jb-chip static">口腔上皮细胞</span></div>
        <p class="jb-text">{{ prepSteps[step].desc }}</p>
        <p class="jb-note">滴生理盐水而不是清水：生理盐水与细胞内液体浓度相近，可维持口腔上皮细胞正常形态。</p>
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
.sub-picks { margin-top: -4px; }
.jb-sep { width: 1px; height: 18px; background: #334155; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #334155; stroke-width: 1.2; }
.jb-part { cursor: pointer; }
.jb-membrane { fill: #12243a; stroke: #38bdf8; stroke-width: 3.5; }
.jb-cyto { fill: #12243a; stroke: none; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 2.5; }
.jb-nucleolus { fill: #fbbf24; }
.jb-mito { fill: #422006; stroke: #fb923c; stroke-width: 1.8; }
.jb-cristae { fill: none; stroke: #fdba74; stroke-width: 1.2; }
.jb-wall { fill: #1e293b; stroke: #86efac; stroke-width: 10; }
.jb-vacuole { fill: #0e2a3a; stroke: #7dd3fc; stroke-width: 2.5; }
.jb-chloroplast { fill: #14532d; stroke: #4ade80; stroke-width: 2; }
.jb-part.on .jb-membrane, .jb-part.on .jb-nucleus, .jb-part.on .jb-mito { stroke: #fbbf24; stroke-width: 4.5; }
.jb-leader { stroke: #64748b; stroke-width: 1.2; }
.jb-quote { fill: #111c33; stroke: #0e7490; stroke-width: 1.2; }
.jb-slide-glass { fill: #0f172a; stroke: #93c5fd; stroke-width: 2; }
.jb-saline { fill: #0e2a3a; stroke: #38bdf8; stroke-width: 1.6; }
.jb-dropper { stroke: #cbd5e1; stroke-width: 4; stroke-linecap: round; }
.jb-drop { fill: #7dd3fc; }
.jb-drop.iodine { fill: #f59e0b; }
.jb-toothpick { stroke: #fde68a; stroke-width: 4; stroke-linecap: round; }
.jb-cell-dot { fill: #a78bfa; stroke: #e9d5ff; stroke-width: 1; }
.jb-coverslip { fill: #bae6fd; fill-opacity: 0.2; stroke: #e0f2fe; stroke-width: 2; }
.jb-coverslip.flat { fill-opacity: 0.12; }
.jb-paper { fill: #f1f5f9; fill-opacity: 0.3; stroke: #cbd5e1; stroke-width: 1.4; }
.jb-arrow { fill: none; stroke: #fbbf24; stroke-width: 2; }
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
.jb-note { margin: 8px 0 0; font-size: 11.5px; color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; line-height: 1.7; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
