export interface Species {
  id: string
  label: string
  labelAfter: string
  valence: number
  valenceAfter: number
  color: string
  colorAfter: string
  x: number
  y: number
  r?: number
}

export interface Transfer {
  from: string
  to: string
  count: number
}

export interface Reaction {
  id: string
  title: string
  equation: string
  /** 普通（化学）方程式；默认为空时只展示离子方程式 */
  molecularEquation?: string
  species: Species[]
  transfers: Transfer[]
  oxidation?: string
  reduction?: string
  note?: string
}
