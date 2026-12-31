<script setup lang="ts">
import { computed, ref } from 'vue'

type Gland = 'growth' | 'thyroid' | 'insulin' | 'adrenaline'
type Level = 'normal' | 'low' | 'high'

const glands: { key: Gland; label: string; hormone: string; x: number; y: number }[] = [
  { key: 'growth', label: '垂体', hormone: '生长激素', x: 172, y: 108 },
  { key: 'thyroid', label: '甲状腺', hormone: '甲状腺激素', x: 172, y: 142 },
  { key: 'insulin', label: '胰岛', hormone: '胰岛素', x: 172, y: 196 },
  { key: 'adrenaline', label: '肾上腺', hormone: '肾上腺素', x: 150, y: 166 }
]
const levels: { key: Level; label: string; pct: number }[] = [
  { key: 'low', label: '分泌不足', pct: 28 },
  { key: 'normal', label: '正常分泌', pct: 56 },
  { key: 'high', label: '分泌过多', pct: 94 }
]
const effects: Record<Gland, { normal: string; low: string; high: string }> = {
  growth: {
    normal: '促进生长发育，幼年时分泌正常使身高正常增长。',
    low: '幼年生长激素不足患侏儒症：身材矮小，但智力一般正常。',
    high: '幼年生长激素过多患巨人症：身材异常高大。'
  },
  thyroid: {
    normal: '促进新陈代谢和生长发育，提高神经系统兴奋性；碘是合成原料。',
    low: '幼年甲状腺激素不足患呆小症：身材矮小且智力低下；缺碘可致地方性甲状腺肿。',
    high: '甲状腺激素过多易患甲亢：代谢亢进、消瘦、心跳快、易激动。'
  },
  insulin: {
    normal: '调节糖在体内的吸收、利用和转化，降低血糖浓度。',
    low: '胰岛素分泌不足会使血糖升高，可能患糖尿病，可注射胰岛素治疗（不能口服）。',
    high: '胰岛素过多会使血糖降得过低，出现头晕、出汗、乏力等低血糖症状。'
  },
  adrenaline: {
    normal: '平静状态下少量分泌，维持正常生理活动。',
    low: '应急能力下降，遇紧张刺激时心跳加快、血压升高不明显。',
    high: '紧急情况下分泌增多：心跳加快、血压升高、面红耳赤，属应急反应。'
  }
}

const gland = ref<Gland>('growth')
const level = ref<Level>('normal')

const activeGland = computed(() => glands.find((g) => g.key === gland.value)!)
const activeLevel = computed(() => levels.find((l) => l.key === level.value)!)
const effect = computed(() => effects[gland.value][level.value])
const dotCount = computed(() => (level.value === 'low' ? 2 : level.value === 'normal' ? 4 : 8))
const hormoneDots = computed(() =>
  Array.from({ length: dotCount.value }, (_, i) => {
    const t = (i + 0.5) / dotCount.value
    const angle = t * Math.PI * 2
    return {
      x: 172 + Math.cos(angle) * 74,
      y: 188 + Math.sin(angle) * 74
    }
  })
)
const effectLines = computed(() => {
  const out: string[] = []
  for (let i = 0; i < effect.value.length; i += 17) out.push(effect.value.slice(i, i + 17))
  return out.slice(0, 5)
})

function setGland(g: Gland) {
  gland.value = g
}
function reset() {
  gland.value = 'growth'
  level.value = 'normal'
}
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">激素调节：主要内分泌腺与激素</span>
      <span class="sub">点击内分泌腺与分泌水平，观察激素随血液运输及分泌异常的表现</span>
    </div>

    <div class="picks">
      <button v-for="g in glands" :key="g.key" type="button" :class="{ on: gland === g.key }" @click="setGland(g.key)">
        {{ g.label }} · {{ g.hormone }}
      </button>
    </div>
    <div class="picks">
      <button v-for="l in levels" :key="l.key" type="button" :class="{ on: level === l.key }" @click="level = l.key">
        {{ l.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="人体主要内分泌腺位置与激素分泌异常影响示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />
      <defs>
        <marker id="hor-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-accent)" />
        </marker>
      </defs>

      <!-- 左：人体与血液循环 -->
      <rect x="14" y="14" width="330" height="294" rx="12" class="panel" />
      <text x="28" y="36" class="accent" font-size="12.5">内分泌腺无导管，激素直接进入血液</text>
      <!-- 人体轮廓 -->
      <circle cx="172" cy="76" r="26" class="body" />
      <path d="M148 108 Q172 98 196 108 L206 198 Q172 210 138 198 Z" class="body" />
      <path d="M148 112 L116 186 L130 194 L154 144 M196 112 L228 186 L214 194 L190 144" class="body" />
      <path d="M148 198 L140 282 L158 282 L168 214 M196 198 L204 282 L186 282 L176 214" class="body" />
      <!-- 血管环路 -->
      <ellipse cx="172" cy="188" rx="74" ry="74" class="vessel" />
      <path d="M246 188 L252 188" class="vessel" marker-end="url(#hor-arrow)" />
      <circle v-for="(d, i) in hormoneDots" :key="i" :cx="d.x" :cy="d.y" r="4.5" class="hormone" />
      <!-- 四个腺体位置 -->
      <g v-for="g in glands" :key="g.key" class="clickable" @click="setGland(g.key)">
        <circle :cx="g.x" :cy="g.y" :r="g.key === gland ? 11 : 7" class="gland" :class="{ on: g.key === gland }" />
      </g>
      <line :x1="activeGland.x + 10" :y1="activeGland.y" x2="262" y2="120" class="leader" />
      <text x="266" y="116" class="title-txt" font-size="10">{{ activeGland.label }}</text>
      <text x="266" y="132" class="txt" font-size="9.5">分泌{{ activeGland.hormone }}</text>
      <text x="28" y="296" class="muted" font-size="9.2">激素含量极少，但调节作用显著；随血液循环运送到全身。</text>

      <!-- 右：分泌状态与效应 -->
      <rect x="356" y="14" width="290" height="294" rx="12" class="panel" />
      <text x="370" y="36" class="accent" font-size="12.5">{{ activeGland.hormone }} · {{ activeLevel.label }}</text>
      <!-- 水平条 -->
      <text x="370" y="64" class="muted" font-size="9.5">相对分泌水平</text>
      <rect x="370" y="72" width="252" height="14" rx="7" class="bar-bg" />
      <rect x="370" y="72" :width="activeLevel.pct * 2.52" height="14" rx="7" class="bar-fill" />
      <text x="370" y="102" class="title-txt" font-size="10.5">作用与分泌异常</text>
      <rect x="368" y="112" width="266" height="106" rx="9" class="callout" />
      <text v-for="(line, i) in effectLines" :key="i" x="380" :y="135 + i * 18" class="txt" font-size="10">{{ line }}</text>
      <text x="370" y="246" class="accent" font-size="10.5">记忆要点</text>
      <text x="370" y="266" class="txt" font-size="9.5">· 生长激素：幼年不足→侏儒症；过多→巨人症</text>
      <text x="370" y="284" class="txt" font-size="9.5">· 甲状腺激素：幼年不足→呆小症；碘为原料</text>
      <text x="370" y="302" class="txt" font-size="9.5">· 胰岛素：降血糖，不足→糖尿病</text>

      <!-- 底部 -->
      <rect x="14" y="320" width="632" height="86" rx="12" class="panel" />
      <text x="28" y="344" class="accent" font-size="10.5">神经调节与激素调节共同作用</text>
      <text x="28" y="368" class="txt" font-size="10">
        例如情绪激动时，大脑皮层兴奋促使肾上腺分泌肾上腺素，心跳加快、血压升高；其中以神经调节为主。
      </text>
      <text x="28" y="392" class="muted" font-size="9.5">
        侏儒症与呆小症都身材矮小，但呆小症还伴有智力低下，原因是甲状腺激素影响神经系统发育。
      </text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">当前：{{ activeGland.label }} · {{ activeGland.hormone }} · {{ activeLevel.label }}</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ effect }}</span></div>
    <div class="note">胰岛素是蛋白质类激素，口服会被消化分解，糖尿病患者需注射胰岛素；激素调节与神经调节相互配合，共同维持人体各项生命活动。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.title-txt { fill: var(--jb3-title); }
.body { fill: var(--jb3-organ); fill-opacity: 0.25; stroke: var(--jb3-organ-stroke); stroke-width: 1.8; }
.vessel { fill: none; stroke: var(--jb3-rose); stroke-width: 2; stroke-dasharray: 6 4; }
.hormone { fill: var(--jb3-amber); stroke: var(--jb3-white); stroke-width: 1; }
.gland { fill: var(--jb3-purple); fill-opacity: 0.5; stroke: var(--jb3-purple); stroke-width: 1.6; }
.gland.on { fill: var(--jb3-green); stroke: var(--jb3-green-deep); stroke-width: 2.4; }
.leader { stroke: var(--jb3-muted); stroke-width: 1; stroke-dasharray: 3 2; }
.bar-bg { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.bar-fill { fill: var(--jb3-accent-strong); }
.callout { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.clickable { cursor: pointer; }
.controls { margin-top: 8px; }
</style>
