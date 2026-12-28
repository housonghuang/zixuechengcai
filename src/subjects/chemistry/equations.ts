import type { EquationPair } from '../../core/types'

/** 按 lessonId 组织的离子反应方程式对照（默认展示离子方程式） */
export const equations: Record<string, EquationPair[]> = {
  ions: [
    { molecular: 'HCl + NaOH = NaCl + H₂O', ionic: 'H⁺ + OH⁻ = H₂O' },
    {
      molecular: 'Na₂CO₃ + 2HCl = 2NaCl + H₂O + CO₂↑',
      ionic: 'CO₃²⁻ + 2H⁺ = H₂O + CO₂↑'
    },
    {
      molecular: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑',
      ionic: 'CaCO₃ + 2H⁺ = Ca²⁺ + H₂O + CO₂↑',
      note: 'CaCO₃ 难溶，不能拆'
    },
    {
      molecular: 'NaHCO₃ + HCl = NaCl + H₂O + CO₂↑',
      ionic: 'HCO₃⁻ + H⁺ = H₂O + CO₂↑',
      note: 'HCO₃⁻ 不能拆成 H⁺ 和 CO₃²⁻'
    },
    {
      molecular: 'Ba(OH)₂ + H₂SO₄ = BaSO₄↓ + 2H₂O',
      ionic: 'Ba²⁺ + 2OH⁻ + 2H⁺ + SO₄²⁻ = BaSO₄↓ + 2H₂O'
    }
  ],
  redox: [
    { molecular: 'Fe + CuSO₄ = FeSO₄ + Cu', ionic: 'Fe + Cu²⁺ = Fe²⁺ + Cu' },
    { molecular: '2FeCl₃ + Fe = 3FeCl₂', ionic: '2Fe³⁺ + Fe = 3Fe²⁺' },
    { molecular: 'Zn + CuSO₄ = ZnSO₄ + Cu', ionic: 'Zn + Cu²⁺ = Zn²⁺ + Cu' },
    {
      molecular: 'Cl₂ + 2NaOH = NaCl + NaClO + H₂O',
      ionic: 'Cl₂ + 2OH⁻ = Cl⁻ + ClO⁻ + H₂O',
      note: '歧化反应，Cl₂ 既是氧化剂又是还原剂'
    }
  ],
  sodium: [
    {
      molecular: 'Na₂CO₃ + 2HCl = 2NaCl + H₂O + CO₂↑',
      ionic: 'CO₃²⁻ + 2H⁺ = H₂O + CO₂↑'
    },
    {
      molecular: 'NaHCO₃ + HCl = NaCl + H₂O + CO₂↑',
      ionic: 'HCO₃⁻ + H⁺ = H₂O + CO₂↑'
    },
    {
      molecular: 'NaHCO₃ + NaOH = Na₂CO₃ + H₂O',
      ionic: 'HCO₃⁻ + OH⁻ = CO₃²⁻ + H₂O'
    }
  ],
  'sodium-amount': [
    {
      molecular: 'NaHCO₃ + Ca(OH)₂ = CaCO₃↓ + NaOH + H₂O',
      ionic: 'HCO₃⁻ + Ca²⁺ + OH⁻ = CaCO₃↓ + H₂O'
    },
    {
      molecular: '2NaHCO₃ + Ca(OH)₂ = CaCO₃↓ + Na₂CO₃ + 2H₂O',
      ionic: '2HCO₃⁻ + Ca²⁺ + 2OH⁻ = CaCO₃↓ + CO₃²⁻ + 2H₂O'
    },
    {
      molecular: 'CO₂ + 2NaOH = Na₂CO₃ + H₂O',
      ionic: 'CO₂ + 2OH⁻ = CO₃²⁻ + H₂O'
    },
    {
      molecular: 'CO₂ + NaOH = NaHCO₃',
      ionic: 'CO₂ + OH⁻ = HCO₃⁻'
    },
    {
      molecular: 'Na₂CO₃ + CO₂ + H₂O = 2NaHCO₃',
      ionic: 'CO₃²⁻ + CO₂ + H₂O = 2HCO₃⁻'
    },
    {
      molecular: 'CO₂ + Ca(OH)₂ = CaCO₃↓ + H₂O',
      ionic: 'CO₂ + Ca²⁺ + 2OH⁻ = CaCO₃↓ + H₂O'
    },
    {
      molecular: 'CaCO₃ + CO₂ + H₂O = Ca(HCO₃)₂',
      ionic: 'CaCO₃ + CO₂ + H₂O = Ca²⁺ + 2HCO₃⁻'
    },
    {
      molecular: 'Na₂CO₃ + HCl = NaHCO₃ + NaCl',
      ionic: 'CO₃²⁻ + H⁺ = HCO₃⁻'
    },
    {
      molecular: 'Na₂CO₃ + 2HCl = 2NaCl + H₂O + CO₂↑',
      ionic: 'CO₃²⁻ + 2H⁺ = H₂O + CO₂↑'
    }
  ],
  chlorine: [
    {
      molecular: 'Cl₂ + 2NaOH = NaCl + NaClO + H₂O',
      ionic: 'Cl₂ + 2OH⁻ = Cl⁻ + ClO⁻ + H₂O'
    },
    {
      molecular: 'Ca(ClO)₂ + CO₂ + H₂O = CaCO₃↓ + 2HClO',
      ionic: 'Ca²⁺ + 2ClO⁻ + CO₂ + H₂O = CaCO₃↓ + 2HClO'
    }
  ],
  'iron-acid-base': [
    { molecular: 'FeO + 2HCl = FeCl₂ + H₂O', ionic: 'FeO + 2H⁺ = Fe²⁺ + H₂O' },
    { molecular: 'Fe₂O₃ + 6HCl = 2FeCl₃ + 3H₂O', ionic: 'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O' },
    {
      molecular: 'Fe₃O₄ + 8HCl = FeCl₂ + 2FeCl₃ + 4H₂O',
      ionic: 'Fe₃O₄ + 8H⁺ = Fe²⁺ + 2Fe³⁺ + 4H₂O',
      note: 'Fe₃O₄ 同时生成 Fe²⁺ 和 Fe³⁺'
    },
    { molecular: 'Fe(OH)₂ + 2HCl = FeCl₂ + 2H₂O', ionic: 'Fe(OH)₂ + 2H⁺ = Fe²⁺ + 2H₂O' },
    { molecular: 'Fe(OH)₃ + 3HCl = FeCl₃ + 3H₂O', ionic: 'Fe(OH)₃ + 3H⁺ = Fe³⁺ + 3H₂O' },
    { molecular: 'FeCl₃ + 3NaOH = Fe(OH)₃↓ + 3NaCl', ionic: 'Fe³⁺ + 3OH⁻ = Fe(OH)₃↓' },
    { molecular: 'FeCl₂ + 2NaOH = Fe(OH)₂↓ + 2NaCl', ionic: 'Fe²⁺ + 2OH⁻ = Fe(OH)₂↓' },
    { molecular: '2FeCl₃ + Fe = 3FeCl₂', ionic: '2Fe³⁺ + Fe = 3Fe²⁺' },
    { molecular: '2FeCl₃ + Cu = 2FeCl₂ + CuCl₂', ionic: '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺' },
    {
      molecular: '2FeCl₃ + 2KI = 2FeCl₂ + I₂ + 2KCl',
      ionic: '2Fe³⁺ + 2I⁻ = 2Fe²⁺ + I₂'
    }
  ],
  'iron-triangle': [
    { molecular: 'Fe + 2HCl = FeCl₂ + H₂↑', ionic: 'Fe + 2H⁺ = Fe²⁺ + H₂↑' },
    { molecular: '2FeCl₃ + Fe = 3FeCl₂', ionic: '2Fe³⁺ + Fe = 3Fe²⁺' },
    { molecular: 'FeCl₂ + Zn = ZnCl₂ + Fe', ionic: 'Fe²⁺ + Zn = Zn²⁺ + Fe' },
    {
      molecular: 'Fe₃O₄ + 8HCl = FeCl₂ + 2FeCl₃ + 4H₂O',
      ionic: 'Fe₃O₄ + 8H⁺ = Fe²⁺ + 2Fe³⁺ + 4H₂O'
    }
  ],
  feoh2: [
    { molecular: 'FeCl₂ + 2NaOH = Fe(OH)₂↓ + 2NaCl', ionic: 'Fe²⁺ + 2OH⁻ = Fe(OH)₂↓' },
    { molecular: 'FeCl₃ + 3NaOH = Fe(OH)₃↓ + 3NaCl', ionic: 'Fe³⁺ + 3OH⁻ = Fe(OH)₃↓' }
  ],
  metals: [
    { molecular: '2Al + 6HCl = 2AlCl₃ + 3H₂↑', ionic: '2Al + 6H⁺ = 2Al³⁺ + 3H₂↑' },
    {
      molecular: '2Al + 2NaOH + 2H₂O = 2NaAlO₂ + 3H₂↑',
      ionic: '2Al + 2OH⁻ + 2H₂O = 2AlO₂⁻ + 3H₂↑'
    },
    { molecular: 'Al₂O₃ + 6HCl = 2AlCl₃ + 3H₂O', ionic: 'Al₂O₃ + 6H⁺ = 2Al³⁺ + 3H₂O' },
    {
      molecular: 'Al₂O₃ + 2NaOH = 2NaAlO₂ + H₂O',
      ionic: 'Al₂O₃ + 2OH⁻ = 2AlO₂⁻ + H₂O'
    }
  ],
  'iron-experiment': [
    { molecular: 'Fe + 2HCl = FeCl₂ + H₂↑', ionic: 'Fe + 2H⁺ = Fe²⁺ + H₂↑' },
    { molecular: 'Fe + CuSO₄ = FeSO₄ + Cu', ionic: 'Fe + Cu²⁺ = Fe²⁺ + Cu' },
    {
      molecular: 'FeCl₂ + 2NaOH = Fe(OH)₂↓ + 2NaCl',
      ionic: 'Fe²⁺ + 2OH⁻ = Fe(OH)₂↓'
    }
  ]
}
