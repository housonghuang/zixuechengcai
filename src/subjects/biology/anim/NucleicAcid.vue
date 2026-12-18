<script setup lang="ts">
import { computed, ref } from 'vue'

const tab = ref<'builder' | 'compare'>('builder')
const sugar = ref<'deoxy' | 'ribo'>('deoxy')
const base = ref<'A' | 'T' | 'G' | 'C' | 'U'>('A')

const baseNames: Record<string, string> = {
  A: '腺嘌呤',
  T: '胸腺嘧啶',
  G: '鸟嘌呤',
  C: '胞嘧啶',
  U: '尿嘧啶'
}
const sugarNames = { deoxy: '脱氧核糖', ribo: '核糖' }

const valid = computed(() => {
  if (sugar.value === 'deoxy' && base.value === 'U') return false
  if (sugar.value === 'ribo' && base.value === 'T') return false
  return true
})
const fullName = computed(() => {
  if (!valid.value) return ''
  return `${baseNames[base.value]}${sugarNames[sugar.value]}核苷酸`
})
const moleculeType = computed(() => (sugar.value === 'deoxy' ? 'DNA 的基本单位' : 'RNA 的基本单位'))
const errorMsg = computed(() => {
  if (sugar.value === 'deoxy' && base.value === 'U') return '脱氧核糖核苷酸中不含尿嘧啶 U，U 只存在于 RNA 中。'
  if (sugar.value === 'ribo' && base.value === 'T') return '核糖核苷酸中不含胸腺嘧啶 T，T 只存在于 DNA 中。'
  return ''
})

const bases = ['A', 'T', 'G', 'C', 'U'] as const
const baseColors: Record<string, string> = {
  A: '#86efac',
  T: '#fca5a5',
  G: '#fcd34d',
  C: '#93c5fd',
  U: '#c4b5fd'
}

const compareRows = [
  { k: '五碳糖', dna: '脱氧核糖', rna: '核糖' },
  { k: '含氮碱基', dna: 'A、T、G、C', rna: 'A、U、G、C' },
  { k: '基本单位', dna: '脱氧核糖核苷酸（4 种）', rna: '核糖核苷酸（4 种）' },
  { k: '空间结构', dna: '一般双链双螺旋', rna: '一般单链' },
  { k: '主要分布', dna: '细胞核（线粒体、叶绿体少量）', rna: '细胞质' }
]
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">核酸的结构与遗传信息</span>
      <span class="sub">选择五碳糖和碱基，构建正确的核苷酸</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'builder' }" @click="tab = 'builder'">构建核苷酸</button>
      <button :class="{ on: tab === 'compare' }" @click="tab = 'compare'">DNA 与 RNA 比较</button>
    </div>

    <template v-if="tab === 'builder'">
      <div class="builder">
        <div class="panel">
          <div class="p-title">① 选择五碳糖</div>
          <div class="picks">
            <button :class="{ on: sugar === 'deoxy' }" @click="sugar = 'deoxy'">脱氧核糖</button>
            <button :class="{ on: sugar === 'ribo' }" @click="sugar = 'ribo'">核糖</button>
          </div>
          <div class="p-title">② 选择含氮碱基</div>
          <div class="picks">
            <button
              v-for="b in bases"
              :key="b"
              :class="{ on: base === b }"
              @click="base = b"
            >
              {{ b }}（{{ baseNames[b] }}）
            </button>
          </div>

          <div v-if="valid" class="result ok">
            <b>{{ fullName }}</b>
            <p>{{ moleculeType }}；由 1 分子磷酸、1 分子{{ sugarNames[sugar] }}和 1 分子{{ baseNames[base] }}组成。</p>
          </div>
          <div v-else class="result bad">
            <b>组合不成立</b>
            <p>{{ errorMsg }}</p>
          </div>
        </div>

        <div class="panel diagram">
          <svg viewBox="0 0 300 220" role="img" aria-label="核苷酸结构示意图">
            <circle cx="62" cy="60" r="26" fill="#38bdf8" stroke="#bae6fd" stroke-width="2" />
            <text x="62" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">磷酸</text>
            <line x1="88" y1="60" x2="132" y2="60" stroke="#94a3b8" stroke-width="3" />

            <polygon points="132,32 184,32 198,86 158,120 118,86" :fill="sugar === 'deoxy' ? '#60a5fa' : '#34d399'" stroke="#e2e8f0" stroke-width="2" />
            <text x="158" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">{{ sugar === 'deoxy' ? '脱氧核糖' : '核糖' }}</text>

            <line x1="184" y1="76" x2="228" y2="102" stroke="#94a3b8" stroke-width="3" />
            <rect x="208" y="88" width="62" height="46" rx="10" :fill="valid ? baseColors[base] : '#64748b'" stroke="#e2e8f0" stroke-width="2" />
            <text x="239" y="108" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">{{ base }}</text>
            <text x="239" y="124" text-anchor="middle" font-size="9" fill="#0f172a">{{ baseNames[base] }}</text>

            <text x="150" y="174" text-anchor="middle" font-size="11" fill="#94a3b8">一分子核苷酸 = 磷酸 + 五碳糖 + 含氮碱基</text>
            <text x="150" y="198" text-anchor="middle" font-size="11" fill="#fbbf24">含氮碱基的排列顺序储存着遗传信息</text>
          </svg>
        </div>
      </div>

      <p class="note">
        细胞生物（原核生物和真核生物）的遗传物质都是 DNA；病毒的遗传物质是 DNA 或 RNA。DNA 与 RNA 都能携带遗传信息。
      </p>
    </template>

    <template v-else>
      <div class="compare">
        <div class="box chain-box">
          <div class="c-title">DNA：规则双螺旋（A—T，G—C）</div>
          <svg viewBox="0 0 300 150" role="img" aria-label="DNA双链示意">
            <text x="34" y="40" font-size="13" fill="#fca5a5" font-weight="700">A</text>
            <text x="34" y="78" font-size="13" fill="#86efac" font-weight="700">T</text>
            <text x="34" y="112" font-size="13" fill="#fca5a5" font-weight="700">A</text>
            <text x="112" y="40" font-size="13" fill="#86efac" font-weight="700">T</text>
            <text x="112" y="78" font-size="13" fill="#fca5a5" font-weight="700">A</text>
            <text x="112" y="112" font-size="13" fill="#fca5a5" font-weight="700">T</text>
            <text x="190" y="40" font-size="13" fill="#fcd34d" font-weight="700">G</text>
            <text x="190" y="78" font-size="13" fill="#93c5fd" font-weight="700">C</text>
            <text x="190" y="112" font-size="13" fill="#fcd34d" font-weight="700">G</text>
            <text x="268" y="40" font-size="13" fill="#93c5fd" font-weight="700">C</text>
            <text x="268" y="78" font-size="13" fill="#fcd34d" font-weight="700">G</text>
            <text x="268" y="112" font-size="13" fill="#93c5fd" font-weight="700">C</text>
            <line x1="24" y1="24" x2="150" y2="130" stroke="#60a5fa" stroke-width="3" />
            <line x1="150" y1="24" x2="24" y2="130" stroke="#60a5fa" stroke-width="3" />
            <line x1="150" y1="24" x2="282" y2="130" stroke="#60a5fa" stroke-width="3" />
            <line x1="282" y1="24" x2="150" y2="130" stroke="#60a5fa" stroke-width="3" />
          </svg>
        </div>
        <div class="box chain-box">
          <div class="c-title">RNA：一般单链（含 U，不含 T）</div>
          <svg viewBox="0 0 300 150" role="img" aria-label="RNA单链示意">
            <path d="M24 108 q52 -78 104 0 t104 0 t40 -32" fill="none" stroke="#34d399" stroke-width="4" />
            <circle cx="36" cy="94" r="15" fill="#86efac" />
            <text x="36" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">A</text>
            <circle cx="92" cy="58" r="15" fill="#c4b5fd" />
            <text x="92" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">U</text>
            <circle cx="150" cy="86" r="15" fill="#fcd34d" />
            <text x="150" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">G</text>
            <circle cx="208" cy="64" r="15" fill="#93c5fd" />
            <text x="208" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">C</text>
            <text x="150" y="138" text-anchor="middle" font-size="11" fill="#94a3b8">核糖 + 磷酸 + 碱基（A、U、G、C）</text>
          </svg>
        </div>
      </div>

      <div class="table">
        <div class="tr th">
          <span>比较项目</span>
          <span>DNA</span>
          <span>RNA</span>
        </div>
        <div v-for="r in compareRows" :key="r.k" class="tr">
          <span class="k">{{ r.k }}</span>
          <span>{{ r.dna }}</span>
          <span>{{ r.rna }}</span>
        </div>
      </div>

      <p class="note">
        核苷酸初步水解得到核苷酸，彻底水解得到磷酸、五碳糖和含氮碱基。多糖、蛋白质、核酸等生物大分子都以碳链为骨架，因此碳是生命的核心元素。
      </p>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.builder {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 12px;
}
.panel {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.p-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #fbbf24;
  margin: 8px 0;
}
.p-title:first-child {
  margin-top: 0;
}
.result {
  border-radius: 10px;
  padding: 10px 12px;
  margin-top: 12px;
  font-size: 12.5px;
  line-height: 1.7;
}
.result.ok {
  background: #052e16;
  border: 1px solid #166534;
  color: #bbf7d0;
}
.result.ok b {
  color: #fde68a;
}
.result.ok p {
  margin: 4px 0 0;
}
.result.bad {
  background: #450a0a;
  border: 1px solid #991b1b;
  color: #fecaca;
}
.result.bad p {
  margin: 4px 0 0;
}
.diagram {
  display: flex;
  align-items: center;
}
.diagram svg {
  width: 100%;
  height: auto;
  background: transparent;
}
.note {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.7;
  margin: 10px 0 0;
}
.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.c-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #93c5fd;
  margin-bottom: 6px;
}
.chain-box svg {
  width: 100%;
  height: auto;
  background: transparent;
}
.table {
  margin-top: 10px;
  border: 1px solid #334155;
  border-radius: 10px;
  overflow: hidden;
}
.tr {
  display: grid;
  grid-template-columns: 0.75fr 1.25fr 1.25fr;
  gap: 8px;
  padding: 8px 10px;
  font-size: 12px;
  color: #cbd5e1;
  border-top: 1px solid #334155;
}
.tr:first-child {
  border-top: 0;
}
.th {
  background: #0b1220;
  color: #93c5fd;
  font-weight: 700;
}
.tr .k {
  color: #fbbf24;
}
@media (max-width: 720px) {
  .builder,
  .compare {
    grid-template-columns: 1fr;
  }
}
</style>
