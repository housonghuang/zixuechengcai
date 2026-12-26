<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

interface OptionItem { key: string; text: string }
interface Quiz { options: OptionItem[]; answer: string; wrongTip: string; rightTip: string; sel: string; checked: boolean }
function makeQuiz(options: OptionItem[], answer: string, wrongTip: string, rightTip: string): Quiz {
  return reactive({ options, answer, wrongTip, rightTip, sel: '', checked: false })
}
function pickQuiz(q: Quiz, key: string) {
  q.sel = key
  q.checked = false
}
function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}
const fmt = (n: number) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2))

type Tab = 'intuitive' | 'metric' | 'sphere' | 'parallel' | 'perp'
const tab = ref<Tab>('intuitive')

/* ================= 例 1：斜二测 ================= */
const side = ref(2)
const intuitiveInfo = computed(() => {
  const S原 = side.value * side.value
  const S直 = (Math.SQRT2 / 4) * S原
  const k = 26
  const y0 = 220
  const x0 = 150
  const orig = { x: x0, y: y0, w: side.value * k, h: side.value * k }
  const dx = side.value * k * Math.cos(Math.PI / 4)
  const dy = side.value * k * 0.5 * Math.sin(Math.PI / 4)
  const intuitive = `${x0 + 200},${y0} ${x0 + 200 + side.value * k},${y0} ${x0 + 200 + side.value * k + dx},${y0 - dy} ${x0 + 200 + dx},${y0 - dy}`
  return { S原, S直: S直.toFixed(2), orig, intuitive, dx, dy }
})
const intuitiveQuiz = makeQuiz(
  [
    { key: 'A', text: '4' },
    { key: 'B', text: '√2' },
    { key: 'C', text: '2√2' },
    { key: 'D', text: '2' }
  ],
  'B',
  '直观图面积 = 原图面积×√2/4 = 4×√2/4 = √2，记住斜二测面积比 √2/4。',
  'S原图 = 2×2 = 4，S直观图 = √2/4×4 = √2。'
)
const intuitiveSteps = [
  '① 斜二测画法规则：x 轴与 x′ 轴重合（平行于 x 轴的长度不变）；y′ 轴与 x′ 轴成 45°（或 135°）；平行于 y 轴的线段长度变为原来的一半。',
  '② 原图是边长为 2 的正方形，面积 S原 = 2×2 = 4。',
  '③ 画出直观图后，其仍是一个平行四边形，底为 2，高为 (2/2)×sin45° = √2/2。',
  '④ 直观图面积 = 2×(√2/2) = √2，恰好等于 (√2/4)×S原。',
  '⑤ 方法：记住面积关系 S直观图 = (√2/4)S原图；画图时“横不变、纵减半、角 45°”。'
]
const intuitiveStep = ref(0)
function setIntuitiveStep(i: number) {
  intuitiveStep.value = clamp(i, 0, intuitiveSteps.length - 1)
  side.value = [2, 2, 2, 2, 3][intuitiveStep.value]
}

/* ================= 例 2：圆柱 ================= */
const cylR = ref(2)
const cylH = ref(3)
const cylInfo = computed(() => {
  const r = cylR.value
  const h = cylH.value
  const lateral = 2 * Math.PI * r * h
  const surface = 2 * Math.PI * r * r + 2 * Math.PI * r * h
  const volume = Math.PI * r * r * h
  return {
    r,
    h,
    lateral: `${fmt(lateral / Math.PI)}π`,
    surface: `${fmt(surface / Math.PI)}π`,
    volume: `${fmt(volume / Math.PI)}π`,
    lateralNum: lateral / Math.PI,
    volumeNum: volume / Math.PI
  }
})
const cylQuiz = makeQuiz(
  [
    { key: 'A', text: '6π' },
    { key: 'B', text: '12π' },
    { key: 'C', text: '20π' },
    { key: 'D', text: '24π' }
  ],
  'B',
  '圆柱侧面积 S侧 = 2πrh = 2π×2×3 = 12π。',
  '侧面展开图是矩形，长 2πr = 4π，宽 h = 3，S侧 = 2πrh = 12π。'
)
const cylSteps = [
  '① 圆柱的侧面展开图是矩形：长为底面周长 2πr = 4π，宽为高 h = 3。',
  '② 侧面积 S侧 = 2πrh = 2π×2×3 = 12π。',
  '③ 表面积 S表 = 2S底 + S侧 = 2πr² + 2πrh = 8π + 12π = 20π。',
  '④ 体积 V = S底·h = πr²h = π×4×3 = 12π。',
  '⑤ 方法：柱体体积 = 底面积×高；侧面积用展开图法，注意“周长×高”对应矩形面积。'
]
const cylStep = ref(0)
function setCylStep(i: number) {
  cylStep.value = clamp(i, 0, cylSteps.length - 1)
  cylR.value = 2
  cylH.value = 3
}

/* ================= 例 3：外接球 ================= */
const boxA = ref(3)
const boxB = ref(4)
const boxC = ref(5)
const boxInfo = computed(() => {
  const diag = Math.sqrt(boxA.value ** 2 + boxB.value ** 2 + boxC.value ** 2)
  const R = diag / 2
  const surface = 4 * Math.PI * R * R
  return {
    diag: diag.toFixed(2),
    R: R.toFixed(2),
    surface: `${fmt(surface / Math.PI)}π`,
    surfaceNum: surface / Math.PI,
    volume: (boxA.value * boxB.value * boxC.value).toFixed(2)
  }
})
const boxQuiz = makeQuiz(
  [
    { key: 'A', text: '25π' },
    { key: 'B', text: '50π' },
    { key: 'C', text: '100π' },
    { key: 'D', text: '75π' }
  ],
  'B',
  '长方体对角线为 √(3²+4²+5²) = √50 = 5√2，即外接球直径 2R = 5√2，R² = 25/2，球表面积 = 4πR² = 50π。',
  '2R = √(3²+4²+5²) = 5√2 ⇒ R² = 25/2，S球 = 4πR² = 50π。'
)
const boxSteps = [
  '① 长方体的外接球球心是体对角线的中点，体对角线长等于外接球直径。',
  '② 体对角线 d = √(a² + b² + c²) = √(3² + 4² + 5²) = √50 = 5√2。',
  '③ 所以 2R = 5√2，R = 5√2/2，R² = 25/2。',
  '④ 外接球表面积 S = 4πR² = 4π×25/2 = 50π。',
  '⑤ 方法：长方体、正方体的外接球用“补形法”找直径；三条棱两两垂直的“墙角模型”也可补成长方体。'
]
const boxStep = ref(0)
function setBoxStep(i: number) {
  boxStep.value = clamp(i, 0, boxSteps.length - 1)
  boxA.value = 3
  boxB.value = 4
  boxC.value = 5
}

/* ================= 例 4：线面平行 ================= */
const parStep = ref(0)
const parSteps = [
  '① 在四棱锥 P-ABCD 中，底面 ABCD 为正方形，E 为 PD 的中点。要证 PB∥平面 AEC。',
  '② 连接 BD，交 AC 于 O，连接 EO。因为 ABCD 是正方形，所以 O 为 BD 的中点。',
  '③ 在 △PBD 中，O 为 BD 中点，E 为 PD 中点，所以 EO 是 △PBD 的中位线，EO∥PB。',
  '④ 又 EO⊂平面 AEC，PB⊄平面 AEC，由线面平行的判定定理得 PB∥平面 AEC。',
  '⑤ 方法：证线面平行找“线线平行”——常用中位线、平行四边形对边；写证明时务必交代“平面内一条线、平面外一条线”。'
]
const parQuiz = makeQuiz(
  [
    { key: 'A', text: '连接 PA、PB' },
    { key: 'B', text: '连接 BD 交 AC 于 O，连接 EO' },
    { key: 'C', text: '取 AD 中点 F，连接 EF' },
    { key: 'D', text: '连接 PC' }
  ],
  'B',
  '要证 PB∥平面 AEC，需要在平面 AEC 内找一条与 PB 平行的直线：连接 BD 交 AC 于 O，则 O 为 BD 中点，又 E 为 PD 中点，所以 EO∥PB。',
  '连接 BD 交 AC 于 O，连接 EO，利用中位线得 EO∥PB。'
)

/* ================= 例 5：线面角 ================= */
const perpStep = ref(0)
const perpSteps = [
  '① 在棱长为 1 的正方体 ABCD-A₁B₁C₁D₁ 中，求直线 AB₁ 与平面 ABCD 所成的角。',
  '② 因为 BB₁⊥平面 ABCD，所以 AB 是 AB₁ 在平面 ABCD 内的射影，∠B₁AB 就是 AB₁ 与平面 ABCD 所成的角。',
  '③ 在 Rt△ABB₁ 中，AB = 1，BB₁ = 1，所以 tan∠B₁AB = BB₁/AB = 1。',
  '④ 因为 ∠B₁AB 为锐角，所以 ∠B₁AB = 45°。',
  '⑤ 方法：求线面角先找（或作）垂线，再找射影，把空间角转化为直角三角形中的角；范围是 [0°, 90°]。'
]
const perpQuiz = makeQuiz(
  [
    { key: 'A', text: '30°' },
    { key: 'B', text: '45°' },
    { key: 'C', text: '60°' },
    { key: 'D', text: '90°' }
  ],
  'B',
  'BB₁⊥平面 ABCD，AB 是 AB₁ 的射影，所求角为 ∠B₁AB，tan∠B₁AB = 1，所以为 45°。',
  '∠B₁AB 为 AB₁ 与平面 ABCD 所成角，tan∠B₁AB = BB₁/AB = 1，故为 45°。'
)
</script>

<template>
  <div class="m2-anim solid-coach">
    <div class="m2-head">
      <span class="m2-title">立体几何 · 例题精讲</span>
      <span class="m2-sub">斜二测、表面积体积、外接球、线面平行、线面角</span>
    </div>
    <div class="m2-tabs">
      <button :class="{ on: tab === 'intuitive' }" @click="tab = 'intuitive'">例 1 · 斜二测</button>
      <button :class="{ on: tab === 'metric' }" @click="tab = 'metric'">例 2 · 表面积体积</button>
      <button :class="{ on: tab === 'sphere' }" @click="tab = 'sphere'">例 3 · 外接球</button>
      <button :class="{ on: tab === 'parallel' }" @click="tab = 'parallel'">例 4 · 线面平行</button>
      <button :class="{ on: tab === 'perp' }" @click="tab = 'perp'">例 5 · 线面角</button>
    </div>

    <!-- 例 1 -->
    <template v-if="tab === 'intuitive'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 1 用斜二测画法画出边长为 2 的正方形的直观图，求直观图的面积。</div>
        <div class="m2-quiz-title">自测：直观图面积 =（　）</div>
        <div class="m2-picks opts"><button v-for="o in intuitiveQuiz.options" :key="o.key" :class="{ on: intuitiveQuiz.sel === o.key }" @click="pickQuiz(intuitiveQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!intuitiveQuiz.sel" @click="intuitiveQuiz.checked = true">提交答案</button></div>
        <div v-if="intuitiveQuiz.checked" class="m2-row" :class="intuitiveQuiz.sel === intuitiveQuiz.answer ? 'ok' : 'bad'"><b>{{ intuitiveQuiz.sel === intuitiveQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + intuitiveQuiz.answer }}</b><span>{{ intuitiveQuiz.sel === intuitiveQuiz.answer ? intuitiveQuiz.rightTip : intuitiveQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">S直观图 = (√2/4) × S原图</div>
      <svg class="m2-svg" viewBox="0 0 640 280" role="img" aria-label="斜二测画法演示">
        <rect :x="intuitiveInfo.orig.x" :y="intuitiveInfo.orig.y - intuitiveInfo.orig.h" :width="intuitiveInfo.orig.w" :height="intuitiveInfo.orig.h" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <text :x="intuitiveInfo.orig.x + 8" :y="intuitiveInfo.orig.y - intuitiveInfo.orig.h - 10" font-size="12" fill="#93c5fd">原图：正方形，边长 {{ side }}</text>
        <polygon :points="intuitiveInfo.intuitive" fill="#1e293b" stroke="#fbbf24" stroke-width="2" />
        <line :x1="350" :y1="120" :x2="350 + intuitiveInfo.dx" :y2="120 - intuitiveInfo.dy" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
        <text x="350" y="40" font-size="12" fill="#fbbf24">直观图：平行四边形</text>
        <text x="350" y="64" font-size="12" fill="#cbd5e1">面积 = {{ intuitiveInfo.S直 }}</text>
        <text x="120" y="264" font-size="12" fill="#cbd5e1">原图面积 = {{ intuitiveInfo.S原 }}，直观图 / 原图 = √2/4 ≈ 0.354</text>
      </svg>
      <div class="m2-sliders"><label><span>正方形边长 = {{ side }}</span><input v-model.number="side" type="range" min="1" max="4" step="0.5" /></label></div>
      <div class="m2-readout"><span>S原 = {{ intuitiveInfo.S原 }}</span><span class="ok-text">S直观图 = {{ intuitiveInfo.S直 }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>√2。</span></div>
      <div class="m2-row"><b>解析</b><span>原正方形面积 S原 = 2×2 = 4。斜二测直观图中，底边长度仍为 2，高为 (2/2)·sin45° = √2/2，所以 S直观图 = 2×√2/2 = √2 = (√2/4)×4。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in intuitiveSteps" :key="i" class="m2-step" :class="{ active: i === intuitiveStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="intuitiveStep === 0" @click="setIntuitiveStep(intuitiveStep - 1)">上一步</button><button :disabled="intuitiveStep >= intuitiveSteps.length - 1" @click="setIntuitiveStep(intuitiveStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>斜二测口诀“横不变、纵减半、夹角 45°”；面积关系 S直观图 = √2/4·S原图，原图面积是直观图的 2√2 倍。</span></div>
    </template>

    <!-- 例 2 -->
    <template v-else-if="tab === 'metric'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 2 已知圆柱的底面半径为 2，高为 3。求它的侧面积、表面积和体积。</div>
        <div class="m2-quiz-title">自测：侧面积 =（　）</div>
        <div class="m2-picks opts"><button v-for="o in cylQuiz.options" :key="o.key" :class="{ on: cylQuiz.sel === o.key }" @click="pickQuiz(cylQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!cylQuiz.sel" @click="cylQuiz.checked = true">提交答案</button></div>
        <div v-if="cylQuiz.checked" class="m2-row" :class="cylQuiz.sel === cylQuiz.answer ? 'ok' : 'bad'"><b>{{ cylQuiz.sel === cylQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + cylQuiz.answer }}</b><span>{{ cylQuiz.sel === cylQuiz.answer ? cylQuiz.rightTip : cylQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">S侧 = 2πrh，S表 = 2πr² + 2πrh，V = πr²h</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="圆柱表面积体积演示">
        <ellipse cx="210" cy="230" rx="90" ry="26" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <rect x="120" y="70" width="180" height="160" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
        <ellipse cx="210" cy="70" rx="90" ry="26" fill="#172554" stroke="#93c5fd" stroke-width="2" />
        <line x1="210" y1="230" x2="300" y2="230" stroke="#94a3b8" stroke-dasharray="4 4" />
        <text x="240" y="248" font-size="12" fill="#94a3b8">r = {{ cylR }}</text>
        <text x="310" y="150" font-size="12" fill="#cbd5e1">h = {{ cylH }}</text>
        <text x="380" y="70" font-size="12" fill="#cbd5e1">侧面展开：矩形 {{ fmt(2 * cylR) }}π × {{ cylH }}</text>
        <text x="380" y="100" font-size="12" fill="#86efac">S侧 = {{ cylInfo.lateral }}</text>
        <text x="380" y="128" font-size="12" fill="#fde68a">S表 = {{ cylInfo.surface }}</text>
        <text x="380" y="156" font-size="12" fill="#93c5fd">V = {{ cylInfo.volume }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>底面半径 r = {{ cylR }}</span><input v-model.number="cylR" type="range" min="1" max="4" step="0.5" /></label>
        <label><span>高 h = {{ cylH }}</span><input v-model.number="cylH" type="range" min="1" max="6" step="0.5" /></label>
      </div>
      <div class="m2-readout"><span>S侧 = {{ cylInfo.lateral }}</span><span>S表 = {{ cylInfo.surface }}</span><span class="ok-text">V = {{ cylInfo.volume }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>侧面积 12π，表面积 20π，体积 12π。</span></div>
      <div class="m2-row"><b>解析</b><span>S侧 = 2πrh = 2π×2×3 = 12π；S表 = 2πr² + 2πrh = 8π + 12π = 20π；V = πr²h = π×4×3 = 12π。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in cylSteps" :key="i" class="m2-step" :class="{ active: i === cylStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="cylStep === 0" @click="setCylStep(cylStep - 1)">上一步</button><button :disabled="cylStep >= cylSteps.length - 1" @click="setCylStep(cylStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>柱体侧面积用展开图法；锥体侧面积展开为扇形；台体展开为扇环。记住柱、锥、台体积公式之间的统一关系。</span></div>
    </template>

    <!-- 例 3 -->
    <template v-else-if="tab === 'sphere'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 3 长方体的长、宽、高分别为 3、4、5，求其外接球的表面积。</div>
        <div class="m2-quiz-title">自测：外接球表面积 =（　）</div>
        <div class="m2-picks opts"><button v-for="o in boxQuiz.options" :key="o.key" :class="{ on: boxQuiz.sel === o.key }" @click="pickQuiz(boxQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!boxQuiz.sel" @click="boxQuiz.checked = true">提交答案</button></div>
        <div v-if="boxQuiz.checked" class="m2-row" :class="boxQuiz.sel === boxQuiz.answer ? 'ok' : 'bad'"><b>{{ boxQuiz.sel === boxQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + boxQuiz.answer }}</b><span>{{ boxQuiz.sel === boxQuiz.answer ? boxQuiz.rightTip : boxQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">墙角的球：2R = √(a² + b² + c²)，S球 = 4πR²</div>
      <svg class="m2-svg" viewBox="0 0 640 300" role="img" aria-label="长方体外接球演示">
        <g stroke="#60a5fa" stroke-width="1.8" fill="none">
          <polygon points="140,210 310,210 370,170 200,170" fill="#1e293b" />
          <polygon points="140,210 200,170 200,70 140,110" fill="#0f172a" />
          <polygon points="200,170 370,170 370,70 200,70" fill="#172554" />
          <line x1="140" y1="110" x2="310" y2="110" stroke-dasharray="5 4" />
          <line x1="310" y1="110" x2="370" y2="70" stroke-dasharray="5 4" />
          <line x1="310" y1="110" x2="310" y2="210" stroke-dasharray="5 4" />
          <line x1="140" y1="110" x2="370" y2="70" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="6 3" />
        </g>
        <text x="395" y="60" font-size="12" fill="#cbd5e1">a = {{ boxA }}，b = {{ boxB }}，c = {{ boxC }}</text>
        <text x="395" y="88" font-size="12" fill="#cbd5e1">体对角线 d = {{ boxInfo.diag }}</text>
        <text x="395" y="116" font-size="12" fill="#cbd5e1">外接球半径 R = {{ boxInfo.R }}</text>
        <text x="395" y="144" font-size="12" fill="#86efac">S球 = {{ boxInfo.surface }}</text>
        <text x="395" y="172" font-size="12" fill="#93c5fd">V长方体 = {{ boxInfo.volume }}</text>
      </svg>
      <div class="m2-sliders">
        <label><span>长 a = {{ boxA }}</span><input v-model.number="boxA" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>宽 b = {{ boxB }}</span><input v-model.number="boxB" type="range" min="1" max="6" step="0.5" /></label>
        <label><span>高 c = {{ boxC }}</span><input v-model.number="boxC" type="range" min="1" max="6" step="0.5" /></label>
      </div>
      <div class="m2-readout"><span>d = {{ boxInfo.diag }}</span><span>R = {{ boxInfo.R }}</span><span class="ok-text">S球 = {{ boxInfo.surface }}</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>50π。</span></div>
      <div class="m2-row"><b>解析</b><span>长方体体对角线长 d = √(3² + 4² + 5²) = √50 = 5√2，它等于外接球直径，所以 R = 5√2/2，R² = 25/2。S球 = 4πR² = 4π×25/2 = 50π。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in boxSteps" :key="i" class="m2-step" :class="{ active: i === boxStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="boxStep === 0" @click="setBoxStep(boxStep - 1)">上一步</button><button :disabled="boxStep >= boxSteps.length - 1" @click="setBoxStep(boxStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>外接球问题关键是找球心与半径：长方体（正方体）外接球 2R = 体对角线；三棱锥补形为长方体；直棱柱用上下底面外接圆圆心连线的中点。</span></div>
    </template>

    <!-- 例 4 -->
    <template v-else-if="tab === 'parallel'">
      <div class="m2-qbox">
        <div class="m2-qtitle">例 4 在四棱锥 P-ABCD 中，底面 ABCD 是正方形，E 为 PD 的中点。求证：PB∥平面 AEC。</div>
        <div class="m2-quiz-title">自测：证明时添加的关键辅助线是（　）</div>
        <div class="m2-picks opts"><button v-for="o in parQuiz.options" :key="o.key" :class="{ on: parQuiz.sel === o.key }" @click="pickQuiz(parQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!parQuiz.sel" @click="parQuiz.checked = true">提交答案</button></div>
        <div v-if="parQuiz.checked" class="m2-row" :class="parQuiz.sel === parQuiz.answer ? 'ok' : 'bad'"><b>{{ parQuiz.sel === parQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + parQuiz.answer }}</b><span>{{ parQuiz.sel === parQuiz.answer ? parQuiz.rightTip : parQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">线面平行判定：a⊄α，b⊂α，a∥b ⇒ a∥α</div>
      <svg class="m2-svg" viewBox="0 0 640 310" role="img" aria-label="线面平行证明示意图">
        <polygon points="150,250 390,250 460,195 220,195" fill="#1e293b" stroke="#64748b" stroke-width="1.5" />
        <line x1="150" y1="250" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="390" y1="250" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="460" y1="195" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <line x1="220" y1="195" x2="320" y2="55" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <!-- 辅助线 -->
        <line v-if="parStep >= 1" x1="220" y1="195" x2="390" y2="250" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <line v-if="parStep >= 1" x1="150" y1="250" x2="460" y2="195" stroke="#fbbf24" stroke-width="1.8" />
        <line v-if="parStep >= 2" x1="390" y1="250" x2="320" y2="55" stroke="#4ade80" stroke-width="2.2" />
        <line v-if="parStep >= 2" x1="390" y1="250" x2="305" y2="152" stroke="#4ade80" stroke-width="2.2" />
        <circle cx="320" cy="55" r="5" fill="#93c5fd" />
        <circle cx="150" cy="250" r="4" fill="#93c5fd" />
        <circle cx="390" cy="250" r="4" fill="#93c5fd" />
        <circle cx="460" cy="195" r="4" fill="#93c5fd" />
        <circle cx="220" cy="195" r="4" fill="#93c5fd" />
        <circle cx="305" cy="152" r="5" fill="#4ade80" />
        <circle v-if="parStep >= 1" cx="305" cy="222" r="5" fill="#fbbf24" />
        <text x="326" y="48" font-size="12" fill="#93c5fd">P</text>
        <text x="134" y="266" font-size="12" fill="#93c5fd">A</text>
        <text x="392" y="268" font-size="12" fill="#93c5fd">B</text>
        <text x="466" y="200" font-size="12" fill="#93c5fd">C</text>
        <text x="204" y="190" font-size="12" fill="#93c5fd">D</text>
        <text x="314" y="150" font-size="12" fill="#4ade80">E</text>
        <text v-if="parStep >= 1" x="310" y="236" font-size="12" fill="#fbbf24">O</text>
        <text x="400" y="80" font-size="12" fill="#cbd5e1">绿色：EO（△PBD 中位线）</text>
        <text x="400" y="106" font-size="12" fill="#cbd5e1">黄色：AC、BD（交于 O）</text>
        <text x="400" y="132" font-size="12" fill="#cbd5e1">PB∥EO ⇒ PB∥平面 AEC</text>
      </svg>
      <div class="m2-readout"><span>O：AC∩BD（BD 中点）</span><span>E：PD 中点</span><span class="ok-text">EO∥PB ⇒ PB∥平面 AEC</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>证明见解析。</span></div>
      <div class="m2-row"><b>解析</b><span>连接 BD，与 AC 交于 O，连接 EO。因为 ABCD 是正方形，所以 O 为 BD 的中点；又 E 为 PD 的中点，所以 EO 是 △PBD 的中位线，EO∥PB。因为 EO⊂平面 AEC，PB⊄平面 AEC，所以 PB∥平面 AEC。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in parSteps" :key="i" class="m2-step" :class="{ active: i === parStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="parStep === 0" @click="parStep = Math.max(0, parStep - 1)">上一步</button><button :disabled="parStep >= parSteps.length - 1" @click="parStep = Math.min(parSteps.length - 1, parStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>线面平行证明“先找线线平行，再写判定”：中位线、平行四边形是最常见的平行来源；注意写全“线在面外、线在面内”的条件。</span></div>
    </template>

    <!-- 例 5 -->
    <template v-else>
      <div class="m2-qbox">
        <div class="m2-qtitle">例 5 在棱长为 1 的正方体 ABCD-A₁B₁C₁D₁ 中，求直线 AB₁ 与平面 ABCD 所成的角。</div>
        <div class="m2-quiz-title">自测：所成角为（　）</div>
        <div class="m2-picks opts"><button v-for="o in perpQuiz.options" :key="o.key" :class="{ on: perpQuiz.sel === o.key }" @click="pickQuiz(perpQuiz, o.key)"><b>{{ o.key }}.</b> {{ o.text }}</button></div>
        <div class="m2-picks"><button :disabled="!perpQuiz.sel" @click="perpQuiz.checked = true">提交答案</button></div>
        <div v-if="perpQuiz.checked" class="m2-row" :class="perpQuiz.sel === perpQuiz.answer ? 'ok' : 'bad'"><b>{{ perpQuiz.sel === perpQuiz.answer ? '回答正确！' : '再想一想，正确答案是 ' + perpQuiz.answer }}</b><span>{{ perpQuiz.sel === perpQuiz.answer ? perpQuiz.rightTip : perpQuiz.wrongTip }}</span></div>
      </div>
      <div class="m2-formula">线面角的范围是 [0°, 90°]；sinθ = 距离 / 斜线段长</div>
      <svg class="m2-svg" viewBox="0 0 640 310" role="img" aria-label="线面角示意图">
        <!-- 底面 ABCD (斜投影) -->
        <polygon points="150,245 380,245 440,195 210,195" fill="#1e293b" stroke="#64748b" stroke-width="1.6" />
        <!-- 竖直棱 -->
        <line x1="150" y1="245" x2="150" y2="110" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="380" y1="245" x2="380" y2="110" stroke="#60a5fa" stroke-width="1.8" />
        <line x1="440" y1="195" x2="440" y2="60" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="5 4" />
        <line x1="210" y1="195" x2="210" y2="60" stroke="#60a5fa" stroke-width="1.8" />
        <!-- 顶面 -->
        <polygon points="150,110 380,110 440,60 210,60" fill="none" stroke="#60a5fa" stroke-width="1.6" />
        <!-- AB1 与射影 AB -->
        <line x1="150" y1="245" x2="380" y2="110" stroke="#fbbf24" stroke-width="2.4" />
        <line x1="150" y1="245" x2="380" y2="245" stroke="#4ade80" stroke-width="2.4" />
        <circle cx="150" cy="245" r="4.5" fill="#93c5fd" />
        <circle cx="380" cy="245" r="4.5" fill="#93c5fd" />
        <circle cx="380" cy="110" r="4.5" fill="#fbbf24" />
        <text x="134" y="262" font-size="12" fill="#93c5fd">A</text>
        <text x="382" y="264" font-size="12" fill="#93c5fd">B</text>
        <text x="386" y="104" font-size="12" fill="#fbbf24">B₁</text>
        <text x="330" y="190" font-size="12" fill="#fbbf24">AB₁（斜线）</text>
        <text x="226" y="240" font-size="12" fill="#4ade80">AB（射影）</text>
        <text x="170" y="220" font-size="12" fill="#cbd5e1">θ = 45°</text>
      </svg>
      <div class="m2-readout"><span>AB = 1</span><span>BB₁ = 1</span><span class="ok-text">tanθ = 1 ⇒ θ = 45°</span></div>
      <div class="m2-analysis-head">答案解析</div>
      <div class="m2-row"><b>答案</b><span>45°。</span></div>
      <div class="m2-row"><b>解析</b><span>因为 BB₁⊥平面 ABCD，所以 AB 是斜线 AB₁ 在平面 ABCD 内的射影，∠B₁AB 即为直线 AB₁ 与平面 ABCD 所成的角。在 Rt△ABB₁ 中，AB = BB₁ = 1，所以 tan∠B₁AB = 1，∠B₁AB = 45°。</span></div>
      <div class="m2-steps"><div v-for="(s, i) in perpSteps" :key="i" class="m2-step" :class="{ active: i === perpStep }">{{ s }}</div></div>
      <div class="m2-picks"><button :disabled="perpStep === 0" @click="perpStep = Math.max(0, perpStep - 1)">上一步</button><button :disabled="perpStep >= perpSteps.length - 1" @click="perpStep = Math.min(perpSteps.length - 1, perpStep + 1)">下一步</button></div>
      <div class="m2-row"><b>方法提炼</b><span>求线面角三步：找垂足 → 连射影 → 在直角三角形中求角；也可用空间向量求 sinθ = |cos〈方向向量, 法向量〉|，注意线面角范围。</span></div>
    </template>
  </div>
</template>
