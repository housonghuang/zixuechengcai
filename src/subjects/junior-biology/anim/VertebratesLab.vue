<script setup lang="ts">
import { computed, ref } from 'vue'

type DetailKey = 'focus' | 'gill' | 'inhale' | 'exhale'

interface Group {
  name: string
  rep: string
  skin: string
  breath: string
  repro: string
  feature: string
}

const groups: Group[] = [
  {
    name: '鱼',
    rep: '鲫鱼、海马',
    skin: '常有鳞片',
    breath: '鳃',
    repro: '水中受精，卵生',
    feature: '生活在水中；体表常有鳞片覆盖；用鳃呼吸；通过尾部和躯干部的摆动以及鳍的协调作用游泳。体温不恒定。'
  },
  {
    name: '两栖动物',
    rep: '青蛙、大鲵',
    skin: '皮肤裸露湿润',
    breath: '幼体鳃；成体肺兼皮肤',
    repro: '体外受精，变态发育，离不开水',
    feature: '幼体生活在水中，用鳃呼吸；成体大多生活在陆地上，也可在水中游泳，用肺呼吸，皮肤可辅助呼吸。生殖发育离不开水。'
  },
  {
    name: '爬行动物',
    rep: '蜥蜴、龟、蛇',
    skin: '角质鳞片或甲',
    breath: '肺',
    repro: '陆地产卵，卵有卵壳',
    feature: '体表覆盖角质的鳞片或甲；用肺呼吸；在陆地上产卵，卵表面有坚韧的卵壳。生殖和发育摆脱了对水环境的依赖，是真正适应陆地生活的脊椎动物。'
  },
  {
    name: '鸟',
    rep: '家鸽、企鹅',
    skin: '覆羽，前肢成翼',
    breath: '肺，气囊辅助',
    repro: '卵生，卵有卵壳',
    feature: '体表覆羽；前肢变成翼；有喙无齿；有气囊辅助肺呼吸，吸气和呼气时肺内都能进行气体交换（双重呼吸）。体温恒定。'
  },
  {
    name: '哺乳动物',
    rep: '家兔、蝙蝠、鲸',
    skin: '被毛，体腔内有膈',
    breath: '肺',
    repro: '胎生、哺乳',
    feature: '体表被毛；体腔内有膈；用肺呼吸；体温恒定；牙齿有门齿、犬齿和臼齿的分化；胎生、哺乳，大大提高后代成活率。'
  }
]

const active = ref(0)
const detail = ref<DetailKey>('gill')
const current = computed(() => groups[active.value])

function pickGroup(i: number) {
  active.value = i
  detail.value = i === 0 ? 'gill' : i === 3 ? 'inhale' : 'focus'
}
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">脊椎动物：五大类群与呼吸适应</span>
      <span class="sub">比较体表、呼吸与生殖特征，重点观察鱼鳃气体交换和鸟的双重呼吸</span>
    </div>

    <div class="picks">
      <button v-for="(g, i) in groups" :key="g.name" :class="{ on: active === i }" @click="pickGroup(i)">
        {{ g.name }}
      </button>
    </div>
    <div class="picks">
      <button :class="{ on: detail === 'gill' }" @click="detail = 'gill'">鱼鳃气体交换</button>
      <button :class="{ on: detail === 'inhale' }" @click="detail = 'inhale'">鸟双重呼吸 · 吸气</button>
      <button :class="{ on: detail === 'exhale' }" @click="detail = 'exhale'">鸟双重呼吸 · 呼气</button>
      <button :class="{ on: detail === 'focus' }" @click="detail = 'focus'">当前类群要点</button>
    </div>

    <svg viewBox="0 0 660 430" role="img" aria-label="五类脊椎动物代表图示、特征对照及鱼鳃与鸟双重呼吸示意图">
      <rect x="0" y="0" width="660" height="430" class="jb-bg" />
      <text x="186" y="22" text-anchor="middle" class="jb-accent" font-size="13">
        代表动物：{{ current.name }}（{{ current.rep }}）
      </text>
      <text x="510" y="22" text-anchor="middle" class="jb-accent" font-size="13">体表 · 呼吸 · 生殖对照</text>

      <!-- 左侧代表动物 -->
      <rect x="14" y="32" width="344" height="216" rx="12" class="jb-panel" />

      <!-- 鱼 -->
      <g v-if="active === 0">
        <path d="M80 144 q62 -48 150 -40 q56 6 78 36 q-22 32 -78 38 q-88 8 -150 -34 z" class="animal" />
        <path d="M308 144 l48 -34 l-12 34 l12 34 z" class="animal" />
        <path d="M170 108 q-18 -38 12 -42 q18 18 12 38 z M180 180 q-16 36 12 40 q18 -16 12 -36 z" class="fin" />
        <path d="M244 160 q22 26 4 34 q-12 -8 -4 -34" class="fin" />
        <circle cx="112" cy="134" r="6" class="eye" />
        <circle cx="112" cy="134" r="2" class="pupil" />
        <path d="M138 110 q-10 34 0 68" class="gill-line" />
        <path d="M148 144 q90 -10 156 0" class="detail-line" />
        <text x="210" y="126" class="jb-text" font-size="9.5">侧线（感知水流方向）</text>
        <text x="114" y="206" class="jb-accent" font-size="9.5">鳃盖</text>
        <text x="186" y="232" text-anchor="middle" class="jb-text" font-size="9.5">靠躯干部和尾部摆动 + 鳍协调游泳</text>
      </g>

      <!-- 两栖动物 -->
      <g v-else-if="active === 1">
        <ellipse cx="186" cy="152" rx="70" ry="44" class="animal amphibian" />
        <circle cx="132" cy="122" r="16" class="animal amphibian" />
        <circle cx="126" cy="116" r="4" class="eye" />
        <path d="M136 188 q-44 12 -56 46 q28 10 44 -14 M236 188 q44 12 56 46 q-28 10 -44 -14" class="leg" />
        <path d="M144 190 q-20 26 -38 32 M228 190 q20 26 38 32" class="leg" />
        <path d="M170 130 q16 -8 32 0 M176 164 q10 6 20 0" class="detail-line" />
        <ellipse cx="188" cy="146" rx="22" ry="12" class="lung" />
        <text x="268" y="110" class="jb-accent" font-size="9.5">肺（结构简单）</text>
        <text x="268" y="128" class="jb-text" font-size="9.5">湿润皮肤辅助呼吸</text>
        <text x="186" y="236" text-anchor="middle" class="jb-text" font-size="9.5">蝌蚪（鳃呼吸）→ 变态发育 → 幼蛙</text>
      </g>

      <!-- 爬行动物 -->
      <g v-else-if="active === 2">
        <path d="M92 180 q30 -22 76 -18 q52 -4 86 -22 q26 -8 44 8" class="animal reptile" />
        <path d="M92 180 q30 20 76 18 q52 4 86 20 q26 8 44 -6" class="animal reptile" />
        <circle cx="292" cy="160" r="3.5" class="eye" />
        <path d="M120 198 l-20 24 M150 198 l-12 26 M206 198 l12 24 M240 196 l20 24" class="leg" />
        <g v-for="(x, i) in [130, 150, 170, 190, 210, 230, 250]" :key="i">
          <path :d="`M${x} 166 l6 -8 l6 8`" class="scale-tick" />
        </g>
        <ellipse cx="108" cy="106" rx="18" ry="24" class="egg" />
        <text x="140" y="98" class="jb-accent" font-size="10">陆地产卵，卵有坚韧卵壳</text>
        <text x="186" y="236" text-anchor="middle" class="jb-text" font-size="9.5">角质鳞片减少水分散失 · 完全用肺呼吸</text>
      </g>

      <!-- 鸟 -->
      <g v-else-if="active === 3">
        <path d="M108 158 q42 -48 112 -36 q44 8 66 34 q-28 32 -76 34 q-58 4 -102 -32 z" class="animal bird" />
        <path d="M170 130 q-24 -48 12 -56 q34 16 28 54" class="wing" />
        <path d="M284 152 l30 6 l-30 10 z" class="beak" />
        <circle cx="268" cy="142" r="4" class="eye" />
        <path d="M150 188 l-14 22 M164 188 l-2 24 M240 188 l10 22" class="leg" />
        <ellipse cx="196" cy="158" rx="26" ry="13" class="lung" />
        <ellipse cx="158" cy="164" rx="10" ry="7" class="sac" />
        <ellipse cx="236" cy="164" rx="10" ry="7" class="sac" />
        <text x="196" y="116" text-anchor="middle" class="jb-accent" font-size="9.5">肺</text>
        <text x="196" y="222" text-anchor="middle" class="jb-text" font-size="9.5">前肢变成翼 · 体表覆羽 · 气囊辅助肺呼吸</text>
      </g>

      <!-- 哺乳动物 -->
      <g v-else>
        <path d="M122 178 q8 -50 72 -52 q58 -2 78 44 q-10 28 -76 30 q-62 2 -74 -22 z" class="animal mammal" />
        <circle cx="278" cy="142" r="24" class="animal mammal" />
        <path d="M268 122 q-12 -44 2 -52 q16 4 14 46 M282 122 q4 -44 18 -48 q10 8 -2 46" class="ear" />
        <circle cx="286" cy="138" r="3.5" class="eye" />
        <path d="M140 190 q-16 4 -20 16 M190 204 l-4 16 M244 202 l6 16" class="leg" />
        <path d="M212 152 q16 6 30 0" class="detail-line" />
        <text x="176" y="146" class="jb-accent" font-size="9.5">膈</text>
        <text x="186" y="236" text-anchor="middle" class="jb-text" font-size="9.5">体表被毛 · 体温恒定 · 胎生、哺乳</text>
      </g>

      <!-- 右侧对照表 -->
      <rect x="370" y="32" width="276" height="216" rx="12" class="jb-panel" />
      <g v-for="(g, i) in groups" :key="g.name" class="table-row" @click="pickGroup(i)">
        <rect x="378" :y="40 + i * 40" width="260" height="36" rx="7" class="row-bg" :class="{ on: active === i }" />
        <text x="386" :y="56 + i * 40" class="jb-text" font-size="10.5">{{ g.name }}</text>
        <text x="442" :y="56 + i * 40" class="jb-text" font-size="9">{{ g.skin }}</text>
        <text x="386" :y="70 + i * 40" class="jb-text" font-size="9">呼吸：{{ g.breath }}</text>
        <text x="514" :y="70 + i * 40" class="jb-text" font-size="9">生殖：{{ g.repro.slice(0, 8) }}</text>
      </g>

      <!-- 下方专项示意图 -->
      <rect x="14" y="260" width="632" height="158" rx="12" class="jb-panel" />

      <template v-if="detail === 'gill'">
        <text x="28" y="282" class="jb-accent" font-size="12">鱼鳃：水从口流入，流经鳃丝后从鳃盖后缘流出</text>
        <path d="M56 336 q40 -28 84 -28 q48 0 84 28 q-36 28 -84 28 q-44 0 -84 -28 z" class="fish-head" />
        <path d="M176 310 q16 26 0 52" class="gill-line" />
        <g v-for="(y, i) in [318, 328, 338, 348, 358]" :key="i">
          <path :d="`M186 ${y} q18 -6 34 0`" class="gill-filament" />
        </g>
        <path d="M40 336 l78 0" class="flow" />
        <path d="M110 330 l8 6 l-8 6" class="flow" />
        <path d="M220 336 l86 0" class="flow" />
        <path d="M298 330 l8 6 l-8 6" class="flow" />
        <text x="76" y="316" text-anchor="middle" class="jb-text" font-size="10">水（含 O₂）由口流入</text>
        <text x="278" y="316" text-anchor="middle" class="jb-text" font-size="10">水从鳃盖后缘流出</text>
        <text x="206" y="298" text-anchor="middle" class="jb-accent" font-size="10">鳃丝多而薄，密布毛细血管</text>
        <line x1="206" y1="302" x2="206" y2="312" class="jb-line" />
        <path d="M204 344 l0 26" class="gas-o2" />
        <path d="M214 370 l0 -26" class="gas-co2" />
        <text x="348" y="326" class="jb-text" font-size="10.5">O₂ 进入血液，血液中的 CO₂ 排入水中</text>
        <text x="348" y="348" class="jb-text" font-size="10.5">鳃由鳃弓、鳃耙和鳃丝组成，气体交换在鳃丝完成</text>
        <text x="348" y="372" class="jb-note-svg" font-size="10">鱼离开水后鳃丝黏连、表面积骤减，难以获得氧</text>
      </template>

      <template v-else-if="detail === 'inhale' || detail === 'exhale'">
        <text x="28" y="282" class="jb-accent" font-size="12">
          鸟的双重呼吸 · {{ detail === 'inhale' ? '吸气时' : '呼气时' }}（吸气和呼气时肺内都能进行气体交换）
        </text>
        <!-- 肺与气囊 -->
        <ellipse cx="196" cy="348" rx="34" ry="26" class="lung big" />
        <ellipse cx="118" cy="348" rx="20" ry="15" class="sac big" />
        <ellipse cx="274" cy="348" rx="20" ry="15" class="sac big" />
        <text x="196" y="352" text-anchor="middle" class="jb-text" font-size="11">肺</text>
        <text x="118" y="352" text-anchor="middle" class="jb-text" font-size="10">气囊</text>
        <text x="274" y="352" text-anchor="middle" class="jb-text" font-size="10">气囊</text>
        <text x="196" y="394" text-anchor="middle" class="jb-accent" font-size="10">气体交换只在肺中进行，气囊本身不能进行气体交换</text>
        <template v-if="detail === 'inhale'">
          <path d="M52 348 l42 0" class="flow" />
          <path d="M86 342 l8 6 l-8 6" class="flow" />
          <path d="M138 348 l26 0" class="flow" />
          <path d="M156 342 l8 6 l-8 6" class="flow" />
          <path d="M140 338 q28 -22 56 -14" class="flow" />
          <path d="M230 330 q26 -8 42 12" class="flow" />
          <text x="330" y="324" class="jb-text" font-size="10.5">一部分空气进入肺进行气体交换</text>
          <text x="330" y="346" class="jb-text" font-size="10.5">另一部分空气进入气囊暂存</text>
          <text x="330" y="374" class="jb-note-svg" font-size="10">吸气：新鲜空气 → 肺 + 后气囊</text>
        </template>
        <template v-else>
          <path d="M138 338 q28 -20 56 -12" class="flow" />
          <path d="M230 326 q26 -4 42 16" class="flow" />
          <path d="M162 342 l-8 6 l8 6" class="flow" />
          <path d="M114 348 l-42 0" class="flow" />
          <path d="M230 348 l26 0" class="flow" />
          <path d="M316 348 l-42 0" class="flow" />
          <text x="330" y="324" class="jb-text" font-size="10.5">气囊收缩，暂存的空气再次经过肺</text>
          <text x="330" y="346" class="jb-text" font-size="10.5">肺内再次完成气体交换后排出</text>
          <text x="330" y="374" class="jb-note-svg" font-size="10">呼气：气囊中空气 → 肺 → 体外</text>
        </template>
      </template>

      <template v-else>
        <text x="28" y="284" class="jb-accent" font-size="12">{{ current.name }} · 适应环境的要点</text>
        <text x="28" y="312" class="jb-text" font-size="11">体表：{{ current.skin }}　｜　呼吸：{{ current.breath }}</text>
        <text x="28" y="338" class="jb-text" font-size="11">生殖：{{ current.repro }}　｜　代表：{{ current.rep }}</text>
        <text x="28" y="368" class="jb-note-svg" font-size="10.5">按“生活环境 → 体表 → 呼吸 → 生殖”理解由水生到陆生的演化线索</text>
      </template>
    </svg>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row">
          <b>{{ current.name }}</b>
          <span class="jb-chip">{{ current.breath }}</span>
          <span class="jb-chip">{{ current.skin }}</span>
        </div>
        <p class="feature">{{ current.feature }}</p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>专项解析</b></div>
        <p class="feature" v-if="detail === 'gill'">
          鳃丝中密布毛细血管，既多又薄。水从口流入、经过鳃丝从鳃盖后缘流出时，水中的氧进入血液，血液中的二氧化碳排入水中。鱼离开水后鳃丝黏连在一起，难以获得氧。
        </p>
        <p class="feature" v-else-if="detail === 'inhale' || detail === 'exhale'">
          吸气时一部分空气进入肺进行气体交换，另一部分进入气囊暂存；呼气时气囊中的空气再次经过肺排出。因此吸气和呼气时肺内都能进行气体交换，称为双重呼吸。气囊只起辅助作用，不能进行气体交换。
        </p>
        <p class="feature" v-else>结合上方图示，记住各类群的“招牌特征”，不要只按生活环境归类。</p>
        <p class="jb-note">
          <b>易错提醒：</b>两栖动物成体用肺呼吸、皮肤辅助；爬行动物才是真正适应陆地生活的脊椎动物；鲸、海豚、蝙蝠是哺乳动物，企鹅、鸵鸟仍属于鸟。
        </p>
      </div>
    </div>

    <p class="jb-note"><b>操作提示：</b>点击类群切换代表动物与对照表高亮；点击“鱼鳃气体交换”“鸟双重呼吸·吸气/呼气”切换下方专项示意图。</p>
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
.animal.amphibian { fill: #14532d; stroke: #4ade80; }
.animal.reptile { fill: #78350f; stroke: #fbbf24; }
.animal.bird { fill: #1e3a8a; stroke: #93c5fd; }
.animal.mammal { fill: #7c2d12; stroke: #fb923c; }
.fin, .wing, .ear { fill: #0e7490; stroke: #67e8f9; stroke-width: 1.5; }
.leg { fill: none; stroke: #67e8f9; stroke-width: 2.4; stroke-linecap: round; }
.eye { fill: #fbbf24; }
.pupil { fill: #0b1220; }
.gill-line { fill: none; stroke: #fbbf24; stroke-width: 2; }
.detail-line { fill: none; stroke: #fbbf24; stroke-width: 1.5; stroke-dasharray: 4 3; }
.scale-tick { fill: none; stroke: #fde68a; stroke-width: 1.2; }
.egg { fill: #fef3c7; stroke: #fbbf24; stroke-width: 2; }
.beak { fill: #fbbf24; }
.lung { fill: #9f1239; stroke: #fb7185; stroke-width: 1.6; }
.lung.big { fill: #9f1239; stroke: #fb7185; stroke-width: 2; }
.sac { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 1.3; }
.sac.big { fill: #1e3a8a; stroke: #93c5fd; stroke-width: 2; }
.fish-head { fill: #164e63; stroke: #67e8f9; stroke-width: 2; }
.gill-filament { fill: none; stroke: #fb7185; stroke-width: 2.2; stroke-linecap: round; }
.flow { fill: none; stroke: #38bdf8; stroke-width: 2.4; stroke-linecap: round; }
.gas-o2 { fill: none; stroke: #4ade80; stroke-width: 2; }
.gas-co2 { fill: none; stroke: #fb7185; stroke-width: 2; }
.jb-note-svg { fill: #fde68a; }
.table-row { cursor: pointer; }
.row-bg { fill: #0b1220; stroke: #334155; stroke-width: 1; }
.row-bg.on { fill: #172554; stroke: #fbbf24; stroke-width: 1.8; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-chip { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.jb-note { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.jb-note b { color: #fbbf24; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
