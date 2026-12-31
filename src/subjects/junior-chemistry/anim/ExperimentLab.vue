<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type OpKey = 'solid' | 'pour' | 'heat' | 'filter' | 'read'
const ops: { key: OpKey; label: string; right: string; wrong: string; warning: string }[] = [
  { key: 'solid', label: '取用固体', right: '一横二放三慢竖：试管横放，药匙或纸槽送至底部，再慢慢竖起', wrong: '直接竖直投入块状固体，易砸破试管底部', warning: '块状固体不可直接投入直立试管；粉末用药匙或纸槽。' },
  { key: 'pour', label: '倾倒液体', right: '瓶塞倒放、标签向手心、瓶口紧挨试管口缓缓倒入', wrong: '瓶塞正放污染试剂、标签朝外残液腐蚀标签、瓶口悬空洒漏', warning: '取下的瓶塞必须倒放在桌面上，防止污染试剂和腐蚀桌面。' },
  { key: 'heat', label: '加热', right: '试管夹夹在中上部，先预热再集中用外焰加热，管口不朝向自己或他人', wrong: '管口朝向人、用焰心加热或试管外壁有水，易引起炸裂或伤人', warning: '加热时试管与桌面约成 45°，液体体积不超过试管容积的 1/3。' },
  { key: 'filter', label: '过滤', right: '一贴二低三靠：滤纸紧贴漏斗、液面低于滤纸、烧杯嘴靠玻璃棒等', wrong: '直接倾倒不使用玻璃棒，或液面高于滤纸边缘使滤液浑浊', warning: '过滤只能除去不溶性杂质，不能除去溶解在水中的物质。' },
  { key: 'read', label: '量筒读数', right: '量筒放平稳，视线与量筒内液体凹液面的最低处保持水平', wrong: '俯视读数偏大、仰视读数偏小（实际量取则相反）', warning: '量筒只能用来量度液体体积，不能加热，也不能作反应容器。' }
]

const op = ref<OpKey>('solid')
const demo = ref<'right' | 'wrong'>('right')
const judged = ref(false)
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6000
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const info = computed(() => ops.find((o) => o.key === op.value)!)
const isRight = computed(() => demo.value === 'right')
const tubeAngle = computed(() => (isRight.value ? -78 + 78 * p.value : 0))
const pourAngle = computed(() => (isRight.value ? -18 - 34 * p.value : -46))
const eyeY = computed(() => (isRight.value ? 172 : 152 + 40 * p.value))
const flameY = computed(() => 250 - 4 * Math.sin(p.value * 18))
const liquidTop = computed(() => 136 + 24 * p.value)

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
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
function setOp(k: OpKey) {
  op.value = k
  judged.value = false
  progress.value = 0
}
function setDemo(d: 'right' | 'wrong') {
  demo.value = d
  judged.value = false
}
function reset() {
  playing.value = false
  stopRaf()
  op.value = 'solid'
  demo.value = 'right'
  judged.value = false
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
      <span class="title">化学实验基本操作与科学探究</span>
      <span class="sub">切换操作、点击判断正误，并播放规范操作动画</span>
    </div>

    <div class="picks">
      <button v-for="o in ops" :key="o.key" type="button" :class="{ on: op === o.key }" @click="setOp(o.key)">
        {{ o.label }}
      </button>
    </div>
    <div class="picks">
      <button type="button" :class="{ on: demo === 'right' }" @click="setDemo('right')">规范演示</button>
      <button type="button" :class="{ on: demo === 'wrong' }" @click="setDemo('wrong')">错误演示</button>
      <button type="button" :class="{ on: judged, good: isRight, bad: !isRight }" @click="judged = true">判断正误</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 380" role="img" aria-label="固体取用、液体倾倒、加热、过滤和量筒读数规范操作交互动画">
      <rect x="0" y="0" width="660" height="380" fill="var(--jc9-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">{{ info.label }} · {{ isRight ? '规范操作' : '错误操作' }}</text>
      <text x="630" y="42" text-anchor="end" :class="isRight ? 'jc-good' : 'jc-bad'" font-size="11.5">
        {{ judged ? (isRight ? '判断：正确 ✓' : '判断：错误 ✗') : '点击「判断正误」核对' }}
      </text>

      <rect x="14" y="70" width="418" height="236" rx="12" class="jc-stage" />
      <text x="28" y="92" class="jc-muted" font-size="11">操作演示（播放展示规范动作）</text>

      <g v-if="op === 'solid'">
        <g :transform="`rotate(${tubeAngle} 225 232)`">
          <path d="M180 170 L180 250 Q180 268 198 268 L252 268 Q270 268 270 250 L270 170" class="jc-glass" />
          <line x1="170" y1="170" x2="280" y2="170" class="jc-line-accent" />
        </g>
        <rect x="112" y="204" width="46" height="10" rx="4" :class="isRight ? 'jc-fill-good' : 'jc-fill-bad'" />
        <text x="135" y="194" text-anchor="middle" class="jc-muted" font-size="9.5">药匙 / 镊子</text>
        <circle :cx="isRight ? 200 + 26 * p : 225" :cy="isRight ? 180 + 56 * p : 214" r="6" class="jc-fill-warn" />
        <text x="225" y="320" text-anchor="middle" class="jc-txt" font-size="10.5">
          {{ isRight ? '一横二放三慢竖，固体缓缓滑至管底' : '直接投入：易砸破试管底部' }}
        </text>
      </g>

      <g v-else-if="op === 'pour'">
        <g :transform="`rotate(${pourAngle} 150 196)`">
          <rect x="94" y="168" width="56" height="94" rx="8" class="jc-fill-accent" />
          <rect x="104" y="192" width="36" height="58" rx="3" class="jc-water" />
          <rect x="108" y="158" width="28" height="12" rx="3" class="jc-fill-warn" />
        </g>
        <rect :x="isRight ? 228 : 252" y="124" width="22" height="8" rx="2" class="jc-fill-warn" />
        <text x="239" y="116" text-anchor="middle" class="jc-muted" font-size="9">瓶塞{{ isRight ? '倒放' : '正放' }}</text>
        <g transform="rotate(-14 310 210)">
          <path d="M288 178 L288 274 Q288 290 304 290 L328 290 Q344 290 344 274 L344 178" class="jc-glass" />
          <line x1="280" y1="178" x2="352" y2="178" class="jc-line-accent" />
          <rect x="292" :y="276 - 30 * p" width="48" :height="30 * p" class="jc-water" />
        </g>
        <text x="225" y="320" text-anchor="middle" class="jc-txt" font-size="10.5">
          {{ isRight ? '瓶塞倒放 · 标签向手心 · 瓶口紧挨' : '瓶塞正放 · 标签朝外 · 瓶口悬空' }}
        </text>
      </g>

      <g v-else-if="op === 'heat'">
        <g :transform="`rotate(${isRight ? -30 : 12} 225 200)`">
          <path d="M172 140 L172 240 Q172 254 188 254 L262 254 Q278 254 278 240 L278 140" class="jc-glass" />
          <line x1="164" y1="140" x2="286" y2="140" class="jc-line-accent" />
          <rect x="176" :y="244 - 44 * clamp01(p * 1.5)" width="98" :height="44 * clamp01(p * 1.5)" class="jc-water" />
        </g>
        <rect x="210" y="174" width="30" height="10" rx="3" class="jc-fill-warn" />
        <path :d="`M206 ${flameY} Q225 ${flameY - 40} 244 ${flameY} Q225 ${flameY + 10} 206 ${flameY} Z`" class="jc-fire" />
        <rect x="202" y="256" width="46" height="24" rx="5" class="jc-fill-warn" />
        <text x="225" y="320" text-anchor="middle" class="jc-txt" font-size="10.5">
          {{ isRight ? '试管夹夹中上部 · 外焰加热 · 管口不朝人' : '管口朝向人 / 焰心加热：危险' }}
        </text>
      </g>

      <g v-else-if="op === 'filter'">
        <path d="M160 128 L244 128 L214 198 L190 198 Z" class="jc-glass" />
        <path d="M168 134 L236 134 L210 190 L194 190 Z" class="jc-fill-accent" :opacity="isRight ? 0.3 : 0.12" />
        <line x1="198" y1="198" x2="198" y2="256" :class="isRight ? 'jc-line-accent' : 'jc-line-muted'" />
        <path d="M152 250 L152 286 Q152 294 162 294 L238 294 Q248 294 248 286 L248 250" class="jc-glass" />
        <rect x="156" y="268" width="88" height="24" class="jc-water" />
        <line v-if="isRight" x1="110" y1="120" x2="206" y2="164" class="jc-line-warn" />
        <rect v-else x="146" y="112" width="60" height="16" rx="3" class="jc-fill-bad" />
        <circle v-for="i in 5" :key="i" :cx="176 + i * 8" :cy="144 + 26 * p" r="2.5" class="jc-dot-warn" />
        <text x="225" y="320" text-anchor="middle" class="jc-txt" font-size="10.5">
          {{ isRight ? '一贴二低三靠，玻璃棒引流' : '无玻璃棒 / 液面高于滤纸边缘' }}
        </text>
      </g>

      <g v-else>
        <path d="M186 108 L186 278 Q186 290 198 290 L252 290 Q264 290 264 278 L264 108" class="jc-glass" />
        <line x1="178" y1="108" x2="272" y2="108" class="jc-line-accent" />
        <rect x="190" y="156" width="70" height="132" class="jc-water" />
        <path d="M190 156 Q225 168 260 156" class="jc-line-accent" />
        <path d="M342 128 L380 172 M342 128 L380 152" class="jc-line-muted" />
        <circle cx="348" :cy="eyeY" r="7" class="jc-fill-accent" />
        <line x1="322" y1="156" x2="266" y2="156" :class="isRight ? 'jc-line-good' : 'jc-line-bad'" />
        <text x="225" y="320" text-anchor="middle" class="jc-txt" font-size="10.5">
          {{ isRight ? '视线与凹液面最低处保持水平' : '仰视 / 俯视会造成读数误差' }}
        </text>
      </g>

      <rect x="446" y="70" width="200" height="236" rx="12" class="jc-panel" />
      <text x="460" y="94" class="jc-accent" font-size="12">操作要点与警示</text>
      <rect x="458" y="108" width="176" height="42" rx="9" :class="isRight ? 'jc-fill-good' : 'jc-fill-bad'" />
      <text x="546" y="134" text-anchor="middle" :class="isRight ? 'jc-good' : 'jc-bad'" font-size="12" font-weight="700">
        {{ isRight ? '规范操作 ✓' : '错误操作 ✗' }}
      </text>
      <text x="460" y="176" class="jc-title" font-size="10.5">{{ isRight ? '规范做法' : '错误后果' }}</text>
      <text x="460" y="196" class="jc-txt" font-size="10.5">{{ isRight ? info.right.slice(0, 16) : info.wrong.slice(0, 16) }}</text>
      <text x="460" y="214" class="jc-txt" font-size="10.5">{{ isRight ? info.right.slice(16, 32) : info.wrong.slice(16, 32) }}</text>
      <text x="460" y="244" class="jc-warn" font-size="10.5">安全警示</text>
      <text x="460" y="264" class="jc-muted" font-size="10">{{ info.warning.slice(0, 16) }}</text>
      <text x="460" y="280" class="jc-muted" font-size="10">{{ info.warning.slice(16, 32) }}</text>
      <text x="460" y="296" class="jc-muted" font-size="10">{{ info.warning.slice(32, 48) }}</text>

      <rect x="14" y="318" width="632" height="48" rx="10" class="jc-panel-alt" />
      <text x="28" y="340" class="jc-accent" font-size="10.5">探究步骤</text>
      <text x="28" y="358" class="jc-txt" font-size="11">提出问题 → 猜想与假设 → 设计实验 → 观察记录 → 分析与论证 → 反思评价</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ info.label }} · {{ isRight ? '规范' : '错误' }} · {{ judged ? (isRight ? '正确' : '错误') : '待判断' }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="isRight ? 'ok' : 'bad'">
      <b>{{ isRight ? '规范要点：' : '错误警示：' }}</b>
      <span>{{ isRight ? info.right : info.wrong }}。{{ info.warning }}</span>
    </div>
    <div class="note">实验安全：不手摸、不凑近闻、不品尝药品；闻气味用手轻轻扇闻。酒精灯用火柴点燃，用灯帽盖灭，不可用嘴吹灭；若不慎打翻酒精灯着火，立即用湿抹布盖灭。</div>
  </div>
</template>
