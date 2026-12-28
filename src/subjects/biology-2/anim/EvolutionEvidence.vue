<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'fossil' | 'anatomy' | 'embryo' | 'molecular'
type OrganKey = 'human' | 'bat' | 'whale' | 'horse'

const tabs: { key: Tab; label: string }[] = [
  { key: 'fossil', label: '化石证据' },
  { key: 'anatomy', label: '比较解剖学证据' },
  { key: 'embryo', label: '胚胎学证据' },
  { key: 'molecular', label: '细胞与分子证据' }
]
const tab = ref<Tab>('fossil')

const fossilMode = ref<'strata' | 'archaeopteryx'>('strata')
const organ = ref<OrganKey>('human')

interface OrganInfo {
  key: OrganKey
  label: string
  adapt: string
  desc: string
  humerus: string
  forearms: string[]
  carpals: [number, number][]
  digits: string[]
  thick?: boolean
}

const organs: OrganInfo[] = [
  {
    key: 'human',
    label: '人的上肢',
    adapt: '适于抓握和劳动',
    desc: '肱骨、桡骨和尺骨、腕骨、掌骨和指骨齐全，指骨灵活，适于抓握和精细操作。',
    humerus: 'M20 14 L48 52',
    forearms: ['M48 52 L70 78', 'M44 56 L66 82'],
    carpals: [[66, 84], [73, 80], [70, 89]],
    digits: ['M70 84 L78 102', 'M68 84 L70 106', 'M66 86 L60 105', 'M64 88 L51 101', 'M62 86 L46 94']
  },
  {
    key: 'bat',
    label: '蝙蝠的翼手',
    adapt: '适于飞行',
    desc: '肱骨较短，掌骨和指骨显著延长，支撑翼膜形成翼手，适于飞行。',
    humerus: 'M18 24 L44 34',
    forearms: ['M44 34 L76 48', 'M44 38 L74 52'],
    carpals: [[78, 47], [84, 52], [76, 54]],
    digits: ['M76 48 Q98 32 118 28', 'M78 48 L118 50', 'M78 50 Q102 68 108 94', 'M76 50 Q92 74 86 96', 'M72 46 L62 40']
  },
  {
    key: 'whale',
    label: '鲸的鳍',
    adapt: '适于游泳',
    desc: '肱骨、桡骨和尺骨明显变短粗，掌骨和指骨仍保留，外覆结缔组织形成桨状鳍。',
    humerus: 'M18 30 L40 42',
    forearms: ['M40 42 L66 50', 'M40 46 L64 56'],
    carpals: [[68, 52], [74, 56], [70, 62]],
    digits: ['M68 54 L100 58', 'M68 56 L104 68', 'M68 58 L100 80', 'M66 60 L90 88', 'M64 58 L80 92']
  },
  {
    key: 'horse',
    label: '马的前肢',
    adapt: '适于奔跑',
    desc: '肱骨、桡骨和尺骨、腕骨、掌骨和指骨仍保留同一基本结构；掌骨和指骨延长，仅第 3 指发达。',
    humerus: 'M22 18 L48 46',
    forearms: ['M48 46 L72 68', 'M44 50 L67 72'],
    carpals: [[74, 72], [80, 76], [72, 79]],
    digits: ['M74 74 L98 106', 'M70 76 L86 96', 'M68 78 L82 98'],
    thick: true
  }
]
const currentOrgan = computed(() => organs.find((o) => o.key === organ.value) ?? organs[0])

const embryoRows = [
  { key: 'fish', label: '鱼' },
  { key: 'salamander', label: '蝾螈' },
  { key: 'chick', label: '鸡' },
  { key: 'human', label: '人' }
]
const embryoCols = [
  { x: 168, label: '早期胚胎' },
  { x: 306, label: '中期胚胎' },
  { x: 444, label: '晚期胚胎' }
]

const cytDiff = [
  { name: '黑猩猩', diff: 0 },
  { name: '猕猴', diff: 1 },
  { name: '马', diff: 12 },
  { name: '鸡', diff: 13 },
  { name: '果蝇', diff: 27 },
  { name: '小麦', diff: 35 },
  { name: '酵母菌', diff: 44 }
]
const MAX_DIFF = 44
function barWidth(diff: number) {
  return Math.max(2, (diff / MAX_DIFF) * 320)
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">生物有共同祖先的证据</span>
      <span class="sub">化石、比较解剖学、胚胎学、细胞与分子水平的证据</span>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">
        {{ t.label }}
      </button>
    </div>

    <!-- 化石证据 -->
    <template v-if="tab === 'fossil'">
      <div class="picks">
        <span class="pick-label">查看：</span>
        <button :class="{ on: fossilMode === 'strata' }" @click="fossilMode = 'strata'">地层中的化石</button>
        <button :class="{ on: fossilMode === 'archaeopteryx' }" @click="fossilMode = 'archaeopteryx'">
          始祖鸟化石
        </button>
      </div>

      <svg v-if="fossilMode === 'strata'" viewBox="0 0 560 250" role="img" aria-label="地层中化石分布规律示意图">
        <rect class="b2-bg" x="0" y="0" width="560" height="250" rx="12" />
        <text class="b2-text small amber" x="16" y="24">化石是研究生物进化最直接、最重要的证据</text>

        <rect class="b2-panel layer new" x="24" y="44" width="320" height="48" rx="8" />
        <rect class="b2-panel layer mid" x="24" y="96" width="320" height="48" rx="8" />
        <rect class="b2-panel layer old" x="24" y="148" width="320" height="48" rx="8" />

        <!-- 晚近地层：哺乳类 -->
        <g transform="translate(70 68)">
          <ellipse class="fossil" cx="0" cy="0" rx="22" ry="10" />
          <circle class="fossil" cx="20" cy="-5" r="7" />
          <path class="fossil-line" d="M-16 8 L-20 18 M-4 9 L-4 18 M8 8 L10 18" />
        </g>
        <text class="b2-text tiny" x="120" y="72">哺乳类化石</text>

        <!-- 中间地层：鱼类 -->
        <g transform="translate(70 120)">
          <path class="fossil" d="M-22 0 Q-6 -12 16 0 Q-6 12 -22 0 Z" />
          <path class="fossil" d="M16 0 L28 -10 L28 10 Z" />
          <circle class="dark" cx="-10" cy="-2" r="2" />
        </g>
        <text class="b2-text tiny" x="120" y="124">鱼类化石</text>

        <!-- 古老地层：三叶虫 -->
        <g transform="translate(70 172)">
          <ellipse class="fossil" cx="0" cy="0" rx="20" ry="11" />
          <path class="fossil-line" d="M-10 -10 L-10 10 M-2 -11 L-2 11 M6 -10 L6 10 M14 -7 L14 7" />
          <path class="fossil-line" d="M-18 -6 L-26 -12 M-18 6 L-26 12" />
        </g>
        <text class="b2-text tiny" x="120" y="176">三叶虫化石</text>

        <!-- 右侧说明 -->
        <text class="b2-text small amber" x="362" y="62">晚近地层</text>
        <text class="b2-text tiny" x="362" y="80">生物复杂、高等</text>
        <text class="b2-text tiny" x="362" y="96">陆生生物种类较多</text>
        <text class="b2-text small amber" x="362" y="126">中间地层</text>
        <text class="b2-text small amber" x="362" y="170">古老地层</text>
        <text class="b2-text tiny" x="362" y="188">生物简单、低等</text>
        <text class="b2-text tiny" x="362" y="204">水生生物种类较多</text>
        <line x1="536" y1="190" x2="536" y2="52" stroke="#fbbf24" stroke-width="2" />
        <path d="M530 60 L536 48 L542 60" fill="none" stroke="#fbbf24" stroke-width="2" />
        <text class="b2-text tiny" x="548" y="56" text-anchor="middle">新</text>
        <text class="b2-text tiny" x="548" y="192" text-anchor="middle">老</text>

        <text class="b2-text tiny" x="280" y="222" text-anchor="middle">越古老的地层中化石生物越简单、低等；越晚近的地层中化石生物越复杂、高等</text>
        <text class="b2-text tiny" x="280" y="240" text-anchor="middle">化石：保存在地层中的古代生物的遗体、遗物或生活痕迹</text>
      </svg>

      <svg v-else viewBox="0 0 560 250" role="img" aria-label="始祖鸟化石特征示意图：鸟类特征与爬行类特征并存">
        <rect class="b2-bg" x="0" y="0" width="560" height="250" rx="12" />
        <text class="b2-text small amber" x="16" y="24">始祖鸟化石：爬行类向鸟类过渡的中间类型</text>

        <!-- 翼 -->
        <path class="silhouette" d="M252 128 L172 76 L204 138 L236 144 Z" />
        <path class="fossil-line" d="M240 126 L190 86 M232 128 L184 94 M224 132 L196 106" />
        <!-- 身体 -->
        <ellipse class="silhouette" cx="276" cy="138" rx="46" ry="24" />
        <!-- 颈与头 -->
        <path class="silhouette" d="M300 126 Q316 106 330 108" fill="none" stroke-width="12" />
        <circle class="silhouette" cx="334" cy="108" r="17" />
        <path class="silhouette" d="M348 102 L390 112 L348 118 Z" />
        <line x1="356" y1="114" x2="356" y2="120" stroke="#fcd34d" stroke-width="2" />
        <line x1="366" y1="116" x2="366" y2="122" stroke="#fcd34d" stroke-width="2" />
        <line x1="376" y1="115" x2="376" y2="121" stroke="#fcd34d" stroke-width="2" />
        <circle class="dark" cx="338" cy="104" r="3" />
        <!-- 长尾 -->
        <line x1="232" y1="146" x2="104" y2="170" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round" />
        <path class="fossil-line" d="M214 144 L212 152 M192 148 L190 156 M170 152 L168 160 M148 156 L146 164 M126 160 L124 168" />
        <!-- 后肢与爪 -->
        <path class="fossil-line" d="M278 160 L278 194 M278 194 L266 204 M278 194 L290 204 M278 194 L279 208" />
        <!-- 翼上爪 -->
        <path class="fossil-line" d="M172 76 L162 66 M172 76 L160 78" />

        <!-- 标注 -->
        <text class="b2-text tiny" x="24" y="52">羽毛与翼（鸟类特征）</text>
        <line x1="132" y1="56" x2="182" y2="80" stroke="#64748b" stroke-width="1" />
        <text class="b2-text tiny" x="24" y="116">前肢上的爪</text>
        <line x1="96" y1="112" x2="164" y2="74" stroke="#64748b" stroke-width="1" />
        <text class="b2-text tiny" x="400" y="80">牙齿（爬行类特征）</text>
        <line x1="398" y1="86" x2="368" y2="116" stroke="#64748b" stroke-width="1" />
        <text class="b2-text tiny" x="36" y="214">长而具脊椎骨的尾（爬行类特征）</text>
        <line x1="130" y1="198" x2="118" y2="172" stroke="#64748b" stroke-width="1" />
        <text class="b2-text tiny" x="296" y="214">后肢爪（爬行类特征）</text>
        <line x1="304" y1="198" x2="284" y2="190" stroke="#64748b" stroke-width="1" />

        <text class="b2-text tiny" x="280" y="240" text-anchor="middle">始祖鸟说明鸟类与爬行类有共同祖先，是爬行类向鸟类过渡的中间类型</text>
      </svg>

      <div class="info">
        <p><b>地层分布规律：</b>越古老的地层中，化石所代表的生物越简单、低等，水生生物种类较多；越晚近的地层中，生物越复杂、高等，陆生生物种类较多。</p>
        <p class="note">其他化石证据：古人类化石（如北京人、露西少女）为人类起源于古猿提供证据；我国云南澄江寒武纪化石群为研究早期动物演化提供重要材料。</p>
      </div>
    </template>

    <!-- 比较解剖学证据 -->
    <template v-else-if="tab === 'anatomy'">
      <div class="picks">
        <span class="pick-label">选择器官：</span>
        <button v-for="o in organs" :key="o.key" :class="{ on: organ === o.key }" @click="organ = o.key">
          {{ o.label }}
        </button>
      </div>

      <svg viewBox="0 0 560 250" role="img" aria-label="同源器官比较：人的上肢、蝙蝠的翼手、鲸的鳍、马的前肢">
        <rect class="b2-bg" x="0" y="0" width="560" height="250" rx="12" />
        <text class="b2-text small amber" x="16" y="24">同源器官：起源相同、结构和部位相似，形态和功能不同</text>

        <g v-for="(o, i) in organs" :key="o.key">
          <rect
            class="b2-panel organ-box"
            :class="{ on: organ === o.key }"
            :x="8 + i * 138"
            y="36"
            width="128"
            height="152"
            rx="10"
          />
          <text class="b2-text tiny" :x="72 + i * 138" y="182" text-anchor="middle">{{ o.label }}</text>
          <g :transform="`translate(${12 + i * 138} 44)`">
            <path class="bone bone-humerus" :d="o.humerus" />
            <path v-for="(f, j) in o.forearms" :key="j" class="bone bone-forearm" :d="f" />
            <circle v-for="(c, j) in o.carpals" :key="j" class="bone-carpal" :cx="c[0]" :cy="c[1]" r="3" />
            <path
              v-for="(d, j) in o.digits"
              :key="j"
              class="bone bone-digit"
              :class="{ thick: o.thick && j === 0 }"
              :d="d"
            />
          </g>
        </g>

        <text class="b2-text tiny" x="280" y="210" text-anchor="middle">
          {{ currentOrgan.label }}：{{ currentOrgan.adapt }}
        </text>
        <text class="b2-text tiny" x="280" y="228" text-anchor="middle">
          相同颜色代表起源相同的骨骼：肱骨、前臂骨、腕骨、掌骨与指骨（骨骼基本结构相似）
        </text>
        <text class="b2-text tiny" x="280" y="244" text-anchor="middle">{{ currentOrgan.desc }}</text>
      </svg>

      <div class="info">
        <p><b>结论：</b>人的上肢、蝙蝠的翼手、鲸的鳍、马的前肢属于同源器官，说明它们可能是由共同的原始祖先进化而来的。</p>
        <p><b>痕迹器官：</b>生物体中已失去原有功能但仍残存的结构，如人的阑尾、鲸的骨盆，也支持共同祖先的观点。</p>
        <p><b>同功器官：</b>功能相同但起源和结构不同的器官（如鸟的翼和昆虫的翅），是趋同进化的结果，不能说明亲缘关系近。</p>
      </div>
    </template>

    <!-- 胚胎学证据 -->
    <template v-else-if="tab === 'embryo'">
      <svg viewBox="0 0 560 286" role="img" aria-label="脊椎动物胚胎发育比较：鱼、蝾螈、鸡、人早期胚胎相似">
        <rect class="b2-bg" x="0" y="0" width="560" height="286" rx="12" />
        <text class="b2-text small amber" x="16" y="24">脊椎动物胚胎发育比较</text>
        <text class="b2-text tiny" x="88" y="48">动物</text>
        <text v-for="c in embryoCols" :key="c.x" class="b2-text tiny" :x="c.x" y="48" text-anchor="middle">
          {{ c.label }}
        </text>

        <g v-for="(row, r) in embryoRows" :key="row.key">
          <text class="b2-text small" x="44" :y="84 + r * 54" text-anchor="middle">{{ row.label }}</text>

          <!-- 早期：四种动物高度相似 -->
          <g :transform="`translate(${embryoCols[0].x} ${80 + r * 54}) scale(0.82)`">
            <circle class="embryo-body" cx="-4" cy="-16" r="12" />
            <path class="embryo-body thick-line" d="M4 -8 Q-16 2 -4 18 Q8 28 20 18" fill="none" />
            <circle class="dark" cx="-8" cy="-18" r="2.5" />
            <path class="embryo-line" d="M6 -12 L12 -14 M8 -6 L14 -8 M10 0 L16 -2" />
            <path class="embryo-line" d="M20 18 Q30 20 34 10" />
            <ellipse class="embryo-bud" cx="8" cy="14" rx="4" ry="2.5" />
          </g>

          <!-- 中期：差异开始出现 -->
          <g :transform="`translate(${embryoCols[1].x} ${80 + r * 54}) scale(0.82)`">
            <circle class="embryo-body" cx="-4" cy="-16" r="12" />
            <path class="embryo-body thick-line" d="M4 -8 Q-16 2 -4 18 Q8 28 20 18" fill="none" />
            <circle class="dark" cx="-8" cy="-18" r="2.5" />
            <path class="embryo-line" d="M6 -12 L12 -14 M8 -6 L14 -8 M10 0 L16 -2" />
            <path class="embryo-line" d="M20 18 Q30 20 34 10" />
            <ellipse class="embryo-bud" cx="8" cy="14" rx="5" ry="3" />
            <ellipse class="embryo-bud" cx="18" cy="14" rx="5" ry="3" />
          </g>

          <!-- 晚期：分化明显 -->
          <g :transform="`translate(${embryoCols[2].x} ${80 + r * 54})`">
            <template v-if="row.key === 'fish'">
              <ellipse class="embryo-body" cx="0" cy="0" rx="22" ry="11" />
              <path class="embryo-body" d="M20 0 L34 -12 L34 12 Z" />
              <path class="embryo-body" d="M-4 -11 L4 -20 L10 -10 Z" />
              <circle class="dark" cx="-12" cy="-2" r="2.5" />
            </template>
            <template v-else-if="row.key === 'salamander'">
              <path class="embryo-body thick-line" d="M-26 8 Q-10 -12 10 -2 Q26 6 34 16" fill="none" />
              <circle class="embryo-body" cx="-26" cy="8" r="9" />
              <path class="embryo-line" d="M-12 0 L-20 14 M0 0 L-4 16 M12 6 L20 22" />
              <circle class="dark" cx="-29" cy="5" r="2" />
            </template>
            <template v-else-if="row.key === 'chick'">
              <ellipse class="embryo-body" cx="0" cy="2" rx="20" ry="13" />
              <circle class="embryo-body" cx="-16" cy="-10" r="8" />
              <path class="embryo-body" d="M-24 -10 L-36 -6 L-24 -2 Z" />
              <path class="embryo-body" d="M4 -2 Q16 -10 24 2 Q14 8 4 4 Z" />
              <path class="embryo-line" d="M-4 14 L-4 24 M4 14 L4 24 M-8 24 L0 24 M0 24 L8 24" />
              <circle class="dark" cx="-18" cy="-12" r="2" />
            </template>
            <template v-else>
              <circle class="embryo-body" cx="0" cy="-16" r="12" />
              <path class="embryo-body thick-line" d="M0 -4 L0 14 M0 4 L-14 14 M0 4 L14 12 M0 14 L-8 26 M0 14 L9 26" fill="none" />
              <circle class="dark" cx="-4" cy="-18" r="2" />
            </template>
          </g>
        </g>

        <text class="b2-text tiny" x="214" y="66">鳃裂</text>
        <line x1="200" y1="68" x2="176" y2="74" stroke="#64748b" stroke-width="1" />
        <text class="b2-text tiny" x="222" y="106">尾</text>
        <line x1="208" y1="102" x2="190" y2="96" stroke="#64748b" stroke-width="1" />

        <text class="b2-text tiny" x="280" y="268" text-anchor="middle">
          早期胚胎都有鳃裂和尾、头部较大、身体弯曲；晚期差异明显 → 说明脊椎动物起源于共同祖先
        </text>
      </svg>

      <div class="info">
        <p><b>胚胎学证据：</b>脊椎动物胚胎发育早期具有惊人的相似性，都有鳃裂和尾，头部较大，身体呈弯曲状；随着发育进行，不同纲的脊椎动物胚胎逐渐出现差异。</p>
        <p class="note">这种早期相似性说明它们起源于共同的祖先；胚胎学证据与比较解剖学证据相互支持。</p>
      </div>
    </template>

    <!-- 细胞与分子水平证据 -->
    <template v-else>
      <svg viewBox="0 0 560 260" role="img" aria-label="不同生物细胞色素c氨基酸差异数柱状图">
        <rect class="b2-bg" x="0" y="0" width="560" height="260" rx="12" />
        <text class="b2-text small amber" x="16" y="24">与人相比细胞色素 c 的氨基酸差异数（差异越小，亲缘关系越近）</text>
        <line x1="110" y1="42" x2="110" y2="222" stroke="#64748b" stroke-width="1" />
        <line x1="110" y1="222" x2="470" y2="222" stroke="#64748b" stroke-width="1" />

        <g v-for="(c, i) in cytDiff" :key="c.name">
          <text class="b2-text tiny" x="102" :y="62 + i * 25" text-anchor="end">{{ c.name }}</text>
          <rect
            class="diff-bar"
            :class="{ same: c.diff === 0 }"
            x="110"
            :y="51 + i * 25"
            :width="barWidth(c.diff)"
            height="14"
            rx="4"
          />
          <text class="b2-text tiny" :x="116 + barWidth(c.diff)" :y="62 + i * 25">{{ c.diff }}</text>
        </g>

        <text class="b2-text tiny" x="290" y="240" text-anchor="middle">
          亲缘关系越近，细胞色素 c 的氨基酸序列差异越小；密码子具有通用性
        </text>
        <text class="b2-text tiny" x="290" y="254" text-anchor="middle">
          细胞色素 c 是蛋白质，比较其氨基酸序列差异属于分子水平证据
        </text>
      </svg>

      <div class="info">
        <p><b>细胞水平：</b>除病毒外，生物体都是由细胞构成的；细胞都有细胞膜、细胞质、核糖体等基本结构，遗传物质都是 DNA（部分病毒为 RNA），说明生物有共同的起源。</p>
        <p><b>分子水平：</b>不同生物的蛋白质（如细胞色素 c）氨基酸序列具有相似性，亲缘关系越近差异越小；DNA 和 mRNA 的核苷酸序列也有相似性，可用于构建生物进化的系统发育树；密码子具有通用性，说明所有生物可能共用一套遗传密码，起源于共同祖先。</p>
      </div>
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
  color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs, .picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.tabs button, .picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button.on { background: #0e2a3a; border-color: #0e7490; color: #7dd3fc; font-weight: 700; }
.pick-label { font-size: 12px; color: #94a3b8; }
svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 12px;
  background: #0b1220;
  margin-bottom: 9px;
}
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #34d399; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.amber { fill: #fcd34d; }
.b2-panel.layer.new { fill: rgba(251, 191, 36, 0.12); stroke: #fbbf24; }
.b2-panel.layer.mid { fill: rgba(52, 211, 153, 0.1); stroke: #34d399; }
.b2-panel.layer.old { fill: rgba(96, 165, 250, 0.12); stroke: #60a5fa; }
.b2-panel.organ-box { transition: stroke 0.15s; }
.b2-panel.organ-box.on { fill: rgba(52, 211, 153, 0.12); stroke: #34d399; stroke-width: 2; }
.fossil { fill: rgba(203, 213, 225, 0.22); stroke: #cbd5e1; stroke-width: 1.6; }
.fossil-line { fill: none; stroke: #cbd5e1; stroke-width: 1.5; stroke-linecap: round; }
.dark { fill: #0f172a; }
.silhouette { fill: rgba(203, 213, 225, 0.2); stroke: #cbd5e1; stroke-width: 2; stroke-linejoin: round; }
.bone { fill: none; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.bone-humerus { stroke: #60a5fa; }
.bone-forearm { stroke: #fbbf24; }
.bone-carpal { fill: #34d399; stroke: none; }
.bone-digit { stroke: #f472b6; stroke-width: 3.2; }
.bone-digit.thick { stroke-width: 6; }
.embryo-body { fill: rgba(52, 211, 153, 0.18); stroke: #34d399; stroke-width: 2; }
.thick-line { stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; fill: none; }
.embryo-line { fill: none; stroke: #34d399; stroke-width: 1.8; stroke-linecap: round; }
.embryo-bud { fill: rgba(251, 191, 36, 0.35); stroke: #fbbf24; stroke-width: 1.2; }
.diff-bar { fill: #60a5fa; }
.diff-bar.same { fill: #34d399; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; margin-top: 9px; }
.info p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.info p b { color: #93c5fd; }
.info .note { color: #fde68a; }
</style>
