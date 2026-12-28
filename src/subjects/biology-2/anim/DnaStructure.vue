<script setup lang="ts">
import { computed, ref } from 'vue'

const pairs = [
  { left: 'A', right: 'T', bonds: 2, y: 86 },
  { left: 'G', right: 'C', bonds: 3, y: 146 },
  { left: 'C', right: 'G', bonds: 3, y: 206 },
  { left: 'T', right: 'A', bonds: 2, y: 266 },
  { left: 'A', right: 'T', bonds: 2, y: 326 }
]
const active = ref(0)

const pairButtons = computed(() =>
  pairs.map((p, i) => `第 ${i + 1} 对 ${p.left}—${p.right}（${p.bonds} 个氢键）`)
)

const activePair = computed(() => pairs[active.value])
const activeText = computed(() => {
  const p = activePair.value
  const isAT = (p.left === 'A' && p.right === 'T') || (p.left === 'T' && p.right === 'A')
  return isAT
    ? `${p.left} 与 ${p.right} 互补配对，二者之间形成 2 个氢键（A=T）。`
    : `${p.left} 与 ${p.right} 互补配对，二者之间形成 3 个氢键（G≡C）。`
})

const nodes = Array.from({ length: 11 }, (_, i) => ({
  y: 56 + i * 30,
  kind: i % 2 === 0 ? 'P' : 'S'
}))

const aOptions = [20, 22, 25, 30]
const aPercent = ref(22)
const calc = computed(() => {
  const a = aPercent.value
  const t = a
  const g = (100 - 2 * a) / 2
  const c = g
  const totalBases = 2000
  const aCount = (totalBases * a) / 100
  const gCount = (totalBases * g) / 100
  return {
    a,
    t,
    g,
    c,
    sumAG: a + g,
    sumAT: a + t,
    aCount,
    gCount,
    hBonds: 2 * aCount + 3 * gCount
  }
})

const bondsLines = (y: number, bonds: number) => {
  if (bonds === 2) return [y - 6, y + 6]
  return [y - 8, y, y + 8]
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">DNA 的双螺旋结构</span>
      <span class="sub">反向平行、磷酸-脱氧核糖骨架与碱基互补配对（A—T、G—C）</span>
    </div>

    <div class="picks">
      <button v-for="(label, i) in pairButtons" :key="i" :class="{ on: active === i }" @click="active = i">
        {{ label }}
      </button>
    </div>

    <svg viewBox="0 0 640 440" role="img" aria-label="DNA 双链反向平行结构与碱基互补配对示意图">
      <rect x="0" y="0" width="640" height="440" class="b2-bg" />
      <text x="320" y="26" text-anchor="middle" class="b2-accent" font-size="14">
        DNA 双螺旋结构（平面展开示意）
      </text>

      <!-- 两条反向平行的主链箭头 -->
      <line x1="120" y1="48" x2="120" y2="374" class="backbone" />
      <line x1="520" y1="48" x2="520" y2="374" class="backbone" />
      <line x1="88" y1="48" x2="88" y2="366" class="strand-arrow" />
      <path d="M 80 356 L 88 374 L 96 356" class="strand-arrow" />
      <text x="88" y="40" text-anchor="middle" class="b2-accent" font-size="11">5'</text>
      <text x="88" y="392" text-anchor="middle" class="b2-accent" font-size="11">3'</text>
      <line x1="552" y1="48" x2="552" y2="366" class="strand-arrow" />
      <path d="M 544 58 L 552 40 L 560 58" class="strand-arrow" />
      <text x="552" y="40" text-anchor="middle" class="b2-accent" font-size="11">3'</text>
      <text x="552" y="392" text-anchor="middle" class="b2-accent" font-size="11">5'</text>

      <!-- 磷酸-脱氧核糖交替连接形成的基本骨架 -->
      <g v-for="(n, i) in nodes" :key="i">
        <template v-if="n.kind === 'P'">
          <circle cx="120" :cy="n.y" r="12" class="phos" />
          <text x="120" :y="n.y + 4" text-anchor="middle" class="b2-text" font-size="9">P</text>
          <circle cx="520" :cy="n.y" r="12" class="phos" />
          <text x="520" :y="n.y + 4" text-anchor="middle" class="b2-text" font-size="9">P</text>
        </template>
        <template v-else>
          <polygon points="0,-12 11,-4 7,11 -7,11 -11,-4" :transform="`translate(120 ${n.y})`" class="sugar" />
          <polygon points="0,-12 11,-4 7,11 -7,11 -11,-4" :transform="`translate(520 ${n.y}) rotate(180)`" class="sugar" />
        </template>
      </g>

      <line x1="536" y1="56" x2="570" y2="56" class="leader" />
      <text x="574" y="60" class="b2-text" font-size="9.5">磷酸</text>
      <line x1="536" y1="86" x2="570" y2="86" class="leader" />
      <text x="574" y="90" class="b2-text" font-size="9.5">脱氧核糖</text>
      <text x="570" y="112" class="b2-text" font-size="8">磷酸与脱氧核糖</text>
      <text x="570" y="124" class="b2-text" font-size="8">交替连接成骨架</text>
      <text x="34" y="72" class="b2-text" font-size="8.5">另一条链反向</text>
      <text x="34" y="84" class="b2-text" font-size="8.5">排列（反向平行）</text>

      <!-- 碱基对与氢键 -->
      <g v-for="(p, i) in pairs" :key="i" class="pair" :class="{ on: active === i }" @click="active = i">
        <rect x="154" :y="p.y - 26" width="332" height="52" rx="10" class="pair-hl" />
        <line x1="132" :y1="p.y" x2="170" :y2="p.y" class="link" />
        <line x1="470" :y1="p.y" x2="508" :y2="p.y" class="link" />

        <rect x="170" :y="p.y - 16" width="54" height="32" rx="7" class="base" :class="'base-' + p.left" />
        <text x="197" :y="p.y + 6" text-anchor="middle" class="b2-text" font-size="16">{{ p.left }}</text>
        <rect x="416" :y="p.y - 16" width="54" height="32" rx="7" class="base" :class="'base-' + p.right" />
        <text x="443" :y="p.y + 6" text-anchor="middle" class="b2-text" font-size="16">{{ p.right }}</text>

        <line
          v-for="(by, bi) in bondsLines(p.y, p.bonds)"
          :key="bi"
          x1="276"
          :y1="by"
          x2="364"
          :y2="by"
          class="hbond"
          :class="{ strong: p.bonds === 3 }"
        />
        <text x="320" :y="p.y - 16" text-anchor="middle" class="b2-accent" font-size="9.5">
          {{ p.bonds }} 个氢键
        </text>
      </g>

      <rect x="20" y="402" width="600" height="30" rx="8" class="b2-panel" />
      <text x="320" y="421" text-anchor="middle" class="b2-text" font-size="10">
        外侧：磷酸和脱氧核糖交替连接构成基本骨架；内侧：碱基互补配对（A=T，G≡C）
      </text>
    </svg>

    <div class="grid2">
      <div class="info">
        <div class="name-row">
          <b>当前碱基对：{{ activePair.left }} — {{ activePair.right }}</b>
          <span class="tag">{{ activePair.bonds }} 个氢键</span>
        </div>
        <p class="feature">{{ activeText }}</p>
        <p class="feature">
          左链 <b>5'→3'</b>（从上到下），右链 <b>3'→5'</b>（从上到下），两条链反向平行；碱基排列在内侧，通过氢键连接成碱基对。
        </p>
        <p class="tip">
          A 与 T 之间 2 个氢键，G 与 C 之间 3 个氢键；G—C 的比例越高，DNA 分子越稳定。
        </p>
      </div>

      <div class="info">
        <div class="name-row">
          <b>碱基数量计算</b>
          <span class="tag">双链 DNA</span>
        </div>
        <div class="picks calc-picks">
          <button v-for="a in aOptions" :key="a" :class="{ on: aPercent === a }" @click="aPercent = a">
            A 占 {{ a }}%
          </button>
        </div>
        <table class="calc-table">
          <tbody>
            <tr>
              <th>A = T</th>
              <td>{{ calc.a }}%</td>
              <th>G = C</th>
              <td>{{ calc.g }}%</td>
            </tr>
            <tr>
              <th>A + T</th>
              <td>{{ calc.sumAT }}%</td>
              <th>A + G</th>
              <td>{{ calc.sumAG }}%</td>
            </tr>
          </tbody>
        </table>
        <p class="feature">
          若该 DNA 含 1000 个碱基对（2000 个碱基）：A = T = <b>{{ calc.aCount }}</b> 个，G = C = <b>{{ calc.gCount }}</b> 个，
          氢键数 = 2×{{ calc.aCount }} + 3×{{ calc.gCount }} = <b>{{ calc.hBonds }}</b> 个。
        </p>
        <p class="tip">
          双链 DNA 中：A = T、G = C，嘌呤碱基（A + G）= 嘧啶碱基（T + C）= 全部碱基的 50%；A + T 与 G + C 之和为 100%。
        </p>
      </div>
    </div>

    <div class="notes">
      <p><b>结构要点：</b>DNA 由两条反向平行的脱氧核苷酸链盘绕成双螺旋结构；磷酸和脱氧核糖交替连接排列在外侧构成基本骨架；碱基排列在内侧，遵循碱基互补配对原则：A 与 T 配对（2 个氢键），G 与 C 配对（3 个氢键）。</p>
      <p><b>特性：</b>稳定性（骨架稳定、碱基配对、氢键连接）；多样性（脱氧核苷酸数目和排列顺序千变万化，n 个碱基对有 4ⁿ 种排列方式）；特异性（每种 DNA 有特定的碱基排列顺序）。</p>
      <p><b>化学组成：</b>组成元素 C、H、O、N、P；基本单位是脱氧核苷酸，由一分子磷酸、一分子脱氧核糖和一分子含氮碱基组成，共 4 种。</p>
    </div>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b; border: 1px solid #334155; border-radius: 16px;
  padding: 16px; margin: 20px 0; color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button {
  background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px;
  padding: 6px 10px; font-size: 12px; cursor: pointer;
}
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
svg { width: 100%; height: auto; border-radius: 12px; display: block; }
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.5; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #fbbf24; }
.backbone { stroke: #64748b; stroke-width: 5; stroke-linecap: round; }
.strand-arrow { stroke: #38bdf8; stroke-width: 2.5; stroke-linecap: round; fill: none; }
.phos { fill: #0f172a; stroke: #fbbf24; stroke-width: 2; }
.sugar { fill: #1e293b; stroke: #93c5fd; stroke-width: 2; }
.leader { stroke: #64748b; stroke-width: 1; stroke-dasharray: 3 2; }
.link { stroke: #94a3b8; stroke-width: 2.5; }
.pair { cursor: pointer; }
.pair-hl { fill: none; stroke: transparent; stroke-width: 2; stroke-dasharray: 6 4; }
.pair.on .pair-hl { stroke: #fbbf24; }
.base { stroke-width: 2; }
.base-A { fill: #14532d; stroke: #4ade80; }
.base-T { fill: #422006; stroke: #fb923c; }
.base-G { fill: #4c1d95; stroke: #c084fc; }
.base-C { fill: #0e2a3a; stroke: #38bdf8; }
.hbond { stroke: #94a3b8; stroke-width: 2; stroke-dasharray: 5 4; }
.hbond.strong { stroke: #fbbf24; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.tag { font-size: 10.5px; color: #7dd3fc; background: #0e2a3a; border: 1px solid #0e7490; border-radius: 999px; padding: 2px 9px; }
.feature { margin: 9px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.feature b { color: #93c5fd; }
.tip { margin: 10px 0 0; font-size: 11.5px; color: #fde68a; line-height: 1.7; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; }
.calc-picks { margin: 10px 0 6px; }
.calc-table { width: 100%; border-collapse: collapse; margin-top: 4px; font-size: 11.5px; }
.calc-table th { background: #172554; color: #93c5fd; padding: 5px 4px; border: 1px solid #334155; font-weight: 700; }
.calc-table td { text-align: center; padding: 5px 4px; border: 1px solid #334155; color: #7dd3fc; font-family: Consolas, monospace; }
.notes { margin-top: 10px; background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; }
.notes p { margin: 4px 0; font-size: 12px; color: #cbd5e1; line-height: 1.7; }
.notes b { color: #93c5fd; }
@media (max-width: 720px) {
  .grid2 { grid-template-columns: 1fr; }
}
</style>
