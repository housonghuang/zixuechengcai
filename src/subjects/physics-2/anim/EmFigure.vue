<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CoachVisual } from './emCoachKit'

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
  <div class="p2e-figure">
    <div class="p2e-figure-label">
      <span>{{ visual.paramLabel || '动态示意图' }}</span>
      <span v-if="visual.param !== undefined" class="p2e-figure-p">
        {{ visual.paramLabel }} = {{ p }}{{ visual.unit || '' }}
      </span>
    </div>
    <div class="p2e-diagram-body" :class="{ playing }" :data-step="step">
      <svg viewBox="0 0 640 240" role="img">
        <defs>
          <marker id="p2ea-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p2e-fill-blue" />
          </marker>
          <marker id="p2ea-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p2e-fill-green" />
          </marker>
          <marker id="p2ea-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p2e-fill-red" />
          </marker>
          <marker id="p2ea-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" class="p2e-fill-amber" />
          </marker>
        </defs>
        <rect class="p2e-bg" x="0" y="0" width="640" height="240" rx="12" />

        <g v-if="mode === 'charge'">
          <circle cx="240" cy="120" r="30" class="p2e-fill-red" />
          <circle cx="400" cy="120" r="30" class="p2e-fill-blue" />
          <text x="222" y="126" class="p2e-text" font-size="16">+Q</text>
          <text x="382" y="126" class="p2e-text" font-size="16">−Q</text>
          <line x1="272" y1="120" x2="366" y2="120" class="p2e-green-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-green)" />
          <text x="290" y="100" class="p2e-green" font-size="12">异种电荷相互吸引</text>
          <text x="160" y="206" class="p2e-muted" font-size="12">元电荷 e = 1.6×10⁻¹⁹ C；电荷既不能创生也不能消灭，只能转移</text>
        </g>

        <g v-else-if="mode === 'coulomb'">
          <circle cx="220" cy="120" r="24" class="p2e-fill-red" />
          <circle cx="420" cy="120" r="24" class="p2e-fill-red" />
          <text x="210" y="126" class="p2e-text" font-size="14">q₁</text>
          <text x="410" y="126" class="p2e-text" font-size="14">q₂</text>
          <line x1="220" y1="120" x2="420" y2="120" class="p2e-axis p2e-dash" stroke-width="2" />
          <line x1="256" y1="90" x2="196" y2="90" class="p2e-blue-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-blue)" />
          <line x1="388" y1="150" x2="448" y2="150" class="p2e-blue-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-blue)" />
          <text x="250" y="186" class="p2e-blue" font-size="13">F = kq₁q₂/r²，k = 9.0×10⁹ N·m²/C²</text>
          <text x="110" y="216" class="p2e-muted" font-size="12">库仑定律适用于真空中静止点电荷；r 为两点电荷间距离</text>
        </g>

        <g v-else-if="mode === 'field'">
          <circle cx="220" cy="120" r="24" class="p2e-fill-red" />
          <text x="212" y="126" class="p2e-text" font-size="14">+Q</text>
          <line x1="248" y1="120" x2="430" y2="120" class="p2e-blue-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-blue)" />
          <circle cx="380" cy="120" r="14" class="p2e-ball" />
          <text x="398" y="126" class="p2e-amber" font-size="12">q</text>
          <line x1="380" y1="106" x2="380" y2="60" class="p2e-red-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-red)" />
          <text x="260" y="90" class="p2e-blue" font-size="13">E = F/q = kQ/r²</text>
          <text x="110" y="216" class="p2e-muted" font-size="12">场强是矢量，方向与正电荷在该点受力方向相同，由场源决定</text>
        </g>

        <g v-else-if="mode === 'field-lines'">
          <g v-for="(l, i) in fieldLines" :key="i">
            <line :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="p2e-blue-s p2e-arrow" stroke-width="2" marker-end="url(#p2ea-blue)" />
          </g>
          <circle cx="200" cy="120" r="24" class="p2e-fill-red" />
          <circle cx="440" cy="120" r="24" class="p2e-fill-blue" />
          <text x="190" y="126" class="p2e-text" font-size="14">+Q</text>
          <text x="430" y="126" class="p2e-text" font-size="14">−Q</text>
          <text x="90" y="224" class="p2e-muted" font-size="12">电场线从正电荷出发终止于负电荷，疏密表示场强大小</text>
        </g>

        <g v-else-if="mode === 'potential'">
          <line x1="70" y1="170" x2="570" y2="170" class="p2e-axis" stroke-width="2" />
          <path d="M110,90 Q200,60 280,90 T450,150 T540,168" fill="none" class="p2e-blue-s" stroke-width="2.5" />
          <line x1="200" y1="120" x2="200" y2="170" class="p2e-axis p2e-dash" />
          <text x="180" y="56" class="p2e-blue" font-size="12">φ（沿电场线方向电势降低）</text>
          <line x1="320" y1="60" x2="320" y2="160" class="p2e-red-s" stroke-width="2" />
          <text x="330" y="80" class="p2e-red" font-size="12">U = φA − φB = W_AB/q</text>
          <text x="90" y="216" class="p2e-muted" font-size="12">沿电场线方向电势降低；顺电场线移动正电荷，电场力做正功，电势能减少</text>
        </g>

        <g v-else-if="mode === 'capacitor'">
          <line x1="220" y1="40" x2="220" y2="200" class="p2e-blue-s" stroke-width="4" />
          <line x1="260" y1="40" x2="260" y2="200" class="p2e-blue-s" stroke-width="4" />
          <text x="196" y="30" class="p2e-blue" font-size="12">+</text>
          <text x="270" y="30" class="p2e-blue" font-size="12">−</text>
          <text x="300" y="90" class="p2e-green" font-size="13">C = Q/U = εS/(4πkd)</text>
          <text x="300" y="126" class="p2e-muted" font-size="12">平行板电容器：正对面积 S 越大、间距 d 越小，电容越大</text>
          <text x="300" y="156" class="p2e-muted" font-size="12">插入电介质电容增大；与电源断开时 Q 不变</text>
          <text x="90" y="224" class="p2e-muted" font-size="12">电容器充电后与电源相连：U 不变；断开电源：Q 不变</text>
        </g>

        <g v-else-if="mode === 'particle-deflect'">
          <line x1="80" y1="120" x2="560" y2="120" class="p2e-axis p2e-dash" stroke-width="2" />
          <line x1="240" y1="70" x2="240" y2="170" class="p2e-blue-s" stroke-width="4" />
          <line x1="400" y1="70" x2="400" y2="170" class="p2e-blue-s" stroke-width="4" />
          <path d="M100,120 L240,120 Q320,120 400,150 L540,200" fill="none" class="p2e-red-s" stroke-width="2.5" />
          <text x="250" y="60" class="p2e-blue" font-size="12">偏转电场 E</text>
          <text x="420" y="130" class="p2e-muted" font-size="12">y = qUL²/(2mdv₀²)</text>
          <text x="90" y="224" class="p2e-muted" font-size="12">带电粒子在匀强电场中加速：qU = ½mv²；偏转：类平抛运动</text>
        </g>

        <g v-else-if="mode === 'current'">
          <rect x="140" y="70" width="120" height="100" rx="8" class="p2e-fill-panel" />
          <text x="166" y="126" class="p2e-text" font-size="13">电源</text>
          <line x1="260" y1="90" x2="500" y2="90" class="p2e-green-s" stroke-width="3" />
          <line x1="260" y1="150" x2="500" y2="150" class="p2e-green-s" stroke-width="3" />
          <circle cx="500" cy="120" r="26" class="p2e-ball" />
          <text x="490" y="126" class="p2e-text" font-size="12">R</text>
          <text x="300" y="70" class="p2e-blue" font-size="12">I = q/t = nqSv</text>
          <text x="90" y="216" class="p2e-muted" font-size="12">规定正电荷定向移动方向为电流方向；电子定向移动方向与电流方向相反</text>
        </g>

        <g v-else-if="mode === 'resistance'">
          <line x1="100" y1="120" x2="540" y2="120" class="p2e-axis" stroke-width="2" />
          <line x1="120" y1="180" x2="120" y2="50" class="p2e-axis" stroke-width="2" />
          <rect x="220" y="100" width="160" height="40" class="p2e-fill-blue" />
          <text x="250" y="126" class="p2e-text" font-size="13">R = ρL/S</text>
          <text x="160" y="216" class="p2e-muted" font-size="12">电阻率 ρ 由材料和温度决定；金属温度升高 ρ 增大</text>
        </g>

        <g v-else-if="mode === 'circuit'">
          <line x1="120" y1="80" x2="520" y2="80" class="p2e-green-s" stroke-width="3" />
          <line x1="120" y1="160" x2="520" y2="160" class="p2e-green-s" stroke-width="3" />
          <line x1="120" y1="80" x2="120" y2="160" class="p2e-green-s" stroke-width="3" />
          <line x1="520" y1="80" x2="520" y2="160" class="p2e-green-s" stroke-width="3" />
          <rect x="290" y="60" width="70" height="40" class="p2e-fill-panel" />
          <text x="300" y="85" class="p2e-text" font-size="12">R</text>
          <text x="350" y="190" class="p2e-muted" font-size="12">I = U/R（部分电路欧姆定律）</text>
          <text x="90" y="216" class="p2e-muted" font-size="12">串并联电路：串联分压、并联分流；总电阻串联增大并联减小</text>
        </g>

        <g v-else-if="mode === 'series-parallel'">
          <rect x="120" y="80" width="100" height="50" class="p2e-fill-blue" />
          <rect x="250" y="80" width="100" height="50" class="p2e-fill-blue" />
          <text x="150" y="110" class="p2e-text" font-size="12">R₁</text>
          <text x="280" y="110" class="p2e-text" font-size="12">R₂</text>
          <line x1="220" y1="105" x2="250" y2="105" class="p2e-green-s" stroke-width="3" />
          <rect x="420" y="70" width="100" height="50" class="p2e-fill-amber" />
          <rect x="420" y="140" width="100" height="50" class="p2e-fill-amber" />
          <text x="450" y="100" class="p2e-text" font-size="12">R₁</text>
          <text x="450" y="170" class="p2e-text" font-size="12">R₂</text>
          <text x="90" y="216" class="p2e-muted" font-size="12">串联：I 相同、U 分配；并联：U 相同、I 分配；串联分压并联分流</text>
        </g>

        <g v-else-if="mode === 'multimeter'">
          <rect x="160" y="60" width="320" height="130" rx="12" class="p2e-fill-panel" />
          <circle cx="260" cy="120" r="45" fill="none" class="p2e-green-s" stroke-width="3" />
          <line x1="260" y1="120" x2="290" y2="90" class="p2e-red-s" stroke-width="3" />
          <text x="330" y="100" class="p2e-text" font-size="12">红表笔 +</text>
          <text x="330" y="130" class="p2e-blue" font-size="12">黑表笔 −</text>
          <text x="330" y="160" class="p2e-muted" font-size="12">测电阻：选挡 → 欧姆调零 → 测量</text>
          <text x="90" y="216" class="p2e-muted" font-size="12">多用电表：电流表串联、电压表并联、欧姆表内部有电源</text>
        </g>

        <g v-else-if="mode === 'closed-circuit'">
          <line x1="120" y1="80" x2="520" y2="80" class="p2e-green-s" stroke-width="3" />
          <line x1="120" y1="160" x2="520" y2="160" class="p2e-green-s" stroke-width="3" />
          <line x1="120" y1="80" x2="120" y2="160" class="p2e-green-s" stroke-width="3" />
          <line x1="520" y1="80" x2="520" y2="160" class="p2e-green-s" stroke-width="3" />
          <rect x="220" y="60" width="80" height="40" class="p2e-fill-blue" />
          <text x="236" y="85" class="p2e-text" font-size="12">E, r</text>
          <rect x="360" y="60" width="80" height="40" class="p2e-fill-panel" />
          <text x="386" y="85" class="p2e-text" font-size="12">R</text>
          <text x="150" y="196" class="p2e-green" font-size="13">I = E/(R + r)</text>
          <text x="330" y="196" class="p2e-muted" font-size="12">U = E − Ir</text>
          <text x="90" y="224" class="p2e-muted" font-size="12">路端电压随外电阻增大而增大；断路时 U = E</text>
        </g>

        <g v-else-if="mode === 'power'">
          <rect x="180" y="70" width="140" height="100" class="p2e-fill-panel" />
          <text x="206" y="126" class="p2e-text" font-size="13">用电器</text>
          <line x1="100" y1="110" x2="170" y2="110" class="p2e-red-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-red)" />
          <line x1="330" y1="130" x2="420" y2="130" class="p2e-green-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-green)" />
          <text x="350" y="100" class="p2e-green" font-size="12">P = UI</text>
          <text x="350" y="126" class="p2e-amber" font-size="12">Q = I²Rt</text>
          <text x="90" y="216" class="p2e-muted" font-size="12">纯电阻：W = Q = UIt = I²Rt = U²t/R；非纯电阻：W = Q + E其他</text>
        </g>

        <g v-else-if="mode === 'magnet'">
          <rect x="240" y="60" width="60" height="120" class="p2e-fill-red" />
          <rect x="340" y="60" width="60" height="120" class="p2e-fill-blue" />
          <text x="256" y="126" class="p2e-text" font-size="15">N</text>
          <text x="360" y="126" class="p2e-text" font-size="15">S</text>
          <line x1="300" y1="80" x2="340" y2="80" class="p2e-blue-s p2e-arrow" stroke-width="2" marker-end="url(#p2ea-blue)" />
          <line x1="300" y1="110" x2="340" y2="110" class="p2e-blue-s p2e-arrow" stroke-width="2" marker-end="url(#p2ea-blue)" />
          <line x1="300" y1="140" x2="340" y2="140" class="p2e-blue-s p2e-arrow" stroke-width="2" marker-end="url(#p2ea-blue)" />
          <line x1="300" y1="170" x2="340" y2="170" class="p2e-blue-s p2e-arrow" stroke-width="2" marker-end="url(#p2ea-blue)" />
          <text x="120" y="216" class="p2e-muted" font-size="12">磁感线在磁体外部由 N 极指向 S 极，磁体内部由 S 极指向 N 极</text>
        </g>

        <g v-else-if="mode === 'flux'">
          <rect x="220" y="60" width="200" height="120" class="p2e-fill-panel" opacity="0.7" />
          <g v-for="(x, i) in [1, 2, 3, 4, 5]" :key="i">
            <line :x1="220 + i * 33" y1="60" :x2="220 + i * 33" y2="180" class="p2e-blue-s p2e-arrow" stroke-width="1.5" marker-end="url(#p2ea-blue)" />
          </g>
          <text x="410" y="90" class="p2e-green" font-size="13">Φ = BS（B⊥S）</text>
          <text x="410" y="124" class="p2e-muted" font-size="12">Φ = BSsinθ（B 与平面夹角）</text>
          <text x="90" y="216" class="p2e-muted" font-size="12">磁通量 Φ 是标量，有正负；单位 Wb，1 Wb = 1 T·m²</text>
        </g>

        <g v-else-if="mode === 'induction-intro'">
          <rect x="200" y="70" width="140" height="100" fill="none" class="p2e-green-s" stroke-width="3" />
          <line x1="420" y1="90" x2="420" y2="170" class="p2e-red-s" stroke-width="4" />
          <line x1="460" y1="70" x2="460" y2="150" class="p2e-red-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-red)" />
          <path d="M250,86 A30,30 0 1 1 230,100" fill="none" class="p2e-blue-s p2e-arrow" stroke-width="2.5" marker-end="url(#p2ea-blue)" />
          <text x="100" y="216" class="p2e-muted" font-size="12">闭合回路中磁通量变化产生感应电流；感应电流的磁场阻碍磁通量变化</text>
        </g>

        <g v-else-if="mode === 'em-wave-intro'">
          <line x1="70" y1="120" x2="570" y2="120" class="p2e-axis" stroke-width="2" />
          <path d="M80,120 C120,40 160,40 200,120 C240,200 280,200 320,120 C360,40 400,40 440,120 C480,200 520,200 560,120" fill="none" class="p2e-blue-s" stroke-width="2.5" />
          <path d="M80,120 C120,160 160,160 200,120 C240,80 280,80 320,120 C360,160 400,160 440,120 C480,80 520,80 560,120" fill="none" class="p2e-red-s" stroke-width="2.5" />
          <text x="90" y="46" class="p2e-blue" font-size="12">E</text>
          <text x="90" y="206" class="p2e-red" font-size="12">B</text>
          <text x="220" y="230" class="p2e-muted" font-size="12">变化的电场产生磁场，变化的磁场产生电场，形成电磁波；c = λf</text>
        </g>

        <g v-else-if="mode === 'quantum'">
          <line x1="70" y1="190" x2="570" y2="190" class="p2e-axis" stroke-width="2" />
          <line x1="90" y1="190" x2="90" y2="40" class="p2e-axis" stroke-width="2" />
          <path d="M90,186 C140,160 180,120 240,70 C300,110 380,170 550,186" fill="none" class="p2e-blue-s" stroke-width="2.5" />
          <text x="300" y="90" class="p2e-blue" font-size="12">能量量子化：E = hν</text>
          <text x="100" y="216" class="p2e-muted" font-size="12">普朗克提出能量子假说；光子能量 E = hν，h = 6.63×10⁻³⁴ J·s</text>
        </g>

        <g v-else>
          <text x="320" y="126" text-anchor="middle" class="p2e-muted" font-size="13">示意图</text>
        </g>
      </svg>
    </div>

    <div v-if="showSlider" class="p2e-sliders p2e-figure-slider">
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
