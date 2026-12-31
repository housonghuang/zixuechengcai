<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type View = 'nutrient' | 'deficiency' | 'harm'
const views: { id: View; label: string }[] = [
  { id: 'nutrient', label: '六大营养素' },
  { id: 'deficiency', label: '缺素症配对' },
  { id: 'harm', label: '有害物质辨识' }
]
interface Nutrient {
  id: string
  name: string
  glyph: string
  tag: string
  sources: string[]
  funcs: string[]
  pct: number
  pctLabel: string
  tips: string[]
}
const nutrients: Nutrient[] = [
  { id: 'protein', name: '蛋白质', glyph: '构成细胞', tag: '构成细胞', sources: ['牛肉、鸡蛋、鱼、大豆、', '牛奶、瘦肉'], funcs: ['构成细胞的基本物质，', '是机体生长及修补受损', '组织的主要原料'], pct: 13, pctLabel: '约 10%~15%', tips: ['蛋白质受热或遇重金属盐', '会变性，失去生理功能'] },
  { id: 'carb', name: '糖类', glyph: '主要供能', tag: '主要供能', sources: ['米饭、馒头、面条、马铃薯', '甘蔗、甜菜'], funcs: ['人体主要的供能物质，', '提供所需能量的 60%~70%'], pct: 65, pctLabel: '约 60%~70%', tips: ['淀粉遇碘变蓝，可用碘水', '检验食物中是否含淀粉'] },
  { id: 'fat', name: '油脂', glyph: '备用能源', tag: '备用能源', sources: ['植物油、动物脂肪、', '花生、奶油、肥肉'], funcs: ['重要的供能物质，是人体', '内的备用能源物质'], pct: 22, pctLabel: '约 20%~25%', tips: ['每克油脂完全氧化放出', '约 39 kJ 能量，比糖类多'] },
  { id: 'vitamin', name: '维生素', glyph: '调节代谢', tag: '调节代谢', sources: ['蔬菜、水果、动物肝脏', '酵母、粗粮'], funcs: ['调节新陈代谢、预防疾病', '维持身体健康'], pct: 0, pctLabel: '不提供能量', tips: ['多数维生素人体不能合成', '缺维生素 C 会得坏血病'] },
  { id: 'mineral', name: '无机盐', glyph: '维持功能', tag: '维持功能', sources: ['食盐、海带、紫菜、', '牛奶、动物肝脏、钙片'], funcs: ['构成人体组织的重要材料', '维持正常生理功能'], pct: 0, pctLabel: '不提供能量', tips: ['缺铁贫血、缺碘甲状腺肿大', '缺钙骨质疏松、缺锌发育不良'] },
  { id: 'water', name: '水', glyph: '运输营养', tag: '运输营养', sources: ['饮水、汤、蔬菜水果'], funcs: ['构成细胞的主要成分，', '约占体重的 60%~70%', '参与代谢、运输营养'], pct: 0, pctLabel: '不提供能量', tips: ['水是人体不可缺少的营养素', '每天应适量饮水'] }
]
const symptoms = [
  { id: 'fe', name: '缺铁性贫血', lacking: '铁元素 Fe', cause: ['血红蛋白合成减少', '乏力、面色苍白'], advice: '多吃动物肝脏、瘦肉、加铁酱油' },
  { id: 'i', name: '甲状腺肿大', lacking: '碘元素 I', cause: ['甲状腺激素不足', '俗称“大脖子病”'], advice: '食用加碘食盐、海产品' },
  { id: 'ca', name: '骨质疏松症', lacking: '钙元素 Ca', cause: ['儿童得佝偻病', '中老年骨质疏松'], advice: '多喝牛奶、吃豆制品、晒太阳' },
  { id: 'vc', name: '坏血病', lacking: '维生素 C', cause: ['牙龈出血、乏力', '伤口不易愈合'], advice: '多吃新鲜蔬菜和水果' }
]
const supplements = [
  { id: 'fe', name: '加铁酱油、瘦肉' },
  { id: 'i', name: '加碘食盐、海带' },
  { id: 'ca', name: '牛奶、钙片、豆制品' },
  { id: 'vc', name: '新鲜蔬菜、水果' }
]
interface Harm {
  id: string
  name: string
  source: string[]
  harm: string[]
  advice: string[]
}
const harms: Harm[] = [
  { id: 'formaldehyde', name: '甲醛', source: ['用甲醛溶液浸泡的海产品', '劣质装修材料释放的甲醛'], harm: ['使蛋白质变性，损害人体', '健康，不能用于食品保鲜'], advice: ['不吃甲醛浸泡的食物', '装修后充分通风再入住', '新家具选择环保材料'] },
  { id: 'nitrite', name: '亚硝酸钠', source: ['工业用盐，外观与食盐相似', '不合格的腌制食品'], harm: ['有毒，误作食盐使用会', '引起中毒'], advice: ['不把工业盐当食盐', '腌制食品要合规、少吃', '购买食盐到正规商店'] },
  { id: 'aflatoxin', name: '黄曲霉素', source: ['霉变的花生、玉米、大米', '发霉的坚果和食用油'], harm: ['毒性强，是强致癌物', '加热后仍不能被破坏'], advice: ['霉变食物坚决丢弃', '不能洗净或煮熟后食用', '粮食干燥通风保存'] },
  { id: 'co', name: '一氧化碳', source: ['煤不完全燃烧、汽车尾气', '燃气热水器使用不当'], harm: ['与血红蛋白结合，使人', '缺氧中毒，甚至死亡'], advice: ['用煤炉要保持通风', '燃气热水器装在通风处', '安装 CO 报警器'] },
  { id: 'methanol', name: '甲醇', source: ['工业酒精、用工业酒精', '勾兑的假酒'], harm: ['使人失明，甚至死亡'], advice: ['不饮用来源不明的酒', '不用工业酒精勾兑饮用酒', '工业酒精要妥善保管'] }
]

const view = ref<View>('nutrient')
const nutrientId = ref('protein')
const symptomId = ref('fe')
const suppId = ref<string | null>(null)
const harmId = ref('formaldehyde')
const progress = ref(0)
const playing = ref(false)
const { speed: playbackSpeed } = usePlaybackSpeed()
const CYCLE_MS = 5600
let raf = 0
let last = 0

const p = computed(() => progress.value / 100)
const pulse = computed(() => 0.45 + 0.55 * Math.abs(Math.sin(p.value * Math.PI)))
const cur = computed(() => nutrients.find((n) => n.id === nutrientId.value)!)
const symptom = computed(() => symptoms.find((s) => s.id === symptomId.value)!)
const picked = computed(() => suppId.value !== null)
const matched = computed(() => suppId.value === symptomId.value)
const suppName = computed(() => supplements.find((s) => s.id === suppId.value)?.name ?? '—')
const harm = computed(() => harms.find((h) => h.id === harmId.value)!)
const energyBar = computed(() => (cur.value.pct / 70) * 168 * p.value)
const tilePos = computed(() =>
  nutrients.map((n, i) => ({ ...n, x: 34 + (i % 3) * 130, y: 100 + Math.floor(i / 3) * 96 }))
)
const summary = computed(() => {
  if (view.value === 'nutrient') {
    return {
      a: `六大营养素：蛋白质、糖类、油脂、维生素、无机盐和水；其中糖类、蛋白质、油脂能提供能量`,
      b: `${cur.value.name}——${cur.value.tag}；主要来源：${cur.value.sources.join('')}`
    }
  }
  if (view.value === 'deficiency') {
    return {
      a: '缺铁——贫血；缺碘——甲状腺肿大；缺钙——骨质疏松（儿童佝偻病）；缺维生素 C——坏血病',
      b: !picked.value ? '先点击症状，再选择对应的补充食物进行配对' : matched.value ? `${symptom.value.name}：${symptom.value.advice}` : `配对错误：${symptom.value.name}应补充${supplements.find((s) => s.id === symptom.value.id)!.name}`
    }
  }
  return {
    a: `有害物质：${harm.value.name}——${harm.value.harm.join('')}`,
    b: `正确做法：${harm.value.advice.join('，')}`
  }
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
function pickSymptom(id: string) {
  symptomId.value = id
  suppId.value = null
  progress.value = 0
}
function reset() {
  playing.value = false
  stopRaf()
  view.value = 'nutrient'
  nutrientId.value = 'protein'
  symptomId.value = 'fe'
  suppId.value = null
  harmId.value = 'formaldehyde'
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
      <span class="title">化学与人体健康：营养素与元素</span>
      <span class="sub">点选六大营养素查看来源、功能与供能占比，进行缺素症配对，辨识生活中的有害物质</span>
    </div>

    <div class="picks">
      <button v-for="v in views" :key="v.id" type="button" :class="{ on: view === v.id }" @click="view = v.id">{{ v.label }}</button>
    </div>
    <div v-if="view === 'nutrient'" class="picks">
      <button v-for="n in nutrients" :key="n.id" type="button" :class="{ on: nutrientId === n.id }" @click="nutrientId = n.id">{{ n.name }}</button>
    </div>
    <div v-if="view === 'deficiency'" class="picks">
      <button v-for="s in symptoms" :key="s.id" type="button" :class="{ on: symptomId === s.id }" @click="pickSymptom(s.id)">{{ s.name }}</button>
    </div>
    <div v-if="view === 'deficiency'" class="picks">
      <button v-for="s in supplements" :key="s.id" type="button" class="good" :class="{ on: suppId === s.id }" @click="suppId = s.id">{{ s.name }}</button>
    </div>
    <div v-if="view === 'harm'" class="picks">
      <button v-for="h in harms" :key="h.id" type="button" :class="{ on: harmId === h.id }" @click="harmId = h.id">{{ h.name }}</button>
    </div>

    <svg class="lab-svg" viewBox="0 0 660 400" role="img" aria-label="六大营养素来源与供能、缺素症配对及有害物质辨识交互动画">
      <rect x="0" y="0" width="660" height="400" fill="var(--jc9d-bg)" />
      <rect x="14" y="14" width="632" height="44" rx="10" class="jc-panel" />
      <text x="28" y="42" class="jc-title" font-size="14">化学与人体健康：{{ views.find((v) => v.id === view)!.label }}</text>
      <text x="630" y="42" text-anchor="end" :class="view === 'harm' ? 'jc-bad' : view === 'deficiency' ? (picked ? (matched ? 'jc-good' : 'jc-bad') : 'jc-accent') : 'jc-accent'" font-size="11">{{ view === 'nutrient' ? cur.name : view === 'deficiency' ? symptom.name : harm.name }}</text>

      <g v-if="view === 'nutrient'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">人体所需的六大营养素：点击方框查看来源、功能与供能占比</text>

        <g v-for="t in tilePos" :key="t.id" class="jc-click" @click="nutrientId = t.id">
          <rect :x="t.x" :y="t.y" width="118" height="82" rx="10" :class="nutrientId === t.id ? 'jc-chip on' : 'jc-chip'" />
          <text :x="t.x + 59" :y="t.y + 26" text-anchor="middle" :class="nutrientId === t.id ? 'jc-title' : 'jc-muted'" font-size="12" font-weight="700">{{ t.name }}</text>
          <text :x="t.x + 59" :y="t.y + 48" text-anchor="middle" :class="nutrientId === t.id ? 'jc-warn' : 'jc-muted'" font-size="9.5">{{ t.glyph }}</text>
          <rect :x="t.x + 14" :y="t.y + 58" width="90" height="10" rx="5" class="jc-panel" />
          <rect v-if="t.pct > 0" :x="t.x + 14" :y="t.y + 58" :width="(t.pct / 70) * 90" height="10" rx="5" class="jc-fill-warn" :opacity="nutrientId === t.id ? 0.35 + 0.65 * p : 0.5" />
          <text :x="t.x + 59" :y="t.y + 78" text-anchor="middle" class="jc-muted" font-size="8">{{ t.pct > 0 ? `供能 ${t.pctLabel}` : '不提供能量' }}</text>
        </g>
        <text x="28" y="306" class="jc-muted" font-size="9.5">糖类是主要供能物质，油脂是备用能源，蛋白质也能提供能量；维生素、无机盐、水不提供能量。</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">{{ cur.name }}</text>
        <text x="460" y="116" class="jc-title" font-size="10">主要来源</text>
        <text x="460" y="132" class="jc-muted" font-size="9">{{ cur.sources[0] }}</text>
        <text x="460" y="147" class="jc-muted" font-size="9">{{ cur.sources[1] ?? '' }}</text>
        <text x="460" y="170" class="jc-title" font-size="10">主要功能</text>
        <text x="460" y="187" class="jc-txt" font-size="9">{{ cur.funcs[0] }}</text>
        <text x="460" y="202" class="jc-txt" font-size="9">{{ cur.funcs[1] ?? '' }}</text>
        <text x="460" y="217" class="jc-txt" font-size="9">{{ cur.funcs[2] ?? '' }}</text>
        <text x="460" y="240" class="jc-title" font-size="10">供能占比</text>
        <rect x="460" y="248" width="168" height="12" rx="6" class="jc-chip" />
        <rect v-if="cur.pct > 0" x="460" y="248" :width="energyBar" height="12" rx="6" class="jc-fill-warn" />
        <text x="460" y="276" :class="cur.pct > 0 ? 'jc-warn' : 'jc-muted'" font-size="9.5">{{ cur.pct > 0 ? cur.pctLabel : '不提供能量' }}</text>
        <text x="460" y="296" class="jc-muted" font-size="8.5">{{ cur.tips[0] }}</text>
        <text x="460" y="310" class="jc-muted" font-size="8.5">{{ cur.tips[1] }}</text>
      </g>

      <g v-else-if="view === 'deficiency'">
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">缺什么补什么：先点选症状，再选择对应的补充食物进行配对</text>

        <rect x="116" y="160" width="15" height="60" rx="7" class="jc-fill-accent" />
        <rect x="209" y="160" width="15" height="60" rx="7" class="jc-fill-accent" />
        <rect x="146" y="238" width="18" height="70" rx="8" class="jc-fill-accent" />
        <rect x="176" y="238" width="18" height="70" rx="8" class="jc-fill-accent" />
        <rect x="162" y="142" width="16" height="12" class="jc-fill-accent" />
        <rect x="140" y="152" width="60" height="84" rx="16" class="jc-fill-accent" />
        <circle cx="170" cy="120" r="22" class="jc-fill-accent" />

        <circle v-if="symptomId === 'fe'" cx="170" cy="180" r="11" class="jc-fill-bad" :opacity="pulse" />
        <ellipse v-if="symptomId === 'i'" cx="170" cy="152" rx="22" ry="9" class="jc-fill-bad" :opacity="pulse" />
        <rect v-if="symptomId === 'ca'" x="142" y="236" width="56" height="76" rx="12" class="jc-fill-bad" :opacity="pulse * 0.75" />
        <circle v-if="symptomId === 'vc'" cx="170" cy="131" r="7" class="jc-fill-bad" :opacity="pulse" />

        <text x="28" y="116" class="jc-muted" font-size="9.5">症状</text>
        <text x="28" y="136" class="jc-title" font-size="11" font-weight="700">{{ symptom.name }}</text>
        <text x="28" y="160" class="jc-muted" font-size="9.5">缺乏</text>
        <text x="28" y="178" class="jc-warn" font-size="10" font-weight="700">{{ symptom.lacking }}</text>
        <text x="28" y="200" class="jc-muted" font-size="8.5">{{ symptom.cause[0] }}</text>
        <text x="28" y="214" class="jc-muted" font-size="8.5">{{ symptom.cause[1] }}</text>

        <text x="244" y="116" class="jc-title" font-size="10">配对结果</text>
        <text x="244" y="140" :class="picked ? (matched ? 'jc-good' : 'jc-bad') : 'jc-muted'" font-size="13" font-weight="700">{{ picked ? (matched ? '配对正确 ✓' : '配对错误 ✗') : '尚未选择' }}</text>
        <text x="244" y="164" class="jc-txt" font-size="9.5">已选食物：{{ picked ? suppName : '—' }}</text>
        <text x="244" y="190" class="jc-title" font-size="10">建议</text>
        <text x="244" y="208" :class="picked && matched ? 'jc-good' : 'jc-muted'" font-size="9.5">{{ symptom.advice }}</text>
        <text x="244" y="240" class="jc-muted" font-size="9">常量元素：Ca、P、K、Na 等</text>
        <text x="244" y="256" class="jc-muted" font-size="9">微量元素：Fe、Zn、I、Se 等</text>
        <text x="244" y="282" class="jc-muted" font-size="9">缺什么补什么，合理膳食</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">人体必需元素与维生素</text>
        <text x="460" y="116" class="jc-title" font-size="10">缺铁</text>
        <text x="460" y="131" class="jc-muted" font-size="9">贫血，补充动物肝脏、瘦肉</text>
        <text x="460" y="152" class="jc-title" font-size="10">缺碘</text>
        <text x="460" y="167" class="jc-muted" font-size="9">甲状腺肿大，食用加碘食盐</text>
        <text x="460" y="188" class="jc-title" font-size="10">缺钙</text>
        <text x="460" y="203" class="jc-muted" font-size="9">骨质疏松、佝偻病，多喝牛奶</text>
        <text x="460" y="224" class="jc-title" font-size="10">缺维生素 C</text>
        <text x="460" y="239" class="jc-muted" font-size="9">坏血病，多吃新鲜蔬菜水果</text>
        <text x="460" y="260" class="jc-title" font-size="10">缺维生素 A</text>
        <text x="460" y="275" class="jc-muted" font-size="9">夜盲症，多吃胡萝卜、动物肝脏</text>
        <rect x="458" y="286" width="176" height="28" rx="8" class="jc-callout" />
        <text x="468" y="304" class="jc-accent" font-size="9">缺少某种元素会患相应的疾病</text>
      </g>

      <g v-else>
        <rect x="14" y="70" width="418" height="250" rx="12" class="jc-stage" />
        <text x="28" y="90" class="jc-muted" font-size="10.5">辨识生活中的有害物质：了解来源、危害与正确做法</text>

        <polygon points="108,124 158,214 58,214" class="jc-fill-bad" :opacity="0.55 + 0.45 * pulse" />
        <text x="108" y="202" text-anchor="middle" class="jc-bad" font-size="34" font-weight="700">!</text>
        <text x="108" y="236" text-anchor="middle" class="jc-bad" font-size="10.5" font-weight="700">有害物质</text>
        <text x="108" y="254" text-anchor="middle" class="jc-muted" font-size="8.5">远离有害物质</text>
        <text x="108" y="270" text-anchor="middle" class="jc-muted" font-size="8.5">守护身体健康</text>

        <text x="184" y="140" class="jc-bad" font-size="17" font-weight="700">{{ harm.name }}</text>
        <text x="184" y="166" class="jc-title" font-size="9.5">常见来源</text>
        <text x="184" y="182" class="jc-txt" font-size="9.5">{{ harm.source[0] }}</text>
        <text x="184" y="197" class="jc-txt" font-size="9.5">{{ harm.source[1] ?? '' }}</text>
        <text x="184" y="222" class="jc-title" font-size="9.5">危害</text>
        <text x="184" y="238" class="jc-bad" font-size="9.5">{{ harm.harm[0] }}</text>
        <text x="184" y="253" class="jc-bad" font-size="9.5">{{ harm.harm[1] ?? '' }}</text>
        <text x="184" y="278" class="jc-title" font-size="9.5">正确做法</text>
        <text x="184" y="294" class="jc-good" font-size="9.5">{{ harm.advice[0] }}</text>
        <text x="184" y="309" class="jc-good" font-size="9.5">{{ harm.advice[1] }}</text>

        <rect x="446" y="70" width="200" height="250" rx="12" class="jc-panel" />
        <text x="460" y="94" class="jc-accent" font-size="12">有害物质：{{ harm.name }}</text>
        <text x="460" y="118" class="jc-title" font-size="10">常见来源</text>
        <text x="460" y="134" class="jc-muted" font-size="9">{{ harm.source[0] }}</text>
        <text x="460" y="149" class="jc-muted" font-size="9">{{ harm.source[1] ?? '' }}</text>
        <text x="460" y="172" class="jc-title" font-size="10">危害</text>
        <text x="460" y="188" class="jc-bad" font-size="9">{{ harm.harm[0] }}</text>
        <text x="460" y="203" class="jc-bad" font-size="9">{{ harm.harm[1] ?? '' }}</text>
        <text x="460" y="226" class="jc-title" font-size="10">正确做法</text>
        <text x="460" y="242" class="jc-good" font-size="9">{{ harm.advice[0] }}</text>
        <text x="460" y="257" class="jc-good" font-size="9">{{ harm.advice[1] ?? '' }}</text>
        <text x="460" y="272" class="jc-good" font-size="9">{{ harm.advice[2] ?? '' }}</text>
        <rect x="458" y="282" width="176" height="32" rx="8" class="jc-callout" />
        <text x="468" y="296" class="jc-accent" font-size="8.5">食品安全：不吃霉变、来源不明</text>
        <text x="468" y="309" class="jc-accent" font-size="8.5">的食品，远离有害物质</text>
      </g>

      <rect x="14" y="330" width="632" height="56" rx="10" class="jc-panel-alt" />
      <text x="28" y="350" class="jc-accent" font-size="10.5">{{ summary.a }}</text>
      <text x="28" y="370" class="jc-txt" font-size="10.5">{{ summary.b }}</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progress + '%' }"></i></div>
    <div class="picks controls">
      <button type="button" :class="{ on: playing }" @click="togglePlay">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="reset">重置</button>
      <PlaybackSpeedControl v-model="playbackSpeed" />
      <span class="readout">{{ views.find((v) => v.id === view)!.label }} · 速度 {{ playbackSpeed.toFixed(1) }}×</span>
    </div>

    <div class="row" :class="view === 'harm' ? 'warn' : view === 'deficiency' ? (picked ? (matched ? 'ok' : 'bad') : 'warn') : 'ok'">
      <b>要点：</b>
      <span v-if="view === 'nutrient'">{{ cur.name }}：{{ cur.funcs.join('') }}；主要来源：{{ cur.sources.join('') }}。{{ cur.tips.join('，') }}。</span>
      <span v-else-if="view === 'deficiency'">{{ symptom.name }}：缺乏{{ symptom.lacking }}，表现为{{ symptom.cause.join('，') }}；应{{ symptom.advice }}。{{ picked ? (matched ? '配对正确！' : '配对错误，再想一想。') : '请选择补充食物。' }}</span>
      <span v-else>{{ harm.name }}：{{ harm.harm.join('') }}。{{ harm.advice.join('，') }}。</span>
    </div>
    <div class="note">
      人体所需的六大营养素：蛋白质、糖类、油脂、维生素、无机盐和水。蛋白质是构成细胞的基本物质，是机体生长及修补受损组织的主要原料；糖类是人体主要的供能物质；油脂是备用能源；维生素调节新陈代谢、预防疾病；无机盐构成人体组织并维持正常生理功能；水约占体重的 60%~70%。人体缺少某些元素或维生素会患相应的疾病：缺铁——贫血，缺碘——甲状腺肿大，缺钙——骨质疏松或佝偻病，缺锌——发育不良，缺维生素 C——坏血病，缺维生素 A——夜盲症。甲醛、亚硝酸钠、黄曲霉素、一氧化碳、甲醇等对人体有害，要远离。
    </div>
  </div>
</template>
