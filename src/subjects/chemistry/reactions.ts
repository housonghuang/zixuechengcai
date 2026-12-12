import type { Reaction } from './types'

export const reactions: Record<string, Reaction> = {
  feCu: {
    id: 'fe-cu',
    title: 'Fe + Cu²⁺',
    equation: 'Fe + Cu²⁺ = Fe²⁺ + Cu',
    molecularEquation: 'Fe + CuSO₄ = FeSO₄ + Cu',
    species: [
      {
        id: 'fe',
        label: 'Fe',
        labelAfter: 'Fe²⁺',
        valence: 0,
        valenceAfter: 2,
        color: '#94a3b8',
        colorAfter: '#16a34a',
        x: 160,
        y: 150,
        r: 46
      },
      {
        id: 'cu',
        label: 'Cu²⁺',
        labelAfter: 'Cu',
        valence: 2,
        valenceAfter: 0,
        color: '#60a5fa',
        colorAfter: '#b45309',
        x: 480,
        y: 150,
        r: 46
      }
    ],
    transfers: [{ from: 'fe', to: 'cu', count: 2 }],
    oxidation: 'Fe − 2e⁻ = Fe²⁺',
    reduction: 'Cu²⁺ + 2e⁻ = Cu'
  }
}
