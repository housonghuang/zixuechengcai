<script setup lang="ts">
import { computed, ref } from 'vue'

type Cat =
  | 'alkali'
  | 'alkaline'
  | 'transition'
  | 'post'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble'
  | 'lanthanide'
  | 'actinide'
  | 'unknown'

interface El {
  z: number
  sym: string
  cn: string
  en: string
  mass: string
  cat: Cat
  period: number
  group: number
  block?: 'f'
}

const E = (
  z: number,
  sym: string,
  cn: string,
  en: string,
  mass: string,
  cat: Cat,
  period: number,
  group: number,
  block?: 'f'
): El => ({ z, sym, cn, en, mass, cat, period, group, block })

const elements: El[] = [
  E(1, 'H', '氢', 'Hydrogen', '1.008', 'nonmetal', 1, 1),
  E(2, 'He', '氦', 'Helium', '4.003', 'noble', 1, 18),
  E(3, 'Li', '锂', 'Lithium', '6.94', 'alkali', 2, 1),
  E(4, 'Be', '铍', 'Beryllium', '9.012', 'alkaline', 2, 2),
  E(5, 'B', '硼', 'Boron', '10.81', 'metalloid', 2, 13),
  E(6, 'C', '碳', 'Carbon', '12.01', 'nonmetal', 2, 14),
  E(7, 'N', '氮', 'Nitrogen', '14.01', 'nonmetal', 2, 15),
  E(8, 'O', '氧', 'Oxygen', '16.00', 'nonmetal', 2, 16),
  E(9, 'F', '氟', 'Fluorine', '19.00', 'halogen', 2, 17),
  E(10, 'Ne', '氖', 'Neon', '20.18', 'noble', 2, 18),
  E(11, 'Na', '钠', 'Sodium', '22.99', 'alkali', 3, 1),
  E(12, 'Mg', '镁', 'Magnesium', '24.31', 'alkaline', 3, 2),
  E(13, 'Al', '铝', 'Aluminium', '26.98', 'post', 3, 13),
  E(14, 'Si', '硅', 'Silicon', '28.09', 'metalloid', 3, 14),
  E(15, 'P', '磷', 'Phosphorus', '30.97', 'nonmetal', 3, 15),
  E(16, 'S', '硫', 'Sulfur', '32.06', 'nonmetal', 3, 16),
  E(17, 'Cl', '氯', 'Chlorine', '35.45', 'halogen', 3, 17),
  E(18, 'Ar', '氩', 'Argon', '39.95', 'noble', 3, 18),
  E(19, 'K', '钾', 'Potassium', '39.10', 'alkali', 4, 1),
  E(20, 'Ca', '钙', 'Calcium', '40.08', 'alkaline', 4, 2),
  E(21, 'Sc', '钪', 'Scandium', '44.96', 'transition', 4, 3),
  E(22, 'Ti', '钛', 'Titanium', '47.87', 'transition', 4, 4),
  E(23, 'V', '钒', 'Vanadium', '50.94', 'transition', 4, 5),
  E(24, 'Cr', '铬', 'Chromium', '52.00', 'transition', 4, 6),
  E(25, 'Mn', '锰', 'Manganese', '54.94', 'transition', 4, 7),
  E(26, 'Fe', '铁', 'Iron', '55.85', 'transition', 4, 8),
  E(27, 'Co', '钴', 'Cobalt', '58.93', 'transition', 4, 9),
  E(28, 'Ni', '镍', 'Nickel', '58.69', 'transition', 4, 10),
  E(29, 'Cu', '铜', 'Copper', '63.55', 'transition', 4, 11),
  E(30, 'Zn', '锌', 'Zinc', '65.38', 'transition', 4, 12),
  E(31, 'Ga', '镓', 'Gallium', '69.72', 'post', 4, 13),
  E(32, 'Ge', '锗', 'Germanium', '72.63', 'metalloid', 4, 14),
  E(33, 'As', '砷', 'Arsenic', '74.92', 'metalloid', 4, 15),
  E(34, 'Se', '硒', 'Selenium', '78.97', 'nonmetal', 4, 16),
  E(35, 'Br', '溴', 'Bromine', '79.90', 'halogen', 4, 17),
  E(36, 'Kr', '氪', 'Krypton', '83.80', 'noble', 4, 18),
  E(37, 'Rb', '铷', 'Rubidium', '85.47', 'alkali', 5, 1),
  E(38, 'Sr', '锶', 'Strontium', '87.62', 'alkaline', 5, 2),
  E(39, 'Y', '钇', 'Yttrium', '88.91', 'transition', 5, 3),
  E(40, 'Zr', '锆', 'Zirconium', '91.22', 'transition', 5, 4),
  E(41, 'Nb', '铌', 'Niobium', '92.91', 'transition', 5, 5),
  E(42, 'Mo', '钼', 'Molybdenum', '95.95', 'transition', 5, 6),
  E(43, 'Tc', '锝', 'Technetium', '(98)', 'transition', 5, 7),
  E(44, 'Ru', '钌', 'Ruthenium', '101.1', 'transition', 5, 8),
  E(45, 'Rh', '铑', 'Rhodium', '102.9', 'transition', 5, 9),
  E(46, 'Pd', '钯', 'Palladium', '106.4', 'transition', 5, 10),
  E(47, 'Ag', '银', 'Silver', '107.9', 'transition', 5, 11),
  E(48, 'Cd', '镉', 'Cadmium', '112.4', 'transition', 5, 12),
  E(49, 'In', '铟', 'Indium', '114.8', 'post', 5, 13),
  E(50, 'Sn', '锡', 'Tin', '118.7', 'post', 5, 14),
  E(51, 'Sb', '锑', 'Antimony', '121.8', 'metalloid', 5, 15),
  E(52, 'Te', '碲', 'Tellurium', '127.6', 'metalloid', 5, 16),
  E(53, 'I', '碘', 'Iodine', '126.9', 'halogen', 5, 17),
  E(54, 'Xe', '氙', 'Xenon', '131.3', 'noble', 5, 18),
  E(55, 'Cs', '铯', 'Caesium', '132.9', 'alkali', 6, 1),
  E(56, 'Ba', '钡', 'Barium', '137.3', 'alkaline', 6, 2),
  E(57, 'La', '镧', 'Lanthanum', '138.9', 'lanthanide', 6, 3, 'f'),
  E(58, 'Ce', '铈', 'Cerium', '140.1', 'lanthanide', 6, 3, 'f'),
  E(59, 'Pr', '镨', 'Praseodymium', '140.9', 'lanthanide', 6, 3, 'f'),
  E(60, 'Nd', '钕', 'Neodymium', '144.2', 'lanthanide', 6, 3, 'f'),
  E(61, 'Pm', '钷', 'Promethium', '(145)', 'lanthanide', 6, 3, 'f'),
  E(62, 'Sm', '钐', 'Samarium', '150.4', 'lanthanide', 6, 3, 'f'),
  E(63, 'Eu', '铕', 'Europium', '152.0', 'lanthanide', 6, 3, 'f'),
  E(64, 'Gd', '钆', 'Gadolinium', '157.3', 'lanthanide', 6, 3, 'f'),
  E(65, 'Tb', '铽', 'Terbium', '158.9', 'lanthanide', 6, 3, 'f'),
  E(66, 'Dy', '镝', 'Dysprosium', '162.5', 'lanthanide', 6, 3, 'f'),
  E(67, 'Ho', '钬', 'Holmium', '164.9', 'lanthanide', 6, 3, 'f'),
  E(68, 'Er', '铒', 'Erbium', '167.3', 'lanthanide', 6, 3, 'f'),
  E(69, 'Tm', '铥', 'Thulium', '168.9', 'lanthanide', 6, 3, 'f'),
  E(70, 'Yb', '镱', 'Ytterbium', '173.0', 'lanthanide', 6, 3, 'f'),
  E(71, 'Lu', '镥', 'Lutetium', '175.0', 'lanthanide', 6, 3, 'f'),
  E(72, 'Hf', '铪', 'Hafnium', '178.5', 'transition', 6, 4),
  E(73, 'Ta', '钽', 'Tantalum', '180.9', 'transition', 6, 5),
  E(74, 'W', '钨', 'Tungsten', '183.8', 'transition', 6, 6),
  E(75, 'Re', '铼', 'Rhenium', '186.2', 'transition', 6, 7),
  E(76, 'Os', '锇', 'Osmium', '190.2', 'transition', 6, 8),
  E(77, 'Ir', '铱', 'Iridium', '192.2', 'transition', 6, 9),
  E(78, 'Pt', '铂', 'Platinum', '195.1', 'transition', 6, 10),
  E(79, 'Au', '金', 'Gold', '197.0', 'transition', 6, 11),
  E(80, 'Hg', '汞', 'Mercury', '200.6', 'transition', 6, 12),
  E(81, 'Tl', '铊', 'Thallium', '204.4', 'post', 6, 13),
  E(82, 'Pb', '铅', 'Lead', '207.2', 'post', 6, 14),
  E(83, 'Bi', '铋', 'Bismuth', '209.0', 'post', 6, 15),
  E(84, 'Po', '钋', 'Polonium', '(209)', 'post', 6, 16),
  E(85, 'At', '砹', 'Astatine', '(210)', 'halogen', 6, 17),
  E(86, 'Rn', '氡', 'Radon', '(222)', 'noble', 6, 18),
  E(87, 'Fr', '钫', 'Francium', '(223)', 'alkali', 7, 1),
  E(88, 'Ra', '镭', 'Radium', '(226)', 'alkaline', 7, 2),
  E(89, 'Ac', '锕', 'Actinium', '(227)', 'actinide', 7, 3, 'f'),
  E(90, 'Th', '钍', 'Thorium', '232.0', 'actinide', 7, 3, 'f'),
  E(91, 'Pa', '镤', 'Protactinium', '231.0', 'actinide', 7, 3, 'f'),
  E(92, 'U', '铀', 'Uranium', '238.0', 'actinide', 7, 3, 'f'),
  E(93, 'Np', '镎', 'Neptunium', '(237)', 'actinide', 7, 3, 'f'),
  E(94, 'Pu', '钚', 'Plutonium', '(244)', 'actinide', 7, 3, 'f'),
  E(95, 'Am', '镅', 'Americium', '(243)', 'actinide', 7, 3, 'f'),
  E(96, 'Cm', '锔', 'Curium', '(247)', 'actinide', 7, 3, 'f'),
  E(97, 'Bk', '锫', 'Berkelium', '(247)', 'actinide', 7, 3, 'f'),
  E(98, 'Cf', '锎', 'Californium', '(251)', 'actinide', 7, 3, 'f'),
  E(99, 'Es', '锿', 'Einsteinium', '(252)', 'actinide', 7, 3, 'f'),
  E(100, 'Fm', '镄', 'Fermium', '(257)', 'actinide', 7, 3, 'f'),
  E(101, 'Md', '钔', 'Mendelevium', '(258)', 'actinide', 7, 3, 'f'),
  E(102, 'No', '锘', 'Nobelium', '(259)', 'actinide', 7, 3, 'f'),
  E(103, 'Lr', '铹', 'Lawrencium', '(266)', 'actinide', 7, 3, 'f'),
  E(104, 'Rf', '𬬻', 'Rutherfordium', '(267)', 'transition', 7, 4),
  E(105, 'Db', '𬭊', 'Dubnium', '(268)', 'transition', 7, 5),
  E(106, 'Sg', '𬭳', 'Seaborgium', '(269)', 'transition', 7, 6),
  E(107, 'Bh', '𬭛', 'Bohrium', '(270)', 'transition', 7, 7),
  E(108, 'Hs', '𬭶', 'Hassium', '(269)', 'transition', 7, 8),
  E(109, 'Mt', '鿏', 'Meitnerium', '(278)', 'unknown', 7, 9),
  E(110, 'Ds', '𫟼', 'Darmstadtium', '(281)', 'unknown', 7, 10),
  E(111, 'Rg', '𬬭', 'Roentgenium', '(282)', 'unknown', 7, 11),
  E(112, 'Cn', '鿔', 'Copernicium', '(285)', 'transition', 7, 12),
  E(113, 'Nh', '鿭', 'Nihonium', '(286)', 'post', 7, 13),
  E(114, 'Fl', '𫓧', 'Flerovium', '(289)', 'post', 7, 14),
  E(115, 'Mc', '镆', 'Moscovium', '(290)', 'post', 7, 15),
  E(116, 'Lv', '𫟷', 'Livermorium', '(293)', 'post', 7, 16),
  E(117, 'Ts', '鿬', 'Tennessine', '(294)', 'halogen', 7, 17),
  E(118, 'Og', '鿫', 'Oganesson', '(294)', 'noble', 7, 18)
]

const CAT_LABELS: Record<Cat, string> = {
  alkali: '碱金属',
  alkaline: '碱土金属',
  transition: '过渡金属',
  post: '主族金属',
  metalloid: '准金属',
  nonmetal: '非金属',
  halogen: '卤素',
  noble: '稀有气体',
  lanthanide: '镧系',
  actinide: '锕系',
  unknown: '性质未知'
}

const selected = ref<El | null>(null)

const maingrid = computed(() => elements.filter((e) => e.block !== 'f'))
const lanthanides = computed(() => elements.filter((e) => e.z >= 57 && e.z <= 71))
const actinides = computed(() => elements.filter((e) => e.z >= 89 && e.z <= 103))
</script>

<template>
  <div class="player">
    <div class="head">
      <span class="title">元素周期表</span>
      <span class="sub">点击元素查看名称与相对原子质量</span>
    </div>

    <div class="scroll">
      <div class="grid">
        <div
          v-for="el in maingrid"
          :key="el.z"
          class="cell"
          :class="'cat-' + el.cat"
          :style="{ gridColumn: el.group, gridRow: el.period }"
          @click="selected = el"
        >
          <span class="z">{{ el.z }}</span>
          <span class="sym">{{ el.sym }}</span>
          <span class="cn">{{ el.cn }}</span>
        </div>

        <div class="fmarker" :style="{ gridColumn: 3, gridRow: 6 }">57–71</div>
        <div class="fmarker" :style="{ gridColumn: 3, gridRow: 7 }">89–103</div>
      </div>

      <div class="fblock">
        <div class="frow">
          <span class="flabel">镧系</span>
          <div
            v-for="el in lanthanides"
            :key="el.z"
            class="cell"
            :class="'cat-' + el.cat"
            @click="selected = el"
          >
            <span class="z">{{ el.z }}</span>
            <span class="sym">{{ el.sym }}</span>
            <span class="cn">{{ el.cn }}</span>
          </div>
        </div>
        <div class="frow">
          <span class="flabel">锕系</span>
          <div
            v-for="el in actinides"
            :key="el.z"
            class="cell"
            :class="'cat-' + el.cat"
            @click="selected = el"
          >
            <span class="z">{{ el.z }}</span>
            <span class="sym">{{ el.sym }}</span>
            <span class="cn">{{ el.cn }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="legend">
      <span v-for="(label, key) in CAT_LABELS" :key="key" class="lg">
        <i :class="'dot cat-' + key"></i>{{ label }}
      </span>
    </div>

    <div v-if="selected" class="detail">
      <div class="d-top">
        <span class="d-sym" :class="'cat-' + selected.cat">{{ selected.sym }}</span>
        <div>
          <div class="d-name">{{ selected.cn }} · {{ selected.en }}</div>
          <div class="d-meta">
            原子序数 {{ selected.z }} · 相对原子质量 {{ selected.mass }} ·
            {{ CAT_LABELS[selected.cat] }}
          </div>
        </div>
      </div>
      <div class="d-pos">
        第 {{ selected.period }} 周期 · 第 {{ selected.group }} 列
        <span v-if="selected.block === 'f'">（镧系/锕系）</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.scroll {
  overflow-x: auto;
  padding-bottom: 6px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(18, 52px);
  grid-template-rows: repeat(7, 52px);
  gap: 4px;
  min-width: max-content;
}
.cell {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  color: #0b1220;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s;
  user-select: none;
}
.cell:hover {
  transform: scale(1.08);
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.25);
}
.z {
  position: absolute;
  top: 2px;
  left: 4px;
  font-size: 8px;
  font-weight: 400;
  opacity: 0.75;
}
.sym {
  font-size: 15px;
  line-height: 1;
}
.cn {
  font-size: 9px;
  font-weight: 400;
  margin-top: 2px;
}
.fmarker {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: #0b1220;
  border: 1px dashed #475569;
  color: #94a3b8;
  font-size: 10px;
}
.fblock {
  margin-top: 8px;
  display: grid;
  gap: 6px;
}
.frow {
  display: flex;
  gap: 4px;
  align-items: center;
}
.flabel {
  width: 36px;
  flex: 0 0 36px;
  font-size: 11px;
  color: #94a3b8;
}
.frow .cell {
  width: 52px;
  height: 46px;
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
  font-size: 11px;
  color: #94a3b8;
}
.lg {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  display: inline-block;
}
.cat-alkali {
  background: #f97316;
}
.cat-alkaline {
  background: #fbbf24;
}
.cat-transition {
  background: #60a5fa;
}
.cat-post {
  background: #34d399;
}
.cat-metalloid {
  background: #a78bfa;
}
.cat-nonmetal {
  background: #22d3ee;
}
.cat-halogen {
  background: #f472b6;
}
.cat-noble {
  background: #c084fc;
}
.cat-lanthanide {
  background: #fcd34d;
}
.cat-actinide {
  background: #fb7185;
}
.cat-unknown {
  background: #94a3b8;
}
.detail {
  margin-top: 12px;
  background: #0b1220;
  border: 1px solid #1e3a8a;
  border-radius: 12px;
  padding: 12px 14px;
}
.d-top {
  display: flex;
  align-items: center;
  gap: 12px;
}
.d-sym {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
  color: #0b1220;
}
.d-name {
  font-size: 14px;
  font-weight: 700;
  color: #e2e8f0;
}
.d-meta,
.d-pos {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 3px;
}
</style>
