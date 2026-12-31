<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Reagent = 'marble_hcl' | 'marble_h2so4' | 'marble_conchcl' | 'na2co3_hcl'
const reagents: { key: Reagent; label: string; ok: boolean; reason: string }[] = [
  { key: 'marble_hcl', label: '大理石 + 稀盐酸', ok: true, reason: '反应速率适中，便于持续收集较纯净的 CO₂。CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑' },
  { key: 'marble_h2so4', label: '大理石 + 稀硫酸', ok: false, reason: '生成微溶的 CaSO₄ 覆盖在大理石表面，阻止酸与大理石继续接触，反应很快停止' },
  { key: 'marble_conchcl', label: '大理石 + 浓盐酸', ok: false, reason: '浓盐酸具有挥发性，挥发出的 HCl 气体混入 CO₂ 中，使制得的气体不纯' },
  { key: 'na2co3_hcl', label: 'Na₂CO₃ 粉末 + 稀盐酸', ok: false, reason: '粉末接触面积大，反应过于剧烈，气体来不及收集且易冲出装置' }
]
const stages = ['制气', '验满', '通石灰水']

const reagent = ref<Reagent>('marble_hcl')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 9000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const stageIdx = computed(() => Math.min(2, Math.floor(p.value * 3)))
const info = computed(() => reagents.find((r) => r.key === reagent.value)!)
const bubbleOpacity = computed(() => (info.value.ok ? 0.35 + 0.65 * p.value : 0.18))
const cloudy = computed(() => info.value.ok && stageIdx.value === 2)

function stopRaf() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  last = 0
}
function tick(now: number) {
  if (!playing.value) return
  if (!last) last = now
  const dt = Math.min(100, now - last)
  last = now
  progress.value = (progress.value + scalePlaybackDelta(dt, playbackSpeed.value) / (CYCLE_MS / 100)) % 100
  raf = requestAnimationFrame(tick)
}
function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopRaf()
    return
  }
  playing.value = true
  last = 0
  raf = requestAnimationFrame(tick)
}
function setReagent(r: Reagent) {
  reagent.value = r
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  reagent.value = 'marble_hcl'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9-lab">
    <div class="head">
      <span class="title">二氧化碳的实验室制取与性质验证</span>
      <span class="sub">选择试剂组合判断正误，播放「制气→验满→通石灰水」流程</span>
    </div>

    <div class="picks">
      <button v-for="r in reagents" :key="r.key" type="button" :class="{ on: reagent === r.key }" @click="setReagent(r.key)">
        {{ r.label }}
      </button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 390" role="img" aria-label="二氧化碳固液不加热发生装置、向上排空气收集、验满与澄清石灰水验证交互动画">
      <rect x="0" y="0" width="660" height="390" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">CO₂ 制取与验证 · {{ info.label }}</text>
      <text x="630" y="42" text-anchor="end" :class="info.ok ? 'jc-good' : 'jc-bad'" font-size="11.5">
        {{ info.ok ? '试剂选择正确 ✓' : '试剂选择错误 ✗' }}
      </text>

      <rect x="14" y="70" width="632" height="228" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="10.5">发生装置：固液不加热型（长颈漏斗下端须伸入液面以下形成液封）</text>

      <path d="M78 124 L78 248 Q78 264 94 264 L188 264 Q204 264 204 248 L204 124" class="jc-glass" />
      <line x1="68" y1="124" x2="214" y2="124" class="jc-line-accent" />
      <path d="M120 102 L120 178 M110 178 L130 178" class="jc-line-accent" />
      <rect x="108" y="90" width="24" height="14" rx="3" class="jc-fill-accent" />
      <text x="142" y="100" class="jc-muted" font-size="9">稀盐酸</text>
      <rect x="82" y="228" width="118" height="32" class="jc-water" />
      <rect v-if="reagent !== 'na2co3_hcl'" x="94" y="238" width="20" height="18" rx="3" class="jc-fill-warn" />
      <rect v-if="reagent !== 'na2co3_hcl'" x="128" y="240" width="20" height="16" rx="3" class="jc-fill-warn" />
      <text x="141" y="220" text-anchor="middle" :class="info.ok ? 'jc-good' : 'jc-bad'" font-size="9">
        {{ reagent === 'na2co3_hcl' ? 'Na₂CO₃ 粉末' : '大理石 / 石灰石' }}
      </text>
      <circle v-for="i in 6" :key="i" :cx="98 + i * 15" :cy="226 - ((p * 4 + i * 0.17) % 1) * 76" r="2.8" class="jc-fill-accent" :opacity="bubbleOpacity" />
      <path d="M204 144 Q244 144 250 172 L250 214" class="jc-line-accent" />

      <path d="M250 172 Q290 172 296 198" class="jc-line-accent" />
      <path d="M282 132 L282 258 Q282 272 296 272 L354 272 Q368 272 368 258 L368 132" class="jc-glass" />
      <line x1="272" y1="132" x2="378" y2="132" class="jc-line-accent" />
      <rect x="286" y="162" width="78" height="106" class="jc-oxygen" :opacity="0.15 + 0.55 * p" />
      <text x="325" y="292" text-anchor="middle" class="jc-muted" font-size="9.5">向上排空气法收集</text>
      <text x="325" y="120" text-anchor="middle" class="jc-accent" font-size="9">CO₂ 密度比空气大</text>

      <g v-if="stageIdx >= 1">
        <line x1="296" y1="122" x2="352" y2="106" class="jc-line-warn" />
        <path v-if="info.ok" d="M352 106 Q360 96 366 108 Q360 114 352 106 Z" class="jc-fill-warn" />
        <text x="325" y="316" text-anchor="middle" :class="info.ok ? 'jc-good' : 'jc-muted'" font-size="9.5">
          {{ stageIdx === 1 ? '验满：燃着木条放瓶口熄灭' : '已验满' }}
        </text>
      </g>

      <path d="M368 216 Q412 216 418 236" class="jc-line-accent" />
      <path d="M432 206 L432 264 Q432 276 446 276 L502 276 Q516 276 516 264 L516 206" class="jc-glass" />
      <line x1="424" y1="206" x2="524" y2="206" class="jc-line-accent" />
      <rect x="436" y="238" width="76" height="34" :class="cloudy ? 'jc-fill-warn' : 'jc-water'" :opacity="cloudy ? 0.75 : 0.9" />
      <text x="474" y="296" text-anchor="middle" :class="cloudy ? 'jc-warn' : 'jc-muted'" font-size="9.5">
        {{ cloudy ? '石灰水变浑浊 ✓' : '澄清石灰水' }}
      </text>
      <text x="474" y="316" text-anchor="middle" class="jc-txt" font-size="9">CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O</text>

      <rect x="540" y="106" width="98" height="164" rx="10" class="jc-panel" />
      <text x="552" y="130" class="jc-accent" font-size="10.5">流程</text>
      <g v-for="(s, i) in stages" :key="s">
        <rect x="548" :y="144 + i * 38" width="82" height="30" rx="7" :class="stageIdx === i ? 'jc-chip on' : 'jc-chip'" />
        <text x="589" :y="164 + i * 38" text-anchor="middle" :class="stageIdx === i ? 'jc-accent' : 'jc-txt'" font-size="10.5">{{ i + 1 }}. {{ s }}</text>
      </g>

      <rect x="14" y="310" width="632" height="66" rx="10" class="jc-panel-alt" />
      <text x="28" y="332" class="jc-accent" font-size="10.5">反应原理与试剂判断</text>
      <text x="28" y="352" class="jc-txt" font-size="10.5">CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑　|　CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O</text>
      <text x="28" y="368" :class="info.ok ? 'jc-good' : 'jc-bad'" font-size="10">{{ info.reason }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · {{ info.ok ? '正确' : '错误' }} · {{ stages[stageIdx] }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="info.ok ? 'ok' : 'bad'"><b>判断：</b><span>{{ info.ok ? '正确。' : '错误。' }}{{ info.reason }}。</span></div>
    <div class="note">收集 CO₂ 用向上排空气法而不用排水法，因为 CO₂ 能溶于水且密度比空气大；验满时将燃着的木条放在集气瓶口（不能伸入瓶内），木条熄灭说明已满；检验 CO₂ 用澄清石灰水，不用燃着木条（氮气也能使其熄灭）。</div>
  </div>
</template>
