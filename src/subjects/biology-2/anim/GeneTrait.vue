<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'indirect' | 'direct' | 'diff' | 'epi'

const tabs: { key: Tab; label: string }[] = [
  { key: 'indirect', label: '间接控制' },
  { key: 'direct', label: '直接控制' },
  { key: 'diff', label: '细胞分化与选择性表达' },
  { key: 'epi', label: '表观遗传' }
]

const tab = ref<Tab>('indirect')
const pea = ref<'round' | 'wrinkled'>('round')
const blood = ref<'normal' | 'sickle'>('normal')
const cellType = ref(0)
const methylated = ref(false)

const peaPath = computed(() =>
  pea.value === 'round'
    ? [
        { title: '淀粉分支酶基因', state: '正常', tone: 'good' },
        { title: '淀粉分支酶', state: '正常合成', tone: 'good' },
        { title: '淀粉合成', state: '淀粉含量高', tone: 'good' }
      ]
    : [
        { title: '淀粉分支酶基因', state: '插入外源 DNA', tone: 'bad' },
        { title: '淀粉分支酶', state: '不能正常合成', tone: 'bad' },
        { title: '淀粉合成', state: '淀粉少、蔗糖多', tone: 'bad' }
      ]
)

const bloodPath = computed(() =>
  blood.value === 'normal'
    ? [
        { title: '血红蛋白 β 链基因', state: '碱基对正常', tone: 'good' },
        { title: '血红蛋白 β 链', state: '第 6 位谷氨酸', tone: 'good' },
        { title: '红细胞形态', state: '圆饼状', tone: 'good' }
      ]
    : [
        { title: '血红蛋白 β 链基因', state: '一个碱基对替换', tone: 'bad' },
        { title: '血红蛋白 β 链', state: '第 6 位缬氨酸', tone: 'bad' },
        { title: '红细胞形态', state: '镰刀状', tone: 'bad' }
      ]
)

const cellTypes = [
  {
    name: '胰岛 B 细胞',
    product: '胰岛素',
    insulin: '表达',
    respiration: '表达',
    shape: 'round',
    tip: '胰岛素基因只在胰岛 B 细胞中表达，合成并分泌胰岛素。'
  },
  {
    name: '小肠上皮细胞',
    product: '消化酶',
    insulin: '不表达',
    respiration: '表达',
    shape: 'column',
    tip: '与消化吸收有关的基因表达，胰岛素基因不表达。'
  },
  {
    name: '肌细胞',
    product: '肌动蛋白',
    insulin: '不表达',
    respiration: '表达',
    shape: 'spindle',
    tip: '与肌肉收缩有关的基因表达，胰岛素基因不表达。'
  }
]
const currentCell = computed(() => cellTypes[cellType.value])

function cellLeft(i: number) {
  return 20 + i * 200
}
function cellCenter(i: number) {
  return 110 + i * 200
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">基因表达与性状的关系</span>
      <span class="sub">切换标签页和实例，比较基因控制性状的不同途径</span>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">
        {{ t.label }}
      </button>
    </div>

    <div class="picks">
      <template v-if="tab === 'indirect'">
        <span class="pick-label">豌豆实例：</span>
        <button :class="{ on: pea === 'round' }" @click="pea = 'round'">圆粒豌豆</button>
        <button :class="{ on: pea === 'wrinkled' }" @click="pea = 'wrinkled'">皱粒豌豆</button>
      </template>
      <template v-else-if="tab === 'direct'">
        <span class="pick-label">红细胞实例：</span>
        <button :class="{ on: blood === 'normal' }" @click="blood = 'normal'">正常红细胞</button>
        <button :class="{ on: blood === 'sickle' }" @click="blood = 'sickle'">镰刀状红细胞</button>
      </template>
      <template v-else-if="tab === 'diff'">
        <span class="pick-label">选择细胞：</span>
        <button v-for="(c, i) in cellTypes" :key="c.name" :class="{ on: cellType === i }" @click="cellType = i">
          {{ c.name }}
        </button>
      </template>
      <template v-else>
        <span class="pick-label">修饰状态：</span>
        <button :class="{ on: !methylated }" @click="methylated = false">未甲基化</button>
        <button :class="{ on: methylated }" @click="methylated = true">甲基化</button>
      </template>
    </div>

    <!-- 间接控制 -->
    <svg v-if="tab === 'indirect'" viewBox="0 0 620 260" role="img" aria-label="基因通过控制酶的合成间接控制性状：豌豆圆粒与皱粒">
      <rect class="b2-bg" x="0" y="0" width="620" height="260" rx="14" />
      <text class="b2-text small amber" x="20" y="24">间接控制：基因 → 酶的合成 → 代谢过程 → 性状</text>
      <g v-for="(s, i) in peaPath" :key="s.title">
        <rect class="b2-panel path-box" :class="s.tone" :x="18 + i * 158" y="48" width="132" height="60" rx="12" />
        <text class="b2-text small" :x="84 + i * 158" y="72" text-anchor="middle" font-weight="700">{{ s.title }}</text>
        <text class="b2-text tiny" :class="s.tone === 'good' ? 'green' : 'red'" :x="84 + i * 158" y="93" text-anchor="middle">{{ s.state }}</text>
      </g>
      <text v-for="i in 2" :key="'ar' + i" class="b2-accent arrow-text" :x="161 + (i - 1) * 158" y="83" text-anchor="middle">→</text>
      <text class="b2-accent arrow-text" x="482" y="83" text-anchor="middle">→</text>
      <template v-if="pea === 'round'">
        <circle cx="536" cy="82" r="36" fill="#4d7c0f" stroke="#a3e635" stroke-width="3" />
        <ellipse cx="526" cy="72" rx="12" ry="7" fill="#bef264" opacity="0.55" />
        <text class="b2-text small" x="536" y="86" text-anchor="middle" font-weight="700">圆粒</text>
      </template>
      <template v-else>
        <path d="M506 78 C502 54 524 42 540 50 C562 38 576 62 564 82 C576 104 550 122 530 112 C512 120 496 100 506 78 Z" fill="#b45309" stroke="#fbbf24" stroke-width="3" />
        <path d="M520 62 Q530 80 520 100 M538 56 Q546 78 540 102 M554 64 Q558 82 548 96" fill="none" stroke="#fde68a" stroke-width="2" />
        <text class="b2-text small" x="536" y="86" text-anchor="middle" font-weight="700">皱粒</text>
      </template>
      <text class="b2-text tiny" :class="pea === 'round' ? 'green' : 'red'" x="536" y="136" text-anchor="middle">{{ pea === 'round' ? '淀粉含量高' : '失水皱缩' }}</text>
      <text class="b2-text small" x="310" y="162" text-anchor="middle">{{ pea === 'round' ? '淀粉分支酶正常合成，淀粉合成正常，种子饱满' : '淀粉分支酶基因插入外源 DNA 序列 → 酶不能正常合成' }}</text>
      <text class="b2-text small" x="310" y="188" text-anchor="middle">{{ pea === 'round' ? '淀粉分支酶基因正常 → 淀粉分支酶 → 淀粉合成 → 圆粒' : '淀粉合成受阻，淀粉含量降低、蔗糖含量升高 → 种子失水皱缩' }}</text>
      <text class="b2-text tiny" x="310" y="222" text-anchor="middle">另一实例：白化病——酪氨酸酶基因突变 → 酪氨酸不能转化为黑色素</text>
    </svg>

    <!-- 直接控制 -->
    <svg v-else-if="tab === 'direct'" viewBox="0 0 620 260" role="img" aria-label="基因通过控制蛋白质结构直接控制性状：镰状细胞贫血">
      <rect class="b2-bg" x="0" y="0" width="620" height="260" rx="14" />
      <text class="b2-text small amber" x="20" y="24">直接控制：基因 → 蛋白质结构 → 性状</text>
      <g v-for="(s, i) in bloodPath" :key="s.title">
        <rect class="b2-panel path-box" :class="s.tone" :x="18 + i * 158" y="48" width="132" height="60" rx="12" />
        <text class="b2-text small" :x="84 + i * 158" y="72" text-anchor="middle" font-weight="700">{{ s.title }}</text>
        <text class="b2-text tiny" :class="s.tone === 'good' ? 'green' : 'red'" :x="84 + i * 158" y="93" text-anchor="middle">{{ s.state }}</text>
      </g>
      <text v-for="i in 2" :key="'ar' + i" class="b2-accent arrow-text" :x="161 + (i - 1) * 158" y="83" text-anchor="middle">→</text>
      <text class="b2-accent arrow-text" x="482" y="83" text-anchor="middle">→</text>
      <template v-if="blood === 'normal'">
        <ellipse cx="536" cy="82" rx="38" ry="27" fill="#b91c1c" stroke="#fca5a5" stroke-width="3" />
        <ellipse cx="536" cy="82" rx="20" ry="12" fill="#7f1d1d" />
        <text class="b2-text tiny" x="536" y="86" text-anchor="middle">圆饼状</text>
      </template>
      <template v-else>
        <path d="M506 62 C540 42 574 76 558 110 C542 142 508 138 494 116 C518 120 536 100 528 80 C522 66 514 62 506 62 Z" fill="#b91c1c" stroke="#fca5a5" stroke-width="3" />
      </template>
      <text class="b2-text tiny" :class="blood === 'normal' ? 'green' : 'red'" x="536" y="136" text-anchor="middle">{{ blood === 'normal' ? '正常红细胞' : '镰刀状红细胞' }}</text>
      <text class="b2-text small" x="310" y="162" text-anchor="middle">{{ blood === 'normal' ? '血红蛋白 β 链第 6 位为谷氨酸，空间结构正常' : '碱基对替换 → 第 6 位谷氨酸变为缬氨酸 → 血红蛋白结构异常' }}</text>
      <text class="b2-text small" x="310" y="188" text-anchor="middle">{{ blood === 'normal' ? '红细胞呈圆饼状，能正常运输氧气' : '红细胞呈镰刀状、易破裂，运输氧气能力下降' }}</text>
      <text class="b2-text tiny" x="310" y="222" text-anchor="middle">实例：镰状细胞贫血（基因突变导致蛋白质结构异常，属于直接控制）</text>
    </svg>

    <!-- 细胞分化与选择性表达 -->
    <svg v-else-if="tab === 'diff'" viewBox="0 0 620 260" role="img" aria-label="细胞分化与基因选择性表达示意图">
      <rect class="b2-bg" x="0" y="0" width="620" height="260" rx="14" />
      <text class="b2-text small amber" x="310" y="24" text-anchor="middle">同一个体不同细胞：核 DNA 一般相同，表达的基因不完全相同</text>
      <g v-for="(c, i) in cellTypes" :key="c.name">
        <rect class="b2-panel cell-card" :class="{ active: cellType === i }" :x="cellLeft(i)" y="40" width="180" height="204" rx="16" />
        <g :transform="`translate(${cellCenter(i)}, 94)`">
          <template v-if="c.shape === 'round'">
            <circle r="34" fill="#3b0764" stroke="#c084fc" stroke-width="2.5" />
            <circle cx="18" cy="-14" r="4" fill="#fbbf24" />
            <circle cx="24" cy="6" r="4" fill="#fbbf24" />
            <circle cx="2" cy="20" r="4" fill="#fbbf24" />
          </template>
          <template v-else-if="c.shape === 'column'">
            <rect x="-26" y="-34" width="52" height="68" rx="12" fill="#7c2d12" stroke="#fb923c" stroke-width="2.5" />
            <line x1="-14" y1="-22" x2="-14" y2="22" stroke="#fdba74" stroke-width="2" opacity="0.5" />
            <line x1="14" y1="-22" x2="14" y2="22" stroke="#fdba74" stroke-width="2" opacity="0.5" />
          </template>
          <template v-else>
            <ellipse rx="40" ry="22" fill="#164e63" stroke="#22d3ee" stroke-width="2.5" />
          </template>
          <circle r="13" fill="#312e81" stroke="#818cf8" stroke-width="2" />
          <line x1="-6" y1="-3" x2="6" y2="3" stroke="#e0e7ff" stroke-width="2" />
          <line x1="-6" y1="3" x2="6" y2="-3" stroke="#e0e7ff" stroke-width="2" />
        </g>
        <text class="b2-text mid" :x="cellCenter(i)" y="152" text-anchor="middle" font-weight="700">{{ c.name }}</text>
        <text class="b2-text tiny" :class="c.insulin === '表达' ? 'green' : 'muted'" :x="cellCenter(i)" y="174" text-anchor="middle">胰岛素基因：{{ c.insulin }}</text>
        <text class="b2-text tiny green" :x="cellCenter(i)" y="192" text-anchor="middle">呼吸酶基因：{{ c.respiration }}</text>
        <text class="b2-text small amber" :x="cellCenter(i)" y="216" text-anchor="middle">产物：{{ c.product }}</text>
      </g>
      <text class="b2-text tiny" x="310" y="258" text-anchor="middle">细胞分化的实质：基因的选择性表达（遗传物质一般没有改变）</text>
    </svg>

    <!-- 表观遗传 -->
    <svg v-else viewBox="0 0 620 260" role="img" aria-label="DNA 甲基化抑制基因转录的表观遗传示意图">
      <rect class="b2-bg" x="0" y="0" width="620" height="260" rx="14" />
      <text class="b2-text small amber" x="20" y="24">表观遗传：DNA 碱基序列不变，基因表达和表型发生可遗传变化</text>
      <text class="b2-text tiny" :class="methylated ? 'red' : 'green'" x="600" y="24" text-anchor="end">{{ methylated ? '已甲基化' : '未甲基化' }}</text>
      <line x1="50" y1="92" x2="570" y2="92" stroke="#64748b" stroke-width="6" stroke-linecap="round" />
      <rect class="b2-panel promoter-box" :class="{ methylated }" x="110" y="72" width="82" height="40" rx="8" />
      <text class="b2-text tiny" x="151" y="96" text-anchor="middle">启动子</text>
      <rect class="b2-panel gene-box" x="200" y="72" width="270" height="40" rx="8" />
      <text class="b2-text small" x="335" y="96" text-anchor="middle">基因（碱基序列不变）</text>
      <g v-if="methylated">
        <g v-for="x in [124, 151, 178]" :key="'ch3' + x">
          <line :x1="x" y1="72" :x2="x" y2="54" stroke="#f87171" stroke-width="2" />
          <circle :cx="x" cy="42" r="12" fill="#7f1d1d" stroke="#f87171" stroke-width="1.5" />
          <text class="b2-text" :x="x" y="45" text-anchor="middle" font-size="7.5" font-weight="700">CH₃</text>
        </g>
      </g>
      <template v-if="!methylated">
        <line x1="335" y1="114" x2="335" y2="142" stroke="#34d399" stroke-width="2.5" />
        <path d="M329 138 L335 146 L341 138 Z" fill="#34d399" />
        <rect class="b2-panel rna-box" x="250" y="150" width="170" height="36" rx="10" />
        <text class="b2-text small green" x="335" y="173" text-anchor="middle">mRNA（转录正常进行）</text>
        <line x1="335" y1="188" x2="335" y2="206" stroke="#34d399" stroke-width="2.5" />
        <path d="M329 202 L335 210 L341 202 Z" fill="#34d399" />
        <rect class="b2-panel protein-box" x="235" y="214" width="200" height="32" rx="10" />
        <text class="b2-text small blue" x="335" y="235" text-anchor="middle">蛋白质 → 正常性状</text>
      </template>
      <template v-else>
        <line x1="335" y1="114" x2="335" y2="158" stroke="#f87171" stroke-width="2.5" stroke-dasharray="5 4" />
        <line x1="325" y1="138" x2="345" y2="158" stroke="#f87171" stroke-width="3" />
        <line x1="345" y1="138" x2="325" y2="158" stroke="#f87171" stroke-width="3" />
        <text class="b2-text small red" x="360" y="152">转录受抑制</text>
        <rect class="b2-panel blocked-box" x="230" y="176" width="210" height="46" rx="10" />
        <text class="b2-text small red" x="335" y="196" text-anchor="middle">基因表达受抑制</text>
        <text class="b2-text tiny" x="335" y="213" text-anchor="middle">mRNA 合成减少，性状发生改变</text>
      </template>
      <text class="b2-text tiny" x="310" y="258" text-anchor="middle">{{ methylated ? 'DNA 甲基化通常抑制基因转录；碱基序列保持不变，修饰可遗传' : '未甲基化时基因正常转录、翻译，表现相应性状' }}</text>
    </svg>

    <div class="info">
      <template v-if="tab === 'indirect'">
        <p><b>实例：</b>豌豆的圆粒与皱粒。皱粒豌豆中，淀粉分支酶基因插入了一段外源 DNA 序列，淀粉分支酶不能正常合成，淀粉含量降低、蔗糖含量升高，种子成熟时因失水而皱缩。</p>
        <p><b>另一实例：</b>人的白化病——控制酪氨酸酶的基因发生突变，酪氨酸酶不能正常合成，酪氨酸不能转化为黑色素，皮肤、毛发呈白色。</p>
        <p class="tip">途径：基因 → 控制酶的合成 → 控制代谢过程 → 控制性状。</p>
      </template>
      <template v-else-if="tab === 'direct'">
        <p><b>实例：</b>镰状细胞贫血。控制血红蛋白 β 链的基因中一个碱基对发生替换（T—A 替换为 A—T），导致 β 链第 6 位谷氨酸被缬氨酸替换，血红蛋白结构异常，红细胞由圆饼状变为镰刀状。</p>
        <p>囊性纤维化也是由于基因突变导致蛋白质结构异常引起的。</p>
        <p class="tip">途径：基因 → 控制蛋白质的结构 → 直接控制性状。</p>
      </template>
      <template v-else-if="tab === 'diff'">
        <p><b>当前细胞：</b>{{ currentCell.name }}，产物：{{ currentCell.product }}。{{ currentCell.tip }}</p>
        <p>同一生物体不同细胞的核 DNA 一般相同，但形态、结构和功能不同，原因是<b>基因的选择性表达</b>：不同细胞中表达的基因不完全相同。</p>
        <p>呼吸酶基因、ATP 合成酶基因等在几乎所有细胞中都表达；胰岛素基因只在胰岛 B 细胞中表达。</p>
      </template>
      <template v-else>
        <p><b>概念：</b>生物体基因的碱基序列保持不变，但基因表达和表现型发生可遗传变化的现象。</p>
        <p><b>DNA 甲基化：</b>DNA 分子中胞嘧啶等碱基被甲基化修饰，通常抑制基因转录；图中碱基序列未改变，但甲基化后转录受抑制。</p>
        <p>实例：柳穿鱼 Lcyc 基因甲基化程度不同导致花形态不同；蜂王与工蜂由相同遗传物质发育而来，但基因表达不同。组蛋白修饰、非编码 RNA 调控也是常见机制。</p>
      </template>
    </div>

    <div class="notes">
      <p><b>基因与性状的关系：</b>一个基因可以影响多个性状，一个性状也可以受多个基因影响；生物体的性状还受环境因素的影响。</p>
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
  color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 13px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.pick-label { font-size: 12px; color: #94a3b8; }
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on { background: #0e2a3a; border-color: #0e7490; color: #7dd3fc; font-weight: 700; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; background: #0b1220; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #34d399; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.mid { font-size: 13px; }
.arrow-text { font-size: 18px; font-weight: 700; }
.amber { fill: #fcd34d; }
.green { fill: #6ee7b7; }
.red { fill: #fca5a5; }
.blue { fill: #93c5fd; }
.muted { fill: #94a3b8; }
.path-box.good { stroke: #34d399; stroke-width: 2.2; }
.path-box.bad { stroke: #f87171; stroke-width: 2.2; }
.cell-card.active { stroke: #34d399; stroke-width: 2.5; }
.b2-panel.promoter-box { stroke: #fbbf24; }
.b2-panel.promoter-box.methylated { stroke: #f87171; }
.b2-panel.gene-box { stroke: #34d399; }
.b2-panel.rna-box { stroke: #34d399; }
.b2-panel.protein-box { stroke: #60a5fa; }
.b2-panel.blocked-box { stroke: #f87171; }
.info { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.info p { margin: 5px 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.info b { color: #93c5fd; }
.info .tip {
  margin-top: 8px;
  color: #fde68a;
  background: #422006;
  border: 1px solid #92400e;
  border-radius: 9px;
  padding: 7px 10px;
}
.notes { margin-top: 8px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 8px 12px; }
.notes p { margin: 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
</style>
