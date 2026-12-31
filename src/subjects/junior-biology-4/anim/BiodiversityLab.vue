<script setup lang="ts">
import { computed, ref } from 'vue'

type LevelKey = 'gene' | 'species' | 'ecosystem'
type AspectKey = 'origin' | 'coevolution' | 'relation'

const levels: { key: LevelKey; label: string; sub: string }[] = [
  { key: 'gene', label: '基因多样性', sub: '同一物种内基因的丰富差异，是物种多样性的内在基础。' },
  { key: 'species', label: '物种多样性', sub: '生物种类丰富多样，是生物多样性最直观的体现。' },
  { key: 'ecosystem', label: '生态系统多样性', sub: '生物与其生活环境组成多种多样的生态系统。' }
]
const aspects: { key: AspectKey; label: string }[] = [
  { key: 'origin', label: '进化形成' },
  { key: 'coevolution', label: '共同进化' },
  { key: 'relation', label: '层次关系' }
]
const rungs = [
  { y: 88, a: 136, b: 84 },
  { y: 112, a: 146, b: 74 },
  { y: 136, a: 136, b: 84 },
  { y: 160, a: 112, b: 108 },
  { y: 184, a: 84, b: 136 },
  { y: 208, a: 74, b: 146 },
  { y: 232, a: 84, b: 136 }
]
const taxa = ['被子植物', '鱼类', '两栖类', '鸟类', '哺乳类']

const level = ref<LevelKey>('species')
const aspect = ref<AspectKey>('origin')
const currentLevel = computed(() => levels.find((l) => l.key === level.value)!)

function reset() {
  level.value = 'species'
  aspect.value = 'origin'
}
</script>

<template>
  <div class="player jb4-player">
    <div class="head">
      <span class="title">进化与生物多样性：三个层次</span>
      <span class="sub">点击三个层次与形成机制，比较基因、物种和生态系统多样性</span>
    </div>

    <div class="picks">
      <button v-for="l in levels" :key="l.key" type="button" :class="{ on: level === l.key }" @click="level = l.key">
        {{ l.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="a in aspects" :key="a.key" type="button" :class="{ on: aspect === a.key }" @click="aspect = a.key">
        {{ a.label }}
      </button>
      <button type="button" @click="reset">重置</button>
      <span class="readout">层次：{{ currentLevel.label }} · 机制：{{ aspects.find((a) => a.key === aspect)!.label }}</span>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="基因多样性、物种多样性与生态系统多样性及其形成机制交互动画">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb4-bg)" />
      <defs>
        <marker id="bio-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb4-accent)" />
        </marker>
      </defs>

      <!-- 左侧层次可视化 -->
      <rect x="14" y="14" width="430" height="300" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12">{{ currentLevel.label }}</text>
      <text x="430" y="36" text-anchor="end" class="title-txt" font-size="10">生物多样性层次</text>

      <g v-if="level === 'gene'">
        <path d="M110 70 Q150 100 110 130 Q70 160 110 190 Q150 220 110 250" class="helix-a" />
        <path d="M110 70 Q70 100 110 130 Q150 160 110 190 Q70 220 110 250" class="helix-b" />
        <line v-for="r in rungs" :key="r.y" :x1="r.a" :y1="r.y" :x2="r.b" :y2="r.y" class="rung" />
        <rect x="166" y="84" width="62" height="40" rx="8" class="tag-on" />
        <text x="197" y="108" text-anchor="middle" class="accent" font-size="9.5">基因 A₁</text>
        <rect x="166" y="140" width="62" height="40" rx="8" class="tag-on" />
        <text x="197" y="164" text-anchor="middle" class="accent" font-size="9.5">基因 A₂</text>
        <rect x="166" y="196" width="62" height="40" rx="8" class="tag-on" />
        <text x="197" y="220" text-anchor="middle" class="accent" font-size="9.5">基因 A₃</text>
        <line x1="146" y1="104" x2="166" y2="104" class="leader" />
        <line x1="146" y1="160" x2="166" y2="160" class="leader" />
        <line x1="146" y1="216" x2="166" y2="216" class="leader" />
        <rect x="248" y="64" width="176" height="204" rx="10" class="callout" />
        <text x="336" y="86" text-anchor="middle" class="title-txt" font-size="10">同一物种：水稻</text>
        <g v-for="(v, i) in ['抗病品种', '高产品种', '优质品种']" :key="v">
          <rect x="262" :y="102 + i * 52" width="148" height="42" rx="8" class="chip" />
          <path :d="`M280 ${136 + i * 52} L280 ${114 + i * 52} M280 ${124 + i * 52} L270 ${116 + i * 52} M280 ${124 + i * 52} L290 ${116 + i * 52}`" class="plant" />
          <text x="302" :y="128 + i * 52" class="txt" font-size="9.5">{{ v }}</text>
        </g>
        <text x="229" y="294" text-anchor="middle" class="muted" font-size="9.5">基因多样性是物种多样性的内在基础</text>
      </g>

      <g v-else-if="level === 'species'">
        <circle cx="82" cy="246" r="14" class="root-node" />
        <text x="82" y="250" text-anchor="middle" class="on-txt" font-size="8.5">共同祖先</text>
        <path d="M96 246 L150 246 L150 96 L226 96" class="tree" marker-end="url(#bio-arrow)" />
        <path d="M150 146 L226 146" class="tree" marker-end="url(#bio-arrow)" />
        <path d="M150 196 L226 196" class="tree" marker-end="url(#bio-arrow)" />
        <path d="M150 246 L226 246" class="tree" marker-end="url(#bio-arrow)" />
        <path d="M150 196 L150 296 L226 296" class="tree" marker-end="url(#bio-arrow)" />
        <g v-for="(t, i) in taxa" :key="t">
          <rect x="230" :y="80 + i * 50" width="182" height="36" rx="9" class="chip" />
          <circle :cx="248" :cy="98 + i * 50" r="6" :class="i % 2 === 0 ? 'dot-green' : 'dot-amber'" />
          <text x="264" :y="102 + i * 50" class="txt" font-size="10">{{ t }}</text>
        </g>
        <text x="229" y="304" text-anchor="middle" class="muted" font-size="9.5">物种多样性是生物多样性最直观的体现</text>
      </g>

      <g v-else>
        <g v-for="(e, i) in ['森林生态系统', '湿地生态系统', '农田生态系统']" :key="e">
          <rect :x="30 + i * 134" y="64" width="122" height="192" rx="10" class="chip" />
          <text :x="91 + i * 134" y="86" text-anchor="middle" class="title-txt" font-size="9.5">{{ e }}</text>
          <g v-if="i === 0">
            <path d="M64 212 L64 148 M104 212 L104 162 M126 212 L126 174" class="tree-trunk" />
            <circle cx="64" cy="142" r="16" class="crown" />
            <circle cx="104" cy="156" r="14" class="crown" />
            <circle cx="126" cy="168" r="11" class="crown" />
            <ellipse cx="90" cy="218" rx="8" ry="5" class="animal" />
          </g>
          <g v-else-if="i === 1">
            <path d="M198 218 Q256 210 312 218 L312 232 L198 232 Z" class="water-pool" />
            <path d="M218 214 L218 170 M238 214 L238 162 M258 214 L258 178" class="reed" />
            <path d="M274 150 Q286 136 298 150 Q286 160 274 150 Z" class="animal" />
          </g>
          <g v-else>
            <path d="M350 218 L350 162 M376 218 L376 162 M402 218 L402 162 M350 186 L376 186 M376 186 L402 186" class="crop-lines" />
            <circle cx="376" cy="134" r="14" class="sun-dot" />
            <path d="M332 224 L420 224" class="ground-line" />
          </g>
          <text :x="91 + i * 134" y="246" text-anchor="middle" class="muted" font-size="8.5">生物 + 生活环境</text>
        </g>
        <text x="229" y="294" text-anchor="middle" class="muted" font-size="9.5">多种生态系统共同构成生态系统多样性</text>
      </g>

      <!-- 右侧形成与关系 -->
      <rect x="456" y="14" width="190" height="300" rx="12" class="panel" />
      <text x="470" y="36" class="accent" font-size="12">{{ aspects.find((a) => a.key === aspect)!.label }}</text>

      <g v-if="aspect === 'origin'">
        <rect x="470" y="62" width="162" height="40" rx="9" class="chip" />
        <text x="551" y="86" text-anchor="middle" class="txt" font-size="10">可遗传变异 + 过度繁殖</text>
        <path d="M551 102 L551 116" class="tree" marker-end="url(#bio-arrow)" />
        <rect x="470" y="120" width="162" height="40" rx="9" class="chip" />
        <text x="551" y="144" text-anchor="middle" class="txt" font-size="10">生存斗争与自然选择</text>
        <path d="M551 160 L551 174" class="tree" marker-end="url(#bio-arrow)" />
        <rect x="470" y="178" width="162" height="40" rx="9" class="chip-on" />
        <text x="551" y="202" text-anchor="middle" class="accent" font-size="10">适应与物种形成</text>
        <rect x="468" y="234" width="166" height="68" rx="9" class="callout" />
        <text x="478" y="254" class="title-txt" font-size="9.5">漫长进化积累</text>
        <text x="478" y="272" class="txt" font-size="9">不同环境定向选择</text>
        <text x="478" y="290" class="txt" font-size="9">形成丰富生物多样性</text>
      </g>

      <g v-else-if="aspect === 'coevolution'">
        <rect x="468" y="58" width="166" height="82" rx="9" class="callout" />
        <text x="551" y="78" text-anchor="middle" class="title-txt" font-size="9.5">捕食者与猎物</text>
        <path d="M490 108 L610 108" class="tree" marker-end="url(#bio-arrow)" />
        <path d="M610 126 L490 126" class="tree-back" marker-end="url(#bio-arrow)" />
        <text x="551" y="146" text-anchor="middle" class="muted" font-size="8.5">相互选择、共同提高</text>
        <rect x="468" y="154" width="166" height="82" rx="9" class="callout" />
        <text x="551" y="174" text-anchor="middle" class="title-txt" font-size="9.5">开花植物与传粉者</text>
        <path d="M490 204 L610 204" class="tree" marker-end="url(#bio-arrow)" />
        <path d="M610 222 L490 222" class="tree-back" marker-end="url(#bio-arrow)" />
        <text x="551" y="242" text-anchor="middle" class="muted" font-size="8.5">相互适应、彼此依存</text>
        <text x="551" y="268" text-anchor="middle" class="accent" font-size="9.5">共同进化促进多样性形成</text>
        <text x="551" y="290" text-anchor="middle" class="muted" font-size="8.5">生物与无机环境也共同进化</text>
      </g>

      <g v-else>
        <rect x="468" y="62" width="166" height="216" rx="10" class="tag-on" />
        <text x="480" y="86" class="accent" font-size="9.5">生态系统多样性</text>
        <rect x="480" y="102" width="142" height="160" rx="9" class="chip" />
        <text x="492" y="126" class="title-txt" font-size="9.5">物种多样性</text>
        <rect x="492" y="142" width="118" height="104" rx="8" class="chip-on" />
        <text x="504" y="168" class="accent" font-size="9.5">基因多样性</text>
        <text x="504" y="190" class="txt" font-size="8.8">内在基础</text>
        <text x="504" y="222" class="muted" font-size="8.5">基因决定性状</text>
        <text x="480" y="290" class="muted" font-size="8.5">层次逐层包含、相互依存</text>
      </g>

      <!-- 底部层次切换 -->
      <rect x="14" y="326" width="632" height="80" rx="12" class="panel" />
      <text x="28" y="348" class="accent" font-size="10.5">三个层次（点击切换）</text>
      <g v-for="(l, i) in levels" :key="'b' + l.key" class="clickable" @click="level = l.key">
        <rect :x="28 + i * 202" y="358" width="188" height="36" rx="8" :class="level === l.key ? 'chip-on' : 'chip'" />
        <text :x="122 + i * 202" y="381" text-anchor="middle" :class="level === l.key ? 'accent' : 'txt'" font-size="10">
          {{ i + 1 }}. {{ l.label }}
        </text>
      </g>
    </svg>

    <div class="row"><b>判读：</b><span>{{ currentLevel.sub }}</span></div>
    <div class="note">生物进化与共同进化形成了生物多样性；基因多样性是物种多样性的内在基础，物种多样性与环境共同构成生态系统多样性。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb4-panel-alt); stroke: var(--jb4-border); stroke-width: 1.2; }
.txt { fill: var(--jb4-text); }
.muted { fill: var(--jb4-muted); }
.accent { fill: var(--jb4-accent); }
.title-txt { fill: var(--jb4-title); }
.helix-a { fill: none; stroke: var(--jb4-accent); stroke-width: 3; }
.helix-b { fill: none; stroke: var(--jb4-purple); stroke-width: 3; }
.rung { stroke: var(--jb4-amber); stroke-width: 1.8; }
.leader { stroke: var(--jb4-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.tag-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.5; }
.on-txt { fill: var(--jb4-on-text); }
.callout { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1; }
.chip { fill: var(--jb4-bg); stroke: var(--jb4-border); stroke-width: 1.2; }
.chip-on { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.8; }
.plant { fill: none; stroke: var(--jb4-green); stroke-width: 2; stroke-linecap: round; }
.root-node { fill: var(--jb4-on); stroke: var(--jb4-accent-strong); stroke-width: 1.6; }
.tree { fill: none; stroke: var(--jb4-accent); stroke-width: 1.8; }
.tree-back { fill: none; stroke: var(--jb4-rose); stroke-width: 1.8; }
.dot-green { fill: var(--jb4-green); }
.dot-amber { fill: var(--jb4-amber); }
.tree-trunk { stroke: var(--jb4-soil); stroke-width: 5; stroke-linecap: round; }
.crown { fill: var(--jb4-green-deep); }
.animal { fill: var(--jb4-organ); stroke: var(--jb4-organ-stroke); stroke-width: 1.2; }
.water-pool { fill: var(--jb4-water); fill-opacity: 0.65; }
.reed { stroke: var(--jb4-green); stroke-width: 2.2; stroke-linecap: round; }
.crop-lines { fill: none; stroke: var(--jb4-green); stroke-width: 2.4; stroke-linecap: round; }
.sun-dot { fill: var(--jb4-amber); }
.ground-line { stroke: var(--jb4-soil); stroke-width: 2; }
.clickable { cursor: pointer; }
</style>
