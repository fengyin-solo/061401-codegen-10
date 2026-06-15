import { ref, computed } from 'vue'
import type { GameState, LogEntry, RandomEvent, ActionType, ActionEffect, TraitType } from '@/types/game'
import { randomEvents } from '@/data/events'
import { traits } from '@/data/traits'

const STORAGE_KEY_HIGH_SCORE_PREFIX = 'survival_game_high_score_'
const MAX_STAT = 100

const actionEffects: Record<ActionType, ActionEffect> = {
  gatherWood: {
    health: -5, hunger: 5, thirst: 3, wood: 10, stone: 0 },
  gatherStone: {
    health: -8, hunger: 6, thirst: 4, wood: 0, stone: 8 },
  hunt: {
    health: 15, hunger: -20, thirst: 5, wood: -5, stone: 0 },
  drink: {
    health: 0, hunger: 2, thirst: -25, wood: -3, stone: 0 },
}

const actionNames: Record<ActionType, string> = {
  gatherWood: '采集木头',
  gatherStone: '采集石头',
  hunt: '打猎',
  drink: '喝水',
}

function getTraitDef(traitId: TraitType | null) {
  if (!traitId) return null
  return traits.find(t => t.id === traitId) ?? null
}

function getHighScoreKey(traitId: TraitType | null): string {
  return STORAGE_KEY_HIGH_SCORE_PREFIX + (traitId ?? 'default')
}

export function useGame() {
  const selectedTrait = ref<TraitType | null>(null)
  const gameStarted = ref(false)

  const state = ref<GameState>({
    health: 80,
    hunger: 30,
    thirst: 30,
    wood: 10,
    stone: 5,
    turn: 0,
    isGameOver: false,
    logs: [],
    trait: null,
  })

  const highScore = ref<number>(0)
  let logIdCounter = 0

  const canAct = computed(() => !state.value.isGameOver && gameStarted.value)

  const currentTraitDef = computed(() => getTraitDef(state.value.trait))

  function loadHighScore(traitId: TraitType | null) {
    try {
      const saved = localStorage.getItem(getHighScoreKey(traitId))
      if (saved) {
        highScore.value = parseInt(saved, 10) || 0
      } else {
        highScore.value = 0
      }
    } catch (e) {
      highScore.value = 0
    }
  }

  function saveHighScore() {
    if (state.value.turn > highScore.value) {
      highScore.value = state.value.turn
      try {
        localStorage.setItem(getHighScoreKey(state.value.trait), String(highScore.value))
      } catch (e) {
        // ignore
      }
    }
  }

  function addLog(text: string, type: LogEntry['type'] = 'action') {
    state.value.logs.unshift({
      id: ++logIdCounter,
      text,
      type,
      turn: state.value.turn,
    })
    if (state.value.logs.length > 50) {
      state.value.logs.pop()
    }
  }

  function clampStat(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value))
  }

  function applyEffects(effects: ActionEffect, modifier: number = 1) {
    if (effects.health !== undefined) {
      state.value.health = clampStat(state.value.health + Math.round(effects.health * modifier), 0, MAX_STAT)
    }
    if (effects.hunger !== undefined) {
      state.value.hunger = clampStat(state.value.hunger + Math.round(effects.hunger * modifier), 0, MAX_STAT)
    }
    if (effects.thirst !== undefined) {
      state.value.thirst = clampStat(state.value.thirst + Math.round(effects.thirst * modifier), 0, MAX_STAT)
    }
    if (effects.wood !== undefined) {
      state.value.wood = Math.max(0, state.value.wood + Math.round(effects.wood * modifier))
    }
    if (effects.stone !== undefined) {
      state.value.stone = Math.max(0, state.value.stone + Math.round(effects.stone * modifier))
    }
  }

  function getRandomEvent(): RandomEvent {
    const index = Math.floor(Math.random() * randomEvents.length)
    return randomEvents[index]
  }

  function checkGameOver() {
    if (state.value.health <= 0 || state.value.hunger >= MAX_STAT || state.value.thirst >= MAX_STAT) {
      state.value.isGameOver = true
      saveHighScore()
      addLog('你没能在荒野中生存下来...', 'system')
    }
  }

  function canPerformAction(action: ActionType): boolean {
    if (state.value.isGameOver) return false
    const effects = actionEffects[action]
    const traitMod = currentTraitDef.value?.actionModifiers[action]
    const totalWood = effects.wood + (traitMod?.wood ?? 0)
    const totalStone = effects.stone + (traitMod?.stone ?? 0)
    if (totalWood < 0 && state.value.wood + totalWood < 0) {
      return false
    }
    if (totalStone < 0 && state.value.stone + totalStone < 0) {
      return false
    }
    return true
  }

  function performAction(action: ActionType) {
    if (!canPerformAction(action)) return

    const effects = { ...actionEffects[action] }
    const traitMod = currentTraitDef.value?.actionModifiers[action]
    if (traitMod) {
      for (const key of Object.keys(traitMod) as (keyof ActionEffect)[]) {
        if (traitMod[key] !== undefined) {
          effects[key] = (effects[key] ?? 0) + traitMod[key]!
        }
      }
    }

    applyEffects(effects)
    state.value.turn++

    const traitLabel = currentTraitDef.value ? ` [${currentTraitDef.value.name}]` : ''
    addLog(`第 ${state.value.turn} 回合：${actionNames[action]}${traitLabel}`, 'action')

    const event = getRandomEvent()
    const eventMod = currentTraitDef.value?.eventModifier ?? 1.0
    applyEffects(event.effects, eventMod)

    const eventLogType = event.type === 'good' ? 'good' : event.type === 'bad' ? 'bad' : 'event'
    addLog(event.text, eventLogType)

    checkGameOver()
  }

  function gatherWood() {
    performAction('gatherWood')
  }

  function gatherStone() {
    performAction('gatherStone')
  }

  function hunt() {
    performAction('hunt')
  }

  function drink() {
    performAction('drink')
  }

  function selectTrait(traitId: TraitType) {
    selectedTrait.value = traitId
    const traitDef = getTraitDef(traitId)
    if (!traitDef) return

    loadHighScore(traitId)

    state.value = {
      health: traitDef.initialStats.health,
      hunger: traitDef.initialStats.hunger,
      thirst: traitDef.initialStats.thirst,
      wood: traitDef.initialStats.wood,
      stone: traitDef.initialStats.stone,
      turn: 0,
      isGameOver: false,
      logs: [],
      trait: traitId,
    }
    logIdCounter = 0
    gameStarted.value = true
    addLog(`你选择了${traitDef.icon} ${traitDef.name}，带着独特的能力开始荒野求生...`, 'system')
    addLog('你醒来发现自己身处荒野中，需要想办法生存下去...', 'system')
  }

  function restart() {
    gameStarted.value = false
    selectedTrait.value = null
    state.value = {
      health: 80,
      hunger: 30,
      thirst: 30,
      wood: 10,
      stone: 5,
      turn: 0,
      isGameOver: false,
      logs: [],
      trait: null,
    }
    logIdCounter = 0
  }

  return {
    state,
    highScore,
    canAct,
    canPerformAction,
    currentTraitDef,
    gameStarted,
    selectedTrait,
    gatherWood,
    gatherStone,
    hunt,
    drink,
    selectTrait,
    restart,
  }
}
