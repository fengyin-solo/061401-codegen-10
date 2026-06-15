import type { TraitDefinition } from '@/types/game'

export const traits: TraitDefinition[] = [
  {
    id: 'hunter',
    name: '猎人',
    icon: '🏹',
    description: '经验丰富的猎人，擅长打猎获取食物和恢复生命',
    initialStats: {
      health: 90,
      hunger: 20,
      thirst: 30,
      wood: 5,
      stone: 3,
    },
    actionModifiers: {
      hunt: { health: 5, hunger: -5 },
    },
    eventModifier: 1.0,
    highlights: ['打猎回复更多生命', '打猎减少饥饿消耗', '初始生命值更高'],
  },
  {
    id: 'gatherer',
    name: '采集者',
    icon: '🪵',
    description: '熟练的资源采集者，能更高效地获取木材和石头',
    initialStats: {
      health: 70,
      hunger: 30,
      thirst: 30,
      wood: 20,
      stone: 15,
    },
    actionModifiers: {
      gatherWood: { wood: 5 },
      gatherStone: { stone: 4 },
    },
    eventModifier: 1.0,
    highlights: ['采集木头获得更多', '采集石头获得更多', '初始资源更丰富'],
  },
  {
    id: 'survivalist',
    name: '求生专家',
    icon: '🏕️',
    description: '荒野求生达人，更善于管理饥渴和寻找水源',
    initialStats: {
      health: 80,
      hunger: 20,
      thirst: 20,
      wood: 8,
      stone: 5,
    },
    actionModifiers: {
      drink: { thirst: -5 },
    },
    eventModifier: 0.8,
    highlights: ['喝水更有效', '随机事件伤害降低20%', '初始饥渴值更低'],
  },
  {
    id: 'explorer',
    name: '探险家',
    icon: '🧭',
    description: '勇敢的探险者，可能遇到更多机遇，也面临更大风险',
    initialStats: {
      health: 85,
      hunger: 25,
      thirst: 25,
      wood: 10,
      stone: 8,
    },
    actionModifiers: {},
    eventModifier: 1.3,
    highlights: ['随机事件效果增强30%', '初始属性均衡', '风险与机遇并存'],
  },
]
