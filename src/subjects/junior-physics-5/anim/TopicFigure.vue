<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { round } from './useLabLoop'

const props = defineProps<{
  topic: string
  tab: number
  step?: number
  progress?: number
  playing?: boolean
}>()

interface TopicTab {
  title: string
  label: string
  min: number
  max: number
  step: number
  value: number
  unit: string
  out: (v: number) => string
}

const mk = (
  title: string,
  label: string,
  min: number,
  max: number,
  step: number,
  value: number,
  unit: string,
  out: (v: number) => string
): TopicTab => ({ title, label, min, max, step, value, unit, out })

const TOPIC_TABS: Record<string, TopicTab[]> = {
  'p9-internal-topic': [
    mk('扩散与温度', '温度', 20, 100, 1, 40, '℃', (v) => `温度 ${v} ℃：${v >= 60 ? '扩散加快，分子热运动更剧烈' : '扩散较慢'}`),
    mk('比热容计算', '升高温度', 10, 80, 1, 30, '℃', (v) => `1 kg 水升温 ${v} ℃ 吸热 ${round(4.2 * v, 1)} kJ`),
    mk('热值放热', '燃料质量', 0.1, 2, 0.1, 0.5, 'kg', (v) => `Q放 = mq = ${round(v * 46, 2)}×10⁶ J`),
    mk('热效率', '热效率', 20, 60, 1, 40, '%', (v) => `热效率 ${v}%：有用功占总热量 ${v}%`)
  ],
  'p9-heat-use-topic': [
    mk('四冲程判断', '飞轮转速', 600, 3000, 30, 1200, 'r/min', (v) => `${v} r/min：每秒 ${round(v / 120, 1)} 个做功冲程`),
    mk('热机效率', '效率', 20, 45, 1, 30, '%', (v) => `效率 ${v}%：${round(v, 0)}% 燃料内能转化为有用机械能`),
    mk('热量计算', '燃料质量', 0.5, 5, 0.5, 1, 'kg', (v) => `Q放 = ${round(v * 46, 1)}×10⁶ J`),
    mk('能量守恒', '损失比例', 10, 50, 1, 30, '%', (v) => `总能量守恒：损失 ${v}%，有效利用 ${100 - v}%`)
  ],
  'p9-circuit-topic': [
    mk('电流计算', '电荷量', 1, 10, 0.5, 3, 'C', (v) => `t = 2 s 时 I = Q/t = ${round(v / 2, 2)} A`),
    mk('串联电流', '电流', 0.1, 2, 0.1, 0.5, 'A', (v) => `串联处处相等：I₁ = I₂ = ${round(v, 1)} A`),
    mk('并联电流', '干路电流', 0.2, 2, 0.1, 1, 'A', (v) => `两支路电流之和 I = ${round(v, 1)} A`),
    mk('电阻计算', '电压', 1, 12, 0.5, 6, 'V', (v) => `I = 0.5 A 时 R = U/I = ${round(v / 0.5, 1)} Ω`)
  ],
  'p9-voltage-resistance-topic': [
    mk('串联电压', 'U₁', 1, 10, 0.5, 3, 'V', (v) => `U₂ = 4 V 时总电压 U = ${round(v + 4, 1)} V`),
    mk('电阻与长度', '接入长度', 10, 100, 1, 50, '%', (v) => `长度越大电阻越大：相对电阻 ${round(v / 50, 2)}`),
    mk('变阻器', '电阻', 5, 50, 1, 20, 'Ω', (v) => `I = 0.5 A 时 U = IR = ${round(v * 0.5, 1)} V`),
    mk('电压表读数', '量程', 3, 15, 3, 3, 'V', (v) => `量程 ${v} V：分度值 ${v === 3 ? '0.1' : '0.5'} V`)
  ],
  'p9-ohm-topic': [
    mk('欧姆定律', '电压', 1, 12, 0.5, 6, 'V', (v) => `R = 10 Ω 时 I = U/R = ${round(v / 10, 2)} A`),
    mk('伏安法', '电流', 0.1, 1, 0.05, 0.25, 'A', (v) => `U = 2.5 V 时 R = U/I = ${round(2.5 / v, 1)} Ω`),
    mk('串联电阻', 'R₂', 5, 40, 1, 20, 'Ω', (v) => `R₁ = 10 Ω：串联总电阻 ${round(10 + v, 1)} Ω`),
    mk('并联电阻', 'R₂', 5, 40, 1, 20, 'Ω', (v) => `R₁ = 10 Ω：并联总电阻 ${round((10 * v) / (10 + v), 2)} Ω`)
  ],
  'p9-power-topic': [
    mk('电功率', '电压', 2, 12, 0.5, 6, 'V', (v) => `I = 0.5 A 时 P = UI = ${round(v * 0.5, 2)} W`),
    mk('电能计算', '工作时间', 0.5, 10, 0.5, 2, 'h', (v) => `P = 1 kW 时 W = Pt = ${round(v, 1)} kW·h`),
    mk('焦耳定律', '电流', 0.1, 3, 0.1, 1, 'A', (v) => `R = 10 Ω、t = 10 s 时 Q = I²Rt = ${round(v * v * 100, 1)} J`),
    mk('额定功率', '电阻', 10, 100, 5, 40, 'Ω', (v) => `U = 220 V 时 P = U²/R = ${round((220 * 220) / v, 0)} W`)
  ],
  'p9-life-electric-topic': [
    mk('家庭电路电流', '总功率', 100, 3000, 50, 1100, 'W', (v) => `I = P/U = ${v} W ÷ 220 V = ${round(v / 220, 2)} A`),
    mk('过载原因', '总功率', 500, 5000, 100, 2200, 'W', (v) => `总电流 ${round(v / 220, 2)} A，${v / 220 > 10 ? '超过 10 A 会跳闸' : '未超过 10 A'}`),
    mk('短路', '电阻', 0.1, 5, 0.1, 0.5, 'Ω', (v) => `220 V 短路电流 ${round(220 / v, 0)} A，电流过大`),
    mk('安全电压', '电压', 12, 220, 12, 36, 'V', (v) => `${v} V：${v <= 36 ? '不高于 36 V 更安全' : '高于安全电压，注意绝缘'}`)
  ],
  'p9-magnet-topic': [
    mk('奥斯特实验', '电流', 0.1, 3, 0.1, 1, 'A', (v) => `通电导线周围有磁场，电流 ${round(v, 1)} A 越大磁性越强`),
    mk('电磁铁', '匝数', 100, 1000, 50, 400, '匝', (v) => `匝数 ${v} 匝：匝数越多磁性越强`),
    mk('电动机受力', '电流', 0.1, 5, 0.1, 2, 'A', (v) => `B = 0.5 T、L = 0.5 m 时 F = BIL = ${round(0.25 * v, 2)} N`),
    mk('电磁感应', '转速', 1, 20, 0.5, 5, 'r/s', (v) => `导体切割磁感线转速 ${v} r/s：感应电流随转速增大`)
  ],
  'p9-info-topic': [
    mk('电磁波波长', '频率', 100, 1000, 10, 300, 'MHz', (v) => `λ = c/f = ${round(300 / v, 2)} m`),
    mk('波速关系', '波长', 1, 100, 1, 3, 'm', (v) => `f = c/λ = ${round(300 / v, 1)} MHz`),
    mk('通信频率', '频率', 1, 10, 0.5, 2, 'GHz', (v) => `λ = ${round(0.3 / v, 3)} m，频率越高波长越短`),
    mk('光纤容量', '光纤长度', 1, 100, 1, 20, 'km', (v) => `光在光纤中传输 ${v} km，信息容量大、损耗小`)
  ],
  'p9-energy-topic': [
    mk('核能', '质量', 1, 100, 1, 10, 'kg', (v) => `标准煤 ${v} kg 释放热量约 ${round(v * 29, 1)} MJ`),
    mk('太阳能', '面积', 1, 20, 1, 5, 'm²', (v) => `1 kW/m² 时接收功率 ${round(v, 1)} kW`),
    mk('效率', '转化效率', 20, 90, 1, 60, '%', (v) => `有效利用能量占 ${v}%`),
    mk('节能', '浪费比例', 10, 60, 1, 30, '%', (v) => `减少浪费 ${v}% 可提高能源利用率`)
  ]
}

const topic = computed(() => props.topic)
const tab = computed(() => props.tab)
const step = computed(() => props.step ?? 0)
const playing = computed(() => Boolean(props.playing))
const progress = computed(() => props.progress ?? 0)

const tabs = computed(() => TOPIC_TABS[topic.value] ?? TOPIC_TABS['p9-internal-topic'])
const conf = computed(() => tabs.value[Math.max(0, Math.min(tabs.value.length - 1, tab.value))])

const val = reactive({ v: 0 })
function initVal() {
  val.v = conf.value.value
}
initVal()
watch(
  () => [props.topic, props.tab],
  () => initVal()
)

const readout = computed(() => conf.value.out(val.v))
const barW = computed(() => {
  const c = conf.value
  const n = (val.v - c.min) / Math.max(0.0001, c.max - c.min)
  return 40 + Math.max(0, Math.min(1, n)) * 440
})
const phase = computed(() => (playing.value ? progress.value : 0.25))
const dotX = computed(() => 90 + 460 * phase.value)
const wavePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const x = 70 + i * 8.3
    const y = 108 - 36 * Math.sin((i / 60) * Math.PI * 4 + phase.value * Math.PI * 2)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <div class="p9-topic-figure">
    <div class="lab-stage">
      <svg viewBox="0 0 640 230" role="img" :aria-label="conf.title">
        <rect x="0" y="0" width="640" height="230" rx="12" class="lab-bg" />
        <text x="320" y="32" text-anchor="middle" font-size="13" class="lab-blue">{{ conf.title }}</text>
        <path d="M80,176 H560" class="lab-axis" stroke-width="2" />
        <rect x="90" y="130" :width="barW" height="20" rx="10" class="lab-blue-fill" opacity="0.7" />
        <circle :cx="dotX" cy="100" r="12" class="lab-amber-fill" />
        <polyline :points="wavePath" fill="none" class="lab-green-stroke" stroke-width="3" opacity="0.8" />
        <text x="320" y="212" text-anchor="middle" font-size="12" class="lab-text">{{ readout }}</text>
      </svg>
    </div>
    <div class="sliders">
      <label>
        {{ conf.label }}（{{ conf.unit }}）
        <input v-model.number="val.v" type="range" :min="conf.min" :max="conf.max" :step="conf.step" />
      </label>
    </div>
    <div class="readout"><span>{{ readout }}</span></div>
    <div class="topic-hint">当前步骤：{{ step + 1 }}　{{ playing ? `演示进度 ${Math.round(progress * 100)}%` : '可拖动滑块探索不同情况' }}</div>
  </div>
</template>

<style scoped>
.p9-topic-figure {
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
}
.lab-stage svg {
  width: 100%;
  height: auto;
  display: block;
}
.lab-bg {
  fill: #0f172a;
  stroke: #334155;
}
.lab-axis {
  stroke: #94a3b8;
  fill: none;
}
.lab-blue {
  fill: #60a5fa;
}
.lab-text {
  fill: #e2e8f0;
}
.lab-blue-fill {
  fill: #60a5fa;
}
.lab-amber-fill {
  fill: #fbbf24;
}
.lab-green-stroke {
  fill: none;
  stroke: #34d399;
}
.sliders {
  margin-top: 8px;
  display: grid;
  gap: 6px;
}
.sliders label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: #cbd5e1;
}
.sliders input[type='range'] {
  width: 100%;
}
.readout {
  margin-top: 8px;
}
.readout span {
  display: inline-block;
  padding: 6px 10px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 8px;
  color: #e2e8f0;
  font-size: 13px;
}
.topic-hint {
  margin-top: 6px;
  font-size: 12px;
  color: #94a3b8;
}
</style>
