<template>
  <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
      <button 
        v-if="showViewAll"
        @click="$emit('view-all')"
        class="text-rose-600 hover:text-rose-700 text-sm font-medium"
      >
        Показать все
      </button>
    </div>
    
    <div class="space-y-4">
      <div
        v-for="transaction in transactions"
        :key="transaction.id"
        class="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
      >
        <div class="flex items-center space-x-3">
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center"
            :class="transaction.type === 'CREDIT' ? 'bg-green-100' : 'bg-red-100'"
          >
            <svg v-if="transaction.type === 'CREDIT'" class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <svg v-else class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
            </svg>
          </div>
          <div>
            <p class="font-medium text-gray-900">
              {{ transaction.type === 'CREDIT' ? 'Начисление' : 'Списание' }}
            </p>
            <p class="text-sm text-gray-600">{{ transaction.date }}</p>
          </div>
        </div>
        <div class="text-right">
          <p
            class="font-semibold"
            :class="transaction.type === 'CREDIT' ? 'text-green-600' : 'text-red-600'"
          >
            {{ transaction.type === 'CREDIT' ? '+' : '-' }}{{ Math.abs(transaction.amount).toLocaleString() }}
          </p>
          <p class="text-sm text-gray-600">{{ transaction.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  transactions: {
    type: Array,
    required: true
  },
  showViewAll: {
    type: Boolean,
    default: false
  }
})

defineEmits(['view-all'])
</script> 