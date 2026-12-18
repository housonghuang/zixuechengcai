<script setup lang="ts">
import { computed, ref } from 'vue'

type Kind = 'bacterium' | 'cyanobacterium' | 'plant' | 'animal' | 'yeast'
const current = ref<Kind>('bacterium')

const organisms: Record<
  Kind,
  {
    name: string
    type: string
    color: string
    features: string[]
    basis: string
    examples: string
  }
> = {
  bacterium: {
    name: '细菌',
    type: '原核生物',
    color: '#f59e0b',
    features: ['细胞壁、细胞膜、细胞质', '只有核糖体一种细胞器', '拟核：环状 DNA，无核膜', '部分有鞭毛、荚膜'],
    basis: '没有以核膜为界限的细胞核，只有拟核。',
    examples: '大肠杆菌、乳酸菌、金黄色葡萄球菌'
  },
  cyanobacterium: {
    name: '蓝细菌',
    type: '原核生物',
    color: '#22c55e',
    features: ['细胞壁、细胞膜、细胞质', '只有核糖体一种细胞器', '含藻蓝素和叶绿素，能光合作用', '无叶绿体'],
    basis: '无核膜包被的细胞核；虽能光合作用，但没有叶绿体。',
    examples: '颤蓝细菌、色球蓝细菌、念珠蓝细菌'
  },
  plant: {
    name: '植物细胞',
    type: '真核生物',
    color: '#84cc16',
    features: ['细胞壁（纤维素和果胶）', '叶绿体、大液泡', '细胞核、线粒体、内质网、高尔基体等', '无中心体（高等植物）'],
    basis: '有以核膜为界限的细胞核，有多种细胞器。',
    examples: '叶肉细胞、洋葱表皮细胞'
  },
  animal: {
    name: '动物细胞',
    type: '真核生物',
    color: '#f472b6',
    features: ['无细胞壁、无叶绿体、无大液泡', '有细胞核、线粒体、内质网、高尔基体、溶酶体', '有中心体', '细胞膜有一定流动性'],
    basis: '有以核膜为界限的细胞核，有多种细胞器。',
    examples: '口腔上皮细胞、神经细胞、肌肉细胞'
  },
  yeast: {
    name: '酵母菌',
    type: '真核生物（真菌）',
    color: '#a78bfa',
    features: ['有细胞壁、细胞膜、细胞质', '有细胞核和多种细胞器', '有液泡', '兼性厌氧：有氧无氧都能生活'],
    basis: '有以核膜为界限的细胞核，属于真菌，不是细菌。',
    examples: '酿酒酵母、面包酵母'
  }
}

const info = computed(() => organisms[current.value])
const isPro = computed(() => current.value === 'bacterium' || current.value === 'cyanobacterium')
</script>

<template>
  <div class="player bio-player">
    <div class="head">
      <span class="title">细胞的多样性和统一性</span>
      <span class="sub">点击生物名称，比较原核细胞与真核细胞</span>
    </div>

    <div class="picks">
      <button
        v-for="(item, key) in organisms"
        :key="key"
        :class="{ on: current === key }"
        @click="current = key as Kind"
      >
        {{ item.name }}
      </button>
    </div>

    <div class="stage">
      <svg viewBox="0 0 420 260" role="img" aria-label="细胞结构示意图">
        <!-- 细菌 -->
        <template v-if="current === 'bacterium'">
          <rect x="70" y="68" width="260" height="128" rx="64" fill="#1e293b" stroke="#f59e0b" stroke-width="3" />
          <rect x="85" y="83" width="230" height="98" rx="49" fill="#0b1220" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5 4" />
          <ellipse cx="180" cy="132" rx="46" ry="26" fill="none" stroke="#38bdf8" stroke-width="3" />
          <path d="M148 132 q10 -12 20 0 t20 0 t20 0" fill="none" stroke="#38bdf8" stroke-width="2" />
          <circle cx="255" cy="112" r="4" fill="#fbbf24" />
          <circle cx="268" cy="138" r="4" fill="#fbbf24" />
          <circle cx="250" cy="154" r="4" fill="#fbbf24" />
          <path d="M330 132 q22 -14 34 6 q10 18 28 8" fill="none" stroke="#f59e0b" stroke-width="2.5" />
          <text x="180" y="52" text-anchor="middle" font-size="13" fill="#fbbf24">拟核（环状 DNA）</text>
          <text x="330" y="190" text-anchor="middle" font-size="11" fill="#94a3b8">鞭毛（部分有）</text>
        </template>

        <!-- 蓝细菌 -->
        <template v-else-if="current === 'cyanobacterium'">
          <rect x="80" y="70" width="250" height="124" rx="58" fill="#1e293b" stroke="#22c55e" stroke-width="3" />
          <rect x="95" y="85" width="220" height="94" rx="44" fill="#0b1220" stroke="#22c55e" stroke-width="1.5" />
          <path d="M118 104 q18 10 0 20 q-18 10 0 20 M148 100 q18 10 0 20 q-18 10 0 24 M178 100 q18 10 0 20 q-18 10 0 24" fill="none" stroke="#4ade80" stroke-width="2.5" />
          <ellipse cx="258" cy="130" rx="38" ry="24" fill="none" stroke="#38bdf8" stroke-width="3" />
          <path d="M232 130 q8 -10 16 0 t16 0 t16 0" fill="none" stroke="#38bdf8" stroke-width="2" />
          <circle cx="120" cy="168" r="3.5" fill="#fbbf24" />
          <circle cx="148" cy="172" r="3.5" fill="#fbbf24" />
          <circle cx="278" cy="170" r="3.5" fill="#fbbf24" />
          <text x="150" y="52" text-anchor="middle" font-size="12" fill="#4ade80">光合片层（含色素）</text>
          <text x="258" y="210" text-anchor="middle" font-size="11" fill="#94a3b8">拟核</text>
        </template>

        <!-- 植物细胞 -->
        <template v-else-if="current === 'plant'">
          <rect x="62" y="34" width="296" height="192" rx="18" fill="#1e293b" stroke="#84cc16" stroke-width="5" />
          <rect x="74" y="46" width="272" height="168" rx="14" fill="#0b1220" stroke="#84cc16" stroke-width="2" />
          <ellipse cx="208" cy="196" rx="88" ry="46" fill="#0e2a3a" stroke="#38bdf8" stroke-width="2" />
          <circle cx="150" cy="112" r="32" fill="#312e81" stroke="#818cf8" stroke-width="2" />
          <circle cx="150" cy="112" r="9" fill="#818cf8" />
          <ellipse v-for="(p, i) in [[105, 62], [288, 76], [292, 146], [108, 166], [240, 152]]" :key="i" :cx="p[0]" :cy="p[1]" rx="18" ry="10" fill="#14532d" stroke="#4ade80" stroke-width="2" />
          <ellipse v-for="(p, i) in [[245, 80], [118, 128], [272, 120]]" :key="'m' + i" :cx="p[0]" :cy="p[1]" rx="13" ry="7" fill="#7c2d12" stroke="#fb923c" stroke-width="1.5" />
          <text x="150" y="24" text-anchor="middle" font-size="11" fill="#a3e635">细胞壁（纤维素和果胶）</text>
          <text x="208" y="150" text-anchor="middle" font-size="11" fill="#7dd3fc">液泡</text>
          <text x="150" y="154" text-anchor="middle" font-size="10" fill="#c7d2fe">细胞核</text>
          <text x="330" y="198" text-anchor="middle" font-size="10" fill="#86efac">叶绿体</text>
        </template>

        <!-- 动物细胞 -->
        <template v-else-if="current === 'animal'">
          <ellipse cx="210" cy="132" rx="136" ry="94" fill="#1e293b" stroke="#f472b6" stroke-width="3" />
          <ellipse cx="210" cy="132" rx="122" ry="80" fill="#0b1220" stroke="#f9a8d4" stroke-width="1.5" />
          <circle cx="190" cy="122" r="34" fill="#312e81" stroke="#818cf8" stroke-width="2" />
          <circle cx="190" cy="122" r="10" fill="#818cf8" />
          <ellipse v-for="(p, i) in [[118, 94], [286, 104], [285, 166], [132, 170]]" :key="i" :cx="p[0]" :cy="p[1]" rx="15" ry="8" fill="#7c2d12" stroke="#fb923c" stroke-width="1.5" />
          <rect x="248" y="128" width="42" height="18" rx="9" fill="#0e2a3a" stroke="#38bdf8" stroke-width="1.5" />
          <circle cx="160" cy="176" r="8" fill="#4c1d95" stroke="#c084fc" stroke-width="1.5" />
          <circle cx="142" cy="182" r="8" fill="#4c1d95" stroke="#c084fc" stroke-width="1.5" />
          <text x="210" y="224" text-anchor="middle" font-size="11" fill="#f9a8d4">无细胞壁 · 有中心体 · 膜有一定流动性</text>
        </template>

        <!-- 酵母菌 -->
        <template v-else>
          <ellipse cx="205" cy="132" rx="112" ry="86" fill="#1e293b" stroke="#a78bfa" stroke-width="4" />
          <ellipse cx="205" cy="132" rx="98" ry="72" fill="#0b1220" stroke="#c4b5fd" stroke-width="2" />
          <circle cx="170" cy="116" r="30" fill="#312e81" stroke="#818cf8" stroke-width="2" />
          <circle cx="170" cy="116" r="8" fill="#818cf8" />
          <ellipse cx="246" cy="154" rx="40" ry="28" fill="#0e2a3a" stroke="#38bdf8" stroke-width="2" />
          <ellipse cx="222" cy="96" rx="14" ry="8" fill="#7c2d12" stroke="#fb923c" stroke-width="1.5" />
          <circle cx="154" cy="168" r="13" fill="#1e293b" stroke="#c4b5fd" stroke-width="1.5" />
          <text x="205" y="236" text-anchor="middle" font-size="11" fill="#c4b5fd">真菌：有细胞壁、细胞核和多种细胞器</text>
        </template>
      </svg>

      <div class="info">
        <div class="name-row">
          <b>{{ info.name }}</b>
          <span class="type" :class="{ pro: isPro }">{{ info.type }}</span>
        </div>
        <ul>
          <li v-for="f in info.features" :key="f">{{ f }}</li>
        </ul>
        <p class="basis"><b>判断依据：</b>{{ info.basis }}</p>
        <p class="basis"><b>代表：</b>{{ info.examples }}</p>
      </div>
    </div>

    <div class="unity box">
      <b>统一性：</b>原核细胞与真核细胞都具有细胞膜、细胞质、核糖体，都以 DNA 为遗传物质；这体现了细胞的统一性。
    </div>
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
.stage {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 12px;
  align-items: stretch;
}
svg {
  width: 100%;
  height: auto;
  background: #0b1220;
  border-radius: 12px;
  display: block;
}
.info {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.name-row b {
  font-size: 15px;
  color: #fbbf24;
}
.type {
  font-size: 11px;
  border-radius: 999px;
  padding: 2px 9px;
  background: #052e16;
  color: #86efac;
  border: 1px solid #166534;
}
.type.pro {
  background: #451a03;
  color: #fde68a;
  border-color: #92400e;
}
.info ul {
  margin: 10px 0 0;
  padding-left: 18px;
  color: #cbd5e1;
  font-size: 12.5px;
  line-height: 1.85;
}
.basis {
  margin: 10px 0 0;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.65;
}
.basis b {
  color: #93c5fd;
}
.unity {
  margin-top: 12px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.7;
}
.unity b {
  color: #fbbf24;
}
@media (max-width: 720px) {
  .stage {
    grid-template-columns: 1fr;
  }
}
</style>
