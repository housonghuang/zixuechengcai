<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'ironmaking' | 'rust' | 'antirust'
const views: { id: View; label: string }[] = [
  { id: 'ironmaking', label: '高炉炼铁' },
  { id: 'rust', label: '铁生锈探究' },
  { id: 'antirust', label: '防锈方法' }
]
interface Method {
  id: string
  name: string
  layer: string
  layerClass: string
  how: string
  principle: string
  example: string
  extra: string
}
const methods: Method[] = [
  { id: 'oil', name: '涂油', layer: '油膜', layerClass: 'jc-fill-warn', how: '在铁制品表面涂一层油', principle: '覆盖保护层，隔绝氧气和水', example: '自行车链条、机器零件', extra: '油膜易磨损，需定期重新涂抹' },
  { id: 'paint', name: '刷漆', layer: '防锈漆', layerClass: 'jc-fill-accent', how: '在铁栏杆、船体表面刷防锈漆', principle: '覆盖保护层，隔绝氧气和水', example: '铁栏杆、桥梁、船体', extra: '漆面破损后应及时补刷' },
  { id: 'zinc', name: '镀锌', layer: '锌镀层', layerClass: 'jc-fill-good', how: '在铁表面镀一层锌（白铁皮）', principle: '覆盖保护层；锌比铁活泼，镀层破损时锌先被腐蚀', example: '白铁皮水桶、镀锌钢管', extra: '镀层破损后仍能继续保护铁' },
  { id: 'steel', name: '制成不锈钢', layer: '铬、镍合金', layerClass: 'jc-fill-accent', how: '在铁中加入铬、镍等制成合金', principle: '改变金属的内部结构，增强抗腐蚀能力', example: '不锈钢餐具、医疗器械', extra: '属于改变金属内部结构的方法' },
  { id: 'dry', name: '保持干燥', layer: '干燥环境', layerClass: 'jc-fill-accent', how: '把铁制品放在干燥处，用后擦干', principle: '破坏铁生锈的条件（缺少水）', example: '菜刀用后擦干、铁锅烘干', extra: '同时保持表面洁净，避免酸、盐溶液接触' }
]

const view = ref<View>('ironmaking')
const methodId = ref('oil')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 6800
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const curMethod = computed(() => methods.find((m) => m.id === methodId.value)!)
const viewLabel = computed(() => views.find((v) => v.id === view.value)!.label)
const hasLayer = computed(() => ['oil', 'paint', 'zinc'].includes(methodId.value))
const plateClass = computed(() => {
  if (view.value !== 'antirust') return 'jc-fill-accent'
  if (methodId.value === 'dry') return p.value > 0.3 ? 'jc-fill-good' : 'jc-fill-accent'
  if (methodId.value === 'steel') return 'jc-fill-good'
  return 'jc-fill-accent'
})
const flow = computed(() => {
  const t = p.value
  return {
    ore: 130 + ((t * 0.9 + 0.1) % 1) * 120,
    gas: 130 - ((t * 0.9 + 0.3) % 1) * 34
  }
})
const layerY = computed(() => (hasLayer.value ? 142 + Math.sin(p.value * Math.PI * 4) * 0.6 : 142))
const layerGlow = computed(() => 1 - Math.min(0.6, p.value * 0.5))
const rustOpacity = computed(() => {
  if (view.value === 'rust') return 1
  if (view.value === 'antirust' && !hasLayer.value && methodId.value === 'steel') return 0
  return 0
})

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
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'ironmaking'
  methodId.value = 'oil'
  progress.value = 0
}
onBeforeUnmount(() => {
  playing.value = false
  stopRaf()
})
</script>

<template>
  <div class="player jc9d-lab">
    <div class="head">
      <span class="title">金属资源的利用和保护：炼铁与防锈</span>
      <span class="sub">切换高炉炼铁、铁生锈对比实验与防锈方法，播放观察反应流程与锈蚀过程</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.id" type="button" :class="{ on: view === v.id }" @click="view = v.id">{{ v.label }}</button>
    </div>
    <div v-if="view === 'antirust'" class="picks">
      <button v-for="m in methods" :key="m.id" type="button" :class="{ on: methodId === m.id }" @click="methodId = m.id">{{ m.name }}</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="高炉炼铁流程、铁生锈对比实验与防锈方法交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">金属资源的利用和保护：{{ viewLabel }}</text>
      <text x="630" y="42" text-anchor="end" class="jc-accent" font-size="11">{{ view === 'ironmaking' ? '3CO + Fe₂O₃ --高温--> 2Fe + 3CO₂' : view === 'rust' ? '铁与氧气、水共同作用' : curMethod.name }}</text>

      <g v-if="view === 'ironmaking'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="88" class="jc-muted" font-size="10.5">高炉炼铁：铁矿石、焦炭、石灰石从炉顶加入，热空气从下部进入</text>

        <rect x="190" y="96" width="80" height="14" rx="3" class="jc-chip" />
        <path d="M150 110 L310 110 L330 288 L130 288 Z" class="jc-panel-alt" />
        <text x="230" y="126" text-anchor="middle" class="jc-title" font-size="9.5">铁矿石 · 焦炭 · 石灰石</text>
        <circle
          v-for="i in 6"
          :key="i"
          :cx="168 + ((i * 23) % 120)"
          :cy="134 + ((p * 0.95 + i * 0.167) % 1) * 118"
          r="3.4"
          :class="i % 3 === 0 ? 'jc-dot-bad' : i % 3 === 1 ? 'jc-dot-warn' : 'jc-dot-good'"
        />
        <line x1="52" y1="262" x2="126" y2="262" class="jc-line-accent" />
        <polygon points="124,256 138,262 124,268" class="jc-arrow-warn" />
        <text x="40" y="250" class="jc-warn" font-size="9.5">热空气</text>
        <line x1="330" y1="140" x2="384" y2="140" class="jc-line-muted" />
        <circle v-for="i in 3" :key="i" :cx="342 + i * 12" :cy="flow.gas - i * 4" r="2.6" class="jc-dot-bad" />
        <text x="336" y="124" class="jc-bad" font-size="9">高炉煤气</text>
        <rect x="140" y="250" width="180" height="12" rx="5" class="jc-fill-accent" />
        <text x="230" y="260" text-anchor="middle" class="jc-title" font-size="8.5">炉渣</text>
        <rect x="140" y="268" width="180" height="15" rx="5" class="jc-fill-warn" />
        <text x="230" y="279" text-anchor="middle" class="jc-title" font-size="8.5">铁水（生铁）</text>
        <text x="28" y="308" class="jc-muted" font-size="9.5">焦炭燃烧提供热量并生成 CO；石灰石分解生成的 CaO 与杂质反应形成炉渣。</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">高炉炼铁原理</text>
        <text x="460" y="116" class="jc-title" font-size="10">① 提供热量与 CO</text>
        <text x="460" y="132" class="jc-txt" font-size="9">C + O₂ --点燃--> CO₂</text>
        <text x="460" y="147" class="jc-txt" font-size="9">CO₂ + C --高温--> 2CO</text>
        <text x="460" y="170" class="jc-title" font-size="10">② 还原氧化铁</text>
        <text x="460" y="188" class="jc-warn" font-size="9.5" font-weight="700">3CO + Fe₂O₃ --高温--> 2Fe + 3CO₂</text>
        <text x="460" y="208" class="jc-muted" font-size="9">CO 夺走氧化铁中的氧，发生还原反应</text>
        <rect x="458" y="220" width="176" height="88" rx="8" class="jc-callout" />
        <text x="468" y="238" class="jc-accent" font-size="10">要点</text>
        <text x="468" y="255" class="jc-muted" font-size="9">· 铁矿石：赤铁矿 Fe₂O₃、磁铁矿 Fe₃O₄</text>
        <text x="468" y="270" class="jc-muted" font-size="9">· CO 是还原剂，Fe₂O₃ 被还原</text>
        <text x="468" y="285" class="jc-muted" font-size="9">· 产物是生铁，含碳 2%~4.3%</text>
        <text x="468" y="300" class="jc-muted" font-size="9">· 尾气含 CO，需燃烧或回收处理</text>
      </g>

      <g v-else-if="view === 'rust'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="88" class="jc-muted" font-size="10.5">对比实验：铁钉与氧气、水同时接触才容易生锈</text>

        <g v-for="t in [{ x: 56, name: '① 干燥空气' }, { x: 190, name: '② 半浸蒸馏水' }, { x: 324, name: '③ 煮沸水+油' }]" :key="t.name">
          <rect :x="t.x" y="104" width="76" height="172" rx="36" class="jc-glass" />
          <text :x="t.x + 38" y="294" text-anchor="middle" class="jc-txt" font-size="9.5">{{ t.name }}</text>
        </g>

        <text x="94" y="264" text-anchor="middle" class="jc-muted" font-size="8.5">干燥剂</text>
        <circle v-for="i in 3" :key="i" :cx="76 + i * 18" :cy="272 - (i % 2) * 6" r="4" class="jc-dot-warn" />
        <rect x="92" y="150" width="8" height="96" rx="2" class="jc-fill-accent" />
        <text x="94" y="138" text-anchor="middle" class="jc-good" font-size="9">不生锈</text>

        <path d="M196 180 L196 240 Q196 272 228 272 Q260 272 260 240 L260 180 Z" class="jc-water" />
        <rect x="226" y="150" width="8" height="98" rx="2" :class="p > 0.28 ? 'jc-fill-bad' : 'jc-fill-accent'" />
        <g v-for="i in 7" :key="i">
          <circle :cx="214 + ((i * 17) % 34)" :cy="164 + i * 11" r="3.2" class="jc-dot-bad" :opacity="p > 0.1 + i * 0.11 ? 1 : 0.12" />
        </g>
        <text x="228" y="138" text-anchor="middle" class="jc-bad" font-size="9">生锈</text>

        <rect x="330" y="140" width="64" height="16" class="jc-fill-warn" />
        <text x="362" y="152" text-anchor="middle" class="jc-title" font-size="8">植物油</text>
        <path d="M330 156 L330 240 Q330 272 362 272 Q394 272 394 240 L394 156 Z" class="jc-water" />
        <rect x="360" y="190" width="8" height="66" rx="2" class="jc-fill-accent" />
        <text x="362" y="138" text-anchor="middle" class="jc-good" font-size="9">不生锈</text>
        <text x="28" y="312" class="jc-muted" font-size="9.5">②中铁钉一半浸在水中、一半露在空气中，与水和氧气同时接触，锈蚀最明显。</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">铁生锈的条件</text>
        <text x="460" y="116" class="jc-title" font-size="10">① 干燥空气中：不生锈</text>
        <text x="460" y="132" class="jc-muted" font-size="9">缺少水，铁不与水接触</text>
        <text x="460" y="154" class="jc-title" font-size="10">② 半浸水中：生锈</text>
        <text x="460" y="170" class="jc-muted" font-size="9">与氧气、水同时接触，锈蚀明显</text>
        <text x="460" y="192" class="jc-title" font-size="10">③ 浸没煮沸水中：不生锈</text>
        <text x="460" y="208" class="jc-muted" font-size="9">煮沸除去氧气，植物油隔绝空气</text>
        <rect x="458" y="220" width="176" height="88" rx="8" class="jc-callout" />
        <text x="468" y="238" class="jc-accent" font-size="10">结论</text>
        <text x="468" y="255" class="jc-muted" font-size="9">铁生锈是铁与氧气、水共同作用的结果</text>
        <text x="468" y="271" class="jc-muted" font-size="9">铁锈主要成分 Fe₂O₃·xH₂O，红棕色</text>
        <text x="468" y="287" class="jc-muted" font-size="9">铁锈疏松多孔，会加快铁的锈蚀</text>
        <text x="468" y="303" class="jc-muted" font-size="9">酸、盐溶液会加速铁生锈</text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="88" class="jc-muted" font-size="10.5">防锈原理：破坏铁生锈的条件（隔绝氧气和水，或改变内部结构）</text>

        <g v-for="i in 5" :key="i">
          <circle
            :cx="80 + i * 44"
            :cy="100 + ((p * 1.15 + i * 0.2) % 1) * 44"
            r="4"
            class="jc-dot-accent"
            :opacity="hasLayer || methodId === 'dry' ? (p > 0.1 + i * 0.1 ? 0.55 : 0) : 0.8"
          />
        </g>
        <text x="252" y="96" text-anchor="middle" class="jc-accent" font-size="9.5">水、氧气</text>

        <rect v-if="hasLayer" x="154" :y="layerY" width="132" height="12" rx="6" :class="curMethod.layerClass" :opacity="layerGlow" />
        <rect x="160" y="154" width="120" height="18" rx="4" :class="plateClass" />
        <text x="220" y="167" text-anchor="middle" class="jc-title" font-size="9.5">铁片</text>
        <text v-if="hasLayer" x="220" y="136" text-anchor="middle" class="jc-warn" font-size="9.5">{{ curMethod.layer }}</text>
        <text v-if="methodId === 'dry'" x="220" y="136" text-anchor="middle" class="jc-good" font-size="9.5">干燥、洁净</text>
        <g v-if="methodId === 'steel'">
          <circle v-for="i in 6" :key="i" :cx="172 + i * 19" :cy="163" r="3" class="jc-dot-good" />
          <text x="220" y="136" text-anchor="middle" class="jc-good" font-size="9.5">加入铬、镍</text>
        </g>
        <g v-if="!hasLayer && methodId !== 'steel' && methodId !== 'dry'">
          <circle v-for="i in 5" :key="i" :cx="170 + i * 24" :cy="176" r="3" class="jc-dot-bad" :opacity="rustOpacity" />
        </g>
        <text x="220" y="200" text-anchor="middle" class="jc-muted" font-size="9.5">{{ curMethod.how }}</text>

        <text x="28" y="236" class="jc-title" font-size="10">原理</text>
        <text x="28" y="254" class="jc-txt" font-size="10">{{ curMethod.principle }}</text>
        <text x="28" y="276" class="jc-title" font-size="10">实例</text>
        <text x="28" y="294" class="jc-txt" font-size="10">{{ curMethod.example }}</text>
        <text x="28" y="314" class="jc-muted" font-size="9.5">补充：{{ curMethod.extra }}</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">防锈方法：{{ curMethod.name }}</text>
        <text x="460" y="118" class="jc-title" font-size="10">做法</text>
        <text x="460" y="136" class="jc-txt" font-size="9.5">{{ curMethod.how }}</text>
        <text x="460" y="162" class="jc-title" font-size="10">保护层 / 措施</text>
        <text x="460" y="180" class="jc-warn" font-size="10">{{ curMethod.layer }}</text>
        <rect x="458" y="196" width="176" height="112" rx="8" class="jc-callout" />
        <text x="468" y="214" class="jc-accent" font-size="10">三种防锈思路</text>
        <text x="468" y="232" class="jc-muted" font-size="9">① 覆盖保护层：涂油、刷漆、镀锌</text>
        <text x="468" y="248" class="jc-muted" font-size="9">② 改变内部结构：制成不锈钢</text>
        <text x="468" y="264" class="jc-muted" font-size="9">③ 保持干燥洁净：擦干、烘干</text>
        <text x="468" y="284" class="jc-good" font-size="9">同时保护金属资源，减少浪费</text>
      </g>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">{{ view === 'ironmaking' ? '高炉炼铁：3CO + Fe₂O₃ --高温--> 2Fe + 3CO₂（CO 作还原剂）' : view === 'rust' ? '铁生锈条件：铁与氧气、水同时接触；缺一不可（对比①②③）' : `防锈方法：${curMethod.name}——${curMethod.principle}` }}</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">{{ view === 'ironmaking' ? '铁的冶炼：铁矿石、焦炭、石灰石、热空气；产物为生铁，尾气含 CO 必须处理。' : view === 'rust' ? '铁锈主要成分 Fe₂O₃·xH₂O，疏松多孔；铁锈可用稀盐酸除去（Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O）。' : '保护金属资源：防止腐蚀、回收利用废旧金属、合理开采矿物、寻找金属代用品。' }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ viewLabel }}<template v-if="view === 'antirust'"> · {{ curMethod.name }}</template> · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="view === 'rust' ? 'warn' : 'ok'">
      <b>要点：</b>
      <span v-if="view === 'ironmaking'">高炉炼铁利用 CO 的还原性：3CO + Fe₂O₃ --高温--> 2Fe + 3CO₂，CO 夺取氧化铁中的氧，铁矿石被还原为铁。</span>
      <span v-else-if="view === 'rust'">①缺水平干燥不锈；②既有水又有氧气，锈蚀最明显；③煮沸水并加油隔绝氧气，不锈。铁生锈是铁与氧气、水共同作用的结果。</span>
      <span v-else>{{ curMethod.name }}：{{ curMethod.principle }}，例如{{ curMethod.example }}。{{ curMethod.extra }}。</span>
    </div>
    <div class="note">
      炼铁原料：铁矿石（提供铁）、焦炭（提供热量和还原剂 CO）、石灰石（造渣）、空气（提供氧气）。防锈方法包括涂油、刷漆、镀锌、制成不锈钢、保持干燥洁净等；保护金属资源还应回收利用废旧金属、防止腐蚀、合理开采矿物。铝表面能生成致密的氧化铝薄膜，因而铝比铁耐腐蚀。
    </div>
  </div>
</template>
