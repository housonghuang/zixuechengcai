import type { EquationPair } from '../../core/types'

/** 按 lessonId 组织的离子/普通方程式对照（默认展示离子方程式） */
export const equations: Record<string, EquationPair[]> = {
  sulfur: [
    {
      molecular: 'SO₂ + Cl₂ + 2H₂O = H₂SO₄ + 2HCl',
      ionic: 'SO₂ + Cl₂ + 2H₂O = SO₄²⁻ + 2Cl⁻ + 4H⁺',
      note: 'SO₂ 作还原剂，Cl₂ 作氧化剂'
    },
    {
      molecular: 'SO₂ + 2NaOH = Na₂SO₃ + H₂O',
      ionic: 'SO₂ + 2OH⁻ = SO₃²⁻ + H₂O',
      note: 'SO₂ 是酸性氧化物，与碱反应生成亚硫酸盐'
    }
  ],
  nitrogen: [
    {
      molecular: 'NH₄Cl + NaOH =Δ= NaCl + NH₃↑ + H₂O',
      ionic: 'NH₄⁺ + OH⁻ =Δ= NH₃↑ + H₂O',
      note: '检验 NH₄⁺ 或实验室制取少量 NH₃'
    },
    {
      molecular: '3NO₂ + H₂O = 2HNO₃ + NO',
      ionic: '3NO₂ + H₂O = 2H⁺ + 2NO₃⁻ + NO',
      note: 'NO₂ 既是氧化剂又是还原剂'
    },
    {
      molecular: '3Cu + 8HNO₃(稀) = 3Cu(NO₃)₂ + 2NO↑ + 4H₂O',
      ionic: '3Cu + 8H⁺ + 2NO₃⁻ = 3Cu²⁺ + 2NO↑ + 4H₂O',
      note: '稀硝酸既表现氧化性又表现酸性'
    }
  ],
  'nonmetal-materials': [
    {
      molecular: 'SiO₂ + 2NaOH = Na₂SiO₃ + H₂O',
      ionic: 'SiO₂ + 2OH⁻ = SiO₃²⁻ + H₂O',
      note: 'SiO₂ 是酸性氧化物但难溶于水，写化学式'
    },
    {
      molecular: 'Na₂SiO₃ + 2HCl = 2NaCl + H₂SiO₃↓',
      ionic: 'SiO₃²⁻ + 2H⁺ = H₂SiO₃↓',
      note: '硅酸难溶，标沉淀符号'
    }
  ],
  'ethanol-acetic': [
    {
      molecular: 'CH₃COOH + NaOH = CH₃COONa + H₂O',
      ionic: 'CH₃COOH + OH⁻ = CH₃COO⁻ + H₂O',
      note: '乙酸是弱酸，写分子式'
    },
    {
      molecular: 'CH₃COOH + NaHCO₃ = CH₃COONa + H₂O + CO₂↑',
      ionic: 'CH₃COOH + HCO₃⁻ = CH₃COO⁻ + H₂O + CO₂↑',
      note: '说明乙酸酸性强于碳酸'
    }
  ],
  resources: [
    {
      molecular: 'Fe + CuSO₄ = FeSO₄ + Cu',
      ionic: 'Fe + Cu²⁺ = Fe²⁺ + Cu',
      note: '湿法炼铜'
    }
  ]
}
