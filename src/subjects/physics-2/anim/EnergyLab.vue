<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialMode?: string }>()

type Mode = 'work' | 'potential' | 'kinetic' | 'conservation' | 'experiment' | 'relation'
const modes: { key: Mode; label: string }[] = [
  { key: 'work', label: '功的计算' },
  { key: 'potential', label: '重力势能' },
  { key: 'kinetic', label: '动能定理' },
  { key: 'conservation', label: '机械能守恒' },
  { key: 'experiment', label: '验证机械能守恒' },
  { key: 'relation', label: '传送带能量' }
]
const mode = ref<Mode>(modes.some((m) => m.key === props.initialMode) ? (props.initialMode as Mode) : 'work')
watch(
  () => props.initialMode,
  (v) => {
    if (v && modes.some((m) => m.key === v)) mode.value = v as Mode
  }
)
const g = 10

/* work */
const wF = ref(20)
const wAlpha = ref(60)
const wL = ref(4)
const wRad = computed(() => (wAlpha.value * Math.PI) / 180)
const wVal = computed(() => wF.value * wL.value * Math.cos(wRad.value))
const wType = computed(() => {
  if (wVal.value > 0.05) return { text: '正功（动力做功）', cls: 'p2-green' }
  if (wVal.value < -0.05) return { text: '负功（克服该力做功）', cls: 'p2-red' }
  return { text: '不做功（力与位移垂直）', cls: 'p2-amber' }
})
const wArrow = computed(() => ({
  x: 250 + wF.value * 1.6 * Math.cos(wRad.value),
  y: 120 - wF.value * 1.6 * Math.sin(wRad.value)
}))

/* potential */
const pM = ref(2)
const pH = ref(5)
const pEp = computed(() => pM.value * g * pH.value)

/* kinetic */
const kM = ref(2)
const kV0 = ref(10)
const kMu = ref(0.2)
const kX = computed(() => (kV0.value * kV0.value) / (2 * kMu.value * g))
const kWf = computed(() => -0.5 * kM.value * kV0.value ** 2)
const kT = computed(() => kV0.value / (kMu.value * g))

/* conservation */
const cH = ref(3.2)
const cV = computed(() => Math.sqrt(2 * g * cH.value))
const cE = computed(() => cH.value * g)
const cBarPct = computed(() => Math.min(100, (cH.value / 5) * 100))

/* experiment */
const eH = ref(0.25)
const eIdeal = computed(() => Math.sqrt(2 * g * eH.value))
const eMeasured = computed(() => eIdeal.value * 0.98)
const eGh = computed(() => g * eH.value)
const eHalfV2 = computed(() => 0.5 * eMeasured.value ** 2)
const eErr = computed(() => ((eGh.value - eHalfV2.value) / eGh.value) * 100)

/* relation */
const rV = ref(3)
const rMu = ref(0.3)
const rM = ref(1)
const rA = computed(() => rMu.value * g)
const rT = computed(() => rV.value / rA.value)
const rXObj = computed(() => 0.5 * rV.value * rT.value)
const rXBelt = computed(() => rV.value * rT.value)
const rDx = computed(() => rXBelt.value - rXObj.value)
const rF = computed(() => rMu.value * rM.value * g)
const rQ = computed(() => rF.value * rDx.value)
const rEk = computed(() => 0.5 * rM.value * rV.value ** 2)
const rEelec = computed(() => rEk.value + rQ.value)
</script>

<template>
  <div class="p2-player">
    <div class="p2-head">
      <span class="title">机械能 · 动态演示</span>
      <span class="sub">拖动滑块，观察做功、势能、动能定理、机械能守恒与传送带能量关系</span>
    </div>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <marker id="p2a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa"/></marker>
        <marker id="p2a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24"/></marker>
        <marker id="p2a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399"/></marker>
        <marker id="p2a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171"/></marker>
        <marker id="p2a-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fb923c"/></marker>
        <marker id="p2a-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker>
      </defs>
    </svg>
    <div class="p2-tabs">
      <button v-for="m in modes" :key="m.key" type="button" :class="{ on: mode === m.key }" @click="mode = m.key">
        {{ m.label }}
      </button>
    </div>

    <!-- work -->
    <template v-if="mode === 'work'">
      <svg viewBox="0 0 640 220" role="img" aria-label="功的计算">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="160" x2="580" y2="160" class="p2-axis" stroke-width="2"/>
        <rect x="230" y="112" width="70" height="48" rx="6" class="p2-fill-blue"/>
        <line x1="265" y1="112" :x2="wArrow.x" :y2="wArrow.y" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text :x="wArrow.x + 6" :y="wArrow.y" class="p2-green" font-size="12">F = {{ wF }} N</text>
        <line x1="265" y1="112" x2="265" y2="160" class="p2-axis p2-dash"/>
        <path d="M300,112 A35,35 0 0 0 292,94" fill="none" class="p2-muted" stroke-width="1.5"/>
        <text x="304" y="100" class="p2-muted" font-size="12">α = {{ wAlpha }}°</text>
        <line x1="265" y1="186" x2="265 + wL * 25" y2="186" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="290" y="206" class="p2-amber" font-size="12">l = {{ wL }} m</text>
        <text x="430" y="84" class="p2-text" font-size="13">W = Fl cosα</text>
        <text x="430" y="110" class="p2-green" font-size="13">W = {{ wVal.toFixed(1) }} J</text>
        <text x="430" y="136" :class="wType.cls" font-size="12">{{ wType.text }}</text>
      </svg>
      <div class="p2-sliders">
        <label><span>力 F：{{ wF }} N</span><input v-model.number="wF" type="range" min="1" max="50" step="1" /></label>
        <label><span>力与位移夹角 α：{{ wAlpha }}°</span><input v-model.number="wAlpha" type="range" min="0" max="180" step="5" /></label>
        <label><span>位移 l：{{ wL }} m</span><input v-model.number="wL" type="range" min="1" max="10" step="0.5" /></label>
      </div>
      <div class="p2-note">W = Fl cosα：α 为力与位移方向的夹角；α < 90° 做正功，α = 90° 不做功，α > 90° 做负功。</div>
    </template>

    <!-- potential -->
    <template v-else-if="mode === 'potential'">
      <svg viewBox="0 0 640 220" role="img" aria-label="重力势能">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="80" y1="180" x2="560" y2="180" class="p2-axis" stroke-width="3"/>
        <text x="480" y="200" class="p2-muted" font-size="12">参考平面（h = 0）</text>
        <rect x="200" :y="180 - pH * 7" width="70" height="46" rx="6" class="p2-fill-blue"/>
        <line x1="235" :y1="180 - pH * 7" x2="235" y2="180" class="p2-arrow p2-amber-s" marker-end="url(#p2a-amber)"/>
        <text x="244" :y="180 - pH * 3.5" class="p2-amber" font-size="12">h = {{ pH }} m</text>
        <text x="380" y="86" class="p2-text" font-size="13">E_p = mgh</text>
        <text x="380" y="112" class="p2-green" font-size="13">E_p = {{ pEp.toFixed(0) }} J</text>
        <text x="380" y="138" class="p2-muted" font-size="12">m = {{ pM }} kg</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m：{{ pM }} kg</span><input v-model.number="pM" type="range" min="1" max="10" step="1" /></label>
        <label><span>高度 h：{{ pH }} m</span><input v-model.number="pH" type="range" min="0" max="20" step="1" /></label>
      </div>
      <div class="p2-note">重力势能具有相对性，h 是相对参考平面的高度；重力势能变化 ΔE_p 与参考平面无关。</div>
    </template>

    <!-- kinetic -->
    <template v-else-if="mode === 'kinetic'">
      <svg viewBox="0 0 640 220" role="img" aria-label="动能定理">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <line x1="60" y1="150" x2="580" y2="150" class="p2-axis" stroke-width="2"/>
        <rect x="110" y="104" width="64" height="46" rx="6" class="p2-fill-blue"/>
        <line x1="142" y1="104" x2="220" y2="104" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="172" y="94" class="p2-green" font-size="12">v₀ = {{ kV0 }} m/s</text>
        <line x1="110" y1="128" x2="64" y2="128" class="p2-arrow p2-red-s" marker-end="url(#p2a-red)"/>
        <text x="50" y="118" class="p2-red" font-size="12">f</text>
        <line x1="174" y1="176" x2="174 + Math.min(380, kX * 16)" y2="176" class="p2-amber-s" stroke-width="2" marker-end="url(#p2a-amber)"/>
        <text x="230" y="198" class="p2-amber" font-size="12">x = {{ kX.toFixed(2) }} m（末速度 0）</text>
        <text x="430" y="76" class="p2-text" font-size="13">−μmgx = 0 − ½mv₀²</text>
        <text x="430" y="102" class="p2-text" font-size="13">W_f = {{ kWf.toFixed(1) }} J</text>
        <text x="430" y="128" class="p2-green" font-size="13">x = {{ kX.toFixed(2) }} m</text>
        <text x="430" y="154" class="p2-muted" font-size="12">t = {{ kT.toFixed(2) }} s</text>
      </svg>
      <div class="p2-sliders">
        <label><span>质量 m：{{ kM }} kg</span><input v-model.number="kM" type="range" min="1" max="10" step="1" /></label>
        <label><span>初速度 v₀：{{ kV0 }} m/s</span><input v-model.number="kV0" type="range" min="0" max="20" step="1" /></label>
        <label><span>动摩擦因数 μ：{{ kMu.toFixed(2) }}</span><input v-model.number="kMu" type="range" min="0.1" max="0.8" step="0.05" /></label>
      </div>
      <div class="p2-note">合外力做功等于动能变化：W合 = ΔE_k；滑动摩擦力做负功 −μmgx = 0 − ½mv₀²。</div>
    </template>

    <!-- conservation -->
    <template v-else-if="mode === 'conservation'">
      <svg viewBox="0 0 640 220" role="img" aria-label="机械能守恒">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <path d="M100,40 L100,180 L460,180" fill="none" class="p2-axis" stroke-width="3"/>
        <line x1="100" y1="180" x2="100" :y2="180 - cH * 28" class="p2-blue-s" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="64" :y="180 - cH * 14" class="p2-blue" font-size="12">h</text>
        <circle cx="100" :cy="180 - cH * 28" r="10" class="p2-ball"/>
        <circle cx="100" cy="180" r="10" class="p2-ball" opacity="0.35"/>
        <text x="140" y="60" class="p2-text" font-size="13">mgh = ½mv²</text>
        <text x="140" y="86" class="p2-text" font-size="13">v = √(2gh) = {{ cV.toFixed(2) }} m/s</text>
        <text x="140" y="112" class="p2-green" font-size="13">E_p = E_k = {{ cE.toFixed(1) }} J/kg</text>
        <rect x="420" y="60" width="34" height="120" rx="4" class="p2-fill-panel"/>
        <rect x="420" :y="180 - cBarPct * 1.2" width="34" :height="cBarPct * 1.2" rx="4" class="p2-amber" opacity="0.75"/>
        <text x="462" y="76" class="p2-amber" font-size="12">E_p</text>
        <text x="462" y="176" class="p2-green" font-size="12">E_k（底部最大）</text>
      </svg>
      <div class="p2-sliders">
        <label><span>释放高度 h：{{ cH.toFixed(1) }} m</span><input v-model.number="cH" type="range" min="0.2" max="5" step="0.2" /></label>
      </div>
      <div class="p2-note">只有重力做功，机械能守恒：重力势能减少量等于动能增加量，E_p + E_k 保持不变。</div>
    </template>

    <!-- experiment -->
    <template v-else-if="mode === 'experiment'">
      <svg viewBox="0 0 640 220" role="img" aria-label="验证机械能守恒">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="70" y="80" width="500" height="36" rx="4" class="p2-fill-panel"/>
        <circle cx="110" cy="98" r="5" class="p2-dot"/>
        <circle cx="190" cy="98" r="5" class="p2-dot"/>
        <circle cx="300" cy="98" r="5" class="p2-dot"/>
        <circle cx="450" cy="98" r="5" class="p2-dot"/>
        <text x="104" y="72" class="p2-muted" font-size="12">O</text>
        <text x="184" y="72" class="p2-muted" font-size="12">A</text>
        <text x="294" y="72" class="p2-muted" font-size="12">B</text>
        <text x="444" y="72" class="p2-muted" font-size="12">C</text>
        <line x1="110" y1="98" x2="450" y2="98" class="p2-amber-s" stroke-width="2"/>
        <text x="260" y="130" class="p2-amber" font-size="12">h = {{ eH.toFixed(2) }} m</text>
        <text x="80" y="168" class="p2-text" font-size="13">gh = {{ eGh.toFixed(2) }} m²/s²</text>
        <text x="260" y="168" class="p2-text" font-size="13">½v² = {{ eHalfV2.toFixed(2) }} m²/s²（v = {{ eMeasured.toFixed(2) }} m/s）</text>
        <text x="80" y="194" class="p2-green" font-size="12">阻力使 ½v² 略小于 gh，相对误差约 {{ eErr.toFixed(1) }}%，在误差范围内守恒</text>
      </svg>
      <div class="p2-sliders">
        <label><span>下落高度 h：{{ eH.toFixed(2) }} m</span><input v-model.number="eH" type="range" min="0.05" max="0.5" step="0.01" /></label>
      </div>
      <div class="p2-note">实验不需测质量；速度用纸带相邻点平均速度求，不能用 v = gt；阻力使动能增加量略小于重力势能减少量。</div>
    </template>

    <!-- relation -->
    <template v-else>
      <svg viewBox="0 0 640 220" role="img" aria-label="传送带能量">
        <rect class="p2-bg" x="0" y="0" width="640" height="220" rx="12"/>
        <rect x="70" y="128" width="500" height="22" rx="11" class="p2-fill-panel"/>
        <circle cx="90" cy="139" r="16" class="p2-panel" stroke-width="2"/>
        <circle cx="550" cy="139" r="16" class="p2-panel" stroke-width="2"/>
        <rect x="130" y="86" width="46" height="42" rx="5" class="p2-fill-blue"/>
        <line x1="176" y1="106" x2="250" y2="106" class="p2-arrow p2-green-s" marker-end="url(#p2a-green)"/>
        <text x="196" y="78" class="p2-green" font-size="12">v = {{ rV }} m/s</text>
        <rect x="130" y="128" :width="rXObj * 30" height="22" class="p2-amber" opacity="0.55"/>
        <rect :x="130 + rXObj * 30" y="128" :width="rDx * 30" height="22" class="p2-red" opacity="0.55"/>
        <text x="130" y="172" class="p2-amber" font-size="12">x物 = {{ rXObj.toFixed(2) }} m</text>
        <text :x="150 + rXObj * 30" y="172" class="p2-red" font-size="12">Δx相对 = {{ rDx.toFixed(2) }} m</text>
        <text x="380" y="62" class="p2-text" font-size="13">t = v/(μg) = {{ rT.toFixed(2) }} s</text>
        <text x="380" y="88" class="p2-text" font-size="13">Q = fΔx = {{ rQ.toFixed(2) }} J</text>
        <text x="380" y="114" class="p2-text" font-size="13">ΔE_k = {{ rEk.toFixed(2) }} J</text>
        <text x="380" y="140" class="p2-green" font-size="13">ΔE电 = {{ rEelec.toFixed(2) }} J</text>
        <text x="380" y="166" class="p2-muted" font-size="12">f = μmg = {{ rF.toFixed(1) }} N</text>
      </svg>
      <div class="p2-sliders">
        <label><span>传送带速度 v：{{ rV }} m/s</span><input v-model.number="rV" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>动摩擦因数 μ：{{ rMu.toFixed(2) }}</span><input v-model.number="rMu" type="range" min="0.1" max="0.8" step="0.05" /></label>
        <label><span>物块质量 m：{{ rM }} kg</span><input v-model.number="rM" type="range" min="1" max="5" step="0.5" /></label>
      </div>
      <div class="p2-note">物块轻放、初速为零时：x物 = ½vt，x带 = vt，Δx相对 = x物 = ½vt；Q = fΔx相对 = ΔE_k，ΔE电 = ΔE_k + Q = 2ΔE_k。</div>
    </template>
  </div>
</template>
