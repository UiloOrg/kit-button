<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <UButton plain>Plain</UButton>
      <UButton variant="primary" plain>Primary</UButton>
      <UButton variant="danger" plain>Danger</UButton>
    </div>
    <div class="example-row">
      <UButton round>Round</UButton>
      <UButton variant="primary" round>Primary</UButton>
      <UButton dashed>Dashed</UButton>
    </div>
    <div class="example-row">
      <UButton link>Link</UButton>
      <UButton text>Text</UButton>
      <UButton variant="primary" circle aria-label="Search">
        <template #icon><UIcon name="search" /></template>
      </UButton>
    </div>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}

.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
