<script setup lang="ts">
import { computed, ref } from 'vue'

type PartKey = 'wall' | 'membrane' | 'cytoplasm' | 'nucleus' | 'vacuole' | 'chloroplast' | 'mitochondria'
type MaterialKey = 'onion' | 'elodea'

interface Part {
  key: PartKey
  name: string
  func: string
  unique: boolean
}
const parts: Part[] = [
  { key: 'wall', name: '细胞壁', func: '位于细胞最外层，有保护和支持作用，使植物细胞保持一定形态；植物细胞特有。', unique: true },
  { key: 'membrane', name: '细胞膜', func: '紧贴细胞壁内侧，保护细胞并控制物质进出；在光学显微镜下不易看清。', unique: false },
  { key: 'cytoplasm', name: '细胞质', func: '细胞膜以内、细胞核以外的部分，能不断流动，加快细胞与外界的物质交换，内含有液泡、叶绿体、线粒体等。', unique: false },
  { key: 'nucleus', name: '细胞核', func: '含有遗传物质，是细胞生命活动的控制中心，控制着生物的发育和遗传。', unique: false },
  { key: 'vacuole', name: '液泡', func: '内含细胞液，溶解着糖类、有机酸、色素等多种物质；植物细胞特有。', unique: true },
  { key: 'chloroplast', name: '叶绿体', func: '光合作用的场所，把光能转变成化学能储存在有机物中；只存在于植物体绿色部分的细胞中。', unique: true },
  { key: 'mitochondria', name: '线粒体', func: '呼吸作用的主要场所，能把有机物中的化学能释放出来供细胞利用；动、植物细胞都有。', unique: false }
]

const prepSteps = [
  { name: '擦', desc: '用洁净的纱布把载玻片和盖玻片擦拭干净。' },
  { name: '滴', desc: '把载玻片放在实验台上，用滴管在载玻片中央滴一滴清水（保持细胞正常形态）。' },
  { name: '撕', desc: '用镊子从洋葱鳞片叶内侧撕取一小块透明薄膜——内表皮。' },
  { name: '展', desc: '把撕下的内表皮浸入载玻片上的水滴中，用镊子把它展平，防止细胞重叠。' },
  { name: '盖', desc: '用镊子夹起盖玻片，使它的一边先接触载玻片上的水滴，然后缓缓放下，避免盖玻片下出现气泡。' },
  { name: '染', desc: '把一滴碘液滴在盖玻片的一侧，使细胞结构（尤其是细胞核）染色更清晰。' },
  { name: '吸', desc: '用吸水纸从盖玻片的另一侧吸引，使染液浸润标本的全部。' }
]
const materials: { key: MaterialKey; name: string }[] = [
  { key: 'onion', name: '洋葱内表皮（无叶绿体）' },
  { key: 'elodea', name: '黑藻叶片（有叶绿体）' }
]

const active = ref<PartKey>('wall')
const material = ref<MaterialKey>('onion')
const step = ref(0)
const currentPart = computed(() => parts.find((p) => p.key === active.value)!)
const showChloroplast = computed(() => material.value === 'elodea')
const progressPct = computed(() => ((step.value + 1) / prepSteps.length) * 100)

function selectPart(k: PartKey) {
  active.value = k
}
function reset() {
  active.value = 'wall'
  material.value = 'onion'
  step.value = 0
}
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">植物细胞的结构与临时装片</span>
      <span class="sub">点击各结构查看功能，切换实验材料并逐步学习洋葱鳞片叶内表皮临时装片制作</span>
    </div>

    <div class="picks">
      <button v-for="p in parts" :key="p.key" :class="{ on: active === p.key }" @click="selectPart(p.key)">{{ p.name }}</button>
    </div>
    <div class="picks sub-picks">
      <button v-for="m in materials" :key="m.key" :class="{ on: material === m.key }" @click="material = m.key">{{ m.name }}</button>
      <span class="jb-sep"></span>
      <button v-for="(s, i) in prepSteps" :key="s.name" :class="{ on: step === i }" @click="step = i">{{ s.name }}</button>
    </div>

    <svg viewBox="0 0 660 410" role="img" aria-label="植物细胞结构分层标注与临时装片制作步骤示意图">
      <rect x="0" y="0" width="660" height="410" class="jb-bg" />
      <rect x="14" y="14" width="416" height="362" rx="12" class="jb-panel" />
      <text x="28" y="36" class="jb-accent" font-size="13">植物细胞结构（{{ material === 'onion' ? '洋葱内表皮' : '黑藻叶片' }}）</text>
      <text x="416" y="36" text-anchor="end" class="jb-text" font-size="10">点击结构可查看功能</text>

      <!-- 细胞壁（最外层） -->
      <g :class="['jb-part', { on: active === 'wall' }]" @click="selectPart('wall')">
        <rect x="58" y="62" width="300" height="266" rx="20" class="jb-wall" />
      </g>
      <!-- 细胞膜（紧贴内侧） -->
      <g :class="['jb-part', { on: active === 'membrane' }]" @click="selectPart('membrane')">
        <rect x="68" y="72" width="280" height="246" rx="14" class="jb-membrane" />
      </g>
      <!-- 细胞质 -->
      <g :class="['jb-part', { on: active === 'cytoplasm' }]" @click="selectPart('cytoplasm')">
        <rect x="72" y="76" width="272" height="238" rx="12" class="jb-cyto" />
      </g>
      <!-- 液泡 -->
      <g :class="['jb-part', { on: active === 'vacuole' }]" @click="selectPart('vacuole')">
        <ellipse cx="222" cy="202" rx="94" ry="88" class="jb-vacuole" />
        <text x="222" y="206" text-anchor="middle" class="jb-text" font-size="12">液泡（细胞液）</text>
      </g>
      <!-- 叶绿体（仅绿色部分细胞有） -->
      <g v-if="showChloroplast" :class="['jb-part', { on: active === 'chloroplast' }]" @click="selectPart('chloroplast')">
        <g v-for="(c, i) in [{x: 106, y: 206, r: -22}, {x: 108, y: 266, r: 16}, {x: 330, y: 120, r: 30}, {x: 332, y: 248, r: -18}, {x: 258, y: 92, r: 10}]" :key="i" :transform="`translate(${c.x} ${c.y}) rotate(${c.r})`">
          <ellipse cx="0" cy="0" rx="18" ry="11" class="jb-chloroplast" />
          <line x1="-10" y1="-4" x2="10" y2="-4" class="jb-grana" />
          <line x1="-10" y1="0" x2="10" y2="0" class="jb-grana" />
          <line x1="-10" y1="4" x2="10" y2="4" class="jb-grana" />
        </g>
      </g>
      <!-- 线粒体 -->
      <g :class="['jb-part', { on: active === 'mitochondria' }]" @click="selectPart('mitochondria')">
        <g v-for="(m, i) in [{x: 128, y: 110, r: 20}, {x: 320, y: 188, r: -35}, {x: 160, y: 286, r: 12}]" :key="i" :transform="`translate(${m.x} ${m.y}) rotate(${m.r})`">
          <ellipse cx="0" cy="0" rx="13" ry="7.5" class="jb-mito" />
          <path d="M-8 0 q4 -5 8 0 t8 0" class="jb-cristae" />
        </g>
      </g>
      <!-- 细胞核 -->
      <g :class="['jb-part', { on: active === 'nucleus' }]" @click="selectPart('nucleus')">
        <circle cx="130" cy="168" r="28" class="jb-nucleus" />
        <circle cx="138" cy="162" r="7" class="jb-nucleolus" />
        <text x="130" y="208" text-anchor="middle" class="jb-text" font-size="10">细胞核</text>
      </g>

      <!-- 标注引线 -->
      <g class="jb-labels">
        <line x1="72" y1="72" x2="30" y2="72" class="jb-leader" /><text x="28" y="66" class="jb-text" font-size="10">细胞壁</text>
        <line x1="82" y1="88" x2="30" y2="104" class="jb-leader" /><text x="28" y="118" class="jb-text" font-size="10">细胞膜</text>
        <line x1="100" y1="128" x2="30" y2="146" class="jb-leader" /><text x="28" y="160" class="jb-text" font-size="10">细胞质</text>
        <line x1="340" y1="120" x2="378" y2="102" class="jb-leader" /><text x="380" y="105" class="jb-text" font-size="10">叶绿体{{ showChloroplast ? '' : '（无）' }}</text>
        <line x1="330" y1="188" x2="378" y2="176" class="jb-leader" /><text x="380" y="179" class="jb-text" font-size="10">线粒体</text>
      </g>
      <rect x="28" y="338" width="388" height="28" rx="8" class="jb-quote" />
      <text x="222" y="356" text-anchor="middle" class="jb-text" font-size="10">
        {{ showChloroplast ? '绿色部分细胞含叶绿体，可进行光合作用' : '洋葱鳞片叶内表皮细胞不见光，没有叶绿体' }}
      </text>

      <!-- 右侧：临时装片步骤 -->
      <rect x="440" y="14" width="206" height="362" rx="12" class="jb-panel" />
      <text x="454" y="36" class="jb-accent" font-size="13">临时装片：{{ prepSteps[step].name }}</text>
      <text x="632" y="36" text-anchor="end" class="jb-text" font-size="10">{{ step + 1 }} / 7</text>

      <!-- 装片示意：载玻片 + 水滴 + 表皮 + 盖玻片 + 染液 -->
      <rect x="466" y="106" width="154" height="96" rx="6" class="jb-slide-glass" />
      <text x="543" y="218" text-anchor="middle" class="jb-text" font-size="10">载玻片</text>
      <ellipse v-if="step >= 1" cx="543" cy="154" rx="38" ry="20" class="jb-water" />
      <path v-if="step >= 2" d="M514 142 q28 -12 58 2 q-26 20 -58 -2 Z" class="jb-epidermis" />
      <g v-if="step === 4" transform="rotate(-16 543 154)">
        <rect x="490" y="122" width="106" height="64" rx="2" class="jb-coverslip" />
      </g>
      <g v-else-if="step >= 5">
        <rect x="490" y="122" width="106" height="64" rx="2" class="jb-coverslip flat" />
      </g>
      <!-- 滴管 / 吸水纸 -->
      <g v-if="step === 1 || step === 5">
        <path d="M543 62 L543 116" class="jb-dropper" />
        <circle cx="543" cy="126" r="5" :class="['jb-drop', { iodine: step === 5 }]" />
        <text x="543" y="54" text-anchor="middle" class="jb-text" font-size="10">{{ step === 1 ? '滴清水' : '滴碘液' }}</text>
      </g>
      <g v-if="step === 6">
        <rect x="610" y="124" width="20" height="60" rx="3" class="jb-paper" />
        <path d="M606 154 L590 154" class="jb-arrow" />
        <text x="620" y="202" text-anchor="middle" class="jb-text" font-size="9">吸水纸</text>
      </g>
      <text x="543" y="248" text-anchor="middle" class="jb-accent" font-size="12">
        {{ prepSteps[step].name }}：{{ prepSteps[step].desc.slice(0, 13) }}
      </text>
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
        <div class="name-row"><b>{{ currentPart.name }}</b><span class="jb-chip static">{{ currentPart.unique ? '植物细胞特有/主要具有' : '动、植物细胞共有' }}</span></div>
        <p class="jb-text">{{ currentPart.func }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>制作要点</b><span class="jb-chip static">{{ prepSteps[step].name }}</span></div>
        <p class="jb-text">{{ prepSteps[step].desc }}</p>
        <p class="jb-note">盖盖玻片时让一边先接触水滴再缓缓放下，可避免气泡；染色用碘液，便于观察细胞核。</p>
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
.jb-wall { fill: #1e293b; stroke: #86efac; stroke-width: 12; }
.jb-membrane { fill: #12243a; stroke: #38bdf8; stroke-width: 3; }
.jb-cyto { fill: #12243a; stroke: none; }
.jb-vacuole { fill: #0e2a3a; stroke: #7dd3fc; stroke-width: 2.5; }
.jb-chloroplast { fill: #14532d; stroke: #4ade80; stroke-width: 2; }
.jb-grana { stroke: #86efac; stroke-width: 1.2; }
.jb-mito { fill: #422006; stroke: #fb923c; stroke-width: 1.8; }
.jb-cristae { fill: none; stroke: #fdba74; stroke-width: 1.2; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 2.5; }
.jb-nucleolus { fill: #fbbf24; }
.jb-part.on .jb-wall, .jb-part.on .jb-membrane, .jb-part.on .jb-cyto,
.jb-part.on .jb-vacuole, .jb-part.on .jb-chloroplast, .jb-part.on .jb-mito,
.jb-part.on .jb-nucleus { stroke: #fbbf24; stroke-width: 4; }
.jb-leader { stroke: #64748b; stroke-width: 1.2; }
.jb-quote { fill: #111c33; stroke: #0e7490; stroke-width: 1.2; }
.jb-slide-glass { fill: #0f172a; stroke: #93c5fd; stroke-width: 2; }
.jb-water { fill: #0e2a3a; stroke: #38bdf8; stroke-width: 1.6; }
.jb-epidermis { fill: #14532d; stroke: #4ade80; stroke-width: 1.4; }
.jb-coverslip { fill: #bae6fd; fill-opacity: 0.2; stroke: #e0f2fe; stroke-width: 2; }
.jb-coverslip.flat { fill-opacity: 0.12; }
.jb-dropper { stroke: #cbd5e1; stroke-width: 4; stroke-linecap: round; }
.jb-drop { fill: #7dd3fc; }
.jb-drop.iodine { fill: #f59e0b; }
.jb-paper { fill: #f1f5f9; fill-opacity: 0.3; stroke: #cbd5e1; stroke-width: 1.4; }
.jb-arrow { fill: none; stroke: #fbbf24; stroke-width: 2; }
.jb-step-text { font-size: 11px; line-height: 1.6; color: #cbd5e1; }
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
