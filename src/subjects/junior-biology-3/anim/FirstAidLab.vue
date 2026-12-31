<script setup lang="ts">
import { computed, ref } from 'vue'

type Med = 'rx' | 'otc' | 'antibiotic'
type Scene = 'cpr' | 'drown' | 'burn'
type CprPhase = 'compress' | 'breathe'

const meds: { key: Med; label: string; title: string; lines: string[] }[] = [
  {
    key: 'rx',
    label: '处方药 Rx',
    title: '处方药（Rx）',
    lines: ['必须凭执业医师处方购买', '按医嘱服用，不能自行增减', '如部分抗生素、注射剂等']
  },
  {
    key: 'otc',
    label: '非处方药 OTC',
    title: '非处方药（OTC）',
    lines: ['不需处方即可购买，分甲、乙类', '按说明书的用法用量与禁忌使用', '阅读有效期、适应症与不良反应']
  },
  {
    key: 'antibiotic',
    label: '抗生素',
    title: '不滥用抗生素',
    lines: ['抗生素只对细菌引起的疾病有效', '对病毒引起的感冒、流感无效', '滥用会使细菌产生耐药性，须遵医嘱']
  }
]
const scenes: { key: Scene; label: string; title: string }[] = [
  { key: 'cpr', label: '心跳骤停（CPR）', title: '胸外心脏按压 + 人工呼吸' },
  { key: 'drown', label: '溺水', title: '先开放气道，不先控水' },
  { key: 'burn', label: '烫伤', title: '立即用流动冷水冲洗' }
]
const cprPhases: { key: CprPhase; label: string }[] = [
  { key: 'compress', label: '按压 30 次' },
  { key: 'breathe', label: '人工呼吸 2 次' }
]

const med = ref<Med>('otc')
const scene = ref<Scene>('cpr')
const cprPhase = ref<CprPhase>('compress')

const activeMed = computed(() => meds.find((m) => m.key === med.value)!)
const activeScene = computed(() => scenes.find((s) => s.key === scene.value)!)
const depth = computed(() => (cprPhase.value === 'compress' ? 5.5 : 0))
const phaseTip = computed(() =>
  cprPhase.value === 'compress'
    ? '成人按压频率 100~120 次/分，深度至少 5 厘米，按压部位在胸骨下段。'
    : '每按压 30 次吹气 2 次（30:2），吹气前仰头举颏开放气道，见胸廓隆起即可。'
)
const phaseLines = computed(() => [phaseTip.value.slice(0, 26), phaseTip.value.slice(26)])

function setScene(s: Scene) {
  scene.value = s
}
function reset() {
  med.value = 'otc'
  scene.value = 'cpr'
  cprPhase.value = 'compress'
}
</script>

<template>
  <div class="player jb3-player">
    <div class="head">
      <span class="title">用药与急救：安全用药与心肺复苏</span>
      <span class="sub">切换用药类型和急救场景，掌握 Rx / OTC、30:2 与溺水、烫伤处置</span>
    </div>

    <div class="picks">
      <button v-for="m in meds" :key="m.key" type="button" :class="{ on: med === m.key }" @click="med = m.key">
        {{ m.label }}
      </button>
      <button v-for="s in scenes" :key="s.key" type="button" :class="{ on: scene === s.key }" @click="setScene(s.key)">
        {{ s.label }}
      </button>
    </div>
    <div v-if="scene === 'cpr'" class="picks">
      <button v-for="p in cprPhases" :key="p.key" type="button" :class="{ on: cprPhase === p.key }" @click="cprPhase = p.key">
        {{ p.label }}
      </button>
    </div>

    <svg viewBox="0 0 660 420" role="img" aria-label="安全用药要点与心肺复苏、溺水、烫伤现场急救示意图">
      <rect x="0" y="0" width="660" height="420" fill="var(--jb3-bg)" />
      <defs>
        <marker id="aid-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--jb3-accent)" />
        </marker>
      </defs>

      <!-- 通用流程条 -->
      <rect x="14" y="14" width="632" height="44" rx="10" class="banner" />
      <text x="28" y="41" class="accent" font-size="10.5">急救通用顺序：</text>
      <text x="126" y="41" class="txt" font-size="10">① 确认现场安全 → ② 呼救并拨打 120 → ③ 现场科学处置（先救命，后治伤）</text>

      <!-- 左：安全用药 -->
      <rect x="14" y="70" width="286" height="234" rx="12" class="panel" />
      <text x="28" y="92" class="accent" font-size="12">安全用药</text>
      <!-- 药箱 -->
      <rect x="34" y="112" width="94" height="72" rx="8" class="box" />
      <rect x="66" y="102" width="30" height="12" rx="4" class="box-handle" />
      <line x1="81" y1="128" x2="81" y2="168" class="cross" />
      <line x1="61" y1="148" x2="101" y2="148" class="cross" />
      <text x="81" y="204" text-anchor="middle" class="title-txt" font-size="10.5">{{ activeMed.title }}</text>
      <g v-for="(line, i) in activeMed.lines" :key="i">
        <circle cx="40" cy="228 + i * 22" r="3" class="bullet" />
        <text x="50" y="232 + i * 22" class="txt" font-size="9.5">{{ line }}</text>
      </g>
      <text x="28" y="294" class="muted" font-size="9">用药前仔细阅读说明书，关注有效期与禁忌</text>

      <!-- 右：急救场景 -->
      <rect x="312" y="70" width="334" height="234" rx="12" class="panel" />
      <text x="326" y="92" class="accent" font-size="12">{{ activeScene.title }}</text>

      <!-- CPR 场景 -->
      <g v-if="scene === 'cpr'">
        <!-- 平躺的人 -->
        <path d="M340 182 Q368 170 402 176 L468 176 Q482 176 490 184 L520 184" class="person" />
        <circle cx="330" cy="178" r="14" class="person" />
        <path d="M456 180 L472 226 L496 226" class="person" />
        <path d="M520 184 L538 224 L556 224" class="person" />
        <rect x="326" y="196" width="242" height="14" rx="7" class="ground" />
        <!-- 按压位置与深度 -->
        <circle cx="438" cy="176" r="8" :class="cprPhase === 'compress' ? 'press-on' : 'press'" />
        <path v-if="cprPhase === 'compress'" d="M438 134 L438 164" class="press-arrow" marker-end="url(#aid-arrow)" />
        <text x="438" y="124" text-anchor="middle" :class="cprPhase === 'compress' ? 'rose' : 'muted'" font-size="9.5">
          胸骨下段 · 深度≥5 cm
        </text>
        <rect x="326" y="228" width="60" :height="depth * 6" rx="4" class="depth-bar" />
        <text x="394" y="244" class="txt" font-size="9.5">100~120 次/分</text>
        <text x="394" y="262" :class="cprPhase === 'breathe' ? 'cyan' : 'txt'" font-size="9.5">按压 30 次 : 吹气 2 次（30:2）</text>
        <text x="326" y="278" class="title-txt" font-size="9">{{ phaseLines[0] }}</text>
        <text x="326" y="294" class="title-txt" font-size="9">{{ phaseLines[1] }}</text>
      </g>

      <!-- 溺水场景 -->
      <g v-else-if="scene === 'drown'">
        <path d="M326 218 Q400 208 470 218 Q540 228 632 218 L632 266 L326 266 Z" class="water" />
        <circle cx="452" cy="168" r="15" class="person" />
        <path d="M452 184 L452 224 M452 194 L418 206 M452 194 L486 206" class="person" />
        <path d="M452 166 Q470 146 488 160" class="airway" marker-end="url(#aid-arrow)" />
        <text x="490" y="156" class="cyan" font-size="9.5">仰头举颏，开放气道</text>
        <text x="326" y="126" class="txt" font-size="9.8">① 迅速脱离水体，清理口鼻异物与污物</text>
        <text x="326" y="146" class="txt" font-size="9.8">② 保持呼吸道通畅；无呼吸心跳立即 CPR</text>
        <rect x="326" y="278" width="306" height="20" rx="6" class="warn" />
        <text x="336" y="292" class="rose" font-size="9.5">切勿先控水倒水，以免延误开放气道与复苏</text>
      </g>

      <!-- 烫伤场景 -->
      <g v-else>
        <rect x="340" y="122" width="30" height="60" rx="6" class="tap" />
        <path d="M370 152 L402 152 L402 164" class="tap" />
        <path d="M402 170 Q396 194 402 214 M410 170 Q404 194 410 214 M418 170 Q412 194 418 214" class="water-flow" />
        <path d="M418 216 Q452 206 482 218 L532 218" class="person" />
        <circle cx="552" cy="216" r="8" class="burn-spot" />
        <text x="336" y="268" class="txt" font-size="9.8">立即用流动冷水冲洗烫伤部位（约 15~30 分钟）</text>
        <text x="336" y="288" class="title-txt" font-size="9.5">不要涂抹牙膏、酱油等，勿强行撕脱粘连衣物</text>
      </g>

      <!-- 底部 -->
      <rect x="14" y="316" width="632" height="90" rx="12" class="panel" />
      <text x="28" y="340" class="accent" font-size="10.5">现场判断与要点</text>
      <text x="28" y="364" class="txt" font-size="10">
        心跳骤停：先判断意识与呼吸，呼救 120 后立即按压，成人 100~120 次/分、深度至少 5 厘米，按压与人工呼吸 30:2。
      </text>
      <text x="28" y="388" class="muted" font-size="9.5">
        安全用药：处方药凭处方、非处方药按说明书；抗生素只对细菌有效，不能自行滥用或随意停药。
      </text>
    </svg>

    <div class="picks controls">
      <button type="button" @click="reset">重置</button>
      <span class="readout">{{ activeMed.label }} · {{ activeScene.label }}<template v-if="scene === 'cpr'"> · {{ cprPhase === 'compress' ? '按压30次' : '吹气2次' }}</template></span>
    </div>

    <div class="row"><b>判读：</b><span>{{ activeMed.lines[0] }}；{{ scene === 'cpr' ? phaseTip : activeScene.title + '。' }}</span></div>
    <div class="note">急救时先确保自身与伤者安全，及时拨打 120；心肺复苏应持续进行直到专业急救人员接手或伤者恢复自主呼吸和心跳。</div>
  </div>
</template>

<style scoped>
.panel { fill: var(--jb3-panel-alt); stroke: var(--jb3-border); stroke-width: 1.2; }
.banner { fill: var(--jb3-bg); stroke: var(--jb3-border); stroke-width: 1; }
.txt { fill: var(--jb3-text); }
.muted { fill: var(--jb3-muted); }
.accent { fill: var(--jb3-accent); }
.cyan { fill: var(--jb3-cyan); }
.title-txt { fill: var(--jb3-title); }
.rose { fill: var(--jb3-rose); }
.box { fill: var(--jb3-white); stroke: var(--jb3-accent-strong); stroke-width: 2; }
.box-handle { fill: var(--jb3-panel); stroke: var(--jb3-accent-strong); stroke-width: 1.6; }
.cross { stroke: var(--jb3-rose); stroke-width: 5; stroke-linecap: round; }
.bullet { fill: var(--jb3-green); }
.person { fill: none; stroke: var(--jb3-organ-stroke); stroke-width: 5; stroke-linecap: round; }
.ground { fill: var(--jb3-soil); fill-opacity: 0.35; }
.press { fill: var(--jb3-muted); }
.press-on { fill: var(--jb3-rose); stroke: var(--jb3-white); stroke-width: 1.4; }
.press-arrow { stroke: var(--jb3-rose); stroke-width: 2.6; }
.depth-bar { fill: var(--jb3-amber); }
.water { fill: var(--jb3-water); fill-opacity: 0.4; }
.airway { fill: none; stroke: var(--jb3-cyan); stroke-width: 2.4; }
.warn { fill: var(--jb3-rose-deep); fill-opacity: 0.4; stroke: var(--jb3-rose); stroke-width: 1; }
.tap { fill: none; stroke: var(--jb3-muted); stroke-width: 4; stroke-linecap: round; }
.water-flow { fill: none; stroke: var(--jb3-water); stroke-width: 2.4; stroke-linecap: round; }
.burn-spot { fill: var(--jb3-rose); }
.controls { margin-top: 8px; }
</style>
