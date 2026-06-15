export interface GameState {
  health: number
  hunger: number
  thirst: number
  wood: number
  stone: number
  turn: number
  isGameOver: boolean
  logs: LogEntry[]
  trait: TraitType | null
}

export type TraitType = 'hunter' | 'gatherer' | 'survivalist' | 'explorer'

export interface TraitDefinition {
  id: TraitType
  name: string
  icon: string
  description: string
  initialStats: {
    health: number
    hunger: number
    thirst: number
    wood: number
    stone: number
  }
  actionModifiers: Partial<Record<ActionType, ActionEffect>>
  eventModifier: number
  highlights: string[]
}

export interface LogEntry {
  id: number
  text: string
  type: 'action' | 'event' | 'system' | 'good' | 'bad'
  turn: number
}

export interface RandomEvent {
  id: string
  text: string
  type: 'good' | 'bad' | 'neutral'
  effects: {
    health?: number
    hunger?: number
    thirst?: number
    wood?: number
    stone?: number
  }
}

export type ActionType = 'gatherWood' | 'gatherStone' | 'hunt' | 'drink'

export interface ActionEffect {
  health?: number
  hunger?: number
  thirst?: number
  wood?: number
  stone?: number
}
