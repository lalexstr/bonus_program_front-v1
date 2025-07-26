<template>
  <div class="bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 rounded-2xl p-8 text-white shadow-xl">
    <div class="flex items-center justify-between mb-6">
      <div>
        <p class="text-rose-100 text-sm font-medium">Ваш баланс</p>
        <p class="text-4xl font-bold">{{ formatNumber(balance) }}</p>
        <p class="text-rose-100 text-sm">бонусных баллов</p>
      </div>
      <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-white/10 rounded-xl p-4">
        <p class="text-rose-100 text-xs">Начислено за месяц</p>
        <p class="text-xl font-semibold">+{{ formatNumber(monthlyEarned) }}</p>
      </div>
      <div class="bg-white/10 rounded-xl p-4">
        <p class="text-rose-100 text-xs">Потрачено за месяц</p>
        <p class="text-xl font-semibold">-{{ formatNumber(monthlySpent) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  balance: { type: Number, required: true, default: 0 },
  monthlyEarned: { type: Number, required: true, default: 0 },
  monthlySpent: { type: Number, required: true, default: 0 }
})

const formatNumber = (value) => {
  return (value || 0).toLocaleString('ru-RU')
}
</script> 