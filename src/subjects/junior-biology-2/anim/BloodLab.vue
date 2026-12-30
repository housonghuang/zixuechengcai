<script setup lang="ts">
import { computed, ref } from 'vue'

type PartKey = 'plasma' | 'rbc' | 'wbc' | 'platelet'
type SceneKey = 'oxygen' | 'defense' | 'clot' | 'transport'

interface Part {
  key: PartKey
  name: string
  shape: string
  feature: [string, string]
  count: string
  color: string
}
interface Scene {
  key: SceneKey
  name: string
  part: PartKey
  title: string
  desc: [string, string]
}

const parts: Part[] = [
  { key: 'plasma', name: '血浆', shape: '淡黄色液体', feature: ['主要成分是水', '运载血细胞，运输养料和废物'], count: '约占血液 55%', color: 'var(--jb2-amber)' },
  { key: 'rbc', name: '红细胞', shape: '两面凹的圆饼状', feature: ['成熟红细胞无细胞核', '富含血红蛋白，运输氧'], count: '数量最多', color: 'var(--jb2-rose)' },
  { key: 'wbc', name: '白细胞', shape: '体积较大、形状多样', feature: ['有细胞核', '吞噬病菌，防御和保护'], count: '数量较少', color: 'var(--jb2-purple)' },
  { key: 'platelet', name: '血小板', shape: '最小、碎片状', feature: ['无细胞核', '止血和加速凝血'], count: '数量少', color: 'var(--jb2-cyan)' }
]
const scenes: Scene[] = [
  { key: 'oxygen', name: '运输氧气', part: 'rbc', title: '血红蛋白与氧结合', desc: ['红细胞中的血红蛋白在氧含量高处与氧结合，', '在氧含量低处与氧分离，把 O₂ 送到组织细胞。'] },
  { key: 'defense', name: '防御病菌', part: 'wbc', title: '白细胞吞噬病菌', desc: ['病菌侵入后，白细胞可穿过毛细血管壁，', '聚集到受伤部位吞噬病菌，伤口周围常红肿。'] },
  { key: 'clot', name: '止血凝血', part: 'platelet', title: '血小板聚集止血', desc: ['血管破损时，血小板在伤口处聚集并释放', '促凝物质，形成血块堵塞伤口、阻止失血。'] },
  { key: 'transport', name: '运输养料与废物', part: 'plasma', title: '血浆运载物质', desc: ['血浆把消化道吸收的养料运给组织细胞，', '又把细胞产生的 CO₂、尿素等运到排泄器官。'] }
]

const part = ref<PartKey>('rbc')
const scene = ref<SceneKey>('oxygen')
const curPart = computed(() => parts.find((p) => p.key === part.value)!)
const curScene = computed(() => scenes.find((s) => s.key === scene.value)!)

function pickScene(key: SceneKey) {
  scene.value = key
  part.value = scenes.find((s) => s.key === key)!.part
}
function reset() {
  part.value = 'rbc'
  scene.value = 'oxygen'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">血液的组成与血细胞功能</span>
      <span class="sub">血液分层、三种血细胞的形态特点与功能情景</span>
    </div>

    <div class="picks">
      <button v-for="p in parts" :key="p.key" :class="{ on: part === p.key }" @click="part = p.key">
        {{ p.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="s in scenes" :key="s.key" :class="{ on: scene === s.key }" @click="pickScene(s.key)">
        情景：{{ s.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="血液离心分层与红细胞、白细胞、血小板形态及功能示意图">
      <rect x="0" y="0" width="660" height="420" class="bg" />
      <text x="18" y="22" class="acc" font-size="13">血液 = 血浆 + 血细胞（红细胞、白细胞、血小板）</text>

      <!-- 左侧：血液分层试管 -->
      <rect x="12" y="32" width="278" height="272" rx="12" class="panel" />
      <text x="26" y="52" class="acc" font-size="12">加入抗凝剂、离心后的分层</text>
      <rect x="52" y="66" width="96" height="206" rx="26" class="tube" />
      <rect x="56" y="70" width="88" height="76" class="layer-plasma" :opacity="part === 'plasma' ? 0.95 : 0.55" />
      <rect x="56" y="146" width="88" height="14" class="layer-buffy" :opacity="part === 'wbc' || part === 'platelet' ? 0.95 : 0.6" />
      <rect x="56" y="160" width="88" height="108" rx="12" class="layer-rbc" :opacity="part === 'rbc' ? 0.95 : 0.6" />
      <rect x="52" y="66" width="96" height="206" rx="26" class="tube-outline" />

      <g class="tag" :class="{ on: part === 'plasma' }" @click="part = 'plasma'">
        <line x1="148" y1="108" x2="172" y2="108" class="ln" />
        <rect x="172" y="92" width="106" height="32" rx="7" class="tag-bg" :class="{ on: part === 'plasma' }" />
        <text x="180" y="112" class="t" font-size="10.5">血浆（淡黄）</text>
      </g>
      <g class="tag" :class="{ on: part === 'wbc' || part === 'platelet' }" @click="part = 'wbc'">
        <line x1="148" y1="153" x2="172" y2="153" class="ln" />
        <rect x="172" y="136" width="106" height="32" rx="7" class="tag-bg" :class="{ on: part === 'wbc' || part === 'platelet' }" />
        <text x="180" y="156" class="t" font-size="9.5">白细胞、血小板</text>
      </g>
      <g class="tag" :class="{ on: part === 'rbc' }" @click="part = 'rbc'">
        <line x1="148" y1="212" x2="172" y2="212" class="ln" />
        <rect x="172" y="196" width="106" height="32" rx="7" class="tag-bg" :class="{ on: part === 'rbc' }" />
        <text x="180" y="216" class="t" font-size="10.5">红细胞（深红）</text>
      </g>
      <text x="26" y="292" class="muted" font-size="9.5">三层比例：血浆约 55%，下层为红细胞，中间薄层为白细胞和血小板</text>

      <!-- 右侧：放大细胞与功能情景 -->
      <rect x="302" y="32" width="346" height="272" rx="12" class="panel" />
      <text x="318" y="52" class="acc" font-size="12">当前观察：{{ curPart.name }} · {{ curPart.shape }}</text>
      <circle cx="382" cy="132" r="56" class="panel-alt" />

      <g v-if="part === 'rbc'">
        <ellipse cx="382" cy="132" rx="42" ry="28" class="rbc" />
        <ellipse cx="382" cy="132" rx="22" ry="13" class="rbc-center" />
        <text x="382" y="206" text-anchor="middle" class="muted" font-size="10">成熟红细胞无核 · 含血红蛋白</text>
      </g>
      <g v-else-if="part === 'wbc'">
        <path d="M382 82 q28 -4 36 20 q14 20 0 42 q-8 24 -34 22 q-28 6 -38 -18 q-14 -22 2 -44 q6 -22 34 -22 Z" class="wbc" />
        <path d="M372 106 q12 -12 18 2 q14 -8 12 12 q8 12 -8 18 q-10 14 -22 2 q-14 2 -12 -16 q-10 -10 12 -18 Z" class="wbc-nucleus" />
        <text x="382" y="206" text-anchor="middle" class="muted" font-size="10">有细胞核 · 体积最大 · 可变形</text>
      </g>
      <g v-else-if="part === 'platelet'">
        <path d="M354 122 l12 -10 l10 12 l-8 12 Z M388 108 l16 -6 l8 14 l-14 10 Z M372 146 l14 -6 l10 14 l-16 8 Z M400 140 l12 -4 l6 12 l-12 8 Z" class="platelet" />
        <text x="382" y="206" text-anchor="middle" class="muted" font-size="10">体积最小 · 碎片状 · 无细胞核</text>
      </g>
      <g v-else>
        <circle cx="360" cy="116" r="5" class="plasma-dot" />
        <circle cx="398" cy="108" r="4" class="plasma-dot" />
        <circle cx="410" cy="144" r="5" class="plasma-dot" />
        <circle cx="362" cy="154" r="4" class="plasma-dot" />
        <text x="382" y="206" text-anchor="middle" class="muted" font-size="10">液态 · 约 90% 是水</text>
      </g>

      <text x="452" y="96" class="acc" font-size="11.5">{{ curScene.title }}</text>
      <text x="452" y="124" class="t" font-size="10.5">{{ curScene.desc[0] }}</text>
      <text x="452" y="144" class="t" font-size="10.5">{{ curScene.desc[1] }}</text>
      <rect x="452" y="166" width="180" height="72" rx="9" class="panel-alt" />
      <text x="462" y="188" class="acc" font-size="10.5">{{ curPart.name }}：{{ curPart.count }}</text>
      <text x="462" y="208" class="t" font-size="10">{{ curPart.feature[0] }}</text>
      <text x="462" y="226" class="t" font-size="10">{{ curPart.feature[1] }}</text>

      <!-- 底部：三种血细胞速查 -->
      <rect x="12" y="314" width="636" height="94" rx="12" class="panel" />
      <text x="26" y="334" class="acc" font-size="11.5">三种血细胞对比（点击切换）</text>
      <g v-for="(p, i) in parts.slice(1)" :key="p.key" class="case-chip" @click="part = p.key">
        <rect :x="26 + i * 205" y="342" width="195" height="46" rx="9" class="chip-bg" :class="{ on: part === p.key }" />
        <circle :cx="42 + i * 205" :cy="365" r="7" :class="'fill-' + p.key" />
        <text :x="56 + i * 205" y="361" :class="part === p.key ? 'acc' : 't'" font-size="10.5" font-weight="700">{{ p.name }}</text>
        <text :x="56 + i * 205" y="378" class="muted" font-size="9.5">{{ p.feature[1] }}</text>
      </g>
      <text x="642" y="336" text-anchor="end" class="muted" font-size="9.5">输血以输同型血为原则</text>
    </svg>

    <div class="controls">
      <button class="ctrl primary" @click="reset">重置</button>
      <span class="readout">{{ curPart.name }}：{{ curPart.feature.join('，') }}｜情景：{{ curScene.name }}</span>
    </div>

    <div class="row">
      <b>要点：</b>成熟红细胞无细胞核、含血红蛋白，运输 O₂；白细胞有细胞核，防御保护；血小板止血凝血；血浆运载血细胞、运输养料和废物。
      <span class="readout">当前：{{ curScene.title }}</span>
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
.ln { stroke: var(--jb2-border); stroke-width: 1.2; }
.tube { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1.4; }
.tube-outline { fill: none; stroke: var(--jb2-muted); stroke-width: 1.6; }
.layer-plasma { fill: var(--jb2-amber); }
.layer-buffy { fill: var(--jb2-white); }
.layer-rbc { fill: var(--jb2-rose-deep); }
.tag, .case-chip { cursor: pointer; }
.tag-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.tag-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.rbc { fill: var(--jb2-rose); stroke: var(--jb2-rose-deep); stroke-width: 2; }
.rbc-center { fill: var(--jb2-rose-deep); opacity: 0.55; }
.wbc { fill: var(--jb2-purple); stroke: var(--jb2-title); stroke-width: 2; }
.wbc-nucleus { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.6; }
.platelet { fill: var(--jb2-cyan); stroke: var(--jb2-accent-strong); stroke-width: 1.4; }
.plasma-dot { fill: var(--jb2-amber); stroke: var(--jb2-accent); stroke-width: 1; }
.chip-bg { fill: var(--jb2-bg); stroke: var(--jb2-border); stroke-width: 1; }
.chip-bg.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); stroke-width: 1.8; }
.fill-rbc { fill: var(--jb2-rose); }
.fill-wbc { fill: var(--jb2-purple); }
.fill-platelet { fill: var(--jb2-cyan); }
</style>
