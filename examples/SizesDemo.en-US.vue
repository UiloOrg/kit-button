<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-column">
    <div class="example-row">
      <UButton size="sm">Small</UButton>
      <UButton size="md">Medium</UButton>
      <UButton size="lg">Large</UButton>
    </div>
    <UButton loading>Processing</UButton>
    <UButton disabled>Unavailable</UButton>
    <UButton block>Block button</UButton>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: 360px;
}

.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
