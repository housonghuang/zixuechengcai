<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CoachVisual } from './coachKit'

const props = defineProps<{
  visual: CoachVisual
  step: number
  playing: boolean
}>()

const localParam = ref<number | undefined>(props.visual.param)
watch(
  () => props.visual,
  (v) => {
    localParam.value = v.param
  }
)
const showSlider = computed(() => props.visual.param !== undefined)
const p = computed(() => localParam.value ?? props.visual.param ?? 0)
const kind = computed(() => props.visual.kind)
const mode = computed(() => props.visual.mode)
const step = computed(() => props.step)

const fieldLines = computed(() => {
  const n = 4
  const out: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let i = 1; i <= n; i++) {
    const y = 120 + (i - (n + 1) / 2) * 22
    out.push({ x1: 240, y1: y, x2: 400, y2: y })
  }
  return out
})
</script>

<template>
  <div class="p4-figure">
    <div class="p4-figure-label">
      <span>{{ visual.paramLabel || '动态示意图' }}</span>
      <span v-if="visual.param !== undefined" class="p4-figure-p">
        {{ visual.paramLabel }} = {{ p }}{{ visual.unit || '' }}
      </span>
    </div>
    <div class="p4-diagram-body" :class="{ playing }" :data-step="step">
      <svg viewBox="0 0 640 240" role="img">
        <defs>
          <marker id="p4a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p4-fill-blue" />
          </marker>
          <marker id="p4a-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p4-fill-green" />
          </marker>
          <marker id="p4a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p4-fill-red" />
          </marker>
          <marker id="p4a-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p4-fill-amber" />
          </marker>
        </defs>
        <rect class="p4-bg" x="0" y="0" width="640" height="240" rx="12" />

        <!-- ============ 电磁学（选必二） ============ -->
        <g v-if="kind === 'em' && mode === 'ampere'">
          <line x1="80" y1="90" x2="560" y2="90" class="p4-axis" stroke-width="2" />
          <text x="76" y="70" class="p4-blue" font-size="13">B（垂直纸面向里）</text>
          <line x1="160" y1="150" x2="480" y2="150" class="p4-green-s" stroke-width="4" />
          <text x="200" y="174" class="p4-green" font-size="13">电流 I</text>
          <line x1="320" y1="142" x2="320" y2="56" class="p4-red-s p4-arrow" stroke-width="3" marker-end="url(#p4a-red)" />
          <text x="332" y="72" class="p4-red" font-size="13">F = BIL</text>
          <text x="90" y="216" class="p4-muted" font-size="12">左手定则：磁感线穿入手心，四指指电流，拇指指安培力</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'lorentz'">
          <circle cx="320" cy="120" r="16" class="p4-ball" />
          <line x1="336" y1="120" x2="450" y2="120" class="p4-blue-s p4-arrow" stroke-width="3" marker-end="url(#p4a-blue)" />
          <text x="390" y="106" class="p4-blue" font-size="13">v</text>
          <line x1="320" y1="104" x2="320" y2="42" class="p4-red-s p4-arrow" stroke-width="3" marker-end="url(#p4a-red)" />
          <text x="330" y="54" class="p4-red" font-size="13">F = qvB</text>
          <text x="90" y="212" class="p4-muted" font-size="12">左手定则：v 与 B 垂直时 f = qvB，方向由左手定则判定（负电荷相反）</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'circle-magnetic'">
          <circle cx="320" cy="120" r="72" fill="none" class="p4-blue-s p4-dash" stroke-width="2" />
          <circle cx="392" cy="120" r="12" class="p4-ball" />
          <line x1="392" y1="108" x2="392" y2="46" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <line x1="392" y1="120" x2="320" y2="120" class="p4-green-s p4-dash" />
          <text x="334" y="110" class="p4-green" font-size="12">r = mv/(qB)</text>
          <text x="400" y="72" class="p4-red" font-size="12">F 指向圆心</text>
          <text x="90" y="216" class="p4-muted" font-size="12">洛伦兹力提供向心力：qvB = mv²/r，T = 2πm/(qB) 与速度无关</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'mass-spec'">
          <circle cx="150" cy="120" r="14" class="p4-ball" />
          <line x1="166" y1="120" x2="270" y2="120" class="p4-blue-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-blue)" />
          <rect x="270" y="96" width="40" height="48" class="p4-fill-panel" />
          <line x1="310" y1="120" x2="470" y2="120" class="p4-red-s" stroke-width="2" />
          <line x1="470" y1="40" x2="470" y2="210" class="p4-axis" stroke-width="2" />
          <path d="M310,120 A80,80 0 0 1 470,60" fill="none" class="p4-green-s" stroke-width="2.5" />
          <path d="M310,120 A120,120 0 0 1 470,82" fill="none" class="p4-amber-s" stroke-width="2.5" />
          <text x="420" y="66" class="p4-green" font-size="12">质量小</text>
          <text x="420" y="92" class="p4-amber" font-size="12">质量大</text>
          <text x="330" y="216" class="p4-muted" font-size="12">r = mv/(qB)，q、v、B 相同则 r 越大质量越大</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'cyclotron'">
          <path d="M180,70 A60,60 0 0 1 180,170" fill="none" class="p4-blue-s p4-dash" stroke-width="2" />
          <path d="M300,70 A60,60 0 0 1 300,170" fill="none" class="p4-amber-s p4-dash" stroke-width="2" />
          <rect x="200" y="40" width="80" height="160" class="p4-fill-panel" opacity="0.5" />
          <path d="M180,120 C210,60 270,60 300,120 C270,180 210,180 180,120" fill="none" class="p4-red-s" stroke-width="2.5" />
          <line x1="90" y1="120" x2="160" y2="120" class="p4-green-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-green)" />
          <text x="250" y="36" class="p4-blue" font-size="12">D 形盒（交变电压）</text>
          <text x="340" y="90" class="p4-muted" font-size="12">加速条件：f交变 = f回旋 = qB/(2πm)</text>
          <text x="340" y="116" class="p4-muted" font-size="12">最大动能 E_km = q²B²R²/(2m)</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'lentz'">
          <rect x="200" y="70" width="160" height="100" fill="none" class="p4-green-s" stroke-width="3" />
          <circle cx="200" cy="80" r="18" class="p4-fill-panel" />
          <text x="230" y="60" class="p4-green" font-size="13">感应电流</text>
          <rect x="380" y="70" width="90" height="100" class="p4-fill-blue" opacity="0.7" />
          <path d="M400,60 L400,180" class="p4-blue-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-blue)" />
          <text x="356" y="46" class="p4-blue" font-size="12">磁体靠近</text>
          <text x="120" y="150" class="p4-red" font-size="12">感应磁场阻碍磁通增加</text>
          <text x="90" y="216" class="p4-muted" font-size="12">楞次定律：感应电流的磁场总要阻碍引起感应电流的磁通量的变化</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'faraday'">
          <line x1="100" y1="80" x2="540" y2="80" class="p4-axis" stroke-width="2" />
          <line x1="100" y1="160" x2="540" y2="160" class="p4-axis" stroke-width="2" />
          <line x1="220" y1="90" x2="220" y2="150" class="p4-green-s" stroke-width="4" />
          <line x1="420" y1="90" x2="420" y2="150" class="p4-green-s" stroke-width="4" />
          <text x="300" y="218" class="p4-muted" font-size="12">E = nΔΦ/Δt；导体棒切割：E = BLv（B、L、v 两两垂直）</text>
          <text x="110" y="60" class="p4-blue" font-size="12">面积 S 变化</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'self-induction'">
          <path d="M120,150 L180,150 L200,120 L230,180 L260,120 L290,180 L310,150 L380,150" fill="none" class="p4-blue-s" stroke-width="3" />
          <circle cx="400" cy="150" r="14" class="p4-ball" />
          <line x1="380" y1="150" x2="460" y2="96" class="p4-green-s" stroke-width="3" />
          <text x="190" y="206" class="p4-muted" font-size="12">线圈 L</text>
          <text x="420" y="80" class="p4-amber" font-size="12">灯泡 A</text>
          <text x="90" y="46" class="p4-muted" font-size="12">通电自感：与线圈串联的灯泡逐渐变亮；断电自感：灯泡闪亮后熄灭</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'eddy'">
          <rect x="160" y="100" width="240" height="60" rx="6" class="p4-fill-panel" />
          <path d="M220,80 A34,34 0 1 1 180,100" fill="none" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <path d="M280,80 A34,34 0 1 1 240,100" fill="none" class="p4-blue-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-blue)" />
          <rect x="430" y="70" width="70" height="100" class="p4-fill-blue" opacity="0.6" />
          <line x1="430" y1="120" x2="340" y2="120" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <text x="180" y="216" class="p4-muted" font-size="12">变化的磁场在导体中产生涡流；电磁阻尼阻碍相对运动，电磁驱动带动导体运动</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'ac-gen'">
          <rect x="160" y="70" width="200" height="100" fill="none" class="p4-blue-s" stroke-width="2" />
          <line x1="230" y1="70" x2="230" y2="170" class="p4-axis" stroke-width="2" />
          <line x1="290" y1="70" x2="290" y2="170" class="p4-axis" stroke-width="4" />
          <text x="216" y="196" class="p4-muted" font-size="12">线圈在匀强磁场中转动</text>
          <text x="400" y="90" class="p4-green" font-size="12">e = E_m sin(ωt)</text>
          <text x="400" y="116" class="p4-green" font-size="12">E_m = NBAω</text>
          <text x="400" y="142" class="p4-muted" font-size="12">中性面：Φ 最大，e = 0</text>
          <text x="400" y="168" class="p4-muted" font-size="12">线圈平面与 B 平行：e 最大</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'ac-graph'">
          <line x1="70" y1="120" x2="580" y2="120" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="210" x2="90" y2="32" class="p4-axis" stroke-width="2" />
          <path d="M90,120 C140,30 190,30 240,120 C290,210 340,210 390,120 C440,30 490,30 540,120" fill="none" class="p4-blue-s" stroke-width="3" />
          <line x1="240" y1="50" x2="240" y2="120" class="p4-red-s p4-dash" />
          <text x="250" y="46" class="p4-red" font-size="12">峰值 E_m</text>
          <text x="200" y="230" class="p4-muted" font-size="12">有效值 E = E_m/√2，U = U_m/√2，I = I_m/√2（正弦式）</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'transformer'">
          <rect x="250" y="60" width="140" height="120" class="p4-fill-panel" />
          <path d="M180,90 L180,220 M200,90 L200,220" class="p4-blue-s" stroke-width="3" />
          <path d="M400,20 L400,160 M420,20 L420,160" class="p4-red-s" stroke-width="3" />
          <text x="130" y="80" class="p4-blue" font-size="12">原线圈 n₁</text>
          <text x="440" y="40" class="p4-red" font-size="12">副线圈 n₂</text>
          <text x="190" y="230" class="p4-muted" font-size="12">U₁/U₂ = n₁/n₂，I₁/I₂ = n₂/n₁，P 入 = P 出</text>
          <text x="290" y="132" class="p4-text" font-size="12">铁芯</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'transmission'">
          <rect x="90" y="90" width="90" height="60" class="p4-fill-blue" />
          <text x="106" y="126" class="p4-text" font-size="12">发电机</text>
          <line x1="180" y1="120" x2="420" y2="120" class="p4-green-s" stroke-width="3" />
          <rect x="250" y="70" width="80" height="100" class="p4-fill-panel" />
          <text x="268" y="120" class="p4-text" font-size="12">升压</text>
          <rect x="420" y="90" width="90" height="60" class="p4-fill-blue" />
          <text x="436" y="126" class="p4-text" font-size="12">用户</text>
          <line x1="270" y1="150" x2="330" y2="150" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <text x="210" y="200" class="p4-muted" font-size="12">P损 = I²R线，减小输电电流可减少损耗：高压输电</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'em-oscillation'">
          <path d="M160,120 L210,120 L230,80 L260,160 L290,80 L320,160 L340,120 L400,120" fill="none" class="p4-blue-s" stroke-width="3" />
          <line x1="400" y1="90" x2="400" y2="150" class="p4-green-s" stroke-width="4" />
          <line x1="480" y1="90" x2="480" y2="150" class="p4-green-s" stroke-width="4" />
          <text x="235" y="200" class="p4-muted" font-size="12">L 与 C 组成 LC 振荡电路</text>
          <text x="410" y="60" class="p4-green" font-size="12">T = 2π√(LC)</text>
          <text x="410" y="86" class="p4-muted" font-size="12">电场能 ↔ 磁场能相互转化</text>
          <text x="90" y="42" class="p4-muted" font-size="12">电容器放电完毕时 I 最大，电场能为零</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'em-wave'">
          <line x1="80" y1="120" x2="570" y2="120" class="p4-axis" stroke-width="2" />
          <path d="M80,120 C120,40 160,40 200,120 C240,200 280,200 320,120 C360,40 400,40 440,120 C480,200 520,200 560,120" fill="none" class="p4-blue-s" stroke-width="2.5" />
          <path d="M80,120 C120,160 160,160 200,120 C240,80 280,80 320,120 C360,160 400,160 440,120 C480,80 520,80 560,120" fill="none" class="p4-red-s" stroke-width="2.5" />
          <text x="90" y="46" class="p4-blue" font-size="12">E</text>
          <text x="90" y="206" class="p4-red" font-size="12">B</text>
          <text x="300" y="230" class="p4-muted" font-size="12">E、B、传播方向两两垂直；c = λf = 3×10⁸ m/s</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'radio'">
          <rect x="100" y="100" width="110" height="60" class="p4-fill-panel" />
          <text x="118" y="136" class="p4-text" font-size="12">发射端</text>
          <rect x="430" y="100" width="110" height="60" class="p4-fill-panel" />
          <text x="448" y="136" class="p4-text" font-size="12">接收端</text>
          <path d="M210,130 Q260,50 320,130 Q380,210 430,130" fill="none" class="p4-blue-s" stroke-width="2.5" />
          <text x="200" y="200" class="p4-muted" font-size="12">发射：调制（调幅/调频）；接收：调谐（电谐振）→ 检波</text>
          <text x="260" y="48" class="p4-amber" font-size="12">无线电波</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'em-spectrum'">
          <line x1="60" y1="130" x2="580" y2="130" class="p4-axis" stroke-width="3" />
          <rect x="70" y="106" width="80" height="48" class="p4-fill-red" opacity="0.75" />
          <rect x="150" y="106" width="80" height="48" class="p4-fill-blue" opacity="0.65" />
          <rect x="230" y="106" width="80" height="48" class="p4-fill-green" opacity="0.6" />
          <rect x="310" y="106" width="90" height="48" class="p4-fill-panel" />
          <rect x="400" y="106" width="80" height="48" class="p4-fill-amber" opacity="0.6" />
          <rect x="480" y="106" width="90" height="48" class="p4-fill-panel" />
          <text x="80" y="96" class="p4-red" font-size="11">无线电波</text>
          <text x="160" y="96" class="p4-blue" font-size="11">红外线</text>
          <text x="236" y="96" class="p4-green" font-size="11">可见光</text>
          <text x="330" y="96" class="p4-muted" font-size="11">紫外线</text>
          <text x="410" y="96" class="p4-amber" font-size="11">X 射线</text>
          <text x="495" y="96" class="p4-muted" font-size="11">γ 射线</text>
          <text x="100" y="200" class="p4-muted" font-size="12">按波长由长到短（频率由低到高）排列的电磁波谱</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'sensor'">
          <rect x="110" y="90" width="120" height="70" class="p4-fill-panel" />
          <text x="128" y="130" class="p4-text" font-size="12">敏感元件</text>
          <line x1="230" y1="120" x2="330" y2="120" class="p4-blue-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-blue)" />
          <rect x="330" y="90" width="100" height="70" class="p4-fill-blue" />
          <text x="348" y="130" class="p4-text" font-size="12">转换电路</text>
          <line x1="430" y1="120" x2="530" y2="120" class="p4-green-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-green)" />
          <text x="540" y="124" class="p4-green" font-size="12">输出</text>
          <text x="100" y="202" class="p4-muted" font-size="12">传感器：把非电学量（温度、光强、压力等）转换为电学量</text>
        </g>

        <g v-else-if="kind === 'em' && mode === 'sensor-auto'">
          <rect x="90" y="70" width="120" height="80" class="p4-fill-panel" />
          <text x="108" y="114" class="p4-text" font-size="12">热敏电阻</text>
          <line x1="210" y1="110" x2="310" y2="110" class="p4-green-s" stroke-width="2.5" />
          <rect x="310" y="80" width="90" height="60" class="p4-fill-blue" />
          <text x="326" y="114" class="p4-text" font-size="12">继电器</text>
          <line x1="400" y1="110" x2="500" y2="110" class="p4-green-s" stroke-width="2.5" />
          <circle cx="520" cy="110" r="18" class="p4-ball" />
          <text x="540" y="114" class="p4-amber" font-size="12">报警灯</text>
          <text x="90" y="200" class="p4-muted" font-size="12">温度升高 → 热敏电阻减小 → 电流增大 → 继电器吸合 → 报警</text>
        </g>

        <!-- ============ 热学与原子物理（选必三） ============ -->
        <g v-else-if="kind === 'thermal' && mode === 'molecular'">
          <circle cx="280" cy="120" r="18" class="p4-ball" />
          <circle cx="380" cy="120" r="18" class="p4-amber" />
          <line x1="280" y1="120" x2="380" y2="120" class="p4-green-s p4-dash" />
          <line x1="298" y1="120" x2="362" y2="120" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <text x="320" y="86" class="p4-red" font-size="12">F引</text>
          <text x="300" y="186" class="p4-muted" font-size="12">r = r₀ 时分子力为零，分子势能最小</text>
          <text x="90" y="44" class="p4-muted" font-size="12">分子间同时存在引力和斥力，r &lt; r₀ 表现为斥力，r &gt; r₀ 表现为引力</text>
          <text x="430" y="100" class="p4-blue" font-size="12">r₀ ≈ 10⁻¹⁰ m</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'oil-film'">
          <ellipse cx="320" cy="140" rx="230" ry="60" class="p4-fill-blue" opacity="0.35" />
          <circle cx="320" cy="140" r="36" class="p4-fill-amber" opacity="0.65" />
          <text x="284" y="146" class="p4-text" font-size="12">油酸膜</text>
          <text x="90" y="216" class="p4-muted" font-size="12">油膜法：d = V/S（V 为纯油酸体积，S 为油膜面积）</text>
          <text x="420" y="70" class="p4-muted" font-size="12">数格子：不足半格舍去，多于半格算一格</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'velocity-dist'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <path d="M90,180 C150,160 180,70 230,70 C300,70 330,170 550,186" fill="none" class="p4-blue-s" stroke-width="2.5" />
          <path d="M90,184 C170,175 210,120 270,120 C340,120 370,172 550,186" fill="none" class="p4-amber-s" stroke-width="2.5" />
          <text x="450" y="60" class="p4-blue" font-size="12">温度低</text>
          <text x="450" y="86" class="p4-amber" font-size="12">温度高</text>
          <text x="90" y="216" class="p4-muted" font-size="12">温度升高：峰值向速率大方向移动，曲线下面积不变</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'internal-energy'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <path d="M110,180 Q170,100 300,120 Q430,140 540,186" fill="none" class="p4-green-s" stroke-width="2.5" />
          <line x1="300" y1="120" x2="300" y2="190" class="p4-amber-s p4-dash" />
          <text x="270" y="86" class="p4-green" font-size="12">E_p 最小（r₀ 处）</text>
          <text x="90" y="216" class="p4-muted" font-size="12">分子势能随分子间距变化；内能 = 所有分子动能与势能之和</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'thermometer'">
          <rect x="140" y="60" width="30" height="150" rx="15" class="p4-fill-panel" />
          <rect x="146" y="130" width="18" height="74" rx="9" class="p4-fill-red" />
          <line x1="170" y1="80" x2="210" y2="80" class="p4-axis" />
          <text x="220" y="84" class="p4-muted" font-size="12">100 ℃（沸点）</text>
          <line x1="170" y1="120" x2="210" y2="120" class="p4-axis" />
          <text x="220" y="124" class="p4-muted" font-size="12">37 ℃（体温）</text>
          <line x1="170" y1="190" x2="210" y2="190" class="p4-axis" />
          <text x="220" y="194" class="p4-muted" font-size="12">0 ℃（冰点）</text>
          <text x="360" y="90" class="p4-blue" font-size="12">T = t + 273.15 K</text>
          <text x="360" y="120" class="p4-muted" font-size="12">热力学温度与摄氏温度</text>
          <text x="360" y="150" class="p4-muted" font-size="12">温度是分子平均动能的标志</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'isothermal'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <text x="580" y="196" class="p4-muted" font-size="12">V</text>
          <text x="66" y="36" class="p4-muted" font-size="12">p</text>
          <path d="M150,70 C210,130 270,160 520,176" fill="none" class="p4-blue-s" stroke-width="3" />
          <text x="230" y="74" class="p4-blue" font-size="12">pV = 常量（等温）</text>
          <text x="250" y="220" class="p4-muted" font-size="12">温度不变时，压强与体积成反比（玻意耳定律）</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'gas-laws'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <line x1="100" y1="180" x2="500" y2="56" class="p4-blue-s" stroke-width="3" />
          <text x="300" y="80" class="p4-blue" font-size="12">V/T = 常量（等压）</text>
          <text x="280" y="220" class="p4-muted" font-size="12">pV/T = 常量（理想气体状态方程）</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'solid'">
          <polygon points="140,80 200,60 260,90 250,150 180,170 130,130" class="p4-fill-blue" opacity="0.6" />
          <circle cx="400" cy="110" r="12" class="p4-ball" />
          <circle cx="440" cy="90" r="12" class="p4-ball" />
          <circle cx="450" cy="140" r="12" class="p4-ball" />
          <circle cx="410" cy="160" r="12" class="p4-ball" />
          <text x="150" y="210" class="p4-blue" font-size="12">晶体：有规则外形、熔点固定</text>
          <text x="380" y="210" class="p4-amber" font-size="12">非晶体：无固定熔点</text>
          <text x="200" y="40" class="p4-muted" font-size="12">各向异性（单晶体） / 各向同性（多晶体、非晶体）</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'liquid'">
          <path d="M140,160 Q320,120 500,160 L500,196 L140,196 Z" class="p4-fill-blue" opacity="0.45" />
          <circle cx="230" cy="150" r="8" class="p4-dot" />
          <circle cx="330" cy="146" r="8" class="p4-dot" />
          <circle cx="430" cy="150" r="8" class="p4-dot" />
          <line x1="230" y1="138" x2="230" y2="112" class="p4-red-s p4-arrow" stroke-width="2" marker-end="url(#p4a-red)" />
          <line x1="330" y1="134" x2="330" y2="108" class="p4-red-s p4-arrow" stroke-width="2" marker-end="url(#p4a-red)" />
          <text x="250" y="96" class="p4-red" font-size="12">表面张力使液面收缩</text>
          <text x="120" y="224" class="p4-muted" font-size="12">浸润：附着层分子斥力占优；不浸润：引力占优</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'work-heat'">
          <rect x="180" y="80" width="180" height="90" class="p4-fill-panel" />
          <text x="236" y="130" class="p4-text" font-size="12">系统</text>
          <line x1="100" y1="110" x2="170" y2="110" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <text x="70" y="96" class="p4-red" font-size="12">Q</text>
          <line x1="380" y1="130" x2="460" y2="130" class="p4-blue-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-blue)" />
          <text x="466" y="134" class="p4-blue" font-size="12">W 对外做功</text>
          <text x="150" y="216" class="p4-muted" font-size="12">热力学第一定律：ΔU = Q + W（W 为外界对系统做的功）</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'second-law'">
          <rect x="150" y="80" width="120" height="90" class="p4-fill-red" opacity="0.6" />
          <text x="176" y="130" class="p4-text" font-size="12">高温热源</text>
          <rect x="360" y="80" width="120" height="90" class="p4-fill-blue" opacity="0.6" />
          <text x="386" y="130" class="p4-text" font-size="12">低温热源</text>
          <line x1="270" y1="110" x2="360" y2="110" class="p4-green-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-green)" />
          <text x="296" y="98" class="p4-green" font-size="12">η &lt; 100%</text>
          <text x="120" y="216" class="p4-muted" font-size="12">热力学第二定律：热量不能自发地从低温物体传到高温物体</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'energy-thermo'">
          <rect x="240" y="80" width="160" height="80" rx="10" class="p4-fill-panel" />
          <text x="286" y="126" class="p4-text" font-size="13">能量守恒</text>
          <line x1="120" y1="120" x2="230" y2="120" class="p4-blue-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-blue)" />
          <line x1="410" y1="120" x2="520" y2="120" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <text x="120" y="196" class="p4-muted" font-size="12">能量既不会凭空产生，也不会凭空消失，只会转化或转移，总量不变</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'blackbody'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <path d="M90,186 C140,160 180,120 240,70 C300,110 380,170 550,186" fill="none" class="p4-blue-s" stroke-width="2.5" />
          <path d="M90,186 C160,170 220,140 300,100 C380,130 450,172 550,186" fill="none" class="p4-amber-s" stroke-width="2.5" />
          <text x="420" y="70" class="p4-blue" font-size="12">高温</text>
          <text x="420" y="96" class="p4-amber" font-size="12">低温</text>
          <text x="100" y="216" class="p4-muted" font-size="12">黑体辐射强度随波长连续分布，温度升高峰值向短波方向移动</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'photoelectric'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <line x1="180" y1="190" x2="180" y2="70" class="p4-amber-s p4-dash" />
          <text x="140" y="60" class="p4-amber" font-size="12">ν₀ 截止频率</text>
          <line x1="90" y1="160" x2="500" y2="60" class="p4-blue-s" stroke-width="3" />
          <text x="300" y="116" class="p4-blue" font-size="12">E_k = hν − W₀</text>
          <text x="100" y="216" class="p4-muted" font-size="12">光电效应：E_k 随 ν 线性增大，与光强无关；存在截止频率</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'atomic-structure'">
          <circle cx="320" cy="120" r="90" class="p4-amber-s p4-dash" stroke-width="2" />
          <circle cx="320" cy="120" r="14" class="p4-ball" />
          <line x1="150" y1="50" x2="300" y2="112" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <text x="100" y="42" class="p4-red" font-size="12">α 粒子</text>
          <line x1="344" y1="128" x2="490" y2="180" class="p4-green-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-green)" />
          <text x="470" y="204" class="p4-green" font-size="12">极少数大角度偏转</text>
          <text x="90" y="224" class="p4-muted" font-size="12">α 粒子散射：原子核集中了几乎全部质量和正电荷，占极小体积</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'hydrogen-atom'">
          <line x1="160" y1="190" x2="520" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="200" y1="160" x2="480" y2="160" class="p4-green-s" stroke-width="3" />
          <line x1="200" y1="110" x2="480" y2="110" class="p4-blue-s" stroke-width="2" />
          <line x1="200" y1="70" x2="480" y2="70" class="p4-amber-s" stroke-width="2" />
          <text x="490" y="164" class="p4-green" font-size="12">n=1 (−13.6 eV)</text>
          <text x="490" y="114" class="p4-blue" font-size="12">n=2 (−3.4 eV)</text>
          <text x="490" y="74" class="p4-amber" font-size="12">n=3</text>
          <line x1="280" y1="110" x2="280" y2="160" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <text x="290" y="140" class="p4-red" font-size="12">hν = E_m − E_n</text>
          <text x="90" y="220" class="p4-muted" font-size="12">高能级向低能级跃迁辐射光子，能量等于两能级之差</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'matter-wave'">
          <circle cx="180" cy="120" r="12" class="p4-ball" />
          <line x1="196" y1="120" x2="300" y2="120" class="p4-blue-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-blue)" />
          <rect x="300" y="70" width="16" height="100" class="p4-fill-panel" />
          <line x1="316" y1="100" x2="316" y2="140" class="p4-axis" />
          <path d="M316,120 Q400,60 480,120" fill="none" class="p4-green-s" stroke-width="2" />
          <path d="M316,120 Q400,180 480,120" fill="none" class="p4-green-s" stroke-width="2" />
          <path d="M316,120 Q400,90 480,140" fill="none" class="p4-amber-s" stroke-width="2" />
          <text x="380" y="46" class="p4-muted" font-size="12">电子衍射图样</text>
          <text x="90" y="216" class="p4-muted" font-size="12">物质波：λ = h/p，实物粒子也具有波动性</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'nucleus'">
          <circle cx="280" cy="120" r="14" class="p4-red-s" style="fill: #7f1d1d" />
          <circle cx="310" cy="120" r="14" class="p4-fill-blue" />
          <circle cx="295" cy="140" r="14" class="p4-fill-blue" />
          <circle cx="340" cy="120" r="14" class="p4-fill-panel" />
          <text x="258" y="96" class="p4-red" font-size="12">质子（带正电）</text>
          <text x="360" y="100" class="p4-blue" font-size="12">中子（不带电）</text>
          <text x="90" y="206" class="p4-muted" font-size="12">原子核由质子与中子组成，质量数 A = 质子数 Z + 中子数 N</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'decay'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <path d="M100,70 C160,110 220,140 280,160 C360,176 450,184 550,186" fill="none" class="p4-blue-s" stroke-width="2.5" />
          <line x1="90" y1="130" x2="270" y2="130" class="p4-red-s p4-dash" />
          <line x1="270" y1="130" x2="270" y2="190" class="p4-red-s p4-dash" />
          <text x="150" y="120" class="p4-red" font-size="12">剩余一半</text>
          <text x="282" y="210" class="p4-red" font-size="12">半衰期 T</text>
          <text x="90" y="216" class="p4-muted" font-size="12">m余 = m₀(1/2)^(t/T)，半衰期由核内部自身因素决定</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'binding-energy'">
          <line x1="70" y1="190" x2="570" y2="190" class="p4-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p4-axis" stroke-width="2" />
          <path d="M110,180 C180,170 220,110 270,70 C330,90 420,130 540,170" fill="none" class="p4-blue-s" stroke-width="2.5" />
          <line x1="270" y1="70" x2="270" y2="190" class="p4-amber-s p4-dash" />
          <text x="276" y="62" class="p4-amber" font-size="12">中等质量核最稳定（铁附近）</text>
          <text x="90" y="216" class="p4-muted" font-size="12">比结合能越大，原子核越稳定</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'fission-fusion'">
          <circle cx="220" cy="120" r="34" class="p4-ball" />
          <circle cx="360" cy="96" r="16" class="p4-dot" />
          <circle cx="360" cy="150" r="16" class="p4-amber" />
          <line x1="254" y1="112" x2="340" y2="96" class="p4-red-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-red)" />
          <line x1="254" y1="130" x2="340" y2="148" class="p4-green-s p4-arrow" stroke-width="2.5" marker-end="url(#p4a-green)" />
          <text x="120" y="70" class="p4-muted" font-size="12">重核裂变 / 轻核聚变</text>
          <text x="430" y="100" class="p4-green" font-size="12">ΔE = Δmc²</text>
          <text x="430" y="132" class="p4-muted" font-size="12">质量亏损释放能量</text>
          <text x="90" y="216" class="p4-muted" font-size="12">核反应遵循电荷数与质量数守恒，释放核能</text>
        </g>

        <g v-else-if="kind === 'thermal' && mode === 'elementary'">
          <rect x="120" y="80" width="130" height="80" rx="10" class="p4-fill-blue" opacity="0.7" />
          <text x="150" y="126" class="p4-text" font-size="12">夸克</text>
          <rect x="300" y="80" width="130" height="80" rx="10" class="p4-fill-green" opacity="0.6" />
          <text x="330" y="126" class="p4-text" font-size="12">轻子</text>
          <rect x="480" y="80" width="100" height="80" rx="10" class="p4-fill-amber" opacity="0.6" />
          <text x="496" y="126" class="p4-text" font-size="12">玻色子</text>
          <text x="120" y="200" class="p4-muted" font-size="12">质子、中子等强子由夸克组成；基本粒子包括夸克、轻子和玻色子</text>
        </g>

        <g v-else>
          <text x="320" y="126" text-anchor="middle" class="p4-muted" font-size="13">示意图</text>
        </g>
      </svg>
    </div>

    <div v-if="showSlider" class="p4-sliders p4-figure-slider">
      <label>
        <span>{{ visual.paramLabel || '参数' }}</span>
        <input
          v-model.number="localParam"
          type="range"
          :min="visual.paramMin ?? 0"
          :max="visual.paramMax ?? 10"
          :step="visual.paramStep ?? 1"
        />
      </label>
    </div>
  </div>
</template>
