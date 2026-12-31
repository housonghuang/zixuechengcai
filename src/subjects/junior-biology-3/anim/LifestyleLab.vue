<script setup lang="ts">
import { computed, ref } from 'vue'

type Dimension = 'body' | 'mental' | 'social'
type Habit = 'sleep' | 'diet' | 'exercise' | 'smoke' | 'alcohol' | 'stayup' | 'salty' | 'sedentary'

const dimensions: { key: Dimension; label: string; desc: string; score: number }[] = [
  { key: 'body', label: '身体上', desc: '体质良好、作息规律、合理膳食、适量运动', score: 84 },
  { key: 'mental', label: '心理上', desc: '情绪稳定、乐观自信、能调节压力与挫折', score: 82 },
  { key: 'social', label: '社会适应方面', desc: '善于沟通合作、遵守规则、关心他人', score: 80 }
]
const habits: { key: Habit; label: string; healthy: boolean; risk: string }[] = [
  { key: 'sleep', label: '规律作息', healthy: true, risk: '' },
  { key: 'diet', label: '均衡饮食', healthy: true, risk: '' },
  { key: 'exercise', label: '适量运动', healthy: true, risk: '' },
  { key: 'smoke', label: '吸烟', healthy: false, risk: '肺癌、慢性支气管炎、心脑血管疾病' },
  { key: 'alcohol', label: '酗酒', healthy: false, risk: '肝脏损伤、高血压、神经系统损害' },
  { key: 'stayup', label: '熬夜', healthy: false, risk: '免疫力下降、注意力减退、代谢紊乱' },
  { key: 'salty', label: '高盐高脂饮食', healthy: false, risk: '高血压、肥胖、糖尿病' },
  { key: 'sedentary', label: '缺乏运动', healthy: false, risk: '肥胖、心脑血管疾病、肌肉力量下降' }
]

const defaultOn: Record<Habit, boolean> = {
  sleep: true, diet: true, exercise: true,
  smoke: false, alcohol: false, stayup: false, salty: false, sedentary: false
}
const dim = ref<Dimension>('body')
const on = ref<Record<Habit, boolean>>({ ...defaultOn })

const activeDim = computed(() => dimensions.find((d) => d.key === dim.value)!)
const goodCount = computed(() => habits.filter((h) => h.healthy && on.value[h.key]).length)
const badList = computed(() => habits.filter((h) => !h.healthy && on.value[h.key]))
const riskScore = computed(() => Math.min(100, badList.value.length * 20 + (3 - goodCount.value) * 10))
const healthScore = computed(() => Math.max(20, 100 - riskScore.value))
const bodyBar = computed(() => Math.max(20, activeDim.value.score - badList.value.length * 8 + (goodCount.value - 3) * 4))
const riskText = computed(() =>
  badList.value.length ? badList.value.map((b) => b.label + '（' + b.risk + '）').join('；')
    : '当前选择的有利习惯有助于预防生活方式病，保持身心与社会适应良好。'
)
const riskLines = computed(() => {
  const out: string[] = []
  const s = riskText.value
  for (let i = 0; i < s.length; i += 25) out.push(s.slice(i, i + 25))
  return out.slice(0, 4)
})

function toggle(h: Habit) {
  on.value[h] = !on.value[h]
}
function reset() {
  dim.value = 'body'
  on.value = { ...defaultOn }
}
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">选择健康的生活方式</span>
      <span class="sub">切换健康的三个维度，勾选生活习惯，观察生活方式病风险变化</span>
    </div>

    <div class="picks">
      <button v-for="d in dimensions" :key="d.key" type="button" :class="{ on: dim === d.key }" @click="dim = d.key">
        {{ d.label }}
      </button>
    </div>
    <div class="picks">
      <button v-for="h in habits" :key="h.key" type="button" :class="{ on: on[h.key] }" @click="toggle(h.key)">
        {{ on[h.key] ? '✓ ' : '○ ' }}{{ h.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="健康三维度、生活方式习惯与生活方式病风险交互示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />

      <!-- 左：人体与维度 -->
      <rect x="14" y="14" width="288" height="292" rx="12" class="panel" />
      <text x="28" y="38" class="accent" font-size="12.5">健康的定义：{{ activeDim.label }}</text>
      <text x="28" y="58" class="muted" font-size="9.5">健康不仅是没有疾病，还包括三方面良好状态</text>
      <!-- 人体图形 -->
      <circle cx="158" cy="96" r="22" :class="dim === 'mental' ? 'head-on' : 'head'" />
      <path d="M136 124 Q158 116 180 124 L188 200 Q158 212 128 200 Z" :class="dim === 'body' ? 'torso-on' : 'torso'" />
      <path d="M136 128 L108 190 L120 196 L144 152 M180 128 L208 190 L196 196 L172 152" class="limb" />
      <path d="M136 200 L130 276 L146 276 L156 214 M180 200 L186 276 L170 276 L160 214" class="limb" />
      <!-- 心与脑提示 -->
      <circle cx="158" cy="154" r="8" :class="badList.length ? 'organ-bad' : 'organ-good'" />
      <text x="28" y="224" class="title-txt" font-size="10">{{ activeDim.label }}要点</text>
      <text x="28" y="246" class="txt" font-size="10">{{ activeDim.desc }}</text>
      <text x="28" y="276" class="muted" font-size="9.2">有利习惯 {{ goodCount }} / 3 · 不利习惯 {{ badList.length }} / 5</text>
      <text x="28" y="294" class="muted" font-size="9.2">生活方式病多属慢性、非传染性疾病</text>

      <!-- 右：评分与风险 -->
      <rect x="314" y="14" width="332" height="292" rx="12" class="panel" />
      <text x="328" y="38" class="accent" font-size="12.5">生活方式自评</text>
      <!-- 三维评分条 -->
      <g v-for="(d, i) in dimensions" :key="d.key">
        <text x="328" :y="68 + i * 30" :class="dim === d.key ? 'title-txt' : 'txt'" font-size="9.8">{{ d.label }}</text>
        <rect x="402" :y="56 + i * 30" width="182" height="12" rx="6" class="bar-bg" />
        <rect x="402" :y="56 + i * 30" :width="(dim === d.key ? bodyBar : d.score) * 1.82" height="12" rx="6"
          :class="dim === d.key ? 'bar-on' : 'bar'" />
        <text x="626" :y="66 + i * 30" text-anchor="end" :class="dim === d.key ? 'title-txt' : 'muted'" font-size="9">
          {{ Math.round(dim === d.key ? bodyBar : d.score) }}%
        </text>
      </g>
      <line x1="328" y1="158" x2="632" y2="158" class="divider" />
      <text x="328" y="180" class="title-txt" font-size="10.5">综合健康指数：{{ healthScore }} 分</text>
      <rect x="328" y="190" width="304" height="14" rx="7" class="bar-bg" />
      <rect x="328" y="190" :width="healthScore * 3.04" height="14" rx="7" class="bar-on" />
      <text x="328" y="228" :class="badList.length ? 'rose' : 'green'" font-size="10.5">
        {{ badList.length ? '生活方式病风险：' + riskScore + '%' : '良好：继续保持健康生活方式' }}
      </text>
      <rect x="326" y="238" width="308" height="56" rx="8" class="callout" />
      <text v-for="(line, i) in riskLines" :key="i" x="336" :y="255 + i * 13" class="txt" font-size="9">{{ line }}</text>

      <!-- 底部 -->
      <rect x="14" y="318" width="632" height="88" rx="12" class="panel" />
      <text x="28" y="342" class="accent" font-size="10.5">健康生活方式建议</text>
      <text x="28" y="366" class="txt" font-size="10">
        合理营养、平衡膳食；坚持适量体育锻炼；规律作息、不吸烟、不酗酒；保持愉快心情与良好人际关系。
      </text>
      <text x="28" y="390" class="muted" font-size="9.5">
        心脑血管疾病、糖尿病、恶性肿瘤等慢性、非传染性疾病常与不健康的生活方式有关，应从青少年时期预防。
      </text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">{{ activeDim.label }} · 健康指数 {{ healthScore }} 分 · 风险 {{ riskScore }}%</span>
    </div>

    <div class="row"><b>判读：</b><span>{{ riskText }}</span></div>
    <div class="note">世界卫生组织对健康的定义：身体上、心理上和社会适应方面的良好状态，而不仅仅是没有疾病或者不虚弱。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.title-txt { fill: var(--jb3-title); }
.rose { fill: var(--jb3-rose); }
.green { fill: var(--jb3-green); }
.head { fill: var(--jb3-organ); fill-opacity: 0.4; stroke: var(--jb3-organ-stroke); stroke-width: 1.8; }
.head-on { fill: var(--jb3-purple); fill-opacity: 0.5; stroke: var(--jb3-purple); stroke-width: 2.2; }
.torso { fill: var(--jb3-organ); fill-opacity: 0.3; stroke: var(--jb3-organ-stroke); stroke-width: 1.8; }
.torso-on { fill: var(--jb3-green); fill-opacity: 0.35; stroke: var(--jb3-green); stroke-width: 2.2; }
.limb { fill: none; stroke: var(--jb3-organ-stroke); stroke-width: 5; stroke-linecap: round; }
.organ-good { fill: var(--jb3-green); stroke: var(--jb3-green-deep); stroke-width: 1.4; }
.organ-bad { fill: var(--jb3-rose); stroke: var(--jb3-rose-deep); stroke-width: 1.4; }
.bar-bg { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.bar { fill: var(--jb3-blue); }
.bar-on { fill: var(--jb3-green); }
.divider { stroke: var(--jb3-border); stroke-width: 1; }
.callout { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.controls { margin-top: 8px; }
</style>
