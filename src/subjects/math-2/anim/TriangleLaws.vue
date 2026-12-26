<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ initialTab?: 'cosine' | 'sine' | 'area' | 'app' }>()
type Tab = 'cosine' | 'sine' | 'area' | 'app'
const tab = ref<Tab>(props.initialTab ?? 'cosine')
watch(
  () => props.initialTab,
  (t) => {
    if (t) tab.value = t
  }
)
const b = ref(5)
const c = ref(6)
const Adeg = ref(60)

const S = 36
const O = { x: 120, y: 330 }

const pts = computed(() => {
  const Ar = (Adeg.value * Math.PI) / 180
  return {
    A: O,
    B: { x: O.x + c.value * S, y: O.y },
    C: { x: O.x + b.value * Math.cos(Ar) * S, y: O.y - b.value * Math.sin(Ar) * S }
  }
})

const vals = computed(() => {
  const Ar = (Adeg.value * Math.PI) / 180
  const a = Math.sqrt(b.value * b.value + c.value * c.value - 2 * b.value * c.value * Math.cos(Ar))
  const sinB = (b.value * Math.sin(Ar)) / a
  const sinC = (c.value * Math.sin(Ar)) / a
  const Bdeg = (Math.asin(Math.min(1, sinB)) * 180) / Math.PI
  const Cdeg = (Math.asin(Math.min(1, sinC)) * 180) / Math.PI
  const area = 0.5 * b.value * c.value * Math.sin(Ar)
  const R = a / (2 * Math.sin(Ar))
  return {
    a: a.toFixed(2),
    B: Bdeg.toFixed(1),
    C: Cdeg.toFixed(1),
    area: area.toFixed(2),
    R: R.toFixed(2),
    sumCheck: (Adeg.value + Bdeg + Cdeg).toFixed(1),
    lawCos: 'a² = b² + c² − 2bc cosA'
  }
})

function fmt(n: number) {
  return Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(1)
}

const appAB = ref(20)
const appAlpha = ref(30)
const appBeta = ref(45)
const appInfo = computed(() => {
  const ar = (appAlpha.value * Math.PI) / 180
  const br = (appBeta.value * Math.PI) / 180
  const denom = 1 / Math.tan(ar) - 1 / Math.tan(br)
  const h = denom > 1e-9 ? appAB.value / denom : 0
  return { h: h.toFixed(2), valid: denom > 1e-9 }
})
</script>

<template>
  <div class="m2-anim triangle-laws">
    <div class="m2-head">
      <span class="m2-title">余弦定理与正弦定理 · 动态三角形</span>
      <span class="m2-sub">调节边 b、c 与夹角 A，观察对边 a、其余角和面积的变化</span>
    </div>
    <div class="m2-tabs">
      <button :class="{ on: tab === 'cosine' }" @click="tab = 'cosine'">余弦定理</button>
      <button :class="{ on: tab === 'sine' }" @click="tab = 'sine'">正弦定理</button>
      <button :class="{ on: tab === 'area' }" @click="tab = 'area'">面积公式</button>
      <button :class="{ on: tab === 'app' }" @click="tab = 'app'">测量应用</button>
    </div>

    <svg v-if="tab !== 'app'" class="m2-svg" viewBox="0 0 640 400" role="img" aria-label="解三角形动态演示">
      <polygon :points="`${pts.A.x},${pts.A.y} ${pts.B.x},${pts.B.y} ${pts.C.x},${pts.C.y}`" fill="#1e293b" stroke="#60a5fa" stroke-width="2.5" />
      <!-- 角 A 弧 -->
      <path
        :d="`M ${pts.A.x + 46} ${pts.A.y} A 46 46 0 0 0 ${pts.A.x + 46 * Math.cos((Adeg * Math.PI) / 180)} ${pts.A.y - 46 * Math.sin((Adeg * Math.PI) / 180)}`"
        fill="none"
        stroke="#fbbf24"
        stroke-width="2.2"
      />
      <text :x="pts.A.x + 54" :y="pts.A.y - 14" font-size="12" font-weight="700" fill="#fbbf24">A = {{ Adeg }}°</text>
      <text :x="pts.A.x - 18" :y="pts.A.y + 18" font-size="13" font-weight="700" fill="#93c5fd">A</text>
      <text :x="pts.B.x + 6" :y="pts.B.y + 18" font-size="13" font-weight="700" fill="#93c5fd">B</text>
      <text :x="pts.C.x - 16" :y="pts.C.y - 10" font-size="13" font-weight="700" fill="#93c5fd">C</text>
      <!-- 边标签 -->
      <text :x="(pts.B.x + pts.C.x) / 2 + 8" :y="(pts.B.y + pts.C.y) / 2 - 8" font-size="13" fill="#f9a8d4">a = {{ vals.a }}</text>
      <text :x="(pts.A.x + pts.C.x) / 2 - 52" :y="(pts.A.y + pts.C.y) / 2" font-size="13" fill="#86efac">b = {{ fmt(b) }}</text>
      <text :x="(pts.A.x + pts.B.x) / 2" :y="pts.B.y + 24" font-size="13" fill="#fde68a">c = {{ fmt(c) }}</text>
      <text :x="pts.B.x - 56" :y="pts.B.y - 12" font-size="11" fill="#94a3b8">B ≈ {{ vals.B }}°</text>
      <text :x="pts.C.x + 4" :y="pts.C.y + 16" font-size="11" fill="#94a3b8">C ≈ {{ vals.C }}°</text>
      <!-- 右侧公式板 -->
      <rect x="410" y="30" width="210" height="180" rx="12" class="m2-cell" />
      <text x="424" y="58" font-size="12" font-weight="700" fill="#93c5fd">当前数据</text>
      <text x="424" y="86" font-size="12" fill="#cbd5e1">a ≈ {{ vals.a }}（对边 A）</text>
      <text x="424" y="110" font-size="12" fill="#cbd5e1">B ≈ {{ vals.B }}°，C ≈ {{ vals.C }}°</text>
      <text x="424" y="134" font-size="12" fill="#cbd5e1">A + B + C = {{ vals.sumCheck }}°</text>
      <text x="424" y="158" font-size="12" fill="#cbd5e1">面积 S ≈ {{ vals.area }}</text>
      <text x="424" y="182" font-size="12" fill="#cbd5e1">外接圆半径 R ≈ {{ vals.R }}</text>
      <text x="424" y="198" font-size="10.5" fill="#94a3b8">a/sinA = b/sinB = c/sinC = 2R</text>
    </svg>
    <svg v-else class="m2-svg" viewBox="0 0 640 320" role="img" aria-label="测量高度示意">
      <line x1="70" y1="270" x2="590" y2="270" stroke="#64748b" stroke-width="1.5" />
      <line x1="430" y1="270" x2="430" y2="70" stroke="#60a5fa" stroke-width="2.5" />
      <line x1="150" y1="270" x2="430" y2="70" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5 4" />
      <line x1="330" y1="270" x2="430" y2="70" stroke="#f472b6" stroke-width="1.6" stroke-dasharray="5 4" />
      <circle cx="150" cy="270" r="4" fill="#93c5fd" />
      <circle cx="330" cy="270" r="4" fill="#f9a8d4" />
      <text x="140" y="290" font-size="12" fill="#93c5fd">A</text>
      <text x="322" y="290" font-size="12" fill="#f9a8d4">B</text>
      <text x="436" y="74" font-size="12" fill="#fde68a">塔顶</text>
      <text x="380" y="200" font-size="13" font-weight="700" fill="#86efac">h ≈ {{ appInfo.h }} m</text>
      <text x="190" y="248" font-size="11" fill="#fbbf24">α = {{ appAlpha }}°</text>
      <text x="330" y="248" font-size="11" fill="#f9a8d4">β = {{ appBeta }}°</text>
      <text x="230" y="296" font-size="11" fill="#94a3b8">AB = {{ appAB }} m</text>
      <text x="70" y="40" font-size="12" fill="#cbd5e1">h = AB / (cotα − cotβ)</text>
    </svg>

    <div v-if="tab !== 'app'" class="m2-sliders">
      <label><span>b = CA = {{ fmt(b) }}</span><input v-model.number="b" type="range" min="2" max="9" step="0.5" /></label>
      <label><span>c = AB = {{ fmt(c) }}</span><input v-model.number="c" type="range" min="2" max="9" step="0.5" /></label>
      <label><span>∠A = {{ Adeg }}°</span><input v-model.number="Adeg" type="range" min="20" max="160" step="1" /></label>
    </div>
    <div v-else class="m2-sliders">
      <label><span>AB = {{ appAB }} m</span><input v-model.number="appAB" type="range" min="10" max="50" step="5" /></label>
      <label><span>α = {{ appAlpha }}°</span><input v-model.number="appAlpha" type="range" min="15" max="50" step="5" /></label>
      <label><span>β = {{ appBeta }}°</span><input v-model.number="appBeta" type="range" min="35" max="70" step="5" /></label>
    </div>

    <div v-if="tab !== 'app'" class="m2-readout">
      <span>a = √(b²+c²−2bc cosA) ≈ {{ vals.a }}</span>
      <span>b/sinB ≈ {{ (b / Math.sin((Number(vals.B) * Math.PI) / 180)).toFixed(2) }}</span>
      <span>S = ½bc sinA ≈ {{ vals.area }}</span>
    </div>
    <div v-else class="m2-readout">
      <span>AB = {{ appAB }} m</span>
      <span>α = {{ appAlpha }}°，β = {{ appBeta }}°</span>
      <span class="ok-text">h ≈ {{ appInfo.h }} m</span>
    </div>
    <div class="m2-note">
      <template v-if="tab === 'cosine'">
        余弦定理：a² = b² + c² − 2bc cosA，已知两边及其夹角求第三边；变形 cosA = (b²+c²−a²)/(2bc)，已知三边求角。当 A = 90° 时退化为勾股定理。
      </template>
      <template v-else-if="tab === 'sine'">
        正弦定理：a/sinA = b/sinB = c/sinC = 2R（R 为外接圆半径），已知两角一边或两边及其中一边的对角时使用；注意用正弦定理求角时可能有两解，要结合大边对大角判断。
      </template>
      <template v-else-if="tab === 'area'">
        三角形面积：S = ½ab sinC = ½bc sinA = ½ac sinB；结合余弦定理与基本不等式可求周长、面积的最值；内切圆半径 r 满足 S = ½(a+b+c)r。
      </template>
      <template v-else>
        测量应用：在塔底所在直线上取 A、B 两点，测得仰角 α、β 及 AB，则塔高 h = AB/(cotα − cotβ)；也可在三角形中用正弦定理求解。
      </template>
    </div>
  </div>
</template>
