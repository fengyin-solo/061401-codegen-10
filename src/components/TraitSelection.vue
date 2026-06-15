<script setup lang="ts">
import { ref } from 'vue'
import { traits } from '@/data/traits'
import type { TraitType } from '@/types/game'

const emit = defineEmits<{
  select: [traitId: TraitType]
}>()

const hoveredTrait = ref<TraitType | null>(null)

const traitColors: Record<TraitType, { border: string; bg: string; hoverBg: string; glow: string }> = {
  hunter: {
    border: 'border-red-500/50',
    bg: 'bg-red-900/20',
    hoverBg: 'hover:bg-red-900/40',
    glow: 'shadow-red-500/20',
  },
  gatherer: {
    border: 'border-amber-500/50',
    bg: 'bg-amber-900/20',
    hoverBg: 'hover:bg-amber-900/40',
    glow: 'shadow-amber-500/20',
  },
  survivalist: {
    border: 'border-emerald-500/50',
    bg: 'bg-emerald-900/20',
    hoverBg: 'hover:bg-emerald-900/40',
    glow: 'shadow-emerald-500/20',
  },
  explorer: {
    border: 'border-purple-500/50',
    bg: 'bg-purple-900/20',
    hoverBg: 'hover:bg-purple-900/40',
    glow: 'shadow-purple-500/20',
  },
}
</script>

<template>
  <div class="min-h-screen bg-game-bg text-white flex items-center justify-center p-4">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-green-900/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl"></div>
    </div>

    <div class="relative z-10 max-w-4xl w-full">
      <header class="text-center mb-10">
        <h1 class="text-5xl font-bold mb-3 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
          🏕️ 荒野生存
        </h1>
        <p class="text-gray-400 text-lg">选择你的生存者特长，开始荒野求生之旅</p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <button
          v-for="trait in traits"
          :key="trait.id"
          @click="emit('select', trait.id)"
          @mouseenter="hoveredTrait = trait.id"
          @mouseleave="hoveredTrait = null"
          :class="[
            traitColors[trait.id].bg,
            traitColors[trait.id].hoverBg,
            traitColors[trait.id].border,
            'relative p-6 rounded-2xl border-2 transition-all duration-300 text-left',
            hoveredTrait === trait.id ? 'scale-[1.02] shadow-xl ' + traitColors[trait.id].glow : 'shadow-lg',
          ]"
        >
          <div class="flex items-start gap-4">
            <div class="text-5xl">{{ trait.icon }}</div>
            <div class="flex-1 min-w-0">
              <h3 class="text-xl font-bold text-white mb-1">{{ trait.name }}</h3>
              <p class="text-gray-400 text-sm mb-3">{{ trait.description }}</p>

              <div class="grid grid-cols-5 gap-2 mb-3">
                <div class="text-center">
                  <div class="text-xs text-gray-500 mb-1">❤️ 生命</div>
                  <div class="text-sm font-bold text-red-400">{{ trait.initialStats.health }}</div>
                </div>
                <div class="text-center">
                  <div class="text-xs text-gray-500 mb-1">🍖 饥饿</div>
                  <div class="text-sm font-bold text-orange-400">{{ trait.initialStats.hunger }}</div>
                </div>
                <div class="text-center">
                  <div class="text-xs text-gray-500 mb-1">💧 口渴</div>
                  <div class="text-sm font-bold text-blue-400">{{ trait.initialStats.thirst }}</div>
                </div>
                <div class="text-center">
                  <div class="text-xs text-gray-500 mb-1">🪵 木材</div>
                  <div class="text-sm font-bold text-amber-600">{{ trait.initialStats.wood }}</div>
                </div>
                <div class="text-center">
                  <div class="text-xs text-gray-500 mb-1">🪨 石头</div>
                  <div class="text-sm font-bold text-gray-400">{{ trait.initialStats.stone }}</div>
                </div>
              </div>

              <div class="space-y-1">
                <div
                  v-for="(highlight, i) in trait.highlights"
                  :key="i"
                  class="flex items-center gap-2 text-xs text-gray-300"
                >
                  <span class="text-green-400">✦</span>
                  <span>{{ highlight }}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="hoveredTrait === trait.id"
            class="absolute inset-0 rounded-2xl bg-white/5 pointer-events-none transition-opacity duration-300"
          ></div>
        </button>
      </div>

      <footer class="mt-8 text-center text-gray-500 text-sm">
        <p>选择特长后将进入游戏，不同特长拥有不同的初始属性和特殊能力</p>
      </footer>
    </div>
  </div>
</template>
