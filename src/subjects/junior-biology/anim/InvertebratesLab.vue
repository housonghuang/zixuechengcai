<script setup lang="ts">
import { computed, ref } from 'vue'

interface Group {
  key: string
  name: string
  rep: string
  symmetry: string
  anus: string
  feature: string
  highlight: string
  examples: string
}

const groups: Group[] = [
  {
    key: 'cnidaria',
    name: '刺胞动物',
    rep: '水螅',
    symmetry: '辐射对称',
    anus: '有口无肛门',
    feature: '身体呈辐射对称；体表有刺细胞；有口无肛门。食物残渣仍由口排出。',
    highlight: '触手和体表布满刺细胞，用于捕食和防御；体形圆筒状，消化腔与口相通。',
    examples: '水螅、海葵、海蜇、珊瑚虫'
  },
  {
    key: 'platyhelminthes',
    name: '扁形动物',
    rep: '涡虫',
    symmetry: '两侧对称',
    anus: '有口无肛门',
    feature: '身体呈两侧对称；背腹扁平；有口无肛门。',
    highlight: '背面两个黑色眼点只能感光，不是真正的眼睛；口在腹面，咽可伸出口外捕食。寄生种类生殖器官特别发达。',
    examples: '涡虫（自由生活）、华枝睾吸虫、血吸虫、绦虫（寄生）'
  },
  {
    key: 'nematoda',
    name: '线虫动物',
    rep: '蛔虫',
    symmetry: '两侧对称',
    anus: '有口有肛门',
    feature: '身体细长，呈圆柱形；体表有角质层；有口有肛门。',
    highlight: '角质层能抵抗寄主消化液的侵蚀，起保护作用；寄生在人的小肠里，应注意饮食卫生。',
    examples: '蛔虫、蛲虫、钩虫、丝虫'
  },
  {
    key: 'annelida',
    name: '环节动物',
    rep: '蚯蚓',
    symmetry: '两侧对称',
    anus: '有口有肛门',
    feature: '身体呈长圆筒形，由许多彼此相似的环形体节组成；靠刚毛或疣足辅助运动。',
    highlight: '靠近环带的一端是前端；靠湿润的体壁进行气体交换，体壁内密布毛细血管，所以雨后常爬出地面呼吸。',
    examples: '蚯蚓、沙蚕、蛭（水蛭）'
  },
  {
    key: 'mollusca',
    name: '软体动物',
    rep: '河蚌',
    symmetry: '两侧对称',
    anus: '有口有肛门',
    feature: '柔软的身体表面有外套膜，大多具有贝壳；运动器官是足。',
    highlight: '贝壳由外套膜分泌的物质形成；河蚌用鳃呼吸、靠斧足运动，水从入水管进入、由出水管排出。',
    examples: '河蚌、扇贝、牡蛎、蜗牛、乌贼、章鱼'
  },
  {
    key: 'arthropoda',
    name: '节肢动物',
    rep: '蝗虫',
    symmetry: '两侧对称',
    anus: '有口有肛门',
    feature: '体表有坚韧的外骨骼；身体和附肢都分节。是动物界中种类最多、分布最广的类群。',
    highlight: '外骨骼能保护和支持身体、防止体内水分蒸发，但不能随身体长大，因此需要蜕皮；蝗虫用气管呼吸，气门是气体进出的门户。',
    examples: '昆虫（蝗虫、蜜蜂）、蛛形类（蜘蛛）、多足类（蜈蚣）、甲壳类（虾、蟹）'
  },
  {
    key: 'echinodermata',
    name: '棘皮动物',
    rep: '海星',
    symmetry: '多呈辐射对称',
    anus: '有口有肛门',
    feature: '生活在海洋中，体表有棘，身体多呈辐射对称（常见五辐射对称），靠腕和管足运动。',
    highlight: '海星、海胆、海参都是动物而不是植物；海星可用腕翻捕贝类。',
    examples: '海星、海胆、海参、海百合'
  }
]

const active = ref(0)
const current = computed(() => groups[active.value])
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">无脊椎动物：七大主要类群</span>
      <span class="sub">切换类群观察代表动物图示，并对照对称方式、有无肛门与主要特征</span>
    </div>

    <div class="picks">
      <button v-for="(g, i) in groups" :key="g.key" :class="{ on: active === i }" @click="active = i">
        {{ g.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 400" role="img" aria-label="七类无脊椎动物代表图示及对称方式、有无肛门对照表">
      <rect x="0" y="0" width="660" height="400" class="jb-bg" />
      <text x="196" y="24" text-anchor="middle" class="jb-accent" font-size="13">
        代表动物：{{ current.name }} · {{ current.rep }}
      </text>
      <text x="520" y="24" text-anchor="middle" class="jb-accent" font-size="13">关键特征对照</text>

      <!-- 代表动物区 -->
      <rect x="14" y="36" width="364" height="270" rx="12" class="jb-panel" />
      <text x="30" y="58" class="jb-text" font-size="11">对称方式：{{ current.symmetry }}　｜　消化道：{{ current.anus }}</text>

      <!-- 水螅 -->
      <g v-if="active === 0">
        <path d="M196 282 q-28 0 -30 12 q30 8 60 0 q-2 -12 -30 -12 z" class="animal" />
        <path d="M176 282 q-6 -70 0 -126 q20 -10 40 0 q6 56 0 126" class="animal" />
        <path d="M176 156 q-4 64 0 126 M216 156 q4 64 0 126" class="detail-line" />
        <g v-for="(dx, i) in [-30, -18, -6, 6, 18, 30]" :key="i">
          <path :d="`M${196 + dx * 0.6} 156 Q${196 + dx * 1.5} 118 ${196 + dx * 2.1} ${96 + Math.abs(dx) * 0.4}`" class="tentacle" />
          <circle :cx="196 + dx * 2.1" :cy="96 + Math.abs(dx) * 0.4" r="2.6" class="sting" />
        </g>
        <text x="248" y="116" class="jb-accent" font-size="10">刺细胞</text>
        <line x1="244" y1="112" x2="222" y2="106" class="jb-line" />
        <text x="248" y="196" class="jb-text" font-size="10">消化腔</text>
        <text x="248" y="284" class="jb-text" font-size="10">口（无肛门）</text>
        <line x1="244" y1="280" x2="214" y2="156" class="jb-line" />
      </g>

      <!-- 涡虫 -->
      <g v-else-if="active === 1">
        <path d="M196 84 q-70 26 -76 100 q-4 54 76 106 q80 -52 76 -106 q-6 -74 -76 -100 z" class="animal flat" />
        <circle cx="178" cy="128" r="4.5" class="eye" />
        <circle cx="214" cy="128" r="4.5" class="eye" />
        <path d="M196 150 q0 42 0 70" class="detail-line" />
        <path d="M196 220 q-6 12 0 26 q6 -14 0 -26 z" class="pharynx" />
        <text x="290" y="128" class="jb-accent" font-size="10">眼点（仅感光）</text>
        <line x1="286" y1="124" x2="220" y2="128" class="jb-line" />
        <text x="290" y="240" class="jb-text" font-size="10">腹面口、可伸出的咽</text>
        <line x1="286" y1="236" x2="204" y2="232" class="jb-line" />
        <text x="196" y="316" text-anchor="middle" class="jb-text" font-size="10">背腹扁平 · 两侧对称</text>
      </g>

      <!-- 蛔虫 -->
      <g v-else-if="active === 2">
        <path d="M68 196 q60 -30 128 -12 q60 16 128 12 q-68 30 -128 12 q-68 -16 -128 -12 z" class="animal round" />
        <path d="M74 196 q60 -24 122 -8 q60 14 122 8" class="cuticle" />
        <circle cx="82" cy="196" r="3.5" class="mouth" />
        <circle cx="322" cy="196" r="3.5" class="mouth" />
        <text x="82" y="164" text-anchor="middle" class="jb-text" font-size="10">口</text>
        <text x="322" y="164" text-anchor="middle" class="jb-accent" font-size="10">肛门</text>
        <text x="196" y="156" text-anchor="middle" class="jb-accent" font-size="10">体表有角质层（抗消化液）</text>
        <line x1="196" y1="160" x2="196" y2="184" class="jb-line" />
        <text x="196" y="256" text-anchor="middle" class="jb-text" font-size="10">身体细长呈圆柱形 · 有口有肛门</text>
      </g>

      <!-- 蚯蚓 -->
      <g v-else-if="active === 3">
        <path d="M52 190 q60 -22 144 -10 q84 12 136 -4" class="worm" />
        <path d="M52 202 q60 22 144 10 q84 -12 136 4" class="worm" />
        <g v-for="(x, i) in [72, 92, 112, 132, 152, 172, 192, 212, 232, 252, 272, 292, 312]" :key="i">
          <line :x1="x" :y1="184 - (i > 7 ? 4 : 0)" :x2="x" :y2="206 + (i > 7 ? 4 : 0)" class="seg" />
        </g>
        <rect x="120" y="181" width="28" height="28" rx="9" class="clitellum" />
        <text x="134" y="156" text-anchor="middle" class="jb-accent" font-size="10">环带（近前端）</text>
        <line x1="134" y1="160" x2="134" y2="180" class="jb-line" />
        <text x="296" y="246" text-anchor="middle" class="jb-text" font-size="10">由许多相似环形体节组成</text>
        <text x="296" y="262" text-anchor="middle" class="jb-text" font-size="10">靠刚毛辅助运动 · 湿润体壁呼吸</text>
      </g>

      <!-- 河蚌 -->
      <g v-else-if="active === 4">
        <path d="M108 208 q0 -96 92 -96 q90 0 96 96 q-6 62 -96 62 q-90 0 -92 -62 z" class="shell" />
        <path d="M196 112 q-56 34 -56 100 q0 38 56 58" class="shell-line" />
        <path d="M196 112 q56 34 56 100 q0 38 -56 58" class="shell-line" />
        <path d="M120 208 q76 -58 152 0" class="mantle" />
        <path d="M172 268 q24 34 48 0 q-24 -10 -48 0 z" class="foot" />
        <path d="M276 238 q18 12 14 42 M276 232 q26 6 32 30" class="siphon" />
        <text x="74" y="140" class="jb-accent" font-size="10">外套膜与贝壳</text>
        <line x1="150" y1="136" x2="172" y2="158" class="jb-line" />
        <text x="270" y="310" class="jb-text" font-size="10">斧足</text>
        <text x="310" y="276" class="jb-text" font-size="10">入/出水管</text>
      </g>

      <!-- 蝗虫 -->
      <g v-else-if="active === 5">
        <ellipse cx="128" cy="170" rx="26" ry="22" class="animal" />
        <ellipse cx="166" cy="170" rx="20" ry="20" class="animal" />
        <path d="M186 154 q86 -10 130 12 q-40 34 -130 22 z" class="animal" />
        <path d="M172 152 q-26 -34 -2 -48 q24 12 14 48 z" class="wing" />
        <path d="M186 152 q28 -44 58 -46 q10 28 -32 52 z" class="wing" />
        <path d="M108 156 q-24 -22 -44 -18 M110 162 q-28 -10 -48 4" class="leg" />
        <path d="M160 186 q-12 34 -32 46 M176 186 q4 36 -10 52 M200 186 q22 30 40 44" class="leg" />
        <text x="90" y="112" class="jb-accent" font-size="10">外骨骼（需蜕皮）</text>
        <line x1="164" y1="116" x2="176" y2="150" class="jb-line" />
        <text x="252" y="232" class="jb-text" font-size="10">身体、附肢都分节</text>
        <text x="252" y="248" class="jb-text" font-size="10">3 对足、一般 2 对翅</text>
      </g>

      <!-- 海星 -->
      <g v-else>
        <path
          d="M196 96 l22 62 l66 -10 l-42 50 l30 58 l-66 -28 l-66 28 l30 -58 l-42 -50 l66 10 z"
          class="animal star"
        />
        <g v-for="(p, i) in [
          { x: 196, y: 140 }, { x: 232, y: 178 }, { x: 218, y: 220 },
          { x: 174, y: 220 }, { x: 160, y: 178 }
        ]" :key="i">
          <circle :cx="p.x" :cy="p.y" r="2.5" class="spine" />
          <circle :cx="p.x + 8" :cy="p.y + 6" r="2.5" class="spine" />
          <circle :cx="p.x - 8" :cy="p.y + 6" r="2.5" class="spine" />
        </g>
        <circle cx="196" cy="182" r="5" class="mouth" />
        <text x="292" y="130" class="jb-accent" font-size="10">体表有棘</text>
        <text x="292" y="152" class="jb-text" font-size="10">五辐射对称</text>
        <text x="292" y="174" class="jb-text" font-size="10">靠腕和管足运动</text>
      </g>

      <!-- 对照表 -->
      <rect x="390" y="36" width="256" height="270" rx="12" class="jb-panel" />
      <g v-for="(g, i) in groups" :key="g.key" class="table-row" @click="active = i">
        <rect x="398" :y="48 + i * 36" width="240" height="32" rx="7" class="row-bg" :class="{ on: active === i }" />
        <text x="408" :y="68 + i * 36" class="jb-text" font-size="10.5">{{ g.name }}</text>
        <text x="498" :y="68 + i * 36" class="jb-text" font-size="9.5">{{ g.symmetry }}</text>
        <text x="578" :y="68 + i * 36" :class="g.anus === '有口无肛门' ? 'jb-accent' : 'jb-text'" font-size="9.5">
          {{ g.anus }}
        </text>
      </g>

      <!-- 底部特征说明 -->
      <rect x="14" y="318" width="632" height="72" rx="10" class="jb-panel" />
      <text x="28" y="340" class="jb-accent" font-size="11">
        {{ current.name }} · 代表：{{ current.rep }}　｜　对称：{{ current.symmetry }}　｜　{{ current.anus }}
      </text>
      <text x="28" y="360" class="jb-text" font-size="10.5">主要特征：{{ current.feature }}</text>
      <text x="28" y="379" class="jb-text" font-size="10.5">图示要点：{{ current.highlight }}</text>
    </svg>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>{{ current.name }}</b>
          <span class="jb-chip">{{ current.symmetry }}</span>
          <span class="jb-chip">{{ current.anus }}</span>
        </div>
        <p class="feature">{{ current.feature }}</p>
        <p class="feature"><b>代表动物：</b>{{ current.examples }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>辨析要点</b></div>
        <p class="feature">{{ current.highlight }}</p>
        <p class="jb-note">
          <b>易错提醒：</b>“有口无肛门”的是刺胞动物和扁形动物，从线虫动物开始有口有肛门；蜘蛛有 4 对足、无触角，属节肢动物但不是昆虫；蚯蚓靠湿润体壁呼吸。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>点击上方 7 个类群按钮、右侧对照表任意一行，即可切换代表动物图示与特征说明。</p>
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
.jb-line { stroke: #94a3b8; stroke-width: 1.2; fill: none; }
.animal { fill: #164e63; stroke: #67e8f9; stroke-width: 2; }
.animal.flat { fill: #1e3a8a; stroke: #93c5fd; }
.animal.round { fill: #422006; stroke: #fbbf24; }
.animal.star { fill: #7c2d12; stroke: #fb923c; }
.detail-line { fill: none; stroke: #fbbf24; stroke-width: 1.6; }
.tentacle, .leg { fill: none; stroke: #67e8f9; stroke-width: 2; stroke-linecap: round; }
.sting, .eye, .spine { fill: #fbbf24; }
.eye { fill: #0b1220; stroke: #fbbf24; stroke-width: 1.5; }
.pharynx, .foot { fill: #0e7490; stroke: #67e8f9; stroke-width: 1.5; }
.cuticle { fill: none; stroke: #fbbf24; stroke-width: 2; stroke-dasharray: 5 3; }
.mouth { fill: #fb7185; }
.worm { fill: none; stroke: #fb923c; stroke-width: 3; stroke-linecap: round; }
.seg { stroke: #fbbf24; stroke-width: 1.2; }
.clitellum { fill: #b45309; stroke: #fde68a; stroke-width: 1.5; }
.shell { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 2; }
.shell-line { fill: none; stroke: #fbbf24; stroke-width: 1.3; }
.mantle { fill: none; stroke: #4ade80; stroke-width: 2.5; }
.siphon { fill: none; stroke: #67e8f9; stroke-width: 2; }
.wing { fill: #166534; stroke: #4ade80; stroke-width: 1.4; }
.table-row { cursor: pointer; }
.row-bg { fill: #0b1220; stroke: #334155; stroke-width: 1; }
.row-bg.on { fill: #172554; stroke: #fbbf24; stroke-width: 1.8; }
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
