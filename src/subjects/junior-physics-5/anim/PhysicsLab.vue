<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { pingPong, round, useLabLoop } from './useLabLoop'

export type LabMode =
  | 'molecular-heat' | 'specific-heat' | 'internal-topic'
  | 'heat-engine' | 'energy-conservation' | 'heat-use-topic'
  | 'charge-current' | 'series-parallel' | 'circuit-topic'
  | 'voltage' | 'resistance-rheostat' | 'voltage-resistance-topic'
  | 'ohm-law' | 'measure-resistance' | 'ohm-topic'
  | 'electric-power' | 'joule-law' | 'power-topic'
  | 'home-circuit' | 'safety-electric' | 'life-electric-topic'
  | 'magnetism' | 'electromagnetic' | 'magnet-topic'
  | 'phone-wave' | 'broadcast-info' | 'info-topic'
  | 'energy' | 'solar-sustain' | 'energy-topic'

interface SliderDef {
  label: string
  min: number
  max: number
  step: number
  value: number
  unit: string
}

interface ModeDef {
  ch: number
  title: string
  sliders: [SliderDef, SliderDef]
  readout: (a: number, b: number) => string
}

const def = (
  label: string,
  min: number,
  max: number,
  step: number,
  value: number,
  unit: string
): SliderDef => ({ label, min, max, step, value, unit })

const MODES: Record<LabMode, ModeDef> = {
  'molecular-heat': {
    ch: 0,
    title: '分子热运动与内能',
    sliders: [def('温度', 20, 100, 1, 40, '℃'), def('加热时间', 1, 10, 0.5, 3, 'min')],
    readout: (a, b) =>
      `温度 ${a} ℃，加热 ${b} min：${a >= 60 ? '分子热运动剧烈，扩散明显加快' : '分子热运动较慢'}；内能随温度升高而增大`
  },
  'specific-heat': {
    ch: 0,
    title: '比热容',
    sliders: [def('质量', 0.1, 2, 0.1, 1, 'kg'), def('升高温度', 10, 80, 1, 30, '℃')],
    readout: (a, b) => `水吸收热量 Q = cmΔt = 4.2×10³ × ${round(a, 2)} × ${b} J = ${round((4.2e3 * a * b) / 1000, 1)} kJ`
  },
  'internal-topic': {
    ch: 0,
    title: '热量与热效率综合',
    sliders: [def('燃料质量', 0.1, 2, 0.1, 0.5, 'kg'), def('热效率', 20, 60, 1, 40, '%')],
    readout: (a, b) =>
      `Q放 = mq = ${round(a, 2)} × 4.6×10⁷ J = ${round((a * 4.6e7) / 1e7, 2)}×10⁷ J；有用功 ${round((a * 4.6e7 * b) / 100 / 1000, 1)} kJ`
  },
  'heat-engine': {
    ch: 1,
    title: '热机与飞轮转速',
    sliders: [def('飞轮转速', 600, 3000, 30, 1200, 'r/min'), def('工作时间', 1, 10, 1, 2, 's')],
    readout: (a, b) => `飞轮 ${a} r/min，每秒完成 ${round(a / 60, 1)} 转，每 2 转做功 1 次，${b} s 内做功 ${round((a / 120) * b, 1)} 次`
  },
  'energy-conservation': {
    ch: 1,
    title: '能量转化与守恒',
    sliders: [def('输入能量', 100, 1000, 10, 500, 'J'), def('损失比例', 10, 50, 1, 30, '%')],
    readout: (a, b) => `输入 ${a} J，损失 ${round((a * b) / 100, 1)} J，有效输出 ${round(a * (1 - b / 100), 1)} J（总能量守恒）`
  },
  'heat-use-topic': {
    ch: 1,
    title: '热机效率计算',
    sliders: [def('热机效率', 20, 45, 1, 30, '%'), def('燃料质量', 0.5, 5, 0.5, 1, 'kg')],
    readout: (a, b) =>
      `Q放 = ${round(b, 1)} × 4.6×10⁷ J，有用功 W = ηQ放 = ${round((a / 100) * b * 4.6e7 / 1e7, 2)}×10⁷ J`
  },
  'charge-current': {
    ch: 2,
    title: '电流与电荷量',
    sliders: [def('电荷量', 1, 10, 0.5, 3, 'C'), def('时间', 1, 10, 0.5, 2, 's')],
    readout: (a, b) => `I = Q/t = ${round(a, 1)} C ÷ ${round(b, 1)} s = ${round(a / b, 2)} A`
  },
  'series-parallel': {
    ch: 2,
    title: '串、并联电流规律',
    sliders: [def('干路电流', 0.2, 2, 0.1, 1, 'A'), def('支路 1 占比', 20, 80, 1, 40, '%')],
    readout: (a, b) =>
      `并联：I = ${round(a, 1)} A，I₁ = ${round(a * b / 100, 2)} A，I₂ = ${round(a * (1 - b / 100), 2)} A；串联各处电流相等`
  },
  'circuit-topic': {
    ch: 2,
    title: '电路综合计算',
    sliders: [def('电源电压', 1, 12, 0.5, 6, 'V'), def('电流', 0.1, 3, 0.1, 0.5, 'A')],
    readout: (a, b) => `R = U/I = ${round(a, 1)} V ÷ ${round(b, 1)} A = ${round(a / b, 1)} Ω`
  },
  voltage: {
    ch: 3,
    title: '串联电路电压规律',
    sliders: [def('U₁', 1, 10, 0.5, 3, 'V'), def('U₂', 1, 10, 0.5, 4, 'V')],
    readout: (a, b) => `串联总电压 U = U₁ + U₂ = ${round(a + b, 1)} V；并联各支路电压相等`
  },
  'resistance-rheostat': {
    ch: 3,
    title: '电阻与变阻器',
    sliders: [def('接入长度', 10, 100, 1, 50, '%'), def('横截面积', 1, 10, 0.5, 5, 'mm²')],
    readout: (a, b) => `材料、温度一定时 R ∝ L/S：接入 ${a}% 长度，面积 ${round(b, 1)} mm²，相对电阻 ${round(a / b, 1)}`
  },
  'voltage-resistance-topic': {
    ch: 3,
    title: '电压与电阻综合',
    sliders: [def('电阻', 5, 50, 1, 20, 'Ω'), def('电流', 0.1, 2, 0.1, 0.5, 'A')],
    readout: (a, b) => `U = IR = ${round(a, 1)} Ω × ${round(b, 1)} A = ${round(a * b, 1)} V`
  },
  'ohm-law': {
    ch: 4,
    title: '欧姆定律',
    sliders: [def('电压', 1, 12, 0.5, 6, 'V'), def('电阻', 2, 30, 1, 10, 'Ω')],
    readout: (a, b) => `I = U/R = ${round(a, 1)} V ÷ ${round(b, 1)} Ω = ${round(a / b, 2)} A（电阻一定时 I 与 U 成正比）`
  },
  'measure-resistance': {
    ch: 4,
    title: '伏安法测电阻',
    sliders: [def('电压表示数', 1, 6, 0.1, 2.5, 'V'), def('电流表示数', 0.1, 1, 0.05, 0.25, 'A')],
    readout: (a, b) => `R = U/I = ${round(a, 2)} V ÷ ${round(b, 2)} A = ${round(a / b, 1)} Ω`
  },
  'ohm-topic': {
    ch: 4,
    title: '串联总电阻',
    sliders: [def('R₁', 5, 40, 1, 10, 'Ω'), def('R₂', 5, 40, 1, 20, 'Ω')],
    readout: (a, b) => `串联 R = R₁ + R₂ = ${round(a + b, 1)} Ω；并联 R = R₁R₂/(R₁+R₂) = ${round((a * b) / (a + b), 2)} Ω`
  },
  'electric-power': {
    ch: 5,
    title: '电功率',
    sliders: [def('电压', 2, 12, 0.5, 6, 'V'), def('电流', 0.1, 2, 0.1, 0.5, 'A')],
    readout: (a, b) => `P = UI = ${round(a, 1)} V × ${round(b, 1)} A = ${round(a * b, 2)} W`
  },
  'joule-law': {
    ch: 5,
    title: '焦耳定律',
    sliders: [def('电流', 0.1, 3, 0.1, 1, 'A'), def('通电时间', 1, 60, 1, 10, 's')],
    readout: (a, b) => `Q = I²Rt = (${round(a, 1)} A)² × 10 Ω × ${b} s = ${round(a * a * 10 * b, 1)} J`
  },
  'power-topic': {
    ch: 5,
    title: '电能与电功',
    sliders: [def('电功率', 100, 2000, 50, 1000, 'W'), def('工作时间', 0.5, 10, 0.5, 2, 'h')],
    readout: (a, b) => `W = Pt = ${round(a / 1000, 2)} kW × ${b} h = ${round((a / 1000) * b, 2)} kW·h = ${round(a * b * 3.6, 0)} J`
  },
  'home-circuit': {
    ch: 6,
    title: '家庭电路电流',
    sliders: [def('用电器总功率', 100, 3000, 50, 1100, 'W'), def('电压', 200, 240, 1, 220, 'V')],
    readout: (a, b) => `I = P/U = ${a} W ÷ ${b} V = ${round(a / b, 2)} A`
  },
  'safety-electric': {
    ch: 6,
    title: '触电电流估算',
    sliders: [def('人体电阻', 1, 20, 0.5, 10, 'kΩ'), def('接触电压', 36, 220, 1, 220, 'V')],
    readout: (a, b) => {
      const i = (b / (a * 1000)) * 1000
      return `I = U/R = ${b} V ÷ ${round(a, 1)} kΩ = ${round(i, 1)} mA，${i > 30 ? '超过 30 mA 有生命危险' : '低于 36 V 安全电压更安全'}`
    }
  },
  'life-electric-topic': {
    ch: 6,
    title: '家庭电路过载判断',
    sliders: [def('总功率', 500, 5000, 100, 2200, 'W'), def('最大电流', 10, 40, 1, 20, 'A')],
    readout: (a, b) => {
      const i = a / 220
      return `I = P/U = ${a} W ÷ 220 V = ${round(i, 2)} A，${i > b ? '超过' : '未超过'} ${b} A，空气开关${i > b ? '会跳闸' : '正常工作'}`
    }
  },
  magnetism: {
    ch: 7,
    title: '电磁铁磁性强弱',
    sliders: [def('电流', 0.1, 3, 0.1, 1, 'A'), def('线圈匝数', 100, 1000, 50, 400, '匝')],
    readout: (a, b) => `电流 ${round(a, 1)} A、匝数 ${b} 匝：电流越大、匝数越多，电磁铁磁性越强（相对强度 ${round(a * b, 0)}）`
  },
  electromagnetic: {
    ch: 7,
    title: '电磁感应',
    sliders: [def('转速', 1, 20, 0.5, 5, 'r/s'), def('线圈匝数', 50, 500, 10, 100, '匝')],
    readout: (a, b) => `导体切割磁感线越快、匝数越多，感应电流越大：相对感应电动势 ${round(a * b * 0.01, 2)} V`
  },
  'magnet-topic': {
    ch: 7,
    title: '通电导体在磁场中受力',
    sliders: [def('电流', 0.1, 5, 0.1, 2, 'A'), def('磁感应强度', 0.1, 2, 0.1, 0.5, 'T')],
    readout: (a, b) => `F = BIL（L = 0.5 m）：${round(b, 1)} T × ${round(a, 1)} A × 0.5 m = ${round(b * a * 0.5, 2)} N`
  },
  'phone-wave': {
    ch: 8,
    title: '电磁波波长与频率',
    sliders: [def('频率', 100, 1000, 10, 300, 'MHz'), def('波速系数', 1, 1, 1, 1, '×10⁸ m/s')],
    readout: (a, b) => `λ = c/f = 3×10⁸ ÷ ${a}×10⁶ m = ${round(300 / a, 2)} m`
  },
  'broadcast-info': {
    ch: 8,
    title: '广播与通信频率',
    sliders: [def('波长', 1, 100, 1, 3, 'm'), def('波速系数', 1, 1, 1, 1, '×10⁸ m/s')],
    readout: (a, b) => `f = c/λ = 3×10⁸ ÷ ${a} m = ${round(300 / a, 1)} MHz`
  },
  'info-topic': {
    ch: 8,
    title: '微波与光纤通信',
    sliders: [def('频率', 1, 10, 0.5, 2, 'GHz'), def('光纤长度', 1, 100, 1, 20, 'km')],
    readout: (a, b) => `波长 λ = 3×10⁸ ÷ ${a}×10⁹ m = ${round(0.3 / a, 3)} m；光纤中光信号传输 ${b} km 损耗小、容量大`
  },
  energy: {
    ch: 9,
    title: '能源与能量转化',
    sliders: [def('输入电能', 100, 1000, 10, 500, 'kW·h'), def('转化效率', 20, 90, 1, 60, '%')],
    readout: (a, b) => `有用能量 = ${a} kW·h × ${b}% = ${round((a * b) / 100, 1)} kW·h = ${round((a * b * 3.6) / 100, 0)} MJ`
  },
  'solar-sustain': {
    ch: 9,
    title: '太阳能利用',
    sliders: [def('接收面积', 1, 20, 1, 5, 'm²'), def('光电转换效率', 10, 40, 1, 20, '%')],
    readout: (a, b) => `太阳辐射约 1 kW/m²：接收功率 ${round(a, 1)} kW，发电功率 ${round((a * b) / 100, 2)} kW`
  },
  'energy-topic': {
    ch: 9,
    title: '燃料放热与节能',
    sliders: [def('燃料质量', 1, 100, 1, 10, 'kg'), def('利用率', 20, 90, 1, 50, '%')],
    readout: (a, b) => `Q = mq = ${a} kg × 2.9×10⁷ J/kg = ${round((a * 2.9e7) / 1e6, 1)} MJ；有效利用 ${round((a * 2.9e7 * b) / 100 / 1e6, 1)} MJ`
  }
}

const props = defineProps<{ mode?: LabMode; title?: string }>()
const mode = computed<LabMode>(() => props.mode ?? 'molecular-heat')
const conf = computed<ModeDef>(() => MODES[mode.value])
const headTitle = computed(() => props.title || conf.value.title)

const t = ref(0)
const { playing, speed, toggle, reset: resetLoop, stop } = useLabLoop(5000, (p) => {
  t.value = p
})

const vals = reactive<[number, number]>([0, 0])
function applyDef() {
  const c = conf.value
  vals[0] = c.sliders[0].value
  vals[1] = c.sliders[1].value
}
applyDef()
watch(mode, () => {
  stop()
  t.value = 0
  applyDef()
})

function reset() {
  resetLoop()
  applyDef()
  t.value = 0
}

const readout = computed(() => conf.value.readout(vals[0], vals[1]))
const barW = computed(() => {
  const c = conf.value
  const n = (vals[0] - c.sliders[0].min) / (c.sliders[0].max - c.sliders[0].min)
  return 40 + Math.max(0, Math.min(1, n)) * 260
})
const phase = computed(() => (playing.value ? t.value : 0.25))
const ch = computed(() => conf.value.ch)
const dotX = computed(() => 90 + 460 * phase.value)
const wavePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const x = 70 + i * 8.3
    const y = 112 - 40 * Math.sin((i / 60) * Math.PI * 4 + phase.value * Math.PI * 2)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <div class="player p9-lab physics-lab">
    <div class="head">
      <span class="title">{{ headTitle }}</span>
      <span class="sub">拖动滑块或点击播放，观察物理量变化</span>
    </div>

    <div class="picks lab-controls">
      <button type="button" :class="{ on: playing }" @click="toggle">{{ playing ? '⏸ 暂停' : '▶ 播放' }}</button>
      <button type="button" @click="reset">↺ 重置</button>
      <PlaybackSpeedControl v-model="speed" />
    </div>

    <div class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" :aria-label="headTitle">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <text x="320" y="32" text-anchor="middle" font-size="13" class="lab-blue">{{ headTitle }}</text>
        <template v-if="ch === 0">
          <circle v-for="n in 5" :key="n" :cx="110 + n * 80" :cy="112 + 26 * Math.sin(phase * 6.28 + n)" r="16" class="lab-amber-fill" opacity="0.75" />
          <path d="M90,112 H550" class="lab-axis" stroke-width="3" />
          <rect x="90" y="164" :width="barW" height="16" rx="8" class="lab-green-fill" opacity="0.8" />
          <text x="360" y="207" text-anchor="middle" font-size="12" class="lab-muted">温度/比热容/热值：内能与热量随参数变化</text>
        </template>
        <template v-else-if="ch === 1">
          <rect x="110" y="74" width="140" height="86" rx="12" class="lab-panel-fill" />
          <path d="M250,116 H330" class="lab-blue-stroke" stroke-width="4" marker-end="url(#p9-blue)" />
          <rect x="350" y="74" width="140" height="86" rx="12" class="lab-panel-fill" />
          <circle :cx="dotX" cy="116" r="14" class="lab-amber-fill" />
          <text x="180" y="120" text-anchor="middle" font-size="12" class="lab-amber">燃料/内能</text>
          <text x="420" y="120" text-anchor="middle" font-size="12" class="lab-green">有用功</text>
        </template>
        <template v-else-if="ch === 2 || ch === 3">
          <rect x="90" y="80" width="120" height="76" rx="10" class="lab-panel-fill" />
          <rect x="430" y="80" width="120" height="76" rx="10" class="lab-panel-fill" />
          <path d="M210,104 H430 M210,134 H430" class="lab-blue-stroke" stroke-width="3" />
          <circle cx="320" cy="118" r="24" class="lab-panel-fill" />
          <circle :cx="dotX" cy="118" r="9" class="lab-amber-fill" />
          <text x="320" y="192" text-anchor="middle" font-size="12" class="lab-muted">{{ ch === 2 ? '电路 · 电流规律' : '电压 · 电阻 · 变阻器' }}</text>
        </template>
        <template v-else-if="ch === 4 || ch === 5">
          <path d="M80,180 H560 M80,180 V50" class="lab-axis" stroke-width="3" />
          <path :d="`M80,180 L520,${180 - (barW / 300) * 120}`" class="lab-blue-stroke" stroke-width="4" fill="none" />
          <circle :cx="dotX" :cy="180 - (dotX - 80) * 0.23" r="8" class="lab-amber-fill" />
          <text x="320" y="207" text-anchor="middle" font-size="12" class="lab-muted">{{ ch === 4 ? '欧姆定律：I = U/R' : '电功率：P = UI' }}</text>
        </template>
        <template v-else-if="ch === 6">
          <rect x="90" y="64" width="460" height="108" rx="12" class="lab-panel-fill" />
          <path d="M120,118 H520" class="lab-axis" stroke-width="3" />
          <circle cx="200" cy="118" r="18" class="lab-amber-fill" />
          <circle cx="330" cy="118" r="18" class="lab-blue-fill" />
          <path d="M400,86 L430,118 L400,150 Z" class="lab-red-fill" />
          <circle :cx="dotX" cy="118" r="9" class="lab-green-fill" />
          <text x="320" y="198" text-anchor="middle" font-size="12" class="lab-muted">家庭电路：用电器并联，电流过大易跳闸</text>
        </template>
        <template v-else-if="ch === 7">
          <path d="M100,116 H540" class="lab-axis" stroke-width="3" />
          <path d="M190,74 V158 M270,74 V158 M430,74 V158 M510,74 V158" class="lab-blue-stroke" stroke-width="5" />
          <circle :cx="dotX" cy="116" r="12" class="lab-amber-fill" />
          <text x="320" y="200" text-anchor="middle" font-size="12" class="lab-muted">电与磁：电流、磁场与力</text>
        </template>
        <template v-else-if="ch === 8">
          <polyline :points="wavePath" fill="none" class="lab-blue-stroke" stroke-width="4" />
          <circle :cx="dotX" :cy="112 + 40 * Math.sin(phase * 6.28)" r="8" class="lab-amber-fill" />
          <text x="320" y="202" text-anchor="middle" font-size="12" class="lab-muted">电磁波：λ = c/f</text>
        </template>
        <template v-else>
          <circle cx="170" cy="116" r="34" class="lab-amber-fill" opacity="0.85" />
          <path d="M112,64 V168 M228,64 V168" class="lab-amber-stroke" stroke-width="3" />
          <rect x="300" y="88" width="60" height="72" rx="8" class="lab-green-fill" opacity="0.8" />
          <rect x="390" y="66" width="60" height="94" rx="8" class="lab-blue-fill" opacity="0.8" />
          <rect x="480" y="46" width="60" height="114" rx="8" class="lab-amber-fill" opacity="0.75" />
          <text x="320" y="202" text-anchor="middle" font-size="12" class="lab-muted">能源结构优化与可持续发展</text>
        </template>
      </svg>
    </div>

    <div class="sliders">
      <label v-for="(s, i) in conf.sliders" :key="i">
        <span>{{ s.label }}：{{ vals[i] }} {{ s.unit }}</span>
        <input v-model.number="vals[i]" type="range" :min="s.min" :max="s.max" :step="s.step" />
      </label>
    </div>

    <div class="readout">
      <span>{{ readout }}</span>
    </div>
  </div>
</template>
