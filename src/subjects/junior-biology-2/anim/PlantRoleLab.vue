<script setup lang="ts">
import { computed, ref } from 'vue'

type RoleKey = 'water' | 'carbon' | 'food' | 'soil'
type ModeKey = 'day' | 'night' | 'balance'

const roles: { key: RoleKey; name: string; desc: string; tip: string }[] = [
  { key: 'water', name: '促进水循环', desc: '根吸收土壤水分，经蒸腾作用以水蒸气进入大气，参与生物圈的水循环。', tip: '植物通过吸水和蒸腾作用促进生物圈的水循环，还能涵养水源、保持水土。' },
  { key: 'carbon', name: '维持碳氧平衡', desc: '光合作用消耗 CO₂ 释放 O₂，呼吸作用消耗 O₂ 释放 CO₂，共同维持大气中碳—氧相对平衡。', tip: '绿色植物是生物圈中有机物的制造者，对维持大气中二氧化碳和氧气的相对平衡起重要作用。' },
  { key: 'food', name: '提供有机物和能量', desc: '植物制造有机物，是食物链的起点，为人和动物提供食物与能量。', tip: '动物直接或间接以植物为食，植物固定的太阳能沿食物链和食物网流动。' },
  { key: 'soil', name: '保持水土改良土壤', desc: '根系固着土壤，枯枝落叶经分解形成腐殖质，增加土壤肥力。', tip: '植被能防风固沙、减少水土流失；植树造林是保护生态环境的重要措施。' }
]
const modes: { key: ModeKey; name: string; desc: string; co2: string; o2: string }[] = [
  { key: 'day', name: '白天（光合强于呼吸）', desc: '吸收较多 CO₂，释放较多 O₂', co2: '↓ 减少', o2: '↑ 增多' },
  { key: 'night', name: '夜间（只有呼吸）', desc: '吸收 O₂，释放 CO₂', co2: '↑ 增多', o2: '↓ 减少' },
  { key: 'balance', name: '长期相对平衡', desc: '光合作用与呼吸作用总体维持动态平衡', co2: '相对稳定', o2: '相对稳定' }
]

const role = ref<RoleKey>('carbon')
const mode = ref<ModeKey>('day')
const activeRole = computed(() => roles.find((r) => r.key === role.value)!)
const activeMode = computed(() => modes.find((m) => m.key === mode.value)!)

function reset() {
  role.value = 'carbon'
  mode.value = 'day'
}
</script>

<template>
  <div class="player jb2-player">
    <div class="head">
      <span class="title">植物在自然界中的作用</span>
      <span class="sub">切换作用主题与昼夜状态，观察水循环、碳氧平衡、食物链与水土保持</span>
    </div>

    <div class="picks">
      <button v-for="r in roles" :key="r.key" type="button" :class="{ on: role === r.key }" @click="role = r.key">
        {{ r.name }}
      </button>
    </div>
    <div class="picks">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="mode = m.key">
        {{ m.name }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="绿色植物在水循环、碳氧平衡、食物链和保持水土中的作用示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb2-bg)" />
      <defs>
        <marker id="rol-arrow-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-water)" />
        </marker>
        <marker id="rol-arrow-a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-amber)" />
        </marker>
        <marker id="rol-arrow-g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb2-green)" />
        </marker>
      </defs>

      <!-- 左：生态系统 -->
      <rect x="14" y="14" width="408" height="296" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="13">生物圈中的绿色植物 · {{ activeRole.name }}</text>

      <!-- 太阳与云 -->
      <circle cx="66" cy="72" r="18" :fill="mode === 'night' ? 'var(--jb2-muted)' : 'var(--jb2-amber)'" :opacity="mode === 'night' ? 0.4 : 1" />
      <text x="66" y="102" text-anchor="middle" class="muted" font-size="9">{{ mode === 'night' ? '夜间' : '太阳光能' }}</text>
      <ellipse cx="330" cy="76" rx="42" ry="18" class="cloud" />
      <ellipse cx="360" cy="70" rx="26" ry="14" class="cloud" />

      <!-- 地面 -->
      <rect x="28" y="240" width="380" height="54" class="soil-bg" />
      <line x1="28" y1="240" x2="408" y2="240" class="soil-line" />

      <!-- 大树 -->
      <path d="M210 240 L210 148" class="trunk" />
      <path d="M210 240 q-30 10 -50 32 M210 240 q6 14 4 34 M210 240 q30 10 50 30" class="root" />
      <ellipse cx="210" cy="132" rx="64" ry="44" class="crown" :class="{ halo: role === 'water' || role === 'carbon' || role === 'food' || role === 'soil' }" />
      <ellipse cx="168" cy="148" rx="30" ry="22" class="crown" />
      <ellipse cx="252" cy="148" rx="30" ry="22" class="crown" />
      <text x="210" y="136" text-anchor="middle" class="ink" font-size="11">绿色植物</text>

      <!-- 动物与枯枝落叶 -->
      <ellipse cx="348" cy="228" rx="16" ry="10" class="animal" />
      <circle cx="364" cy="216" r="7" class="animal" />
      <text x="350" y="252" text-anchor="middle" class="txt" font-size="9">动物</text>
      <path d="M74 240 q10 -8 22 0 q-10 8 -22 0 Z" class="leaf-litter" />
      <text x="84" y="262" text-anchor="middle" class="muted" font-size="9">枯枝落叶</text>

      <!-- 水循环箭头 -->
      <g v-if="role === 'water'">
        <line x1="210" y1="90" x2="310" y2="80" class="water-line" marker-end="url(#rol-arrow-b)" />
        <text x="256" y="78" text-anchor="middle" class="water-txt" font-size="9.5">蒸腾水蒸气</text>
        <line x1="330" y1="96" x2="318" y2="226" class="water-line" marker-end="url(#rol-arrow-b)" />
        <text x="338" y="162" class="water-txt" font-size="9.5">降水</text>
        <line x1="150" y1="268" x2="196" y2="244" class="water-line" marker-end="url(#rol-arrow-b)" />
        <text x="100" y="282" class="water-txt" font-size="9.5">根吸收水分</text>
      </g>

      <!-- 碳氧平衡箭头 -->
      <g v-else-if="role === 'carbon'">
        <rect x="34" y="108" width="62" height="34" rx="8" class="gas-box" />
        <text x="65" y="129" text-anchor="middle" class="co2-txt" font-size="10">CO₂</text>
        <rect x="322" y="108" width="62" height="34" rx="8" class="gas-box" />
        <text x="353" y="129" text-anchor="middle" class="o2-txt" font-size="10">O₂</text>
        <line x1="96" y1="122" x2="150" y2="126" class="co2-line" :opacity="mode === 'night' ? 0.3 : 1" marker-end="url(#rol-arrow-a)" />
        <line x1="272" y1="126" x2="322" y2="124" class="o2-line" :opacity="mode === 'night' ? 0.3 : 1" marker-end="url(#rol-arrow-g)" />
        <line x1="150" y1="146" x2="96" y2="142" class="co2-line" :opacity="mode === 'day' ? 0.45 : 1" marker-end="url(#rol-arrow-a)" />
        <line x1="322" y1="146" x2="272" y2="144" class="o2-line" :opacity="mode === 'day' ? 0.45 : 1" marker-end="url(#rol-arrow-g)" />
        <text x="210" y="196" text-anchor="middle" class="accent" font-size="10">
          {{ mode === 'day' ? '光合作用强：吸收 CO₂、释放 O₂' : mode === 'night' ? '夜间呼吸：吸收 O₂、释放 CO₂' : '光合与呼吸总体维持动态平衡' }}
        </text>
      </g>

      <!-- 食物链 -->
      <g v-else-if="role === 'food'">
        <line x1="258" y1="184" x2="324" y2="212" class="food-line" marker-end="url(#rol-arrow-g)" />
        <text x="292" y="190" text-anchor="middle" class="accent" font-size="9.5">有机物与能量</text>
        <text x="210" y="282" text-anchor="middle" class="txt" font-size="9.5">植物（生产者）→ 植食动物 → 肉食动物</text>
      </g>

      <!-- 保持水土 -->
      <g v-else>
        <line x1="210" y1="240" x2="210" y2="284" class="water-line" marker-end="url(#rol-arrow-b)" />
        <text x="222" y="278" class="water-txt" font-size="9.5">根系固土、减缓地表径流</text>
        <text x="210" y="196" text-anchor="middle" class="accent" font-size="9.5">枯枝落叶 → 腐殖质 → 改良土壤</text>
      </g>

      <!-- 右上：碳氧与昼夜 -->
      <rect x="434" y="14" width="212" height="140" rx="12" class="panel" />
      <text x="448" y="36" class="accent" font-size="13">碳—氧平衡</text>
      <text x="448" y="60" class="txt" font-size="10">{{ activeMode.name }}</text>
      <text x="448" y="80" class="muted" font-size="9.5">{{ activeMode.desc }}</text>
      <text x="448" y="108" class="co2-txt" font-size="11">CO₂：{{ activeMode.co2 }}</text>
      <text x="448" y="132" class="o2-txt" font-size="11">O₂：{{ activeMode.o2 }}</text>

      <!-- 右下：作用清单 -->
      <rect x="434" y="164" width="212" height="146" rx="12" class="panel" />
      <text x="448" y="186" class="accent" font-size="13">四大作用</text>
      <g v-for="(r, i) in roles" :key="r.key" class="clickable" @click="role = r.key">
        <rect x="446" :y="196 + i * 27" width="188" height="23" rx="6" class="role-row" :class="{ on: role === r.key }" />
        <circle :cx="458" :cy="207 + i * 27" r="3.5" :fill="role === r.key ? 'var(--jb2-amber)' : 'var(--jb2-muted)'" />
        <text x="468" :y="211 + i * 27" :class="role === r.key ? 'accent' : 'txt'" font-size="9.8">{{ r.name }}</text>
      </g>

      <!-- 底部 -->
      <rect x="14" y="320" width="632" height="88" rx="12" class="panel" />
      <text x="28" y="342" class="accent" font-size="11.5">{{ activeRole.name }}：{{ activeRole.desc }}</text>
      <text x="28" y="368" class="txt" font-size="10.5">{{ activeRole.tip }}</text>
      <text x="28" y="392" class="title-txt" font-size="10">提示：呼吸作用昼夜都进行，光合作用只在有光时进行；低碳生活与植树造林有助于维持碳氧平衡。</text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">作用：{{ activeRole.name }} · 时段：{{ activeMode.name }}</span>
    </div>

    <div class="row">
      <b>结论：</b>
      <span>{{ activeRole.tip }}</span>
    </div>
    <div class="note">绿色植物通过光合作用制造有机物、储存能量并维持碳氧平衡；通过蒸腾作用参与水循环；根系还能保持水土、改良土壤。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb2-panel-alt); stroke: var(--jb2-border); stroke-width: 1.4; }
.txt { fill: var(--jb2-text); }
.muted { fill: var(--jb2-muted); }
.accent { fill: var(--jb2-amber); }
.title-txt { fill: var(--jb2-title); }
.ink { fill: var(--jb2-ink); }
.water-txt { fill: var(--jb2-water); }
.co2-txt { fill: var(--jb2-co2); }
.o2-txt { fill: var(--jb2-oxygen); }
.cloud { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.soil-bg { fill: var(--jb2-soil); opacity: 0.3; }
.soil-line { stroke: var(--jb2-soil); stroke-width: 2; }
.trunk { fill: none; stroke: var(--jb2-soil); stroke-width: 8; stroke-linecap: round; }
.root { fill: none; stroke: var(--jb2-soil); stroke-width: 2.4; stroke-linecap: round; }
.crown { fill: var(--jb2-green-deep); stroke: var(--jb2-green); stroke-width: 1.6; }
.crown.halo { stroke: var(--jb2-green); stroke-width: 2.4; }
.animal { fill: var(--jb2-amber-deep); stroke: var(--jb2-amber); stroke-width: 1.4; }
.leaf-litter { fill: var(--jb2-amber-deep); stroke: var(--jb2-amber); stroke-width: 1.2; }
.water-line { stroke: var(--jb2-water); stroke-width: 2.2; stroke-dasharray: 5 3; }
.gas-box { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1.4; }
.co2-line { stroke: var(--jb2-co2); stroke-width: 2.2; }
.o2-line { stroke: var(--jb2-green); stroke-width: 2.2; }
.food-line { stroke: var(--jb2-green); stroke-width: 2.4; }
.role-row { fill: var(--jb2-panel); stroke: var(--jb2-border); stroke-width: 1; }
.role-row.on { fill: var(--jb2-on); stroke: var(--jb2-accent-strong); }
.clickable { cursor: pointer; }
</style>
