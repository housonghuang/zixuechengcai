<script setup lang="ts">
import { computed, ref } from 'vue'

type DomainKey = 'plant' | 'animal' | 'microbe'

interface TreeNode {
  id: string
  label: string
  x: number
  y: number
  w: number
  h: number
  parent?: string
  basis: string
  examples: string
}

interface Criterion {
  key: string
  name: string
  node: string
  text: string
}

interface Tree {
  nodes: TreeNode[]
  criteria: Criterion[]
  note: string
}

const trees: Record<DomainKey, Tree> = {
  plant: {
    nodes: [
      { id: 'p-root', label: '植物', x: 265, y: 42, w: 130, h: 34, basis: '按形态结构等特征逐级分类：先有无种子，再有无果皮包被，被子植物再看子叶数目与叶脉等。', examples: '衣藻、葫芦藓、肾蕨、银杏、玉米、桃' },
      { id: 'p-spore', label: '无种子 · 孢子植物', x: 40, y: 118, w: 250, h: 38, parent: 'p-root', basis: '不产生种子，靠孢子繁殖后代。再按有无根、茎、叶分化和输导组织细分。', examples: '藻类植物、苔藓植物、蕨类植物' },
      { id: 'p-seed', label: '有种子 · 种子植物', x: 370, y: 118, w: 250, h: 38, parent: 'p-root', basis: '能产生种子，用种子繁殖；种子外有种皮保护并储存营养物质。', examples: '松、银杏、玉米、桃、菜豆' },
      { id: 'p-algae', label: '藻类植物', x: 36, y: 196, w: 90, h: 36, parent: 'p-spore', basis: '无根、茎、叶分化，无输导组织，大多生活在水中。', examples: '衣藻、水绵、海带、紫菜' },
      { id: 'p-moss', label: '苔藓植物', x: 140, y: 196, w: 90, h: 36, parent: 'p-spore', basis: '有茎、叶，无真正的根（仅假根），无输导组织；叶仅一层细胞。', examples: '葫芦藓、墙藓、地钱' },
      { id: 'p-fern', label: '蕨类植物', x: 244, y: 196, w: 90, h: 36, parent: 'p-spore', basis: '有真正的根、茎、叶和输导组织，叶背常有孢子囊群。', examples: '肾蕨、贯众、满江红、桫椤' },
      { id: 'p-naked', label: '裸子植物', x: 382, y: 196, w: 110, h: 36, parent: 'p-seed', basis: '种子裸露，外面没有果皮包被；球果和白果都是种子，不是果实。', examples: '松、杉、柏、银杏、苏铁' },
      { id: 'p-covered', label: '被子植物', x: 506, y: 196, w: 110, h: 36, parent: 'p-seed', basis: '种子外有果皮包被，形成果实；通常具有根、茎、叶、花、果实、种子六大器官。', examples: '桃、李、苹果、玉米、水稻' },
      { id: 'p-mono', label: '单子叶植物', x: 420, y: 268, w: 100, h: 34, parent: 'p-covered', basis: '子叶 1 片，叶脉多为平行脉，营养多储存在胚乳中。', examples: '玉米、水稻、小麦' },
      { id: 'p-di', label: '双子叶植物', x: 536, y: 268, w: 100, h: 34, parent: 'p-covered', basis: '子叶 2 片，叶脉多为网状脉，营养多储存在子叶中。', examples: '菜豆、桃、油菜' }
    ],
    criteria: [
      { key: 'seed', name: '有无种子', node: 'p-seed', text: '植物分类的第一步：有无种子。无种子为孢子植物（藻类、苔藓、蕨类），有种子为种子植物（裸子、被子）。' },
      { key: 'coat', name: '有无果皮包被', node: 'p-naked', text: '种子植物再按种子外有无果皮包被区分：无果皮包被是裸子植物，有果皮包被是被子植物。这是二者根本区别。' },
      { key: 'cotyledon', name: '子叶数目与叶脉', node: 'p-mono', text: '被子植物常依据子叶数目（1 片或 2 片）、叶脉（平行脉或网状脉）等进一步分为单子叶植物和双子叶植物。' },
      { key: 'organ', name: '重要分类依据', node: 'p-covered', text: '在被子植物中，花、果实和种子往往作为分类的重要依据，因为它们出现较晚、受环境影响较小，形态结构相对稳定。' }
    ],
    note: '植物分类第一步看有无种子；被子植物分类的重要依据是花、果实和种子，而不是变化较大的根、茎、叶。'
  },
  animal: {
    nodes: [
      { id: 'a-root', label: '动物', x: 265, y: 42, w: 130, h: 34, basis: '按有无脊柱先分两大类，再依据体表、呼吸、生殖、附肢等特征逐级细分。', examples: '水螅、涡虫、蚯蚓、蝗虫、鲫鱼、青蛙、家鸽、家兔' },
      { id: 'a-inv', label: '无脊柱 · 无脊椎动物', x: 40, y: 112, w: 260, h: 38, parent: 'a-root', basis: '体内没有由脊椎骨组成的脊柱；种类占动物界的绝大多数。', examples: '刺胞、扁形、线虫、环节、软体、节肢、棘皮动物' },
      { id: 'a-vert', label: '有脊柱 · 脊椎动物', x: 360, y: 112, w: 260, h: 38, parent: 'a-root', basis: '体内有由脊椎骨组成的脊柱；包括鱼、两栖、爬行、鸟和哺乳动物。', examples: '鲫鱼、青蛙、蜥蜴、家鸽、家兔' },
      { id: 'a-cn', label: '刺胞', x: 24, y: 180, w: 72, h: 34, parent: 'a-inv', basis: '辐射对称，体表有刺细胞，有口无肛门。', examples: '水螅、海葵、珊瑚虫' },
      { id: 'a-pl', label: '扁形', x: 102, y: 180, w: 72, h: 34, parent: 'a-inv', basis: '两侧对称，背腹扁平，有口无肛门。', examples: '涡虫、血吸虫、绦虫' },
      { id: 'a-ne', label: '线虫', x: 180, y: 180, w: 72, h: 34, parent: 'a-inv', basis: '身体细长呈圆柱形，体表有角质层，有口有肛门。', examples: '蛔虫、蛲虫、钩虫' },
      { id: 'a-an', label: '环节', x: 258, y: 180, w: 72, h: 34, parent: 'a-inv', basis: '身体由许多相似体节组成，靠刚毛或疣足辅助运动。', examples: '蚯蚓、沙蚕、蛭' },
      { id: 'a-mo', label: '软体', x: 24, y: 234, w: 72, h: 34, parent: 'a-inv', basis: '有外套膜，大多有贝壳，运动器官是足。', examples: '河蚌、蜗牛、乌贼' },
      { id: 'a-ar', label: '节肢', x: 102, y: 234, w: 72, h: 34, parent: 'a-inv', basis: '有外骨骼，身体和附肢都分节；种类最多。', examples: '蝗虫、蜘蛛、虾、蜈蚣' },
      { id: 'a-ec', label: '棘皮', x: 180, y: 234, w: 72, h: 34, parent: 'a-inv', basis: '海洋中生活，体表有棘，多呈辐射对称。', examples: '海星、海胆、海参' },
      { id: 'a-fi', label: '鱼', x: 364, y: 180, w: 72, h: 34, parent: 'a-vert', basis: '生活在水中，常有鳞片，用鳃呼吸，靠鳍协调游泳。', examples: '鲫鱼、海马、鲨鱼' },
      { id: 'a-am', label: '两栖', x: 442, y: 180, w: 72, h: 34, parent: 'a-vert', basis: '幼体用鳃，成体用肺兼皮肤辅助；生殖发育离不开水。', examples: '青蛙、蟾蜍、大鲵' },
      { id: 'a-re', label: '爬行', x: 520, y: 180, w: 72, h: 34, parent: 'a-vert', basis: '角质鳞片或甲，用肺呼吸，陆地产卵且卵有卵壳。', examples: '蜥蜴、龟、蛇、鳄' },
      { id: 'a-bi', label: '鸟', x: 364, y: 234, w: 72, h: 34, parent: 'a-vert', basis: '体表覆羽，前肢成翼，有喙无齿，气囊辅助肺呼吸。', examples: '家鸽、鸡、企鹅、鸵鸟' },
      { id: 'a-ma', label: '哺乳', x: 442, y: 234, w: 72, h: 34, parent: 'a-vert', basis: '体表被毛，体腔内有膈，胎生、哺乳，体温恒定。', examples: '家兔、狼、蝙蝠、鲸' }
    ],
    criteria: [
      { key: 'spine', name: '体内有无脊柱', node: 'a-vert', text: '动物分类首先依据体内有无由脊椎骨组成的脊柱，分为无脊椎动物和脊椎动物，不能只按生活环境或是否会飞分类。' },
      { key: 'invert', name: '无脊椎动物细分', node: 'a-ar', text: '按刺细胞、背腹扁平、角质层、身体分节、外套膜、外骨骼与附肢分节、体表有棘等特征细分七大类群。' },
      { key: 'vert', name: '脊椎动物细分', node: 'a-ma', text: '按体表、呼吸和生殖特点分为鱼、两栖、爬行、鸟、哺乳动物：从水中鳃呼吸逐步过渡到肺呼吸、陆地产卵与胎生哺乳。' },
      { key: 'trap', name: '易混动物辨析', node: 'a-ma', text: '鲸、海豚生活在水中却是哺乳动物（肺呼吸、胎生哺乳）；蝙蝠会飞却是哺乳动物；企鹅、鸵鸟不会飞仍属于鸟。' }
    ],
    note: '动物分类第一步依据体内有无脊柱；分类要依据形态结构和生理功能等本质特征，不能凭外形或生活环境。'
  },
  microbe: {
    nodes: [
      { id: 'm-root', label: '微生物', x: 265, y: 42, w: 130, h: 34, basis: '个体微小、结构简单的生物，主要包括细菌、真菌和病毒；可按有无细胞结构、有无成形细胞核逐级分类。', examples: '细菌、真菌、病毒' },
      { id: 'm-virus', label: '无细胞结构 → 病毒', x: 40, y: 118, w: 250, h: 38, parent: 'm-root', basis: '没有细胞结构，只有蛋白质外壳和内部遗传物质；必须寄生在活细胞里，自我复制。', examples: '流感病毒、烟草花叶病毒、噬菌体' },
      { id: 'm-cell', label: '有细胞结构', x: 370, y: 118, w: 250, h: 38, parent: 'm-root', basis: '具有细胞结构，可独立生活；再按有无成形的细胞核分为细菌和真菌。', examples: '细菌、酵母菌、青霉、蘑菇' },
      { id: 'm-bact', label: '无成形细胞核 → 细菌', x: 370, y: 196, w: 250, h: 40, parent: 'm-cell', basis: '单细胞，有细胞壁、细胞膜、细胞质和 DNA 集中区域，无成形细胞核（原核生物）；分裂生殖，可形成芽孢。', examples: '大肠杆菌、乳酸菌、链球菌' },
      { id: 'm-fung', label: '有成形细胞核 → 真菌', x: 370, y: 272, w: 250, h: 40, parent: 'm-cell', basis: '有细胞壁、细胞膜、细胞质和成形的细胞核（真核生物），无叶绿体；主要孢子生殖，酵母菌还可出芽生殖。', examples: '酵母菌、青霉、曲霉、蘑菇、木耳' }
    ],
    criteria: [
      { key: 'cell', name: '有无细胞结构', node: 'm-virus', text: '病毒无细胞结构，必须寄生在活细胞中；细菌和真菌都有细胞结构。这是区分病毒与其他微生物的首要依据。' },
      { key: 'nucleus', name: '有无成形细胞核', node: 'm-bact', text: '细菌无成形的细胞核（只有 DNA 集中区域，原核生物）；真菌有成形的细胞核（真核生物）。这是细菌与真菌最主要的区别。' },
      { key: 'repro', name: '生殖方式', node: 'm-fung', text: '细菌分裂生殖，芽孢只是休眠体；真菌主要用孢子生殖，酵母菌营养良好时还可出芽生殖；病毒在活细胞内自我复制。' }
    ],
    note: '微生物判断链：有无细胞结构 → 有无成形细胞核 → 生殖方式 → 生活方式；病毒在普通培养基上不能形成菌落。'
  }
}

const domain = ref<DomainKey>('plant')
const selected = ref('p-seed')
const criterion = ref('seed')
const tree = computed(() => trees[domain.value])
const nodes = computed(() => tree.value.nodes)
const nodeMap = computed(() => Object.fromEntries(nodes.value.map((n) => [n.id, n])))
const current = computed(() => nodeMap.value[selected.value] ?? nodes.value[0])
const currentCriterion = computed(() => tree.value.criteria.find((c) => c.key === criterion.value) ?? tree.value.criteria[0])

function pathTo(id: string): Set<string> {
  const set = new Set<string>()
  let cur: TreeNode | undefined = nodeMap.value[id]
  while (cur) {
    set.add(cur.id)
    cur = cur.parent ? nodeMap.value[cur.parent] : undefined
  }
  return set
}
const path = computed(() => pathTo(current.value.id))

function setDomain(d: DomainKey) {
  domain.value = d
  criterion.value = trees[d].criteria[0].key
  selected.value = trees[d].criteria[0].node
}
function setCriterion(c: Criterion) {
  criterion.value = c.key
  selected.value = c.node
}
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">尝试对生物进行分类</span>
      <span class="sub">依据形态结构等特征逐级分类，点击分类依据或树中节点查看判定标准</span>
    </div>

    <div class="picks">
      <button :class="{ on: domain === 'plant' }" @click="setDomain('plant')">植物分类</button>
      <button :class="{ on: domain === 'animal' }" @click="setDomain('animal')">动物分类</button>
      <button :class="{ on: domain === 'microbe' }" @click="setDomain('microbe')">微生物分类</button>
    </div>
    <div class="picks">
      <button v-for="c in tree.criteria" :key="c.key" :class="{ on: criterion === c.key }" @click="setCriterion(c)">
        {{ c.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 410" role="img" aria-label="按形态结构逐级分类的二歧分类树，包含植物、动物、微生物分类依据与节点高亮">
      <rect x="0" y="0" width="660" height="410" class="jb-bg" />
      <text x="330" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        分类树 · {{ domain === 'plant' ? '植物' : domain === 'animal' ? '动物' : '微生物' }}（点击任意节点高亮分类路径）
      </text>

      <!-- 连线 -->
      <g v-for="n in nodes" :key="'line-' + n.id" v-show="n.parent">
        <polyline
          v-if="nodeMap[n.parent!]"
          :points="`${nodeMap[n.parent!].x + nodeMap[n.parent!].w / 2},${nodeMap[n.parent!].y + nodeMap[n.parent!].h} ${nodeMap[n.parent!].x + nodeMap[n.parent!].w / 2},${(nodeMap[n.parent!].y + nodeMap[n.parent!].h + n.y) / 2} ${n.x + n.w / 2},${(nodeMap[n.parent!].y + nodeMap[n.parent!].h + n.y) / 2} ${n.x + n.w / 2},${n.y}`"
          class="jb-line tree-link"
          :class="{ lit: path.has(n.id) && path.has(n.parent!) }"
        />
      </g>

      <!-- 节点 -->
      <g v-for="n in nodes" :key="n.id" class="tree-node" @click="selected = n.id">
        <rect :x="n.x" :y="n.y" :width="n.w" :height="n.h" rx="9"
          class="node-bg" :class="{ sel: selected === n.id, onpath: path.has(n.id) }" />
        <text :x="n.x + n.w / 2" :y="n.y + n.h / 2 + 4" text-anchor="middle"
          :class="selected === n.id ? 'jb-accent' : 'jb-text'" :font-size="n.w < 90 ? 10 : 11">
          {{ n.label }}
        </text>
      </g>

      <!-- 判定依据说明区 -->
      <rect x="14" y="322" width="632" height="76" rx="10" class="jb-panel" />
      <text x="28" y="344" class="jb-accent" font-size="11">
        当前节点：{{ current.label }}　｜　当前依据：{{ currentCriterion.name }}
      </text>
      <text x="28" y="366" class="jb-text" font-size="10.5">{{ currentCriterion.text }}</text>
      <text x="28" y="388" class="jb-note-svg" font-size="10">{{ tree.note }}</text>
    </svg>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>选中节点：{{ current.label }}</b>
          <span class="jb-chip">{{ domain === 'plant' ? '植物' : domain === 'animal' ? '动物' : '微生物' }}</span>
        </div>
        <p class="feature">{{ current.basis }}</p>
        <p class="feature"><b>举例：</b>{{ current.examples }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>分类依据：{{ currentCriterion.name }}</b></div>
        <p class="feature">{{ currentCriterion.text }}</p>
        <p class="jb-note">
          <b>分类原则：</b>依据生物的形态结构、生理功能和生活习性等本质特征，把共同特征多的归为一类；检索表要从第 1 对特征逐条查起。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>先选择植物/动物/微生物，再点击分类依据按钮或直接点击树中任意节点，观察分类路径高亮与判定依据。</p>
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
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #475569; stroke-width: 1.4; fill: none; }
.tree-link.lit { stroke: #fbbf24; stroke-width: 2.2; }
.tree-node { cursor: pointer; }
.node-bg { fill: #0f172a; stroke: #334155; stroke-width: 1.3; }
.node-bg.onpath { stroke: #3b82f6; stroke-width: 1.8; }
.node-bg.sel { fill: #172554; stroke: #fbbf24; stroke-width: 2.4; }
.jb-note-svg { fill: #fde68a; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.feature b { color: #93c5fd; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
