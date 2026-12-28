<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'single' | 'multi' | 'survey' | 'eugenics'
type Mode = 'ad' | 'ar' | 'xd' | 'xr'
type Abn = 'trisomy' | 'cri'

const tabs: { key: Tab; label: string }[] = [
  { key: 'single', label: '单基因遗传病' },
  { key: 'multi', label: '多基因与染色体异常' },
  { key: 'survey', label: '遗传病调查与系谱图判断' },
  { key: 'eugenics', label: '优生与产前诊断' }
]
const tab = ref<Tab>('single')

const mode = ref<Mode>('ad')
const abn = ref<Abn>('trisomy')
const guess = ref('')

interface ModeInfo {
  label: string
  examples: string
  gene: string
  genotype: string
  feature: string
}

const singleModes: { key: Mode; label: string }[] = [
  { key: 'ad', label: '常染色体显性' },
  { key: 'ar', label: '常染色体隐性' },
  { key: 'xd', label: '伴X显性' },
  { key: 'xr', label: '伴X隐性' }
]

const modeInfo: Record<Mode, ModeInfo> = {
  ad: {
    label: '常染色体显性遗传病',
    examples: '多指、并指、软骨发育不全',
    gene: 'Aa（患者）',
    genotype: 'AA、Aa 患病，aa 正常',
    feature: '男女患病机会均等；常表现为代代相传（连续遗传）；患者双亲中至少有一人患病。'
  },
  ar: {
    label: '常染色体隐性遗传病',
    examples: '白化病、苯丙酮尿症、先天性聋哑',
    gene: 'aa（患者）',
    genotype: 'aa 患病，AA 正常，Aa 为携带者（表现正常）',
    feature: '男女患病机会均等；常表现为隔代遗传；近亲结婚时后代隐性遗传病发病率明显升高。'
  },
  xd: {
    label: '伴X染色体显性遗传病',
    examples: '抗维生素D佝偻病',
    gene: 'X^A Y（男性患者）',
    genotype: 'X^A X^A、X^A X^a、X^A Y 患病，X^a X^a、X^a Y 正常',
    feature: '女性患者多于男性患者；男性患者的母亲和女儿一定患病（父病女必病）。'
  },
  xr: {
    label: '伴X染色体隐性遗传病',
    examples: '红绿色盲、血友病',
    gene: 'X^a Y（男性患者）',
    genotype: 'X^a X^a、X^a Y 患病，X^A X^a 为携带者',
    feature: '男性患者多于女性患者；女性患者的父亲和儿子一定患病（女病父必病、母病子必病）；具有交叉遗传特点。'
  }
}

const currentMode = computed(() => modeInfo[mode.value])
const isX = computed(() => mode.value === 'xd' || mode.value === 'xr')
const autoAlleles = computed(() => (mode.value === 'ad' ? ['A', 'a'] : ['a', 'a']))
const xAllele = computed(() => (mode.value === 'xd' ? 'X^A' : 'X^a'))

const pedigreeOptions: { key: Mode; label: string }[] = [
  { key: 'ad', label: '常染色体显性' },
  { key: 'ar', label: '常染色体隐性' },
  { key: 'xd', label: '伴X染色体显性' },
  { key: 'xr', label: '伴X染色体隐性' }
]
const pedigreeOk = computed(() => guess.value === 'ar')

function resetGuess() {
  guess.value = ''
}
</script>

<template>
  <div class="player bio2-player">
    <div class="head">
      <span class="title">人类遗传病</span>
      <span class="sub">类型、遗传方式判断与优生优育措施（人教版必修第二册）</span>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: tab === t.key }" @click="tab = t.key">
        {{ t.label }}
      </button>
    </div>

    <!-- 单基因遗传病 -->
    <template v-if="tab === 'single'">
      <div class="picks">
        <span class="pick-label">遗传方式：</span>
        <button v-for="m in singleModes" :key="m.key" :class="{ on: mode === m.key }" @click="mode = m.key">
          {{ m.label }}
        </button>
      </div>

      <svg viewBox="0 0 420 220" role="img" aria-label="单基因遗传病患者体细胞染色体与基因组成示意图">
        <rect class="b2-bg" x="0" y="0" width="420" height="220" rx="12" />
        <text class="b2-text small amber" x="16" y="24">{{ currentMode.label }}：患者体细胞染色体与基因组成示意</text>

        <template v-if="!isX">
          <rect class="b2-panel chr chr1" x="158" y="46" width="38" height="112" rx="12" />
          <rect class="b2-panel chr chr2" x="236" y="46" width="38" height="112" rx="12" />
          <line x1="164" y1="70" x2="190" y2="70" stroke="#93c5fd" stroke-width="2" opacity="0.6" />
          <line x1="164" y1="136" x2="190" y2="136" stroke="#93c5fd" stroke-width="2" opacity="0.6" />
          <line x1="242" y1="70" x2="268" y2="70" stroke="#f9a8d4" stroke-width="2" opacity="0.6" />
          <line x1="242" y1="136" x2="268" y2="136" stroke="#f9a8d4" stroke-width="2" opacity="0.6" />
          <line x1="150" y1="104" x2="282" y2="104" stroke="#64748b" stroke-width="1" stroke-dasharray="4 4" />
          <text class="b2-accent mid" x="177" y="108" text-anchor="middle">{{ autoAlleles[0] }}</text>
          <text class="b2-accent mid" x="255" y="108" text-anchor="middle">{{ autoAlleles[1] }}</text>
          <text class="b2-text tiny" x="177" y="176" text-anchor="middle">常染色体</text>
          <text class="b2-text tiny" x="255" y="176" text-anchor="middle">常染色体</text>
          <text class="b2-text small" x="210" y="202" text-anchor="middle">基因型：{{ currentMode.gene }}</text>
        </template>

        <template v-else>
          <rect class="b2-panel chr chrX" x="150" y="46" width="36" height="112" rx="12" />
          <rect class="b2-panel chr chrY" x="238" y="82" width="26" height="76" rx="10" />
          <line x1="150" y1="104" x2="264" y2="104" stroke="#64748b" stroke-width="1" stroke-dasharray="4 4" />
          <text class="b2-accent mid" x="168" y="108" text-anchor="middle">{{ xAllele }}</text>
          <text class="b2-text tiny" x="168" y="176" text-anchor="middle">X 染色体</text>
          <text class="b2-text tiny" x="251" y="176" text-anchor="middle">Y 染色体</text>
          <text class="b2-text tiny" x="310" y="124" text-anchor="middle">Y 上无相应等位基因</text>
          <text class="b2-text small" x="210" y="202" text-anchor="middle">基因型：{{ currentMode.gene }}</text>
        </template>
      </svg>

      <div class="info">
        <p><b>实例：</b>{{ currentMode.examples }}</p>
        <p><b>患者基因型：</b>{{ currentMode.genotype }}</p>
        <p><b>遗传特点：</b>{{ currentMode.feature }}</p>
        <p class="warn">补充：伴 Y 染色体遗传（如外耳道多毛症）患者全为男性，表现为父传子、子传孙。</p>
      </div>
    </template>

    <!-- 多基因与染色体异常 -->
    <template v-else-if="tab === 'multi'">
      <div class="picks">
        <span class="pick-label">染色体异常实例：</span>
        <button :class="{ on: abn === 'trisomy' }" @click="abn = 'trisomy'">21三体综合征</button>
        <button :class="{ on: abn === 'cri' }" @click="abn = 'cri'">猫叫综合征（5号缺失）</button>
      </div>

      <svg viewBox="0 0 420 220" role="img" aria-label="染色体异常遗传病示意图：21三体与5号染色体短臂缺失">
        <rect class="b2-bg" x="0" y="0" width="420" height="220" rx="12" />

        <template v-if="abn === 'trisomy'">
          <text class="b2-text small amber" x="16" y="24">21 三体综合征（唐氏综合征）：21 号染色体多一条</text>
          <g v-for="i in 3" :key="i">
            <rect class="b2-panel chr chr1" :x="94 + (i - 1) * 84" y="50" width="34" height="110" rx="12" />
            <line :x1="100 + (i - 1) * 84" y1="72" :x2="122 + (i - 1) * 84" y2="72" stroke="#93c5fd" stroke-width="2" opacity="0.65" />
            <line :x1="100 + (i - 1) * 84" y1="138" :x2="122 + (i - 1) * 84" y2="138" stroke="#93c5fd" stroke-width="2" opacity="0.65" />
            <text class="b2-text small" :x="111 + (i - 1) * 84" y="110" text-anchor="middle">21</text>
          </g>
          <text class="b2-text small" x="210" y="186" text-anchor="middle">21 号染色体共 3 条 → 体细胞染色体数为 47 条</text>
          <text class="b2-text tiny" x="210" y="206" text-anchor="middle">属于染色体数目变异，不遵循孟德尔遗传规律</text>
        </template>

        <template v-else>
          <text class="b2-text small amber" x="16" y="24">猫叫综合征：5 号染色体短臂缺失（结构变异）</text>
          <text class="b2-text tiny" x="120" y="50" text-anchor="middle">正常 5 号染色体</text>
          <text class="b2-text tiny" x="270" y="50" text-anchor="middle">患者 5 号染色体</text>
          <rect class="b2-panel chr chr1" x="101" y="62" width="38" height="34" rx="9" />
          <rect class="b2-panel chr chr1" x="101" y="100" width="38" height="64" rx="10" />
          <line x1="107" y1="72" x2="133" y2="72" stroke="#93c5fd" stroke-width="2" opacity="0.6" />
          <rect class="b2-panel chr chr1" x="251" y="86" width="38" height="10" rx="4" />
          <rect class="b2-panel chr chr1" x="251" y="100" width="38" height="64" rx="10" />
          <line x1="257" y1="118" x2="283" y2="118" stroke="#93c5fd" stroke-width="2" opacity="0.6" />
          <line x1="300" y1="72" x2="300" y2="100" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3" />
          <text class="b2-accent tiny" x="318" y="74">短臂缺失</text>
          <text class="b2-text tiny" x="120" y="188" text-anchor="middle">短臂 + 长臂</text>
          <text class="b2-text tiny" x="270" y="188" text-anchor="middle">长臂保留、短臂缺失</text>
          <text class="b2-text small" x="210" y="210" text-anchor="middle">患者常表现出智力低下、哭声像猫叫等严重症状</text>
        </template>
      </svg>

      <div class="cards">
        <div class="info">
          <b>多基因遗传病</b>
          <p>受两对或两对以上等位基因控制，如原发性高血压、冠心病、哮喘、唇裂等。</p>
          <p>特点：具有家族聚集现象，易受环境影响，在群体中发病率较高。</p>
        </div>
        <div class="info">
          <b>染色体异常遗传病</b>
          <p>由染色体结构或数目异常引起，如 21 三体综合征、猫叫综合征、性腺发育不良（XO）。</p>
          <p>特点：往往造成较严重后果，甚至胚胎期就引起自然流产；不遵循孟德尔遗传规律。</p>
        </div>
      </div>
    </template>

    <!-- 遗传病调查与系谱图判断 -->
    <template v-else-if="tab === 'survey'">
      <div class="cards">
        <div class="info">
          <b>调查发病率</b>
          <p>在<em>人群中随机抽样</em>调查，且调查群体要足够大。</p>
          <p>发病率 = 患病人数 ÷ 被调查人数 × 100%。</p>
        </div>
        <div class="info">
          <b>调查遗传方式</b>
          <p>在<em>患者家系</em>中调查，绘制系谱图进行分析。</p>
          <p>口诀：无中生有为隐性，有中生无为显性；隐性看女病，女病父子正常则非伴性。</p>
        </div>
      </div>

      <svg viewBox="0 0 420 250" role="img" aria-label="遗传系谱图：双亲正常、女儿患病">
        <rect class="b2-bg" x="0" y="0" width="420" height="250" rx="12" />
        <text class="b2-text small amber" x="16" y="24">某家族系谱图（请判断该遗传病的遗传方式）</text>
        <text class="b2-text tiny" x="24" y="80">Ⅰ</text>
        <text class="b2-text tiny" x="24" y="184">Ⅱ</text>

        <!-- Ⅰ 代：双亲正常 -->
        <rect class="b2-panel sym" x="127" y="57" width="26" height="26" />
        <circle class="b2-panel sym" cx="245" cy="70" r="13" />
        <line x1="153" y1="70" x2="232" y2="70" stroke="#93c5fd" stroke-width="2" />
        <text class="b2-text tiny" x="140" y="48" text-anchor="middle">1</text>
        <text class="b2-text tiny" x="245" y="48" text-anchor="middle">2</text>

        <!-- 子代连线 -->
        <line x1="192" y1="70" x2="192" y2="112" stroke="#93c5fd" stroke-width="2" />
        <line x1="140" y1="112" x2="250" y2="112" stroke="#93c5fd" stroke-width="2" />
        <line x1="140" y1="112" x2="140" y2="152" stroke="#93c5fd" stroke-width="2" />
        <line x1="250" y1="112" x2="250" y2="152" stroke="#93c5fd" stroke-width="2" />

        <!-- Ⅱ 代：女儿患病，儿子正常 -->
        <circle class="b2-panel sym affected" cx="140" cy="165" r="13" />
        <rect class="b2-panel sym" x="237" y="152" width="26" height="26" />
        <text class="b2-text tiny" x="140" y="198" text-anchor="middle">1（患病女）</text>
        <text class="b2-text tiny" x="250" y="198" text-anchor="middle">2（正常男）</text>

        <!-- 图例 -->
        <rect class="b2-panel sym" x="20" y="220" width="14" height="14" />
        <text class="b2-text tiny" x="40" y="231">正常男</text>
        <circle class="b2-panel sym" cx="98" cy="227" r="7" />
        <text class="b2-text tiny" x="111" y="231">正常女</text>
        <rect class="b2-panel sym affected" x="170" y="220" width="14" height="14" />
        <text class="b2-text tiny" x="190" y="231">患病男</text>
        <circle class="b2-panel sym affected" cx="255" cy="227" r="7" />
        <text class="b2-text tiny" x="268" y="231">患病女</text>
      </svg>

      <div class="picks">
        <span class="pick-label">你的判断：</span>
        <button v-for="o in pedigreeOptions" :key="o.key" :class="{ on: guess === o.key }" @click="guess = o.key">
          {{ o.label }}
        </button>
        <button v-if="guess" class="ghost" @click="resetGuess">重新判断</button>
      </div>
      <div v-if="guess" class="info" :class="{ good: pedigreeOk, bad: !pedigreeOk }">
        <b>{{ pedigreeOk ? '判断正确：常染色体隐性遗传病' : '判断有误，再想一想' }}</b>
        <p>双亲均正常，却生出患病女儿，符合“无中生有为隐性”。若为伴 X 隐性遗传，患病女儿 X^aX^a 的父亲必为 X^aY（患病），与图中父亲正常矛盾；双亲正常也不可能是显性遗传，因此该病为常染色体隐性遗传病（双亲均为 Aa，女儿为 aa）。</p>
      </div>
    </template>

    <!-- 优生与产前诊断 -->
    <template v-else>
      <svg viewBox="0 0 560 200" role="img" aria-label="优生优育流程：遗传咨询、风险推算、防治建议与产前诊断">
        <rect class="b2-bg" x="0" y="0" width="560" height="200" rx="12" />
        <text class="b2-text small amber" x="16" y="24">优生优育：遗传咨询与产前诊断</text>

        <rect class="b2-panel flow" x="12" y="44" width="120" height="112" rx="12" />
        <text class="b2-accent small" x="72" y="66" text-anchor="middle">① 遗传咨询</text>
        <text class="b2-text tiny" x="72" y="88" text-anchor="middle">身体检查</text>
        <text class="b2-text tiny" x="72" y="106" text-anchor="middle">了解家庭病史</text>
        <text class="b2-text tiny" x="72" y="124" text-anchor="middle">作出诊断</text>

        <text class="b2-accent" x="141" y="106" text-anchor="middle">→</text>
        <rect class="b2-panel flow" x="152" y="44" width="120" height="112" rx="12" />
        <text class="b2-accent small" x="212" y="66" text-anchor="middle">② 分析传递方式</text>
        <text class="b2-text tiny" x="212" y="90" text-anchor="middle">推算后代</text>
        <text class="b2-text tiny" x="212" y="108" text-anchor="middle">再发风险率</text>
        <text class="b2-text tiny" x="212" y="130" text-anchor="middle">提出防治建议</text>

        <text class="b2-accent" x="281" y="106" text-anchor="middle">→</text>
        <rect class="b2-panel flow" x="292" y="44" width="120" height="112" rx="12" />
        <text class="b2-accent small" x="352" y="66" text-anchor="middle">③ 产前诊断</text>
        <text class="b2-text tiny" x="352" y="88" text-anchor="middle">B 超检查</text>
        <text class="b2-text tiny" x="352" y="104" text-anchor="middle">羊水检查</text>
        <text class="b2-text tiny" x="352" y="120" text-anchor="middle">孕妇血细胞检查</text>
        <text class="b2-text tiny" x="352" y="136" text-anchor="middle">基因检测</text>

        <text class="b2-accent" x="421" y="106" text-anchor="middle">→</text>
        <rect class="b2-panel flow" x="432" y="44" width="116" height="112" rx="12" />
        <text class="b2-accent small" x="490" y="66" text-anchor="middle">④ 健康后代</text>
        <text class="b2-text tiny" x="490" y="92" text-anchor="middle">及时终止妊娠</text>
        <text class="b2-text tiny" x="490" y="112" text-anchor="middle">提倡适龄生育</text>
        <text class="b2-text tiny" x="490" y="132" text-anchor="middle">禁止近亲结婚</text>

        <text class="b2-text tiny" x="280" y="182" text-anchor="middle">产前诊断：在胎儿出生前确定胎儿是否患有某种遗传病或先天性疾病</text>
      </svg>

      <div class="cards">
        <div class="info">
          <b>禁止近亲结婚的原因</b>
          <p>近亲之间携带相同隐性致病基因的可能性大，后代隐性遗传病发病率明显升高；禁止近亲结婚只能降低隐性遗传病发病率，不能完全避免。</p>
          <p>其他措施：提倡适龄生育（过晚生育增加染色体异常风险）、开展遗传病筛查。</p>
        </div>
        <div class="info">
          <b>人类基因组计划</b>
          <p>测定人类基因组的全部 DNA 序列，解读其中包含的遗传信息。</p>
          <p>人类基因组约有 31.6 亿个碱基对、2 万多个基因；测定的是 24 条染色体（22 条常染色体 + X、Y）上的 DNA 序列。</p>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
  color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.tabs, .picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; align-items: center; }
.tabs button, .picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.picks button.on { background: #0e2a3a; border-color: #0e7490; color: #7dd3fc; font-weight: 700; }
.picks button.ghost { color: #94a3b8; }
.pick-label { font-size: 12px; color: #94a3b8; }
svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 12px;
  background: #0b1220;
  margin-bottom: 9px;
}
.b2-bg { fill: #0b1220; }
.b2-panel { fill: #0f172a; stroke: #334155; stroke-width: 1; }
.b2-text { fill: #e2e8f0; }
.b2-accent { fill: #34d399; }
.tiny { font-size: 9px; }
.small { font-size: 10.5px; }
.mid { font-size: 16px; font-weight: 700; }
.amber { fill: #fcd34d; }
.b2-panel.chr { stroke-width: 2; }
.b2-panel.chr.chr1 { fill: rgba(96, 165, 250, 0.16); stroke: #60a5fa; }
.b2-panel.chr.chr2 { fill: rgba(244, 114, 182, 0.16); stroke: #f472b6; }
.b2-panel.chr.chrX { fill: rgba(244, 114, 182, 0.16); stroke: #f472b6; }
.b2-panel.chr.chrY { fill: rgba(52, 211, 153, 0.16); stroke: #34d399; }
.b2-panel.flow { stroke: #0e7490; fill: rgba(14, 116, 144, 0.16); }
.b2-panel.sym { stroke: #93c5fd; stroke-width: 2; fill: #0f172a; }
.b2-panel.sym.affected { fill: #f87171; stroke: #fecaca; }
.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; }
.info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 10px 12px; margin-top: 9px; }
.cards .info { margin-top: 0; }
.info > b { color: #fbbf24; font-size: 13px; }
.info p { margin: 6px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.info p b { color: #93c5fd; }
.info p em { color: #fde68a; font-style: normal; }
.info .warn { color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 7px 9px; }
.info.good { border-color: #059669; }
.info.good > b { color: #34d399; }
.info.bad { border-color: #b45309; }
.info.bad > b { color: #fbbf24; }
@media (max-width: 640px) {
  .cards { grid-template-columns: 1fr; }
}
</style>
