<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Defense = 'first' | 'second' | 'third'
type ImmuneType = 'innate' | 'specific'

const defenses: { key: Defense; label: string; name: string; detail: string }[] = [
  { key: 'first', label: '第一道防线', name: '皮肤和黏膜', detail: '阻挡病原体侵入，分泌物有杀菌作用；呼吸道黏膜上的纤毛能清扫异物。' },
  { key: 'second', label: '第二道防线', name: '杀菌物质和吞噬细胞', detail: '体液中的杀菌物质破坏病菌细胞壁，吞噬细胞包围、吞噬并消灭病原体。' },
  { key: 'third', label: '第三道防线', name: '免疫器官和免疫细胞', detail: '病原体（抗原）刺激免疫细胞产生抗体，抗体只针对特定抗原起作用。' }
]
const types: { key: ImmuneType; label: string; tip: string }[] = [
  { key: 'innate', label: '非特异性免疫', tip: '第一、二道防线生来就有，对多种病原体都有防御作用。' },
  { key: 'specific', label: '特异性免疫与疫苗', tip: '第三道防线后天形成，只针对某一特定病原体；接种疫苗属特异性免疫，也是保护易感人群。' }
]

const defense = ref<Defense>('first')
const immuneType = ref<ImmuneType>('innate')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()

const CYCLE_MS = 4200
let raf = 0
let last = 0

const activeDefense = computed(() => defenses.find((d) => d.key === defense.value)!)
const activeType = computed(() => types.find((t) => t.key === immuneType.value)!)
const focusX = computed(() => (defense.value === 'first' ? 118 : defense.value === 'second' ? 310 : 520))
const pathogenX = computed(() => {
  const span = defense.value === 'first' ? 74 : defense.value === 'second' ? 220 : 420
  return 44 + progress.value * span
})
const pathogenY = computed(() => 176 + Math.sin(progress.value * Math.PI * 3) * 16)
const phagocyteX = computed(() => (defense.value === 'second' ? 352 - progress.value * 55 : 330))
const antibodyOpacity = computed(() => (defense.value === 'third' || immuneType.value === 'specific' ? 0.5 + 0.5 * progress.value : 0.25))
const barrierBlocked = computed(() => defense.value === 'first' && progress.value > 0.72)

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
  progress.value += scalePlaybackDelta(dt, playbackSpeed.value) / CYCLE_MS
  if (progress.value >= 1) progress.value -= 1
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
function setDefense(d: Defense) {
  defense.value = d
  immuneType.value = d === 'third' ? 'specific' : 'innate'
  progress.value = 0
}
function setType(t: ImmuneType) {
  immuneType.value = t
  defense.value = t === 'specific' ? 'third' : 'first'
}
function reset() {
  playing.value = false
  stopRaf()
  defense.value = 'first'
  immuneType.value = 'innate'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">免疫与免疫规划：三道防线</span>
      <span class="sub">播放病原体入侵与三道防线应答，区分非特异性免疫和特异性免疫</span>
    </div>

    <div class="picks">
      <button v-for="d in defenses" :key="d.key" type="button" :class="{ on: defense === d.key }" @click="setDefense(d.key)">
        {{ d.label }}
      </button>
      <button v-for="t in types" :key="t.key" type="button" :class="{ on: immuneType === t.key }" @click="setType(t.key)">
        {{ t.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="人体三道防线阻挡病原体、吞噬细胞与抗体作用示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />
      <defs>
        <marker id="imm-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-rose)" />
        </marker>
      </defs>

      <!-- 三道防线区 -->
      <rect x="14" y="14" width="204" height="286" rx="12" class="panel" :class="{ focus: defense === 'first' }" />
      <rect x="228" y="14" width="204" height="286" rx="12" class="panel" :class="{ focus: defense === 'second' }" />
      <rect x="442" y="14" width="204" height="286" rx="12" class="panel" :class="{ focus: defense === 'third' }" />

      <text x="116" y="38" text-anchor="middle" class="accent" font-size="11">第一道防线</text>
      <text x="116" y="56" text-anchor="middle" class="title-txt" font-size="10">皮肤和黏膜</text>
      <text x="330" y="38" text-anchor="middle" class="accent" font-size="11">第二道防线</text>
      <text x="330" y="56" text-anchor="middle" class="title-txt" font-size="10">杀菌物质与吞噬细胞</text>
      <text x="544" y="38" text-anchor="middle" class="accent" font-size="11">第三道防线</text>
      <text x="544" y="56" text-anchor="middle" class="title-txt" font-size="10">免疫器官与免疫细胞</text>

      <!-- 第一道：皮肤屏障 -->
      <rect x="144" y="78" width="24" height="184" rx="6" class="skin" />
      <path d="M144 96 Q156 88 168 96 M144 132 Q156 124 168 132 M144 168 Q156 160 168 168 M144 204 Q156 196 168 204 M144 240 Q156 232 168 240" class="skin-fold" />
      <text x="156" y="280" text-anchor="middle" class="txt" font-size="9">皮肤 / 黏膜屏障</text>
      <path v-if="barrierBlocked" d="M132 176 L118 162 M132 162 L118 176" class="block-mark" />
      <text x="116" y="298" text-anchor="middle" :class="barrierBlocked ? 'green' : 'muted'" font-size="9">
        {{ barrierBlocked ? '被阻挡在体外' : '阻挡、清扫病原体' }}
      </text>

      <!-- 第二道：吞噬细胞与杀菌物质 -->
      <circle :cx="phagocyteX" cy="176" r="26" class="phagocyte" />
      <circle :cx="phagocyteX" cy="176" r="12" class="phagocyte-core" />
      <text x="330" y="232" text-anchor="middle" class="txt" font-size="9.5">吞噬细胞包围、吞噬病菌</text>
      <circle cx="264" cy="118" r="3" class="lysozyme" />
      <circle cx="300" cy="106" r="3" class="lysozyme" />
      <circle cx="380" cy="120" r="3" class="lysozyme" />
      <circle cx="406" cy="144" r="3" class="lysozyme" />
      <text x="330" y="282" text-anchor="middle" class="muted" font-size="9">溶菌酶等杀菌物质破坏病菌</text>

      <!-- 第三道：抗原抗体 -->
      <circle cx="544" cy="150" r="30" class="immune-cell" />
      <circle cx="544" cy="150" r="12" class="nucleus" />
      <text x="544" y="204" text-anchor="middle" class="txt" font-size="9.5">免疫细胞产生抗体</text>
      <g :opacity="antibodyOpacity">
        <path d="M492 220 l-7 -10 m7 10 l7 -10 m-7 10 l0 -14" class="antibody" />
        <path d="M544 228 l-7 -10 m7 10 l7 -10 m-7 10 l0 -14" class="antibody" />
        <path d="M592 220 l-7 -10 m7 10 l7 -10 m-7 10 l0 -14" class="antibody" />
      </g>
      <text x="544" y="256" text-anchor="middle" class="cyan" font-size="9.5">抗体 + 特定抗原</text>
      <text x="544" y="282" text-anchor="middle" class="muted" font-size="9">疫苗：减毒或失活病原体</text>

      <!-- 入侵病原体及前进箭头 -->
      <path d="M40 176 L178 176" class="invade" marker-end="url(#imm-arrow)" :opacity="defense === 'first' ? 0.45 : 0.9" />
      <g :transform="`translate(${pathogenX.toFixed(1)} ${pathogenY.toFixed(1)})`">
        <circle cx="0" cy="0" r="9" class="pathogen" />
        <path d="M-9 0 L9 0 M0 -9 L0 9 M-6 -6 L6 6 M-6 6 L6 -6" class="pathogen-mark" />
      </g>
      <text x="40" y="146" class="rose" font-size="9.5">病原体</text>
      <circle :cx="focusX" :cy="92" r="4" class="focus-dot" />

      <!-- 下方说明与疫苗 -->
      <rect x="14" y="312" width="632" height="94" rx="12" class="panel" />
      <text x="28" y="336" class="accent" font-size="10.5">{{ activeDefense.label }} · {{ activeDefense.name }}</text>
      <text x="28" y="358" class="txt" font-size="10">{{ activeDefense.detail }}</text>
      <text x="28" y="380" class="title-txt" font-size="10">{{ activeType.label }}：{{ activeType.tip }}</text>
      <text x="28" y="398" class="muted" font-size="9.2">
        接种疫苗 = 输入抗原 → 免疫细胞产生抗体和记忆细胞，属特异性免疫、保护易感人群；抗体具有专一性。
      </text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress * 100 + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ activeDefense.label }} · {{ activeType.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row">
      <b>判读：</b><span>{{ activeType.tip }}</span>
    </div>
    <div class="note">第一、二道防线生来就有，属非特异性免疫；第三道防线后天获得，属特异性免疫。计划免疫（接种疫苗）是预防传染病最简便有效的措施之一。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.panel.focus { stroke: var(--jb3-accent-strong); stroke-width: 2.4; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.cyan { fill: var(--jb3-cyan); }
.green { fill: var(--jb3-green); }
.title-txt { fill: var(--jb3-title); }
.rose { fill: var(--jb3-rose); }
.skin { fill: var(--jb3-organ); stroke: var(--jb3-organ-stroke); stroke-width: 1.8; }
.skin-fold { fill: none; stroke: var(--jb3-organ-stroke); stroke-width: 1; }
.block-mark { stroke: var(--jb3-green); stroke-width: 3.5; stroke-linecap: round; }
.phagocyte { fill: var(--jb3-green); fill-opacity: 0.28; stroke: var(--jb3-green); stroke-width: 2.2; }
.phagocyte-core { fill: var(--jb3-green-deep); fill-opacity: 0.6; }
.lysozyme { fill: var(--jb3-amber); }
.immune-cell { fill: var(--jb3-purple); fill-opacity: 0.28; stroke: var(--jb3-purple); stroke-width: 2.2; }
.nucleus { fill: var(--jb3-purple); fill-opacity: 0.6; }
.antibody { fill: none; stroke: var(--jb3-cyan); stroke-width: 2.6; stroke-linecap: round; }
.invade { stroke: var(--jb3-rose); stroke-width: 1.6; stroke-dasharray: 5 4; }
.pathogen { fill: var(--jb3-rose); stroke: var(--jb3-rose-deep); stroke-width: 1.6; }
.pathogen-mark { stroke: var(--jb3-white); stroke-width: 1.4; }
.focus-dot { fill: var(--jb3-accent); }
</style>
