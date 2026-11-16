<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="gallery-buttons">
    <UButton variant="primary">Save</UButton>
    <UButton>Cancel</UButton>
    <UButton variant="ghost">Later</UButton>
    <UButton variant="primary" circle aria-label="Search">
      <template #icon>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.5" />
          <path
            d="m10.5 10.5 3 3"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </template>
    </UButton>
  </div>
</template>

<style scoped>
.gallery-buttons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
