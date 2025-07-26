<template>
  <QRScanner @process-transaction="$emit('process-transaction', $event)" />
</template>

<script setup>
import QRScanner from '@/components/QRScanner.vue'

defineEmits(['process-transaction'])
</script> 