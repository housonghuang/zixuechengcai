<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { pingPong, round } from './useLabLoop'

const props = defineProps<{
  topic: string
  tab: number
  step?: number
  progress?: number
  playing?: boolean
}>()

const topic = computed(() => props.topic)
const tab = computed(() => props.tab)
const step = computed(() => props.step ?? 0)
const playing = computed(() => Boolean(props.playing))
const progress = computed(() => props.progress ?? 0)

/* 第七章 力 */
const diagF = ref(8)
const diagDir = ref<'right' | 'down'>('right')
const pairF = ref(6)
const pairScene = ref<'book' | 'boat'>('book')
const gMass = ref(4)
const springF = ref(4)
const springShown = computed(() => (playing.value ? 0.5 + 7.5 * pingPong(progress.value) : springF.value))
const springStretch = computed(() => 0.5 * springShown.value)

/* 第八章 运动和力 */
const inertiaSpeed = ref(6)
const braking = ref(true)
const balLeft = ref(6)
const balRight = ref(6)
const balCollinear = ref(true)
const fricN = ref(6)
const fricMu = ref(0.4)
const surfaceIdx = ref(1)
const surfaceNames = ['毛巾', '棉布', '木板', '理想光滑']
const surfaceDist = [80, 150, 240, 360]

/* 第九章 压强 */
const solF = ref(120)
const solS = ref(80)
const liqShape = ref<'straight' | 'wide' | 'narrow'>('straight')
const liqH = ref(0.5)
const manH = ref(0.25)
const flowV = ref(5)
const flowShown = computed(() => (playing.value ? 0.5 + 9.5 * pingPong(progress.value) : flowV.value))

/* 第十章 浮力 */
const buoyG = ref(6)
const buoyV = ref(300)
const archLiq = ref<'water' | 'salt' | 'alcohol'>('water')
const archV = ref(300)
const archFull = ref(true)
const app = ref<'ship' | 'hydrometer'>('ship')
const cargoT = ref(2000)
const hydroRho = ref(1.0)
const depthTopic = ref(0.4)

/* 第十一章 功和机械能 */
const workCase = ref<'same' | 'perp' | 'none'>('same')
const workF = ref(20)
const workS = ref(4)
const carP = ref(60)
const carV = ref(20)
const enM = ref(2)
const enV = ref(5)
const enH = ref(4)
const convH = ref(9)
const convFriction = ref(false)
const convU = computed(() => (playing.value ? pingPong(progress.value) : 0.5))

/* 第十二章 简单机械 */
const levF1 = ref(8)
const levL1 = ref(0.5)
const levL2 = ref(0.4)
const levF2 = 10
const pulG = ref(12)
const pulGm = ref(2)
const pulN = ref<2 | 3>(3)
const effG = ref(12)
const effGm = ref(2)
const effH = ref(1)
const smKind = ref<'incline' | 'horizontal'>('incline')
const smG = ref(10)
const smH = ref(0.5)
const smF = ref(6)
const smL = ref(1)
const smFric = ref(14)
const smPull = ref(9)
const smDist = ref(2)

watch(
  () => [props.topic, props.tab],
  () => {
    diagDir.value = 'right'
    pairScene.value = 'book'
    braking.value = true
    balCollinear.value = true
    surfaceIdx.value = 1
    liqShape.value = 'straight'
    archFull.value = true
    app.value = 'ship'
    workCase.value = 'same'
    convFriction.value = false
    levL1.value = 0.5
    levL2.value = 0.4
    pulN.value = 3
    smKind.value = 'incline'
  }
)

/* ---------- 第七章读数 ---------- */
const diagLen = computed(() => 35 + diagF.value * 8)
const gTopic = computed(() => gMass.value * 10)
const springLen = computed(() => 10 + springStretch.value)

/* ---------- 第八章读数 ---------- */
const fricValue = computed(() => fricN.value * fricMu.value)
const balanced = computed(() => balLeft.value === balRight.value && balCollinear.value)
const surfaceDistance = computed(() => {
  const idx = Math.max(0, Math.min(3, Math.round(surfaceIdx.value)))
  return surfaceDist[idx]
})

/* ---------- 第九章读数 ---------- */
const solP = computed(() => solF.value / (solS.value * 1e-4))
const liqP = computed(() => 1000 * 10 * liqH.value)
const manP = computed(() => 1000 * 10 * manH.value)
const shapeRel = computed(() =>
  liqShape.value === 'straight' ? 'F底 = G液' : liqShape.value === 'wide' ? 'F底 < G液' : 'F底 > G液'
)

/* ---------- 第十章读数 ---------- */
const buoyF = computed(() => 1000 * 10 * buoyV.value * 1e-6)
const buoyScale = computed(() => Math.max(0, buoyG.value - buoyF.value))
const archRho = computed(() => (archLiq.value === 'water' ? 1000 : archLiq.value === 'salt' ? 1100 : 800))
const archF = computed(() => archRho.value * 10 * archV.value * 1e-6)
const archBucket = computed(() => (archFull.value ? archF.value : archF.value * 0.72))
const shipTotal = computed(() => (5000 + cargoT.value) * 1000)
const shipV = computed(() => shipTotal.value / 1000)
const hydroY = computed(() => 54 + (1.2 - hydroRho.value) * 80)
const topicBuoyF = computed(() => 1000 * 10 * 0.001)
const topicLiquidP = computed(() => 1000 * 10 * depthTopic.value)

/* ---------- 第十一章读数 ---------- */
const workJ = computed(() => (workCase.value === 'same' ? workF.value * workS.value : 0))
const tractionF = computed(() => (carP.value * 1000) / carV.value)
const keW = computed(() => Math.min(210, 12 + enM.value * enV.value * enV.value * 0.4))
const peW = computed(() => Math.min(210, 12 + enM.value * enH.value * 8))
const convHeight = computed(() => {
  const u = convU.value
  return convFriction.value ? Math.max(0.2, convH.value * (1 - 0.35 * (u / 0.5 > 1 ? 1 : u / 0.5))) : convH.value * (1 - (u <= 0.5 ? u * 2 : (1 - u) * 2))
})

/* ---------- 第十二章读数 ---------- */
const levLeft = computed(() => levF1.value * levL1.value)
const levRight = computed(() => levF2 * levL2.value)
const levBalanced = computed(() => Math.abs(levLeft.value - levRight.value) < 0.05)
const levTilt = computed(() => Math.max(-15, Math.min(15, (levLeft.value - levRight.value) * 3)))
const levNeedF1 = computed(() => (levF2 * levL2.value) / levL1.value)
const pulF = computed(() => (pulG.value + pulGm.value) / pulN.value)
const effUseful = computed(() => effG.value * effH.value)
const effTotal = computed(() => (effG.value + effGm.value) * effH.value)
const effPct = computed(() => (effG.value / (effG.value + effGm.value)) * 100)
const smInclineUseful = computed(() => smG.value * smH.value)
const smInclineTotal = computed(() => smF.value * smL.value)
const smInclinePct = computed(() => (smInclineTotal.value > 0 ? (smInclineUseful.value / smInclineTotal.value) * 100 : 0))
const smHorUseful = computed(() => smFric.value * smDist.value)
const smHorTotal = computed(() => smPull.value * 2 * smDist.value)
const smHorPct = computed(() => (smHorTotal.value > 0 ? (smHorUseful.value / smHorTotal.value) * 100 : 0))

const readout = computed(() => {
  if (topic.value === 'p8-force-topic') {
    if (tab.value === 0) return `力的示意图：F = ${diagF.value} N，方向${diagDir.value === 'right' ? '水平向右' : '竖直向下'}；作用点在受力物体上，箭头表示方向，标符号、数值和单位`
    if (tab.value === 1) return pairScene.value === 'book'
      ? `书静止在桌面：重力 G 与支持力 N 同体 → 平衡力；支持力 N 与压力 F 异体 → 相互作用力；大小均为 ${pairF.value} N`
      : `划船：桨对水向后施加 ${pairF.value} N 的力，水同时对桨向前施加 ${pairF.value} N 的力，二者是相互作用力，不能抵消`
    if (tab.value === 2) return `m = ${gMass.value} kg（g 取 10 N/kg）：G = mg = ${gTopic.value} N；水平面静止时支持力 N = G，压力 F压 = N = ${gTopic.value} N`
    return `弹簧原长 10 cm，拉力 F = ${round(springShown.value, 1)} N，伸长量 ΔL = ${round(springStretch.value, 1)} cm，弹簧长 ${round(springLen.value, 1)} cm（弹性限度内 ΔL 与 F 成正比）`
  }
  if (topic.value === 'p8-motion-force-topic') {
    if (tab.value === 0) return braking.value
      ? `汽车以 ${inertiaSpeed.value} m/s 行驶突然刹车：乘客由于惯性保持原来的速度继续向前，身体前倾（惯性不是力）`
      : `汽车以 ${inertiaSpeed.value} m/s 匀速行驶：乘客与车同速；急刹车时乘客上半身由于惯性仍保持原速度向前`
    if (tab.value === 1) return `F左 = ${balLeft.value} N，F右 = ${balRight.value} N，${balCollinear.value ? '共线' : '不共线'}：${balanced.value ? '二力平衡（同体、等大、反向、共线）' : '不平衡，运动状态改变'}`
    if (tab.value === 2) return `压力 N = ${fricN.value} N，μ = ${fricMu.value}：滑动摩擦力 f = μN = ${round(fricValue.value, 2)} N；匀速拉动时弹簧测力计示数等于 f`
    return `水平面：${surfaceNames[Math.round(surfaceIdx.value)]}，小车滑行距离约 ${round(surfaceDistance.value / 10, 1)} cm；越光滑阻力越小滑得越远，推理：不受阻力将做匀速直线运动`
  }
  if (topic.value === 'p8-pressure-topic') {
    if (tab.value === 0) return `压力 F = ${solF.value} N，受力面积 S = ${solS.value} cm² = ${round(solS.value * 1e-4, 4)} m²：p = F/S = ${round(solP.value, 0)} Pa`
    if (tab.value === 1) return `液体深度 h = ${liqH.value} m：p = ρgh = ${round(liqP.value, 0)} Pa；${liqShape.value === 'straight' ? '直柱形容器' : liqShape.value === 'wide' ? '口大底小' : '口小底大'}，${shapeRel.value}`
    if (tab.value === 2) return `U形管压强计探头深度 h = ${manH.value} m：p = ρgh = ${round(manP.value, 0)} Pa，U形管两侧液面高度差反映压强大小（转换法）`
    return `机翼上方流速 v = ${round(flowShown.value, 1)} m/s：流速越大压强越小，机翼上下产生压强差 → 升力；标准大气压 p₀ = 1.013×10⁵ Pa`
  }
  if (topic.value === 'p8-buoyancy-topic') {
    if (tab.value === 0) return `G = ${buoyG.value} N，V排 = ${buoyV.value} cm³：F浮 = ρ水gV排 = ${round(buoyF.value, 2)} N；${buoyF.value >= buoyG.value ? 'F浮 ≥ G，物体会上浮' : `F示 = G − F浮 = ${round(buoyScale.value, 2)} N（称重法）`}`
    if (tab.value === 1) return `ρ液 = ${archRho.value} kg/m³，V排 = ${archV.value} cm³：F浮 = ρ液gV排 = ${round(archF.value, 2)} N；G排测量值 = ${round(archBucket.value, 2)} N；${archFull.value ? '溢水杯装满，G排 = F浮' : '溢水杯未装满，G排 偏小'}`
    if (tab.value === 2) return app.value === 'ship'
      ? `轮船总质量 ${round(shipTotal.value / 1000, 0)} t，漂浮 F浮 = G；V排 = m排/ρ水 = ${round(shipV.value, 1)} m³`
      : `密度计漂浮 F浮 = G 不变；ρ液 = ${hydroRho.value.toFixed(2)} g/cm³ 越大，V排 越小，密度计越上浮；刻度上小下大`
    return `深度 h = ${depthTopic.value} m：液体压强 p = ρgh = ${round(topicLiquidP.value, 0)} Pa；体积 1000 cm³ 的物体完全浸没时 F浮 = ρ水gV排 = ${round(topicBuoyF.value, 1)} N`
  }
  if (topic.value === 'p8-work-energy-topic') {
    if (tab.value === 0) return workCase.value === 'same'
      ? `F = ${workF.value} N，s = ${workS.value} m，方向相同：W = Fs = ${workJ.value} J`
      : workCase.value === 'perp'
        ? '力与移动距离垂直：W = 0 J（如提水水平行走）'
        : '有力无距离：W = 0 J（如推而未动）'
    if (tab.value === 1) return `功率 P = ${carP.value} kW = ${carP.value * 1000} W，速度 v = ${carV.value} m/s：由 P = Fv 得 F = P/v = ${round(tractionF.value, 0)} N`
    if (tab.value === 2) return `m = ${enM.value} kg，v = ${enV.value} m/s，h = ${enH.value} m：动能随质量、速度增大而增大；重力势能随质量、高度增大而增大`
    return `起始高度 ${convH.value} m：${convFriction.value ? '有摩擦和空气阻力，机械能总量减少' : '不计阻力，机械能守恒'}；当前高度约 ${round(convHeight.value, 1)} m，最高点重力势能最大，最低点动能最大`
  }
  if (tab.value === 0) return `F₁ = ${levF1.value} N，l₁ = ${levL1.value} m；F₂ = ${levF2} N，l₂ = ${levL2} m：F₁l₁ = ${round(levLeft.value, 2)} N·m，F₂l₂ = ${round(levRight.value, 2)} N·m；${levBalanced.value ? '杠杆平衡' : `若使杠杆平衡，F₁ 应为 ${round(levNeedF1.value, 2)} N`}`
  if (tab.value === 1) return `滑轮组 n = ${pulN.value}：G = ${pulG.value} N，G动 = ${pulGm.value} N，不计绳重和摩擦 F = (G+G动)/n = ${round(pulF.value, 2)} N，s = nh（h = 1 m 时 s = ${pulN.value} m）`
  if (tab.value === 2) return `滑轮组（n = 3）：W有 = Gh = ${round(effUseful.value, 1)} J，W总 = (G+G动)h = ${round(effTotal.value, 1)} J，η = ${round(effPct.value, 1)}%；物重越大（动滑轮重不变）效率越高`
  return smKind.value === 'incline'
    ? `斜面：W有 = Gh = ${round(smInclineUseful.value, 1)} J，W总 = FL = ${round(smInclineTotal.value, 1)} J，η = ${round(smInclinePct.value, 1)}%；${smInclineTotal.value < smInclineUseful.value ? '拉力过小，不符合实际' : 'η = Gh/(FL)'}`
    : `水平滑轮组 n = 2：W有 = fs物 = ${round(smHorUseful.value, 1)} J，W总 = Fs绳 = ${round(smHorTotal.value, 1)} J，η = ${round(smHorPct.value, 1)}%`
})
</script>

<template>
  <div class="p8b-topic-figure">
    <svg class="lab-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <marker id="p8bt-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" /></marker>
        <marker id="p8bt-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#60a5fa" /></marker>
        <marker id="p8bt-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34d399" /></marker>
        <marker id="p8bt-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f87171" /></marker>
      </defs>
    </svg>

    <!-- 第七章 力 -->
    <template v-if="topic === 'p8-force-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="力的示意图">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="50" y1="170" x2="590" y2="170" class="lab-axis" stroke-width="3" />
          <rect x="240" y="110" width="120" height="60" rx="10" class="lab-blue-fill" opacity="0.85" />
          <text x="300" y="146" text-anchor="middle" font-size="13" fill="#0b1220">受力物体</text>
          <template v-if="diagDir === 'right'">
            <line x1="300" y1="140" :x2="300 + diagLen" y2="140" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8bt-amber)" />
            <text :x="306 + diagLen" y="132" font-size="13" class="lab-amber">F = {{ diagF }} N</text>
          </template>
          <template v-else>
            <line x1="300" y1="140" x2="300" :y2="140 + diagLen" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8bt-amber)" />
            <text x="314" :y="152 + diagLen" font-size="13" class="lab-amber">F = {{ diagF }} N</text>
          </template>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-text">作用点在受力物体上，箭头表示方向，标出符号、数值和单位</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="相互作用力与平衡力">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <template v-if="pairScene === 'book'">
            <line x1="70" y1="174" x2="570" y2="174" class="lab-axis" stroke-width="4" />
            <rect x="250" y="116" width="140" height="54" rx="8" class="lab-blue-fill" opacity="0.85" />
            <text x="320" y="148" text-anchor="middle" font-size="13" fill="#0b1220">书</text>
            <line x1="320" y1="116" x2="320" y2="52" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bt-green)" />
            <text x="332" y="66" font-size="12" class="lab-green">N = {{ pairF }} N</text>
            <line x1="280" y1="116" x2="280" y2="190" class="lab-red-stroke" stroke-width="3" marker-end="url(#p8bt-red)" />
            <text x="230" y="206" font-size="12" class="lab-red">G = {{ pairF }} N</text>
            <line x1="360" y1="174" x2="360" y2="216" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bt-amber)" />
            <text x="374" y="208" font-size="12" class="lab-amber">F压 = {{ pairF }} N</text>
            <text x="470" y="94" font-size="12" class="lab-text">G 与 N：同体 → 平衡力</text>
            <text x="470" y="126" font-size="12" class="lab-text">N 与 F压：异体 → 相互作用力</text>
          </template>
          <template v-else>
            <line x1="40" y1="164" x2="600" y2="164" class="lab-blue-stroke" stroke-width="2" />
            <path d="M200,164 L500,164 L470,190 L230,190 Z" class="lab-amber-fill" opacity="0.75" />
            <text x="350" y="182" text-anchor="middle" font-size="12" fill="#0b1220">船</text>
            <line x1="430" y1="140" x2="560" y2="200" class="lab-green-stroke" stroke-width="4" marker-end="url(#p8bt-green)" />
            <text x="520" y="150" font-size="12" class="lab-green">桨对水向后 {{ pairF }} N</text>
            <line x1="260" y1="130" x2="120" y2="130" class="lab-red-stroke" stroke-width="3" marker-end="url(#p8bt-red)" />
            <text x="180" y="112" font-size="12" class="lab-red">水对船向前 {{ pairF }} N</text>
            <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">相互作用力：异体、等大、反向、共线、同时</text>
          </template>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="重力与压力">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="70" y1="172" x2="570" y2="172" class="lab-axis" stroke-width="4" />
          <rect x="250" y="112" width="140" height="60" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="320" y="148" text-anchor="middle" font-size="13" fill="#0b1220">m = {{ gMass }} kg</text>
          <line x1="320" y1="112" x2="320" y2="42" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bt-green)" />
          <text x="334" y="56" font-size="12" class="lab-green">N = {{ gTopic }} N</text>
          <line x1="280" y1="172" x2="280" y2="220" class="lab-red-stroke" stroke-width="3" marker-end="url(#p8bt-red)" />
          <text x="210" y="208" font-size="12" class="lab-red">G = {{ gTopic }} N</text>
          <line x1="360" y1="172" x2="360" y2="220" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bt-amber)" />
          <text x="376" y="208" font-size="12" class="lab-amber">F压 = {{ gTopic }} N</text>
          <text x="320" y="36" text-anchor="middle" font-size="12" class="lab-muted">水平面静止：G = N = F压（大小相等，但不是同一个力）</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="弹簧伸长量">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="214" y="26" width="72" height="10" rx="4" class="lab-muted-fill" />
          <path :d="`M250,36 L250,${60 + springStretch * 12}`" class="lab-amber-stroke" stroke-width="4" />
          <path :d="`M230,${60 + springStretch * 12} L270,${60 + springStretch * 12}`" class="lab-amber-stroke" stroke-width="5" />
          <rect x="230" :y="60 + springStretch * 12" width="40" height="24" rx="5" class="lab-blue-fill" />
          <text x="360" y="72" font-size="13" class="lab-text">原长 L₀ = 10 cm</text>
          <text x="360" y="102" font-size="13" class="lab-amber">F = {{ round(springShown, 1) }} N</text>
          <text x="360" y="132" font-size="13" class="lab-green">ΔL = {{ round(springStretch, 1) }} cm</text>
          <text x="360" y="162" font-size="13" class="lab-blue">L = {{ round(springLen, 1) }} cm</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-muted">弹性限度内 ΔL ∝ F；ΔL = L − L₀</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>力 F（N）<input v-model.number="diagF" type="range" min="1" max="20" step="0.5" /></label>
          <div class="picks">
            <button type="button" :class="{ on: diagDir === 'right' }" @click="diagDir = 'right'">水平向右</button>
            <button type="button" :class="{ on: diagDir === 'down' }" @click="diagDir = 'down'">竖直向下</button>
          </div>
        </template>
        <template v-else-if="tab === 1">
          <label>力的大小（N）<input v-model.number="pairF" type="range" min="1" max="20" step="1" /></label>
          <div class="picks">
            <button type="button" :class="{ on: pairScene === 'book' }" @click="pairScene = 'book'">书与桌面</button>
            <button type="button" :class="{ on: pairScene === 'boat' }" @click="pairScene = 'boat'">划船</button>
          </div>
        </template>
        <label v-else-if="tab === 2">质量 m（kg）<input v-model.number="gMass" type="range" min="1" max="10" step="0.5" /></label>
        <label v-else>拉力 F（N）<input v-model.number="springF" type="range" min="0.5" max="8" step="0.5" /></label>
      </div>
    </template>

    <!-- 第八章 运动和力 -->
    <template v-else-if="topic === 'p8-motion-force-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="惯性现象">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="50" y1="176" x2="590" y2="176" class="lab-axis" stroke-width="4" />
          <rect x="170" y="116" width="240" height="48" rx="12" class="lab-blue-fill" opacity="0.85" />
          <text x="290" y="146" text-anchor="middle" font-size="13" fill="#0b1220">汽车</text>
          <circle cx="210" cy="170" r="13" class="lab-panel-fill" stroke-width="3" />
          <circle cx="370" cy="170" r="13" class="lab-panel-fill" stroke-width="3" />
          <circle cx="300" cy="98" r="15" class="lab-amber-fill" />
          <line x1="318" y1="98" x2="372" y2="72" class="lab-red-stroke" marker-end="url(#p8bt-red)" stroke-width="3" />
          <text x="410" y="78" font-size="12" class="lab-red">{{ braking ? '急刹车：身体由于惯性前倾' : '匀速：身体随车一起运动' }}</text>
          <text x="320" y="38" text-anchor="middle" font-size="13" class="lab-text">惯性：物体保持原来运动状态不变的性质</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-muted">惯性不是力，只能说“由于惯性”；质量是惯性大小的唯一量度</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="二力平衡">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="50" y1="176" x2="590" y2="176" class="lab-axis" stroke-width="3" />
          <rect x="250" y="112" width="120" height="52" rx="10" class="lab-blue-fill" opacity="0.85" />
          <text x="310" y="143" text-anchor="middle" font-size="12" fill="#0b1220">物体</text>
          <line x1="250" y1="138" :x2="250 - 30 - balLeft * 9" y2="138" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bt-amber)" />
          <text :x="250 - 44 - balLeft * 9" y="128" text-anchor="end" font-size="12" class="lab-amber">F左 {{ balLeft }} N</text>
          <line x1="370" y1="138" :x2="392 + balRight * 9" y2="138" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bt-green)" />
          <text :x="400 + balRight * 9" y="128" font-size="12" class="lab-green">F右 {{ balRight }} N</text>
          <text x="320" y="42" text-anchor="middle" font-size="13" :class="balanced ? 'lab-green' : 'lab-red'">{{ balanced ? '平衡：同体、等大、反向、共线' : '不平衡：运动状态改变' }}</text>
          <text x="320" y="212" text-anchor="middle" font-size="12" class="lab-text">{{ balCollinear ? '两力共线' : '两力不共线，即使大小相等也不平衡' }}</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="滑动摩擦力">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="50" y="158" width="540" height="22" rx="6" class="lab-panel-fill" stroke-width="2" />
          <rect x="160" y="118" width="110" height="40" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="215" y="143" text-anchor="middle" font-size="12" fill="#0b1220">木块 N={{ fricN }} N</text>
          <line x1="270" y1="132" x2="330" y2="132" class="lab-muted" stroke-width="2" />
          <rect x="330" y="108" width="80" height="28" rx="8" class="lab-amber-fill" opacity="0.85" />
          <text x="370" y="127" text-anchor="middle" font-size="11" fill="#0b1220">f = {{ round(fricValue, 2) }} N</text>
          <text x="320" y="46" text-anchor="middle" font-size="13" class="lab-amber">水平匀速拉动：弹簧测力计示数 = 滑动摩擦力 f = μN</text>
          <text x="320" y="214" text-anchor="middle" font-size="12" class="lab-text">滑动摩擦力与压力、接触面粗糙程度有关，与接触面积和速度无关</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="牛顿第一定律斜面实验">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <path d="M40,70 L150,172 L590,172" fill="none" class="lab-axis" stroke-width="3" />
          <rect x="80" y="92" width="56" height="26" rx="7" class="lab-blue-fill" transform="rotate(38 80 92)" />
          <rect x="150" y="174" width="440" height="16" rx="6" class="lab-panel-fill" stroke-width="2" />
          <g :transform="`translate(${150 + surfaceDistance * 0.7} 0)`">
            <rect x="0" y="144" width="66" height="26" rx="8" class="lab-amber-fill" />
            <circle cx="15" cy="174" r="7" class="lab-panel-fill" stroke-width="2" />
            <circle cx="51" cy="174" r="7" class="lab-panel-fill" stroke-width="2" />
          </g>
          <text x="320" y="40" text-anchor="middle" font-size="13" class="lab-text">{{ surfaceNames[Math.round(surfaceIdx)] }}：滑行距离约 {{ round(surfaceDistance / 10, 1) }} cm</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-muted">水平面越光滑，阻力越小，小车滑行越远 → 推理：不受阻力将匀速直线运动</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>车速（m/s）<input v-model.number="inertiaSpeed" type="range" min="1" max="12" step="1" /></label>
          <div class="picks">
            <button type="button" :class="{ on: braking }" @click="braking = true">急刹车</button>
            <button type="button" :class="{ on: !braking }" @click="braking = false">匀速行驶</button>
          </div>
        </template>
        <template v-else-if="tab === 1">
          <label>F左（N）<input v-model.number="balLeft" type="range" min="1" max="12" step="0.5" /></label>
          <label>F右（N）<input v-model.number="balRight" type="range" min="1" max="12" step="0.5" /></label>
          <div class="picks">
            <button type="button" :class="{ on: balCollinear }" @click="balCollinear = true">共线</button>
            <button type="button" :class="{ on: !balCollinear }" @click="balCollinear = false">不共线</button>
          </div>
        </template>
        <template v-else-if="tab === 2">
          <label>压力 N（N）<input v-model.number="fricN" type="range" min="1" max="12" step="1" /></label>
          <label>粗糙程度 μ<input v-model.number="fricMu" type="range" min="0.1" max="0.8" step="0.05" /></label>
        </template>
        <label v-else>接触面序号（0~3）<input v-model.number="surfaceIdx" type="range" min="0" max="3" step="1" /></label>
      </div>
    </template>

    <!-- 第九章 压强 -->
    <template v-else-if="topic === 'p8-pressure-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="固体压强">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="60" y1="188" x2="580" y2="188" class="lab-axis" stroke-width="3" />
          <rect x="160" y="72" width="150" height="64" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="235" y="110" text-anchor="middle" font-size="13" fill="#0b1220">F = {{ solF }} N</text>
          <rect x="160" y="136" width="150" :height="16 + Math.min(34, 6 + solP / 180)" rx="8" class="lab-amber-fill" opacity="0.55" />
          <text x="450" y="100" text-anchor="middle" font-size="14" class="lab-green">p = F/S</text>
          <text x="450" y="136" text-anchor="middle" font-size="17" class="lab-amber">{{ round(solP, 0) }} Pa</text>
          <text x="450" y="168" text-anchor="middle" font-size="12" class="lab-muted">S = {{ solS }} cm² = {{ round(solS * 1e-4, 4) }} m²</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">压力一定时减小受力面积可增大压强；受力面积一定时增大压力可增大压强</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="液体压强与容器形状">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <template v-if="liqShape === 'straight'">
            <path d="M200,56 L200,186 L440,186 L440,56" fill="none" class="lab-blue-stroke" stroke-width="3" />
            <rect x="203" :y="186 - liqH * 120" width="234" :height="liqH * 120" class="lab-blue-fill" opacity="0.28" />
          </template>
          <template v-else-if="liqShape === 'wide'">
            <path d="M160,56 L220,186 L420,186 L480,56" fill="none" class="lab-blue-stroke" stroke-width="3" />
            <polygon points="163,56 477,56 420,186 220,186" :opacity="0.28 * Math.min(1, liqH * 2)" class="lab-blue-fill" />
          </template>
          <template v-else>
            <path d="M220,56 L160,186 L480,186 L420,56" fill="none" class="lab-blue-stroke" stroke-width="3" />
            <rect x="222" :y="186 - liqH * 120" width="196" :height="liqH * 120" class="lab-blue-fill" opacity="0.28" />
          </template>
          <line x1="500" y1="60" x2="500" y2="184" class="lab-red-stroke" stroke-dasharray="5 4" />
          <text x="530" y="96" font-size="12" class="lab-red">h = {{ liqH }} m</text>
          <text x="320" y="38" text-anchor="middle" font-size="13" class="lab-text">p = ρgh = {{ round(liqP, 0) }} Pa</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-amber">{{ shapeRel }}；容器底压力 F底 = pS，先求 p 再求 F</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="U形管压强计">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="90" y="64" width="170" height="124" rx="6" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="94" :y="180 - manH * 200" width="162" :height="manH * 200" rx="4" class="lab-blue-fill" opacity="0.3" />
          <circle cx="175" :cy="180 - manH * 100" r="8" class="lab-amber-fill" />
          <line x1="175" :y1="180 - manH * 100" x2="310" y2="140" class="lab-muted" stroke-width="2" />
          <path d="M300,52 L300,170 Q300,188 318,188 L392,188 Q410,188 410,170 L410,52" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <line x1="300" y1="100" x2="410" y2="100" class="lab-red-stroke" stroke-dasharray="4 4" />
          <line x1="300" y1="150" x2="410" y2="150" class="lab-red-stroke" stroke-dasharray="4 4" />
          <text x="458" y="102" font-size="12" class="lab-red">高度差反映压强</text>
          <text x="458" y="132" font-size="13" class="lab-green">p = {{ round(manP, 0) }} Pa</text>
          <text x="458" y="162" font-size="12" class="lab-muted">转换法：U形管液面高度差越大，压强越大</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">同一深度各方向压强相等；深度越深压强越大</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="流体压强与流速">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <path d="M110,140 Q230,70 330,96 Q430,122 540,92 Q430,154 330,132 Q230,112 110,140 Z" class="lab-blue-fill" opacity="0.72" />
          <g class="lab-green-stroke" stroke-width="2" fill="none">
            <path d="M50,90 Q240,42 450,76 T600,66" />
            <path d="M50,108 Q240,60 450,94 T600,84" />
            <path d="M50,148 Q240,160 450,132 T600,126" />
            <path d="M50,168 Q240,178 450,150 T600,146" />
          </g>
          <line x1="320" y1="128" x2="320" :y2="128 - Math.min(90, 12 + flowShown * 8)" class="lab-amber-stroke" stroke-width="5" marker-end="url(#p8bt-amber)" />
          <text x="336" y="98" font-size="12" class="lab-amber">升力</text>
          <text x="280" y="60" font-size="12" class="lab-green">上方流速大、压强小</text>
          <text x="250" y="200" font-size="12" class="lab-blue">下方流速小、压强大</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lab-text">流速 {{ round(flowShown, 1) }} m/s：流速越大压强越小；p₀ = 1.013×10⁵ Pa</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>压力 F（N）<input v-model.number="solF" type="range" min="10" max="200" step="10" /></label>
          <label>受力面积 S（cm²）<input v-model.number="solS" type="range" min="10" max="200" step="10" /></label>
        </template>
        <template v-else-if="tab === 1">
          <label>深度 h（m）<input v-model.number="liqH" type="range" min="0.1" max="1" step="0.05" /></label>
          <div class="picks">
            <button type="button" :class="{ on: liqShape === 'straight' }" @click="liqShape = 'straight'">直柱形</button>
            <button type="button" :class="{ on: liqShape === 'wide' }" @click="liqShape = 'wide'">口大底小</button>
            <button type="button" :class="{ on: liqShape === 'narrow' }" @click="liqShape = 'narrow'">口小底大</button>
          </div>
        </template>
        <label v-else-if="tab === 2">探头深度 h（m）<input v-model.number="manH" type="range" min="0.05" max="0.5" step="0.05" /></label>
        <label v-else>流速 v（m/s）<input v-model.number="flowV" type="range" min="0.5" max="10" step="0.5" /></label>
      </div>
    </template>

    <!-- 第十章 浮力 -->
    <template v-else-if="topic === 'p8-buoyancy-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="称重法测浮力">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="150" y="28" width="14" height="64" rx="6" class="lab-panel-fill" stroke-width="2" />
          <rect x="162" y="48" width="48" height="24" rx="6" class="lab-amber-fill" opacity="0.85" />
          <text x="186" y="64" text-anchor="middle" font-size="11" fill="#0b1220">{{ round(buoyF >= buoyG ? 0 : buoyScale, 2) }} N</text>
          <rect x="126" y="108" width="62" height="40" rx="7" class="lab-blue-fill" opacity="0.85" />
          <rect x="90" y="104" width="180" height="102" rx="6" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="94" y="130" width="172" height="72" rx="4" class="lab-blue-fill" opacity="0.3" />
          <line x1="157" y1="108" x2="157" y2="172" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bt-amber)" />
          <line x1="157" y1="150" x2="157" y2="70" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bt-green)" />
          <text x="410" y="74" font-size="13" class="lab-text">G = {{ buoyG }} N</text>
          <text x="410" y="106" font-size="13" class="lab-green">F浮 = {{ round(buoyF, 2) }} N</text>
          <text x="410" y="138" font-size="13" class="lab-amber">F示 = G − F浮</text>
          <text x="320" y="224" text-anchor="middle" font-size="12" class="lab-text">称重法：F浮 = G − F示（物体静止、完全浸没）</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="阿基米德原理">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <path d="M120,72 L330,72 L330,170 Q330,180 320,180 L130,180 Q120,180 120,170 Z" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="124" y="88" width="202" height="88" rx="4" class="lab-blue-fill" opacity="0.3" />
          <path d="M330,88 L372,88" class="lab-blue-stroke" stroke-width="5" />
          <rect x="380" y="114" width="92" height="66" rx="6" fill="none" class="lab-amber-stroke" stroke-width="3" />
          <rect x="384" y="146" width="84" height="30" rx="4" class="lab-amber-fill" opacity="0.5" />
          <text x="426" y="206" text-anchor="middle" font-size="12" class="lab-amber">G排 = {{ round(archBucket, 2) }} N</text>
          <rect x="200" y="82" width="64" height="44" rx="8" class="lab-purple-fill" opacity="0.8" />
          <text x="500" y="82" font-size="13" class="lab-green">F浮 = {{ round(archF, 2) }} N</text>
          <text x="500" y="112" font-size="13" class="lab-amber">G排 = {{ round(archBucket, 2) }} N</text>
          <text x="500" y="146" font-size="12" :class="archFull ? 'lab-green' : 'lab-red'">{{ archFull ? '溢水杯装满 → G排 = F浮' : '未装满 → G排 偏小' }}</text>
          <text x="320" y="226" text-anchor="middle" font-size="12" class="lab-text">F浮 = G排 = ρ液gV排</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="浮力应用">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <template v-if="app === 'ship'">
            <line x1="40" y1="118" x2="600" y2="118" class="lab-blue-stroke" stroke-width="2" />
            <path d="M200,118 L500,118 L460,164 L240,164 Z" class="lab-purple-fill" opacity="0.75" />
            <rect x="280" y="78" width="140" height="40" rx="6" class="lab-amber-fill" opacity="0.8" />
            <text x="350" y="104" text-anchor="middle" font-size="12" fill="#0b1220">货物 {{ cargoT }} t</text>
            <text x="320" y="208" text-anchor="middle" font-size="12" class="lab-green">漂浮 F浮 = G；V排 = {{ round(shipV, 1) }} m³（ρ水 = 1000 kg/m³）</text>
            <text x="320" y="226" text-anchor="middle" font-size="11" class="lab-muted">轮船：采用空心增大 V排；河→海浮力不变，V排变小，上浮一些</text>
          </template>
          <template v-else>
            <rect x="180" y="44" width="210" height="132" rx="8" fill="none" class="lab-blue-stroke" stroke-width="3" />
            <rect x="184" y="76" width="202" height="96" rx="5" class="lab-blue-fill" opacity="0.28" />
            <rect x="276" :y="hydroY" width="26" height="88" rx="10" class="lab-amber-fill" opacity="0.85" />
            <text x="289" :y="hydroY + 28" text-anchor="middle" font-size="10" fill="#0b1220">密度计</text>
            <text x="460" y="90" font-size="13" class="lab-text">ρ液 = {{ hydroRho.toFixed(2) }} g/cm³</text>
            <text x="460" y="122" font-size="13" class="lab-green">F浮 = G（不变）</text>
            <text x="460" y="154" font-size="12" class="lab-amber">ρ液越大，V排越小，越上浮</text>
            <text x="320" y="218" text-anchor="middle" font-size="12" class="lab-text">密度计刻度：上小下大、不均匀</text>
          </template>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="浮力与压强综合">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <rect x="120" y="40" width="240" height="156" rx="6" fill="none" class="lab-blue-stroke" stroke-width="3" />
          <rect x="124" :y="196 - depthTopic * 130" width="232" :height="depthTopic * 130" rx="4" class="lab-blue-fill" opacity="0.3" />
          <rect x="204" :y="196 - depthTopic * 130 + 26" width="72" height="54" rx="6" class="lab-purple-fill" opacity="0.8" />
          <line x1="240" :y1="196 - depthTopic * 130 + 53" x2="240" :y2="196 - depthTopic * 130 - 12" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bt-green)" />
          <text x="450" y="86" font-size="13" class="lab-text">深度 h = {{ depthTopic }} m</text>
          <text x="450" y="118" font-size="13" class="lab-green">p = ρgh = {{ round(topicLiquidP, 0) }} Pa</text>
          <text x="450" y="150" font-size="13" class="lab-amber">F浮 = ρ水gV排 = {{ round(topicBuoyF, 1) }} N</text>
          <text x="450" y="180" font-size="12" class="lab-muted">V排 = 1000 cm³ 完全浸没</text>
          <text x="320" y="222" text-anchor="middle" font-size="12" class="lab-text">液体压强随深度增大；浮力与深度无关（完全浸没后 V排 不变）</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>物重 G（N）<input v-model.number="buoyG" type="range" min="1" max="10" step="0.5" /></label>
          <label>V排（cm³）<input v-model.number="buoyV" type="range" min="50" max="900" step="25" /></label>
        </template>
        <template v-else-if="tab === 1">
          <label>V排（cm³）<input v-model.number="archV" type="range" min="50" max="500" step="25" /></label>
          <div class="picks">
            <button type="button" :class="{ on: archLiq === 'water' }" @click="archLiq = 'water'">水</button>
            <button type="button" :class="{ on: archLiq === 'salt' }" @click="archLiq = 'salt'">盐水</button>
            <button type="button" :class="{ on: archLiq === 'alcohol' }" @click="archLiq = 'alcohol'">酒精</button>
            <button type="button" :class="{ on: !archFull }" @click="archFull = !archFull">{{ archFull ? '装满' : '未装满' }}</button>
          </div>
        </template>
        <template v-else-if="tab === 2">
          <div class="picks">
            <button type="button" :class="{ on: app === 'ship' }" @click="app = 'ship'">轮船</button>
            <button type="button" :class="{ on: app === 'hydrometer' }" @click="app = 'hydrometer'">密度计</button>
          </div>
          <label v-if="app === 'ship'">货物质量（t）<input v-model.number="cargoT" type="range" min="0" max="5000" step="250" /></label>
          <label v-else>液体密度（g/cm³）<input v-model.number="hydroRho" type="range" min="0.8" max="1.2" step="0.02" /></label>
        </template>
        <label v-else>深度 h（m）<input v-model.number="depthTopic" type="range" min="0.1" max="1" step="0.05" /></label>
      </div>
    </template>

    <!-- 第十一章 功和机械能 -->
    <template v-else-if="topic === 'p8-work-energy-topic'">
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="做功">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="50" y1="170" x2="590" y2="170" class="lab-axis" stroke-width="3" />
          <rect x="200" y="118" width="100" height="50" rx="9" class="lab-blue-fill" opacity="0.85" />
          <text x="250" y="148" text-anchor="middle" font-size="12" fill="#0b1220">物块</text>
          <template v-if="workCase !== 'none'">
            <line x1="300" y1="142" :x2="300 + Math.min(120, workF * 1.2)" y2="142" class="lab-amber-stroke" stroke-width="4" marker-end="url(#p8bt-amber)" />
            <text :x="308 + Math.min(120, workF * 1.2)" y="132" font-size="12" class="lab-amber">{{ workCase === 'same' ? `F = ${workF} N` : 'F 竖直向上' }}</text>
          </template>
          <line x1="80" y1="198" x2="540" y2="198" class="lab-green-stroke" stroke-dasharray="5 4" marker-end="url(#p8bt-green)" />
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">W = Fs（同向做功；垂直或有距离无力不做功）</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="功率与牵引力">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="40" y1="176" x2="600" y2="176" class="lab-axis" stroke-width="4" />
          <g :transform="`translate(${160 + 60 * Math.sin(progress * 6.28)} 0)`">
            <rect x="0" y="124" width="110" height="36" rx="12" class="lab-blue-fill" />
            <path d="M24,124 L40,100 L82,100 L96,124 Z" class="lab-blue-fill" opacity="0.82" />
            <circle cx="26" cy="160" r="11" class="lab-panel-fill" stroke-width="3" />
            <circle cx="86" cy="160" r="11" class="lab-panel-fill" stroke-width="3" />
            <line x1="110" y1="142" x2="154" y2="142" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bt-amber)" />
            <text x="160" y="146" font-size="11" class="lab-amber">F = {{ round(tractionF, 0) }} N</text>
          </g>
          <text x="320" y="54" text-anchor="middle" font-size="13" class="lab-text">P = {{ carP }} kW，v = {{ carV }} m/s</text>
          <text x="320" y="84" text-anchor="middle" font-size="13" class="lab-green">P = Fv → F = P/v = {{ round(tractionF, 0) }} N</text>
          <text x="320" y="216" text-anchor="middle" font-size="12" class="lab-muted">功率一定时，速度越大牵引力越小</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="动能和势能">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="60" y1="190" x2="280" y2="190" class="lab-axis" stroke-width="3" />
          <rect x="120" :y="190 - enH * 10 - 30" width="80" height="34" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="160" :y="190 - enH * 10 - 8" text-anchor="middle" font-size="11" fill="#0b1220">m = {{ enM }} kg</text>
          <line x1="160" :y1="190 - enH * 10" x2="160" y2="190" class="lab-muted" stroke-dasharray="4 4" />
          <text x="160" y="214" text-anchor="middle" font-size="11" class="lab-muted">h = {{ enH }} m</text>
          <text x="380" y="76" font-size="12" class="lab-amber">动能（m、v 越大越大）</text>
          <rect x="380" y="86" width="220" height="22" rx="8" class="lab-panel-fill" />
          <rect x="380" y="86" :width="keW" height="22" rx="8" class="lab-green-fill" />
          <text x="380" y="142" font-size="12" class="lab-blue">重力势能（m、h 越大越大）</text>
          <rect x="380" y="152" width="220" height="22" rx="8" class="lab-panel-fill" />
          <rect x="380" y="152" :width="peW" height="22" rx="8" class="lab-blue-fill" />
          <text x="320" y="222" text-anchor="middle" font-size="11" class="lab-muted">控制变量法 + 转换法探究动能、重力势能的影响因素</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="机械能转化">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <path d="M60,190 Q180,42 330,110 Q470,176 590,190" fill="none" class="lab-axis" stroke-width="6" />
          <circle :cx="100 + 420 * convU" :cy="190 - convHeight * 13" r="15" class="lab-amber-fill" />
          <text x="150" y="64" font-size="12" class="lab-green">最高点：重力势能最大</text>
          <text x="330" y="150" font-size="12" class="lab-amber">最低点：动能最大</text>
          <text x="470" y="64" font-size="12" class="lab-blue">{{ convFriction ? '有阻力：机械能减少' : '无阻力：机械能守恒' }}</text>
          <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-text">动能和势能相互转化；实际有摩擦时机械能转化为内能</text>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>力 F（N）<input v-model.number="workF" type="range" min="5" max="100" step="5" /></label>
          <label>距离 s（m）<input v-model.number="workS" type="range" min="1" max="10" step="0.5" /></label>
          <div class="picks">
            <button type="button" :class="{ on: workCase === 'same' }" @click="workCase = 'same'">同向做功</button>
            <button type="button" :class="{ on: workCase === 'perp' }" @click="workCase = 'perp'">力与距离垂直</button>
            <button type="button" :class="{ on: workCase === 'none' }" @click="workCase = 'none'">有力无距离</button>
          </div>
        </template>
        <template v-else-if="tab === 1">
          <label>功率 P（kW）<input v-model.number="carP" type="range" min="10" max="100" step="5" /></label>
          <label>速度 v（m/s）<input v-model.number="carV" type="range" min="5" max="40" step="1" /></label>
        </template>
        <template v-else-if="tab === 2">
          <label>质量 m（kg）<input v-model.number="enM" type="range" min="0.5" max="5" step="0.5" /></label>
          <label>速度 v（m/s）<input v-model.number="enV" type="range" min="0" max="10" step="0.5" /></label>
          <label>高度 h（m）<input v-model.number="enH" type="range" min="0" max="10" step="0.5" /></label>
        </template>
        <template v-else>
          <label>起始高度（m）<input v-model.number="convH" type="range" min="2" max="10" step="0.5" /></label>
          <div class="picks">
            <button type="button" :class="{ on: !convFriction }" @click="convFriction = false">不计阻力</button>
            <button type="button" :class="{ on: convFriction }" @click="convFriction = true">有阻力</button>
          </div>
        </template>
      </div>
    </template>

    <!-- 第十二章 简单机械 -->
    <template v-else>
      <div v-if="tab === 0" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="杠杆平衡">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <g :transform="`rotate(${levTilt} 320 108)`">
            <rect x="110" y="102" width="420" height="12" rx="6" class="lab-panel-fill" stroke-width="3" />
            <line x1="190" y1="102" x2="190" y2="48" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bt-amber)" />
            <text x="160" y="42" font-size="12" class="lab-amber">F₁ = {{ levF1 }} N</text>
            <line x1="450" y1="102" x2="450" y2="48" class="lab-blue-stroke" stroke-width="3" marker-end="url(#p8bt-blue)" />
            <text x="458" y="42" font-size="12" class="lab-blue">F₂ = {{ levF2 }} N</text>
            <text x="255" y="138" text-anchor="middle" font-size="11" class="lab-green">l₁ = {{ levL1 }} m</text>
            <text x="385" y="138" text-anchor="middle" font-size="11" class="lab-red">l₂ = {{ levL2 }} m</text>
          </g>
          <polygon points="320,168 300,200 340,200" class="lab-amber-fill" />
          <text x="320" y="34" text-anchor="middle" font-size="13" :class="levBalanced ? 'lab-green' : 'lab-amber'">{{ levBalanced ? 'F₁l₁ = F₂l₂，杠杆平衡' : 'F₁l₁ ≠ F₂l₂，杠杆转动' }}</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" class="lab-muted">若使杠杆平衡，F₁ 应为 {{ round(levNeedF1, 2) }} N（F₂ = {{ levF2 }} N 不变）</text>
        </svg>
      </div>
      <div v-else-if="tab === 1" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="滑轮组">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="140" y1="28" x2="460" y2="28" class="lab-axis" stroke-width="4" />
          <circle cx="230" cy="64" r="22" fill="none" class="lab-blue-stroke" stroke-width="5" />
          <circle cx="330" cy="108" r="26" fill="none" class="lab-amber-stroke" stroke-width="5" />
          <line x1="230" y1="42" x2="230" y2="28" class="lab-axis" stroke-width="3" />
          <line x1="204" y1="64" x2="204" y2="160" class="lab-amber-stroke" stroke-width="2" />
          <line x1="304" y1="108" x2="304" y2="154" class="lab-green-stroke" stroke-width="2" marker-end="url(#p8bt-green)" />
          <rect x="270" y="154" width="86" height="40" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="313" y="179" text-anchor="middle" font-size="11" fill="#0b1220">G = {{ pulG }} N</text>
          <text x="480" y="90" font-size="13" class="lab-text">n = {{ pulN }}：F = (G+G动)/n</text>
          <text x="480" y="122" font-size="14" class="lab-green">F = {{ round(pulF, 2) }} N</text>
          <text x="480" y="154" font-size="12" class="lab-muted">s = nh；n 为与动滑轮相连的绳子段数</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" class="lab-muted">绕线“奇动偶定”；不计绳重和摩擦</text>
        </svg>
      </div>
      <div v-else-if="tab === 2" class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="滑轮组机械效率">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <line x1="100" y1="26" x2="420" y2="26" class="lab-axis" stroke-width="4" />
          <circle cx="200" cy="62" r="22" fill="none" class="lab-blue-stroke" stroke-width="5" />
          <circle cx="300" cy="100" r="26" fill="none" class="lab-amber-stroke" stroke-width="5" />
          <line x1="200" y1="40" x2="200" y2="26" class="lab-axis" stroke-width="3" />
          <line x1="226" y1="62" x2="226" y2="178" class="lab-amber-stroke" stroke-width="2" />
          <line x1="274" y1="100" x2="274" y2="118" class="lab-green-stroke" stroke-width="3" marker-end="url(#p8bt-green)" />
          <rect x="256" y="118" width="88" height="40" rx="8" class="lab-blue-fill" opacity="0.85" />
          <text x="300" y="143" text-anchor="middle" font-size="11" fill="#0b1220">G = {{ effG }} N</text>
          <text x="450" y="80" font-size="13" class="lab-text">W有 = {{ round(effUseful, 1) }} J</text>
          <text x="450" y="110" font-size="13" class="lab-amber">W总 = {{ round(effTotal, 1) }} J</text>
          <text x="450" y="146" font-size="17" class="lab-green">η = {{ round(effPct, 1) }}%</text>
          <text x="320" y="220" text-anchor="middle" font-size="11" class="lab-muted">η = W有/W总 = G/(G+G动)（不计绳重和摩擦）</text>
        </svg>
      </div>
      <div v-else class="lab-stage">
        <svg viewBox="0 0 640 230" role="img" aria-label="斜面与水平滑轮组效率">
          <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
          <template v-if="smKind === 'incline'">
            <path d="M90,186 L540,186 L540,72 Z" fill="none" class="lab-axis" stroke-width="3" />
            <rect x="330" y="126" width="86" height="38" rx="8" class="lab-blue-fill" opacity="0.85" transform="rotate(-21 330 126)" />
            <text x="440" y="64" font-size="12" class="lab-text">W有 = Gh = {{ round(smInclineUseful, 1) }} J</text>
            <text x="440" y="92" font-size="12" class="lab-amber">W总 = FL = {{ round(smInclineTotal, 1) }} J</text>
            <text x="440" y="122" font-size="15" :class="smInclineTotal < smInclineUseful ? 'lab-red' : 'lab-green'">η = {{ round(smInclinePct, 1) }}%</text>
            <text x="320" y="222" text-anchor="middle" font-size="12" class="lab-muted">斜面：η = Gh/(FL)，W额 = fL</text>
          </template>
          <template v-else>
            <line x1="80" y1="168" x2="560" y2="168" class="lab-axis" stroke-width="4" />
            <rect x="180" y="126" width="110" height="42" rx="8" class="lab-blue-fill" opacity="0.85" />
            <text x="235" y="152" text-anchor="middle" font-size="11" fill="#0b1220">f = {{ smFric }} N</text>
            <line x1="290" y1="146" x2="400" y2="146" class="lab-amber-stroke" stroke-width="3" marker-end="url(#p8bt-amber)" />
            <rect x="410" y="126" width="70" height="36" rx="8" class="lab-panel-fill" stroke-width="2" />
            <text x="445" y="148" text-anchor="middle" font-size="11" class="lab-amber">F = {{ smPull }} N</text>
            <text x="485" y="78" font-size="12" class="lab-text">W有 = fs物 = {{ round(smHorUseful, 1) }} J</text>
            <text x="485" y="106" font-size="12" class="lab-amber">W总 = Fs绳 = {{ round(smHorTotal, 1) }} J</text>
            <text x="485" y="136" font-size="15" class="lab-green">η = {{ round(smHorPct, 1) }}%</text>
            <text x="320" y="220" text-anchor="middle" font-size="12" class="lab-muted">水平滑轮组 n = 2：s绳 = 2s物，η = fs物/(Fs绳)</text>
          </template>
        </svg>
      </div>
      <div class="sliders">
        <template v-if="tab === 0">
          <label>动力 F₁（N）<input v-model.number="levF1" type="range" min="2" max="20" step="0.5" /></label>
          <label>动力臂 l₁（m）<input v-model.number="levL1" type="range" min="0.1" max="1" step="0.05" /></label>
          <label>阻力臂 l₂（m）<input v-model.number="levL2" type="range" min="0.1" max="1" step="0.05" /></label>
        </template>
        <template v-else-if="tab === 1">
          <label>物重 G（N）<input v-model.number="pulG" type="range" min="2" max="20" step="1" /></label>
          <label>动滑轮重 G动（N）<input v-model.number="pulGm" type="range" min="0" max="5" step="0.5" /></label>
          <div class="picks">
            <button type="button" :class="{ on: pulN === 2 }" @click="pulN = 2">n = 2</button>
            <button type="button" :class="{ on: pulN === 3 }" @click="pulN = 3">n = 3</button>
          </div>
        </template>
        <template v-else-if="tab === 2">
          <label>物重 G（N）<input v-model.number="effG" type="range" min="2" max="20" step="1" /></label>
          <label>动滑轮重 G动（N）<input v-model.number="effGm" type="range" min="0.5" max="5" step="0.5" /></label>
          <label>提升高度 h（m）<input v-model.number="effH" type="range" min="0.5" max="2" step="0.5" /></label>
        </template>
        <template v-else>
          <div class="picks">
            <button type="button" :class="{ on: smKind === 'incline' }" @click="smKind = 'incline'">斜面</button>
            <button type="button" :class="{ on: smKind === 'horizontal' }" @click="smKind = 'horizontal'">水平滑轮组</button>
          </div>
          <template v-if="smKind === 'incline'">
            <label>物重 G（N）<input v-model.number="smG" type="range" min="2" max="20" step="1" /></label>
            <label>斜面高 h（m）<input v-model.number="smH" type="range" min="0.2" max="1" step="0.1" /></label>
            <label>拉力 F（N）<input v-model.number="smF" type="range" min="1" max="20" step="0.5" /></label>
            <label>斜面长 L（m）<input v-model.number="smL" type="range" min="0.5" max="2" step="0.1" /></label>
          </template>
          <template v-else>
            <label>摩擦力 f（N）<input v-model.number="smFric" type="range" min="2" max="20" step="1" /></label>
            <label>拉力 F（N）<input v-model.number="smPull" type="range" min="1" max="20" step="0.5" /></label>
            <label>物体移动距离 s物（m）<input v-model.number="smDist" type="range" min="0.5" max="3" step="0.5" /></label>
          </template>
        </template>
      </div>
    </template>

    <div class="readout"><span>{{ readout }}</span></div>
    <div class="topic-hint">当前步骤：{{ step + 1 }}　{{ playing ? `演示进度 ${Math.round(progress * 100)}%` : '可拖动滑块探索不同情况' }}</div>
  </div>
</template>
